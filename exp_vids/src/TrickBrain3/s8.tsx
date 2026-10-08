// S8 — PLACEHOLDER. The sequence builder replaces this file's contents entirely.
// Window: SEQS[7] in ../seqs.ts (absolute voice seconds). Storyboard: renders/v3/plan.md "S8".
// STARTS ON: HANDOFF.s7s8 — OUTSIDE living room, sofa glowing, '?!' card floating
// ENDS ON:   HANDOFF.s8s9 — OUTSIDE park, Hero walking left, camera [1.45, 640, 640]
// The first/last frame must match the HANDOFF entry exactly (camera, set props, poses) — import it from ./seqs.
//
// CROP RULE (mandatory, judged ON SCREEN after the camera): every label, title, stamp, bubble, card and character stays
// >= 60 px inside the 1920x1080 frame for its whole visible life, at that moment's zoom and focus (screenPos / inView /
// keepInView in ./view). Characters never mouth-talk. Big characters, bright colours, no text over faces, no hard cuts.
//
// Contract for the replacement: export `S8: React.FC<SceneProps>` (t0/t1 = window start/end in voice seconds; use
// `const now = useNow(t0)`), and `S8_SFX: SfxCue[]` (absolute times inside the window; name the original of a variant
// family, rotation happens in index.tsx). Build every set with SafeShot + HQ / Apartment and the transitions.
import React from "react";
import { Gradient } from "../ExtremeWealth/lib/backgrounds";
import { Stage, Title } from "../ExtremeWealth/lib/draw";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { SceneProps, useNow } from "../ExtremeWealth/lib/theme";
import { SEQS } from "./seqs";

const S = SEQS[7];

export const S8: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="tb3-s8" top="#6be4c9" bottom="#12a39a" />
      <Title x={960} y={420} text={`${S.id} · ${S.name}`} size={80} />
      <Title x={960} y={600} text={`${S.from.toFixed(2)}–${S.to.toFixed(2)} s   now ${now.toFixed(2)}`} size={56} color="#fff3a6" />
    </Stage>
  );
};

export const S8_SFX: SfxCue[] = [];
