// Helpers for writing the shot lists: word times, zoom by latitude span, the maps' metadata.
import { beats, words, FO, EU, WD, zLat } from "./kit";

export { FO, EU, WD, zLat };
/** Absolute voice time (s) of word `w` of beat `b` — for map layers that appear on a word. */
export const wt = (b: number, w = 0) => words[beats[b].w0 + w][0];
/** Paris (Île de la Cité). */
export const PARIS: [number, number] = [2.35, 48.85];
