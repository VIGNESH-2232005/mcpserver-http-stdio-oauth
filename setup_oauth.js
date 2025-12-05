// setup_oauth.js - Interactive OAuth setup helper
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function question(prompt) {
    return new Promise((resolve) => {
        rl.question(prompt, resolve);
    });
}

function generateSecret() {
    return require('crypto').randomBytes(32).toString('base64');
}

async function setupOAuth() {
    console.log('\n╔══════════════════════════════════════════════════════════╗');
    console.log('║     OAuth Setup Helper                                  ║');
    console.log('╚══════════════════════════════════════════════════════════╝\n');
    
    console.log('This will help you create a .env file with OAuth credentials.\n');
    
    // Check if .env already exists
    const envPath = path.join(process.cwd(), '.env');
    if (fs.existsSync(envPath)) {
        const overwrite = await question('⚠️  .env file already exists. Overwrite? (y/n): ');
        if (overwrite.toLowerCase() !== 'y') {
            console.log('Setup cancelled.');
            rl.close();
            return;
        }
    }
    
    console.log('\n=== Step 1: Choose OAuth Provider ===\n');
    console.log('1. Google OAuth');
    console.log('2. GitHub OAuth');
    console.log('3. Custom OAuth Provider\n');
    
    const providerChoice = await question('Select provider (1-3): ');
    
    let config = {
        PORT: '3001',
        NODE_ENV: 'development',
        SESSION_SECRET: generateSecret(),
        JWT_SECRET: generateSecret()
    };
    
    if (providerChoice === '1') {
        // Google OAuth
        console.log('\n=== Google OAuth Setup ===\n');
        console.log('To get Google OAuth credentials:');
        console.log('1. Go to: https://console.cloud.google.com/');
        console.log('2. Create a new project or select existing');
        console.log('3. Enable Google+ API');
        console.log('4. Go to Credentials → Create OAuth 2.0 Client ID');
        console.log('5. Set Application type: Web application');
        console.log('6. Add Authorized redirect URI: http://localhost:3001/auth/callback\n');
        
        config.OAUTH_CLIENT_ID = await question('Enter Google Client ID: ');
        config.OAUTH_CLIENT_SECRET = await question('Enter Google Client Secret: ');
        config.OAUTH_AUTHORIZATION_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
        config.OAUTH_TOKEN_URL = 'https://oauth2.googleapis.com/token';
        config.OAUTH_USERINFO_URL = 'https://www.googleapis.com/oauth2/v2/userinfo';
        config.OAUTH_CALLBACK_URL = 'http://localhost:3001/auth/callback';
        config.OAUTH_SCOPE = 'profile email';
        
    } else if (providerChoice === '2') {
        // GitHub OAuth
        console.log('\n=== GitHub OAuth Setup ===\n');
        console.log('To get GitHub OAuth credentials:');
        console.log('1. Go to: https://github.com/settings/developers');
        console.log('2. Click "New OAuth App"');
        console.log('3. Set Application name: Employee Management API');
        console.log('4. Set Homepage URL: http://localhost:3001');
        console.log('5. Set Authorization callback URL: http://localhost:3001/auth/callback\n');
        
        config.OAUTH_CLIENT_ID = await question('Enter GitHub Client ID: ');
        config.OAUTH_CLIENT_SECRET = await question('Enter GitHub Client Secret: ');
        config.OAUTH_AUTHORIZATION_URL = 'https://github.com/login/oauth/authorize';
        config.OAUTH_TOKEN_URL = 'https://github.com/login/oauth/access_token';
        config.OAUTH_USERINFO_URL = 'https://api.github.com/user';
        config.OAUTH_CALLBACK_URL = 'http://localhost:3001/auth/callback';
        config.OAUTH_SCOPE = 'user:email';
        
    } else {
        // Custom OAuth
        console.log('\n=== Custom OAuth Provider Setup ===\n');
        config.OAUTH_CLIENT_ID = await question('Enter OAuth Client ID: ');
        config.OAUTH_CLIENT_SECRET = await question('Enter OAuth Client Secret: ');
        config.OAUTH_AUTHORIZATION_URL = await question('Enter Authorization URL: ');
        config.OAUTH_TOKEN_URL = await question('Enter Token URL: ');
        config.OAUTH_USERINFO_URL = await question('Enter User Info URL: ');
        config.OAUTH_CALLBACK_URL = await question('Enter Callback URL (default: http://localhost:3001/auth/callback): ') || 'http://localhost:3001/auth/callback';
        config.OAUTH_SCOPE = await question('Enter OAuth Scope (default: profile email): ') || 'profile email';
    }
    
    // Create .env file content
    const envContent = `# Server Configuration
PORT=${config.PORT}
NODE_ENV=${config.NODE_ENV}

# Session Secret (auto-generated)
SESSION_SECRET=${config.SESSION_SECRET}

# JWT Secret (auto-generated)
JWT_SECRET=${config.JWT_SECRET}

# OAuth 2.0 Configuration
OAUTH_CLIENT_ID=${config.OAUTH_CLIENT_ID}
OAUTH_CLIENT_SECRET=${config.OAUTH_CLIENT_SECRET}
OAUTH_AUTHORIZATION_URL=${config.OAUTH_AUTHORIZATION_URL}
OAUTH_TOKEN_URL=${config.OAUTH_TOKEN_URL}
OAUTH_USERINFO_URL=${config.OAUTH_USERINFO_URL}
OAUTH_CALLBACK_URL=${config.OAUTH_CALLBACK_URL}
OAUTH_SCOPE=${config.OAUTH_SCOPE}
`;
    
    // Write .env file
    fs.writeFileSync(envPath, envContent);
    
    console.log('\n✅ .env file created successfully!\n');
    console.log('Next steps:');
    console.log('1. Verify your OAuth provider settings match the callback URL');
    console.log('2. Start the server: node http.js');
    console.log('3. Test OAuth: http://localhost:3001/auth/login');
    console.log('\n⚠️  Keep your .env file secure and never commit it to git!\n');
    
    rl.close();
}

setupOAuth().catch((error) => {
    console.error('Error:', error.message);
    rl.close();
    process.exit(1);
});

