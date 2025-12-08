import { Confetti } from './Confetti';

interface BingoWinOverlayProps {
  challenge: string | null;
  lineCount: number;
  onContinue: () => void;
}

export function BingoWinOverlay({
  challenge,
  lineCount,
  onContinue,
}: BingoWinOverlayProps) {
  return (
    <div className="fixed inset-0 z-[1500] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-white/95 backdrop-blur-sm" />

      {/* Confetti */}
      <Confetti count={40} />

      {/* Content */}
      <div className="relative text-center space-y-8 max-w-lg">
        {/* BINGO Text */}
        <div className="bingo-win-text">
          <h1 className="font-display text-4xl sm:text-6xl text-[var(--primary)]">
            BINGO!
          </h1>
          <p className="font-body text-xl sm:text-2xl text-[var(--accent-green)] mt-4">
            {lineCount} {lineCount === 1 ? 'линия собрана' : lineCount < 5 ? 'линии собрано' : 'линий собрано'}!
          </p>
        </div>

        {/* Challenge */}
        {challenge && (
          <div className="arcade-panel space-y-4">
            <h2 className="font-display text-sm sm:text-base text-[var(--accent-yellow)]">
              Ваш челлендж:
            </h2>
            <p className="font-body text-2xl sm:text-3xl text-[var(--text-primary)]">
              {challenge}
            </p>
          </div>
        )}

        {/* Decorative dots */}
        <div className="flex justify-center gap-3">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className="w-3 h-3 rounded-full animate-pulse"
              style={{
                backgroundColor: `var(--${['primary', 'accent-blue', 'accent-yellow', 'accent-green', 'accent-pink'][i]})`,
                animationDelay: `${i * 0.15}s`,
              }}
            />
          ))}
        </div>

        {/* Buttons */}
        <div className="flex justify-center">
          <button onClick={onContinue} className="arcade-button">
            Продолжить
          </button>
        </div>
      </div>
    </div>
  );
}
