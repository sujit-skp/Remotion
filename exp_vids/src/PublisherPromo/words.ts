import vo from "./vo.json";

type W = { word: string; start: number; end: number };
const WORDS = (vo as { words: W[] }).words;
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, "");

/** Start time (s) of the first spoken `word` at or after `after` seconds. Throws if it isn't in the voiceover. */
export const at = (word: string, after = 0): number => {
  const w = WORDS.find((x) => x.start >= after - 0.01 && norm(x.word) === norm(word));
  if (!w) throw new Error(`word "${word}" after ${after}s not in vo.json`);
  return w.start;
};

/** Spans of speech (for ducking the music). */
export const SPEECH: [number, number][] = WORDS.map((w) => [w.start, w.end]);
export const VO_END = WORDS[WORDS.length - 1].end;
