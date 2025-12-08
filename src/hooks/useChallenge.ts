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
 * Handles random challenge triggers on cell marks and guaranteed challenges on bingo lines
 */
export function useChallenge(
  challenges: string[],
  settings: GameSettings
): UseChallengeResult {
  const [activeChallenge, setActiveChallenge] = useState<string | null>(null);

  const getRandomChallenge = useCallback((): string | null => {
    if (challenges.length === 0) return null;
    return getRandomItem(challenges);
  }, [challenges]);

  /**
   * Check if a random challenge should trigger when marking a cell
   * Returns true if a challenge was triggered
   */
  const checkCellChallenge = useCallback((): boolean => {
    if (challenges.length === 0) return false;

    const shouldTrigger = Math.random() < settings.cellChallengeChance;

    if (shouldTrigger) {
      const challenge = getRandomChallenge();
      if (challenge) {
        setActiveChallenge(challenge);
        return true;
      }
    }

    return false;
  }, [challenges.length, settings.cellChallengeChance, getRandomChallenge]);

  /**
   * Trigger a guaranteed challenge when a bingo line is completed
   */
  const triggerLineChallenge = useCallback((): void => {
    if (!settings.lineChallengeEnabled || challenges.length === 0) return;

    const challenge = getRandomChallenge();
    if (challenge) {
      setActiveChallenge(challenge);
    }
  }, [settings.lineChallengeEnabled, challenges.length, getRandomChallenge]);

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
