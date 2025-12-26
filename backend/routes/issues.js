const express = require('express');
const Issue = require('../models/Issue');
const verifyToken = require('../middleware/authMiddleware'); // Need to create this
const router = express.Router();

// Middleware to verify token (Inline for simplicity or separated)
// We will assume a verifyToken middleware is passed or define it here.
// Let's rely on a separate middleware file or define a helper.

const auth = (req, res, next) => {
    const token = req.header('Authorization');
    if (!token) return res.status(401).json({ message: 'Access Denied' });

    try {
        const verified = jwt.verify(token.replace("Bearer ", ""), process.env.JWT_SECRET || 'secret');
        req.user = verified;
        next();
    } catch (err) {
        res.status(400).json({ message: 'Invalid Token' });
    }
};
const jwt = require('jsonwebtoken');

// Create Issue (Student only ideally, but all auth users for now)
router.post('/', auth, async (req, res) => {
    try {
        const { title, description, category, photoUrl } = req.body;
        const newIssue = new Issue({
            title,
            description,
            category,
            photoUrl,
            createdBy: req.user.id
        });
        const savedIssue = await newIssue.save();
        res.status(201).json(savedIssue);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get Issues
router.get('/', auth, async (req, res) => {
    try {
        let issues;
        if (req.user.role === 'admin') {
            // Admin sees all
            issues = await Issue.find().populate('createdBy', 'name email').sort({ createdAt: -1 });
        } else {
            // Student sees their own
            issues = await Issue.find({ createdBy: req.user.id }).sort({ createdAt: -1 });
        }
        res.json(issues);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update Issue Status (Admin only)
router.put('/:id', auth, async (req, res) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Access Denied: Admins Only' });
        }

        const { status, remarks } = req.body;
        const updatedIssue = await Issue.findByIdAndUpdate(
            req.params.id,
            { status, remarks },
            { new: true }
        );
        res.json(updatedIssue);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
