// Prints every built part's rotated SFX cues as JSON (for scripts/sfx-levels.py). From BazingaReality/:
//   npx tsx "Stories/10 WhatHappensToYourBrainWithoutSleep/scripts/dump-cues.tsx" > cues.json
import { ALL_SFX } from "../../../src/NoSleep/compositions";
import { rotate10 } from "../../../src/NoSleep/sfx";

console.log(JSON.stringify(rotate10(ALL_SFX)));
