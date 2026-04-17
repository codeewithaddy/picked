const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const GameSession = require('../models/GameSession');
const User = require('../models/User');
const { generateTargets } = require('../utils/generators');

router.post('/start', (req, res) => {
  const { mode, variant } = req.body;
  if (!mode || !variant) return res.status(400).json({ message: 'Mode and variant required' });
  const targets = generateTargets(mode, variant, 5);
  res.json({ rounds: targets });
});

router.post('/submit', authMiddleware, async (req, res) => {
  try {
    const { mode, variant, rounds, totalScore, dailyDate } = req.body;
    
    // Create new session
    const session = new GameSession({
      userId: req.user.userId,
      mode,
      variant,
      rounds,
      totalScore,
      dailyDate
    });
    await session.save();

    // Update user stats
    const user = await User.findById(req.user.userId);
    user.stats.totalGames += 1;
    if (totalScore > user.stats.bestScore) user.stats.bestScore = totalScore;
    
    // Update total avg score
    const prevTotal = (user.stats.avgScore * (user.stats.totalGames - 1)) || 0;
    user.stats.avgScore = (prevTotal + totalScore) / user.stats.totalGames;
    
    // Update mode specific best score
    if (!user.stats.modeStats[mode]) {
      user.stats.modeStats[mode] = { best: 0, games: 0 };
    }
    user.stats.modeStats[mode].games += 1;
    if (totalScore > user.stats.modeStats[mode].best) {
      user.stats.modeStats[mode].best = totalScore;
    }

    if (variant === 'daily') {
      const today = new Date().toISOString().split('T')[0];
      if (user.stats.lastPlayedDate !== today) {
        // Simple streak logic: check if last played was yesterday
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];
        
        if (user.stats.lastPlayedDate === yesterdayStr) {
          user.stats.currentStreak += 1;
        } else {
          user.stats.currentStreak = 1; // reset streak
        }
        
        if (user.stats.currentStreak > user.stats.longestStreak) {
          user.stats.longestStreak = user.stats.currentStreak;
        }
        user.stats.lastPlayedDate = today;
      }
    }
    
    await user.save();
    res.json({ message: 'Score submitted', session });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/daily/:mode', (req, res) => {
  const { mode } = req.params;
  const targets = generateTargets(mode, 'daily', 5);
  res.json({ targets });
});

router.get('/history', authMiddleware, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;

    const sessions = await GameSession.find({ userId: req.user.userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({ history: sessions });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
