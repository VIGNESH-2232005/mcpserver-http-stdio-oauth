// test_oauth.js - Script to test OAuth endpoints and show output
const http = require('http');

const PORT = 3001;
const BASE_URL = `http://localhost:${PORT}`;

// Colors for console output
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    cyan: '\x1b[36m'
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

async function testOAuth() {
    log('\n=== OAuth Testing Guide ===\n', 'cyan');
    
    log('1. Testing API Root Endpoint:', 'yellow');
    try {
        const result = await makeRequest('GET', '/');
        log(`Status: ${result.statusCode}`, result.statusCode === 200 ? 'green' : 'red');
        log('Response:', 'blue');
        console.log(JSON.stringify(result.data, null, 2));
    } catch (error) {
        log(`Error: ${error.message}`, 'red');
        log('\n⚠️  Make sure the server is running: node http.js', 'yellow');
        return;
    }

    log('\n2. Testing /auth/me (without token - should fail):', 'yellow');
    try {
        const result = await makeRequest('GET', '/auth/me');
        log(`Status: ${result.statusCode}`, result.statusCode === 401 ? 'green' : 'red');
        log('Response:', 'blue');
        console.log(JSON.stringify(result.data, null, 2));
    } catch (error) {
        log(`Error: ${error.message}`, 'red');
    }

    log('\n3. Testing /employees (without token - should fail):', 'yellow');
    try {
        const result = await makeRequest('GET', '/employees');
        log(`Status: ${result.statusCode}`, result.statusCode === 401 ? 'green' : 'red');
        log('Response:', 'blue');
        console.log(JSON.stringify(result.data, null, 2));
    } catch (error) {
        log(`Error: ${error.message}`, 'red');
    }

    log('\n=== Manual OAuth Flow Testing ===\n', 'cyan');
    log('To test OAuth authentication:', 'yellow');
    log('1. Open your browser and go to:', 'blue');
    log(`   ${BASE_URL}/auth/login`, 'green');
    log('\n2. You will be redirected to your OAuth provider (Google/GitHub)', 'yellow');
    log('3. After authentication, you will be redirected back with a token', 'yellow');
    log('4. Copy the token from the response', 'yellow');
    log('\n5. Then test protected endpoints with the token:', 'yellow');
    log('   curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3001/employees', 'green');
    
    log('\n=== Alternative: Check OAuth Configuration ===\n', 'cyan');
    log('Check your .env file for OAuth settings:', 'yellow');
    log('  - OAUTH_CLIENT_ID', 'blue');
    log('  - OAUTH_CLIENT_SECRET', 'blue');
    log('  - OAUTH_CALLBACK_URL', 'blue');
    log('\nMake sure these match your OAuth provider settings!', 'yellow');
}

// Run tests
testOAuth().catch(console.error);

