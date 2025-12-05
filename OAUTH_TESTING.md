# How to Check OAuth Output

This guide shows you how to test and check the OAuth authentication output.

## Prerequisites

1. Make sure you have a `.env` file with OAuth credentials configured
2. Start the HTTP server: `node http.js`

## Method 1: Browser Testing (Easiest)

### Step 1: Start the Server
```bash
node http.js
```

You should see:
```
Employee Management HTTP server running at http://localhost:3001
OAuth Login: http://localhost:3001/auth/login
```

### Step 2: Test OAuth Login Flow

1. **Open in browser:**
   ```
   http://localhost:3001/auth/login
   ```

2. **You'll be redirected to your OAuth provider** (Google/GitHub)
   - Sign in with your account
   - Authorize the application

3. **After authorization, you'll be redirected back** to:
   ```
   http://localhost:3001/auth/callback
   ```

4. **Check the output** - You'll see JSON response like:
   ```json
   {
     "success": true,
     "message": "Authentication successful",
     "user": {
       "id": "123456789",
       "email": "user@example.com",
       "name": "John Doe"
     },
     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   }
   ```

5. **Copy the token** from the response

### Step 3: Test Protected Endpoints

Use the token to access protected endpoints:

**Using cURL:**
```bash
# Replace YOUR_TOKEN with the token from step 4
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3001/employees
```

**Using Browser (with extension):**
- Install a REST client extension (like REST Client for VS Code)
- Set header: `Authorization: Bearer YOUR_TOKEN`
- Make GET request to: `http://localhost:3001/employees`

## Method 2: Using the Test Script

Run the automated test script:

```bash
node test_oauth.js
```

This will:
- Test the API root endpoint
- Test protected endpoints without auth (should fail)
- Show you the OAuth flow instructions

## Method 3: Check Server Logs

The server outputs information to the console:

```bash
node http.js
```

Watch for:
- Server startup messages
- OAuth redirect URLs
- Error messages if OAuth is misconfigured

## Method 4: Test Individual Endpoints

### Check API Status
```bash
curl http://localhost:3001/
```

**Expected Output:**
```json
{
  "message": "Employee Management API",
  "version": "1.0.0",
  "authentication": {
    "login": "/auth/login",
    "callback": "/auth/callback",
    "logout": "POST /auth/logout",
    "me": "GET /auth/me"
  },
  ...
}
```

### Test Authentication (Should Fail Without Token)
```bash
curl http://localhost:3001/employees
```

**Expected Output (401 Unauthorized):**
```json
{
  "success": false,
  "error": "Authentication required"
}
```

### Test with Token (After OAuth Login)
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3001/employees
```

**Expected Output (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "E001",
      "name": "gopal",
      "department": "Engineering"
    },
    ...
  ]
}
```

## Method 5: Check OAuth Configuration

### Verify .env File
Make sure your `.env` file has:
```env
OAUTH_CLIENT_ID=your-client-id
OAUTH_CLIENT_SECRET=your-client-secret
OAUTH_CALLBACK_URL=http://localhost:3001/auth/callback
SESSION_SECRET=your-session-secret
JWT_SECRET=your-jwt-secret
```

### Common Issues and Outputs

**Issue 1: OAuth Not Configured**
```
Error: Invalid client
```
**Solution:** Check your `.env` file has correct OAuth credentials

**Issue 2: Callback URL Mismatch**
```
Error: redirect_uri_mismatch
```
**Solution:** Ensure `OAUTH_CALLBACK_URL` in `.env` matches your OAuth provider settings

**Issue 3: Invalid Token**
```json
{
  "success": false,
  "error": "Invalid or expired token"
}
```
**Solution:** Token expired (24h default) or invalid. Re-authenticate.

## Quick Test Checklist

- [ ] Server starts without errors
- [ ] `/` endpoint returns API info
- [ ] `/auth/login` redirects to OAuth provider
- [ ] OAuth callback returns token
- [ ] `/employees` without token returns 401
- [ ] `/employees` with token returns employee list
- [ ] `/auth/me` with token returns user info

## Debugging Tips

1. **Check server console** for error messages
2. **Verify OAuth provider settings** match your `.env` file
3. **Test with Postman/Insomnia** for easier token management
4. **Check browser network tab** to see OAuth redirect flow
5. **Verify token format** - should start with `eyJ` (JWT)

## Example Full Flow Output

```
1. GET /auth/login
   → Redirects to: https://accounts.google.com/o/oauth2/v2/auth?...

2. User authenticates with Google

3. GET /auth/callback?code=...
   → Response:
   {
     "success": true,
     "message": "Authentication successful",
     "user": { ... },
     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   }

4. GET /employees (with Bearer token)
   → Response:
   {
     "success": true,
     "data": [ ... ]
   }
```

