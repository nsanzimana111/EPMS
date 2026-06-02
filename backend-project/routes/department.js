const express = require('express');
const router = express.Router();
const pool = require('../db');

// Get all departments
router.get('/', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [departments] = await connection.query('SELECT * FROM Department');
    connection.release();
    res.json(departments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching departments', error: error.message });
  }
});

// Get department by code
router.get('/:code', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [department] = await connection.query(
      'SELECT * FROM Department WHERE departmentCode = ?',
      [req.params.code]
    );
    connection.release();
    
    if (department.length === 0) {
      return res.status(404).json({ message: 'Department not found' });
    }
    
    res.json(department[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching department', error: error.message });
  }
});

// Create new department
router.post('/', async (req, res) => {
  const { departmentCode, departmentName } = req.body;

  if (!departmentCode || !departmentName) {
    return res.status(400).json({ message: 'Department code and name are required' });
  }

  try {
    const connection = await pool.getConnection();
    await connection.query(
      'INSERT INTO Department (departmentCode, departmentName) VALUES (?, ?)',
      [departmentCode, departmentName]
    );
    connection.release();
    res.json({ success: true, message: 'Department created successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error creating department', error: error.message });
  }
});

// Update department
router.put('/:code', async (req, res) => {
  const { departmentName } = req.body;

  if (!departmentName) {
    return res.status(400).json({ message: 'Department name is required' });
  }

  try {
    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'UPDATE Department SET departmentName = ? WHERE departmentCode = ?',
      [departmentName, req.params.code]
    );
    connection.release();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Department not found' });
    }
    
    res.json({ success: true, message: 'Department updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error updating department', error: error.message });
  }
});

// Delete department
router.delete('/:code', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'DELETE FROM Department WHERE departmentCode = ?',
      [req.params.code]
    );
    connection.release();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Department not found' });
    }
    
    res.json({ success: true, message: 'Department deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error deleting department', error: error.message });
  }
});

module.exports = router;
