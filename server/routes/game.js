const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getGameHistory,
  getLeaderboard
} = require('../controllers/gameController');

// @route   GET /api/game/history
// @desc    Get user's game history
// @access  Private
router.get('/history', auth, getGameHistory);

// @route   GET /api/game/leaderboard
// @desc    Get leaderboard
// @access  Public
router.get('/leaderboard', getLeaderboard);

module.exports = router;