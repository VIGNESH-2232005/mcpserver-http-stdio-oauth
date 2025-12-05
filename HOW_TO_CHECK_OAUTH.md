# How to Check if OAuth Works

## Quick Check Method

### Step 1: Run the OAuth Checker Script

```bash
node check_oauth.js
```

This script will automatically check:
- ✅ If .env file exists and is configured
- ✅ If server is running
- ✅ If OAuth endpoints are accessible
- ✅ If authentication is working correctly

### Step 2: Manual Browser Test (Most Reliable)

1. **Start the server:**
   ```bash
   node http.js
   ```

2. **Open in browser:**
   ```
   http://localhost:3001/auth/login
   ```

3. **What to expect:**
   - ✅ **OAuth WORKS** if: You get redirected to Google/GitHub login page
   - ❌ **OAuth NOT WORKING** if: You see an error like "Invalid client" or "redirect_uri_mismatch"

4. **After login, check the response:**
   - ✅ **OAuth WORKS** if: You see JSON with a token:
     ```json
     {
       "success": true,
       "message": "Authentication successful",
       "user": { ... },
       "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
     }
     ```
   - ❌ **OAuth NOT WORKING** if: You see an error message

### Step 3: Test Protected Endpoints

**Without token (should fail):**
```bash
curl http://localhost:3001/employees
```
**Expected:** `{"success": false, "error": "Authentication required"}`

**With token (should work):**
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3001/employees
```
**Expected:** `{"success": true, "data": [...]}`

## Checklist: Is OAuth Working?

- [ ] Server starts without errors
- [ ] `/auth/login` redirects to OAuth provider
- [ ] Can sign in with OAuth provider
- [ ] Get redirected back with a token
- [ ] Token works to access `/employees`
- [ ] `/auth/me` returns user info with token

## Common Issues and Solutions

### Issue 1: "Invalid client"
**Problem:** OAuth credentials not configured
**Solution:** 
- Check `.env` file exists
- Verify `OAUTH_CLIENT_ID` and `OAUTH_CLIENT_SECRET` are set
- Make sure they match your OAuth provider settings

### Issue 2: "redirect_uri_mismatch"
**Problem:** Callback URL doesn't match
**Solution:**
- Check `OAUTH_CALLBACK_URL` in `.env` is: `http://localhost:3001/auth/callback`
- Verify this exact URL is added in your OAuth provider settings

### Issue 3: Server not running
**Problem:** `node http.js` not started
**Solution:** Start the server first

### Issue 4: "Authentication required"
**Problem:** Token missing or expired
**Solution:** 
- Make sure you're including `Authorization: Bearer TOKEN` header
- Token expires after 24 hours - get a new one

## Quick Test Commands

```bash
# 1. Check if server is running
curl http://localhost:3001/

# 2. Check OAuth login (should redirect)
curl -L http://localhost:3001/auth/login

# 3. Test without auth (should fail)
curl http://localhost:3001/employees

# 4. Test with token (replace YOUR_TOKEN)
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3001/employees

# 5. Check user info
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3001/auth/me
```

## Visual Test Flow

```
1. Browser → http://localhost:3001/auth/login
   ↓
2. Redirected to → Google/GitHub login
   ↓
3. Sign in and authorize
   ↓
4. Redirected back → http://localhost:3001/auth/callback
   ↓
5. See JSON response with token ✅
   ↓
6. Use token in API requests ✅
```

## Success Indicators

✅ **OAuth is working if:**
- You can complete the login flow
- You receive a valid JWT token
- You can use the token to access protected endpoints
- `/auth/me` returns your user information

❌ **OAuth is NOT working if:**
- Server won't start
- Login redirect fails
- You get "Invalid client" error
- You get "redirect_uri_mismatch" error
- Token doesn't work for protected endpoints

