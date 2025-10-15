import { useAppSelector, useAppDispatch } from '../store/hooks';
import { makeMove } from '../store/gameSlice';
import { GameStatus } from '../types';
import Cell from './Cell';

const Board: React.FC = () => {
  const dispatch = useAppDispatch();
  const { board, validMoves, status } = useAppSelector(
    state => state.game
  );

  const handleCellClick = (row: number, col: number) => {
    // Only allow moves if game is in progress
    if (status !== GameStatus.IN_PROGRESS) return;

    // Check if this is a valid move
    const isValidMove = validMoves.some(
      move => move.row === row && move.col === col
    );

    if (isValidMove) {
      dispatch(makeMove({ row, col }));
    }
  };

  const isValidMovePosition = (row: number, col: number): boolean => {
    return validMoves.some(move => move.row === row && move.col === col);
  };

  return (
    <div className="inline-block bg-green-800 p-2 rounded-lg shadow-2xl">
      <div className="grid grid-cols-8 gap-1">
        {board.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <Cell
              key={`${rowIndex}-${colIndex}`}
              value={cell}
              isValidMove={isValidMovePosition(rowIndex, colIndex)}
              onClick={() => handleCellClick(rowIndex, colIndex)}
              isCurrentPlayerTurn={status === GameStatus.IN_PROGRESS}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Board;
