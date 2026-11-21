// Story 08 Shorts SFX variety check (each Short is its own video). From BazingaReality/:
//   npx tsx "Stories/08 WhyBeingToAwareHurts/scripts/check-sfx-shorts.tsx"
import { S1_SFX } from "../../../src/Aware/shorts/Short1";
import { S2_SFX } from "../../../src/Aware/shorts/Short2";
import { S3_SFX } from "../../../src/Aware/shorts/Short3";
import { varietyProblems } from "../../../src/Aware/sfx";

let bad = 0;
for (const [name, cues] of [["Short1", S1_SFX], ["Short2", S2_SFX], ["Short3", S3_SFX]] as const) {
  const problems = varietyProblems([...cues]);
  console.log(`${name}: ${cues.length} cues`);
  for (const p of problems) console.log("  ✗ " + p);
  bad += problems.length;
}
if (!bad) console.log("  ✓ every repeated sound rotates through variants; no file repeats within 30 s");
process.exit(bad ? 1 : 0);
