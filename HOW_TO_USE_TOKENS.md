# How to Use OAuth Tokens

This guide shows you how to use the JWT token you received from GitHub OAuth authentication.

## Your Token

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTQ5MTgwMjgwLCJlbWFpbCI6bnVsbCwibmFtZSI6IlZJR05FU0gtMjIzMjAwNSIsImlhdCI6MTc2NDkxNjY5MSwiZXhwIjoxNzY1MDAzMDkxfQ.96PpzEUhoCCAlOIxmd78qmwwKZcdmoJVKuvxEsb4B4M
```

**Note:** This token expires in 24 hours. Get a new one by visiting `/auth/login` again.

---

## Method 1: Using cURL (Command Line)

### List Employees
```bash
curl -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTQ5MTgwMjgwLCJlbWFpbCI6bnVsbCwibmFtZSI6IlZJR05FU0gtMjIzMjAwNSIsImlhdCI6MTc2NDkxNjY5MSwiZXhwIjoxNzY1MDAzMDkxfQ.96PpzEUhoCCAlOIxmd78qmwwKZcdmoJVKuvxEsb4B4M" http://localhost:3001/employees
```

### Add Employee
```bash
curl -X POST \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","department":"Engineering"}' \
  http://localhost:3001/employees
```

### Update Employee
```bash
curl -X PUT \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe"}' \
  http://localhost:3001/employees/E001
```

### Delete Employee
```bash
curl -X DELETE \
  -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3001/employees/E001
```

### Get User Info
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3001/auth/me
```

---

## Method 2: Using PowerShell (Windows)

### Set Token as Variable
```powershell
$token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTQ5MTgwMjgwLCJlbWFpbCI6bnVsbCwibmFtZSI6IlZJR05FU0gtMjIzMjAwNSIsImlhdCI6MTc2NDkxNjY5MSwiZXhwIjoxNzY1MDAzMDkxfQ.96PpzEUhoCCAlOIxmd78qmwwKZcdmoJVKuvxEsb4B4M"
```

### List Employees
```powershell
$headers = @{ "Authorization" = "Bearer $token" }
Invoke-RestMethod -Uri "http://localhost:3001/employees" -Headers $headers
```

### Add Employee
```powershell
$headers = @{ 
    "Authorization" = "Bearer $token"
    "Content-Type" = "application/json"
}
$body = @{
    name = "John Doe"
    department = "Engineering"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3001/employees" -Method POST -Headers $headers -Body $body
```

### Update Employee
```powershell
$headers = @{ 
    "Authorization" = "Bearer $token"
    "Content-Type" = "application/json"
}
$body = @{ name = "Jane Doe" } | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3001/employees/E001" -Method PUT -Headers $headers -Body $body
```

### Delete Employee
```powershell
$headers = @{ "Authorization" = "Bearer $token" }
Invoke-RestMethod -Uri "http://localhost:3001/employees/E001" -Method DELETE -Headers $headers
```

### Get User Info
```powershell
$headers = @{ "Authorization" = "Bearer $token" }
Invoke-RestMethod -Uri "http://localhost:3001/auth/me" -Headers $headers
```

---

## Method 3: Using JavaScript/Node.js

```javascript
const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTQ5MTgwMjgwLCJlbWFpbCI6bnVsbCwibmFtZSI6IlZJR05FU0gtMjIzMjAwNSIsImlhdCI6MTc2NDkxNjY5MSwiZXhwIjoxNzY1MDAzMDkxfQ.96PpzEUhoCCAlOIxmd78qmwwKZcdmoJVKuvxEsb4B4M";

// List employees
fetch('http://localhost:3001/employees', {
    headers: {
        'Authorization': `Bearer ${token}`
    }
})
.then(res => res.json())
.then(data => console.log(data));

// Add employee
fetch('http://localhost:3001/employees', {
    method: 'POST',
    headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        name: 'John Doe',
        department: 'Engineering'
    })
})
.then(res => res.json())
.then(data => console.log(data));
```

---

## Method 4: Using Python

```python
import requests

token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTQ5MTgwMjgwLCJlbWFpbCI6bnVsbCwibmFtZSI6IlZJR05FU0gtMjIzMjAwNSIsImlhdCI6MTc2NDkxNjY5MSwiZXhwIjoxNzY1MDAzMDkxfQ.96PpzEUhoCCAlOIxmd78qmwwKZcdmoJVKuvxEsb4B4M"

headers = {
    "Authorization": f"Bearer {token}"
}

# List employees
response = requests.get("http://localhost:3001/employees", headers=headers)
print(response.json())

# Add employee
data = {
    "name": "John Doe",
    "department": "Engineering"
}
response = requests.post("http://localhost:3001/employees", headers=headers, json=data)
print(response.json())
```

---

## Method 5: Using Postman/Insomnia

1. **Create a new request**
2. **Set the URL**: `http://localhost:3001/employees`
3. **Go to Headers tab**
4. **Add header**:
   - Key: `Authorization`
   - Value: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (your full token)
5. **Send the request**

**Tip:** In Postman, you can set the token as an environment variable:
- Create environment variable: `token`
- Use in header: `Bearer {{token}}`

---

## Method 6: Using Browser Console

Open browser console (F12) and run:

```javascript
const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTQ5MTgwMjgwLCJlbWFpbCI6bnVsbCwibmFtZSI6IlZJR05FU0gtMjIzMjAwNSIsImlhdCI6MTc2NDkxNjY5MSwiZXhwIjoxNzY1MDAzMDkxfQ.96PpzEUhoCCAlOIxmd78qmwwKZcdmoJVKuvxEsb4B4M";

// List employees
fetch('http://localhost:3001/employees', {
    headers: { 'Authorization': `Bearer ${token}` }
})
.then(r => r.json())
.then(console.log);
```

---

## Quick Reference

### Token Format
```
Authorization: Bearer YOUR_TOKEN_HERE
```

### Important Notes
- ✅ Token must start with `Bearer ` (with space)
- ✅ Token expires after 24 hours
- ✅ Get new token: `http://localhost:3001/auth/login`
- ✅ All employee endpoints require authentication
- ✅ Token contains your user info (ID, name, email)

### Common Errors

**401 Unauthorized**
- Token missing or expired
- Wrong format (missing "Bearer ")
- Solution: Get a new token from `/auth/login`

**403 Forbidden**
- Token invalid
- Solution: Check token is correct

---

## Example: Complete Workflow

```bash
# 1. Get token (via browser)
# Visit: http://localhost:3001/auth/login
# Copy the token from response

# 2. Set token variable
TOKEN="your-token-here"

# 3. List employees
curl -H "Authorization: Bearer $TOKEN" http://localhost:3001/employees

# 4. Add new employee
curl -X POST \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","department":"Sales"}' \
  http://localhost:3001/employees

# 5. Update employee
curl -X PUT \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"department":"Marketing"}' \
  http://localhost:3001/employees/E001

# 6. Delete employee
curl -X DELETE \
  -H "Authorization: Bearer $TOKEN" \
  http://localhost:3001/employees/E001
```

---

## Security Best Practices

1. ✅ **Never commit tokens to git**
2. ✅ **Store tokens securely** (environment variables, secure storage)
3. ✅ **Use HTTPS in production**
4. ✅ **Rotate tokens regularly**
5. ✅ **Don't share tokens publicly**

