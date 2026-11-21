// Word timings of the v2 voiceover (Azure, exact). voiceover.json is a HARD LINK of
// Stories/03 How To Trick Your Brain/voiceover.json (re-link with `ln -f` if the voiceover is regenerated).
//
// Time beats on words, never on hand-typed numbers:
//   at("trick number one")          -> start of "Trick" (167.56)
//   at("cake", 105)                 -> first "cake" starting at/after 105 s
//   endOf("for the tenth time")     -> end of "time."
// Matching ignores case and punctuation; hyphenated words split ("Two-Minute" = "two minute"),
// apostrophes are dropped ("you've" = "youve"). A phrase that is not found throws, so typos fail loudly.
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

// One entry per normalised sub-token (a hyphenated word gives several entries with the word's times)
const TOKENS: readonly { readonly t: string; readonly i: number }[] = WORDS.flatMap((w, i) => norm(w.word).map((t) => ({ t, i })));

const cache = new Map<string, readonly [number, number]>();

const find = (phrase: string, after: number): readonly [number, number] => {
  const key = `${phrase}@${after}`;
  const hit = cache.get(key);
  if (hit) {
    return hit;
  }
  const want = norm(phrase);
  if (want.length === 0) {
    throw new Error(`words: empty phrase "${phrase}"`);
  }
  for (let k = 0; k + want.length <= TOKENS.length; k++) {
    if (WORDS[TOKENS[k].i].start < after - 1e-6) {
      continue;
    }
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
  throw new Error(`words: phrase "${phrase}" not found at/after ${after}s in the voiceover`);
};

// Start time (s) of the first occurrence of `phrase` whose first word starts at/after `after`
export const at = (phrase: string, after = 0): number => find(phrase, after)[0];

// End time (s) of the last word of that same occurrence
export const endOf = (phrase: string, after = 0): number => find(phrase, after)[1];
