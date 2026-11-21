// Pre-render SFX check (Story 07 rule): every sound used twice has a 3+ variant family; the same file never within 30 s.
//   npx tsx src/Scam/check-sfx.tsx
import { ALL_SFX } from "./compositions";
import { varietyProblems } from "./sfx";

const probs = varietyProblems(ALL_SFX);
console.log(`${ALL_SFX.length} cues; ${probs.length ? probs.join("\n") : "OK — no variety problems"}`);
process.exit(probs.length ? 1 : 0);
