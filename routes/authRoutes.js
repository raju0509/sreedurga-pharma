const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const pool = require('../db');

const router = express.Router();

// Admin login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  const [users] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);
  if (users.length === 0) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const user = users[0];
  if (user.role !== 'admin') {
    return res.status(403).json({ message: 'Only admin can login' });
  }

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  // generate JWT
  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    'secret_key_here',
    { expiresIn: '1h' }
  );

  res.json({ token });
});

module.exports = router;

