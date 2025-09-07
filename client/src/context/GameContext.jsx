import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { useSocket } from '../hooks/useSocket';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const GameContext = createContext();

const gameReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CURRENT_ROOM':
      return { ...state, currentRoom: action.payload };
    
    case 'SET_GAME_STATE':
      return { ...state, gameState: action.payload };
    
    case 'UPDATE_DICE':
      return { ...state, diceValue: action.payload };
    
    case 'SET_CURRENT_PLAYER':
      return { ...state, currentPlayer: action.payload };
    
    case 'ADD_CHAT_MESSAGE':
      return {
        ...state,
        chatMessages: [...state.chatMessages, action.payload]
      };
    
    case 'SET_CHAT_MESSAGES':
      return { ...state, chatMessages: action.payload };
    
    case 'CLEAR_GAME':
      return {
        ...state,
        currentRoom: null,
        gameState: null,
        diceValue: 0,
        currentPlayer: 0,
        chatMessages: []
      };
    
    default:
      return state;
  }
};

const initialState = {
  currentRoom: null,
  gameState: null,
  diceValue: 0,
  currentPlayer: 0,
  chatMessages: []
};

export const GameProvider = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const { user } = useAuth();
  const socket = useSocket();

  // Socket event listeners
  useEffect(() => {
    if (!socket) return;

    // Room events
    socket.on('room-joined', (room) => {
      dispatch({ type: 'SET_CURRENT_ROOM', payload: room });
      toast.success(`Joined room: ${room.name}`);
    });

    socket.on('player-joined', (data) => {
      toast.success(`${data.user.username} joined the room`);
    });

    socket.on('player-left', (data) => {
      toast.info(`${data.username} left the room`);
    });

    socket.on('room-updated', (room) => {
      dispatch({ type: 'SET_CURRENT_ROOM', payload: room });
    });

    // Game events
    socket.on('game-started', (data) => {
      dispatch({ type: 'SET_GAME_STATE', payload: data.gameState });
      toast.success(data.message);
    });

    socket.on('dice-rolled', (data) => {
      dispatch({ type: 'UPDATE_DICE', payload: data.diceValue });
      dispatch({ type: 'SET_GAME_STATE', payload: data.gameState });
      
      if (data.username !== user?.username) {
        toast.info(`${data.username} rolled ${data.diceValue}`);
      }
    });

    socket.on('token-moved', (data) => {
      dispatch({ type: 'SET_GAME_STATE', payload: data.gameState });
      
      if (data.captured) {
        toast.success(data.captured.message);
      }
    });

    socket.on('game-ended', (data) => {
      dispatch({ type: 'SET_GAME_STATE', payload: data.gameState });
      toast.success(data.message);
    });

    // Chat events
    socket.on('new-message', (message) => {
      dispatch({ type: 'ADD_CHAT_MESSAGE', payload: message });
    });

    // Error handling
    socket.on('error', (error) => {
      toast.error(error.message);
    });

    return () => {
      socket.off('room-joined');
      socket.off('player-joined');
      socket.off('player-left');
      socket.off('room-updated');
      socket.off('game-started');
      socket.off('dice-rolled');
      socket.off('token-moved');
      socket.off('game-ended');
      socket.off('new-message');
      socket.off('error');
    };
  }, [socket, user]);

  // Game actions
  const joinRoom = (roomCode) => {
    if (socket) {
      socket.emit('join-room', roomCode);
    }
  };

  const leaveRoom = () => {
    if (socket) {
      socket.emit('leave-room');
      dispatch({ type: 'CLEAR_GAME' });
    }
  };

  const setPlayerReady = (roomCode) => {
    if (socket) {
      socket.emit('player-ready', roomCode);
    }
  };

  const rollDice = (roomId, roomCode) => {
    if (socket) {
      socket.emit('roll-dice', { roomId, roomCode });
    }
  };

  const moveToken = (roomId, roomCode, tokenId) => {
    if (socket) {
      socket.emit('move-token', { roomId, roomCode, tokenId });
    }
  };

  const sendMessage = (roomId, roomCode, message) => {
    if (socket) {
      socket.emit('send-message', { roomId, roomCode, message });
    }
  };

  const value = {
    ...state,
    joinRoom,
    leaveRoom,
    setPlayerReady,
    rollDice,
    moveToken,
    sendMessage
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
};