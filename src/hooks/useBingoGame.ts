import { useState, useCallback, useEffect } from 'react';
import type { BingoCell, GamePhase, GameSettings } from '@/types/bingo';
import { DEFAULT_SETTINGS } from '@/types/bingo';
import { generateBingoBoard } from '@/lib/shuffle';
import { saveGameState, loadGameState, clearGameState } from '@/lib/storage';
import { useWinDetection } from './useWinDetection';
import { useChallenge } from './useChallenge';

interface UseBingoGameResult {
  // State
  phase: GamePhase;
  cells: BingoCell[];
  phrases: string[];
  cellChallenges: string[];
  lineChallenges: string[];
  settings: GameSettings;

  // Win detection
  winningLines: number[][];
  winningCellIds: Set<number>;
  hasWon: boolean;
  winCount: number;

  // Challenge
  activeChallenge: string | null;
  dismissChallenge: () => void;

  // Actions
  startGame: (phrases: string[], cellChallenges: string[], lineChallenges: string[], settings: GameSettings) => void;
  markCell: (cellId: number) => boolean;
  resetMarks: () => void;
  generateNewBoard: () => void;
  goToSetup: () => void;
  continuePlaying: () => void;
  setCelebration: () => void;
}

/**
 * Main hook for managing the bingo game state
 * Persists state to localStorage for recovery
 */
export function useBingoGame(): UseBingoGameResult {
  // Initialize state from localStorage or defaults
  const [initialized, setInitialized] = useState(false);
  const [phase, setPhase] = useState<GamePhase>('setup');
  const [cells, setCells] = useState<BingoCell[]>([]);
  const [phrases, setPhrases] = useState<string[]>([]);
  const [cellChallenges, setCellChallenges] = useState<string[]>([]);
  const [lineChallenges, setLineChallenges] = useState<string[]>([]);
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);
  const [storedWinCount, setStoredWinCount] = useState(0);

  // Load state from localStorage on mount
  useEffect(() => {
    const stored = loadGameState();
    if (stored && stored.phase !== 'setup' && stored.cells.length > 0) {
      setPhase(stored.phase === 'celebration' ? 'playing' : stored.phase);
      setCells(stored.cells);
      setPhrases(stored.phrases);
      setCellChallenges(stored.cellChallenges || []);
      setLineChallenges(stored.lineChallenges || []);
      setSettings(stored.settings);
      setStoredWinCount(stored.winCount);
    }
    setInitialized(true);
  }, []);

  // Win detection
  const { winningLines, winningCellIds, hasWon, winCount } = useWinDetection(cells);

  // Use stored win count until new wins are detected
  const effectiveWinCount = winCount > 0 ? winCount : storedWinCount;

  // Challenge system
  const { activeChallenge, checkCellChallenge, triggerLineChallenge, dismissChallenge } =
    useChallenge(cellChallenges, lineChallenges, settings);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    if (!initialized) return;

    if (phase !== 'setup' && cells.length > 0) {
      saveGameState({
        phase,
        cells,
        phrases,
        cellChallenges,
        lineChallenges,
        settings,
        winCount: effectiveWinCount,
      });
    }
  }, [initialized, phase, cells, phrases, cellChallenges, lineChallenges, settings, effectiveWinCount]);

  /**
   * Start a new game with the provided configuration
   */
  const startGame = useCallback(
    (newPhrases: string[], newCellChallenges: string[], newLineChallenges: string[], newSettings: GameSettings) => {
      // Clear stored state when starting new game
      clearGameState();

      setPhrases(newPhrases);
      setCellChallenges(newCellChallenges);
      setLineChallenges(newLineChallenges);
      setSettings(newSettings);
      setStoredWinCount(0);

      const board = generateBingoBoard(newPhrases);
      setCells(board);
      setPhase('playing');
    },
    []
  );

  /**
   * Mark a cell as selected
   * Returns true if a challenge was triggered
   */
  const markCell = useCallback(
    (cellId: number): boolean => {
      const cell = cells.find((c) => c.id === cellId);

      if (!cell || cell.isMarked || cell.isFreeSpace) {
        return false;
      }

      setCells((prev) =>
        prev.map((c) => (c.id === cellId ? { ...c, isMarked: true } : c))
      );

      return checkCellChallenge();
    },
    [cells, checkCellChallenge]
  );

  /**
   * Reset all marks on the current board
   */
  const resetMarks = useCallback(() => {
    setCells((prev) =>
      prev.map((c) => ({
        ...c,
        isMarked: c.isFreeSpace,
      }))
    );
    setStoredWinCount(0);
  }, []);

  /**
   * Generate a new board with the same phrases
   */
  const generateNewBoard = useCallback(() => {
    if (phrases.length >= 24) {
      const board = generateBingoBoard(phrases);
      setCells(board);
      setStoredWinCount(0);
    }
  }, [phrases]);

  /**
   * Go back to setup phase (clears stored state)
   */
  const goToSetup = useCallback(() => {
    clearGameState();
    setPhase('setup');
    setCells([]);
    setStoredWinCount(0);
    dismissChallenge();
  }, [dismissChallenge]);

  /**
   * Continue playing after celebration
   */
  const continuePlaying = useCallback(() => {
    setPhase('playing');
    dismissChallenge();
  }, [dismissChallenge]);

  /**
   * Trigger celebration phase
   */
  const setCelebration = useCallback(() => {
    setPhase('celebration');
    triggerLineChallenge();
  }, [triggerLineChallenge]);

  return {
    phase,
    cells,
    phrases,
    cellChallenges,
    lineChallenges,
    settings,
    winningLines,
    winningCellIds,
    hasWon,
    winCount: effectiveWinCount,
    activeChallenge,
    dismissChallenge,
    startGame,
    markCell,
    resetMarks,
    generateNewBoard,
    goToSetup,
    continuePlaying,
    setCelebration,
  };
}
