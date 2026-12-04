// backend/routes/skills.js
const express = require('express');
const pool = require('../config/db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// GET /api/skills - all skills grouped by category (for dropdowns/checkboxes)
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, name, category FROM skills ORDER BY category, name');
    const grouped = {};
    for (const row of rows) {
      if (!grouped[row.category]) grouped[row.category] = [];
      grouped[row.category].push({ id: row.id, name: row.name });
    }
    res.json({ success: true, skills: rows, grouped });
  } catch (err) {
    console.error('Fetch skills error:', err);
    res.status(500).json({ success: false, message: 'Could not load skills.' });
  }
});

// POST /api/skills/custom - student adds a custom skill not in the predefined list
router.post('/custom', requireAuth, async (req, res) => {
  try {
    const { name, category } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: 'Skill name is required.' });
    }
    const [existing] = await pool.query('SELECT id FROM skills WHERE name = ?', [name.trim()]);
    if (existing.length > 0) {
      return res.json({ success: true, skillId: existing[0].id, message: 'Skill already exists.' });
    }
    const [result] = await pool.query(
      'INSERT INTO skills (name, category, is_custom) VALUES (?, ?, TRUE)',
      [name.trim(), category || 'Other']
    );
    res.status(201).json({ success: true, skillId: result.insertId, message: 'Custom skill added.' });
  } catch (err) {
    console.error('Add custom skill error:', err);
    res.status(500).json({ success: false, message: 'Could not add custom skill.' });
  }
});

module.exports = router;