// Helpers for writing the shot lists: word times, zoom by latitude span, the maps' metadata, places.
import { beats, words, WO, BE, AT, EU, PA, EA, NA, US, EA_US, CA, CO, PL, YEARS, zLat } from "./kit";

export { WO, BE, AT, EU, PA, EA, NA, US, EA_US, CA, CO, PL, YEARS, zLat };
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

/** Merge chapter shots with extra shots (shots/extras.ts) in time order (stable for equal starts). */
import type { Shot } from "../../kit/film";
export const byTime = (shots: Shot[]) => {
  const key = (s: Shot) => (s.at !== undefined ? s.at : words[beats[s.b].w0 + (s.w ?? 0)][0]);
  return shots.map((s, i) => ({ s, i, k: key(s) })).sort((a, b) => a.k - b.k || a.i - b.i).map((x) => x.s);
};
