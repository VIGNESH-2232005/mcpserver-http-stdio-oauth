# OAuth 2.0 Setup Guide

This guide will help you set up OAuth 2.0 authentication for the Employee Management API.

## Prerequisites

1. Node.js installed
2. An OAuth 2.0 provider account (Google, GitHub, etc.)

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Configure OAuth Provider

### Option A: Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
5. Configure the consent screen if prompted
6. Set application type to "Web application"
7. Add authorized redirect URI: `http://localhost:3001/auth/callback`
8. Copy the Client ID and Client Secret

### Option B: GitHub OAuth

1. Go to GitHub Settings → Developer settings → OAuth Apps
2. Click "New OAuth App"
3. Set Application name: "Employee Management API"
4. Set Homepage URL: `http://localhost:3001`
5. Set Authorization callback URL: `http://localhost:3001/auth/callback`
6. Copy the Client ID and Client Secret

## Step 3: Configure Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and fill in your OAuth credentials:
   ```env
   OAUTH_CLIENT_ID=your-client-id-here
   OAUTH_CLIENT_SECRET=your-client-secret-here
   SESSION_SECRET=generate-a-random-string-here
   JWT_SECRET=generate-another-random-string-here
   ```

3. Generate secure secrets:
   ```bash
   # On Linux/Mac:
   openssl rand -base64 32
   
   # On Windows PowerShell:
   [Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
   ```

## Step 4: Start the Server

```bash
node http.js
```

## Step 5: Test Authentication

### Browser-based Flow:

1. Open: `http://localhost:3001/auth/login`
2. You'll be redirected to your OAuth provider
3. After authentication, you'll be redirected back with a token

### API Flow (using JWT):

1. First, authenticate via browser to get a token
2. Use the token in API requests:
   ```bash
   curl -H "Authorization: Bearer YOUR_TOKEN_HERE" http://localhost:3001/employees
   ```

## API Endpoints

### Authentication Endpoints:
- `GET /auth/login` - Start OAuth login flow
- `GET /auth/callback` - OAuth callback (handled automatically)
- `POST /auth/logout` - Logout
- `GET /auth/me` - Get current user info (requires auth)

### Protected Employee Endpoints:
All require authentication via Bearer token or session:

- `GET /employees` - List all employees
- `GET /employees?department=Engineering` - Filter by department
- `POST /employees` - Add new employee
- `PUT /employees/:id` - Update employee
- `DELETE /employees/:id` - Delete employee

## Example Usage

### Using cURL with JWT:

```bash
# Get token (after OAuth login in browser)
TOKEN="your-jwt-token-here"

# List employees
curl -H "Authorization: Bearer $TOKEN" http://localhost:3001/employees

# Add employee
curl -X POST \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","department":"Engineering"}' \
  http://localhost:3001/employees

# Update employee
curl -X PUT \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe"}' \
  http://localhost:3001/employees/E001

# Delete employee
curl -X DELETE \
  -H "Authorization: Bearer $TOKEN" \
  http://localhost:3001/employees/E001
```

## Security Notes

⚠️ **Important for Production:**

1. Change all default secrets in `.env`
2. Use HTTPS in production
3. Set `NODE_ENV=production` for secure cookies
4. Consider using Redis or a database for session storage
5. Implement rate limiting
6. Add CORS restrictions to specific origins
7. Use environment-specific OAuth callback URLs

## Troubleshooting

### "Invalid client" error:
- Check that your Client ID and Secret are correct
- Verify the callback URL matches exactly

### "Redirect URI mismatch":
- Ensure the callback URL in `.env` matches the one configured in your OAuth provider

### Token not working:
- Check that you're including "Bearer " before the token
- Verify the token hasn't expired (24h default)

