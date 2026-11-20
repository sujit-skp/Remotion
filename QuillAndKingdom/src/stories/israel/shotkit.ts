// Helpers for writing the shot lists: word times, zoom by latitude span, the maps' metadata, places.
import { beats, words, LD, VL, OV, WE, ME, PL, zLat } from "./kit";

export { LD, VL, OV, WE, ME, PL, zLat };
/** Absolute voice time (s) of word `w` of beat `b` — for map layers that appear on a word. */
export const wt = (b: number, w = 0) => words[beats[b].w0 + w][0];
