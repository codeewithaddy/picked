const express = require('express');
const router = express.Router();
const User = require('../models/User');
const GameSession = require('../models/GameSession');

router.get('/:username', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username }).select('-passwordHash -email');
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    const recentGames = await GameSession.find({ userId: user._id })
      .sort({ createdAt: -1 })
      .limit(10)
      .select('-rounds'); // Exclude rounds to save payload size

    res.json({ user, recentGames });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
