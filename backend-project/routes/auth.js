const express = require('express');
const router = express.Router();

// Simple in-memory user store (in production, use a database)
const users = [
  { username: 'admin', password: 'admin123' }
];

// Login endpoint
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password required' });
  }

  const user = users.find(u => u.username === username && u.password === password);

  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  res.json({ 
    success: true, 
    message: 'Login successful',
    user: { username: user.username }
  });
});

// Register endpoint
router.post('/register', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password required' });
  }

  const userExists = users.find(u => u.username === username);
  if (userExists) {
    return res.status(400).json({ message: 'User already exists' });
  }

  users.push({ username, password });
  res.json({ 
    success: true, 
    message: 'User registered successfully'
  });
});

module.exports = router;
