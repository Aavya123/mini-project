// backend/middleware/auth.js
// Session-based auth guard. Any route that needs a logged-in student
// uses requireAuth. req.session.userId is set at login time.

function requireAuth(req, res, next) {
  if (req.session && req.session.userId) {
    return next();
  }
  return res.status(401).json({ success: false, message: 'Please log in to continue.' });
}

module.exports = { requireAuth };
// backend/routes/auth.js
const express = require('express');
const bcrypt = require('bcrypt');
const pool = require('../config/db');

const router = express.Router();
const SALT_ROUNDS = 10;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ---------------------------------------------------------
// POST /api/auth/register
// ---------------------------------------------------------
router.post('/register', async (req, res) => {
  try {
    const {
      fullName, email, password, confirmPassword,
      college, course, year, branch, bio
    } = req.body;

    // ---- Input validation ----
    if (!fullName || !email || !password || !confirmPassword) {
      return res.status(400).json({ success: false, message: 'Full name, email and password are required.' });
    }
    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters.' });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ success: false, message: 'Passwords do not match.' });
    }

    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const [result] = await pool.query(
      'INSERT INTO users (full_name, email, password_hash) VALUES (?, ?, ?)',
      [fullName, email, passwordHash]
    );
    const userId = result.insertId;

    await pool.query(
      `INSERT INTO profiles (user_id, college, course, branch, year, bio)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [userId, college || null, course || null, branch || null, year || null, bio || null]
    );

    // Log the student straight in after registration
    req.session.userId = userId;
    req.session.fullName = fullName;

    res.status(201).json({
      success: true,
      message: 'Registration successful!',
      user: { id: userId, fullName, email }
    });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ success: false, message: 'Server error during registration.' });
  }
});

// ---------------------------------------------------------
// POST /api/auth/login
// ---------------------------------------------------------
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }
    if (typeof email !== 'string' || !EMAIL_REGEX.test(email)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }

    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    req.session.userId = user.id;
    req.session.fullName = user.full_name;

    res.json({
      success: true,
      message: 'Login successful!',
      user: { id: user.id, fullName: user.full_name, email: user.email }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ success: false, message: 'Server error during login.' });
  }
});

// ---------------------------------------------------------
// POST /api/auth/logout
// ---------------------------------------------------------
router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Could not log out, please try again.' });
    }
    res.clearCookie('connect.sid');
    res.json({ success: true, message: 'Logged out successfully.' });
  });
});

// ---------------------------------------------------------
// GET /api/auth/me  (session check used by the frontend on page load)
// ---------------------------------------------------------
router.get('/me', (req, res) => {
  if (req.session && req.session.userId) {
    return res.json({ success: true, loggedIn: true, userId: req.session.userId, fullName: req.session.fullName });
  }
  res.json({ success: true, loggedIn: false });
});

module.exports = router;