// Voiceover timings (built by tools/cast.mjs from "Stories/10 TheTinyMouseWhoSavedtheKing/Story Script.txt").
// Every shot is timed off these lines and words, so a regenerated voiceover re-syncs the film.
import vo from "../../Stories/10 TheTinyMouseWhoSavedtheKing/voiceover.json";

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

/** Mouth opening 0..1 for `who` at `now`: opens and closes with each spoken word (0 when silent). */
export const talkOf = (now: number, who: string): number => {
  for (const l of LINES) {
    if (now < l.start || now > l.end || l.speaker !== who) continue;
    for (const w of l.words) if (now >= w.s && now <= w.e) return 0.35 + 0.55 * Math.abs(Math.sin((now - w.s) * 17));
  }
  return 0;
};

const clean = (s: string) => s.toLowerCase().replace(/[^a-z']/g, "");
/** Start of the nth `word` in line `id`. */
export const wordAt = (id: number, word: string, nth = 1): number => {
  const l = LINES[id];
  let n = 0;
  for (const w of l.words) if (clean(w.w) === clean(word) && ++n === nth) return w.s;
  throw new Error(`"${word}" #${nth} not in line ${id}: ${l.text}`);
};
export const lineAt = (id: number): number => LINES[id].start;
export const lineEnd = (id: number): number => LINES[id].end;
/** Midpoint of the gap before line `id`. */
export const gapBefore = (id: number): number => (LINES[id - 1].end + LINES[id].start) / 2;
/** First line whose text contains `s` (lets scenes find their lines by words, not fragile indices). */
export const lineWith = (s: string, after = 0): number => {
  const i = LINES.findIndex((l) => l.id >= after && l.text.includes(s));
  if (i < 0) throw new Error(`no line with "${s}"`);
  return i;
};

/** Short subtitle chunks (≤ 6 words, break after punctuation) from the word timings. */
export type Cue = { s: number; e: number; text: string };
export const CUES: Cue[] = (() => {
  const out: Cue[] = [];
  for (const l of LINES) {
    let cur: Word[] = [];
    const flush = () => {
      if (!cur.length) return;
      out.push({ s: cur[0].s, e: cur[cur.length - 1].e, text: cur.map((w) => w.w).join(" ") });
      cur = [];
    };
    l.words.forEach((w, i) => {
      cur.push(w);
      const next = l.words[i + 1];
      const punct = /[.,!?;:]$/.test(w.w);
      if (cur.length >= 6 || (punct && cur.length >= 3) || !next || next.s - w.e > 0.45) flush();
    });
    flush();
  }
  return out;
})();
