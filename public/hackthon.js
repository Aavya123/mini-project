// backend/routes/hackathons.js
const express = require('express');
const pool = require('../config/db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// GET /api/hackathons - list all hackathons with required skills
router.get('/', requireAuth, async (req, res) => {
  try {
    const [hackathons] = await pool.query(
      `SELECT h.*, u.full_name AS created_by_name FROM hackathons h
       JOIN users u ON u.id = h.created_by ORDER BY h.event_date ASC`
    );
    for (const h of hackathons) {
      const [skills] = await pool.query(
        `SELECT s.id, s.name FROM hackathon_required_skills hrs JOIN skills s ON s.id = hrs.skill_id WHERE hrs.hackathon_id = ?`,
        [h.id]
      );
      h.requiredSkills = skills;
      const [[{ teamCount }]] = await pool.query('SELECT COUNT(*) AS teamCount FROM hackathon_teams WHERE hackathon_id = ?', [h.id]);
      h.teamCount = teamCount;
    }
    res.json({ success: true, hackathons });
  } catch (err) {
    console.error('List hackathons error:', err);
    res.status(500).json({ success: false, message: 'Could not load hackathons.' });
  }
});

// POST /api/hackathons - create a hackathon requirement/listing
router.post('/', requireAuth, async (req, res) => {
  try {
    const { name, description, eventDate, registrationDeadline, mode, location, teamSize, teammatesRequired, requiredSkillIds } = req.body;
    if (!name) return res.status(400).json({ success: false, message: 'Hackathon name is required.' });

    const [result] = await pool.query(
      `INSERT INTO hackathons (created_by, name, description, event_date, registration_deadline, mode, location, team_size, teammates_required)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [req.session.userId, name, description || null, eventDate || null, registrationDeadline || null,
       mode || 'Online', location || null, teamSize || 4, teammatesRequired || 3]
    );
    const hackathonId = result.insertId;

    if (Array.isArray(requiredSkillIds)) {
      for (const skillId of requiredSkillIds) {
        await pool.query('INSERT INTO hackathon_required_skills (hackathon_id, skill_id) VALUES (?, ?)', [hackathonId, skillId]);
      }
    }
    res.status(201).json({ success: true, message: 'Hackathon posted.', hackathonId });
  } catch (err) {
    console.error('Create hackathon error:', err);
    res.status(500).json({ success: false, message: 'Could not create hackathon.' });
  }
});

// GET /api/hackathons/:id/find-teammates - students whose skills match required skills
router.get('/:id/find-teammates', requireAuth, async (req, res) => {
  try {
    const hackathonId = req.params.id;
    const [requiredSkills] = await pool.query('SELECT skill_id FROM hackathon_required_skills WHERE hackathon_id = ?', [hackathonId]);
    const requiredIds = requiredSkills.map(r => r.skill_id);
    if (requiredIds.length === 0) return res.json({ success: true, teammates: [] });

    const [candidates] = await pool.query(
      `SELECT DISTINCT u.id, u.full_name, p.branch, p.year, p.profile_picture
       FROM users u JOIN profiles p ON p.user_id = u.id
       JOIN user_skills us ON us.user_id = u.id
       WHERE us.skill_id IN (?) AND u.id != ?`,
      [requiredIds, req.session.userId]
    );

    for (const c of candidates) {
      const [matchedSkills] = await pool.query(
        `SELECT s.name FROM user_skills us JOIN skills s ON s.id = us.skill_id
         WHERE us.user_id = ? AND us.skill_id IN (?)`,
        [c.id, requiredIds]
      );
      c.matchedSkills = matchedSkills.map(s => s.name);
      c.matchCount = matchedSkills.length;
    }
    candidates.sort((a, b) => b.matchCount - a.matchCount);
    res.json({ success: true, teammates: candidates });
  } catch (err) {
    console.error('Find teammates error:', err);
    res.status(500).json({ success: false, message: 'Could not find teammates.' });
  }
});

// POST /api/hackathons/:id/teams - create a team for a hackathon
router.post('/:id/teams', requireAuth, async (req, res) => {
  try {
    const { teamName } = req.body;
    if (!teamName) return res.status(400).json({ success: false, message: 'Team name is required.' });

    const [result] = await pool.query(
      'INSERT INTO hackathon_teams (hackathon_id, team_name, created_by) VALUES (?, ?, ?)',
      [req.params.id, teamName, req.session.userId]
    );
    await pool.query('INSERT INTO team_members (team_id, user_id, role) VALUES (?, ?, ?)', [result.insertId, req.session.userId, 'Team Lead']);
    res.status(201).json({ success: true, teamId: result.insertId, message: 'Team created.' });
  } catch (err) {
    console.error('Create team error:', err);
    res.status(500).json({ success: false, message: 'Could not create team.' });
  }
});

// GET /api/hackathons/:id/teams - list teams for a hackathon with members
router.get('/:id/teams', requireAuth, async (req, res) => {
  try {
    const [teams] = await pool.query('SELECT * FROM hackathon_teams WHERE hackathon_id = ?', [req.params.id]);
    for (const team of teams) {
      const [members] = await pool.query(
        `SELECT u.id, u.full_name, tm.role FROM team_members tm JOIN users u ON u.id = tm.user_id WHERE tm.team_id = ?`,
        [team.id]
      );
      team.members = members;
    }
    res.json({ success: true, teams });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Could not load teams.' });
  }
});

// POST /api/hackathons/teams/:teamId/join - join an existing team
router.post('/teams/:teamId/join', requireAuth, async (req, res) => {
  try {
    const [[team]] = await pool.query('SELECT * FROM hackathon_teams WHERE id = ?', [req.params.teamId]);
    if (!team) return res.status(404).json({ success: false, message: 'Team not found.' });

    const [[hackathon]] = await pool.query('SELECT team_size FROM hackathons WHERE id = ?', [team.hackathon_id]);
    const [[{ memberCount }]] = await pool.query('SELECT COUNT(*) AS memberCount FROM team_members WHERE team_id = ?', [req.params.teamId]);
    if (memberCount >= hackathon.team_size) {
      return res.status(400).json({ success: false, message: 'This team is already full.' });
    }

    await pool.query(
      'INSERT IGNORE INTO team_members (team_id, user_id, role) VALUES (?, ?, ?)',
      [req.params.teamId, req.session.userId, 'Member']
    );
    res.json({ success: true, message: 'Joined the team.' });
  } catch (err) {
    console.error('Join team error:', err);
    res.status(500).json({ success: false, message: 'Could not join team.' });
  }
});

// POST /api/hackathons/teams/:teamId/invite/:userId - invite a connected student to a team
router.post('/teams/:teamId/invite/:userId', requireAuth, async (req, res) => {
  try {
    const [[team]] = await pool.query('SELECT * FROM hackathon_teams WHERE id = ?', [req.params.teamId]);
    if (!team) return res.status(404).json({ success: false, message: 'Team not found.' });

    await pool.query(
      `INSERT INTO notifications (user_id, type, message, related_id) VALUES (?, 'team_invite', ?, ?)`,
      [req.params.userId, `You've been invited to join team "${team.team_name}".`, team.id]
    );
    res.json({ success: true, message: 'Invitation sent.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Could not send invitation.' });
  }
});

// DELETE /api/hackathons/teams/:teamId/leave - leave a team
router.delete('/teams/:teamId/leave', requireAuth, async (req, res) => {
  try {
    await pool.query('DELETE FROM team_members WHERE team_id = ? AND user_id = ?', [req.params.teamId, req.session.userId]);
    res.json({ success: true, message: 'You left the team.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Could not leave team.' });
  }
});

module.exports = router;