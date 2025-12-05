# Start OAuth Login

## Quick Start

### Step 1: Server is Running ✅
The server should now be running on `http://localhost:3001`

### Step 2: Open OAuth Login

**Open this URL in your browser:**
```
http://localhost:3001/auth/login
```

### Step 3: What Happens Next

1. **You'll be redirected to GitHub** to sign in
2. **Sign in with your GitHub account**
3. **Authorize the application**
4. **You'll be redirected back** with a JSON response containing:
   - Your user information
   - A JWT token

### Step 4: Use Your Token

Copy the token from the response and use it to access protected endpoints:

```bash
# Example: List employees
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3001/employees
```

## Alternative: Test API Status

Check if server is running:
```
http://localhost:3001/
```

## Troubleshooting

**Server not running?**
```bash
node http.js
```

**OAuth not working?**
- Check `.env` file has GitHub credentials
- Verify callback URL matches: `http://localhost:3001/auth/callback`
- Run: `node test_oauth_status.js`

## Quick Commands

```bash
# Check OAuth status
node test_oauth_status.js

# Test with token (after login)
node test_with_token.js

# Check server status
curl http://localhost:3001/
```

