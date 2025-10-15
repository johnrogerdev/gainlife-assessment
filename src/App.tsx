import Board from './components/Board';
import ScoreDisplay from './components/ScoreDisplay';
import GameControls from './components/GameControls';
import GameStatus from './components/GameStatus';
import GameTimer from './components/GameTimer';
import { useBotPlayer } from './hooks/useBotPlayer';

function App() {
  // This hook automatically handles bot player moves
  useBotPlayer();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">Othello</h1>
          <p className="text-gray-600">
            Classic strategy board game built with React, TypeScript, and Redux
          </p>
        </div>

        {/* Main Game Container */}
        <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
          {/* Left Side - Controls */}
          <div className="w-full lg:w-80">
            <GameControls />
          </div>

          {/* Center - Board and Status */}
          <div className="flex flex-col gap-6 items-center">
            <GameStatus />
            <Board />
            <ScoreDisplay />
          </div>

          {/* Right Side - Timer and Info */}
          <div className="w-full lg:w-80 flex flex-col gap-6">
            <GameTimer />

            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                How to Play
              </h3>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Players take turns placing pieces on the board</li>
                <li>• Surround opponent's pieces to flip them to your color</li>
                <li>• Valid moves are shown with yellow dots</li>
                <li>• The game ends when no more moves are possible</li>
                <li>• The player with the most pieces wins</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Features</h3>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Human vs Human mode</li>
                <li>• Human vs Bot with 3 difficulty levels</li>
                <li>• Bot vs Bot simulation mode</li>
                <li>• Real-time score tracking</li>
                <li>• Game timer</li>
                <li>• Visual move indicators</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-600 text-sm">
          <p>
            Built for GainLife Developer Interview Challenge
          </p>
          <p className="mt-1">
            React • TypeScript • Redux Toolkit • Tailwind CSS • Vite
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
