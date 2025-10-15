import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { initializeGame, resetGame, togglePause } from '../store/gameSlice';
import { GameMode, Difficulty, GameStatus } from '../types';

const GameControls: React.FC = () => {
  const dispatch = useAppDispatch();
  const { status } = useAppSelector(state => state.game);

  const [selectedMode, setSelectedMode] = useState<GameMode>(
    GameMode.HUMAN_VS_HUMAN
  );
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>(
    Difficulty.MEDIUM
  );

  const handleNewGame = () => {
    dispatch(
      initializeGame({
        mode: selectedMode,
        botDifficulty: selectedDifficulty,
      })
    );
  };

  const handleReset = () => {
    dispatch(resetGame());
  };

  const handlePauseToggle = () => {
    dispatch(togglePause());
  };

  return (
    <div className="flex flex-col gap-4 p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800">Game Controls</h2>

      {/* Game Mode Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Game Mode
        </label>
        <select
          value={selectedMode}
          onChange={e => setSelectedMode(e.target.value as GameMode)}
          className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          disabled={status === GameStatus.IN_PROGRESS}
        >
          <option value={GameMode.HUMAN_VS_HUMAN}>Human vs Human</option>
          <option value={GameMode.HUMAN_VS_BOT}>Human vs Bot</option>
          <option value={GameMode.BOT_VS_BOT}>Bot vs Bot</option>
        </select>
      </div>

      {/* Difficulty Selection (only for bot games) */}
      {(selectedMode === GameMode.HUMAN_VS_BOT ||
        selectedMode === GameMode.BOT_VS_BOT) && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Bot Difficulty
          </label>
          <select
            value={selectedDifficulty}
            onChange={e => setSelectedDifficulty(e.target.value as Difficulty)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={status === GameStatus.IN_PROGRESS}
          >
            <option value={Difficulty.EASY}>Easy</option>
            <option value={Difficulty.MEDIUM}>Medium</option>
            <option value={Difficulty.HARD}>Hard</option>
          </select>
        </div>
      )}

      {/* Control Buttons */}
      <div className="flex flex-col gap-2">
        <button
          onClick={handleNewGame}
          className="w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors duration-200 shadow-md"
        >
          New Game
        </button>

        {status === GameStatus.IN_PROGRESS && (
          <>
            <button
              onClick={handleReset}
              className="w-full py-2 px-4 bg-yellow-600 text-white font-semibold rounded-md hover:bg-yellow-700 transition-colors duration-200 shadow-md"
            >
              Reset Game
            </button>

            <button
              onClick={handlePauseToggle}
              className="w-full py-2 px-4 bg-gray-600 text-white font-semibold rounded-md hover:bg-gray-700 transition-colors duration-200 shadow-md"
            >
              Pause
            </button>
          </>
        )}

        {status === GameStatus.PAUSED && (
          <button
            onClick={handlePauseToggle}
            className="w-full py-2 px-4 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 transition-colors duration-200 shadow-md"
          >
            Resume
          </button>
        )}
      </div>
    </div>
  );
};

export default GameControls;
