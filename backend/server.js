const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./database');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// CORS configuration for production
const corsOptions = {
    origin: function (origin, callback) {
        // Allow requests with no origin (like mobile apps or curl requests)
        if (!origin) return callback(null, true);
        
        // Allow localhost for development
        if (origin.includes('localhost') || origin.includes('127.0.0.1')) {
            return callback(null, true);
        }
        
        // Allow Vercel domains (all subdomains)
        if (origin.includes('.vercel.app') || origin.includes('vercel.app')) {
            return callback(null, true);
        }
        
        // Allow custom domains (you can add your custom domain here)
        // if (origin === 'https://yourdomain.com') {
        //     return callback(null, true);
        // }
        
        // For production, allow all origins (you can restrict this later)
        callback(null, true);
    },
    credentials: true
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());

// Validation middleware
const validateFeedback = (req, res, next) => {
    const { name, email, message, rating } = req.body;

    if (!name || name.trim() === '') {
        return res.status(400).json({ error: 'Name is required' });
    }

    if (!email || email.trim() === '') {
        return res.status(400).json({ error: 'Email is required' });
    }

    if (!message || message.trim() === '') {
        return res.status(400).json({ error: 'Message is required' });
    }

    if (!rating || rating < 1 || rating > 5) {
        return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    next();
};

// Routes

// Health check
app.get('/', (req, res) => {
    res.json({ message: 'Feedback Management API is running' });
});

// POST /api/feedback - Add new feedback
app.post('/api/feedback', validateFeedback, (req, res) => {
    const { name, email, message, rating } = req.body;

    const query = `
    INSERT INTO feedbacks (name, email, message, rating)
    VALUES (?, ?, ?, ?)
  `;

    db.run(query, [name, email, message, rating], function (err) {
        if (err) {
            console.error('Error inserting feedback:', err.message);
            return res.status(500).json({ error: 'Failed to save feedback' });
        }

        res.status(201).json({
            message: 'Feedback submitted successfully',
            id: this.lastID
        });
    });
});

// GET /api/feedback - Fetch all feedbacks
app.get('/api/feedback', (req, res) => {
    const query = `
    SELECT id, name, email, message, rating, createdAt
    FROM feedbacks
    ORDER BY createdAt DESC
  `;

    db.all(query, [], (err, rows) => {
        if (err) {
            console.error('Error fetching feedbacks:', err.message);
            return res.status(500).json({ error: 'Failed to fetch feedbacks' });
        }

        res.json({ feedbacks: rows });
    });
});

// GET /api/stats - Get analytics data
app.get('/api/stats', (req, res) => {
    const statsQuery = `
    SELECT 
      COUNT(*) as totalFeedbacks,
      AVG(rating) as averageRating,
      SUM(CASE WHEN rating >= 4 THEN 1 ELSE 0 END) as positiveCount,
      SUM(CASE WHEN rating < 3 THEN 1 ELSE 0 END) as negativeCount
    FROM feedbacks
  `;

    db.get(statsQuery, [], (err, row) => {
        if (err) {
            console.error('Error fetching stats:', err.message);
            return res.status(500).json({ error: 'Failed to fetch statistics' });
        }

        res.json({
            totalFeedbacks: row.totalFeedbacks || 0,
            averageRating: row.averageRating ? parseFloat(row.averageRating.toFixed(2)) : 0,
            positiveCount: row.positiveCount || 0,
            negativeCount: row.negativeCount || 0
        });
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
