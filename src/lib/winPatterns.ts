import type { BingoCell } from '@/types/bingo';

/**
 * All possible winning patterns for a 5x5 bingo grid
 * Each pattern is an array of cell indices (0-24)
 */
export const WIN_PATTERNS = {
  // Rows (indices 0-4, 5-9, 10-14, 15-19, 20-24)
  rows: [
    [0, 1, 2, 3, 4],
    [5, 6, 7, 8, 9],
    [10, 11, 12, 13, 14],
    [15, 16, 17, 18, 19],
    [20, 21, 22, 23, 24],
  ],
  // Columns
  columns: [
    [0, 5, 10, 15, 20],
    [1, 6, 11, 16, 21],
    [2, 7, 12, 17, 22],
    [3, 8, 13, 18, 23],
    [4, 9, 14, 19, 24],
  ],
  // Diagonals
  diagonals: [
    [0, 6, 12, 18, 24], // Top-left to bottom-right
    [4, 8, 12, 16, 20], // Top-right to bottom-left
  ],
} as const;

/**
 * Get all winning patterns as a flat array
 */
export function getAllPatterns(): number[][] {
  return [
    ...WIN_PATTERNS.rows,
    ...WIN_PATTERNS.columns,
    ...WIN_PATTERNS.diagonals,
  ];
}

/**
 * Detect all winning lines in the current board state
 * Returns an array of winning line indices
 */
export function detectWinningLines(cells: BingoCell[]): number[][] {
  const allPatterns = getAllPatterns();

  return allPatterns.filter((pattern) =>
    pattern.every((index) => {
      const cell = cells[index];
      return cell?.isMarked || cell?.isFreeSpace;
    })
  );
}

/**
 * Check if a specific cell is part of any winning line
 */
export function isCellInWinningLine(
  cellId: number,
  winningLines: number[][]
): boolean {
  return winningLines.some((line) => line.includes(cellId));
}

/**
 * Get all cells that are part of winning lines
 */
export function getWinningCellIds(winningLines: number[][]): Set<number> {
  const winningCells = new Set<number>();
  winningLines.forEach((line) => {
    line.forEach((cellId) => winningCells.add(cellId));
  });
  return winningCells;
}
