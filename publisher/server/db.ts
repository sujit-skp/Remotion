// SQLite through Node's built-in driver (no native packages to compile).
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { DATA_DIR } from './paths.ts';

export const db = new DatabaseSync(path.join(DATA_DIR, 'publisher.db'));

db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS probes (
    path     TEXT PRIMARY KEY,
    size     INTEGER NOT NULL,
    modified INTEGER NOT NULL,
    data     TEXT
  );
`);
