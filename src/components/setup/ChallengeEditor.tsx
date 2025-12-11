interface ChallengeEditorProps {
  value: string;
  onChange: (value: string) => void;
  title: string;
  description: string;
  placeholder?: string;
}

export function ChallengeEditor({
  value,
  onChange,
  title,
  description,
  placeholder
}: ChallengeEditorProps) {
  const challengeCount = value
    .split('\n')
    .filter((line) => line.trim().length > 0).length;

  const getCountLabel = (count: number) => {
    if (count === 1) return 'челлендж';
    if (count >= 2 && count <= 4) return 'челленджа';
    return 'челленджей';
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="arcade-panel-header mb-0">{title}</label>
        <span className="font-retro text-lg neon-text-yellow">
          {challengeCount} {getCountLabel(challengeCount)}
        </span>
      </div>
      <textarea
        className="arcade-textarea w-full"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={6}
      />
      <p className="font-body text-[var(--text-muted)] text-sm">
        {description}
      </p>
    </div>
  );
}

interface CellChallengeEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export function CellChallengeEditor({ value, onChange }: CellChallengeEditorProps) {
  return (
    <ChallengeEditor
      value={value}
      onChange={onChange}
      title="Челленджи для карточек"
      description="Выпадают случайно при клике на ячейки (вероятность настраивается)"
      placeholder={`Введите челленджи, по одному на строку...\n\nПример:\nВыпить шот!\nСделать 10 отжиманий\nСпеть любимую песню\n...`}
    />
  );
}

interface LineChallengeEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export function LineChallengeEditor({ value, onChange }: LineChallengeEditorProps) {
  return (
    <ChallengeEditor
      value={value}
      onChange={onChange}
      title="Челленджи за линию"
      description="Выпадают при сборке линии BINGO (100% вероятность)"
      placeholder={`Введите челленджи за линию...\n\nПример:\nБИНГО! Выпить 2 шота!\nБИНГО! Сделать 30 отжиманий!\nБИНГО! Станцевать целый танец!\n...`}
    />
  );
}
