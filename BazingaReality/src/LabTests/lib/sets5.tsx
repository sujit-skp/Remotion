// Story 17.2 · Part 5 sets (Claude, 2026-12-21).
//   SYSTEMS   light-lilac room: Kahneman's real photo (centre, first), then SYSTEM 1 (Flow s16, left) and SYSTEM 2
//             (Flow s17 clip, right — the gateway into Ethan's head) with their label chips.
//   MIND      pink "inside Ethan's head" room: the big pink brain, sweating; Flow s18 (the mirror) frame; wrong-conclusion chips.
//   SCREEN    a bright little screening room: red curtains, a big screen with a play symbol, three seats (Test 4 opens here).
import React from "react";
import { Glow, T } from "./common";
import { INK, O, PAL } from "./cast";
import { L } from "./qa";
import { NEO, NeonGroup, rectProp } from "./neon";
import { FEET } from "./sets1";

const wall = (fill: string, floor: string) => (
  <L kind="bg">
    <rect x={-100} y={-100} width={2120} height={FEET + 100} fill={fill} />
    <rect x={-100} y={FEET} width={2120} height={300} fill={floor} />
    <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
    <rect x={-100} y={FEET - 24} width={2120} height={24} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
  </L>
);

// ================================================================== SYSTEMS
export const SYS = {
  photo: { x: 960, y: 380, w: 340, h: 404 }, // Kahneman (centre + size)
  s1: { x: 520, y: 320, w: 620, h: 349 },
  s2: { x: 1400, y: 320, w: 620, h: 349 },
  labelY: 600,
  subY: 660,
  rowY: 770,
} as const;
const sysNeon = [
  rectProp("sys-s1", SYS.s1.x - SYS.s1.w / 2 - 26, SYS.s1.y - SYS.s1.h / 2 - 26, SYS.s1.w + 52, SYS.s1.h + 52, 22, NEO.orange),
  rectProp("sys-s2", SYS.s2.x - SYS.s2.w / 2 - 26, SYS.s2.y - SYS.s2.h / 2 - 26, SYS.s2.w + 52, SYS.s2.h + 52, 22, NEO.blue),
];
/** `s1o`, `s2o` fade the station neon in with their Flow frames (no tube round empty wall). */
export const SystemsBack: React.FC<{ readonly s1o: number; readonly s2o: number }> = ({ s1o, s2o }) => (
  <g>
    {wall("#fdf0ff", "#d9b48a")}
    {s1o > 0.01 && (
      <g opacity={s1o}>
        <NeonGroup props={[sysNeon[0]]} />
      </g>
    )}
    {s2o > 0.01 && (
      <g opacity={s2o}>
        <NeonGroup props={[sysNeon[1]]} />
      </g>
    )}
  </g>
);
export const SYS_S2 = { x: SYS.s2.x - SYS.s2.w / 2, y: SYS.s2.y - SYS.s2.h / 2, w: SYS.s2.w, h: SYS.s2.h } as const;

/** A big label chip (centre x, y). */
export const Label: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly fill: string; readonly c?: string; readonly size: number; readonly p: number }> = ({ x, y, t, fill, c = "#ffffff", size, p }) => {
  if (p <= 0.01) return null;
  const w = t.length * size * 0.6 + 50;
  return (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p).toFixed(3)})`} opacity={Math.min(1, p * 1.6)}>
        <rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.7} rx={size * 0.5} fill={fill} {...O} strokeWidth={2.6} />
        <T x={0} y={size * 0.36} t={t} size={size} c={c} />
      </g>
    </L>
  );
};

// ================================================================== MIND (inside Ethan's head)
export const MIND = {
  brainX: 560,
  mirror: { x: 1360, y: 330, w: 640, h: 360 }, // Flow s18
  chipsY: 620,
  hostX: 130,
} as const;
const mindNeon = [rectProp("mind-mirror", MIND.mirror.x - MIND.mirror.w / 2 - 26, MIND.mirror.y - MIND.mirror.h / 2 - 26, MIND.mirror.w + 52, MIND.mirror.h + 52, 22, NEO.purple)];
export const MindBack: React.FC<{ readonly mirrorO: number }> = ({ mirrorO }) => (
  <g>
    {wall("#ffe4f0", "#e9c9f0")}
    <L kind="bg">
      <Glow x={MIND.brainX} y={560} r={420} o={0.35} c="#fff3f8" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M ${80 + i * 220} 90 q 30 -24 60 0`} fill="none" stroke="#f6c3da" strokeWidth={5} strokeLinecap="round" />
      ))}
    </L>
    {mirrorO > 0.01 && (
      <g opacity={mirrorO}>
        <NeonGroup props={mindNeon} />
      </g>
    )}
  </g>
);

/** Sweat drops round the brain's head (brain feet x, y and scale). */
export const BrainSweat: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly now: number; readonly on: number }> = ({ x, y, s, now, on }) =>
  on > 0.01 ? (
    <L kind="props">
      <g opacity={on}>
        {[
          [-150, -250],
          [140, -230],
          [-120, -150],
        ].map(([dx, dy], i) => {
          const fall = ((now * 0.9 + i * 0.33) % 1) * 30;
          return <path key={i} d={`M ${x + dx * s} ${y + dy * s + fall} q -9 16 0 22 q 9 -6 0 -22 z`} fill="#9fd8f2" stroke={INK} strokeWidth={2} />;
        })}
      </g>
    </L>
  ) : null;

// ================================================================== SCREEN (screening room)
export const SCR = {
  screen: { x: 960, y: 360, w: 960, h: 520 }, // centre + size
  seats: [700, 960, 1220],
  hostX: 130,
  ethanX: 1700,
} as const;
const scrNeon = [rectProp("scr-screen", SCR.screen.x - SCR.screen.w / 2 - 30, SCR.screen.y - SCR.screen.h / 2 - 30, SCR.screen.w + 60, SCR.screen.h + 60, 24, NEO.pink)];
export const ScreenBack: React.FC = () => {
  const S = SCR.screen;
  return (
    <g>
      {wall("#ffe6d8", "#c98b5c")}
      <L kind="bg">
        {/* curtains hang from the ceiling: part of the room (bg), not a prop */}
        {[-1, 1].map((sd) => (
          <g key={sd} {...O} strokeWidth={2.6}>
            <path d={`M ${960 + sd * 520} 40 Q ${960 + sd * 560} 360 ${960 + sd * 520} 680 L ${960 + sd * 640} 680 L ${960 + sd * 640} 40 Z`} fill="#e0473b" />
            <path d={`M ${960 + sd * 560} 60 L ${960 + sd * 580} 660 M ${960 + sd * 605} 60 L ${960 + sd * 612} 660`} fill="none" stroke="#b5302a" strokeWidth={5} />
          </g>
        ))}
      </L>
      <L kind="props">
        <g {...O} strokeWidth={3}>
          <rect x={S.x - S.w / 2 - 16} y={S.y - S.h / 2 - 16} width={S.w + 32} height={S.h + 32} rx={14} fill="#3d405b" />
          <rect x={S.x - S.w / 2} y={S.y - S.h / 2} width={S.w} height={S.h} rx={8} fill="#fbfbff" />
        </g>
        {/* seats */}
        {SCR.seats.map((sx) => (
          <g key={sx} {...O} strokeWidth={2.6}>
            <rect x={sx - 90} y={720} width={180} height={110} rx={26} fill="#d7263d" />
            <rect x={sx - 100} y={810} width={200} height={50} rx={14} fill="#b81f33" />
            <rect x={sx - 60} y={860} width={20} height={FEET - 884} fill="#4a4e69" />
            <rect x={sx + 40} y={860} width={20} height={FEET - 884} fill="#4a4e69" />
          </g>
        ))}
      </L>
      <NeonGroup props={scrNeon} />
    </g>
  );
};
/** The play symbol on the screen (drawn, not a font glyph); `pulse` 0–1. */
export const PlaySymbol: React.FC<{ readonly pulse: number; readonly o: number }> = ({ pulse, o }) =>
  o > 0.01 ? (
    <L kind="props">
      <g transform={`translate(${SCR.screen.x} ${SCR.screen.y}) scale(${(1 + 0.06 * pulse).toFixed(3)})`} opacity={o}>
        <circle r={110} fill="#ff4d6d" stroke={INK} strokeWidth={3} />
        <path d="M -34 -52 L 58 0 L -34 52 Z" fill="#ffffff" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      </g>
    </L>
  ) : null;
export const SCR_SCREEN = { x: SCR.screen.x - SCR.screen.w / 2, y: SCR.screen.y - SCR.screen.h / 2, w: SCR.screen.w, h: SCR.screen.h } as const;
export { PAL };
