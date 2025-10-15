import { describe, it, expect, vi } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import Cell from './Cell';

describe('Cell', () => {
  describe('rendering', () => {
    it('should render empty cell', () => {
      const { container } = render(
        <Cell
          value={0}
          isValidMove={false}
          onClick={() => {}}
          isCurrentPlayerTurn={true}
        />
      );

      expect(container.querySelector('.bg-green-600')).toBeInTheDocument();
    });

    it('should render black piece', () => {
      const { container } = render(
        <Cell
          value={1}
          isValidMove={false}
          onClick={() => {}}
          isCurrentPlayerTurn={true}
        />
      );

      const blackPiece = container.querySelector('.bg-black');
      expect(blackPiece).toBeInTheDocument();
    });

    it('should render white piece', () => {
      const { container } = render(
        <Cell
          value={2}
          isValidMove={false}
          onClick={() => {}}
          isCurrentPlayerTurn={true}
        />
      );

      const whitePiece = container.querySelector('.bg-white');
      expect(whitePiece).toBeInTheDocument();
    });

    it('should show valid move indicator when applicable', () => {
      const { container } = render(
        <Cell
          value={0}
          isValidMove={true}
          onClick={() => {}}
          isCurrentPlayerTurn={true}
        />
      );

      const indicator = container.querySelector('.bg-yellow-400');
      expect(indicator).toBeInTheDocument();
    });

    it('should not show valid move indicator when not current player turn', () => {
      const { container } = render(
        <Cell
          value={0}
          isValidMove={true}
          onClick={() => {}}
          isCurrentPlayerTurn={false}
        />
      );

      const indicator = container.querySelector('.bg-yellow-400');
      expect(indicator).not.toBeInTheDocument();
    });
  });

  describe('interactions', () => {
    it('should call onClick when valid move is clicked', () => {
      const handleClick = vi.fn();
      const { container } = render(
        <Cell
          value={0}
          isValidMove={true}
          onClick={handleClick}
          isCurrentPlayerTurn={true}
        />
      );

      const cell = container.firstChild as HTMLElement;
      fireEvent.click(cell);

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('should not call onClick when not a valid move', () => {
      const handleClick = vi.fn();
      const { container } = render(
        <Cell
          value={0}
          isValidMove={false}
          onClick={handleClick}
          isCurrentPlayerTurn={true}
        />
      );

      const cell = container.firstChild as HTMLElement;
      fireEvent.click(cell);

      expect(handleClick).not.toHaveBeenCalled();
    });

    it('should not call onClick when not current player turn', () => {
      const handleClick = vi.fn();
      const { container } = render(
        <Cell
          value={0}
          isValidMove={true}
          onClick={handleClick}
          isCurrentPlayerTurn={false}
        />
      );

      const cell = container.firstChild as HTMLElement;
      fireEvent.click(cell);

      expect(handleClick).not.toHaveBeenCalled();
    });

    it('should have cursor pointer for valid moves', () => {
      const { container } = render(
        <Cell
          value={0}
          isValidMove={true}
          onClick={() => {}}
          isCurrentPlayerTurn={true}
        />
      );

      const cell = container.firstChild as HTMLElement;
      expect(cell.className).toContain('cursor-pointer');
    });

    it('should not have cursor pointer for invalid moves', () => {
      const { container } = render(
        <Cell
          value={0}
          isValidMove={false}
          onClick={() => {}}
          isCurrentPlayerTurn={true}
        />
      );

      const cell = container.firstChild as HTMLElement;
      expect(cell.className).not.toContain('cursor-pointer');
    });
  });
});
