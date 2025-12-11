import type { BingoCell, GameSettings, GamePhase } from '@/types/bingo';

const STORAGE_KEY = 'bingo-game-state';

export interface StoredGameState {
  phase: GamePhase;
  cells: BingoCell[];
  phrases: string[];
  cellChallenges: string[];
  lineChallenges: string[];
  settings: GameSettings;
  winCount: number;
}

export function saveGameState(state: StoredGameState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Failed to save game state to localStorage:', e);
  }
}

export function loadGameState(): StoredGameState | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    return JSON.parse(stored) as StoredGameState;
  } catch (e) {
    console.warn('Failed to load game state from localStorage:', e);
    return null;
  }
}

export function clearGameState(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.warn('Failed to clear game state from localStorage:', e);
  }
}
