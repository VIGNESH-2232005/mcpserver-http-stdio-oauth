// Quick OAuth status check
require('dotenv').config();

console.log('\n=== OAuth Status Check ===\n');

// Check .env file
const fs = require('fs');
const envExists = fs.existsSync('.env');
console.log(`.env file: ${envExists ? '✅ EXISTS' : '❌ NOT FOUND'}`);

// Check OAuth configuration
const clientID = process.env.OAUTH_CLIENT_ID || 'your-client-id';
const clientSecret = process.env.OAUTH_CLIENT_SECRET || 'your-client-secret';

console.log(`\nOAuth Configuration:`);
console.log(`  Client ID: ${clientID.includes('your-') ? '❌ NOT CONFIGURED' : '✅ CONFIGURED'}`);
console.log(`  Client Secret: ${clientSecret.includes('your-') ? '❌ NOT CONFIGURED' : '✅ CONFIGURED'}`);

// Final verdict
if (!envExists || clientID.includes('your-') || clientSecret.includes('your-')) {
    console.log('\n❌ OAuth is NOT configured and will NOT work');
    console.log('\nTo fix:');
    console.log('1. Create a .env file');
    console.log('2. Add your OAuth credentials');
    console.log('3. See OAUTH_SETUP.md for detailed instructions');
} else {
    console.log('\n✅ OAuth appears to be configured');
    console.log('   Test it by running: node http.js');
    console.log('   Then visit: http://localhost:3001/auth/login');
}

