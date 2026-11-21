// Story 10 SFX variety check (user rule: repeated sounds need variants; same file never within ~30 s). From BazingaReality/:
//   npx tsx "Stories/10 WhatTotalNoSleepActuallyDoes/scripts/check-sfx.tsx"
// Add each part's cue list here as the parts get built.
import { ALL_SFX } from "../../../src/NoSleep/compositions";
import { varietyProblems } from "../../../src/NoSleep/sfx";

const all = [...ALL_SFX];
const bad = varietyProblems(all);
console.log(`${all.length} cues · ${bad.length ? bad.join("\n") : "variety OK"}`);
