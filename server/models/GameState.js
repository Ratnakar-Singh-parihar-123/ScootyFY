const mongoose = require('mongoose');

const tokenSchema = {
  id: { type: Number, required: true },
  position: { type: Number, default: -1 }, // -1 means in home
  isHome: { type: Boolean, default: true },
  isFinished: { type: Boolean, default: false }
};

const playerStateSchema = {
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  color: {
    type: String,
    enum: ['red', 'blue', 'green', 'yellow'],
    required: true
  },
  tokens: [tokenSchema],
  isActive: { type: Boolean, default: false },
  hasWon: { type: Boolean, default: false },
  position: { type: Number, default: 1 } // final position (1st, 2nd, etc.)
};

const gameStateSchema = new mongoose.Schema({
  roomId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'GameRoom',
    required: true
  },
  players: [playerStateSchema],
  currentPlayer: {
    type: Number,
    default: 0 // index of current player
  },
  diceValue: {
    type: Number,
    default: 0
  },
  gameStatus: {
    type: String,
    enum: ['waiting', 'in-progress', 'finished'],
    default: 'waiting'
  },
  winner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  moveHistory: [{
    playerId: mongoose.Schema.Types.ObjectId,
    action: String,
    timestamp: { type: Date, default: Date.now },
    details: mongoose.Schema.Types.Mixed
  }],
  startTime: Date,
  endTime: Date
}, { timestamps: true });

// Initialize tokens for a player
gameStateSchema.statics.initializePlayerTokens = function(color) {
  return Array.from({ length: 4 }, (_, i) => ({
    id: i,
    position: -1,
    isHome: true,
    isFinished: false
  }));
};

module.exports = mongoose.model('GameState', gameStateSchema);