import { useEffect, useRef } from 'react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { makeMove } from '../store/gameSlice';
import { GameStatus, PlayerType } from '../types';
import { createPlayer } from '../models/Player';

/**
 * Custom hook that handles bot player moves automatically
 * This hook monitors the game state and triggers bot moves when appropriate
 */
export const useBotPlayer = () => {
  const dispatch = useAppDispatch();
  const { currentPlayer, player1, player2, status, board, validMoves } =
    useAppSelector(state => state.game);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    // Only proceed if game is in progress
    if (status !== GameStatus.IN_PROGRESS) {
      return;
    }

    // Check if current player is a bot
    const currentPlayerConfig = currentPlayer === 1 ? player1 : player2;
    if (currentPlayerConfig.type !== PlayerType.BOT) {
      return;
    }

    // If no valid moves, the game will handle switching players
    if (validMoves.length === 0) {
      return;
    }

    // Create a bot player instance and get its move
    const bot = createPlayer(
      currentPlayer,
      'BOT',
      currentPlayerConfig.difficulty,
      currentPlayerConfig.name
    );

    // Add a small delay to make bot moves visible (better UX)
    timeoutRef.current = setTimeout(() => {
      const move = bot.getNextMove(board, validMoves);
      if (move) {
        dispatch(makeMove(move));
      }
    }, 800); // 800ms delay for bot moves

    // Cleanup function
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [currentPlayer, player1, player2, status, board, validMoves, dispatch]);
};
