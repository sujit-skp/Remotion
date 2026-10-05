// Voiceover timings (built by tools/cast.mjs from "Stories/3 save water for kids/Story Script.txt").
// Every scene is timed off these lines and words, so a regenerated voiceover re-syncs the whole film.
import vo from "../../Stories/3 save water for kids/voiceover.json";
import { FPS } from "../GaneshRace/theme";
import { GROUPS, Name } from "./names";

export interface Word {
  readonly w: string;
  readonly s: number;
  readonly e: number;
}
export interface Line {
  readonly id: number;
  readonly section: number;
  readonly speaker: string;
  readonly style: string | null;
  readonly text: string;
  readonly start: number;
  readonly end: number;
  readonly words: Word[];
}

export const LINES: Line[] = vo.lines;
export const SECTIONS: { n: number; title: string; start: number; end: number }[] = vo.sections;
export const VO_DURATION = vo.duration;
export const DURATION_FRAMES = Math.ceil(VO_DURATION * FPS);

export type { Name } from "./names";
export { ALL_NAMES } from "./names";
const speakersOf = (l: Line): string[] => GROUPS[l.speaker] ?? [l.speaker];

// A line by id. `who` guards against the script drifting out of step with the code.
// Scene code uses the ORIGINAL line numbers (lines.txt before 2026-10-06). The hook's first line ("Shhh… listen…") was
// removed from the script, so every voiceover line now sits one place earlier: old id n → LINES[n - 1].
export const REMOVED_BEFORE = 1;
export const L = (id: number, who?: string): Line => {
  const l = LINES[id - REMOVED_BEFORE];
  if (!l || (who && l.speaker !== who)) throw new Error(`voiceover line ${id} is not ${who} (got ${l?.speaker}: ${l?.text})`);
  return l;
};
const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, ""); // apostrophes ignored: "Don't" = "dont"
// Start time of the nth occurrence of `word` in line `id`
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
export const isSpeaking = (name: Name, t: number) => {
  const l = lineAt(t);
  return !!l && speakersOf(l).includes(name);
};
export const speakingLine = (name: Name, t: number) => {
  const l = lineAt(t);
  return l && speakersOf(l).includes(name) ? l : undefined;
};

// Mouth opening 0..1 for lip-sync: opens and closes about once per syllable while a word is spoken
export const talk = (name: Name, t: number): number => {
  const l = speakingLine(name, t);
  if (!l) return 0;
  const w = l.words.length ? l.words.find((x) => t >= x.s - 0.02 && t <= x.e + 0.04) : { w: "mmm", s: l.start, e: l.end };
  if (!w) return 0;
  const syll = Math.max(1, clean(w.w).match(/[aeiouy]+/g)?.length ?? 1);
  const u = Math.min(1, Math.max(0, (t - w.s) / Math.max(0.05, w.e - w.s)));
  const v = Math.abs(Math.sin(u * Math.PI * syll));
  return 0.25 + 0.75 * v;
};
