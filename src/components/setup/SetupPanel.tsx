import { useState } from 'react';
import type { GameSettings } from '@/types/bingo';
import { DEFAULT_PHRASES, DEFAULT_CHALLENGES, DEFAULT_SETTINGS } from '@/types/bingo';
import { PhraseEditor } from './PhraseEditor';
import { ChallengeEditor } from './ChallengeEditor';
import { SettingsPanel } from './SettingsPanel';

interface SetupPanelProps {
  onStart: (phrases: string[], challenges: string[], settings: GameSettings) => void;
  initialPhrases?: string;
  initialChallenges?: string;
  initialSettings?: GameSettings;
}

export function SetupPanel({
  onStart,
  initialPhrases = DEFAULT_PHRASES.join('\n'),
  initialChallenges = DEFAULT_CHALLENGES.join('\n'),
  initialSettings = DEFAULT_SETTINGS,
}: SetupPanelProps) {
  const [phrasesText, setPhrasesText] = useState(initialPhrases);
  const [challengesText, setChallengesText] = useState(initialChallenges);
  const [settings, setSettings] = useState<GameSettings>(initialSettings);

  const phrases = phrasesText
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const challenges = challengesText
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const isValid = phrases.length >= 24;

  const handleStart = () => {
    if (isValid) {
      onStart(phrases, challenges, settings);
    }
  };

  const handleLoadDefaults = () => {
    setPhrasesText(DEFAULT_PHRASES.join('\n'));
    setChallengesText(DEFAULT_CHALLENGES.join('\n'));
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
        {/* Phrases and Challenges side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <PhraseEditor value={phrasesText} onChange={setPhrasesText} />
          <ChallengeEditor value={challengesText} onChange={setChallengesText} />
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
