// backend/routes/connections.js
const express = require('express');
const pool = require('../config/db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// POST /api/connections/request/:targetId - send a connection request
router.post('/request/:targetId', requireAuth, async (req, res) => {
  try {
    const requesterId = req.session.userId;
    const receiverId = parseInt(req.params.targetId, 10);
    if (requesterId === receiverId) {
      return res.status(400).json({ success: false, message: 'You cannot connect with yourself.' });
    }

    const [existing] = await pool.query(
      `SELECT id, status FROM connections
       WHERE (requester_id = ? AND receiver_id = ?) OR (requester_id = ? AND receiver_id = ?)`,
      [requesterId, receiverId, receiverId, requesterId]
    );
    if (existing.length > 0) {
      return res.status(409).json({ success: false, message: `Connection already ${existing[0].status}.` });
    }

    await pool.query(
      'INSERT INTO connections (requester_id, receiver_id, status) VALUES (?, ?, ?)',
      [requesterId, receiverId, 'pending']
    );

    const [[requester]] = await pool.query('SELECT full_name FROM users WHERE id = ?', [requesterId]);
    await pool.query(
      `INSERT INTO notifications (user_id, type, message, related_id) VALUES (?, 'connection_request', ?, ?)`,
      [receiverId, `${requester.full_name} sent you a connection request.`, requesterId]
    );

    res.status(201).json({ success: true, message: 'Connection request sent.' });
  } catch (err) {
    console.error('Send connection request error:', err);
    res.status(500).json({ success: false, message: 'Could not send connection request.' });
  }
});

// PUT /api/connections/:id/accept
router.put('/:id/accept', requireAuth, async (req, res) => {
  try {
    const [[conn]] = await pool.query('SELECT * FROM connections WHERE id = ?', [req.params.id]);
    if (!conn) return res.status(404).json({ success: false, message: 'Request not found.' });
    if (conn.receiver_id !== req.session.userId) {
      return res.status(403).json({ success: false, message: 'You cannot respond to this request.' });
    }
    await pool.query(`UPDATE connections SET status = 'accepted', responded_at = NOW() WHERE id = ?`, [req.params.id]);

    const [[receiver]] = await pool.query('SELECT full_name FROM users WHERE id = ?', [conn.receiver_id]);
    await pool.query(
      `INSERT INTO notifications (user_id, type, message, related_id) VALUES (?, 'connection_accepted', ?, ?)`,
      [conn.requester_id, `${receiver.full_name} accepted your connection request.`, conn.receiver_id]
    );

    res.json({ success: true, message: 'Connection accepted.' });
  } catch (err) {
    console.error('Accept connection error:', err);
    res.status(500).json({ success: false, message: 'Could not accept request.' });
  }
});

// PUT /api/connections/:id/reject
router.put('/:id/reject', requireAuth, async (req, res) => {
  try {
    const [[conn]] = await pool.query('SELECT * FROM connections WHERE id = ?', [req.params.id]);
    if (!conn) return res.status(404).json({ success: false, message: 'Request not found.' });
    if (conn.receiver_id !== req.session.userId) {
      return res.status(403).json({ success: false, message: 'You cannot respond to this request.' });
    }
    await pool.query(`UPDATE connections SET status = 'rejected', responded_at = NOW() WHERE id = ?`, [req.params.id]);
    res.json({ success: true, message: 'Connection request rejected.' });
  } catch (err) {
    console.error('Reject connection error:', err);
    res.status(500).json({ success: false, message: 'Could not reject request.' });
  }
});

// DELETE /api/connections/:targetId - remove an existing accepted connection
router.delete('/:targetId', requireAuth, async (req, res) => {
  try {
    const userId = req.session.userId;
    const targetId = parseInt(req.params.targetId, 10);
    await pool.query(
      `DELETE FROM connections WHERE status = 'accepted' AND
       ((requester_id = ? AND receiver_id = ?) OR (requester_id = ? AND receiver_id = ?))`,
      [userId, targetId, targetId, userId]
    );
    res.json({ success: true, message: 'Connection removed.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Could not remove connection.' });
  }
});

// GET /api/connections/incoming - pending requests received by me
router.get('/incoming', requireAuth, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT c.id AS connectionId, u.id AS userId, u.full_name, p.branch, p.year, p.profile_picture, c.created_at
       FROM connections c JOIN users u ON u.id = c.requester_id JOIN profiles p ON p.user_id = u.id
       WHERE c.receiver_id = ? AND c.status = 'pending' ORDER BY c.created_at DESC`,
      [req.session.userId]
    );
    res.json({ success: true, requests: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Could not load incoming requests.' });
  }
});

// GET /api/connections/sent - requests I've sent that are still pending
router.get('/sent', requireAuth, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT c.id AS connectionId, u.id AS userId, u.full_name, p.branch, p.year, p.profile_picture, c.created_at
       FROM connections c JOIN users u ON u.id = c.receiver_id JOIN profiles p ON p.user_id = u.id
       WHERE c.requester_id = ? AND c.status = 'pending' ORDER BY c.created_at DESC`,
      [req.session.userId]
    );
    res.json({ success: true, requests: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Could not load sent requests.' });
  }
});

// GET /api/connections/accepted - my full connection/friend list
router.get('/accepted', requireAuth, async (req, res) => {
  try {
    const userId = req.session.userId;
    const [rows] = await pool.query(
      `SELECT u.id AS userId, u.full_name, p.branch, p.year, p.profile_picture
       FROM connections c
       JOIN users u ON u.id = (CASE WHEN c.requester_id = ? THEN c.receiver_id ELSE c.requester_id END)
       JOIN profiles p ON p.user_id = u.id
       WHERE c.status = 'accepted' AND (c.requester_id = ? OR c.receiver_id = ?)
       ORDER BY u.full_name`,
      [userId, userId, userId]
    );
    res.json({ success: true, connections: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Could not load connections.' });
  }
});

module.exports = router;