// Instagram's limits for Reels published through the API, checked in the panel and on the server.
import type { Check, Probe } from './types.ts';

export const IG_LIMITS = { target: [1900, 2100] as const, caption: 2200, hashtags: 30, mentions: 20, minSeconds: 3, maxSeconds: 15 * 60, postsPerDay: 100 } as const;

export function instagramCaptionChecks(caption: string): Check[] {
  const out: Check[] = [];
  const n = [...caption].length;
  if (n > IG_LIMITS.caption) out.push({ level: 'error', field: 'description', text: `Caption is ${n} characters; Instagram allows ${IG_LIMITS.caption}` });
  const tags = (caption.match(/(^|\s)#[\p{L}\p{N}_]+/gu) || []).length;
  if (tags > IG_LIMITS.hashtags) out.push({ level: 'error', field: 'description', text: `${tags} hashtags; Instagram allows ${IG_LIMITS.hashtags}` });
  const mentions = (caption.match(/(^|\s)@[\w.]+/g) || []).length;
  if (mentions > IG_LIMITS.mentions) out.push({ level: 'error', field: 'description', text: `${mentions} @mentions; Instagram allows ${IG_LIMITS.mentions}` });
  if (!caption.trim()) out.push({ level: 'warn', field: 'description', text: 'The caption is empty' });
  // House rule: use Instagram's space fully (1,900–2,100 of the 2,200 characters).
  else if (n < IG_LIMITS.target[0] || n > IG_LIMITS.target[1]) out.push({ level: 'warn', field: 'description', text: `${n.toLocaleString()} characters; the package rule is ${IG_LIMITS.target[0].toLocaleString()}–${IG_LIMITS.target[1].toLocaleString()}` });
  return out;
}

export function reelChecks(probe: Probe | null): Check[] {
  if (!probe) return [{ level: 'error', field: 'file', text: 'Could not read the video' }];
  const out: Check[] = [];
  if (probe.duration < IG_LIMITS.minSeconds || probe.duration > IG_LIMITS.maxSeconds) out.push({ level: 'error', field: 'format', text: 'Reels must be between 3 seconds and 15 minutes long' });
  if (probe.width >= probe.height) out.push({ level: 'warn', field: 'format', text: 'Not vertical: Instagram shows Reels at 9:16, so this will have bars or be cropped' });
  if (probe.fps && (probe.fps < 23 || probe.fps > 60)) out.push({ level: 'warn', field: 'format', text: `${Math.round(probe.fps)} fps; Instagram expects 23–60 fps` });
  return out;
}
