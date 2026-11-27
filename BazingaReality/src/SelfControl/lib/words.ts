// Story 14 (SelfControl) copy of src/Detach/lib — stories never import another story's folder.
// Story 13 (Detach) copy of src/Overthink/lib — stories never import another story's folder.
// Story 12 (Overthink) copy of src/NoSleep/lib — stories never import another story's folder.
// Word timings from the Azure voiceover (exact) — Story 10 (copied from Story 09). Copied from src/Brainwash/lib/words.ts; voiceover.json is a hard link of the story's.
import data from "./voiceover.json";

export interface Word {
  readonly word: string;
  readonly start: number;
  readonly end: number;
}

export const WORDS: readonly Word[] = (data as { words: Word[] }).words;

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’'`]/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

const TOKENS: readonly { readonly t: string; readonly i: number }[] = WORDS.flatMap((w, i) =>
  norm(w.word).map((t) => ({ t, i }))
);

const cache = new Map<string, readonly [number, number]>();

const find = (phrase: string, after: number): readonly [number, number] => {
  const key = `${phrase}@${after}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const want = norm(phrase);
  if (want.length === 0) throw new Error(`words: empty phrase "${phrase}"`);
  for (let k = 0; k + want.length <= TOKENS.length; k++) {
    if (WORDS[TOKENS[k].i].start < after - 1e-4) continue;
    let ok = true;
    for (let j = 0; j < want.length; j++) {
      if (TOKENS[k + j].t !== want[j]) {
        ok = false;
        break;
      }
    }
    if (ok) {
      const res = [WORDS[TOKENS[k].i].start, WORDS[TOKENS[k + want.length - 1].i].end] as const;
      cache.set(key, res);
      return res;
    }
  }
  throw new Error(`words: phrase "${phrase}" not found at/after ${after}s in voiceover`);
};

export const at = (phrase: string, after = 0): number => find(phrase, after)[0];
export const endOf = (phrase: string, after = 0): number => find(phrase, after)[1];
export const windowOf = (phrase: string, after = 0): readonly [number, number] => find(phrase, after);
