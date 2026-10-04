import { useCallback, useEffect, useMemo, useState } from 'react';
import type { UploadJob } from '../../../shared/types.ts';
import { api } from './api.ts';

export const ACTIVE: UploadJob['status'][] = ['queued', 'uploading', 'finishing'];
export const uploadKey = (platform: UploadJob['platform'], path: string) => `${platform}:${path.toLowerCase()}`;

/** All uploads, kept live through the server's event stream (progress arrives after every 8 MB chunk). */
export function useUploads() {
  const [jobs, setJobs] = useState<UploadJob[]>([]);

  const load = useCallback(() => api.uploads().then(setJobs, () => {}), []);

  useEffect(() => {
    void load();
    const es = new EventSource('/api/events');
    es.onmessage = (m) => {
      const e = JSON.parse(m.data) as { type: string; job?: UploadJob; id?: string };
      if (e.type === 'upload' && e.job) {
        const job = e.job;
        setJobs((list) => (list.some((j) => j.id === job.id) ? list.map((j) => (j.id === job.id ? job : j)) : [job, ...list]));
      } else if (e.type === 'upload-removed') setJobs((list) => list.filter((j) => j.id !== e.id));
    };
    es.onerror = () => setTimeout(() => void load(), 2000);
    return () => es.close();
  }, [load]);

  /** Latest upload per platform and video file: key = uploadKey(platform, path). */
  const byPath = useMemo(() => {
    const m = new Map<string, UploadJob>();
    for (const j of jobs) {
      const k = uploadKey(j.platform, j.videoPath);
      if (!m.has(k) || m.get(k)!.createdAt < j.createdAt) m.set(k, j);
    }
    return m;
  }, [jobs]);

  const active = jobs.filter((j) => ACTIVE.includes(j.status)).length;
  return { jobs, byPath, active, reload: load };
}

export type Uploads = ReturnType<typeof useUploads>;
