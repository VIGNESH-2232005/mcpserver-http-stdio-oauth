// Script to call the MCP add_employee tool and return raw JSON result
const { z } = require('zod');

// In-Memory "Database" - same as server.js
let employees = [
    { id: 'E001', name: 'gopal', department: 'Engineering' },
    { id: 'E003', name: 'vignesh N', department: 'ADS' },
    { id: 'E004', name: 'raj', department: 'Marketing' },
];
let nextId = 5; // Counter for new employee IDs

// MCP Tool: add_employee handler (from server.js)
async function add_employee_handler(args) {
    const newEmployee = {
        id: `E00${nextId++}`,
        name: args.name,
        department: args.department
    };
    employees.push(newEmployee);
    
    // Return JSON result as the user requested
    return JSON.stringify({
        success: true,
        message: `Successfully added employee ${newEmployee.name} with ID ${newEmployee.id} to ${newEmployee.department}.`,
        employee: newEmployee,
        employeeId: newEmployee.id
    }, null, 2);
}

// Execute the MCP tool call
(async () => {
    try {
        const result = await add_employee_handler({
            name: "Kumar",
            department: "Engineering"
        });
        
        // Output raw JSON result
        console.log(result);
    } catch (error) {
        const errorResult = JSON.stringify({
            success: false,
            error: error.message
        }, null, 2);
        console.log(errorResult);
        process.exit(1);
    }
})();

