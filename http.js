// http.js - HTTP REST API server for Employee Management with OAuth
const express = require('express');
const session = require('express-session');
const tools = require('./tools');
const { passport, generateToken, verifyToken, isAuthenticated, sessions, OAUTH_CONFIG } = require('./auth');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware to parse JSON bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET || 'your-session-secret-change-in-production',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: process.env.NODE_ENV === 'production', // HTTPS only in production
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
}));

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// CORS middleware (updated for OAuth)
app.use((req, res, next) => {
    const origin = req.headers.origin;
    res.header('Access-Control-Allow-Origin', origin || '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.header('Access-Control-Allow-Credentials', 'true');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

// ==================== OAuth Routes ====================

// OAuth login - redirects to OAuth provider
app.get('/auth/login', passport.authenticate('oauth2', {
    scope: OAUTH_CONFIG.scope.split(' ')
}));

// OAuth callback - handles response from OAuth provider
app.get('/auth/callback',
    passport.authenticate('oauth2', { failureRedirect: '/auth/failure' }),
    (req, res) => {
        // Store user in session
        sessions.set(req.user.id, req.user);
        
        // Generate JWT token
        const token = generateToken(req.user);
        
        // Return token (you can redirect to a frontend page with token)
        res.json({
            success: true,
            message: 'Authentication successful',
            user: {
                id: req.user.id,
                email: req.user.email,
                name: req.user.name
            },
            token: token,
            // For browser-based apps, you might want to redirect:
            // res.redirect(`/dashboard?token=${token}`);
        });
    }
);

// OAuth failure
app.get('/auth/failure', (req, res) => {
    res.status(401).json({
        success: false,
        error: 'Authentication failed'
    });
});

// Logout
app.post('/auth/logout', (req, res) => {
    if (req.user) {
        sessions.delete(req.user.id);
    }
    req.logout((err) => {
        if (err) {
            return res.status(500).json({ success: false, error: err.message });
        }
        res.json({ success: true, message: 'Logged out successfully' });
    });
});

// Get current user info
app.get('/auth/me', isAuthenticated, (req, res) => {
    res.json({
        success: true,
        user: {
            id: req.user.id,
            email: req.user.email,
            name: req.user.name
        }
    });
});

// ==================== Public Routes ====================

// Health check endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Employee Management API',
        version: '1.0.0',
        authentication: {
            login: '/auth/login',
            callback: '/auth/callback',
            logout: 'POST /auth/logout',
            me: 'GET /auth/me'
        },
        endpoints: {
            'GET /employees': 'List all employees (requires auth, optional ?department=name query param)',
            'POST /employees': 'Add a new employee (requires auth)',
            'PUT /employees/:id': 'Update an employee (requires auth)',
            'DELETE /employees/:id': 'Delete an employee (requires auth)'
        },
        note: 'All employee endpoints require authentication. Use Bearer token in Authorization header or session cookie.'
    });
});

// ==================== Protected Routes ====================

// List employees
app.get('/employees', isAuthenticated, async (req, res) => {
    try {
        const department = req.query.department;
        const result = await tools.list_employees(department ? { department } : {});
        const employees = JSON.parse(result);
        res.json({ success: true, data: employees });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Add employee
app.post('/employees', isAuthenticated, async (req, res) => {
    try {
        const { name, department } = req.body;
        if (!name || !department) {
            return res.status(400).json({
                success: false,
                error: 'Name and department are required'
            });
        }
        const result = await tools.add_employee({ name, department });
        res.json({ success: true, message: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Update employee
app.put('/employees/:id', isAuthenticated, async (req, res) => {
    try {
        const { id } = req.params;
        const { name, department } = req.body;
        const updateData = { id };
        if (name) updateData.name = name;
        if (department) updateData.department = department;
        
        const result = await tools.update_employee(updateData);
        if (result.startsWith('Error:')) {
            return res.status(404).json({ success: false, error: result });
        }
        res.json({ success: true, message: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Delete employee
app.delete('/employees/:id', isAuthenticated, async (req, res) => {
    try {
        const { id } = req.params;
        const result = await tools.delete_employee({ id });
        if (result.startsWith('Error:')) {
            return res.status(404).json({ success: false, error: result });
        }
        res.json({ success: true, message: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        error: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Employee Management HTTP server running at http://localhost:${PORT}`);
    console.log(`API Documentation: http://localhost:${PORT}/`);
    console.log(`OAuth Login: http://localhost:${PORT}/auth/login`);
    console.log('\n⚠️  Make sure to configure OAuth credentials in .env file');
});
