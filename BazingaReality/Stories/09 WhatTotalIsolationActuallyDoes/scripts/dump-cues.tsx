// Prints every built part's rotated SFX cues as JSON (for scripts/sfx-levels.py). From BazingaReality/:
//   npx tsx "Stories/09 WhatTotalIsolationActuallyDoes/scripts/dump-cues.tsx" > cues.json
import { ALL_SFX } from "../../../src/Isolation/compositions";
import { rotate09 } from "../../../src/Isolation/sfx";

console.log(JSON.stringify(rotate09(ALL_SFX)));
