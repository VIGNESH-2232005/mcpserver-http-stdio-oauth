// test_with_token.js - Example script showing how to use tokens
const http = require('http');

// Your token from OAuth login
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTQ5MTgwMjgwLCJlbWFpbCI6bnVsbCwibmFtZSI6IlZJR05FU0gtMjIzMjAwNSIsImlhdCI6MTc2NDkxNjY5MSwiZXhwIjoxNzY1MDAzMDkxfQ.96PpzEUhoCCAlOIxmd78qmwwKZcdmoJVKuvxEsb4B4M";

function makeRequest(method, path, data = null) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 3001,
            path: path,
            method: method,
            headers: {
                'Authorization': `Bearer ${TOKEN}`,
                'Content-Type': 'application/json'
            }
        };

        const req = http.request(options, (res) => {
            let responseData = '';

            res.on('data', (chunk) => {
                responseData += chunk;
            });

            res.on('end', () => {
                try {
                    resolve({
                        statusCode: res.statusCode,
                        data: JSON.parse(responseData)
                    });
                } catch (e) {
                    resolve({
                        statusCode: res.statusCode,
                        data: responseData
                    });
                }
            });
        });

        req.on('error', reject);

        if (data) {
            req.write(JSON.stringify(data));
        }

        req.end();
    });
}

async function testToken() {
    console.log('╔══════════════════════════════════════════════════════════╗');
    console.log('║     Testing API with Token                              ║');
    console.log('╚══════════════════════════════════════════════════════════╝\n');

    try {
        // Test 1: Get user info
        console.log('1. Testing /auth/me...');
        const userInfo = await makeRequest('GET', '/auth/me');
        console.log(`   Status: ${userInfo.statusCode}`);
        console.log(`   User: ${userInfo.data.user.name} (ID: ${userInfo.data.user.id})\n`);

        // Test 2: List employees
        console.log('2. Testing GET /employees...');
        const employees = await makeRequest('GET', '/employees');
        console.log(`   Status: ${employees.statusCode}`);
        console.log(`   Found ${employees.data.data.length} employees:\n`);
        employees.data.data.forEach(emp => {
            console.log(`   - ${emp.id}: ${emp.name} (${emp.department})`);
        });
        console.log('');

        // Test 3: Add employee
        console.log('3. Testing POST /employees...');
        const newEmployee = await makeRequest('POST', '/employees', {
            name: 'Test User',
            department: 'Testing'
        });
        console.log(`   Status: ${newEmployee.statusCode}`);
        console.log(`   Result: ${newEmployee.data.message}\n`);

        // Test 4: List employees again (to see new one)
        console.log('4. Listing employees again...');
        const employees2 = await makeRequest('GET', '/employees');
        console.log(`   Now have ${employees2.data.data.length} employees\n`);

        console.log('✅ All tests passed! Token is working correctly.\n');

    } catch (error) {
        console.error('❌ Error:', error.message);
        console.log('\nMake sure:');
        console.log('1. Server is running: node http.js');
        console.log('2. Token is valid (not expired)');
        console.log('3. Token format is correct');
    }
}

testToken();

