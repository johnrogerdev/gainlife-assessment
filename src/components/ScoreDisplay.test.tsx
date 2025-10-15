import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import ScoreDisplay from './ScoreDisplay';
import gameReducer from '../store/gameSlice';

const createTestStore = (overrides = {}) => {
  return configureStore({
    reducer: {
      game: gameReducer,
    },
    preloadedState: {
      game: {
        ...gameReducer(undefined, { type: 'unknown' }),
        ...overrides,
      },
    },
  });
};

describe('ScoreDisplay', () => {
  it('should render player names', () => {
    const store = createTestStore({
      player1: { id: 1, type: 'HUMAN', name: 'Alice' },
      player2: { id: 2, type: 'HUMAN', name: 'Bob' },
    });

    render(
      <Provider store={store}>
        <ScoreDisplay />
      </Provider>
    );

    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
  });

  it('should display correct scores', () => {
    const store = createTestStore({
      score: { black: 15, white: 10 },
    });

    render(
      <Provider store={store}>
        <ScoreDisplay />
      </Provider>
    );

    expect(screen.getByText('15')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
  });

  it('should highlight current player', () => {
    const store = createTestStore({
      currentPlayer: 1,
      player1: { id: 1, type: 'HUMAN', name: 'Player 1' },
    });

    render(
      <Provider store={store}>
        <ScoreDisplay />
      </Provider>
    );

    // The current player should have a different background
    const player1Container = screen.getByText('Player 1').parentElement?.parentElement;
    expect(player1Container?.className).toContain('bg-gray-800');
  });

  it('should show VS separator', () => {
    const store = createTestStore();

    render(
      <Provider store={store}>
        <ScoreDisplay />
      </Provider>
    );

    expect(screen.getByText('VS')).toBeInTheDocument();
  });

  it('should display visual piece indicators', () => {
    const store = createTestStore();

    const { container } = render(
      <Provider store={store}>
        <ScoreDisplay />
      </Provider>
    );

    const blackPiece = container.querySelector('.bg-black.rounded-full');
    const whitePiece = container.querySelector('.bg-white.rounded-full');

    expect(blackPiece).toBeInTheDocument();
    expect(whitePiece).toBeInTheDocument();
  });
});
