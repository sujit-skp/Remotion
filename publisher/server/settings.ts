import fs from 'node:fs';
import path from 'node:path';
import type { Settings, Source, SourceStatus } from '../shared/types.ts';
import { DATA_DIR, WORKSPACE_DIR } from './paths.ts';

const FILE = path.join(DATA_DIR, 'settings.json');
const EMPTY: Settings = { sources: [], inbox: '' };

/** The inbox must name an existing source; otherwise the first source is used. */
const withInbox = (s: Settings): Settings => ({ ...s, inbox: s.sources.some((x) => x.id === s.inbox) ? s.inbox : s.sources[0]?.id || '' });

export function loadSettings(): Settings {
  try {
    const s = JSON.parse(fs.readFileSync(FILE, 'utf8')) as Settings;
    return withInbox({ ...EMPTY, ...s, sources: (s.sources || []).map(normalizeSource) });
  } catch {
    return structuredClone(EMPTY);
  }
}

export function saveSettings(next: Settings): Settings {
  const clean: Settings = withInbox({ sources: next.sources.map(normalizeSource), inbox: next.inbox });
  const ids = new Set<string>();
  for (const s of clean.sources) {
    if (!s.path.trim()) throw new Error(`Library folder "${s.name}" has no path`);
    if (ids.has(s.id)) throw new Error(`Two library folders share the id "${s.id}"`);
    ids.add(s.id);
    try {
      fs.mkdirSync(path.resolve(WORKSPACE_DIR, s.path), { recursive: true }); // a new folder is created on save
    } catch (e) {
      throw new Error(`Cannot create the folder "${s.path}": ${(e as Error).message}`);
    }
  }
  fs.writeFileSync(FILE, JSON.stringify(clean, null, 2) + '\n');
  return clean;
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'library';

function normalizeSource(s: Partial<Source>): Source {
  const name = (s.name || path.basename(s.path || '') || 'Library').trim();
  return {
    id: s.id?.trim() || slug(name),
    name,
    path: (s.path || '').trim(),
    madeForKids: !!s.madeForKids,
    syntheticMedia: !!s.syntheticMedia,
    language: s.language || 'en',
  };
}

export const resolveSource = (s: Source): SourceStatus => {
  const resolved = path.resolve(WORKSPACE_DIR, s.path);
  let exists = false;
  try {
    exists = fs.statSync(resolved).isDirectory();
  } catch {}
  return { ...s, resolved, exists };
};
