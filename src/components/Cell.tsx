import React from 'react';
import { CellValue } from '../types';

interface CellProps {
  value: CellValue;
  isValidMove: boolean;
  onClick: () => void;
  isCurrentPlayerTurn: boolean;
}

const Cell: React.FC<CellProps> = ({
  value,
  isValidMove,
  onClick,
  isCurrentPlayerTurn,
}) => {
  const getCellContent = () => {
    if (value === 1) {
      // Black piece
      return (
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-10 h-10 bg-black rounded-full shadow-lg border-2 border-gray-700" />
        </div>
      );
    } else if (value === 2) {
      // White piece
      return (
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-10 h-10 bg-white rounded-full shadow-lg border-2 border-gray-200" />
        </div>
      );
    } else if (isValidMove && isCurrentPlayerTurn) {
      // Valid move indicator
      return (
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-4 h-4 bg-yellow-400 rounded-full opacity-70 animate-pulse" />
        </div>
      );
    }
    return null;
  };

  const getCellClasses = () => {
    const baseClasses = 'w-14 h-14 bg-green-600 border border-green-700 flex items-center justify-center transition-all duration-200';

    if (isValidMove && isCurrentPlayerTurn) {
      return `${baseClasses} cursor-pointer hover:bg-green-500 hover:scale-105`;
    }

    return baseClasses;
  };

  return (
    <div
      className={getCellClasses()}
      onClick={isValidMove && isCurrentPlayerTurn ? onClick : undefined}
    >
      {getCellContent()}
    </div>
  );
};

export default Cell;
