import { useState } from 'react';
import { FolderOpen, FolderPlus, Inbox } from 'lucide-react';
import { LANGUAGES } from '../../../shared/youtube.ts';
import { Button, Dialog, Field, IconTile, Input, Select, Switch } from './ui.tsx';
import { api } from '../lib/api.ts';
import { toast } from '../lib/toast.tsx';

/** Links a folder from anywhere on the computer as a library folder. */
export function AddFolderDialog({ onClose, onSaved }: { onClose: () => void; onSaved: () => void }) {
  const [name, setName] = useState('');
  const [path, setPath] = useState('');
  const [madeForKids, setMadeForKids] = useState(false);
  const [language, setLanguage] = useState('en');
  const [inbox, setInbox] = useState(false);
  const [busy, setBusy] = useState(false);

  const [browsing, setBrowsing] = useState(false);
  const browse = async () => {
    setBrowsing(true);
    toast('Choose the folder in the Windows window that just opened');
    try {
      const r = await api.pickFolder();
      if (r.path) {
        setPath(r.path);
        if (!name) setName(r.path.split(/[\\/]/).filter(Boolean).pop() || '');
      }
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setBrowsing(false);
    }
  };

  const save = async () => {
    setBusy(true);
    try {
      const s = await api.settings();
      const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'library';
      const unique = s.sources.some((x) => x.id === id) ? `${id}-${s.sources.length + 1}` : id;
      await api.saveSettings({
        sources: [...s.sources, { id: unique, name: name.trim(), path: path.trim(), madeForKids, syntheticMedia: false, language }],
        inbox: inbox || !s.sources.length ? unique : s.inbox,
      });
      toast(`“${name.trim()}” added · scanning`);
      onSaved();
      onClose();
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog
      title="Add a library folder"
      subtitle="Any folder on this computer that holds your videos and their Package.md files."
      icon={
        <IconTile tone="navy">
          <FolderPlus className="size-[18px]" />
        </IconTile>
      }
      width="max-w-xl"
      onClose={onClose}
      footer={
        <>
          <span className="flex-1" />
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="accent" size="lg" disabled={!name.trim() || !path.trim()} loading={busy} onClick={save}>
            <FolderPlus className="size-4" /> Add folder
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <Field label="Folder" hint="Pick an existing folder or type a new path; a new folder is created for you.">
          <div className="flex gap-2">
            <Input value={path} onChange={(e) => setPath(e.target.value)} placeholder="D:\Videos\My Channel" className="font-mono text-[13px]" />
            <Button onClick={browse} loading={browsing}>
              {!browsing && <FolderOpen className="size-4" />} Browse
            </Button>
          </div>
        </Field>
        <Field label="Name">
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Kids stories" />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-surface p-3">
            <span className="flex-1">
              <span className="block text-[13px] font-semibold">Made for kids</span>
              <span className="mt-0.5 block text-[12px] text-muted">Default for videos in this folder</span>
            </span>
            <Switch checked={madeForKids} onChange={setMadeForKids} label="Made for kids" />
          </label>
          <Field label="Language">
            <Select value={language} onChange={(e) => setLanguage(e.target.value)}>
              {Object.entries(LANGUAGES).map(([id, n]) => (
                <option key={id} value={id}>
                  {n}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-coral-soft px-4 py-3 ring-1 ring-coral/25">
          <Inbox className="size-4 text-coral-ink" />
          <span className="flex-1 text-[13px]">
            <span className="font-semibold text-coral-ink">Put new videos here</span>
            <span className="text-muted"> · “Add a video” files new stories in this folder</span>
          </span>
          <Switch checked={inbox} onChange={setInbox} label="Put new videos here" />
        </label>
      </div>
    </Dialog>
  );
}
