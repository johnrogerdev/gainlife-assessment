import { describe, it, expect } from 'vitest';
import {
  createInitialBoard,
  isValidPosition,
  getOpponent,
  getFlippedPositions,
  isValidMove,
  getValidMoves,
  applyMove,
  countPieces,
  isGameOver,
  determineWinner,
} from './gameLogic';
import { Board } from '../types';

describe('gameLogic', () => {
  describe('createInitialBoard', () => {
    it('should create an 8x8 board', () => {
      const board = createInitialBoard();
      expect(board).toHaveLength(8);
      expect(board[0]).toHaveLength(8);
    });

    it('should have 4 pieces in the center', () => {
      const board = createInitialBoard();
      expect(board[3][3]).toBe(2); // White
      expect(board[3][4]).toBe(1); // Black
      expect(board[4][3]).toBe(1); // Black
      expect(board[4][4]).toBe(2); // White
    });

    it('should have 2 black and 2 white pieces', () => {
      const board = createInitialBoard();
      const { black, white } = countPieces(board);
      expect(black).toBe(2);
      expect(white).toBe(2);
    });
  });

  describe('isValidPosition', () => {
    it('should return true for valid positions', () => {
      expect(isValidPosition(0, 0)).toBe(true);
      expect(isValidPosition(7, 7)).toBe(true);
      expect(isValidPosition(3, 4)).toBe(true);
    });

    it('should return false for invalid positions', () => {
      expect(isValidPosition(-1, 0)).toBe(false);
      expect(isValidPosition(0, -1)).toBe(false);
      expect(isValidPosition(8, 0)).toBe(false);
      expect(isValidPosition(0, 8)).toBe(false);
    });
  });

  describe('getOpponent', () => {
    it('should return opponent player', () => {
      expect(getOpponent(1)).toBe(2);
      expect(getOpponent(2)).toBe(1);
    });
  });

  describe('getFlippedPositions', () => {
    it('should return empty array for occupied cell', () => {
      const board = createInitialBoard();
      const flipped = getFlippedPositions(board, 3, 3, 1);
      expect(flipped).toHaveLength(0);
    });

    it('should return flipped positions for valid move', () => {
      const board = createInitialBoard();
      const flipped = getFlippedPositions(board, 2, 3, 1);
      expect(flipped.length).toBeGreaterThan(0);
      expect(flipped).toEqual(expect.arrayContaining([{ row: 3, col: 3 }]));
    });

    it('should return empty array for invalid move', () => {
      const board = createInitialBoard();
      const flipped = getFlippedPositions(board, 0, 0, 1);
      expect(flipped).toHaveLength(0);
    });
  });

  describe('isValidMove', () => {
    it('should return true for valid starting moves', () => {
      const board = createInitialBoard();
      expect(isValidMove(board, 2, 3, 1)).toBe(true);
      expect(isValidMove(board, 3, 2, 1)).toBe(true);
      expect(isValidMove(board, 4, 5, 1)).toBe(true);
      expect(isValidMove(board, 5, 4, 1)).toBe(true);
    });

    it('should return false for invalid moves', () => {
      const board = createInitialBoard();
      expect(isValidMove(board, 0, 0, 1)).toBe(false);
      expect(isValidMove(board, 3, 3, 1)).toBe(false); // Occupied
    });
  });

  describe('getValidMoves', () => {
    it('should return 4 valid moves for black at start', () => {
      const board = createInitialBoard();
      const moves = getValidMoves(board, 1);
      expect(moves).toHaveLength(4);
    });

    it('should return 4 valid moves for white at start', () => {
      const board = createInitialBoard();
      const moves = getValidMoves(board, 2);
      expect(moves).toHaveLength(4);
    });

    it('should return all valid move positions', () => {
      const board = createInitialBoard();
      const moves = getValidMoves(board, 1);
      const positions = moves.map(m => `${m.row},${m.col}`);
      expect(positions).toContain('2,3');
      expect(positions).toContain('3,2');
      expect(positions).toContain('4,5');
      expect(positions).toContain('5,4');
    });
  });

  describe('applyMove', () => {
    it('should place piece and flip opponent pieces', () => {
      const board = createInitialBoard();
      const newBoard = applyMove(board, 2, 3, 1);

      expect(newBoard[2][3]).toBe(1); // New piece placed
      expect(newBoard[3][3]).toBe(1); // Flipped from white to black
    });

    it('should not modify original board', () => {
      const board = createInitialBoard();
      const originalWhite = board[3][3];
      applyMove(board, 2, 3, 1);
      expect(board[3][3]).toBe(originalWhite); // Original unchanged
    });

    it('should increase piece count for player', () => {
      const board = createInitialBoard();
      const newBoard = applyMove(board, 2, 3, 1);
      const { black } = countPieces(newBoard);
      expect(black).toBeGreaterThan(2);
    });
  });

  describe('countPieces', () => {
    it('should count pieces correctly on initial board', () => {
      const board = createInitialBoard();
      const { black, white } = countPieces(board);
      expect(black).toBe(2);
      expect(white).toBe(2);
    });

    it('should count pieces correctly after a move', () => {
      const board = createInitialBoard();
      const newBoard = applyMove(board, 2, 3, 1);
      const { black, white } = countPieces(newBoard);
      expect(black).toBe(4);
      expect(white).toBe(1);
    });

    it('should count empty board as 0-0', () => {
      const emptyBoard: Board = Array(8).fill(null).map(() => Array(8).fill(0));
      const { black, white } = countPieces(emptyBoard);
      expect(black).toBe(0);
      expect(white).toBe(0);
    });
  });

  describe('isGameOver', () => {
    it('should return false for initial board', () => {
      const board = createInitialBoard();
      expect(isGameOver(board)).toBe(false);
    });

    it('should return true when board is full', () => {
      const fullBoard: Board = Array(8).fill(null).map(() => Array(8).fill(1));
      expect(isGameOver(fullBoard)).toBe(true);
    });

    it('should return true when no valid moves for either player', () => {
      // Create a board with no valid moves
      const board: Board = Array(8).fill(null).map(() => Array(8).fill(0));
      board[0][0] = 1;
      board[7][7] = 2;
      expect(isGameOver(board)).toBe(true);
    });
  });

  describe('determineWinner', () => {
    it('should return 1 when black has more pieces', () => {
      const board: Board = Array(8).fill(null).map(() => Array(8).fill(0));
      board[0][0] = 1;
      board[0][1] = 1;
      board[1][0] = 2;
      expect(determineWinner(board)).toBe(1);
    });

    it('should return 2 when white has more pieces', () => {
      const board: Board = Array(8).fill(null).map(() => Array(8).fill(0));
      board[0][0] = 1;
      board[0][1] = 2;
      board[1][0] = 2;
      expect(determineWinner(board)).toBe(2);
    });

    it('should return null for a tie', () => {
      const board: Board = Array(8).fill(null).map(() => Array(8).fill(0));
      board[0][0] = 1;
      board[0][1] = 2;
      expect(determineWinner(board)).toBeNull();
    });
  });

  describe('integration: full game flow', () => {
    it('should handle a sequence of moves correctly', () => {
      let board = createInitialBoard();

      // Black's turn
      expect(getValidMoves(board, 1)).toHaveLength(4);
      board = applyMove(board, 2, 3, 1);
      expect(countPieces(board)).toEqual({ black: 4, white: 1 });

      // White's turn
      expect(getValidMoves(board, 2)).toHaveLength(3);
      board = applyMove(board, 2, 2, 2);
      expect(countPieces(board)).toEqual({ black: 3, white: 3 });

      // Game should not be over
      expect(isGameOver(board)).toBe(false);
    });
  });
});
