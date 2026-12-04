// backend/routes/profile.js
const express = require('express');
const multer = require('multer');
const path = require('path');
const pool = require('../config/db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// ---- Profile picture upload config ----
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../../public/uploads')),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `user${req.session.userId}_${Date.now()}${ext}`);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 3 * 1024 * 1024 }, // 3MB
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp/;
    const ok = allowed.test(path.extname(file.originalname).toLowerCase());
    cb(ok ? null : new Error('Only image files (jpg, png, webp) are allowed.'), ok);
  }
});

// Helper: full profile bundle for one user (used by /me, /:id, and dashboard)
async function buildFullProfile(userId) {
  const [[user]] = await pool.query(
    `SELECT u.id, u.full_name, u.email, p.college, p.course, p.branch, p.year, p.bio,
            p.profile_picture, p.github_link, p.linkedin_link, p.interests
     FROM users u JOIN profiles p ON p.user_id = u.id WHERE u.id = ?`, [userId]
  );
  if (!user) return null;

  const [knownSkills] = await pool.query(
    `SELECT s.id, s.name, s.category, us.proficiency, us.can_teach
     FROM user_skills us JOIN skills s ON s.id = us.skill_id WHERE us.user_id = ?`, [userId]
  );
  const [learningSkills] = await pool.query(
    `SELECT s.id, s.name, s.category, ls.level, ls.progress_percent
     FROM learning_skills ls JOIN skills s ON s.id = ls.skill_id WHERE ls.user_id = ?`, [userId]
  );
  const [projects] = await pool.query('SELECT * FROM projects WHERE user_id = ? ORDER BY completion_date DESC', [userId]);
  const [hackathonRecords] = await pool.query('SELECT * FROM hackathon_records WHERE user_id = ? ORDER BY event_date DESC', [userId]);
  const [workshopRecords] = await pool.query('SELECT * FROM workshop_records WHERE user_id = ? ORDER BY event_date DESC', [userId]);
  const [achievements] = await pool.query('SELECT * FROM achievements WHERE user_id = ? ORDER BY achievement_date DESC', [userId]);
  const [[{ connectionCount }]] = await pool.query(
    `SELECT COUNT(*) AS connectionCount FROM connections
     WHERE status = 'accepted' AND (requester_id = ? OR receiver_id = ?)`, [userId, userId]
  );

  return {
    ...user,
    knownSkills, learningSkills, projects, hackathonRecords, workshopRecords, achievements,
    connectionCount
  };
}

// GET /api/profile/me - the logged-in student's own full profile
router.get('/me', requireAuth, async (req, res) => {
  try {
    const profile = await buildFullProfile(req.session.userId);
    res.json({ success: true, profile });
  } catch (err) {
    console.error('Get own profile error:', err);
    res.status(500).json({ success: false, message: 'Could not load your profile.' });
  }
});

// GET /api/profile/:id - view another student's profile
router.get('/:id', requireAuth, async (req, res) => {
  try {
    const profile = await buildFullProfile(req.params.id);
    if (!profile) return res.status(404).json({ success: false, message: 'Student not found.' });

    // Include connection status between viewer and this profile, for UI buttons
    const viewerId = req.session.userId;
    const targetId = parseInt(req.params.id, 10);
    let connectionStatus = 'none';
    if (viewerId !== targetId) {
      const [rows] = await pool.query(
        `SELECT status, requester_id FROM connections
         WHERE (requester_id = ? AND receiver_id = ?) OR (requester_id = ? AND receiver_id = ?)`,
        [viewerId, targetId, targetId, viewerId]
      );
      if (rows.length > 0) {
        connectionStatus = rows[0].status === 'accepted'
          ? 'connected'
          : (rows[0].requester_id === viewerId ? 'request_sent' : 'request_received');
      }
    }
    res.json({ success: true, profile, connectionStatus });
  } catch (err) {
    console.error('Get profile error:', err);
    res.status(500).json({ success: false, message: 'Could not load profile.' });
  }
});

// PUT /api/profile/me - edit own profile details
router.put('/me', requireAuth, async (req, res) => {
  try {
    const { college, course, branch, year, bio, githubLink, linkedinLink, interests } = req.body;
    await pool.query(
      `UPDATE profiles SET college = ?, course = ?, branch = ?, year = ?, bio = ?,
       github_link = ?, linkedin_link = ?, interests = ? WHERE user_id = ?`,
      [college, course, branch, year, bio, githubLink, linkedinLink, interests, req.session.userId]
    );
    res.json({ success: true, message: 'Profile updated successfully.' });
  } catch (err) {
    console.error('Update profile error:', err);
    res.status(500).json({ success: false, message: 'Could not update profile.' });
  }
});

// POST /api/profile/picture - upload/replace profile picture
router.post('/picture', requireAuth, (req, res) => {
  upload.single('profilePicture')(req, res, async (err) => {
    if (err) return res.status(400).json({ success: false, message: err.message });
    if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded.' });
    try {
      const publicPath = `/uploads/${req.file.filename}`;
      await pool.query('UPDATE profiles SET profile_picture = ? WHERE user_id = ?', [publicPath, req.session.userId]);
      res.json({ success: true, profilePicture: publicPath });
    } catch (dbErr) {
      console.error('Save profile picture error:', dbErr);
      res.status(500).json({ success: false, message: 'Could not save profile picture.' });
    }
  });
});

// ---- Known skills management ----
router.post('/skills/known', requireAuth, async (req, res) => {
  try {
    const { skillId, proficiency, canTeach } = req.body;
    await pool.query(
      `INSERT INTO user_skills (user_id, skill_id, proficiency, can_teach) VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE proficiency = VALUES(proficiency), can_teach = VALUES(can_teach)`,
      [req.session.userId, skillId, proficiency || 'Beginner', !!canTeach]
    );
    res.json({ success: true, message: 'Skill added to your profile.' });
  } catch (err) {
    console.error('Add known skill error:', err);
    res.status(500).json({ success: false, message: 'Could not add skill.' });
  }
});

router.delete('/skills/known/:skillId', requireAuth, async (req, res) => {
  try {
    await pool.query('DELETE FROM user_skills WHERE user_id = ? AND skill_id = ?', [req.session.userId, req.params.skillId]);
    res.json({ success: true, message: 'Skill removed.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Could not remove skill.' });
  }
});

// ---- Learning skills (with progress tracking, section 13) ----
router.post('/skills/learning', requireAuth, async (req, res) => {
  try {
    const { skillId, level } = req.body;
    await pool.query(
      `INSERT INTO learning_skills (user_id, skill_id, level, progress_percent) VALUES (?, ?, ?, 0)
       ON DUPLICATE KEY UPDATE level = VALUES(level)`,
      [req.session.userId, skillId, level || 'Beginner']
    );
    res.json({ success: true, message: 'Added to your learning list.' });
  } catch (err) {
    console.error('Add learning skill error:', err);
    res.status(500).json({ success: false, message: 'Could not add skill.' });
  }
});

router.put('/skills/learning/:skillId/progress', requireAuth, async (req, res) => {
  try {
    const { progress } = req.body;
    const clamped = Math.max(0, Math.min(100, parseInt(progress, 10) || 0));
    await pool.query(
      'UPDATE learning_skills SET progress_percent = ? WHERE user_id = ? AND skill_id = ?',
      [clamped, req.session.userId, req.params.skillId]
    );
    res.json({ success: true, progress: clamped });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Could not update progress.' });
  }
});

router.delete('/skills/learning/:skillId', requireAuth, async (req, res) => {
  try {
    await pool.query('DELETE FROM learning_skills WHERE user_id = ? AND skill_id = ?', [req.session.userId, req.params.skillId]);
    res.json({ success: true, message: 'Removed from learning list.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Could not remove skill.' });
  }
});

// ---- Records: projects, hackathon results, workshops, achievements ----
router.post('/records/project', requireAuth, async (req, res) => {
  try {
    const { projectName, description, technologies, githubLink, completionDate } = req.body;
    if (!projectName) return res.status(400).json({ success: false, message: 'Project name is required.' });
    await pool.query(
      `INSERT INTO projects (user_id, project_name, description, technologies, github_link, completion_date)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [req.session.userId, projectName, description || null, technologies || null, githubLink || null, completionDate || null]
    );
    res.status(201).json({ success: true, message: 'Project added.' });
  } catch (err) {
    console.error('Add project error:', err);
    res.status(500).json({ success: false, message: 'Could not add project.' });
  }
});

router.post('/records/hackathon', requireAuth, async (req, res) => {
  try {
    const { hackathonName, result, teamMembers, eventDate, certificateLink } = req.body;
    if (!hackathonName) return res.status(400).json({ success: false, message: 'Hackathon name is required.' });
    await pool.query(
      `INSERT INTO hackathon_records (user_id, hackathon_name, result, team_members, event_date, certificate_link)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [req.session.userId, hackathonName, result || null, teamMembers || null, eventDate || null, certificateLink || null]
    );
    res.status(201).json({ success: true, message: 'Hackathon record added.' });
  } catch (err) {
    console.error('Add hackathon record error:', err);
    res.status(500).json({ success: false, message: 'Could not add hackathon record.' });
  }
});

router.post('/records/workshop', requireAuth, async (req, res) => {
  try {
    const { workshopName, organizer, eventDate, certificateLink } = req.body;
    if (!workshopName) return res.status(400).json({ success: false, message: 'Workshop name is required.' });
    await pool.query(
      `INSERT INTO workshop_records (user_id, workshop_name, organizer, event_date, certificate_link)
       VALUES (?, ?, ?, ?, ?)`,
      [req.session.userId, workshopName, organizer || null, eventDate || null, certificateLink || null]
    );
    res.status(201).json({ success: true, message: 'Workshop record added.' });
  } catch (err) {
    console.error('Add workshop record error:', err);
    res.status(500).json({ success: false, message: 'Could not add workshop record.' });
  }
});

router.post('/records/achievement', requireAuth, async (req, res) => {
  try {
    const { title, description, achievementDate, certificateLink } = req.body;
    if (!title) return res.status(400).json({ success: false, message: 'Achievement title is required.' });
    await pool.query(
      `INSERT INTO achievements (user_id, title, description, achievement_date, certificate_link)
       VALUES (?, ?, ?, ?, ?)`,
      [req.session.userId, title, description || null, achievementDate || null, certificateLink || null]
    );
    res.status(201).json({ success: true, message: 'Achievement added.' });
  } catch (err) {
    console.error('Add achievement error:', err);
    res.status(500).json({ success: false, message: 'Could not add achievement.' });
  }
});

module.exports = router;