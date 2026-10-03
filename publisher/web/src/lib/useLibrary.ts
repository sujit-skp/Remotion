import { useCallback, useEffect, useState } from 'react';
import type { Library, ScanEvent } from '../../../shared/types.ts';
import { api } from './api.ts';

export interface ScanState {
  scanning: boolean;
  done: number;
  total: number;
  error: string | null;
}

/** The library, kept fresh: loads once, then reloads whenever the server finishes a scan. */
export function useLibrary() {
  const [library, setLibrary] = useState<Library | null>(null);
  const [scan, setScan] = useState<ScanState>({ scanning: false, done: 0, total: 0, error: null });
  const [loadError, setLoadError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const lib = await api.library();
      setLibrary(lib);
      setScan((s) => ({ ...s, scanning: lib.scanning }));
      setLoadError(null);
    } catch (e) {
      setLoadError((e as Error).message);
    }
  }, []);

  useEffect(() => {
    void load();
    const es = new EventSource('/api/events');
    es.onmessage = (m) => {
      const e = JSON.parse(m.data) as ScanEvent | { type: 'hello'; scanning: boolean };
      if (e.type === 'hello') setScan((s) => ({ ...s, scanning: e.scanning }));
      else if (e.type === 'scan-start') setScan({ scanning: true, done: 0, total: 0, error: null });
      else if (e.type === 'scan-progress') setScan((s) => ({ ...s, scanning: true, done: e.done, total: e.total }));
      else if (e.type === 'scan-done') {
        setScan((s) => ({ ...s, scanning: false }));
        void load();
      } else if (e.type === 'scan-error') setScan((s) => ({ ...s, scanning: false, error: e.message }));
    };
    es.onerror = () => setScan((s) => ({ ...s, scanning: false }));
    return () => es.close();
  }, [load]);

  const rescan = useCallback(() => {
    setScan({ scanning: true, done: 0, total: 0, error: null });
    void api.rescan();
  }, []);

  return { library, scan, loadError, rescan, reload: load };
}
