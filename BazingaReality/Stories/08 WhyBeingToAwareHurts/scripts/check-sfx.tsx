// Story 08 SFX variety check (user rule: repeated sounds need variants; same file never within ~30 s). From BazingaReality/:
//   npx tsx "Stories/08 WhyBeingToAwareHurts/scripts/check-sfx.tsx"
// Add each part's cue list here as the parts get built.
import { HOOK_SFX } from "../../../src/Aware/hook";
import { varietyProblems } from "../../../src/Aware/sfx";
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

const all = [...HOOK_SFX, ...CH1_SFX, ...CH2_SFX, ...CH3_SFX, ...CH4_SFX, ...CH5_SFX, ...CH6_SFX, ...CH7_SFX, ...CH8_SFX, ...CH9_SFX, ...CH10_SFX, ...CH11_SFX];
const problems = varietyProblems(all);
console.log(`${all.length} cues checked`);
for (const p of problems) console.log("  ✗ " + p);
if (!problems.length) console.log("  ✓ every repeated sound rotates through variants; no file repeats within 30 s");
process.exit(problems.length ? 1 : 0);
