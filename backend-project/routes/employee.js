const express = require('express');
const router = express.Router();
const pool = require('../db');

// Get all employees
router.get('/', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [employees] = await connection.query(
      `SELECT e.*, d.departmentName FROM Employee e 
       LEFT JOIN Department d ON e.departmentCode = d.departmentCode`
    );
    connection.release();
    res.json(employees);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching employees', error: error.message });
  }
});

// Get employee by number
router.get('/:number', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [employee] = await connection.query(
      `SELECT e.*, d.departmentName FROM Employee e 
       LEFT JOIN Department d ON e.departmentCode = d.departmentCode
       WHERE e.employeeNumber = ?`,
      [req.params.number]
    );
    connection.release();
    
    if (employee.length === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    
    res.json(employee[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching employee', error: error.message });
  }
});

// Create new employee
router.post('/', async (req, res) => {
  const { employeeNumber, firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode } = req.body;

  if (!employeeNumber || !firstName || !lastName) {
    return res.status(400).json({ message: 'Employee number, first name, and last name are required' });
  }

  try {
    const connection = await pool.getConnection();
    await connection.query(
      `INSERT INTO Employee (employeeNumber, firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [employeeNumber, firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode]
    );
    connection.release();
    res.json({ success: true, message: 'Employee created successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error creating employee', error: error.message });
  }
});

// Update employee
router.put('/:number', async (req, res) => {
  const { firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode } = req.body;

  try {
    const connection = await pool.getConnection();
    const [result] = await connection.query(
      `UPDATE Employee SET firstName = ?, lastName = ?, address = ?, position = ?, telephone = ?, gender = ?, hiredDate = ?, departmentCode = ? 
       WHERE employeeNumber = ?`,
      [firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode, req.params.number]
    );
    connection.release();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    
    res.json({ success: true, message: 'Employee updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error updating employee', error: error.message });
  }
});

// Delete employee
router.delete('/:number', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'DELETE FROM Employee WHERE employeeNumber = ?',
      [req.params.number]
    );
    connection.release();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    
    res.json({ success: true, message: 'Employee deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error deleting employee', error: error.message });
  }
});

module.exports = router;
