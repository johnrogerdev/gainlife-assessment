import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  GameState,
  GameStatus,
  Position,
  PlayerType,
  Difficulty,
  GameMode,
} from '../types';
import {
  createInitialBoard,
  getValidMoves,
  applyMove,
  countPieces,
  isGameOver,
  determineWinner,
} from '../utils/gameLogic';

const initialState: GameState = {
  board: createInitialBoard(),
  currentPlayer: 1, // Black starts
  status: GameStatus.NOT_STARTED,
  validMoves: [],
  player1: {
    id: 1,
    type: PlayerType.HUMAN,
    name: 'Player 1 (Black)',
  },
  player2: {
    id: 2,
    type: PlayerType.HUMAN,
    name: 'Player 2 (White)',
  },
  score: {
    black: 2,
    white: 2,
  },
  gameMode: GameMode.HUMAN_VS_HUMAN,
  elapsedTime: 0,
  moveHistory: [],
  winner: null,
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    // Initialize a new game with specific configuration
    initializeGame: (
      state,
      action: PayloadAction<{
        mode: GameMode;
        player1Name?: string;
        player2Name?: string;
        botDifficulty?: Difficulty;
      }>
    ) => {
      const { mode, player1Name, player2Name, botDifficulty } = action.payload;

      state.board = createInitialBoard();
      state.currentPlayer = 1;
      state.status = GameStatus.IN_PROGRESS;
      state.gameMode = mode;
      state.elapsedTime = 0;
      state.moveHistory = [];
      state.winner = null;

      // Configure players based on game mode
      switch (mode) {
        case GameMode.HUMAN_VS_HUMAN:
          state.player1 = {
            id: 1,
            type: PlayerType.HUMAN,
            name: player1Name || 'Player 1 (Black)',
          };
          state.player2 = {
            id: 2,
            type: PlayerType.HUMAN,
            name: player2Name || 'Player 2 (White)',
          };
          break;

        case GameMode.HUMAN_VS_BOT:
          state.player1 = {
            id: 1,
            type: PlayerType.HUMAN,
            name: player1Name || 'Player (Black)',
          };
          state.player2 = {
            id: 2,
            type: PlayerType.BOT,
            name: `Bot (${botDifficulty || Difficulty.MEDIUM})`,
            difficulty: botDifficulty || Difficulty.MEDIUM,
          };
          break;

        case GameMode.BOT_VS_BOT:
          state.player1 = {
            id: 1,
            type: PlayerType.BOT,
            name: `Bot 1 (${botDifficulty || Difficulty.MEDIUM})`,
            difficulty: botDifficulty || Difficulty.MEDIUM,
          };
          state.player2 = {
            id: 2,
            type: PlayerType.BOT,
            name: `Bot 2 (${botDifficulty || Difficulty.MEDIUM})`,
            difficulty: botDifficulty || Difficulty.MEDIUM,
          };
          break;
      }

      // Calculate initial valid moves
      state.validMoves = getValidMoves(state.board, state.currentPlayer);
      state.score = countPieces(state.board);
    },

    // Make a move at the specified position
    makeMove: (state, action: PayloadAction<Position>) => {
      const { row, col } = action.payload;

      // Verify the move is valid
      const isValid = state.validMoves.some(
        move => move.row === row && move.col === col
      );

      if (!isValid || state.status !== GameStatus.IN_PROGRESS) {
        return;
      }

      // Apply the move
      state.board = applyMove(state.board, row, col, state.currentPlayer);
      state.moveHistory.push({ row, col });

      // Update score
      state.score = countPieces(state.board);

      // Switch to next player
      state.currentPlayer = state.currentPlayer === 1 ? 2 : 1;

      // Calculate valid moves for next player
      state.validMoves = getValidMoves(state.board, state.currentPlayer);

      // If current player has no valid moves, switch back
      if (state.validMoves.length === 0) {
        state.currentPlayer = state.currentPlayer === 1 ? 2 : 1;
        state.validMoves = getValidMoves(state.board, state.currentPlayer);
      }

      // Check if game is over
      if (isGameOver(state.board)) {
        state.status = GameStatus.FINISHED;
        state.winner = determineWinner(state.board);
      }
    },

    // Reset the game to initial state
    resetGame: state => {
      state.board = createInitialBoard();
      state.currentPlayer = 1;
      state.status = GameStatus.IN_PROGRESS;
      state.validMoves = getValidMoves(state.board, 1);
      state.score = countPieces(state.board);
      state.elapsedTime = 0;
      state.moveHistory = [];
      state.winner = null;
    },

    // Pause/Resume game
    togglePause: state => {
      if (state.status === GameStatus.IN_PROGRESS) {
        state.status = GameStatus.PAUSED;
      } else if (state.status === GameStatus.PAUSED) {
        state.status = GameStatus.IN_PROGRESS;
      }
    },

    // Update elapsed time (called by timer)
    updateTime: (state, action: PayloadAction<number>) => {
      state.elapsedTime = action.payload;
    },

    // Start game (transition from NOT_STARTED to IN_PROGRESS)
    startGame: state => {
      if (state.status === GameStatus.NOT_STARTED) {
        state.status = GameStatus.IN_PROGRESS;
        state.validMoves = getValidMoves(state.board, state.currentPlayer);
      }
    },

    // Configure players (useful for changing settings mid-game or before start)
    configurePlayer: (
      state,
      action: PayloadAction<{
        playerId: 1 | 2;
        type: PlayerType;
        name?: string;
        difficulty?: Difficulty;
      }>
    ) => {
      const { playerId, type, name, difficulty } = action.payload;
      const player = playerId === 1 ? state.player1 : state.player2;

      player.type = type;
      if (name) player.name = name;
      if (difficulty) player.difficulty = difficulty;
    },
  },
});

export const {
  initializeGame,
  makeMove,
  resetGame,
  togglePause,
  updateTime,
  startGame,
  configurePlayer,
} = gameSlice.actions;

export default gameSlice.reducer;
