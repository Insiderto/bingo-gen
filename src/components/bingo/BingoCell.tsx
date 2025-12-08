import type { BingoCell as BingoCellType } from '@/types/bingo';
import { cn } from '@/lib/utils';

interface BingoCellProps {
  cell: BingoCellType;
  onMark: (id: number) => void;
  isWinning: boolean;
}

export function BingoCell({ cell, onMark, isWinning }: BingoCellProps) {
  const handleClick = () => {
    if (!cell.isMarked && !cell.isFreeSpace) {
      onMark(cell.id);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <div
      className={cn('flip-card aspect-square', cell.isMarked && 'flipped')}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={cell.isFreeSpace ? -1 : 0}
      role="button"
      aria-pressed={cell.isMarked}
      aria-label={`${cell.text}${cell.isMarked ? ' (marked)' : ''}`}
    >
      <div className="flip-card-inner">
        {/* Front - unmarked state */}
        <div
          className={cn(
            'flip-card-front bingo-cell',
            cell.isFreeSpace && 'free-space'
          )}
        >
          <span className="cell-text">{cell.text}</span>
        </div>

        {/* Back - marked state */}
        <div
          className={cn(
            'flip-card-back bingo-cell marked',
            cell.isFreeSpace && 'free-space',
            isWinning && 'winning'
          )}
        >
          <span className="cell-text">{cell.text}</span>
          {/* Checkmark overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <svg
              className="w-8 h-8 sm:w-12 sm:h-12 text-white opacity-30"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
