export const BOARD_CONFIG = {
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

export const GAME_STATES = {
  WAITING: 'waiting',
  IN_PROGRESS: 'in-progress',
  FINISHED: 'finished'
};

export const PLAYER_COLORS = ['red', 'blue', 'green', 'yellow'];

export const MESSAGE_TYPES = {
  CHAT: 'chat',
  SYSTEM: 'system',
  ACTION: 'action'
};