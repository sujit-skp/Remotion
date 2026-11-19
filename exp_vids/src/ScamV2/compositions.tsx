// Story 11 v2 — "Cybercrime Neon" re-colour of the film (user, 2026-11-16): dark #080B16 sets, neon accents, neon on the props
// in every scene (lib/neonFx.tsx; user 2026-11-16: no full-frame border overlay), the host ×0.85. Code copied from src/Scam (Part 1 only so far).
// Render: node ../tools/render-parts.mjs SCV2-Part1 "Stories/11 howScammersStealYourMoney/mediav2/part01-v2-4K.mp4" --4k --max 400
import React from "react";
import { AbsoluteFill } from "remotion";
import { Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { HOOK_SCENES, HOOK_SFX } from "./hook";
import { NEON } from "./lib/neon";
import { CH1_SCENES, CH1_SFX, PART1_END } from "./part1/ch1";
import { rotate11 } from "./sfx";
import { VOICE } from "./voice";

export const SCENES = [...HOOK_SCENES, ...CH1_SCENES];
const SFX = rotate11([...HOOK_SFX, ...CH1_SFX]);
const part = (id: string, start: number, end: number) => {
  const C: React.FC = () => (
    <AbsoluteFill style={{ background: NEON.bg }}>
      <Timeline scenes={SCENES} sfx={SFX.filter((c) => c.at >= start && c.at < end)} start={start} end={end} voice={VOICE} />
    </AbsoluteFill>
  );
  return { id, C, frames: framesFor(start, end) };
};

export const SCV2_COMPS = [part("SCV2-Part1", 0, PART1_END)];
