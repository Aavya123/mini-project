// backend/routes/students.js
const express = require('express');
const pool = require('../config/db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// ---------------------------------------------------------
// GET /api/students
// Explore/search page: search by name/skill, filter by branch/year/field.
// Query params: q, skill, branch, year
// ---------------------------------------------------------
router.get('/', requireAuth, async (req, res) => {
  try {
    const { q, skill, branch, year } = req.query;
    const viewerId = req.session.userId;

    let sql = `
      SELECT DISTINCT u.id, u.full_name, p.college, p.branch, p.year, p.profile_picture, p.interests
      FROM users u
      JOIN profiles p ON p.user_id = u.id
      LEFT JOIN user_skills us ON us.user_id = u.id
      LEFT JOIN skills s ON s.id = us.skill_id
      WHERE u.id != ?
    `;
    const params = [viewerId];

    if (q) {
      sql += ' AND (u.full_name LIKE ? OR p.college LIKE ?)';
      params.push(`%${q}%`, `%${q}%`);
    }
    if (skill) {
      sql += ' AND s.name LIKE ?';
      params.push(`%${skill}%`);
    }
    if (branch) {
      sql += ' AND p.branch = ?';
      params.push(branch);
    }
    if (year) {
      sql += ' AND p.year = ?';
      params.push(year);
    }
    sql += ' ORDER BY u.full_name LIMIT 100';

    const [students] = await pool.query(sql, params);

    // Attach each student's known skills + connection status with the viewer
    for (const student of students) {
      const [skillRows] = await pool.query(
        `SELECT s.name FROM user_skills us JOIN skills s ON s.id = us.skill_id WHERE us.user_id = ?`,
        [student.id]
      );
      student.skills = skillRows.map(r => r.name);

      const [connRows] = await pool.query(
        `SELECT status, requester_id FROM connections
         WHERE (requester_id = ? AND receiver_id = ?) OR (requester_id = ? AND receiver_id = ?)`,
        [viewerId, student.id, student.id, viewerId]
      );
      if (connRows.length === 0) student.connectionStatus = 'none';
      else if (connRows[0].status === 'accepted') student.connectionStatus = 'connected';
      else student.connectionStatus = connRows[0].requester_id === viewerId ? 'request_sent' : 'request_received';
    }

    res.json({ success: true, students });
  } catch (err) {
    console.error('Explore students error:', err);
    res.status(500).json({ success: false, message: 'Could not load students.' });
  }
});

// ---------------------------------------------------------
// GET /api/students/filters - distinct branch/year values, for filter dropdowns
// ---------------------------------------------------------
router.get('/filters', requireAuth, async (req, res) => {
  try {
    const [branches] = await pool.query('SELECT DISTINCT branch FROM profiles WHERE branch IS NOT NULL ORDER BY branch');
    const [years] = await pool.query('SELECT DISTINCT year FROM profiles WHERE year IS NOT NULL ORDER BY year');
    res.json({
      success: true,
      branches: branches.map(b => b.branch),
      years: years.map(y => y.year)
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Could not load filters.' });
  }
});

// ---------------------------------------------------------
// GET /api/students/matches
// Smart Skill Matching (section 8):
// A "great match" is a student who:
//   - wants to learn something the viewer knows, AND/OR
//   - knows something the viewer wants to learn
// Score = count of overlapping skill pairs in either direction,
// plus a bonus point per shared interest keyword.
// ---------------------------------------------------------
router.get('/matches', requireAuth, async (req, res) => {
  try {
    const viewerId = req.session.userId;

    const [myKnown] = await pool.query('SELECT skill_id FROM user_skills WHERE user_id = ?', [viewerId]);
    const [myWant] = await pool.query('SELECT skill_id FROM learning_skills WHERE user_id = ?', [viewerId]);
    const myKnownIds = myKnown.map(r => r.skill_id);
    const myWantIds = myWant.map(r => r.skill_id);

    if (myKnownIds.length === 0 && myWantIds.length === 0) {
      return res.json({ success: true, matches: [], message: 'Add skills you know or want to learn to get matches.' });
    }

    const [others] = await pool.query(
      `SELECT u.id, u.full_name, p.branch, p.year, p.profile_picture, p.interests
       FROM users u JOIN profiles p ON p.user_id = u.id WHERE u.id != ?`,
      [viewerId]
    );

    const matches = [];
    for (const other of others) {
      const [otherKnown] = await pool.query('SELECT skill_id, skill_id AS id FROM user_skills WHERE user_id = ?', [other.id]);
      const [otherWant] = await pool.query('SELECT skill_id FROM learning_skills WHERE user_id = ?', [other.id]);
      const otherKnownIds = otherKnown.map(r => r.skill_id);
      const otherWantIds = otherWant.map(r => r.skill_id);

      // They can teach me what I want to learn:
      const theyCanTeachMe = otherKnownIds.filter(id => myWantIds.includes(id));
      // I can teach them what they want to learn:
      const iCanTeachThem = myKnownIds.filter(id => otherWantIds.includes(id));

      const matchScore = theyCanTeachMe.length + iCanTeachThem.length;
      if (matchScore > 0) {
        const [skillNames] = await pool.query(
          `SELECT id, name FROM skills WHERE id IN (?)`,
          [[...theyCanTeachMe, ...iCanTeachThem].length ? [...theyCanTeachMe, ...iCanTeachThem] : [0]]
        );
        const nameMap = Object.fromEntries(skillNames.map(s => [s.id, s.name]));

        matches.push({
          id: other.id,
          fullName: other.full_name,
          branch: other.branch,
          year: other.year,
          profilePicture: other.profile_picture,
          matchScore,
          theyCanTeachYou: theyCanTeachMe.map(id => nameMap[id]),
          youCanTeachThem: iCanTeachThem.map(id => nameMap[id])
        });
      }
    }

    matches.sort((a, b) => b.matchScore - a.matchScore);
    res.json({ success: true, matches: matches.slice(0, 20) });
  } catch (err) {
    console.error('Matching error:', err);
    res.status(500).json({ success: false, message: 'Could not compute matches.' });
  }
});

module.exports = router;