// Voiceover timings (built by tools/cast.mjs from "Stories/7 ThreeLittlePig/Story Script.txt").
// Every shot is timed off these lines and words, so a regenerated voiceover re-syncs the film.
import vo from "../../Stories/7 ThreeLittlePig/voiceover.json";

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

const GROUPS: Record<string, string[]> = { PIGS: ["PIP", "PUDDLES", "PENNY"], "PIP & PUDDLES": ["PIP", "PUDDLES"] };

// Mouth opening 0..1 for `who` at `now`: open/close with each spoken word (0 when silent)
export const talkOf = (now: number, who: string): number => {
  for (const l of LINES) {
    if (now < l.start || now > l.end) continue;
    if (!(GROUPS[l.speaker] ?? [l.speaker]).includes(who)) continue;
    for (const w of l.words) if (now >= w.s && now <= w.e) return 0.35 + 0.55 * Math.abs(Math.sin((now - w.s) * 17));
  }
  return 0;
};

// Start of the nth `word` in line `id` (for cuts on a spoken word)
const clean = (s: string) => s.toLowerCase().replace(/[^a-z']/g, "");
export const wordAt = (id: number, word: string, nth = 1): number => {
  const l = LINES[id];
  let n = 0;
  for (const w of l.words) if (clean(w.w) === clean(word) && ++n === nth) return w.s;
  throw new Error(`"${word}" #${nth} not in line ${id}: ${l.text}`);
};
export const lineAt = (id: number): number => LINES[id].start;
