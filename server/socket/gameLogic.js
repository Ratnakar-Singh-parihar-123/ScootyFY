const GameState = require('../models/GameState');

// Ludo board configuration
const BOARD_CONFIG = {
  TOTAL_POSITIONS: 52,
  HOME_POSITIONS: {
    red: [1, 2, 3, 4, 5],
    blue: [14, 15, 16, 17, 18],
    green: [27, 28, 29, 30, 31],
    yellow: [40, 41, 42, 43, 44]
  },
  START_POSITIONS: {
    red: 0,
    blue: 13,
    green: 26,
    yellow: 39
  },
  SAFE_POSITIONS: [0, 8, 13, 21, 26, 34, 39, 47],
  WINNING_POSITION: 56
};

// Initialize game state
async function initializeGame(room) {
  const players = room.players.map((player, index) => ({
    userId: player.user,
    color: player.color,
    tokens: GameState.initializePlayerTokens(player.color),
    isActive: index === 0, // First player starts
    hasWon: false,
    position: 0
  }));

  const gameState = new GameState({
    roomId: room._id,
    players,
    currentPlayer: 0,
    gameStatus: 'in-progress',
    startTime: new Date()
  });

  return await gameState.save();
}

// Roll dice (1-6)
function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

// Calculate new position for token
function calculateNewPosition(currentPosition, diceValue, color) {
  if (currentPosition === -1) {
    // Token is in home, can only move out with 6
    if (diceValue === 6) {
      return BOARD_CONFIG.START_POSITIONS[color];
    }
    return -1;
  }

  let newPosition = currentPosition + diceValue;

  // Handle wraparound
  if (newPosition >= BOARD_CONFIG.TOTAL_POSITIONS) {
    newPosition = newPosition - BOARD_CONFIG.TOTAL_POSITIONS;
  }

  // Check if entering home stretch
  const homeStart = BOARD_CONFIG.HOME_POSITIONS[color][0];
  const homeEnd = BOARD_CONFIG.HOME_POSITIONS[color][4];

  if (newPosition >= homeStart && newPosition <= homeEnd) {
    return newPosition;
  }

  // Check if reaching winning position
  if (newPosition === BOARD_CONFIG.WINNING_POSITION) {
    return BOARD_CONFIG.WINNING_POSITION;
  }

  return newPosition;
}

// Check if position is safe
function isSafePosition(position) {
  return BOARD_CONFIG.SAFE_POSITIONS.includes(position);
}

// Handle token capture
function handleCapture(gameState, newPosition, movingPlayerIndex) {
  if (isSafePosition(newPosition)) {
    return null; // No capture on safe positions
  }

  // Check if any opponent token is on this position
  for (let i = 0; i < gameState.players.length; i++) {
    if (i === movingPlayerIndex) continue;

    const player = gameState.players[i];
    for (let j = 0; j < player.tokens.length; j++) {
      const token = player.tokens[j];
      if (token.position === newPosition && !token.isHome && !token.isFinished) {
        // Capture the token - send it back home
        token.position = -1;
        token.isHome = true;
        
        return {
          capturedPlayer: i,
          capturedToken: j,
          message: `${gameState.players[movingPlayerIndex].color} captured ${player.color}!`
        };
      }
    }
  }

  return null;
}

// Handle token movement
async function handleMove(gameState, userId, tokenId) {
  try {
    // Find current player
    const playerIndex = gameState.players.findIndex(
      p => p.userId.toString() === userId.toString()
    );

    if (playerIndex === -1) {
      return { success: false, message: 'Player not found' };
    }

    const player = gameState.players[playerIndex];
    
    // Check if it's player's turn
    if (gameState.currentPlayer !== playerIndex) {
      return { success: false, message: 'Not your turn' };
    }

    // Check if dice has been rolled
    if (!gameState.diceValue) {
      return { success: false, message: 'Roll dice first' };
    }

    // Find the token
    const token = player.tokens.find(t => t.id === tokenId);
    if (!token) {
      return { success: false, message: 'Token not found' };
    }

    if (token.isFinished) {
      return { success: false, message: 'Token already finished' };
    }

    // Calculate new position
    const newPosition = calculateNewPosition(
      token.position, 
      gameState.diceValue, 
      player.color
    );

    // Check if move is valid
    if (token.position === -1 && gameState.diceValue !== 6) {
      return { success: false, message: 'Need 6 to move out of home' };
    }

    if (newPosition === token.position) {
      return { success: false, message: 'Invalid move' };
    }

    // Update token position
    const oldPosition = token.position;
    token.position = newPosition;
    token.isHome = newPosition === -1;

    // Check if token reached finish
    if (newPosition === BOARD_CONFIG.WINNING_POSITION) {
      token.isFinished = true;
    }

    // Handle captures
    const captureResult = handleCapture(gameState, newPosition, playerIndex);

    // Check if player won (all tokens finished)
    const finishedTokens = player.tokens.filter(t => t.isFinished).length;
    if (finishedTokens === 4) {
      player.hasWon = true;
      gameState.gameStatus = 'finished';
      gameState.winner = userId;
      gameState.endTime = new Date();
    }

    // Determine next player
    let nextPlayer = gameState.currentPlayer;
    
    // Player gets another turn if rolled 6 or captured a token
    if (gameState.diceValue !== 6 && !captureResult) {
      nextPlayer = (gameState.currentPlayer + 1) % gameState.players.length;
    }

    // Update game state
    gameState.currentPlayer = nextPlayer;
    gameState.diceValue = 0; // Reset dice
    
    // Add to move history
    gameState.moveHistory.push({
      playerId: userId,
      action: 'move-token',
      details: {
        tokenId,
        oldPosition,
        newPosition,
        diceValue: gameState.diceValue,
        captured: captureResult
      }
    });

    return {
      success: true,
      newPosition,
      oldPosition,
      captured: captureResult,
      nextPlayer,
      playerWon: player.hasWon,
      gameEnded: gameState.gameStatus === 'finished'
    };

  } catch (error) {
    console.error('Handle move error:', error);
    return { success: false, message: 'Internal error' };
  }
}

// Get valid moves for current player
function getValidMoves(gameState) {
  const currentPlayer = gameState.players[gameState.currentPlayer];
  const validMoves = [];

  if (!gameState.diceValue) {
    return validMoves;
  }

  for (const token of currentPlayer.tokens) {
    if (token.isFinished) continue;

    // Check if token can move
    const newPosition = calculateNewPosition(
      token.position,
      gameState.diceValue,
      currentPlayer.color
    );

    if (newPosition !== token.position) {
      validMoves.push({
        tokenId: token.id,
        currentPosition: token.position,
        newPosition
      });
    }
  }

  return validMoves;
}

module.exports = {
  initializeGame,
  rollDice,
  handleMove,
  getValidMoves,
  BOARD_CONFIG
};
