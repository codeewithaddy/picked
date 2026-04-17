const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  avatarColor: { type: String, default: '#a78bfa' }, // auto-assigned later
  stats: {
    totalGames: { type: Number, default: 0 },
    bestScore: { type: Number, default: 0 },
    avgScore: { type: Number, default: 0 },
    currentStreak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    lastPlayedDate: { type: String, default: null }, // YYYY-MM-DD
    modeStats: {
      color: { best: { type: Number, default: 0 }, games: { type: Number, default: 0 } },
      gradient: { best: { type: Number, default: 0 }, games: { type: Number, default: 0 } },
      typography: { best: { type: Number, default: 0 }, games: { type: Number, default: 0 } },
      opacity: { best: { type: Number, default: 0 }, games: { type: Number, default: 0 } },
      spacing: { best: { type: Number, default: 0 }, games: { type: Number, default: 0 } }
    }
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
