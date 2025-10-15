import { useAppSelector } from '../store/hooks';
import { GameStatus as GameStatusEnum } from '../types';

const GameStatus: React.FC = () => {
  const { status, currentPlayer, player1, player2, winner, score } =
    useAppSelector(state => state.game);

  const getStatusMessage = () => {
    switch (status) {
      case GameStatusEnum.NOT_STARTED:
        return 'Select game mode and click "New Game" to start';

      case GameStatusEnum.IN_PROGRESS: {
        const currentPlayerName =
          currentPlayer === 1 ? player1.name : player2.name;
        const playerColor = currentPlayer === 1 ? 'Black' : 'White';
        return `${currentPlayerName}'s turn (${playerColor})`;
      }

      case GameStatusEnum.PAUSED:
        return 'Game Paused';

      case GameStatusEnum.FINISHED: {
        if (winner === null) {
          return `Game Over - It's a Tie! (${score.black} - ${score.white})`;
        }
        const winnerName = winner === 1 ? player1.name : player2.name;
        const winnerColor = winner === 1 ? 'Black' : 'White';
        return `Game Over - ${winnerName} (${winnerColor}) Wins! (${score.black} - ${score.white})`;
      }

      default:
        return '';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case GameStatusEnum.NOT_STARTED:
        return 'bg-gray-100 text-gray-700';
      case GameStatusEnum.IN_PROGRESS:
        return currentPlayer === 1
          ? 'bg-gray-900 text-white'
          : 'bg-gray-100 text-gray-900';
      case GameStatusEnum.PAUSED:
        return 'bg-yellow-100 text-yellow-800';
      case GameStatusEnum.FINISHED:
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div
      className={`p-4 rounded-lg text-center font-semibold text-lg transition-all duration-300 ${getStatusColor()}`}
    >
      {getStatusMessage()}
    </div>
  );
};

export default GameStatus;
