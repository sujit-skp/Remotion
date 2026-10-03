import type { ImportRequest, ImportResult, Library, PickedFile, Settings } from '../../../shared/types.ts';

async function call<T>(method: string, url: string, body?: unknown): Promise<T> {
  const res = await fetch(url, {
    method,
    headers: body === undefined ? {} : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error || res.statusText);
  return data as T;
}

export const api = {
  library: () => call<Library & { scanning: boolean }>('GET', '/api/library'),
  rescan: () => call<{ ok: true }>('POST', '/api/library/rescan'),
  settings: () => call<Settings>('GET', '/api/settings'),
  saveSettings: (s: Settings) => call<Settings>('PUT', '/api/settings', s),
  pickFolder: () => call<{ path: string | null }>('POST', '/api/pick-folder'),
  pickFiles: (kind: 'video' | 'image' | 'package', multiple = false) => call<PickedFile[]>('POST', '/api/pick-file', { kind, multiple }),
  importVideo: (req: ImportRequest) => call<ImportResult>('POST', '/api/import', req),
  addThumbnail: (storyId: string, image: string) => call<{ token: string }>('POST', `/api/stories/${storyId}/thumbnail`, { image }),
  reveal: (token: string) => call<{ ok: true }>('POST', '/api/reveal', { token }),
};

export const fileUrl = (token: string) => `/api/file/${token}`;
export const posterUrl = (videoId: string) => `/api/poster/${videoId}`;
export const pickedUrl = (token: string) => `/api/picked/${token}`;
