# Troubleshooting: Server Disconnected in Claude Desktop

## Quick Fixes

### 1. Fix Config Path Format
Run:
```bash
node fix_claude_config.js
```

### 2. Restart Claude Desktop
1. **Completely close** Claude Desktop (not just minimize)
2. Wait 5 seconds
3. Reopen Claude Desktop

### 3. Verify Node.js is Accessible
```bash
node --version
where node
```

If Node.js is not found, add it to your PATH.

## Common Issues

### Issue 1: Node.js Not in PATH
**Symptom:** Server shows disconnected immediately

**Fix:**
1. Find Node.js installation (usually `C:\Program Files\nodejs\`)
2. Add to Windows PATH:
   - Right-click "This PC" → Properties
   - Advanced System Settings → Environment Variables
   - Edit "Path" → Add Node.js directory
3. Restart Claude Desktop

### Issue 2: Wrong Path Format
**Symptom:** Config looks correct but server won't connect

**Fix:**
- Use forward slashes: `C:/Users/HP/Desktop/lastmcp/server.js`
- Or escaped backslashes: `C:\\Users\\HP\\Desktop\\lastmcp\\server.js`

### Issue 3: Server Crashes on Startup
**Symptom:** Server connects then immediately disconnects

**Fix:**
1. Test server manually: `node server.js`
2. Check for errors in output
3. Verify dependencies: `npm install`

### Issue 4: Multiple Config Entries
**Symptom:** Conflicting server configurations

**Fix:**
- Check `claude_desktop_config.json` for duplicate entries
- Ensure only one `employee_management` entry exists

## Manual Config Check

Open: `C:\Users\HP\AppData\Roaming\Claude\claude_desktop_config.json`

Should look like:
```json
{
  "mcpServers": {
    "employee_management": {
      "command": "node",
      "args": [
        "C:/Users/HP/Desktop/lastmcp/server.js"
      ],
      "cwd": "C:/Users/HP/Desktop/lastmcp"
    }
  }
}
```

## Test Server Manually

```bash
# Test if server starts
node server.js

# Should see: "EmployeeManager MCP Server running and waiting for connection..."
# Press Ctrl+C to stop
```

## Check Claude Desktop Logs

1. Open Claude Desktop
2. Go to Help → View Logs (or similar)
3. Look for errors related to MCP server
4. Check for path or Node.js errors

## Alternative: Use Full Node.js Path

If Node.js PATH issue persists, use full path:

```json
{
  "mcpServers": {
    "employee_management": {
      "command": "C:\\Program Files\\nodejs\\node.exe",
      "args": [
        "C:/Users/HP/Desktop/lastmcp/server.js"
      ],
      "cwd": "C:/Users/HP/Desktop/lastmcp"
    }
  }
}
```

## Still Not Working?

1. **Verify server.js works:**
   ```bash
   node server.js
   # Should wait for connection (not crash)
   ```

2. **Check dependencies:**
   ```bash
   npm install
   ```

3. **Test MCP SDK:**
   ```bash
   node test_mcp_server.js
   ```

4. **Check Node.js version:**
   ```bash
   node --version
   # Should be v18+ for MCP SDK
   ```

