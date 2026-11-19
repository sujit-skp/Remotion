// v2 pre-render check: every scene's shooting-star windows, part ends, and overlaps (must be 0).
// Run: npx tsx src/ScamV2/print-stars.tsx
import * as hook from "./hook";
import * as p1 from "./part1/ch1";
import * as p2 from "./part2/ch1b";
import * as p3 from "./part3/ch2";
import * as p4 from "./part4/ch3";
import * as p5 from "./part5/ch3b";
import * as p6 from "./part6/ch4b";
import * as p7 from "./part7/ch5";
import * as p8 from "./part8/ch6";
import * as p9 from "./part9/ch7";
import * as p10 from "./part10/ch8";
import * as p11 from "./part11/ch8b";
import type { SparkWin } from "./lib/neonFx";

const mods: Record<string, Record<string, unknown>> = { hook, p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11 };
const all: (SparkWin & { k: string })[] = [];
for (const [m, mod] of Object.entries(mods))
  for (const [k, v] of Object.entries(mod))
    if (k.endsWith("_STARS") && Array.isArray(v)) for (const w of v as SparkWin[]) all.push({ ...w, k: `${m}.${k}` });
all.sort((a, b) => a.s - b.s);
for (const w of all) console.log(`${w.k.padEnd(16)} ${w.id.padEnd(11)} ${w.s.toFixed(2)}–${w.e.toFixed(2)}  (${(w.e - w.s).toFixed(1)} s)`);
let bad = 0;
for (let i = 1; i < all.length; i++) if (all[i].s < all[i - 1].e) { bad++; console.log("OVERLAP", all[i - 1], all[i]); }
console.log(`PART1_END=${p1.PART1_END.toFixed(3)} PART2_END=${p2.PART2_END.toFixed(3)} PART3_END=${p3.PART3_END.toFixed(3)} PART4_END=${p4.PART4_END.toFixed(3)} PART5_END=${p5.PART5_END.toFixed(3)} PART6_END=${p6.PART6_END.toFixed(3)} PART7_END=${p7.PART7_END.toFixed(3)} PART8_END=${p8.PART8_END.toFixed(3)} PART9_END=${p9.PART9_END.toFixed(3)} PART10_END=${p10.PART10_END.toFixed(3)} FILM_END=${p11.FILM_END.toFixed(3)} windows=${all.length} overlaps=${bad}`);
