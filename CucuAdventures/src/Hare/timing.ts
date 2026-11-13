// Voiceover timings (built by tools/cast.mjs from "Stories/9 TheTortoiseAndTheHare/Story Script.txt").
// Every shot is timed off these lines and words, so a regenerated voiceover re-syncs the film.
import vo from "../../Stories/9 TheTortoiseAndTheHare/voiceover.json";

export const FPS = 30;
export interface Word {
  readonly w: string;
  readonly s: number;
  readonly e: number;
}
export interface Line {
  readonly id: number;
  readonly speaker: string;
  readonly style?: string | null;
  readonly text: string;
  readonly start: number;
  readonly end: number;
  readonly words: Word[];
}
export const LINES: Line[] = vo.lines as Line[];
export const VO_DURATION: number = vo.duration;
export const SECTIONS = vo.sections as { n: number; title: string; start: number; end?: number }[];

const GROUPS: Record<string, string[]> = { ALL: ["ROSIE", "BRAMBLE", "OLLIE"] };

/** Mouth opening 0..1 for `who` at `now`: opens and closes with each spoken word (0 when silent). */
export const talkOf = (now: number, who: string): number => {
  for (const l of LINES) {
    if (now < l.start || now > l.end) continue;
    if (!(GROUPS[l.speaker] ?? [l.speaker]).includes(who)) continue;
    for (const w of l.words) if (now >= w.s && now <= w.e) return 0.35 + 0.55 * Math.abs(Math.sin((now - w.s) * 17));
  }
  return 0;
};

const clean = (s: string) => s.toLowerCase().replace(/[^a-z']/g, "");
/** Start of the nth `word` in line `id` (for actions and cuts on a spoken word). */
export const wordAt = (id: number, word: string, nth = 1): number => {
  const l = LINES[id];
  let n = 0;
  for (const w of l.words) if (clean(w.w) === clean(word) && ++n === nth) return w.s;
  throw new Error(`"${word}" #${nth} not in line ${id}: ${l.text}`);
};
export const lineAt = (id: number): number => LINES[id].start;
export const lineEnd = (id: number): number => LINES[id].end;
/** Midpoint of the gap before section n (where a part may start). */
export const sectionCut = (n: number): number => {
  const first = LINES.find((l) => SECTIONS.find((s) => s.n === n) && l.start >= (SECTIONS.find((s) => s.n === n)?.start ?? 0));
  const i = first ? LINES.indexOf(first) : 0;
  return i > 0 ? (LINES[i - 1].end + LINES[i].start) / 2 : 0;
};
/** Midpoint of the gap before line `id` (a clean place to end a part). */
export const gapBefore = (id: number): number => (LINES[id - 1].end + LINES[id].start) / 2;
