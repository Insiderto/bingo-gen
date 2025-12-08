import { useMemo } from 'react';
import type { BingoCell } from '@/types/bingo';
import { detectWinningLines, getWinningCellIds } from '@/lib/winPatterns';

interface UseWinDetectionResult {
  winningLines: number[][];
  winningCellIds: Set<number>;
  hasWon: boolean;
  winCount: number;
}

/**
 * Hook to detect winning lines in a bingo game
 * Returns winning line indices and whether the game has been won
 */
export function useWinDetection(cells: BingoCell[]): UseWinDetectionResult {
  const winningLines = useMemo(() => {
    return detectWinningLines(cells);
  }, [cells]);

  const winningCellIds = useMemo(() => {
    return getWinningCellIds(winningLines);
  }, [winningLines]);

  return {
    winningLines,
    winningCellIds,
    hasWon: winningLines.length > 0,
    winCount: winningLines.length,
  };
}
