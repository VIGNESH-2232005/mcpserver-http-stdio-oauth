# Connect MCP Server to Claude Desktop

This guide will help you connect your Employee Management MCP server to Claude Desktop.

## Step 1: Find Claude Desktop Config File

### Windows Location:
```
C:\Users\YOUR_USERNAME\AppData\Roaming\Claude\claude_desktop_config.json
```

Or use PowerShell to find it:
```powershell
$env:APPDATA\Claude\claude_desktop_config.json
```

## Step 2: Get Your Project Path

Your project is located at:
```
C:\Users\HP\Desktop\lastmcp
```

## Step 3: Configure Claude Desktop

Open `claude_desktop_config.json` and add this configuration:

```json
{
  "mcpServers": {
    "employee_management": {
      "command": "node",
      "args": [
        "C:\\Users\\HP\\Desktop\\lastmcp\\server.js"
      ],
      "cwd": "C:\\Users\\HP\\Desktop\\lastmcp"
    }
  }
}
```

**Important:** Use double backslashes (`\\`) in Windows paths!

## Step 4: Restart Claude Desktop

1. Close Claude Desktop completely
2. Reopen Claude Desktop
3. The MCP server should connect automatically

## Step 5: Verify Connection

In Claude Desktop, you should see:
- Tools available: `add_employee`, `list_employees`, `update_employee`, `delete_employee`
- You can ask Claude to use these tools

## Example Usage in Claude Desktop

Once connected, you can ask Claude:

- "List all employees"
- "Add a new employee named John Doe to Engineering department"
- "Update employee E001's name to Jane Doe"
- "Delete employee E002"

## Troubleshooting

### Server not connecting?
1. Check that Node.js is in your PATH
2. Verify the path to `server.js` is correct
3. Test the server manually: `node server.js` (should wait for connection)

### Tools not showing?
1. Restart Claude Desktop
2. Check Claude Desktop logs for errors
3. Verify the config JSON is valid

### Path Issues?
- Use absolute paths (full path from C:\)
- Escape backslashes: `\\` instead of `\`
- Use forward slashes: `/` (Node.js accepts both)

## Alternative: Using npm script

If you prefer, you can create a script in `package.json`:

```json
{
  "scripts": {
    "mcp": "node server.js"
  }
}
```

Then use in config:
```json
{
  "mcpServers": {
    "employee_management": {
      "command": "npm",
      "args": ["run", "mcp"],
      "cwd": "C:\\Users\\HP\\Desktop\\lastmcp"
    }
  }
}
```

