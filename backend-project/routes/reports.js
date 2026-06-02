const express = require('express');
const router = express.Router();
const pool = require('../db');

// Daily report - salaries for a specific date
router.get('/daily/:date', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [report] = await connection.query(
      `SELECT s.*, e.firstName, e.lastName, e.position, d.departmentName 
       FROM Salary s 
       LEFT JOIN Employee e ON s.employeeNumber = e.employeeNumber
       LEFT JOIN Department d ON e.departmentCode = d.departmentCode
       WHERE DATE(s.monthOfPayment) = ?
       ORDER BY e.firstName, e.lastName`,
      [req.params.date]
    );
    connection.release();
    
    const totalGross = report.reduce((sum, r) => sum + parseFloat(r.grossSalary || 0), 0);
    const totalDeduction = report.reduce((sum, r) => sum + parseFloat(r.totalDeduction || 0), 0);
    const totalNet = report.reduce((sum, r) => sum + parseFloat(r.netSalary || 0), 0);
    
    res.json({
      date: req.params.date,
      records: report,
      summary: {
        totalGross,
        totalDeduction,
        totalNet,
        employeeCount: report.length
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching daily report', error: error.message });
  }
});

// Weekly report - salaries for a week
router.get('/weekly/:startDate/:endDate', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [report] = await connection.query(
      `SELECT s.*, e.firstName, e.lastName, e.position, d.departmentName 
       FROM Salary s 
       LEFT JOIN Employee e ON s.employeeNumber = e.employeeNumber
       LEFT JOIN Department d ON e.departmentCode = d.departmentCode
       WHERE s.monthOfPayment BETWEEN ? AND ?
       ORDER BY s.monthOfPayment, e.firstName, e.lastName`,
      [req.params.startDate, req.params.endDate]
    );
    connection.release();
    
    const totalGross = report.reduce((sum, r) => sum + parseFloat(r.grossSalary || 0), 0);
    const totalDeduction = report.reduce((sum, r) => sum + parseFloat(r.totalDeduction || 0), 0);
    const totalNet = report.reduce((sum, r) => sum + parseFloat(r.netSalary || 0), 0);
    
    res.json({
      period: `${req.params.startDate} to ${req.params.endDate}`,
      records: report,
      summary: {
        totalGross,
        totalDeduction,
        totalNet,
        employeeCount: report.length
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching weekly report', error: error.message });
  }
});

// Monthly report - salaries for a month
router.get('/monthly/:year/:month', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const startDate = `${req.params.year}-${req.params.month}-01`;
    const endDate = new Date(req.params.year, req.params.month, 0).toISOString().split('T')[0];
    
    const [report] = await connection.query(
      `SELECT s.*, e.firstName, e.lastName, e.position, d.departmentName 
       FROM Salary s 
       LEFT JOIN Employee e ON s.employeeNumber = e.employeeNumber
       LEFT JOIN Department d ON e.departmentCode = d.departmentCode
       WHERE YEAR(s.monthOfPayment) = ? AND MONTH(s.monthOfPayment) = ?
       ORDER BY e.firstName, e.lastName`,
      [req.params.year, req.params.month]
    );
    connection.release();
    
    const totalGross = report.reduce((sum, r) => sum + parseFloat(r.grossSalary || 0), 0);
    const totalDeduction = report.reduce((sum, r) => sum + parseFloat(r.totalDeduction || 0), 0);
    const totalNet = report.reduce((sum, r) => sum + parseFloat(r.netSalary || 0), 0);
    
    res.json({
      period: `${req.params.year}-${req.params.month}`,
      records: report,
      summary: {
        totalGross,
        totalDeduction,
        totalNet,
        employeeCount: report.length
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching monthly report', error: error.message });
  }
});

// Employee report - all salary records for an employee
router.get('/employee/:employeeNumber', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [report] = await connection.query(
      `SELECT s.*, e.firstName, e.lastName, e.position, d.departmentName 
       FROM Salary s 
       LEFT JOIN Employee e ON s.employeeNumber = e.employeeNumber
       LEFT JOIN Department d ON e.departmentCode = d.departmentCode
       WHERE s.employeeNumber = ?
       ORDER BY s.monthOfPayment DESC`,
      [req.params.employeeNumber]
    );
    connection.release();
    
    if (report.length === 0) {
      return res.status(404).json({ message: 'No salary records found for this employee' });
    }
    
    const totalGross = report.reduce((sum, r) => sum + parseFloat(r.grossSalary || 0), 0);
    const totalDeduction = report.reduce((sum, r) => sum + parseFloat(r.totalDeduction || 0), 0);
    const totalNet = report.reduce((sum, r) => sum + parseFloat(r.netSalary || 0), 0);
    
    res.json({
      employee: `${report[0].firstName} ${report[0].lastName}`,
      records: report,
      summary: {
        totalGross,
        totalDeduction,
        totalNet,
        recordCount: report.length
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching employee report', error: error.message });
  }
});

// Department report - salary summary by department
router.get('/department/:departmentCode', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [report] = await connection.query(
      `SELECT s.*, e.firstName, e.lastName, e.position, d.departmentName 
       FROM Salary s 
       LEFT JOIN Employee e ON s.employeeNumber = e.employeeNumber
       LEFT JOIN Department d ON e.departmentCode = d.departmentCode
       WHERE d.departmentCode = ?
       ORDER BY e.firstName, e.lastName`,
      [req.params.departmentCode]
    );
    connection.release();
    
    if (report.length === 0) {
      return res.status(404).json({ message: 'No salary records found for this department' });
    }
    
    const totalGross = report.reduce((sum, r) => sum + parseFloat(r.grossSalary || 0), 0);
    const totalDeduction = report.reduce((sum, r) => sum + parseFloat(r.totalDeduction || 0), 0);
    const totalNet = report.reduce((sum, r) => sum + parseFloat(r.netSalary || 0), 0);
    
    res.json({
      department: report[0].departmentName,
      records: report,
      summary: {
        totalGross,
        totalDeduction,
        totalNet,
        employeeCount: report.length
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching department report', error: error.message });
  }
});

module.exports = router;
