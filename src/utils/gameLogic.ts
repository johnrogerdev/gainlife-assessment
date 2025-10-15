import { Board, CellValue, Position } from '../types';

const BOARD_SIZE = 8;
const DIRECTIONS = [
  [-1, -1], [-1, 0], [-1, 1],
  [0, -1],           [0, 1],
  [1, -1],  [1, 0],  [1, 1],
];

/**
 * Creates an initial Othello board with the standard starting position
 */
export const createInitialBoard = (): Board => {
  const board: Board = Array(BOARD_SIZE)
    .fill(null)
    .map(() => Array(BOARD_SIZE).fill(0));

  // Set initial 4 pieces in the center
  board[3][3] = 2; // White
  board[3][4] = 1; // Black
  board[4][3] = 1; // Black
  board[4][4] = 2; // White

  return board;
};

/**
 * Checks if a position is within the board boundaries
 */
export const isValidPosition = (row: number, col: number): boolean => {
  return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
};

/**
 * Gets the opponent's player ID
 */
export const getOpponent = (player: CellValue): CellValue => {
  return player === 1 ? 2 : 1;
};

/**
 * Checks if a move would flip any pieces in a given direction
 * Returns the positions that would be flipped
 */
const checkDirection = (
  board: Board,
  row: number,
  col: number,
  dirRow: number,
  dirCol: number,
  player: CellValue
): Position[] => {
  const opponent = getOpponent(player);
  const flipped: Position[] = [];
  let currentRow = row + dirRow;
  let currentCol = col + dirCol;

  // Keep moving in the direction while we see opponent pieces
  while (
    isValidPosition(currentRow, currentCol) &&
    board[currentRow][currentCol] === opponent
  ) {
    flipped.push({ row: currentRow, col: currentCol });
    currentRow += dirRow;
    currentCol += dirCol;
  }

  // Valid flip only if we end on our own piece and flipped at least one piece
  if (
    flipped.length > 0 &&
    isValidPosition(currentRow, currentCol) &&
    board[currentRow][currentCol] === player
  ) {
    return flipped;
  }

  return [];
};

/**
 * Gets all positions that would be flipped if a player places a piece at the given position
 */
export const getFlippedPositions = (
  board: Board,
  row: number,
  col: number,
  player: CellValue
): Position[] => {
  if (board[row][col] !== 0) {
    return []; // Position is not empty
  }

  const allFlipped: Position[] = [];

  for (const [dirRow, dirCol] of DIRECTIONS) {
    const flipped = checkDirection(board, row, col, dirRow, dirCol, player);
    allFlipped.push(...flipped);
  }

  return allFlipped;
};

/**
 * Checks if a move is valid (would flip at least one piece)
 */
export const isValidMove = (
  board: Board,
  row: number,
  col: number,
  player: CellValue
): boolean => {
  return getFlippedPositions(board, row, col, player).length > 0;
};

/**
 * Gets all valid moves for a player
 */
export const getValidMoves = (board: Board, player: CellValue): Position[] => {
  const validMoves: Position[] = [];

  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      if (isValidMove(board, row, col, player)) {
        validMoves.push({ row, col });
      }
    }
  }

  return validMoves;
};

/**
 * Applies a move to the board (places piece and flips opponent pieces)
 * Returns a new board with the move applied
 */
export const applyMove = (
  board: Board,
  row: number,
  col: number,
  player: CellValue
): Board => {
  const newBoard = board.map(row => [...row]);
  const flipped = getFlippedPositions(board, row, col, player);

  // Place the new piece
  newBoard[row][col] = player;

  // Flip all affected pieces
  for (const pos of flipped) {
    newBoard[pos.row][pos.col] = player;
  }

  return newBoard;
};

/**
 * Counts the pieces for each player on the board
 */
export const countPieces = (board: Board): { black: number; white: number } => {
  let black = 0;
  let white = 0;

  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      if (board[row][col] === 1) black++;
      else if (board[row][col] === 2) white++;
    }
  }

  return { black, white };
};

/**
 * Checks if the game is over (no valid moves for either player)
 */
export const isGameOver = (board: Board): boolean => {
  return (
    getValidMoves(board, 1).length === 0 &&
    getValidMoves(board, 2).length === 0
  );
};

/**
 * Determines the winner based on piece count
 * Returns 1 for black, 2 for white, null for tie
 */
export const determineWinner = (board: Board): 1 | 2 | null => {
  const { black, white } = countPieces(board);
  if (black > white) return 1;
  if (white > black) return 2;
  return null;
};
