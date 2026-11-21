// Prints every built part's rotated SFX cues as JSON (for scripts/sfx-levels.py). From BazingaReality/:
//   npx tsx "Stories/12 WhatOverthinkingDoesToYourBrain/scripts/dump-cues.tsx" > cues.json
import { ALL_SFX } from "../../../src/Overthink/compositions";
import { rotate12 } from "../../../src/Overthink/sfx";

console.log(JSON.stringify(rotate12(ALL_SFX)));
