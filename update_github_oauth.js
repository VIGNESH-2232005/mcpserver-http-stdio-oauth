// update_github_oauth.js - Update .env with GitHub OAuth credentials
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// GitHub OAuth credentials
const CLIENT_ID = 'Ov23li43uN2kRkowNJCg';
const CLIENT_SECRET = process.argv[2] || 'YOUR_CLIENT_SECRET_HERE'; // Pass as command line argument

const envPath = path.join(process.cwd(), '.env');

// Read existing .env or create new
let envContent = '';
if (fs.existsSync(envPath)) {
    envContent = fs.readFileSync(envPath, 'utf8');
} else {
    // Create new .env with defaults
    const sessionSecret = crypto.randomBytes(32).toString('base64');
    const jwtSecret = crypto.randomBytes(32).toString('base64');
    envContent = `# Server Configuration
PORT=3001
NODE_ENV=development

# Session Secret (auto-generated)
SESSION_SECRET=${sessionSecret}

# JWT Secret (auto-generated)
JWT_SECRET=${jwtSecret}

`;
}

// Remove old OAuth config
const lines = envContent.split('\n');
let newLines = [];
let skipOAuth = false;

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Skip OAuth-related lines
    if (line.trim().startsWith('OAUTH_')) {
        continue;
    }
    
    // Skip OAuth comment sections
    if (line.includes('# OAuth') || line.includes('# Google') || line.includes('# GitHub')) {
        skipOAuth = true;
        continue;
    }
    
    // Stop skipping after empty line
    if (skipOAuth && line.trim() === '') {
        skipOAuth = false;
    }
    
    if (!skipOAuth) {
        newLines.push(line);
    }
}

// Add GitHub OAuth configuration
newLines.push('');
newLines.push('# GitHub OAuth Configuration');
newLines.push(`OAUTH_CLIENT_ID=${CLIENT_ID}`);
newLines.push(`OAUTH_CLIENT_SECRET=${CLIENT_SECRET}`);
newLines.push('OAUTH_AUTHORIZATION_URL=https://github.com/login/oauth/authorize');
newLines.push('OAUTH_TOKEN_URL=https://github.com/login/oauth/access_token');
newLines.push('OAUTH_USERINFO_URL=https://api.github.com/user');
newLines.push('OAUTH_CALLBACK_URL=http://localhost:3001/auth/callback');
newLines.push('OAUTH_SCOPE=user:email');

// Write updated .env
fs.writeFileSync(envPath, newLines.join('\n'));

console.log('\n✅ GitHub OAuth configured!');
console.log(`\nClient ID: ${CLIENT_ID}`);
console.log(`Client Secret: ${CLIENT_SECRET === 'YOUR_CLIENT_SECRET_HERE' ? '⚠️  NOT SET - Please update manually' : '✅ Set'}`);
console.log('\n.env file updated with GitHub OAuth settings.');
console.log('\n⚠️  If Client Secret is not set, update .env manually with your GitHub Client Secret.');
console.log('   Get it from: https://github.com/settings/developers');
console.log('\nNext steps:');
console.log('1. If Client Secret is missing, add it to .env file');
console.log('2. Restart the server: node http.js');
console.log('3. Test OAuth: http://localhost:3001/auth/login\n');

