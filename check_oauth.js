// check_oauth.js - Comprehensive OAuth functionality checker
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const PORT = 3001;
const BASE_URL = `http://localhost:${PORT}`;

// Colors for console output
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    cyan: '\x1b[36m',
    magenta: '\x1b[35m'
};

function log(message, color = 'reset') {
    console.log(`${colors[color]}${message}${colors.reset}`);
}

function makeRequest(method, path, data = null, token = null) {
    return new Promise((resolve, reject) => {
        const url = new URL(path, BASE_URL);
        const options = {
            hostname: url.hostname,
            port: url.port,
            path: url.pathname + url.search,
            method: method,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        if (token) {
            options.headers['Authorization'] = `Bearer ${token}`;
        }

        if (data) {
            const postData = JSON.stringify(data);
            options.headers['Content-Length'] = Buffer.byteLength(postData);
        }

        const req = http.request(options, (res) => {
            let responseData = '';

            res.on('data', (chunk) => {
                responseData += chunk;
            });

            res.on('end', () => {
                try {
                    const parsed = JSON.parse(responseData);
                    resolve({
                        statusCode: res.statusCode,
                        headers: res.headers,
                        data: parsed
                    });
                } catch (e) {
                    resolve({
                        statusCode: res.statusCode,
                        headers: res.headers,
                        data: responseData
                    });
                }
            });
        });

        req.on('error', (error) => {
            reject(error);
        });

        if (data) {
            req.write(JSON.stringify(data));
        }

        req.end();
    });
}

function checkEnvFile() {
    log('\n=== Checking .env Configuration ===', 'cyan');
    const envPath = path.join(process.cwd(), '.env');
    
    if (!fs.existsSync(envPath)) {
        log('❌ .env file not found!', 'red');
        log('   Create a .env file based on .env.example', 'yellow');
        return false;
    }
    
    log('✅ .env file exists', 'green');
    
    // Check for required variables
    require('dotenv').config();
    const requiredVars = [
        'OAUTH_CLIENT_ID',
        'OAUTH_CLIENT_SECRET',
        'SESSION_SECRET',
        'JWT_SECRET'
    ];
    
    let allPresent = true;
    requiredVars.forEach(varName => {
        if (!process.env[varName] || process.env[varName].includes('your-')) {
            log(`❌ ${varName} is not configured or using default value`, 'red');
            allPresent = false;
        } else {
            log(`✅ ${varName} is configured`, 'green');
        }
    });
    
    return allPresent;
}

async function checkServerRunning() {
    log('\n=== Checking Server Status ===', 'cyan');
    try {
        const result = await makeRequest('GET', '/');
        if (result.statusCode === 200) {
            log('✅ Server is running', 'green');
            log(`   Status: ${result.statusCode}`, 'blue');
            return true;
        } else {
            log(`❌ Server returned status: ${result.statusCode}`, 'red');
            return false;
        }
    } catch (error) {
        log('❌ Server is not running or not accessible', 'red');
        log(`   Error: ${error.message}`, 'red');
        log('\n   Start the server with: node http.js', 'yellow');
        return false;
    }
}

async function checkOAuthEndpoints() {
    log('\n=== Checking OAuth Endpoints ===', 'cyan');
    
    // Check /auth/login
    try {
        const loginResult = await makeRequest('GET', '/auth/login');
        if (loginResult.statusCode === 302 || loginResult.statusCode === 301) {
            log('✅ /auth/login endpoint is working (redirects to OAuth provider)', 'green');
            log(`   Redirects to: ${loginResult.headers.location || 'OAuth provider'}`, 'blue');
        } else {
            log(`⚠️  /auth/login returned status: ${loginResult.statusCode}`, 'yellow');
        }
    } catch (error) {
        log('❌ /auth/login endpoint error', 'red');
        log(`   ${error.message}`, 'red');
    }
    
    // Check /auth/me without token (should fail)
    try {
        const meResult = await makeRequest('GET', '/auth/me');
        if (meResult.statusCode === 401) {
            log('✅ /auth/me correctly requires authentication', 'green');
        } else {
            log(`⚠️  /auth/me returned unexpected status: ${meResult.statusCode}`, 'yellow');
        }
    } catch (error) {
        log('❌ /auth/me endpoint error', 'red');
    }
    
    // Check protected endpoint without token
    try {
        const employeesResult = await makeRequest('GET', '/employees');
        if (employeesResult.statusCode === 401) {
            log('✅ Protected endpoints correctly require authentication', 'green');
            log('   /employees returns 401 without token', 'blue');
        } else {
            log(`⚠️  /employees returned unexpected status: ${employeesResult.statusCode}`, 'yellow');
        }
    } catch (error) {
        log('❌ Protected endpoint check error', 'red');
    }
}

async function checkOAuthConfiguration() {
    log('\n=== Checking OAuth Configuration ===', 'cyan');
    
    require('dotenv').config();
    const config = {
        clientID: process.env.OAUTH_CLIENT_ID,
        clientSecret: process.env.OAUTH_CLIENT_SECRET,
        callbackURL: process.env.OAUTH_CALLBACK_URL || 'http://localhost:3001/auth/callback',
        authorizationURL: process.env.OAUTH_AUTHORIZATION_URL,
        tokenURL: process.env.OAUTH_TOKEN_URL
    };
    
    if (!config.clientID || config.clientID.includes('your-')) {
        log('❌ OAUTH_CLIENT_ID is not configured', 'red');
        return false;
    }
    
    if (!config.clientSecret || config.clientSecret.includes('your-')) {
        log('❌ OAUTH_CLIENT_SECRET is not configured', 'red');
        return false;
    }
    
    log('✅ OAuth Client ID is configured', 'green');
    log('✅ OAuth Client Secret is configured', 'green');
    log(`✅ Callback URL: ${config.callbackURL}`, 'green');
    
    if (config.authorizationURL) {
        log(`✅ Authorization URL: ${config.authorizationURL}`, 'green');
    }
    
    if (config.tokenURL) {
        log(`✅ Token URL: ${config.tokenURL}`, 'green');
    }
    
    return true;
}

async function provideTestingInstructions() {
    log('\n=== How to Test OAuth Flow ===', 'cyan');
    log('\n1. Manual Browser Test:', 'yellow');
    log('   a. Open your browser and go to:', 'blue');
    log(`      ${BASE_URL}/auth/login`, 'green');
    log('   b. You should be redirected to your OAuth provider', 'blue');
    log('   c. Sign in and authorize the application', 'blue');
    log('   d. You should be redirected back with a JSON response containing a token', 'blue');
    
    log('\n2. Expected Success Response:', 'yellow');
    log('   {', 'blue');
    log('     "success": true,', 'blue');
    log('     "message": "Authentication successful",', 'blue');
    log('     "user": { ... },', 'blue');
    log('     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."', 'blue');
    log('   }', 'blue');
    
    log('\n3. Test with Token:', 'yellow');
    log('   After getting the token, test protected endpoints:', 'blue');
    log('   curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3001/employees', 'green');
    
    log('\n4. Common Issues:', 'yellow');
    log('   ❌ "Invalid client" - Check OAUTH_CLIENT_ID and OAUTH_CLIENT_SECRET', 'red');
    log('   ❌ "redirect_uri_mismatch" - Check callback URL matches OAuth provider settings', 'red');
    log('   ❌ "Authentication required" - Token missing or invalid', 'red');
}

async function runAllChecks() {
    log('\n╔══════════════════════════════════════════════════════════╗', 'cyan');
    log('║     OAuth Functionality Checker                          ║', 'cyan');
    log('╚══════════════════════════════════════════════════════════╝', 'cyan');
    
    const envOk = checkEnvFile();
    const serverOk = await checkServerRunning();
    
    if (!serverOk) {
        log('\n⚠️  Cannot continue checks - server is not running', 'yellow');
        log('   Start the server first: node http.js', 'yellow');
        return;
    }
    
    await checkOAuthEndpoints();
    const configOk = checkOAuthConfiguration();
    
    log('\n=== Summary ===', 'cyan');
    if (envOk && serverOk && configOk) {
        log('✅ Basic configuration looks good!', 'green');
        log('   You can now test the OAuth flow in your browser', 'blue');
    } else {
        log('⚠️  Some configuration issues detected', 'yellow');
        log('   Please fix the issues above before testing OAuth', 'yellow');
    }
    
    await provideTestingInstructions();
    
    log('\n╔══════════════════════════════════════════════════════════╗', 'cyan');
    log('║     Check Complete                                       ║', 'cyan');
    log('╚══════════════════════════════════════════════════════════╝', 'cyan');
}

// Run all checks
runAllChecks().catch(console.error);

