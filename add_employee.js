// Script to add an employee using the employee_management tool logic
const { z } = require('zod');

// In-Memory "Database" - same as server.js
let employees = [
    { id: 'E001', name: 'Alice Johnson', department: 'Engineering' },
    { id: 'E002', name: 'Bob Smith', department: 'Marketing' },
];
let nextId = 3; // Counter for new employee IDs

// Simulate the add_employee tool handler
async function addEmployee(args) {
    const newEmployee = {
        id: `E00${nextId++}`,
        name: args.name,
        department: args.department
    };
    employees.push(newEmployee);
    return `Successfully added employee ${newEmployee.name} with ID ${newEmployee.id} to ${newEmployee.department}.`;
}

// Execute the add_employee tool
(async () => {
    try {
        const result = await addEmployee({
            name: 'vignesh N',
            department: 'ADS'
        });
        console.log(result);
        console.log('\nUpdated employee list:');
        console.log(JSON.stringify(employees, null, 2));
    } catch (error) {
        console.error('Error adding employee:', error);
        process.exit(1);
    }
})();


