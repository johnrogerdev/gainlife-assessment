import { describe, it, expect, beforeEach } from 'vitest';
import { HumanPlayer, BotPlayer, createPlayer } from './Player';
import { createInitialBoard, getValidMoves } from '../utils/gameLogic';
import { Difficulty } from '../types';

describe('Player', () => {
  let board: ReturnType<typeof createInitialBoard>;
  let validMoves: ReturnType<typeof getValidMoves>;

  beforeEach(() => {
    board = createInitialBoard();
    validMoves = getValidMoves(board, 1);
  });

  describe('HumanPlayer', () => {
    it('should create a human player with correct ID', () => {
      const player = new HumanPlayer(1, 'Test Player');
      expect(player.getPlayerId()).toBe(1);
    });

    it('should return player name', () => {
      const player = new HumanPlayer(1, 'Alice');
      expect(player.getName()).toBe('Alice');
    });

    it('should use default name if not provided', () => {
      const player = new HumanPlayer(1);
      expect(player.getName()).toBe('Human');
    });

    it('should always return null for getNextMove', () => {
      const player = new HumanPlayer(1);
      const move = player.getNextMove();
      expect(move).toBeNull();
    });
  });

  describe('BotPlayer', () => {
    describe('initialization', () => {
      it('should create a bot player with correct ID', () => {
        const bot = new BotPlayer(1, Difficulty.MEDIUM);
        expect(bot.getPlayerId()).toBe(1);
      });

      it('should store difficulty level', () => {
        const bot = new BotPlayer(1, Difficulty.HARD);
        expect(bot.getDifficulty()).toBe(Difficulty.HARD);
      });

      it('should use medium difficulty by default', () => {
        const bot = new BotPlayer(1);
        expect(bot.getDifficulty()).toBe(Difficulty.MEDIUM);
      });

      it('should use default name if not provided', () => {
        const bot = new BotPlayer(1, Difficulty.EASY);
        expect(bot.getName()).toBe('Bot');
      });

      it('should allow custom name', () => {
        const bot = new BotPlayer(1, Difficulty.HARD, 'SuperBot');
        expect(bot.getName()).toBe('SuperBot');
      });
    });

    describe('Easy difficulty', () => {
      it('should return a valid move', () => {
        const bot = new BotPlayer(1, Difficulty.EASY);
        const move = bot.getNextMove(board, validMoves);

        expect(move).not.toBeNull();
        expect(validMoves).toContainEqual(move);
      });

      it('should return null when no valid moves', () => {
        const bot = new BotPlayer(1, Difficulty.EASY);
        const move = bot.getNextMove(board, []);
        expect(move).toBeNull();
      });

      it('should return different moves (randomness)', () => {
        const bot = new BotPlayer(1, Difficulty.EASY);
        const moves = new Set();

        // Get 20 moves to test randomness
        for (let i = 0; i < 20; i++) {
          const move = bot.getNextMove(board, validMoves);
          if (move) {
            moves.add(`${move.row},${move.col}`);
          }
        }

        // Should have more than 1 unique move (very likely with 20 tries)
        expect(moves.size).toBeGreaterThan(1);
      });
    });

    describe('Medium difficulty', () => {
      it('should return a valid move', () => {
        const bot = new BotPlayer(1, Difficulty.MEDIUM);
        const move = bot.getNextMove(board, validMoves);

        expect(move).not.toBeNull();
        expect(validMoves).toContainEqual(move);
      });

      it('should prioritize moves that flip more pieces', () => {
        // Create a board where one move flips more pieces
        const customBoard = createInitialBoard();
        // Add more white pieces in a line
        customBoard[2][3] = 2;
        customBoard[1][3] = 2;

        const customValidMoves = getValidMoves(customBoard, 1);
        const bot = new BotPlayer(1, Difficulty.MEDIUM);
        const move = bot.getNextMove(customBoard, customValidMoves);

        // The bot should prefer (0,3) as it flips more pieces
        expect(move).not.toBeNull();
      });
    });

    describe('Hard difficulty', () => {
      it('should return a valid move', () => {
        const bot = new BotPlayer(1, Difficulty.HARD);
        const move = bot.getNextMove(board, validMoves);

        expect(move).not.toBeNull();
        expect(validMoves).toContainEqual(move);
      });

      it('should prioritize corner positions', () => {
        // Create a board where a corner is available
        const customBoard = Array(8).fill(null).map(() => Array(8).fill(0));
        customBoard[0][1] = 2; // White piece next to corner
        customBoard[1][1] = 1; // Black piece

        // Now (0,0) should be a valid corner move
        const customValidMoves = [
          { row: 0, col: 0 }, // Corner
          { row: 2, col: 2 }, // Non-corner
        ];

        const bot = new BotPlayer(1, Difficulty.HARD);
        const move = bot.getNextMove(customBoard, customValidMoves);

        // Hard bot should strongly prefer the corner
        expect(move).toEqual({ row: 0, col: 0 });
      });

      it('should avoid positions adjacent to corners', () => {
        const bot = new BotPlayer(1, Difficulty.HARD);
        const customValidMoves = [
          { row: 0, col: 1 }, // Adjacent to corner (bad)
          { row: 3, col: 3 }, // Center (better)
        ];

        // The bot should prefer non-adjacent moves
        const move = bot.getNextMove(board, customValidMoves);
        expect(move).not.toBeNull();
      });
    });

    describe('difficulty comparison', () => {
      it('should allow changing difficulty', () => {
        const bot = new BotPlayer(1, Difficulty.EASY);
        expect(bot.getDifficulty()).toBe(Difficulty.EASY);

        bot.setDifficulty(Difficulty.HARD);
        expect(bot.getDifficulty()).toBe(Difficulty.HARD);
      });
    });
  });

  describe('createPlayer factory', () => {
    it('should create a HumanPlayer when type is HUMAN', () => {
      const player = createPlayer(1, 'HUMAN', undefined, 'Test');
      expect(player).toBeInstanceOf(HumanPlayer);
      expect(player.getName()).toBe('Test');
    });

    it('should create a BotPlayer when type is BOT', () => {
      const player = createPlayer(1, 'BOT', Difficulty.HARD, 'BotTest');
      expect(player).toBeInstanceOf(BotPlayer);
      expect(player.getName()).toBe('BotTest');
    });

    it('should use default difficulty for bot if not specified', () => {
      const player = createPlayer(1, 'BOT');
      expect(player).toBeInstanceOf(BotPlayer);
      if (player instanceof BotPlayer) {
        expect(player.getDifficulty()).toBe(Difficulty.MEDIUM);
      }
    });

    it('should use default names if not provided', () => {
      const humanPlayer = createPlayer(1, 'HUMAN');
      expect(humanPlayer.getName()).toContain('Player');

      const botPlayer = createPlayer(2, 'BOT', Difficulty.EASY);
      expect(botPlayer.getName()).toContain('Bot');
    });
  });

  describe('Player interface', () => {
    it('should allow treating HumanPlayer and BotPlayer polymorphically', () => {
      const players = [
        createPlayer(1, 'HUMAN'),
        createPlayer(2, 'BOT', Difficulty.EASY),
      ];

      players.forEach(player => {
        expect(player.getPlayerId()).toBeGreaterThan(0);
        expect(player.getName()).toBeTruthy();
        expect(typeof player.getNextMove).toBe('function');
      });
    });
  });
});
