// Print the rotated SFX cues of a time window (for the SFX-below-voice loudness check). From BazingaReality/:
//   npx tsx "Stories/08 WhyBeingToAwareHurts/scripts/list-cues.tsx" <start s> <end s>
import { CH1_SFX } from "../../../src/Aware/part1/ch1";
import { CH2_SFX } from "../../../src/Aware/part2/ch2";
import { CH3_SFX } from "../../../src/Aware/part3/ch3";
import { CH4_SFX } from "../../../src/Aware/part4/ch4";
import { CH5_SFX } from "../../../src/Aware/part5/ch5";
import { CH6_SFX } from "../../../src/Aware/part6/ch6";
import { CH7_SFX } from "../../../src/Aware/part7/ch7";
import { CH8_SFX } from "../../../src/Aware/part8/ch8";
import { CH9_SFX } from "../../../src/Aware/part9/ch9";
import { CH10_SFX } from "../../../src/Aware/part10/ch10";
import { CH11_SFX } from "../../../src/Aware/part11/ch11";
import { HOOK_SFX } from "../../../src/Aware/hook";
import { rotate08 } from "../../../src/Aware/sfx";

const [a, b] = process.argv.slice(2).map(Number);
for (const c of rotate08([...HOOK_SFX, ...CH1_SFX, ...CH2_SFX, ...CH3_SFX, ...CH4_SFX, ...CH5_SFX, ...CH6_SFX, ...CH7_SFX, ...CH8_SFX, ...CH9_SFX, ...CH10_SFX, ...CH11_SFX])) if (c.at >= (a || 0) && c.at < (b || 1e9)) console.log(`${c.at.toFixed(2)} ${c.name} ${c.gain ?? 1}`);
