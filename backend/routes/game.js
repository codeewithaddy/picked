const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const GameSession = require('../models/GameSession');

router.post('/start', (req, res) => {
  res.json({ message: 'Game started' });
});

router.post('/submit', authMiddleware, async (req, res) => {
  res.json({ message: 'Score submitted' });
});

router.get('/daily/:mode', (req, res) => {
  res.json({ message: 'Daily challenge targets' });
});

router.get('/history', authMiddleware, async (req, res) => {
  res.json({ history: [] });
});

module.exports = router;
