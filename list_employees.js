// Script to list all employees using the employee_management tool logic
const { z } = require('zod');

// In-Memory "Database" - same as server.js
let employees = [
    { id: 'E001', name: 'Alice Johnson', department: 'Engineering' },
    { id: 'E002', name: 'Bob Smith', department: 'Marketing' },
];

// Simulate the list_employees tool handler
async function listEmployees(args) {
    const departmentFilter = args?.department;
    let filteredList = employees;

    if (departmentFilter) {
        filteredList = employees.filter(emp => emp.department.toLowerCase() === departmentFilter.toLowerCase());
    }
    // Return a structured JSON string
    return JSON.stringify(filteredList, null, 2);
}

// Execute the list_employees tool
(async () => {
    try {
        const result = await listEmployees({});
        console.log('Current employees in the system:');
        console.log(result);
    } catch (error) {
        console.error('Error listing employees:', error);
        process.exit(1);
    }
})();


