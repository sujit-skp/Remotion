// Story 12 SFX variety check (user rule: repeated sounds need variants; same file never within ~30 s). From BazingaReality/:
//   npx tsx "Stories/12 WhatOverthinkingDoesToYourBrain/scripts/check-sfx.tsx"
import { ALL_SFX } from "../../../src/Overthink/compositions";
import { varietyProblems } from "../../../src/Overthink/sfx";

const all = [...ALL_SFX];
const bad = varietyProblems(all);
const heavy = new Set(["heartbeat", "thunder", "slam", "power-down", "record-scratch", "siren-synth", "boom", "tension-riser"]);
const hv = all.filter((c) => heavy.has(c.name)).sort((a, b) => a.at - b.at);
const close = hv.filter((c, i) => i > 0 && c.at - hv[i - 1].at < 30).map((c) => `${c.name}@${c.at.toFixed(1)}`);
console.log(`${all.length} cues over ${(Math.max(...all.map((c) => c.at)) / 60).toFixed(1)} min (one per ${(Math.max(...all.map((c) => c.at)) / all.length).toFixed(1)} s)`);
console.log(bad.length ? bad.join("\n") : "variety OK");
console.log(`heavy cues: ${hv.map((c) => `${c.name}@${c.at.toFixed(0)}`).join(", ")}${close.length ? `  TOO CLOSE: ${close.join(", ")}` : "  spacing OK"}`);
