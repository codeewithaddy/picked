const express = require('express');
const router = express.Router();
const GameSession = require('../models/GameSession');
const User = require('../models/User');

// GET /api/leaderboard/:mode?period=daily|weekly|alltime
router.get('/:mode', async (req, res) => {
  try {
    const { mode } = req.params;
    const { period } = req.query; // 'daily', 'weekly', 'alltime'

    let matchStage = { mode, variant: { $in: ['solo', 'daily'] } }; // Duel games might not count towards global best

    if (period === 'daily') {
      const today = new Date().toISOString().split('T')[0];
      matchStage.dailyDate = today;
    } else if (period === 'weekly') {
      const lastWeek = new Date();
      lastWeek.setDate(lastWeek.getDate() - 7);
      matchStage.createdAt = { $gte: lastWeek };
    }

    // Aggregation pipeline to get the best score per user for the given period
    const pipeline = [
      { $match: matchStage },
      { $sort: { totalScore: -1, createdAt: 1 } },
      {
        $group: {
          _id: "$userId",
          bestScore: { $first: "$totalScore" },
          date: { $first: "$createdAt" },
          variant: { $first: "$variant" }
        }
      },
      { $sort: { bestScore: -1, date: 1 } },
      { $limit: 100 },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" },
      {
        $project: {
          _id: 0,
          userId: "$_id",
          username: "$user.username",
          avatarColor: "$user.avatarColor",
          bestScore: 1,
          date: 1,
          variant: 1
        }
      }
    ];

    const leaderboard = await GameSession.aggregate(pipeline);
    
    // Convert numbers to 1 decimal format consistently if needed, but numbers are fine in JSON.
    res.json({ leaderboard });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
