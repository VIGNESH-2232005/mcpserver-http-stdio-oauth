// auth.js - OAuth 2.0 Authentication Configuration
const passport = require('passport');
const OAuth2Strategy = require('passport-oauth2').Strategy;
const jwt = require('jsonwebtoken');
require('dotenv').config();

// JWT secret (in production, use a strong secret from environment)
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// OAuth 2.0 Configuration
// You can configure this for Google, GitHub, or any OAuth 2.0 provider
const OAUTH_CONFIG = {
    clientID: process.env.OAUTH_CLIENT_ID || 'your-client-id',
    clientSecret: process.env.OAUTH_CLIENT_SECRET || 'your-client-secret',
    authorizationURL: process.env.OAUTH_AUTHORIZATION_URL || 'https://accounts.google.com/o/oauth2/v2/auth',
    tokenURL: process.env.OAUTH_TOKEN_URL || 'https://oauth2.googleapis.com/token',
    callbackURL: process.env.OAUTH_CALLBACK_URL || 'http://localhost:3001/auth/callback',
    userInfoURL: process.env.OAUTH_USERINFO_URL || 'https://www.googleapis.com/oauth2/v2/userinfo',
    scope: process.env.OAUTH_SCOPE || 'profile email'
};

// In-memory session store (use Redis or database in production)
const sessions = new Map();

// Configure OAuth 2.0 Strategy
passport.use('oauth2', new OAuth2Strategy({
    authorizationURL: OAUTH_CONFIG.authorizationURL,
    tokenURL: OAUTH_CONFIG.tokenURL,
    clientID: OAUTH_CONFIG.clientID,
    clientSecret: OAUTH_CONFIG.clientSecret,
    callbackURL: OAUTH_CONFIG.callbackURL,
    scope: OAUTH_CONFIG.scope.split(' ')
}, async (accessToken, refreshToken, params, profile, done) => {
    try {
        // OAuth2Strategy doesn't automatically fetch profile, so we do it manually
        // The 'profile' parameter here is usually undefined, so we fetch user info
        const https = require('https');
        const http = require('http');
        const url = require('url');
        
        const userInfoURL = new URL(OAUTH_CONFIG.userInfoURL);
        const protocol = userInfoURL.protocol === 'https:' ? https : http;
        
        // Fetch user info from provider
        const userInfo = await new Promise((resolve, reject) => {
            const options = {
                hostname: userInfoURL.hostname,
                port: userInfoURL.port || (userInfoURL.protocol === 'https:' ? 443 : 80),
                path: userInfoURL.pathname + userInfoURL.search,
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                    'User-Agent': 'Employee-Management-API'
                }
            };
            
            const req = protocol.request(options, (res) => {
                let data = '';
                res.on('data', (chunk) => { data += chunk; });
                res.on('end', () => {
                    if (res.statusCode >= 200 && res.statusCode < 300) {
                        try {
                            resolve(JSON.parse(data));
                        } catch (e) {
                            reject(new Error('Failed to parse user info'));
                        }
                    } else {
                        reject(new Error(`Failed to fetch user info: ${res.statusCode}`));
                    }
                });
            });
            
            req.on('error', reject);
            req.end();
        });
        
        // Create user object
        const user = {
            id: userInfo.id || userInfo.sub || userInfo.login,
            email: userInfo.email,
            name: userInfo.name || userInfo.displayName || userInfo.login,
            picture: userInfo.picture || userInfo.avatar_url,
            accessToken: accessToken,
            refreshToken: refreshToken
        };
        
        return done(null, user);
    } catch (error) {
        return done(error, null);
    }
}));

// Serialize user for session
passport.serializeUser((user, done) => {
    done(null, user.id);
});

// Deserialize user from session
passport.deserializeUser((id, done) => {
    const user = sessions.get(id);
    done(null, user || null);
});

// Generate JWT token
function generateToken(user) {
    return jwt.sign(
        { 
            id: user.id, 
            email: user.email,
            name: user.name 
        },
        JWT_SECRET,
        { expiresIn: '24h' }
    );
}

// Verify JWT token middleware
function verifyToken(req, res, next) {
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
        return res.status(401).json({ 
            success: false, 
            error: 'No authorization header provided' 
        });
    }
    
    const token = authHeader.split(' ')[1]; // Bearer <token>
    
    if (!token) {
        return res.status(401).json({ 
            success: false, 
            error: 'No token provided' 
        });
    }
    
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ 
            success: false, 
            error: 'Invalid or expired token' 
        });
    }
}

// Check if user is authenticated (for session-based auth)
function isAuthenticated(req, res, next) {
    if (req.isAuthenticated && req.isAuthenticated()) {
        return next();
    }
    
    // Check for JWT token
    const authHeader = req.headers.authorization;
    if (authHeader) {
        return verifyToken(req, res, next);
    }
    
    return res.status(401).json({ 
        success: false, 
        error: 'Authentication required' 
    });
}

module.exports = {
    passport,
    generateToken,
    verifyToken,
    isAuthenticated,
    sessions,
    OAUTH_CONFIG
};

