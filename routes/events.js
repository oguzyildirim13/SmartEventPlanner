const express = require('express');
const router = express.Router();
const db = require('../config/db');
const jwt = require('jsonwebtoken');

// Middleware to verify token
const verifyToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) return res.status(403).json({ message: 'No token provided' });

    jwt.verify(token, process.env.JWT_SECRET || 'secret_key', (err, decoded) => {
        if (err) return res.status(401).json({ message: 'Unauthorized' });
        req.user = decoded;
        next();
    });
};

// Get All Events
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT events.*, users.username as creator_name 
            FROM events 
            JOIN users ON events.creator_id = users.id 
            ORDER BY event_date ASC
        `);
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get Joined Events
router.get('/joined', verifyToken, async (req, res) => {
    const user_id = req.user.id;
    try {
        const [rows] = await db.execute(`
            SELECT events.*, users.username as creator_name 
            FROM events 
            JOIN participants ON events.id = participants.event_id 
            JOIN users ON events.creator_id = users.id 
            WHERE participants.user_id = ?
            ORDER BY events.event_date ASC
        `, [user_id]);
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get Created Events
router.get('/created', verifyToken, async (req, res) => {
    const user_id = req.user.id;
    try {
        const [rows] = await db.execute(`
            SELECT events.*, users.username as creator_name 
            FROM events 
            JOIN users ON events.creator_id = users.id 
            WHERE events.creator_id = ?
            ORDER BY events.event_date ASC
        `, [user_id]);
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get Single Event
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT events.*, users.username as creator_name 
            FROM events 
            JOIN users ON events.creator_id = users.id 
            WHERE events.id = ?
        `, [req.params.id]);

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Event not found' });
        }

        // Get participant count
        const [countRows] = await db.execute('SELECT COUNT(*) as count FROM participants WHERE event_id = ?', [req.params.id]);
        const participantCount = countRows[0].count;

        const event = { ...rows[0], participant_count: participantCount };
        res.json(event);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Create Event
router.post('/', verifyToken, async (req, res) => {
    const { title, description, category, event_date, location_name, location_lat, location_lng } = req.body;
    const creator_id = req.user.id;

    if (!title || !event_date) {
        return res.status(400).json({ message: 'Please provide required fields' });
    }

    // Format date for MySQL (YYYY-MM-DD HH:MM:SS)
    const formattedDate = new Date(event_date).toISOString().slice(0, 19).replace('T', ' ');

    try {
        await db.execute(`
            INSERT INTO events (title, description, category, event_date, location_name, location_lat, location_lng, creator_id) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `, [title, description, category, formattedDate, location_name, location_lat, location_lng, creator_id]);

        res.status(201).json({ message: 'Event created successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message || 'Server error' });
    }
});

// Join Event
router.post('/:id/join', verifyToken, async (req, res) => {
    const event_id = req.params.id;
    const user_id = req.user.id;

    try {
        // Check if already joined
        const [check] = await db.execute('SELECT * FROM participants WHERE user_id = ? AND event_id = ?', [user_id, event_id]);
        if (check.length > 0) {
            return res.status(400).json({ message: 'Already joined' });
        }

        await db.execute('INSERT INTO participants (user_id, event_id) VALUES (?, ?)', [user_id, event_id]);
        res.json({ message: 'Joined successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
