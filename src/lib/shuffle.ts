import { BingoCell, FREE_SPACE_INDEX } from '@/types/bingo';

/**
 * Fisher-Yates shuffle algorithm for randomizing arrays
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j]!, shuffled[i]!];
  }
  return shuffled;
}

/**
 * Generate a 5x5 bingo board from a list of phrases
 * Requires at least 24 phrases (25 cells minus 1 free space)
 */
export function generateBingoBoard(phrases: string[]): BingoCell[] {
  if (phrases.length < 24) {
    throw new Error('Need at least 24 phrases to generate a bingo board');
  }

  // Shuffle and take 24 phrases
  const shuffledPhrases = shuffleArray(phrases).slice(0, 24);
  const cells: BingoCell[] = [];
  let phraseIndex = 0;

  for (let i = 0; i < 25; i++) {
    const row = Math.floor(i / 5);
    const col = i % 5;
    const isFreeSpace = i === FREE_SPACE_INDEX;

    cells.push({
      id: i,
      text: isFreeSpace ? 'FREE' : shuffledPhrases[phraseIndex++]!,
      isMarked: isFreeSpace, // Free space starts marked
      isFreeSpace,
      position: { row, col },
    });
  }

  return cells;
}

/**
 * Get a random item from an array
 */
export function getRandomItem<T>(array: T[]): T | null {
  if (array.length === 0) return null;
  const index = Math.floor(Math.random() * array.length);
  return array[index] ?? null;
}
