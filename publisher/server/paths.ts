import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const APP_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
/** Relative library paths in settings resolve against the folder that holds the app (the Remotion repo). */
export const WORKSPACE_DIR = path.resolve(APP_DIR, '..');
/** Local state: settings, cache database, posters. Never committed. */
export const DATA_DIR = path.join(APP_DIR, 'data');
export const POSTER_DIR = path.join(DATA_DIR, 'posters');
export const WEB_DIR = path.join(APP_DIR, 'dist', 'web');

fs.mkdirSync(POSTER_DIR, { recursive: true });

/** True when `child` is `parent` or inside it (case-insensitive on Windows). */
export const isInside = (parent: string, child: string) => {
  const rel = path.relative(parent, child);
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
};
