// Shared character palette + outline helpers (from Story 8).
// Colours for "The Ant and the Grasshopper: 100 Golden Berries" (story 8).
// Characters follow the user's reference images (Stories/8 TheAntAndTheGrasshopper/RefCharImgaes/), a touch brighter.
// Helpers (blend, ink, blink, TITLE_FONT) come from the Pumpkin theme.
export * from "../Pumpkin/theme";
import { blend, ink } from "../Pumpkin/theme";

export const A = {
  // Milo the ant (ref 2.png)
  ant: "#e8703a",
  antBand: "#cc5a2c",
  antBlush: "#d4543a",
  iris: "#5c2112",
  neckerchief: "#5cb8f2",
  basket: "#d9ad5a",
  basketWeave: "#a87a32",
  wheat: "#ffc93a",
  // Sunny the grasshopper (ref 1.png)
  hopper: "#a9d23f",
  hopperBelly: "#cce36f",
  hopperThigh: "#86b53a",
  hopperRing: "#e4f2b8",
  hopperIris: "#2f5418",
  scarf: "#ffc93a",
  fiddle: "#d98a3e",
  fiddleDark: "#8a4a1e",
  bow: "#9a5226",
  // Queen Rosie the bee (ref 3.png)
  bee: "#ffb52e",
  beeStripe: "#5e3418",
  beeLimb: "#2e1a0e",
  wing: "#cfe8fb",
  wingLine: "#8fb8dc",
  honey: "#f5a623",
  dipper: "#c98a4a",
  crown: "#ffd84a",
  // Bramble the squirrel (ref 4.png)
  squirrel: "#cc5a26",
  squirrelTail: "#a8421c",
  squirrelCream: "#fde2c0",
  frames: "#4a1a0e",
  // Pebble the turtle (ref 5.png)
  turtle: "#8fe0b8",
  plastron: "#cfd06a",
  shell: "#8a9a34",
  shellSpot: "#c9c25a",
  beanie: "#ff9fb2",
  beanieLine: "#e0707f",
  pompom: "#fde6c8",
  nail: "#f5f5a8",
  // Ollie the owl (ref 6.png)
  owl: "#b8682e",
  owlCream: "#f8ead0",
  owlBrow: "#ffffff",
  beak: "#ffbc1f",
  bowtie: "#e03a3a",
  owlFeet: "#ffaa3a",
  // shared
  white: "#ffffff",
  blush: "#ff8f8f",
  berry: "#ffc21f",
  berryGlow: "#fff3b0",
};

/** Self-coloured outline in the refs' manner: a deep shade of the fill (refs use one dark line per character). */
export const ln = (fill: string, w: number) => {
  const n = parseInt(fill.slice(1), 16);
  const lo = Math.min(n >> 16, (n >> 8) & 255, n & 255);
  return {
    stroke: lo > 215 ? blend(fill, "#5a3a20", 0.62) : ink(fill, 0.4),
    strokeWidth: w,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
  };
};
