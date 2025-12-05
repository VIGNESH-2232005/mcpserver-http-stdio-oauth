// test_mcp_server.js - Test if MCP server can start
const { McpServer } = require('@modelcontextprotocol/sdk/server/mcp.js');
const { StdioServerTransport } = require('@modelcontextprotocol/sdk/server/stdio.js');
const { z } = require('zod');

console.log('Testing MCP server setup...\n');

try {
    // Test 1: Check imports
    console.log('✅ Imports successful');
    
    // Test 2: Create server instance
    const server = new McpServer({
        name: 'EmployeeManager',
        version: '1.0.0',
        capabilities: {
            tools: {
                test_tool: {
                    description: 'Test tool',
                    inputSchema: z.object({}),
                    handler: async () => 'Test successful'
                }
            }
        }
    });
    console.log('✅ Server instance created');
    
    // Test 3: Create transport
    const transport = new StdioServerTransport();
    console.log('✅ Transport created');
    
    console.log('\n✅ All checks passed! Server should work.');
    console.log('\nIf server still shows disconnected:');
    console.log('1. Make sure Node.js is in PATH');
    console.log('2. Check Claude Desktop logs');
    console.log('3. Try restarting Claude Desktop');
    console.log('4. Verify the path in config is correct\n');
    
    process.exit(0);
} catch (error) {
    console.error('\n❌ Error:', error.message);
    console.error('\nStack:', error.stack);
    console.log('\nPossible fixes:');
    console.log('1. Run: npm install');
    console.log('2. Check Node.js version: node --version');
    console.log('3. Verify all dependencies are installed\n');
    process.exit(1);
}

