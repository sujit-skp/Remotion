import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import { cn } from './ui.tsx';

/** Tags as removable chips. Enter or comma adds; Backspace on an empty input removes the last; pasting a list splits it. */
export function TagInput({ tags, onChange }: { tags: string[]; onChange: (t: string[]) => void }) {
  const [draft, setDraft] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const add = (raw: string) => {
    const next = raw.split(',').map((t) => t.trim()).filter(Boolean).filter((t) => !tags.some((x) => x.toLowerCase() === t.toLowerCase()));
    if (next.length) onChange([...tags, ...next]);
    setDraft('');
  };
  return (
    <div
      onClick={() => input.current?.focus()}
      className="flex min-h-9 w-full cursor-text flex-wrap items-center gap-1.5 rounded-lg border border-line bg-surface px-2 py-1.5 transition-colors hover:border-line-strong focus-within:border-coral focus-within:ring-3 focus-within:ring-coral/20 shadow-card"
    >
      {tags.map((t, i) => (
        <span key={t + i} className="inline-flex h-6 items-center gap-1 rounded-md bg-navy-soft pl-2 pr-1 text-[12.5px] font-medium text-navy-ink">
          {t}
          <button type="button" onClick={(e) => (e.stopPropagation(), onChange(tags.filter((_, j) => j !== i)))} className="grid size-4 place-items-center rounded text-faint hover:bg-line hover:text-fg" aria-label={`Remove ${t}`}>
            <X className="size-3" />
          </button>
        </span>
      ))}
      <input
        ref={input}
        value={draft}
        onChange={(e) => (e.target.value.includes(',') ? add(e.target.value) : setDraft(e.target.value))}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            add(draft);
          } else if (e.key === 'Backspace' && !draft && tags.length) onChange(tags.slice(0, -1));
        }}
        onBlur={() => draft && add(draft)}
        placeholder={tags.length ? '' : 'Add a tag and press Enter'}
        className={cn('h-6 min-w-32 flex-1 bg-transparent px-1 text-[13px] outline-none placeholder:text-faint')}
      />
    </div>
  );
}
