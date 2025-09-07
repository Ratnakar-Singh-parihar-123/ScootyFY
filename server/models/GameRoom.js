const mongoose = require('mongoose');

const gameRoomSchema = new mongoose.Schema({
  roomCode: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  host: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  players: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    socketId: String,
    color: {
      type: String,
      enum: ['red', 'blue', 'green', 'yellow'],
      required: true
    },
    isReady: {
      type: Boolean,
      default: false
    }
  }],
  maxPlayers: {
    type: Number,
    enum: [2, 4],
    default: 4
  },
  gameState: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'GameState'
  },
  status: {
    type: String,
    enum: ['waiting', 'playing', 'finished'],
    default: 'waiting'
  },
  settings: {
    allowSpectators: { type: Boolean, default: true },
    timeLimit: { type: Number, default: 30 } // seconds per turn
  }
}, { timestamps: true });

// Generate unique room code
gameRoomSchema.statics.generateRoomCode = async function() {
  let code;
  let exists = true;
  
  while (exists) {
    code = Math.random().toString(36).substring(2, 8).toUpperCase();
    exists = await this.findOne({ roomCode: code });
  }
  
  return code;
};

module.exports = mongoose.model('GameRoom', gameRoomSchema);