// Helpers for writing the shot lists: word times, zoom by latitude span, the maps' metadata, places.
import { beats, words, WO, PA, AS, JP, KA, PL, YEARS, zLat } from "./kit";

export { WO, PA, AS, JP, KA, PL, YEARS, zLat };
/** Absolute voice time (s) of word `w` of beat `b` — for map layers that appear on a word. */
export const wt = (b: number, w = 0) => words[beats[b].w0 + w][0];

// colours used across the film's maps
export const C = {
  red: "rgba(220,59,51,0.42)",
  blue: "rgba(37,82,196,0.42)",
  gold: "rgba(247,189,47,0.4)",
  green: "rgba(63,154,106,0.42)",
  grey: "rgba(120,140,170,0.35)",
  purple: "rgba(122,58,138,0.38)",
  edge: "#ffe08a",
};

/** Samurai, villagers and Americans of 1853 (Person props). */
export const SAMURAI = { hat: "chonmage" as const, coat: "#3b4a6b" };
export const FISHER = { hat: "kasa" as const, coat: "#6b7f8f", legs: "#3a4652" };
