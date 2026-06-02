const express = require('express');
const router = express.Router();
const pool = require('../db');

// Get all salaries
router.get('/', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [salaries] = await connection.query(
      `SELECT s.*, e.firstName, e.lastName FROM Salary s 
       LEFT JOIN Employee e ON s.employeeNumber = e.employeeNumber`
    );
    connection.release();
    res.json(salaries);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching salaries', error: error.message });
  }
});

// Get salary by ID
router.get('/:id', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [salary] = await connection.query(
      `SELECT s.*, e.firstName, e.lastName FROM Salary s 
       LEFT JOIN Employee e ON s.employeeNumber = e.employeeNumber
       WHERE s.salaryId = ?`,
      [req.params.id]
    );
    connection.release();
    
    if (salary.length === 0) {
      return res.status(404).json({ message: 'Salary record not found' });
    }
    
    res.json(salary[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching salary', error: error.message });
  }
});

// Create new salary record
router.post('/', async (req, res) => {
  const { employeeNumber, grossSalary, totalDeduction, monthOfPayment } = req.body;

  if (!employeeNumber || !grossSalary || totalDeduction === undefined || !monthOfPayment) {
    return res.status(400).json({ message: 'All salary fields are required' });
  }

  try {
    const connection = await pool.getConnection();
    await connection.query(
      `INSERT INTO Salary (employeeNumber, grossSalary, totalDeduction, monthOfPayment) 
       VALUES (?, ?, ?, ?)`,
      [employeeNumber, grossSalary, totalDeduction, monthOfPayment]
    );
    connection.release();
    res.json({ success: true, message: 'Salary record created successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error creating salary record', error: error.message });
  }
});

// Update salary record
router.put('/:id', async (req, res) => {
  const { employeeNumber, grossSalary, totalDeduction, monthOfPayment } = req.body;

  if (!employeeNumber || !grossSalary || totalDeduction === undefined || !monthOfPayment) {
    return res.status(400).json({ message: 'All salary fields are required' });
  }

  try {
    const connection = await pool.getConnection();
    const [result] = await connection.query(
      `UPDATE Salary SET employeeNumber = ?, grossSalary = ?, totalDeduction = ?, monthOfPayment = ? 
       WHERE salaryId = ?`,
      [employeeNumber, grossSalary, totalDeduction, monthOfPayment, req.params.id]
    );
    connection.release();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Salary record not found' });
    }
    
    res.json({ success: true, message: 'Salary record updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error updating salary record', error: error.message });
  }
});

// Delete salary record
router.delete('/:id', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'DELETE FROM Salary WHERE salaryId = ?',
      [req.params.id]
    );
    connection.release();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Salary record not found' });
    }
    
    res.json({ success: true, message: 'Salary record deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error deleting salary record', error: error.message });
  }
});

// Get salary report by date range
router.get('/report/range', async (req, res) => {
  const { startDate, endDate } = req.query;

  if (!startDate || !endDate) {
    return res.status(400).json({ message: 'Start date and end date are required' });
  }

  try {
    const connection = await pool.getConnection();
    const [report] = await connection.query(
      `SELECT s.*, e.firstName, e.lastName, e.position, d.departmentName 
       FROM Salary s 
       LEFT JOIN Employee e ON s.employeeNumber = e.employeeNumber
       LEFT JOIN Department d ON e.departmentCode = d.departmentCode
       WHERE s.monthOfPayment BETWEEN ? AND ?
       ORDER BY s.monthOfPayment DESC`,
      [startDate, endDate]
    );
    connection.release();
    res.json(report);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching salary report', error: error.message });
  }
});

module.exports = router;
