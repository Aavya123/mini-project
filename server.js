
const express = require('express');
const http = require('http');
const path = require('path');
const cors = require('cors');
const session = require('express-session');
const { Server } = require('socket.io');

const authRoutes = require('./backend/routes/auth');
const { requireAuth } = require('./backend/middleware/auth');

const app = express();
const server = http.createServer(app);

const io = new Server(server);

const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, 'public');

const sessionMiddleware = session({
    name: 'skillbridge.sid',
    secret: process.env.SESSION_SECRET || 'change-this-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000
    }
});

app.use(cors({
    origin: true,
    credentials: true
}));

app.use(express.json());

app.use(sessionMiddleware);

// Share authentication sessions with Socket.IO
io.engine.use(sessionMiddleware);

// Authentication routes
app.use('/api/auth', authRoutes);

// Existing skills data
let db = {
    skills: [
        {
            id: 'cs_100',
            studentId: 'user_alex',
            studentName: 'Alex Chen',
            username: 'alex_chen',
            avatar: '👨‍💻',
            major: 'Senior, CS & AI',
            type: 'offer',
            title: 'Full-Stack Web Development',
            category: 'Web & Full-Stack',
            level: 'Advanced',
            mode: 'Online',
            description: 'Learn React and Node.js.',
            tags: ['React', 'Node.js'],
            rating: 4.98,
            reviewsCount: 24
        }
    ]
};

// Protect dashboard pages
app.get('/', (req, res) => {
    res.sendFile(path.join(PUBLIC, 'login.html'));
});

app.get(['/index.html', '/dashboard.html'], (req, res) => {

    if (!req.session.userId) {
        return res.redirect('/login.html');
    }

    res.sendFile(path.join(PUBLIC, req.path.substring(1)));
});

// Protect skills API
app.get('/api/skills', requireAuth, (req, res) => {

    const { category, search, type } = req.query;

    let result = db.skills;

    if (category && category !== 'all') {
        result = result.filter(s =>
            s.category.toLowerCase().includes(category.toLowerCase())
        );
    }

    if (type && type !== 'all') {
        result = result.filter(s => s.type === type);
    }

    if (search) {
        const q = search.toLowerCase();

        result = result.filter(s =>
            s.title.toLowerCase().includes(q) ||
            s.description.toLowerCase().includes(q) ||
            s.studentName.toLowerCase().includes(q)
        );
    }

    res.json(result);
});

// Add skill only after login
app.post('/api/skills', requireAuth, (req, res) => {

    const { title, category } = req.body;

    if (!title || !category) {
        return res.status(400).json({
            error: 'Title and Category are required.'
        });
    }

    const newSkill = {
        id: `cs_${Date.now()}`,
        studentId: req.session.userId,
        studentName: req.session.fullName,
        type: req.body.type || 'offer',
        title,
        category,
        level: req.body.level || 'Intermediate',
        mode: req.body.mode || 'Online',
        description: req.body.description || '',
        tags: req.body.tags || [category]
    };

    db.skills.unshift(newSkill);

    res.status(201).json(newSkill);
});

// Protect old user creation API
app.post('/api/users', requireAuth, (req, res) => {
    res.status(403).json({
        success: false,
        message: 'Use the authenticated registration system.'
    });
});

// Static files AFTER protected page routes
app.use(express.static(PUBLIC, {
    index: false
}));

// Socket.IO authentication
io.use((socket, next) => {

    const session = socket.request.session;

    if (!session || !session.userId) {
        return next(new Error('Login required.'));
    }

    next();
});

// Existing real-time workspace
io.on('connection', socket => {

    console.log('Student connected:', socket.id);

    socket.on('join-room', roomId => {
        socket.join(roomId);
    });

    socket.on('scratchpad-update', ({ roomId, text }) => {
        socket.to(roomId).emit('scratchpad-update', text);
    });

    socket.on('draw-line', data => {
        socket.to(data.roomId).emit('draw-line', data);
    });

    socket.on('clear-whiteboard', ({ roomId }) => {
        socket.to(roomId).emit('clear-whiteboard');
    });

    socket.on('send-session-message', ({ roomId, sender, message }) => {
        io.in(roomId).emit('receive-session-message', {
            sender,
            message,
            timestamp: new Date().toLocaleTimeString()
        });
    });

    socket.on('disconnect', () => {
        console.log('Student disconnected:', socket.id);
    });
});

server.listen(PORT, () => {
    console.log(`SkillBridge running at http://localhost:${PORT}`);
});
