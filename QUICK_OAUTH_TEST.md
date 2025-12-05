# Quick Guide: How to Check OAuth Output

## Step 1: Start the Server

```bash
node http.js
```

You should see:
```
Employee Management HTTP server running at http://localhost:3001
OAuth Login: http://localhost:3001/auth/login
```

## Step 2: Test OAuth in Browser

### Option A: Full OAuth Flow (Recommended)

1. **Open in browser:**
   ```
   http://localhost:3001/auth/login
   ```

2. **You'll be redirected to OAuth provider** (Google/GitHub)
   - Sign in
   - Authorize the app

3. **After authorization, check the output:**
   - You'll see JSON response with your token:
   ```json
   {
     "success": true,
     "message": "Authentication successful",
     "user": {
       "id": "123456789",
       "email": "your@email.com",
       "name": "Your Name"
     },
     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   }
   ```

4. **Copy the token** and use it to access protected endpoints

### Option B: Test Endpoints Directly

**Test without authentication (should fail):**
```bash
curl http://localhost:3001/employees
```

**Output:**
```json
{
  "success": false,
  "error": "Authentication required"
}
```

**Test with token (after OAuth login):**
```bash
curl -H "Authorization: Bearer YOUR_TOKEN_HERE" http://localhost:3001/employees
```

**Output:**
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

## Step 3: Check Server Console Output

Watch the terminal where `node http.js` is running. You'll see:
- Server startup messages
- Any OAuth errors
- Request logs (if you add logging)

## Step 4: Test Authentication Endpoints

**Check current user (requires token):**
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3001/auth/me
```

**Output:**
```json
{
  "success": true,
  "user": {
    "id": "123456789",
    "email": "your@email.com",
    "name": "Your Name"
  }
}
```

**Logout:**
```bash
curl -X POST http://localhost:3001/auth/logout
```

## Common OAuth Outputs to Check

### ✅ Success Output
```json
{
  "success": true,
  "message": "Authentication successful",
  "user": { ... },
  "token": "..."
}
```

### ❌ Error Outputs

**Not authenticated:**
```json
{
  "success": false,
  "error": "Authentication required"
}
```

**Invalid token:**
```json
{
  "success": false,
  "error": "Invalid or expired token"
}
```

**OAuth failure:**
```json
{
  "success": false,
  "error": "Authentication failed"
}
```

## Quick Test Commands

```bash
# 1. Check API status
curl http://localhost:3001/

# 2. Test OAuth login (opens in browser)
# Open: http://localhost:3001/auth/login

# 3. Test protected endpoint (should fail)
curl http://localhost:3001/employees

# 4. Test with token (replace YOUR_TOKEN)
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3001/employees

# 5. Check user info
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3001/auth/me
```

