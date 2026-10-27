import { useEffect, useState } from 'react';
import { Baby, FolderOpen, FolderPlus, FolderTree, Inbox, Languages, Settings2, Sparkles, Trash2 } from 'lucide-react';
import type { Settings, Source } from '../../../shared/types.ts';
import { LANGUAGES } from '../../../shared/youtube.ts';
import { Button, Card, Field, IconTile, Input, Select, Spinner, Switch, cn } from '../components/ui.tsx';
import { api } from '../lib/api.ts';
import { toast } from '../lib/toast.tsx';
import { sourceColor } from '../lib/format.ts';
import { PageHeader } from '../components/PageHeader.tsx';

const blank = (): Source => ({ id: '', name: '', path: '', madeForKids: false, syntheticMedia: false, language: 'en' });

export function SettingsPage({ onSaved }: { onSaved: () => void }) {
  const [saved, setSaved] = useState<Settings | null>(null);
  const [draft, setDraft] = useState<Settings | null>(null);
  const [saving, setSaving] = useState(false);
  const [browsing, setBrowsing] = useState<number | null>(null);

  useEffect(() => {
    api.settings().then((s) => (setSaved(s), setDraft(structuredClone(s))), (e) => toast(e.message, 'error'));
  }, []);

  if (!draft || !saved) return <div className="grid h-full place-items-center"><Spinner className="size-6 text-coral" /></div>;

  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);
  const update = (i: number, patch: Partial<Source>) => setDraft({ ...draft, sources: draft.sources.map((s, j) => (j === i ? { ...s, ...patch } : s)) });

  const browse = async (i: number) => {
    setBrowsing(i);
    toast('Choose the folder in the Windows window that just opened');
    try {
      const { path } = await api.pickFolder();
      if (path) update(i, { path, name: draft.sources[i].name || path.split(/[\\/]/).filter(Boolean).pop() || '' });
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setBrowsing(null);
    }
  };

  const save = async () => {
    setSaving(true);
    try {
      const s = await api.saveSettings(draft);
      setSaved(s);
      setDraft(structuredClone(s));
      toast('Settings saved · rescanning the library');
      onSaved();
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-[920px] px-10 pb-28 pt-9">
      <PageHeader eyebrow="Preferences" icon={<Settings2 className="size-3.5" />} title="Settings" subtitle="Where Publisher finds your videos, where new ones go, and the defaults used when a package doesn’t say." />

      {/* Where new videos go */}
      <Card className="flex items-center gap-4 bg-gradient-to-r from-coral-soft to-surface to-50% p-5">
        <IconTile tone="coral" size="lg">
          <Inbox className="size-5" />
        </IconTile>
        <div className="min-w-0 flex-1">
          <div className="text-[15px] font-semibold">New videos go to</div>
          <div className="text-[13px] text-muted">“Add a video” creates the story folder, its Package.md and thumbnails inside this library folder.</div>
        </div>
        <div className="w-64 shrink-0">
          <Select value={draft.inbox} onChange={(e) => setDraft({ ...draft, inbox: e.target.value })} disabled={!draft.sources.length}>
            {draft.sources.length === 0 && <option value="">Add a library folder first</option>}
            {draft.sources.map((s, i) => (
              <option key={i} value={s.id}>
                {s.name || s.path || 'Unnamed folder'}
              </option>
            ))}
          </Select>
        </div>
      </Card>

      <div className="mb-3 mt-10 flex items-center justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-[17px] font-semibold tracking-tight">
            <FolderTree className="size-4 text-coral" /> Library folders
          </h2>
          <p className="text-[13px] text-muted">Any folders on this computer. Each is scanned at every start and watched for new videos.</p>
        </div>
        <Button onClick={() => setDraft({ ...draft, sources: [...draft.sources, blank()] })}>
          <FolderPlus className="size-4" /> Add folder
        </Button>
      </div>

      <div className="space-y-4">
        {draft.sources.length === 0 && <p className="rounded-2xl border border-dashed border-line-strong px-4 py-10 text-center text-[13.5px] text-muted">No library folders yet. Add the folders that hold your videos.</p>}
        {draft.sources.map((s, i) => (
          <Card key={i} className="overflow-hidden">
            <div className="flex items-center gap-3 border-b border-line px-5 py-3" style={{ background: `linear-gradient(90deg, ${sourceColor(i)}30, ${sourceColor(i)}0c 45%, transparent 75%)` }}>
              <span className="size-3 rounded-full" style={{ background: sourceColor(i) }} />
              <span className="flex-1 text-[15px] font-semibold">{s.name || 'New folder'}</span>
              {draft.inbox === s.id && s.id && (
                <span className="flex items-center gap-1 rounded-md bg-coral-soft px-2 py-0.5 text-[12px] font-semibold text-coral-ink">
                  <Inbox className="size-3" /> New videos go here
                </span>
              )}
              <Button variant="danger" size="sm" onClick={() => setDraft({ ...draft, sources: draft.sources.filter((_, j) => j !== i) })}>
                <Trash2 className="size-3.5" /> Remove
              </Button>
            </div>
            <div className="space-y-4 p-5">
              <div className="grid grid-cols-[1fr_2fr] gap-4">
                <Field label="Name">
                  <Input value={s.name} onChange={(e) => update(i, { name: e.target.value })} placeholder="e.g. Kids stories" />
                </Field>
                <Field label="Folder" hint="A full path, e.g. D:\Videos\Channel. A new folder is created when you save.">
                  <div className="flex gap-2">
                    <Input value={s.path} onChange={(e) => update(i, { path: e.target.value })} placeholder="D:\Videos\My Channel" className="font-mono text-[13px]" />
                    <Button onClick={() => browse(i)} loading={browsing === i} disabled={browsing !== null && browsing !== i}>
                      {browsing !== i && <FolderOpen className="size-4" />} Browse
                    </Button>
                  </div>
                </Field>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <Default icon={<Baby className="size-4" />} title="Made for kids" text="Default for this folder">
                  <Switch checked={s.madeForKids} onChange={(v) => update(i, { madeForKids: v })} label="Made for kids" />
                </Default>
                <Default icon={<Sparkles className="size-4" />} title="AI content label" text="Realistic AI content">
                  <Switch checked={s.syntheticMedia} onChange={(v) => update(i, { syntheticMedia: v })} label="AI content label" />
                </Default>
                <Default icon={<Languages className="size-4" />} title="Language">
                  <Select value={s.language} onChange={(e) => update(i, { language: e.target.value })} className="h-8 w-28 text-[13px]">
                    {Object.entries(LANGUAGES).map(([id, n]) => (
                      <option key={id} value={id}>
                        {n}
                      </option>
                    ))}
                  </Select>
                </Default>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className={cn('fixed bottom-6 left-[calc(248px+50%)] z-30 flex -translate-x-1/2 items-center gap-3 rounded-2xl border border-line bg-raised px-4 py-3 shadow-pop transition-all', dirty ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0')}>
        <span className="text-[13.5px] font-medium">You have unsaved changes</span>
        <Button variant="ghost" onClick={() => setDraft(structuredClone(saved))}>
          Discard
        </Button>
        <Button variant="accent" loading={saving} onClick={save}>
          Save changes
        </Button>
      </div>
    </div>
  );
}

const Default = ({ icon, title, text, children }: { icon: React.ReactNode; title: string; text?: string; children: React.ReactNode }) => (
  <div className="flex items-center gap-3 rounded-xl border border-line bg-sunken/40 px-3 py-2.5">
    <span className="text-slate">{icon}</span>
    <div className="min-w-0 flex-1">
      <div className="text-[13px] font-semibold">{title}</div>
      {text && <div className="text-[12px] text-muted">{text}</div>}
    </div>
    {children}
  </div>
);
