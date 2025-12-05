// fix_claude_config.js - Fix Claude Desktop config path format
const fs = require('fs');
const path = require('path');
const os = require('os');

const CONFIG_FILE = path.join(os.homedir(), 'AppData', 'Roaming', 'Claude', 'claude_desktop_config.json');
const SERVER_PATH = path.join(__dirname, 'server.js');

console.log('\n╔══════════════════════════════════════════════════════════╗');
console.log('║     Fixing Claude Desktop Config                        ║');
console.log('╚══════════════════════════════════════════════════════════╝\n');

if (!fs.existsSync(CONFIG_FILE)) {
    console.log('❌ Config file not found:', CONFIG_FILE);
    process.exit(1);
}

try {
    const config = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
    
    // Fix path format - use forward slashes (works on Windows too)
    const normalizedPath = SERVER_PATH.replace(/\\/g, '/');
    const normalizedCwd = __dirname.replace(/\\/g, '/');
    
    if (!config.mcpServers) {
        config.mcpServers = {};
    }
    
    // Update employee_management config with normalized paths
    config.mcpServers.employee_management = {
        command: "node",
        args: [normalizedPath],
        cwd: normalizedCwd
    };
    
    // Write back
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2));
    
    console.log('✅ Config file updated!');
    console.log('\nUpdated configuration:');
    console.log(JSON.stringify(config.mcpServers.employee_management, null, 2));
    console.log('\n📋 Next steps:');
    console.log('1. Close Claude Desktop completely');
    console.log('2. Wait 5 seconds');
    console.log('3. Reopen Claude Desktop');
    console.log('4. Check if server connects\n');
    
    // Also check Node.js path
    console.log('🔍 Checking Node.js...');
    const { execSync } = require('child_process');
    try {
        const nodePath = execSync('where node', { encoding: 'utf8' }).trim().split('\n')[0];
        console.log('✅ Node.js found at:', nodePath);
    } catch (e) {
        console.log('⚠️  Node.js not found in PATH');
        console.log('   Claude Desktop needs Node.js to be accessible');
    }
    
} catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
}

