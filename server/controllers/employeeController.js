const Employee = require('../models/Employee');

const allowedFields = [
  'firstName',
  'lastName',
  'email',
  'phone',
  'department',
  'jobTitle',
  'dateOfBirth',
  'hireDate',
  'shift',
  'city',
  'state',
  'employmentStatus',
];

function pickEmployeeFields(body = {}) {
  const employeeData = {};

  for (const field of allowedFields) {
    if (body[field] !== undefined) {
      employeeData[field] = body[field];
    }
  }

  return employeeData;
}

async function getEmployees(req, res) {
  const employees = await Employee.find().sort({ employeeCode: 1 });
  res.json(employees);
}

async function getEmployeeById(req, res) {
  const employee = await Employee.findById(req.params.id);

  if (!employee) {
    return res.status(404).json({ message: 'Employee not found' });
  }

  res.json(employee);
}

async function generateEmployeeCode() {
  const employees = await Employee.find({}, 'employeeCode');
  let highestNumber = 0;

  for (const employee of employees) {
    const number = Number(employee.employeeCode.replace('EMP', ''));

    if (number > highestNumber) {
      highestNumber = number;
    }
  }

  const nextNumber = highestNumber + 1;
  return `EMP${String(nextNumber).padStart(3, '0')}`;
}

async function createEmployee(req, res) {
  const employeeData = pickEmployeeFields(req.body);
  employeeData.employeeCode = await generateEmployeeCode();

  const employee = await Employee.create(employeeData);
  res.status(201).json(employee);
}

async function updateEmployee(req, res) {
  const updates = pickEmployeeFields(req.body);

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ message: 'No valid employee fields provided' });
  }

  const employee = await Employee.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });

  if (!employee) {
    return res.status(404).json({ message: 'Employee not found' });
  }

  res.json(employee);
}

async function deleteEmployee(req, res) {
  const employee = await Employee.findByIdAndDelete(req.params.id);

  if (!employee) {
    return res.status(404).json({ message: 'Employee not found' });
  }

  res.json({ message: 'Employee deleted successfully' });
}

module.exports = {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};