# Quick OAuth Setup Guide

## Option 1: Interactive Setup (Easiest)

Run the interactive setup script:

```bash
node setup_oauth.js
```

This will guide you through:
- Choosing your OAuth provider (Google/GitHub/Custom)
- Entering your credentials
- Creating the `.env` file automatically

## Option 2: Manual Setup

### Step 1: Get OAuth Credentials

#### For Google OAuth:
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable **Google+ API** (or **Google OAuth2 API**)
4. Go to **Credentials** → **Create Credentials** → **OAuth 2.0 Client ID**
5. Configure OAuth consent screen if prompted
6. Set **Application type**: Web application
7. Add **Authorized redirect URI**: `http://localhost:3001/auth/callback`
8. Copy the **Client ID** and **Client Secret**

#### For GitHub OAuth:
1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click **New OAuth App**
3. Fill in:
   - **Application name**: Employee Management API
   - **Homepage URL**: `http://localhost:3001`
   - **Authorization callback URL**: `http://localhost:3001/auth/callback`
4. Click **Register application**
5. Copy the **Client ID** and generate a **Client Secret**

### Step 2: Create .env File

Create a file named `.env` in your project root:

```env
# Server Configuration
PORT=3001
NODE_ENV=development

# Session Secret (generate a random string)
SESSION_SECRET=your-session-secret-here

# JWT Secret (generate a random string)
JWT_SECRET=your-jwt-secret-here

# Google OAuth Configuration
OAUTH_CLIENT_ID=your-google-client-id
OAUTH_CLIENT_SECRET=your-google-client-secret
OAUTH_AUTHORIZATION_URL=https://accounts.google.com/o/oauth2/v2/auth
OAUTH_TOKEN_URL=https://oauth2.googleapis.com/token
OAUTH_USERINFO_URL=https://www.googleapis.com/oauth2/v2/userinfo
OAUTH_CALLBACK_URL=http://localhost:3001/auth/callback
OAUTH_SCOPE=profile email
```

**OR for GitHub:**

```env
# Server Configuration
PORT=3001
NODE_ENV=development

# Session Secret
SESSION_SECRET=your-session-secret-here

# JWT Secret
JWT_SECRET=your-jwt-secret-here

# GitHub OAuth Configuration
OAUTH_CLIENT_ID=your-github-client-id
OAUTH_CLIENT_SECRET=your-github-client-secret
OAUTH_AUTHORIZATION_URL=https://github.com/login/oauth/authorize
OAUTH_TOKEN_URL=https://github.com/login/oauth/access_token
OAUTH_USERINFO_URL=https://api.github.com/user
OAUTH_CALLBACK_URL=http://localhost:3001/auth/callback
OAUTH_SCOPE=user:email
```

### Step 3: Generate Secrets

Generate secure random secrets:

**On Windows PowerShell:**
```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

**On Linux/Mac:**
```bash
openssl rand -base64 32
```

Replace `your-session-secret-here` and `your-jwt-secret-here` with the generated values.

### Step 4: Test OAuth

1. **Start the server:**
   ```bash
   node http.js
   ```

2. **Open in browser:**
   ```
   http://localhost:3001/auth/login
   ```

3. **You should be redirected to your OAuth provider**

4. **After login, you'll get a token**

## Verify Setup

Run the status check:

```bash
node test_oauth_status.js
```

You should see:
```
✅ .env file EXISTS
✅ Client ID: CONFIGURED
✅ Client Secret: CONFIGURED
✅ OAuth appears to be configured
```

## Troubleshooting

### "Invalid client" error
- Double-check your Client ID and Client Secret
- Make sure there are no extra spaces in `.env` file

### "redirect_uri_mismatch" error
- Verify callback URL in `.env` matches exactly: `http://localhost:3001/auth/callback`
- Check your OAuth provider settings have the same callback URL

### Server won't start
- Check for syntax errors in `.env` file
- Make sure all required variables are set

## Security Notes

⚠️ **Important:**
- Never commit `.env` file to git
- Keep your Client Secret secure
- Use strong, random secrets for SESSION_SECRET and JWT_SECRET
- In production, use HTTPS and update callback URLs

