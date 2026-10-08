// S6 — PLACEHOLDER. The sequence builder replaces this file's contents entirely.
// Window: SEQS[5] in ../seqs.ts (absolute voice seconds). Storyboard: renders/v3/plan.md "S6".
// STARTS ON: HANDOFF.s5s6 — flat MATCH_COLOR frame (MatchFill mode 'reveal' into the HQ vending machine)
// ENDS ON:   HANDOFF.s6s7 — OUTSIDE apartment at zoom 1 on the kitchen, rearrange = 1, ZERO MOTIVATION cloud
// The first/last frame must match the HANDOFF entry exactly (camera, set props, poses) — import it from ./seqs.
//
// CROP RULE (mandatory, judged ON SCREEN after the camera): every label, title, stamp, bubble, card and character stays
// >= 60 px inside the 1920x1080 frame for its whole visible life, at that moment's zoom and focus (screenPos / inView /
// keepInView in ./view). Characters never mouth-talk. Big characters, bright colours, no text over faces, no hard cuts.
//
// Contract for the replacement: export `S6: React.FC<SceneProps>` (t0/t1 = window start/end in voice seconds; use
// `const now = useNow(t0)`), and `S6_SFX: SfxCue[]` (absolute times inside the window; name the original of a variant
// family, rotation happens in index.tsx). Build every set with SafeShot + HQ / Apartment and the transitions.
import React from "react";
import { Gradient } from "../ExtremeWealth/lib/backgrounds";
import { Stage, Title } from "../ExtremeWealth/lib/draw";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { SceneProps, useNow } from "../ExtremeWealth/lib/theme";
import { SEQS } from "./seqs";

const S = SEQS[5];

export const S6: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="tb3-s6" top="#ff8fb1" bottom="#ff3d9a" />
      <Title x={960} y={420} text={`${S.id} · ${S.name}`} size={80} />
      <Title x={960} y={600} text={`${S.from.toFixed(2)}–${S.to.toFixed(2)} s   now ${now.toFixed(2)}`} size={56} color="#fff3a6" />
    </Stage>
  );
};

export const S6_SFX: SfxCue[] = [];
