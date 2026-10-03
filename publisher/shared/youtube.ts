// YouTube's limits and the checks run on every video, in the library and live in the upload panel.
import type { Check, Probe, YouTubeMeta } from './types.ts';

export const LIMITS = {
  title: 100,
  titleSearch: 60,
  description: 5000,
  tags: 500,
  hashtags: 15,
  thumbnailBytes: 50 * 1024 * 1024,
  shortSeconds: 180,
} as const;

/** YouTube video categories (snippet.categoryId). */
export const CATEGORIES: Record<string, string> = {
  '1': 'Film & Animation',
  '2': 'Autos & Vehicles',
  '10': 'Music',
  '15': 'Pets & Animals',
  '17': 'Sports',
  '19': 'Travel & Events',
  '20': 'Gaming',
  '22': 'People & Blogs',
  '23': 'Comedy',
  '24': 'Entertainment',
  '25': 'News & Politics',
  '26': 'Howto & Style',
  '27': 'Education',
  '28': 'Science & Technology',
  '29': 'Nonprofits & Activism',
};

export const categoryId = (nameOrId: string | undefined, fallback = '27') => {
  if (!nameOrId) return fallback;
  if (CATEGORIES[nameOrId]) return nameOrId;
  const hit = Object.entries(CATEGORIES).find(([, n]) => n.toLowerCase() === nameOrId.trim().toLowerCase());
  return hit ? hit[0] : fallback;
};

export const LANGUAGES: Record<string, string> = { en: 'English', hi: 'Hindi', es: 'Spanish', pt: 'Portuguese', fr: 'French', de: 'German' };

export const chars = (s: string) => [...s].length;

/** YouTube counts each tag, +2 for the quotes around a tag with spaces, +1 per comma between tags. */
export const tagsLength = (tags: string[]) => tags.reduce((n, t) => n + chars(t) + (/\s/.test(t) ? 2 : 0), 0) + Math.max(0, tags.length - 1);

export const hashtagCount = (text: string) => (text.match(/(^|\s)#[\p{L}\p{N}_]+/gu) || []).length;

export function titleChecks(title: string): Check[] {
  const n = chars(title.trim());
  const out: Check[] = [];
  if (!n) out.push({ level: 'error', field: 'title', text: 'Title is empty' });
  else if (n > LIMITS.title) out.push({ level: 'error', field: 'title', text: `Title is ${n} characters; YouTube allows ${LIMITS.title}` });
  else if (n > LIMITS.titleSearch) out.push({ level: 'warn', field: 'title', text: `Title is over ${LIMITS.titleSearch} characters and may be cut off in search` });
  if (/[<>]/.test(title)) out.push({ level: 'error', field: 'title', text: 'YouTube does not allow < or > in titles' });
  return out;
}

export function descriptionChecks(text: string): Check[] {
  const out: Check[] = [];
  const n = chars(text);
  if (n > LIMITS.description) out.push({ level: 'error', field: 'description', text: `Description is ${n} characters; YouTube allows ${LIMITS.description}` });
  if (/[<>]/.test(text)) out.push({ level: 'error', field: 'description', text: 'YouTube does not allow < or > in descriptions' });
  const tags = hashtagCount(text);
  if (tags > LIMITS.hashtags) out.push({ level: 'error', field: 'description', text: `${tags} hashtags: with more than ${LIMITS.hashtags}, YouTube ignores all of them` });
  return out;
}

export function tagChecks(tags: string[]): Check[] {
  const n = tagsLength(tags);
  return n > LIMITS.tags ? [{ level: 'error', field: 'tags', text: `Tags are ${n} characters as YouTube counts them; the limit is ${LIMITS.tags}` }] : [];
}

/** Every check for one video and its metadata. */
export function videoChecks(meta: YouTubeMeta | null, probe: Probe | null, isShort: boolean): Check[] {
  const out: Check[] = [];
  if (!probe) out.push({ level: 'error', field: 'file', text: 'Could not read the video (still rendering or damaged?)' });
  else if (isShort) {
    if (probe.width >= probe.height) out.push({ level: 'error', field: 'format', text: 'Not vertical, so YouTube will not treat it as a Short' });
    if (probe.duration > LIMITS.shortSeconds) out.push({ level: 'error', field: 'format', text: 'Longer than 3 minutes, so it will not be a Short' });
  }
  if (!meta) return out;
  out.push(...titleChecks(meta.title), ...descriptionChecks(meta.description), ...tagChecks(meta.tags));
  if (meta.thumbnail && meta.thumbnail.size > LIMITS.thumbnailBytes) out.push({ level: 'error', field: 'thumbnail', text: 'Thumbnail is over 50 MB' });
  if (!isShort && !meta.thumbnail) out.push({ level: 'warn', field: 'thumbnail', text: 'No thumbnail found in thumbnails/' });
  if (!meta.description.trim()) out.push({ level: 'warn', field: 'description', text: 'Description is empty' });
  return out;
}

export const worstLevel = (checks: Check[]) => (checks.some((c) => c.level === 'error') ? 'error' : checks.some((c) => c.level === 'warn') ? 'warn' : 'ok');
