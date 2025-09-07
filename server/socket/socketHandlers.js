const jwt = require('jsonwebtoken');
const User = require('../models/User');
const GameRoom = require('../models/GameRoom');
const GameState = require('../models/GameState');
const ChatMessage = require('../models/ChatMessage');
const { initializeGame, handleMove, rollDice } = require('./gameLogic');

// Store active connections
const activeConnections = new Map();

const socketHandlers = (io) => {
  // Authentication middleware for socket connections
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.userId);
      
      if (!user) {
        return next(new Error('Authentication failed'));
      }
      
      socket.userId = user._id.toString();
      socket.username = user.username;
      next();
    } catch (error) {
      next(new Error('Authentication failed'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`🔗 User ${socket.username} connected: ${socket.id}`);
    
    // Store connection
    activeConnections.set(socket.userId, {
      socketId: socket.id,
      username: socket.username
    });

    // Update user online status
    User.findByIdAndUpdate(socket.userId, { 
      isOnline: true,
      lastActive: new Date()
    }).exec();

    // Join room
    socket.on('join-room', async (roomCode) => {
      try {
        const room = await GameRoom.findOne({ roomCode })
          .populate('players.user', 'username avatar');
        
        if (!room) {
          socket.emit('error', { message: 'Room not found' });
          return;
        }

        // Update socket ID for player
        const playerIndex = room.players.findIndex(
          p => p.user._id.toString() === socket.userId
        );
        
        if (playerIndex !== -1) {
          room.players[playerIndex].socketId = socket.id;
          await room.save();
        }

        socket.join(roomCode);
        socket.currentRoom = roomCode;

        // Send room data to user
        socket.emit('room-joined', room);
        
        // Notify other players
        socket.to(roomCode).emit('player-joined', {
          user: room.players[playerIndex]
        });

        console.log(`👥 ${socket.username} joined room: ${roomCode}`);
      } catch (error) {
        socket.emit('error', { message: 'Failed to join room' });
        console.error('Join room error:', error);
      }
    });

    // Leave room
    socket.on('leave-room', async () => {
      if (socket.currentRoom) {
        socket.leave(socket.currentRoom);
        socket.to(socket.currentRoom).emit('player-left', {
          userId: socket.userId,
          username: socket.username
        });
        socket.currentRoom = null;
      }
    });

    // Player ready status
    socket.on('player-ready', async (roomCode) => {
      try {
        const room = await GameRoom.findOne({ roomCode });
        if (!room) return;

        // Update player ready status
        const playerIndex = room.players.findIndex(
          p => p.user.toString() === socket.userId
        );
        
        if (playerIndex !== -1) {
          room.players[playerIndex].isReady = !room.players[playerIndex].isReady;
          await room.save();

          // Broadcast updated room state
          io.to(roomCode).emit('room-updated', room);

          // Check if all players are ready to start game
          const allReady = room.players.every(p => p.isReady);
          const minPlayers = 2;
          
          if (allReady && room.players.length >= minPlayers) {
            await startGame(room, io);
          }
        }
      } catch (error) {
        console.error('Player ready error:', error);
      }
    });

    // Roll dice
    socket.on('roll-dice', async (data) => {
      try {
        const { roomCode } = data;
        const gameState = await GameState.findOne({ roomId: data.roomId })
          .populate('players.userId', 'username avatar');

        if (!gameState) {
          socket.emit('error', { message: 'Game not found' });
          return;
        }

        // Check if it's player's turn
        const currentPlayer = gameState.players[gameState.currentPlayer];
        if (currentPlayer.userId._id.toString() !== socket.userId) {
          socket.emit('error', { message: 'Not your turn' });
          return;
        }

        // Roll dice
        const diceValue = rollDice();
        gameState.diceValue = diceValue;

        // Add to move history
        gameState.moveHistory.push({
          playerId: socket.userId,
          action: 'roll-dice',
          details: { diceValue }
        });

        await gameState.save();

        // Broadcast dice result
        io.to(roomCode).emit('dice-rolled', {
          playerId: socket.userId,
          username: currentPlayer.userId.username,
          diceValue,
          gameState
        });

        console.log(`🎲 ${socket.username} rolled: ${diceValue}`);
      } catch (error) {
        socket.emit('error', { message: 'Failed to roll dice' });
        console.error('Roll dice error:', error);
      }
    });

    // Move token
    socket.on('move-token', async (data) => {
      try {
        const { roomCode, tokenId } = data;
        const gameState = await GameState.findOne({ roomId: data.roomId })
          .populate('players.userId', 'username avatar');

        if (!gameState) {
          socket.emit('error', { message: 'Game not found' });
          return;
        }

        // Validate and execute move
        const moveResult = await handleMove(gameState, socket.userId, tokenId);
        
        if (!moveResult.success) {
          socket.emit('error', { message: moveResult.message });
          return;
        }

        await gameState.save();

        // Broadcast move to all players
        io.to(roomCode).emit('token-moved', {
          playerId: socket.userId,
          tokenId,
          newPosition: moveResult.newPosition,
          gameState,
          ...moveResult
        });

        // Check for game end
        if (gameState.gameStatus === 'finished') {
          await endGame(gameState, roomCode, io);
        }

      } catch (error) {
        socket.emit('error', { message: 'Failed to move token' });
        console.error('Move token error:', error);
      }
    });

    // Chat message
    socket.on('send-message', async (data) => {
      try {
        const { roomCode, message } = data;
        
        const chatMessage = new ChatMessage({
          roomId: data.roomId,
          sender: socket.userId,
          message: message.trim()
        });

        await chatMessage.save();
        await chatMessage.populate('sender', 'username avatar');

        // Broadcast message to room
        io.to(roomCode).emit('new-message', chatMessage);

      } catch (error) {
        socket.emit('error', { message: 'Failed to send message' });
        console.error('Send message error:', error);
      }
    });

    // Disconnect handler
    socket.on('disconnect', async () => {
      console.log(`🔌 User ${socket.username} disconnected: ${socket.id}`);
      
      // Remove from active connections
      activeConnections.delete(socket.userId);
      
      // Update user offline status
      await User.findByIdAndUpdate(socket.userId, { 
        isOnline: false,
        lastActive: new Date()
      });

      // Notify room members
      if (socket.currentRoom) {
        socket.to(socket.currentRoom).emit('player-disconnected', {
          userId: socket.userId,
          username: socket.username
        });
      }
    });
  });

  // Game helper functions
  async function startGame(room, io) {
    try {
      // Create game state
      const gameState = await initializeGame(room);
      
      // Update room status
      room.status = 'playing';
      room.gameState = gameState._id;
      await room.save();

      // Notify all players
      io.to(room.roomCode).emit('game-started', {
        gameState,
        message: 'Game started! Good luck!'
      });

      console.log(`🎮 Game started in room: ${room.roomCode}`);
    } catch (error) {
      console.error('Start game error:', error);
    }
  }

  async function endGame(gameState, roomCode, io) {
    try {
      const winner = gameState.players.find(p => p.hasWon);
      
      // Update room status
      await GameRoom.findByIdAndUpdate(gameState.roomId, {
        status: 'finished'
      });

      // Update player statistics
      const { updateStats } = require('../controllers/gameController');
      for (const player of gameState.players) {
        await updateStats(player.userId._id, player.hasWon);
      }

      // Broadcast game end
      io.to(roomCode).emit('game-ended', {
        winner: winner ? winner.userId : null,
        gameState,
        message: winner ? `🏆 ${winner.userId.username} wins!` : 'Game ended'
      });

      console.log(`🏁 Game ended in room: ${roomCode}`);
    } catch (error) {
      console.error('End game error:', error);
    }
  }
};

module.exports = socketHandlers;