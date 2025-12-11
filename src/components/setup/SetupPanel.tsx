import { useState } from 'react';
import type { GameSettings } from '@/types/bingo';
import { DEFAULT_PHRASES, DEFAULT_CELL_CHALLENGES, DEFAULT_LINE_CHALLENGES, DEFAULT_SETTINGS } from '@/types/bingo';
import { PhraseEditor } from './PhraseEditor';
import { CellChallengeEditor, LineChallengeEditor } from './ChallengeEditor';
import { SettingsPanel } from './SettingsPanel';

interface SetupPanelProps {
  onStart: (phrases: string[], cellChallenges: string[], lineChallenges: string[], settings: GameSettings) => void;
  initialPhrases?: string;
  initialCellChallenges?: string;
  initialLineChallenges?: string;
  initialSettings?: GameSettings;
}

export function SetupPanel({
  onStart,
  initialPhrases = DEFAULT_PHRASES.join('\n'),
  initialCellChallenges = DEFAULT_CELL_CHALLENGES.join('\n'),
  initialLineChallenges = DEFAULT_LINE_CHALLENGES.join('\n'),
  initialSettings = DEFAULT_SETTINGS,
}: SetupPanelProps) {
  const [phrasesText, setPhrasesText] = useState(initialPhrases);
  const [cellChallengesText, setCellChallengesText] = useState(initialCellChallenges);
  const [lineChallengesText, setLineChallengesText] = useState(initialLineChallenges);
  const [settings, setSettings] = useState<GameSettings>(initialSettings);

  const phrases = phrasesText
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const cellChallenges = cellChallengesText
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const lineChallenges = lineChallengesText
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const isValid = phrases.length >= 24;

  const handleStart = () => {
    if (isValid) {
      onStart(phrases, cellChallenges, lineChallenges, settings);
    }
  };

  const handleLoadDefaults = () => {
    setPhrasesText(DEFAULT_PHRASES.join('\n'));
    setCellChallengesText(DEFAULT_CELL_CHALLENGES.join('\n'));
    setLineChallengesText(DEFAULT_LINE_CHALLENGES.join('\n'));
    setSettings(DEFAULT_SETTINGS);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl text-[var(--primary)]">
          BINGO
        </h1>
        <p className="font-body text-xl text-[var(--text-secondary)]">
          Генератор бинго для стримов
        </p>
      </div>

      {/* Setup Form */}
      <div className="arcade-panel space-y-6">
        {/* Phrases */}
        <PhraseEditor value={phrasesText} onChange={setPhrasesText} />

        <div className="border-t border-[var(--border)]" />

        {/* Challenges side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CellChallengeEditor value={cellChallengesText} onChange={setCellChallengesText} />
          <LineChallengeEditor value={lineChallengesText} onChange={setLineChallengesText} />
        </div>

        <div className="border-t border-[var(--border)]" />

        <SettingsPanel settings={settings} onChange={setSettings} />
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={handleLoadDefaults}
          className="arcade-button secondary"
        >
          Загрузить примеры
        </button>
        <button
          onClick={handleStart}
          disabled={!isValid}
          className="arcade-button"
        >
          Создать доску
        </button>
      </div>
    </div>
  );
}
