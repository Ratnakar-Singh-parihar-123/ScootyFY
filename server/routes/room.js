const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  createRoom,
  joinRoom,
  getAvailableRooms,
  leaveRoom
} = require('../controllers/roomController');

// @route   POST /api/room/create
// @desc    Create new game room
// @access  Private
router.post('/create', auth, createRoom);

// @route   POST /api/room/join/:roomCode
// @desc    Join game room
// @access  Private
router.post('/join/:roomCode', auth, joinRoom);

// @route   GET /api/room/available
// @desc    Get available rooms
// @access  Public
router.get('/available', getAvailableRooms);

// @route   DELETE /api/room/leave/:roomId
// @desc    Leave room
// @access  Private
router.delete('/leave/:roomId', auth, leaveRoom);

module.exports = router;
