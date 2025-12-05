# GitHub OAuth Setup Guide

## Step 1: Create GitHub OAuth App

1. Go to: **https://github.com/settings/developers**
2. Click **"New OAuth App"** (or **"Register a new application"**)
3. Fill in the form:
   - **Application name**: `Employee Management API` (or any name you prefer)
   - **Homepage URL**: `http://localhost:3001`
   - **Authorization callback URL**: `http://localhost:3001/auth/callback`
   - **Application description**: (optional) Employee Management System
4. Click **"Register application"**
5. You'll see your **Client ID** - copy it
6. Click **"Generate a new client secret"** - copy the secret (you can only see it once!)

## Step 2: Update .env File

Add these values to your `.env` file:

```env
OAUTH_CLIENT_ID=your-github-client-id-here
OAUTH_CLIENT_SECRET=your-github-client-secret-here
OAUTH_AUTHORIZATION_URL=https://github.com/login/oauth/authorize
OAUTH_TOKEN_URL=https://github.com/login/oauth/access_token
OAUTH_USERINFO_URL=https://api.github.com/user
OAUTH_CALLBACK_URL=http://localhost:3001/auth/callback
OAUTH_SCOPE=user:email
```

## Step 3: Test

1. Start the server: `node http.js`
2. Open: `http://localhost:3001/auth/login`
3. You should be redirected to GitHub to authorize
4. After authorization, you'll get a token

## Important Notes

- Keep your Client Secret secure - never commit it to git
- The callback URL must match exactly: `http://localhost:3001/auth/callback`
- For production, update the callback URL to your production domain

