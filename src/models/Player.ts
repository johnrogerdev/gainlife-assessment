import { Board, Position, CellValue, Difficulty } from '../types';
import { getValidMoves } from '../utils/gameLogic';

/**
 * Abstract Player class that defines the interface for all player types
 * This allows for easy extension with different player strategies
 */
export abstract class Player {
  protected playerId: CellValue;
  protected name: string;

  constructor(playerId: CellValue, name: string) {
    this.playerId = playerId;
    this.name = name;
  }

  /**
   * Abstract method that must be implemented by all player types
   * Returns the next move position for this player
   */
  abstract getNextMove(board: Board, validMoves: Position[]): Position | null;

  getPlayerId(): CellValue {
    return this.playerId;
  }

  getName(): string {
    return this.name;
  }
}

/**
 * HumanPlayer - requires external input for moves
 * The actual move is handled by user interaction with the UI
 */
export class HumanPlayer extends Player {
  constructor(playerId: CellValue, name: string = 'Human') {
    super(playerId, name);
  }

  /**
   * Human players don't auto-select moves
   * Returns null to indicate waiting for user input
   */
  getNextMove(): Position | null {
    return null; // Human player waits for UI input
  }
}

/**
 * BotPlayer - automatically selects moves based on difficulty level
 */
export class BotPlayer extends Player {
  private difficulty: Difficulty;

  constructor(
    playerId: CellValue,
    difficulty: Difficulty = Difficulty.MEDIUM,
    name: string = 'Bot'
  ) {
    super(playerId, name);
    this.difficulty = difficulty;
  }

  /**
   * Selects the next move based on the bot's difficulty level
   */
  getNextMove(board: Board, validMoves: Position[]): Position | null {
    if (validMoves.length === 0) return null;

    switch (this.difficulty) {
      case Difficulty.EASY:
        return this.getRandomMove(validMoves);
      case Difficulty.MEDIUM:
        return this.getGreedyMove(board, validMoves);
      case Difficulty.HARD:
        return this.getStrategicMove(board, validMoves);
      default:
        return this.getRandomMove(validMoves);
    }
  }

  /**
   * Easy: Random move selection
   */
  private getRandomMove(validMoves: Position[]): Position {
    const randomIndex = Math.floor(Math.random() * validMoves.length);
    return validMoves[randomIndex];
  }

  /**
   * Medium: Greedy algorithm - chooses move that flips the most pieces
   */
  private getGreedyMove(board: Board, validMoves: Position[]): Position {
    let bestMove = validMoves[0];
    let maxFlips = 0;

    for (const move of validMoves) {
      const flips = this.countFlips(board, move);
      if (flips > maxFlips) {
        maxFlips = flips;
        bestMove = move;
      }
    }

    return bestMove;
  }

  /**
   * Hard: Strategic algorithm considering corners, edges, and mobility
   */
  private getStrategicMove(board: Board, validMoves: Position[]): Position {
    let bestMove = validMoves[0];
    let bestScore = -Infinity;

    for (const move of validMoves) {
      const score = this.evaluateMove(board, move);
      if (score > bestScore) {
        bestScore = score;
        bestMove = move;
      }
    }

    return bestMove;
  }

  /**
   * Evaluates a move based on multiple strategic factors
   */
  private evaluateMove(board: Board, move: Position): number {
    const { row, col } = move;
    let score = 0;

    // Corner positions are highly valuable (can't be flipped)
    if (this.isCorner(row, col)) {
      score += 100;
    }
    // Positions adjacent to corners are dangerous early game
    else if (this.isAdjacentToCorner(row, col)) {
      score -= 40;
    }
    // Edge positions are valuable
    else if (this.isEdge(row, col)) {
      score += 20;
    }

    // Add the number of pieces that would be flipped
    score += this.countFlips(board, move) * 2;

    // Consider opponent's mobility (reduce their options)
    const opponentMobility = this.getOpponentMobility(board, move);
    score -= opponentMobility * 3;

    return score;
  }

  /**
   * Counts how many pieces would be flipped by this move
   */
  private countFlips(board: Board, move: Position): number {
    // This is a simplified version - in a full implementation,
    // we would use getFlippedPositions from gameLogic
    const directions = [
      [-1, -1], [-1, 0], [-1, 1],
      [0, -1],           [0, 1],
      [1, -1],  [1, 0],  [1, 1],
    ];

    let totalFlips = 0;
    const opponent = this.playerId === 1 ? 2 : 1;

    for (const [dr, dc] of directions) {
      let r = move.row + dr;
      let c = move.col + dc;
      let flips = 0;

      while (r >= 0 && r < 8 && c >= 0 && c < 8 && board[r][c] === opponent) {
        flips++;
        r += dr;
        c += dc;
      }

      if (r >= 0 && r < 8 && c >= 0 && c < 8 && board[r][c] === this.playerId && flips > 0) {
        totalFlips += flips;
      }
    }

    return totalFlips;
  }

  /**
   * Estimates opponent's mobility after this move
   */
  private getOpponentMobility(board: Board, move: Position): number {
    // Simulate the move and count opponent's valid moves
    const newBoard = board.map(row => [...row]);
    newBoard[move.row][move.col] = this.playerId;

    const opponent = this.playerId === 1 ? 2 : 1;
    const opponentMoves = getValidMoves(newBoard, opponent);

    return opponentMoves.length;
  }

  /**
   * Helper methods for strategic evaluation
   */
  private isCorner(row: number, col: number): boolean {
    return (
      (row === 0 && col === 0) ||
      (row === 0 && col === 7) ||
      (row === 7 && col === 0) ||
      (row === 7 && col === 7)
    );
  }

  private isAdjacentToCorner(row: number, col: number): boolean {
    const cornerAdjacent = [
      [0, 1], [1, 0], [1, 1], // Top-left corner adjacents
      [0, 6], [1, 6], [1, 7], // Top-right corner adjacents
      [6, 0], [6, 1], [7, 1], // Bottom-left corner adjacents
      [6, 6], [6, 7], [7, 6], // Bottom-right corner adjacents
    ];

    return cornerAdjacent.some(([r, c]) => r === row && c === col);
  }

  private isEdge(row: number, col: number): boolean {
    return row === 0 || row === 7 || col === 0 || col === 7;
  }

  getDifficulty(): Difficulty {
    return this.difficulty;
  }

  setDifficulty(difficulty: Difficulty): void {
    this.difficulty = difficulty;
  }
}

/**
 * Factory function to create players based on configuration
 */
export const createPlayer = (
  playerId: CellValue,
  type: 'HUMAN' | 'BOT',
  difficulty?: Difficulty,
  name?: string
): Player => {
  if (type === 'BOT') {
    return new BotPlayer(
      playerId,
      difficulty || Difficulty.MEDIUM,
      name || `Bot (${difficulty || 'Medium'})`
    );
  } else {
    return new HumanPlayer(playerId, name || `Player ${playerId}`);
  }
};
