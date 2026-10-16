// Voiceover timings (built by tools/cast.mjs from "Stories/6 TheLittleGhost/Story Script.txt").
// Every shot is timed off these lines and words, so a regenerated voiceover re-syncs the whole film.
import vo from "../../Stories/6 TheLittleGhost/voiceover.json";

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
export const SECTIONS: { n: number; title: string; start: number; end: number }[] = vo.sections;
export const VO_DURATION: number = vo.duration;
export const DURATION_FRAMES = Math.ceil(VO_DURATION * FPS);

const GROUPS: Record<string, string[]> = {
  PUMPKINS: ["BELLA", "ROUNDY", "PATCH"],
  CHILDREN: ["A CHILD", "KIDS"],
  GHOSTS: ["GHOST ONE", "GHOST TWO", "GHOST THREE"],
};
const speakersOf = (l: Line): string[] => GROUPS[l.speaker] ?? [l.speaker];

// A line by id. `who` guards against the script drifting out of step with the code.
export const L = (id: number, who?: string): Line => {
  const l = LINES[id];
  if (!l || (who && l.speaker !== who)) throw new Error(`voiceover line ${id} is not ${who} (got ${l?.speaker}: ${l?.text})`);
  return l;
};
const clean = (s: string) => s.toLowerCase().replace(/[^a-z']/g, "");
// Start (W) / end (WE) of the nth occurrence of `word` in line `id`
export const W = (id: number, word: string, nth = 0): number => {
  const hits = L(id).words.filter((w) => clean(w.w) === clean(word));
  if (!hits[nth]) throw new Error(`word "${word}" #${nth} not in line ${id}: ${L(id).text}`);
  return hits[nth].s;
};
export const WE = (id: number, word: string, nth = 0): number => {
  const hits = L(id).words.filter((w) => clean(w.w) === clean(word));
  if (!hits[nth]) throw new Error(`word "${word}" #${nth} not in line ${id}`);
  return hits[nth].e;
};
export const S = (n: number) => SECTIONS[n - 1];

export const lineAt = (t: number): Line | undefined => LINES.find((l) => t >= l.start && t <= l.end);
export const speaking = (name: string, t: number) => {
  const l = lineAt(t);
  return !!l && speakersOf(l).includes(name);
};

// Mouth opening 0..1 for lip-sync: opens and closes about once per syllable while a word is spoken
export const talk = (name: string, t: number): number => {
  const l = lineAt(t);
  if (!l || !speakersOf(l).includes(name)) return 0;
  const w = l.words.find((x) => t >= x.s - 0.02 && t <= x.e + 0.04);
  if (!w) return 0;
  const syll = Math.max(1, clean(w.w).match(/[aeiouy]+/g)?.length ?? 1);
  const u = Math.min(1, Math.max(0, (t - w.s) / Math.max(0.05, w.e - w.s)));
  return 0.25 + 0.75 * Math.abs(Math.sin(u * Math.PI * syll));
};

// Review/render parts (≤ 2.5 min, cut on shot changes). Part n runs PARTS[n-1] → PARTS[n]. Grows as parts are built.
export const PARTS = [0, (L(11).end + L(12).start) / 2, SECTIONS[2].start, (L(36).end + L(37).start) / 2, SECTIONS[3].start, (L(54).end + L(55).start) / 2, SECTIONS[4].start, SECTIONS[5].start, (L(93).end + L(94).start) / 2, SECTIONS[6].start, SECTIONS[7].start, vo.duration];
