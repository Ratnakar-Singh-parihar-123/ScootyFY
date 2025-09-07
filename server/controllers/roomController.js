const GameRoom = require('../models/GameRoom');
const GameState = require('../models/GameState');

// Create new game room
exports.createRoom = async (req, res) => {
  try {
    const { name, maxPlayers } = req.body;
    const hostId = req.user.id;

    // Generate unique room code
    const roomCode = await GameRoom.generateRoomCode();

    // Create room
    const room = new GameRoom({
      roomCode,
      name,
      host: hostId,
      maxPlayers: maxPlayers || 4,
      players: [{
        user: hostId,
        color: 'red', // Host gets red by default
        isReady: false
      }]
    });

    await room.save();
    await room.populate('players.user', 'username avatar isOnline');

    res.status(201).json({
      success: true,
      message: 'Room created successfully',
      room
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating room',
      error: error.message
    });
  }
};

// Join game room
exports.joinRoom = async (req, res) => {
  try {
    const { roomCode } = req.params;
    const userId = req.user.id;

    const room = await GameRoom.findOne({ roomCode })
      .populate('players.user', 'username avatar isOnline');

    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Room not found'
      });
    }

    if (room.status !== 'waiting') {
      return res.status(400).json({
        success: false,
        message: 'Room is not accepting new players'
      });
    }

    if (room.players.length >= room.maxPlayers) {
      return res.status(400).json({
        success: false,
        message: 'Room is full'
      });
    }

    // Check if user already in room
    const existingPlayer = room.players.find(p => p.user._id.toString() === userId);
    if (existingPlayer) {
      return res.status(400).json({
        success: false,
        message: 'You are already in this room'
      });
    }

    // Available colors
    const usedColors = room.players.map(p => p.color);
    const availableColors = ['red', 'blue', 'green', 'yellow'].filter(c => !usedColors.includes(c));

    // Add player to room
    room.players.push({
      user: userId,
      color: availableColors[0],
      isReady: false
    });

    await room.save();
    await room.populate('players.user', 'username avatar isOnline');

    res.json({
      success: true,
      message: 'Joined room successfully',
      room
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error joining room',
      error: error.message
    });
  }
};

// Get available rooms
exports.getAvailableRooms = async (req, res) => {
  try {
    const rooms = await GameRoom.find({ status: 'waiting' })
      .populate('host', 'username avatar')
      .populate('players.user', 'username avatar')
      .sort({ createdAt: -1 })
      .limit(20);

    res.json({
      success: true,
      rooms
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching rooms',
      error: error.message
    });
  }
};

// Leave room
exports.leaveRoom = async (req, res) => {
  try {
    const { roomId } = req.params;
    const userId = req.user.id;

    const room = await GameRoom.findById(roomId);
    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Room not found'
      });
    }

    // Remove player from room
    room.players = room.players.filter(p => p.user.toString() !== userId);

    // If host leaves, transfer to another player or delete room
    if (room.host.toString() === userId) {
      if (room.players.length > 0) {
        room.host = room.players[0].user;
      } else {
        await room.deleteOne();
        return res.json({
          success: true,
          message: 'Room deleted as host left'
        });
      }
    }

    await room.save();

    res.json({
      success: true,
      message: 'Left room successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error leaving room',
      error: error.message
    });
  }
};