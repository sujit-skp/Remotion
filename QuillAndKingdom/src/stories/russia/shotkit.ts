// Helpers for writing the shot lists: word times, zoom by latitude span, the maps' metadata.
import { beats, words, kit, OV, RV, PC, zLat } from "./kit";

export { OV, RV, PC, zLat };
/** Absolute voice time (s) of word `w` of beat `b` — for map layers that appear on a word. */
export const wt = (b: number, w = 0) => words[beats[b].w0 + w][0];
export const NL = kit.regions.netherlands;
