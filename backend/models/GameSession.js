const mongoose = require('mongoose');

const roundSchema = new mongoose.Schema({
  target: { type: mongoose.Schema.Types.Mixed, required: true },
  guess: { type: mongoose.Schema.Types.Mixed, required: true },
  score: { type: Number, required: true },
  timeTaken: { type: Number }
}, { _id: false });

const gameSessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Optional for anonymous play
  mode: { type: String, enum: ['color', 'gradient', 'typography', 'opacity', 'spacing'], required: true },
  variant: { type: String, enum: ['solo', 'daily', 'duel'], required: true },
  rounds: [roundSchema],
  totalScore: { type: Number, required: true },
  dailyDate: { type: String } // YYYY-MM-DD if variant is 'daily'
}, { timestamps: true });

module.exports = mongoose.model('GameSession', gameSessionSchema);
