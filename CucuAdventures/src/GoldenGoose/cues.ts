// Sound-cue helpers shared by every scene's cue list (scenes export S<n>_CUES; sfx.ts gathers them).
// Every sound is a file in the shared library public/sfx/<name>.mp3 (hard links to BazingaReality/public/sfx).
export interface Cue {
  readonly at: number; // seconds in the film
  readonly name: string; // library file name without .mp3
  readonly len?: number; // seconds to play (default 3)
  readonly vol?: number; // 1 = as the file is
}
export const c = (at: number, name: string, len?: number, vol?: number): Cue => ({ at, name, len, vol });
export const each = (times: number[], name: string, len?: number, vol?: number) => times.map((at) => c(at, name, len, vol));
// Rotate through a sound's variants (name, name1, name2 …) so repeats don't sound identical
const turn: Record<string, number> = {};
export const v = (name: string, n: number) => {
  const k = (turn[name] = ((turn[name] ?? -1) + 1) % n);
  return k ? `${name}${k}` : name;
};
