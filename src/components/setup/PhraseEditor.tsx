interface PhraseEditorProps {
  value: string;
  onChange: (value: string) => void;
  minPhrases?: number;
}

export function PhraseEditor({
  value,
  onChange,
  minPhrases = 24,
}: PhraseEditorProps) {
  const phraseCount = value
    .split('\n')
    .filter((line) => line.trim().length > 0).length;
  const isValid = phraseCount >= minPhrases;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="arcade-panel-header mb-0">Фразы для бинго</label>
        <span
          className={`font-retro text-lg ${isValid ? 'neon-text-green' : 'neon-text'}`}
        >
          {phraseCount} / {minPhrases}+
        </span>
      </div>
      <textarea
        className="arcade-textarea w-full"
        placeholder={`Введите минимум ${minPhrases} фраз, по одной на строку...\n\nПример:\nСтример говорит "чат"\nТехнические неполадки\nКто-то подписался\n...`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={10}
      />
      {!isValid && (
        <p className="font-body text-[var(--accent-pink)] text-sm">
          Нужно ещё {minPhrases - phraseCount} фраз{minPhrases - phraseCount === 1 ? 'а' : ''}
        </p>
      )}
    </div>
  );
}
