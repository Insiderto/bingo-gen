import { useEffect } from 'react';

interface ChallengeModalProps {
  challenge: string | null;
  onDismiss: () => void;
  isBingoChallenge?: boolean;
}

export function ChallengeModal({
  challenge,
  onDismiss,
  isBingoChallenge = false,
}: ChallengeModalProps) {
  // Handle escape key to dismiss
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && challenge) {
        onDismiss();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [challenge, onDismiss]);

  if (!challenge) return null;

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="challenge-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onDismiss}
      />

      {/* Modal content */}
      <div className="relative arcade-panel challenge-modal max-w-md w-full text-center space-y-6">
        {/* Challenge header */}
        <div className="space-y-2">
          <h2
            id="challenge-title"
            className="font-display text-xl sm:text-2xl text-[var(--accent-pink)]"
          >
            {isBingoChallenge ? 'БИНГО ЧЕЛЛЕНДЖ!' : 'ЧЕЛЛЕНДЖ!'}
          </h2>
          {isBingoChallenge && (
            <p className="font-body text-lg text-[var(--accent-yellow)]">
              Вы собрали линию!
            </p>
          )}
        </div>

        {/* Challenge text */}
        <p className="font-body text-2xl sm:text-3xl text-[var(--text-primary)]">
          {challenge}
        </p>

        {/* Decorative dots */}
        <div className="flex justify-center gap-2">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor: `var(--${['accent-pink', 'accent-blue', 'accent-yellow', 'accent-green', 'accent-pink'][i]})`,
              }}
            />
          ))}
        </div>

        {/* Accept button */}
        <button onClick={onDismiss} className="arcade-button">
          Принять
        </button>
      </div>
    </div>
  );
}
