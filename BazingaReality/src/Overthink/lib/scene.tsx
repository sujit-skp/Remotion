// Story 12 scene helpers: wrap a `({ now }) => svg` body as a Timeline SceneDef, nested "screen content" insets
// (what a projector/frame shows before a ScreenThrough — same cover-fit mapping), and skit speaker timing
// (who is talking when, from voiceover.json skitLines: a small bounce + ring on the speaker; no mouth animation).
import React from "react";
import { AbsoluteFill } from "remotion";
import { SceneProps, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { Svg } from "./bits";
import { NeonClock } from "./neon";
import data from "./voiceover.json";

export type Body = React.FC<{ readonly now: number }>;

/** A SceneDef [from, to] (absolute voice seconds) that renders `Body` in the 1920×1080 SVG. */
export const mkScene = (name: string, from: number, to: number, Body: Body, bg = "#1b1b1b"): SceneDef => {
  const C: React.FC<SceneProps> = ({ t0 }) => {
    const now = useNow(t0);
    return (
      <AbsoluteFill style={{ background: bg }}>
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

// ------------------------------------------------------------------ skit speakers
type Line = { readonly speaker: string; readonly text: string; readonly start: number; readonly end: number };
export const SKIT_LINES: readonly Line[] = (data as unknown as { skitLines: Line[] }).skitLines;
export const SKITS: readonly { readonly skit: number; readonly start: number; readonly end: number }[] = (data as unknown as { skits: { skit: number; start: number; end: number }[] }).skits;

/** 0–1 "is talking" envelope for `who` at `now` (eased in/out over 0.12 s around each of their skit lines). */
export const talking = (who: "NOAH" | "BRAIN", now: number) => {
  let v = 0;
  for (const l of SKIT_LINES) {
    if (l.speaker !== who) continue;
    if (now < l.start - 0.15 || now > l.end + 0.15) continue;
    const a = Math.min(1, (now - l.start + 0.15) / 0.15);
    const b = Math.min(1, (l.end + 0.15 - now) / 0.15);
    v = Math.max(v, Math.max(0, Math.min(a, b)));
  }
  return v;
};
/** Small speaking bounce (px) for `who` at `now`: a gentle 3 Hz hop while talking. */
export const bounce = (who: "NOAH" | "BRAIN", now: number, amp = 8) => -Math.abs(Math.sin(now * Math.PI * 3)) * amp * talking(who, now);
/** The skit window (absolute seconds) of skit n (1-based). */
export const skitWin = (n: number) => {
  const s = SKITS.find((k) => k.skit === n);
  if (!s) throw new Error(`skit ${n} missing in voiceover.json`);
  return s;
};
