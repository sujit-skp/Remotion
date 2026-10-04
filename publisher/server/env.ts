// Loads KEY=value lines from .env files into process.env (existing variables win).
// Looked up in the app folder first, then the folder that holds it (the Remotion repo's .env).
import fs from 'node:fs';
import path from 'node:path';
import { APP_DIR, WORKSPACE_DIR } from './paths.ts';

for (const file of [path.join(APP_DIR, '.env'), path.join(WORKSPACE_DIR, '.env')]) {
  let text: string;
  try {
    text = fs.readFileSync(file, 'utf8');
  } catch {
    continue;
  }
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!m || line.trim().startsWith('#')) continue;
    const value = m[2].replace(/^(['"])(.*)\1$/, '$2');
    if (process.env[m[1]] === undefined) process.env[m[1]] = value;
  }
}

export const env = (name: string) => process.env[name]?.trim() || '';
