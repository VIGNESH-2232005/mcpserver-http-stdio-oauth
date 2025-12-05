// Script to update an employee using the employee_management tool logic
const { z } = require('zod');

// In-Memory "Database" - same as server.js
let employees = [
    { id: 'E001', name: 'Alice Johnson', department: 'Engineering' },
    { id: 'E002', name: 'Bob Smith', department: 'Marketing' },
    { id: 'E003', name: 'vignesh N', department: 'ADS' },
];

// Simulate the update_employee tool handler
async function updateEmployee(args) {
    const index = employees.findIndex(emp => emp.id === args.id);
    if (index === -1) {
        return `Error: Employee with ID ${args.id} not found.`;
    }
    if (args.name) employees[index].name = args.name;
    if (args.department) employees[index].department = args.department;
    
    return `Successfully updated employee ID ${args.id}. Current details: ${JSON.stringify(employees[index])}`;
}

// Execute the update_employee tool
(async () => {
    try {
        const result = await updateEmployee({
            id: 'E001',
            name: 'gopal'
        });
        console.log(result);
        console.log('\nUpdated employee list:');
        console.log(JSON.stringify(employees, null, 2));
    } catch (error) {
        console.error('Error updating employee:', error);
        process.exit(1);
    }
})();


