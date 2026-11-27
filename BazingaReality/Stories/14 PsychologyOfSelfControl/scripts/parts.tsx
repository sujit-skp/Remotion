// Story 14: print the part list (id, start s, frames) — npx tsx "Stories/14 PsychologyOfSelfControl/scripts/parts.tsx"
import { FILM_END, PART_ENDS, SC_COMPS } from "../../../src/SelfControl/compositions";
const edges = [0, ...PART_ENDS, FILM_END];
SC_COMPS.forEach((c, i) => console.log(c.id, i < edges.length - 1 ? edges[i].toFixed(3) : "0", c.frames));
console.log("FILM_END", FILM_END, "sum parts", SC_COMPS.slice(0, -1).reduce((a, c) => a + c.frames, 0));
