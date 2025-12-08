interface ChallengeEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export function ChallengeEditor({ value, onChange }: ChallengeEditorProps) {
  const challengeCount = value
    .split('\n')
    .filter((line) => line.trim().length > 0).length;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="arcade-panel-header mb-0">Челленджи</label>
        <span className="font-retro text-lg neon-text-yellow">
          {challengeCount} челлендж{challengeCount === 1 ? '' : challengeCount < 5 ? 'а' : 'ей'}
        </span>
      </div>
      <textarea
        className="arcade-textarea w-full"
        placeholder={`Введите челленджи, по одному на строку...\n\nПример:\nВыпить шот!\nСделать 10 отжиманий\nСпеть любимую песню\n...`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={6}
      />
      <p className="font-body text-[var(--text-muted)] text-sm">
        Челленджи выпадают случайно при отметке ячеек или при сборке линии
      </p>
    </div>
  );
}
