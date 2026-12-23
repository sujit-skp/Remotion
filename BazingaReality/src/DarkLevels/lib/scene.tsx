// Story 17.3 (DarkLevels) copy of Story 17.2 src/LabTests/lib, itself a copy of Story 17.1 src/Dopamine/lib (itself from Story 17 Witness) — stories never import another story's folder.
// Story 17 (Witness) copy of Story 16 (Bed), itself a copy of Teeth, originally src/SelfControl/lib — stories never import another story's folder.
// Scene helpers: wrap a `({ now }) => svg` body as a Timeline SceneDef, nested "screen content" insets.
import React from "react";
import { AbsoluteFill } from "remotion";
import { SceneProps, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { Svg } from "./bits";
import { NeonClock } from "./neon";
import { useQa } from "./qa";

export type Body = React.FC<{ readonly now: number }>;

/** A SceneDef [from, to] (absolute voice seconds) that renders `Body` in the 1920×1080 SVG. */
export const mkScene = (name: string, from: number, to: number, Body: Body, bg = "#1b1b1b"): SceneDef => {
  const C: React.FC<SceneProps> = ({ t0 }) => {
    const now = useNow(t0);
    const qa = useQa();
    return (
      <AbsoluteFill style={{ background: qa ? "#000" : bg }}>
        <Svg>
          <NeonClock now={now}>
            <Body now={now} />
          </NeonClock>
        </Svg>
      </AbsoluteFill>
    );
  };
  C.displayName = name;
  return { from, to, C };
};

/** Full-frame content shown inside a world rect (cover-fit, centred) — what ScreenThrough will zoom into. */
export const Inset: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly children: React.ReactNode; readonly o?: number }> = ({ x, y, w, h, children, o = 1 }) => (
  <svg x={x} y={y} width={w} height={h} viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" opacity={o} overflow="hidden">
    {children}
  </svg>
);
