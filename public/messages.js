// backend/routes/messages.js
// Database-backed chat (polled by the frontend every few seconds - see
// public/js/chat.js). Only students with an ACCEPTED connection may
// message each other - this is enforced server-side on every request,
// not just hidden in the UI.
const express = require('express');
const pool = require('../config/db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

async function areConnected(userA, userB) {
  const [rows] = await pool.query(
    `SELECT id FROM connections WHERE status = 'accepted' AND
     ((requester_id = ? AND receiver_id = ?) OR (requester_id = ? AND receiver_id = ?))`,
    [userA, userB, userB, userA]
  );
  return rows.length > 0;
}

// GET /api/messages/conversations - list of connected students with last message preview
router.get('/conversations', requireAuth, async (req, res) => {
  try {
    const userId = req.session.userId;
    const [connections] = await pool.query(
      `SELECT u.id AS userId, u.full_name, p.profile_picture
       FROM connections c
       JOIN users u ON u.id = (CASE WHEN c.requester_id = ? THEN c.receiver_id ELSE c.requester_id END)
       JOIN profiles p ON p.user_id = u.id
       WHERE c.status = 'accepted' AND (c.requester_id = ? OR c.receiver_id = ?)`,
      [userId, userId, userId]
    );

    for (const conv of connections) {
      const [[lastMsg]] = await pool.query(
        `SELECT message_text, created_at, sender_id FROM messages
         WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)
         ORDER BY created_at DESC LIMIT 1`,
        [userId, conv.userId, conv.userId, userId]
      );
      conv.lastMessage = lastMsg ? lastMsg.message_text : null;
      conv.lastMessageAt = lastMsg ? lastMsg.created_at : null;

      const [[{ unreadCount }]] = await pool.query(
        `SELECT COUNT(*) AS unreadCount FROM messages WHERE sender_id = ? AND receiver_id = ? AND is_read = FALSE`,
        [conv.userId, userId]
      );
      conv.unreadCount = unreadCount;
    }

    connections.sort((a, b) => new Date(b.lastMessageAt || 0) - new Date(a.lastMessageAt || 0));
    res.json({ success: true, conversations: connections });
  } catch (err) {
    console.error('Get conversations error:', err);
    res.status(500).json({ success: false, message: 'Could not load conversations.' });
  }
});

// GET /api/messages/:userId - full message history with one connected student
router.get('/:userId', requireAuth, async (req, res) => {
  try {
    const myId = req.session.userId;
    const otherId = parseInt(req.params.userId, 10);

    if (!(await areConnected(myId, otherId))) {
      return res.status(403).json({ success: false, message: 'You can only message connected students.' });
    }

    const [messages] = await pool.query(
      `SELECT id, sender_id, receiver_id, message_text, created_at, is_read FROM messages
       WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)
       ORDER BY created_at ASC`,
      [myId, otherId, otherId, myId]
    );

    // Mark incoming messages as read
    await pool.query(
      'UPDATE messages SET is_read = TRUE WHERE sender_id = ? AND receiver_id = ? AND is_read = FALSE',
      [otherId, myId]
    );

    res.json({ success: true, messages });
  } catch (err) {
    console.error('Get messages error:', err);
    res.status(500).json({ success: false, message: 'Could not load messages.' });
  }
});

// POST /api/messages/:userId - send a message to a connected student
router.post('/:userId', requireAuth, async (req, res) => {
  try {
    const myId = req.session.userId;
    const otherId = parseInt(req.params.userId, 10);
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ success: false, message: 'Message cannot be empty.' });
    }
    if (!(await areConnected(myId, otherId))) {
      return res.status(403).json({ success: false, message: 'You can only message connected students.' });
    }

    const [result] = await pool.query(
      'INSERT INTO messages (sender_id, receiver_id, message_text) VALUES (?, ?, ?)',
      [myId, otherId, text.trim()]
    );

    const [[sender]] = await pool.query('SELECT full_name FROM users WHERE id = ?', [myId]);
    await pool.query(
      `INSERT INTO notifications (user_id, type, message, related_id) VALUES (?, 'new_message', ?, ?)`,
      [otherId, `New message from ${sender.full_name}.`, myId]
    );

    const [[newMessage]] = await pool.query('SELECT * FROM messages WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, message: newMessage });
  } catch (err) {
    console.error('Send message error:', err);
    res.status(500).json({ success: false, message: 'Could not send message.' });
  }
});

module.exports = router;