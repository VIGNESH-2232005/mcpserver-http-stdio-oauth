// tools.js - Employee management tool handlers
const { z } = require('zod');

// In-Memory "Database"
let employees = [
    { id: 'E001', name: 'gopal', department: 'Engineering' },
    { id: 'E003', name: 'vignesh N', department: 'ADS' },
    { id: 'E004', name: 'raj', department: 'Marketing' },
    { id: 'E005', name: 'Kumar', department: 'Engineering' },
    { id: 'E006', name: 'raj gopal', department: 'AIDS' },
];
let nextId = 7; // Counter for new employee IDs

// Employee Schema
const EmployeeSchema = z.object({
    id: z.string().optional().describe("The unique ID of the employee, e.g., 'E001'"),
    name: z.string().describe("The employee's full name."),
    department: z.string().describe("The employee's department."),
});

// Tool handlers
async function add_employee(args) {
    const newEmployee = {
        id: `E00${nextId++}`,
        name: args.name,
        department: args.department
    };
    employees.push(newEmployee);
    return `Successfully added employee ${newEmployee.name} with ID ${newEmployee.id} to ${newEmployee.department}.`;
}

async function list_employees(args) {
    const departmentFilter = args?.department;
    let filteredList = employees;

    if (departmentFilter) {
        filteredList = employees.filter(emp => emp.department.toLowerCase() === departmentFilter.toLowerCase());
    }
    return JSON.stringify(filteredList, null, 2);
}

async function update_employee(args) {
    const index = employees.findIndex(emp => emp.id === args.id);
    if (index === -1) {
        return `Error: Employee with ID ${args.id} not found.`;
    }
    if (args.name) employees[index].name = args.name;
    if (args.department) employees[index].department = args.department;
    
    return `Successfully updated employee ID ${args.id}. Current details: ${JSON.stringify(employees[index])}`;
}

async function delete_employee(args) {
    const initialLength = employees.length;
    employees = employees.filter(emp => emp.id !== args.id);

    if (employees.length < initialLength) {
        return `Successfully deleted employee with ID ${args.id}.`;
    } else {
        return `Error: Employee with ID ${args.id} not found.`;
    }
}

module.exports = {
    EmployeeSchema,
    add_employee,
    list_employees,
    update_employee,
    delete_employee
};

