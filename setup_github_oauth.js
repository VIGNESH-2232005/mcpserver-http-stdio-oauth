// setup_github_oauth.js - Quick GitHub OAuth configuration
const fs = require('fs');
const path = require('path');
const readline = require('readline');
const crypto = require('crypto');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function question(prompt) {
    return new Promise((resolve) => {
        rl.question(prompt, resolve);
    });
}

async function setupGitHubOAuth() {
    console.log('\n╔══════════════════════════════════════════════════════════╗');
    console.log('║     GitHub OAuth Setup                                    ║');
    console.log('╚══════════════════════════════════════════════════════════╝\n');
    
    console.log('To get GitHub OAuth credentials:');
    console.log('1. Go to: https://github.com/settings/developers');
    console.log('2. Click "New OAuth App"');
    console.log('3. Fill in:');
    console.log('   - Application name: Employee Management API');
    console.log('   - Homepage URL: http://localhost:3001');
    console.log('   - Authorization callback URL: http://localhost:3001/auth/callback');
    console.log('4. Click "Register application"');
    console.log('5. Copy your Client ID and generate a Client Secret\n');
    
    const clientID = await question('Enter your GitHub Client ID: ');
    const clientSecret = await question('Enter your GitHub Client Secret: ');
    
    // Check if .env exists and read it
    const envPath = path.join(process.cwd(), '.env');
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
    
    // Update or add GitHub OAuth configuration
    const githubOAuthConfig = `
# GitHub OAuth Configuration
OAUTH_CLIENT_ID=${clientID}
OAUTH_CLIENT_SECRET=${clientSecret}
OAUTH_AUTHORIZATION_URL=https://github.com/login/oauth/authorize
OAUTH_TOKEN_URL=https://github.com/login/oauth/access_token
OAUTH_USERINFO_URL=https://api.github.com/user
OAUTH_CALLBACK_URL=http://localhost:3001/auth/callback
OAUTH_SCOPE=user:email
`;
    
    // Remove old OAuth config if exists
    const lines = envContent.split('\n');
    let inOAuthSection = false;
    let newLines = [];
    
    for (let line of lines) {
        if (line.trim().startsWith('#') && (line.includes('OAuth') || line.includes('Google') || line.includes('GitHub'))) {
            inOAuthSection = true;
            continue;
        }
        if (inOAuthSection && line.trim().startsWith('OAUTH_')) {
            continue;
        }
        if (inOAuthSection && line.trim() === '') {
            inOAuthSection = false;
        }
        if (!inOAuthSection) {
            newLines.push(line);
        }
    }
    
    // Add GitHub OAuth config
    newLines.push(githubOAuthConfig);
    
    // Write updated .env
    fs.writeFileSync(envPath, newLines.join('\n'));
    
    console.log('\n✅ GitHub OAuth configured successfully!');
    console.log('\n.env file updated with:');
    console.log('  - GitHub Client ID');
    console.log('  - GitHub Client Secret');
    console.log('  - GitHub OAuth URLs');
    console.log('\nNext steps:');
    console.log('1. Restart the server: node http.js');
    console.log('2. Test OAuth: http://localhost:3001/auth/login');
    console.log('\n⚠️  Make sure your GitHub OAuth App callback URL is:');
    console.log('   http://localhost:3001/auth/callback\n');
    
    rl.close();
}

setupGitHubOAuth().catch((error) => {
    console.error('Error:', error.message);
    rl.close();
    process.exit(1);
});

