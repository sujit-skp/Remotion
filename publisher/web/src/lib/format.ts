import type { Probe } from '../../../shared/types.ts';

export const fmtBytes = (b: number) =>
  b >= 1e9 ? `${(b / 1e9).toFixed(2)} GB` : b >= 1e6 ? `${(b / 1e6).toFixed(b >= 1e8 ? 0 : 1)} MB` : `${Math.max(1, Math.round(b / 1e3))} KB`;

export const fmtDuration = (s: number) => {
  const t = Math.round(s);
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const sec = String(t % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
};

/** "4K", "1080p", "720p"… from the shorter side. */
export const fmtResolution = (p: Probe) => {
  const short = Math.min(p.width, p.height);
  return short >= 2160 ? '4K' : short >= 1440 ? '1440p' : short >= 1080 ? '1080p' : short >= 720 ? '720p' : `${short}p`;
};

export const fmtAgo = (iso: string | null) => {
  if (!iso) return 'never';
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 45) return 'just now';
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} h ago`;
  return new Date(iso).toLocaleDateString();
};

/** "03 How To Trick Your Brain" -> "How To Trick Your Brain"; "2 The Goose…" -> "The Goose…". */
export const storyName = (folder: string) => folder.replace(/^\d+[\s._-]+/, '').trim() || folder;

/** A colour per library folder, by its position in Settings. */
const SOURCE_COLORS = ['#DB8084', '#6F8CB8', '#3BA57E', '#D19A33', '#9277CF', '#8FA1B1'];
export const sourceColor = (index: number) => SOURCE_COLORS[(index < 0 ? 0 : index) % SOURCE_COLORS.length];

/** "bazinga-reality" -> "Bazinga Reality" */
export const channelName = (id: string) => id.split(/[-_]/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
