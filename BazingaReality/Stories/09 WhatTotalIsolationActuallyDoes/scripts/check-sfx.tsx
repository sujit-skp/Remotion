// Story 09 SFX variety check (user rule: repeated sounds need variants; same file never within ~30 s). From BazingaReality/:
//   npx tsx "Stories/09 WhatTotalIsolationActuallyDoes/scripts/check-sfx.tsx"
// Add each part's cue list here as the parts get built.
import { ALL_SFX } from "../../../src/Isolation/compositions";
import { varietyProblems } from "../../../src/Isolation/sfx";

const all = [...ALL_SFX];
const bad = varietyProblems(all);
console.log(`${all.length} cues · ${bad.length ? bad.join("\n") : "variety OK"}`);
