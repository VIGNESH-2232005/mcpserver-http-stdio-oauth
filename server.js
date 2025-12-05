// server.js

// Import necessary components from the SDK and Zod for schema validation
const { McpServer } = require('@modelcontextprotocol/sdk/server/mcp.js');
const { StdioServerTransport } = require('@modelcontextprotocol/sdk/server/stdio.js');
const { z } = require('zod');

// --- 1. In-Memory "Database" ---
// This array holds the employee records in memory while the server is running.
let employees = [
    { id: 'E001', name: 'gopal', department: 'Engineering' },
    { id: 'E003', name: 'vignesh N', department: 'ADS' },
    { id: 'E004', name: 'raj', department: 'Marketing' },
    { id: 'E005', name: 'Kumar', department: 'Engineering' },
    { id: 'E006', name: 'raj gopal', department: 'AIDS' },
];
let nextId = 7; // Counter for new employee IDs

// --- 2. Define Tool Schemas (The Contract for the AI) ---
const EmployeeSchema = z.object({
    id: z.string().optional().describe("The unique ID of the employee, e.g., 'E001'"),
    name: z.string().describe("The employee's full name."),
    department: z.string().describe("The employee's department."),
});

// --- 3. Define the MCP Server and Register Tools (FIXED STRUCTURE) ---

const server = new McpServer({
    name: 'EmployeeManager', // The name Claude will see in its tool list
    version: '1.0.0',
    capabilities: {
        tools: {
            // CREATE Tool: add_employee
            add_employee: {
                description: 'Adds a new employee record to the system with a unique ID.',
                inputSchema: EmployeeSchema.omit({ id: true }),
                
                // Handler function is now defined inline:
                handler: async (args) => { 
                    const newEmployee = {
                        id: `E00${nextId++}`,
                        name: args.name,
                        department: args.department
                    };
                    employees.push(newEmployee);
                    return `Successfully added employee ${newEmployee.name} with ID ${newEmployee.id} to ${newEmployee.department}.`;
                }
            },
            
            // READ Tool: list_employees
            list_employees: {
                description: 'Lists all current employees. Can filter the list by a specific department.',
                inputSchema: z.object({
                    department: z.string().optional().describe("Optional filter to only list employees in a specific department.")
                }).optional(),
                
                // Handler function is now defined inline:
                handler: async (args) => { 
                    const departmentFilter = args?.department;
                    let filteredList = employees;

                    if (departmentFilter) {
                        filteredList = employees.filter(emp => emp.department.toLowerCase() === departmentFilter.toLowerCase());
                    }
                    // Return a structured JSON string for Claude to parse easily
                    return JSON.stringify(filteredList, null, 2);
                }
            },
            
            // UPDATE Tool: update_employee
            update_employee: {
                description: 'Updates the name or department of an existing employee using their ID.',
                inputSchema: EmployeeSchema.partial().required({ id: true }),
                
                // Handler function is now defined inline:
                handler: async (args) => { 
                    const index = employees.findIndex(emp => emp.id === args.id);
                    if (index === -1) {
                        return `Error: Employee with ID ${args.id} not found.`;
                    }
                    if (args.name) employees[index].name = args.name;
                    if (args.department) employees[index].department = args.department;
                    
                    return `Successfully updated employee ID ${args.id}. Current details: ${JSON.stringify(employees[index])}`;
                }
            },

            // DELETE Tool: delete_employee
            delete_employee: {
                description: 'Deletes an employee record from the system using their unique ID.',
                inputSchema: z.object({
                    id: z.string().describe("The unique ID of the employee to delete, e.g., 'E001'"),
                }),
                
                // Handler function is now defined inline:
                handler: async (args) => { 
                    const initialLength = employees.length;
                    employees = employees.filter(emp => emp.id !== args.id);

                    if (employees.length < initialLength) {
                        return `Successfully deleted employee with ID ${args.id}.`;
                    } else {
                        return `Error: Employee with ID ${args.id} not found.`;
                    }
                }
            }
        } // End of tools
    } // End of capabilities
}); // End of new McpServer

// --- 4. Start the Server Connection ---
async function main() {
    // The StdioServerTransport is how Claude Desktop communicates with your local process
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error('EmployeeManager MCP Server running and waiting for connection...'); 
}

main().catch(err => {
    console.error('Server failed:', err);
    process.exit(1);
});