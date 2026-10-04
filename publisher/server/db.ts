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
  -- Connected channels. "tokens" is AES-GCM encrypted (see secrets.ts); "profile" is public channel info as JSON.
  CREATE TABLE IF NOT EXISTS accounts (
    id           TEXT PRIMARY KEY,   -- "<platform>:<channel id>"
    platform     TEXT NOT NULL,
    profile      TEXT NOT NULL,
    tokens       TEXT NOT NULL,
    status       TEXT NOT NULL DEFAULT 'ok',
    connected_at TEXT NOT NULL,
    checked_at   TEXT NOT NULL
  );
  -- Upload queue and history. "request" is the UploadRequest JSON; "session_url" is YouTube's resumable session.
  CREATE TABLE IF NOT EXISTS uploads (
    id          TEXT PRIMARY KEY,
    account_id  TEXT NOT NULL,
    video_path  TEXT NOT NULL,
    story_name  TEXT NOT NULL,
    request     TEXT NOT NULL,
    status      TEXT NOT NULL,
    bytes_sent  INTEGER NOT NULL DEFAULT 0,
    total_bytes INTEGER NOT NULL,
    session_url TEXT,
    youtube_id  TEXT,
    steps       TEXT NOT NULL,
    error       TEXT,
    created_at  TEXT NOT NULL,
    updated_at  TEXT NOT NULL,
    finished_at TEXT
  );
  -- Estimated YouTube API quota units used per Pacific-time day.
  CREATE TABLE IF NOT EXISTS quota (
    day   TEXT PRIMARY KEY,
    units INTEGER NOT NULL
  );
`);
