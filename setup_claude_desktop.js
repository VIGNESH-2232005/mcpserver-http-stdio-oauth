// setup_claude_desktop.js - Auto-configure Claude Desktop for MCP
const fs = require('fs');
const path = require('path');
const os = require('os');

const PROJECT_PATH = __dirname;
const SERVER_FILE = path.join(PROJECT_PATH, 'server.js');
const CONFIG_DIR = path.join(os.homedir(), 'AppData', 'Roaming', 'Claude');
const CONFIG_FILE = path.join(CONFIG_DIR, 'claude_desktop_config.json');

function setupClaudeDesktop() {
    console.log('\n╔══════════════════════════════════════════════════════════╗');
    console.log('║     Claude Desktop MCP Configuration                     ║');
    console.log('╚══════════════════════════════════════════════════════════╝\n');
    
    // Normalize paths for Windows
    const normalizedProjectPath = PROJECT_PATH.replace(/\//g, '\\');
    const normalizedServerPath = SERVER_FILE.replace(/\//g, '\\');
    
    console.log('Project Path:', normalizedProjectPath);
    console.log('Server File:', normalizedServerPath);
    console.log('Config File:', CONFIG_FILE);
    console.log('');
    
    // Create config directory if it doesn't exist
    if (!fs.existsSync(CONFIG_DIR)) {
        console.log('Creating Claude config directory...');
        fs.mkdirSync(CONFIG_DIR, { recursive: true });
    }
    
    // Read existing config or create new
    let config = {};
    if (fs.existsSync(CONFIG_FILE)) {
        try {
            const configContent = fs.readFileSync(CONFIG_FILE, 'utf8');
            config = JSON.parse(configContent);
            console.log('✅ Found existing Claude Desktop config');
        } catch (error) {
            console.log('⚠️  Existing config file is invalid, creating new one');
            config = {};
        }
    } else {
        console.log('📝 Creating new Claude Desktop config');
    }
    
    // Ensure mcpServers object exists
    if (!config.mcpServers) {
        config.mcpServers = {};
    }
    
    // Add or update employee_management server
    config.mcpServers.employee_management = {
        command: "node",
        args: [normalizedServerPath],
        cwd: normalizedProjectPath
    };
    
    // Write config file
    try {
        fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2));
        console.log('\n✅ Claude Desktop config updated successfully!');
        console.log('\nConfiguration added:');
        console.log(JSON.stringify(config.mcpServers.employee_management, null, 2));
        console.log('\n📋 Next steps:');
        console.log('1. Close Claude Desktop completely');
        console.log('2. Reopen Claude Desktop');
        console.log('3. The MCP server should connect automatically');
        console.log('\n💡 You can now ask Claude to:');
        console.log('   - "List all employees"');
        console.log('   - "Add a new employee named John to Engineering"');
        console.log('   - "Update employee E001"');
        console.log('   - "Delete employee E002"');
        console.log('\n📁 Config file location:');
        console.log(`   ${CONFIG_FILE}\n`);
    } catch (error) {
        console.error('\n❌ Error writing config file:', error.message);
        console.log('\nPlease manually edit the config file:');
        console.log(CONFIG_FILE);
        console.log('\nAdd this configuration:');
        console.log(JSON.stringify({
            mcpServers: {
                employee_management: {
                    command: "node",
                    args: [normalizedServerPath],
                    cwd: normalizedProjectPath
                }
            }
        }, null, 2));
    }
}

setupClaudeDesktop();

