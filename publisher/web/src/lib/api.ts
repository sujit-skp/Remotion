import type { Account, AuthStatus, FacebookUploadRequest, TikTokCreatorInfo, TikTokUploadRequest, ImportRequest, InstagramUploadRequest, ImportResult, Library, PickedFile, QuotaInfo, Settings, UploadJob, UploadRequest } from '../../../shared/types.ts';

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
  authStatus: () => call<AuthStatus>('GET', '/api/auth/status'),
  accounts: () => call<Account[]>('GET', '/api/accounts'),
  refreshAccount: (id: string) => call<Account>('POST', `/api/accounts/${encodeURIComponent(id)}/refresh`),
  disconnect: (id: string) => call<{ ok: true }>('DELETE', `/api/accounts/${encodeURIComponent(id)}`),
  uploads: () => call<UploadJob[]>('GET', '/api/uploads'),
  quota: () => call<QuotaInfo>('GET', '/api/quota'),
  startUpload: (req: UploadRequest) => call<UploadJob>('POST', '/api/uploads', req),
  startInstagram: (req: InstagramUploadRequest) => call<UploadJob>('POST', '/api/uploads/instagram', req),
  startFacebook: (req: FacebookUploadRequest) => call<UploadJob>('POST', '/api/uploads/facebook', req),
  startTikTok: (req: TikTokUploadRequest) => call<UploadJob>('POST', '/api/uploads/tiktok', req),
  tiktokCreator: (accountId: string) => call<TikTokCreatorInfo>('GET', `/api/tiktok/creator/${encodeURIComponent(accountId)}`),
  prepareInstagram: (storyId: string, videoId: string, coverToken: string | null) => call<{ folder: string; video: string; cover: string | null }>('POST', '/api/instagram/prepare', { storyId, videoId, coverToken }),
  recordInstagramScheduled: (body: { storyId: string; videoId: string; accountId: string; caption: string; publishAt: string; sharedToFacebook?: boolean }) => call<UploadJob>('POST', '/api/instagram/scheduled', body),
  cancelUpload: (id: string) => call<{ ok: true }>('POST', `/api/uploads/${id}/cancel`),
  retryUpload: (id: string) => call<{ ok: true }>('POST', `/api/uploads/${id}/retry`),
  removeUpload: (id: string) => call<{ ok: true }>('DELETE', `/api/uploads/${id}`),
  reveal: (token: string) => call<{ ok: true }>('POST', '/api/reveal', { token }),
};

export const fileUrl = (token: string) => `/api/file/${token}`;
/** A small (≤ 640 px) JPG of a library image, for cards and pickers; fileUrl for the original. */
export const previewUrl = (token: string) => `/api/preview/${token}`;
export const posterUrl = (videoId: string) => `/api/poster/${videoId}`;
export const pickedUrl = (token: string) => `/api/picked/${token}`;

/** Full-page navigation to Google's sign-in; it comes back to #/connections. */
export const connectYouTube = () => (location.href = '/api/auth/youtube/start');
export const connectInstagram = () => (location.href = '/api/auth/instagram/start');
export const connectFacebook = () => (location.href = '/api/auth/facebook/start');
export const connectTikTok = () => (location.href = '/api/auth/tiktok/start');
