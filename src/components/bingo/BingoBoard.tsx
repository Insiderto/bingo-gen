import type { BingoCell as BingoCellType } from '@/types/bingo';
import { BingoCell } from './BingoCell';

interface BingoBoardProps {
  cells: BingoCellType[];
  winningCellIds: Set<number>;
  title: string;
  subtitle: string;
  onCellMark: (id: number) => void;
  onReset: () => void;
  onNewBoard: () => void;
  onEdit: () => void;
}

const LETTER_COLORS = [
  '#ec4899', // pink
  '#3b82f6', // blue
  '#f59e0b', // amber (ярче чем yellow)
  '#22c55e', // green
  '#8b5cf6', // violet
  '#f97316', // orange
  '#06b6d4', // cyan
];

function ColorfulText({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split('').map((char, i) => (
        <span
          key={i}
          style={{ color: LETTER_COLORS[i % LETTER_COLORS.length] }}
        >
          {char}
        </span>
      ))}
    </span>
  );
}

export function BingoBoard({
  cells,
  winningCellIds,
  title,
  subtitle,
  onCellMark,
  onReset,
  onNewBoard,
  onEdit,
}: BingoBoardProps) {
  return (
    <div className="w-full max-w-[700px] mx-auto p-4 space-y-3">
      {/* Custom Title & Subtitle */}
      <div className="text-center bg-white/80 backdrop-blur-sm rounded-xl py-3 px-4 border-2 border-[var(--border)] shadow-md">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-wide">
          <ColorfulText text={title.toUpperCase()} />
        </h1>
        {subtitle && (
          <p className="font-display text-lg sm:text-xl mt-1 font-semibold">
            <ColorfulText text={subtitle} />
          </p>
        )}
      </div>

      {/* Game Grid */}
      <div className="grid grid-cols-5 gap-2">
        {cells.map((cell) => (
          <BingoCell
            key={cell.id}
            cell={cell}
            onMark={onCellMark}
            isWinning={winningCellIds.has(cell.id)}
          />
        ))}
      </div>

      {/* Control Buttons */}
      <div className="flex flex-wrap gap-2 justify-center pt-4">
        <button onClick={onNewBoard} className="arcade-button secondary">
          Новая доска
        </button>
        <button onClick={onReset} className="arcade-button danger">
          Сбросить
        </button>
        <button onClick={onEdit} className="arcade-button">
          Настройки
        </button>
      </div>
    </div>
  );
}
