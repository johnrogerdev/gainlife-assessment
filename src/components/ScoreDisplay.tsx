import React from 'react';
import { useAppSelector } from '../store/hooks';

const ScoreDisplay: React.FC = () => {
  const { score, currentPlayer, player1, player2 } = useAppSelector(
    state => state.game
  );

  return (
    <div className="flex gap-4 justify-center items-center">
      {/* Black Player */}
      <div
        className={`flex items-center gap-3 p-4 rounded-lg transition-all ${
          currentPlayer === 1
            ? 'bg-gray-800 text-white scale-105 shadow-lg'
            : 'bg-gray-200 text-gray-800'
        }`}
      >
        <div className="w-8 h-8 bg-black rounded-full border-2 border-gray-600" />
        <div>
          <div className="font-semibold">{player1.name}</div>
          <div className="text-2xl font-bold">{score.black}</div>
        </div>
      </div>

      {/* VS Separator */}
      <div className="text-2xl font-bold text-gray-600">VS</div>

      {/* White Player */}
      <div
        className={`flex items-center gap-3 p-4 rounded-lg transition-all ${
          currentPlayer === 2
            ? 'bg-gray-800 text-white scale-105 shadow-lg'
            : 'bg-gray-200 text-gray-800'
        }`}
      >
        <div className="w-8 h-8 bg-white rounded-full border-2 border-gray-400" />
        <div>
          <div className="font-semibold">{player2.name}</div>
          <div className="text-2xl font-bold">{score.white}</div>
        </div>
      </div>
    </div>
  );
};

export default ScoreDisplay;
