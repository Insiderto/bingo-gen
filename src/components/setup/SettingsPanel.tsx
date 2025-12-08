import type { GameSettings } from '@/types/bingo';

interface SettingsPanelProps {
  settings: GameSettings;
  onChange: (settings: GameSettings) => void;
}

export function SettingsPanel({ settings, onChange }: SettingsPanelProps) {
  const chancePercent = Math.round(settings.cellChallengeChance * 100);

  return (
    <div className="space-y-4">
      <h3 className="arcade-panel-header">Настройки</h3>

      {/* Title */}
      <div className="space-y-2">
        <label className="font-body text-lg text-[var(--text-primary)]">
          Заголовок
        </label>
        <input
          type="text"
          value={settings.title}
          onChange={(e) => onChange({ ...settings, title: e.target.value })}
          className="arcade-input w-full"
          placeholder="BINGO"
        />
      </div>

      {/* Subtitle */}
      <div className="space-y-2">
        <label className="font-body text-lg text-[var(--text-primary)]">
          Подзаголовок
        </label>
        <input
          type="text"
          value={settings.subtitle}
          onChange={(e) => onChange({ ...settings, subtitle: e.target.value })}
          className="arcade-input w-full"
          placeholder="Стрим Бинго"
        />
      </div>

      {/* Cell Challenge Chance */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="font-body text-lg text-[var(--text-primary)]">
            Шанс челленджа на ячейку
          </label>
          <span className="font-display text-sm text-[var(--accent-yellow)]">
            {chancePercent}%
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="50"
          value={chancePercent}
          onChange={(e) =>
            onChange({
              ...settings,
              cellChallengeChance: parseInt(e.target.value) / 100,
            })
          }
          className="arcade-slider w-full"
        />
        <p className="font-body text-sm text-[var(--text-muted)]">
          Вероятность выпадения челленджа при клике на ячейку
        </p>
      </div>

      {/* Line Challenge Toggle */}
      <div className="flex items-center justify-between">
        <div>
          <label className="font-body text-lg text-[var(--text-primary)]">
            Челлендж за линию
          </label>
          <p className="font-body text-sm text-[var(--text-muted)]">
            Давать челлендж при сборке бинго
          </p>
        </div>
        <button
          onClick={() =>
            onChange({
              ...settings,
              lineChallengeEnabled: !settings.lineChallengeEnabled,
            })
          }
          className={`arcade-button text-xs ${
            settings.lineChallengeEnabled ? '' : 'secondary'
          }`}
        >
          {settings.lineChallengeEnabled ? 'ВКЛ' : 'ВЫКЛ'}
        </button>
      </div>
    </div>
  );
}
