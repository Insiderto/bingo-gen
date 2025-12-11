import { useEffect, useRef, useState } from 'react';
import { useBingoGame } from '@/hooks';
import { SetupPanel } from '@/components/setup';
import { BingoBoard } from '@/components/bingo';
import { ChallengeModal } from '@/components/challenge';
import { BingoWinOverlay } from '@/components/celebration';
import type { GameSettings } from '@/types/bingo';
import './index.css';

export function App() {
  const {
    phase,
    cells,
    phrases,
    cellChallenges,
    lineChallenges,
    settings,
    winningCellIds,
    hasWon,
    winCount,
    activeChallenge,
    dismissChallenge,
    startGame,
    markCell,
    resetMarks,
    generateNewBoard,
    goToSetup,
    continuePlaying,
    setCelebration,
  } = useBingoGame();

  // Track previous win count to detect new wins
  const prevWinCountRef = useRef(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [isBingoChallenge, setIsBingoChallenge] = useState(false);

  // Detect when a new bingo line is completed
  useEffect(() => {
    if (phase === 'playing' && winCount > prevWinCountRef.current) {
      // New bingo line completed!
      setShowCelebration(true);
      setIsBingoChallenge(true);
      setCelebration();
    }
    prevWinCountRef.current = winCount;
  }, [winCount, phase, setCelebration]);

  const handleCellMark = (cellId: number) => {
    const challengeTriggered = markCell(cellId);
    if (challengeTriggered) {
      setIsBingoChallenge(false);
    }
  };

  const handleStart = (
    phrases: string[],
    cellChallenges: string[],
    lineChallenges: string[],
    newSettings: GameSettings
  ) => {
    prevWinCountRef.current = 0;
    setShowCelebration(false);
    startGame(phrases, cellChallenges, lineChallenges, newSettings);
  };

  const handleContinue = () => {
    setShowCelebration(false);
    continuePlaying();
  };

  const handleNewGame = () => {
    setShowCelebration(false);
    prevWinCountRef.current = 0;
    goToSetup();
  };

  const handleNewBoard = () => {
    prevWinCountRef.current = 0;
    generateNewBoard();
  };

  const handleReset = () => {
    prevWinCountRef.current = 0;
    resetMarks();
  };

  return (
    <div className="min-h-screen">
      <main className="flex-1 flex flex-col items-center justify-center py-8">
        {/* Setup Phase */}
        {phase === 'setup' && (
          <SetupPanel
            onStart={handleStart}
            initialPhrases={phrases.length > 0 ? phrases.join('\n') : undefined}
            initialCellChallenges={cellChallenges.length > 0 ? cellChallenges.join('\n') : undefined}
            initialLineChallenges={lineChallenges.length > 0 ? lineChallenges.join('\n') : undefined}
            initialSettings={phrases.length > 0 ? settings : undefined}
          />
        )}

        {/* Playing Phase */}
        {phase === 'playing' && (
          <BingoBoard
            cells={cells}
            winningCellIds={winningCellIds}
            title={settings.title}
            subtitle={settings.subtitle}
            onCellMark={handleCellMark}
            onReset={handleReset}
            onNewBoard={handleNewBoard}
            onEdit={goToSetup}
          />
        )}

        {/* Celebration Phase */}
        {phase === 'celebration' && showCelebration && (
          <BingoWinOverlay
            challenge={activeChallenge}
            lineCount={winCount}
            onContinue={handleContinue}
          />
        )}

        {/* Challenge Modal - appears during playing phase */}
        {phase === 'playing' && activeChallenge && (
          <ChallengeModal
            challenge={activeChallenge}
            onDismiss={dismissChallenge}
            isBingoChallenge={isBingoChallenge}
          />
        )}
      </main>

      {/* Footer - only show on setup */}
      {phase === 'setup' && (
        <footer className="text-center py-4 px-4">
          <p className="font-body text-sm text-[var(--text-muted)]">
            Кликайте на ячейки • Соберите 5 в ряд для BINGO!
          </p>
        </footer>
      )}
    </div>
  );
}

export default App;
