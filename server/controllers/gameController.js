const GameRoom = require('../models/GameRoom');
const GameState = require('../models/GameState');
const User = require('../models/User');

// Get user's game history
exports.getGameHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    
    const gameHistory = await GameState.find({
      'players.userId': userId,
      gameStatus: 'finished'
    })
    .populate('players.userId', 'username avatar')
    .populate('roomId', 'name')
    .sort({ endTime: -1 })
    .limit(20);

    res.json({
      success: true,
      gameHistory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching game history',
      error: error.message
    });
  }
};

// Get leaderboard
exports.getLeaderboard = async (req, res) => {
  try {
    const leaderboard = await User.find()
      .select('username avatar stats')
      .sort({ 'stats.wins': -1, 'stats.winRate': -1 })
      .limit(50);

    res.json({
      success: true,
      leaderboard
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching leaderboard',
      error: error.message
    });
  }
};

// Update user stats after game
exports.updateStats = async (userId, won) => {
  try {
    const user = await User.findById(userId);
    if (!user) return;

    user.stats.totalGames += 1;
    if (won) {
      user.stats.wins += 1;
    } else {
      user.stats.losses += 1;
    }
    
    user.updateWinRate();
    await user.save();
  } catch (error) {
    console.error('Error updating user stats:', error);
  }
};