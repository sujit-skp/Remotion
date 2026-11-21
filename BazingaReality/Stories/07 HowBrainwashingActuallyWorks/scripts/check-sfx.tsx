// Story 07 SFX variety check (user rule: repeated sounds need variants). From BazingaReality/:
//   npx tsx "Stories/07 HowBrainwashingActuallyWorks/scripts/check-sfx.tsx"
import { ALL_SFX } from "../../../src/Brainwash/compositions";
import { varietyProblems } from "../../../src/Brainwash/sfx";

const all = [...ALL_SFX];
const problems = varietyProblems(all);
console.log(`${all.length} cues checked`);
for (const p of problems) console.log("  ✗ " + p);
if (!problems.length) console.log("  ✓ every repeated sound rotates through variants; no file repeats within 30 s");
process.exit(problems.length ? 1 : 0);
