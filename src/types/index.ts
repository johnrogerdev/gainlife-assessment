// Core game types
export type CellValue = 0 | 1 | 2; // 0 = empty, 1 = black, 2 = white
export type Board = CellValue[][];
export type Position = { row: number; col: number };

// Player types
export enum PlayerType {
  HUMAN = 'HUMAN',
  BOT = 'BOT',
}

export enum Difficulty {
  EASY = 'EASY',
  MEDIUM = 'MEDIUM',
  HARD = 'HARD',
}

// Game mode
export enum GameMode {
  HUMAN_VS_HUMAN = 'HUMAN_VS_HUMAN',
  HUMAN_VS_BOT = 'HUMAN_VS_BOT',
  BOT_VS_BOT = 'BOT_VS_BOT',
}

// Game state
export enum GameStatus {
  NOT_STARTED = 'NOT_STARTED',
  IN_PROGRESS = 'IN_PROGRESS',
  FINISHED = 'FINISHED',
  PAUSED = 'PAUSED',
}

// Player configuration
export interface PlayerConfig {
  id: 1 | 2;
  type: PlayerType;
  name: string;
  difficulty?: Difficulty;
}

// Game state interface
export interface GameState {
  board: Board;
  currentPlayer: 1 | 2;
  status: GameStatus;
  validMoves: Position[];
  player1: PlayerConfig;
  player2: PlayerConfig;
  score: {
    black: number;
    white: number;
  };
  gameMode: GameMode;
  elapsedTime: number;
  moveHistory: Position[];
  winner: 1 | 2 | null;
}
