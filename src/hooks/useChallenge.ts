import { useState, useCallback } from 'react';
import type { GameSettings } from '@/types/bingo';
import { getRandomItem } from '@/lib/shuffle';

interface UseChallengeResult {
  activeChallenge: string | null;
  checkCellChallenge: () => boolean;
  triggerLineChallenge: () => void;
  dismissChallenge: () => void;
}

/**
 * Hook to manage the challenge system
 * Handles random challenge triggers on cell marks (from cellChallenges)
 * and guaranteed challenges on bingo lines (from lineChallenges with 100% chance)
 */
export function useChallenge(
  cellChallenges: string[],
  lineChallenges: string[],
  settings: GameSettings
): UseChallengeResult {
  const [activeChallenge, setActiveChallenge] = useState<string | null>(null);

  const getRandomCellChallenge = useCallback((): string | null => {
    if (cellChallenges.length === 0) return null;
    return getRandomItem(cellChallenges);
  }, [cellChallenges]);

  const getRandomLineChallenge = useCallback((): string | null => {
    if (lineChallenges.length === 0) return null;
    return getRandomItem(lineChallenges);
  }, [lineChallenges]);

  /**
   * Check if a random challenge should trigger when marking a cell
   * Returns true if a challenge was triggered
   */
  const checkCellChallenge = useCallback((): boolean => {
    if (cellChallenges.length === 0) return false;

    const shouldTrigger = Math.random() < settings.cellChallengeChance;

    if (shouldTrigger) {
      const challenge = getRandomCellChallenge();
      if (challenge) {
        setActiveChallenge(challenge);
        return true;
      }
    }

    return false;
  }, [cellChallenges.length, settings.cellChallengeChance, getRandomCellChallenge]);

  /**
   * Trigger a guaranteed challenge when a bingo line is completed (100% chance)
   */
  const triggerLineChallenge = useCallback((): void => {
    if (lineChallenges.length === 0) return;

    const challenge = getRandomLineChallenge();
    if (challenge) {
      setActiveChallenge(challenge);
    }
  }, [lineChallenges.length, getRandomLineChallenge]);

  /**
   * Dismiss the current challenge
   */
  const dismissChallenge = useCallback((): void => {
    setActiveChallenge(null);
  }, []);

  return {
    activeChallenge,
    checkCellChallenge,
    triggerLineChallenge,
    dismissChallenge,
  };
}
