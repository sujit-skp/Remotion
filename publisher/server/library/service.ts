// Holds the current library: scans at startup, rescans when files in the library folders change,
// and tells connected browsers about progress.
import fs from 'node:fs';
import path from 'node:path';
import { EventEmitter } from 'node:events';
import type { Library, ScanEvent, SourceStatus } from '../../shared/types.ts';
import { loadSettings, resolveSource } from '../settings.ts';
import { PACKAGE_FILE, SKIP_DIRS, VIDEO_RE, scanLibrary } from './scan.ts';

const RELEVANT = (rel: string) => {
  const segs = rel.split(/[\\/]/);
  if (segs.some((s) => SKIP_DIRS.has(s.toLowerCase()))) return false;
  const name = segs[segs.length - 1];
  return VIDEO_RE.test(name) || name === PACKAGE_FILE || /\.srt$/i.test(name) || segs.some((s) => s.toLowerCase() === 'thumbnails') || !path.extname(name);
};

class LibraryService extends EventEmitter {
  library: Library = { scannedAt: null, scanMs: 0, sources: [], stories: [] };
  scanning = false;
  private pending: string | null = null;
  private watchers: fs.FSWatcher[] = [];
  private timer: NodeJS.Timeout | null = null;

  sources(): SourceStatus[] {
    return loadSettings().sources.map(resolveSource);
  }

  /** Allowed roots for file tokens: every existing library folder. */
  roots(): string[] {
    return this.library.sources.filter((s) => s.exists).map((s) => s.resolved);
  }

  private send(e: ScanEvent) {
    this.emit('event', e);
  }

  async scan(reason: string): Promise<Library> {
    if (this.scanning) {
      this.pending = reason; // run once more after the current scan
      return this.library;
    }
    this.scanning = true;
    this.send({ type: 'scan-start', reason });
    try {
      const sources = this.sources();
      let last = 0;
      this.library = await scanLibrary(sources, (done, total) => {
        if (Date.now() - last > 150 || done === total) {
          last = Date.now();
          this.send({ type: 'scan-progress', done, total });
        }
      });
      const videos = this.library.stories.reduce((n, s) => n + s.videos.length, 0);
      this.send({ type: 'scan-done', scannedAt: this.library.scannedAt!, videos, ms: this.library.scanMs });
      console.log(`Scanned ${videos} videos in ${this.library.stories.length} folders (${this.library.scanMs} ms, ${reason})`);
    } catch (e) {
      this.send({ type: 'scan-error', message: (e as Error).message });
      console.error('Scan failed:', e);
    } finally {
      this.scanning = false;
    }
    if (this.pending) {
      const r = this.pending;
      this.pending = null;
      return this.scan(r);
    }
    return this.library;
  }

  /** Watches every library folder and rescans 2 s after the last relevant change (renders write in bursts). */
  watch() {
    this.watchers.forEach((w) => w.close());
    this.watchers = [];
    for (const s of this.sources().filter((x) => x.exists)) {
      try {
        const w = fs.watch(s.resolved, { recursive: true }, (_ev, file) => {
          if (!file || !RELEVANT(file.toString())) return;
          if (process.env.DEBUG_WATCH) console.log(`[watch] ${_ev} ${s.name}/${file}`);
          if (this.timer) clearTimeout(this.timer);
          this.timer = setTimeout(() => this.scan('files changed'), 2000);
        });
        w.on('error', () => {});
        this.watchers.push(w);
      } catch (e) {
        console.warn(`Cannot watch ${s.resolved}: ${(e as Error).message}`);
      }
    }
  }
}

export const library = new LibraryService();
