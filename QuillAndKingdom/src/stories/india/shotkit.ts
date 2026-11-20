// Helpers for writing the shot lists: word times, zoom by latitude span, the maps' metadata, places.
import { beats, words, SU, NW, GA, BA, KA, KH, WO, PL, LOC, zLat } from "./kit";

export { SU, NW, GA, BA, KA, KH, WO, PL, LOC, zLat };
/** Absolute voice time (s) of word `w` of beat `b` — for map layers that appear on a word. */
export const wt = (b: number, w = 0) => words[beats[b].w0 + w][0];

// colours used across the film's maps
export const C = {
  saffron: "rgba(240,138,36,0.42)",
  green: "rgba(63,154,106,0.42)",
  blue: "rgba(37,82,196,0.42)",
  red: "rgba(220,59,51,0.38)",
  gold: "rgba(247,189,47,0.38)",
  purple: "rgba(122,58,138,0.38)",
  grey: "rgba(120,140,170,0.35)",
  hatch: "rgba(220,59,51,0.5)",
  edge: "#ffe08a",
};
