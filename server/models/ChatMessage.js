const mongoose = require('mongoose');

const chatMessageSchema = new mongoose.Schema({
  roomId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'GameRoom',
    required: true
  },
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  message: {
    type: String,
    required: true,
    trim: true,
    maxlength: 500
  },
  messageType: {
    type: String,
    enum: ['chat', 'system', 'action'],
    default: 'chat'
  }
}, { timestamps: true });

module.exports = mongoose.model('ChatMessage', chatMessageSchema);