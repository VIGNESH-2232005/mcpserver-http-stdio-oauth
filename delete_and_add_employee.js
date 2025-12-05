// Script to delete and add employees using the employee_management tool logic
const { z } = require('zod');

// In-Memory "Database" - same as server.js
let employees = [
    { id: 'E001', name: 'gopal', department: 'Engineering' },
    { id: 'E002', name: 'Bob Smith', department: 'Marketing' },
    { id: 'E003', name: 'vignesh N', department: 'ADS' },
];
let nextId = 4; // Counter for new employee IDs

// Simulate the delete_employee tool handler
async function deleteEmployee(args) {
    const initialLength = employees.length;
    employees = employees.filter(emp => emp.id !== args.id);

    if (employees.length < initialLength) {
        return `Successfully deleted employee with ID ${args.id}.`;
    } else {
        return `Error: Employee with ID ${args.id} not found.`;
    }
}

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

// Execute the operations
(async () => {
    try {
        // Delete employee E002
        console.log('Deleting employee E002 (Bob Smith)...');
        const deleteResult = await deleteEmployee({ id: 'E002' });
        console.log(deleteResult);
        
        // Add new employee "raj"
        // Using Marketing department (same as Bob Smith had) - you can change this if needed
        console.log('\nAdding new employee "raj"...');
        const addResult = await addEmployee({
            name: 'raj',
            department: 'Marketing'
        });
        console.log(addResult);
        
        console.log('\nUpdated employee list:');
        console.log(JSON.stringify(employees, null, 2));
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
})();


