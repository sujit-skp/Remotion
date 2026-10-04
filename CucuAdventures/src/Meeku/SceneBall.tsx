import React from "react";
import { Easing, interpolate } from "remotion";
import { Cam, Hearts, camAt, r, talkAt, walkPhase } from "./kit";
import type { Key } from "./kit";
import { Kitten } from "./Kitten";
import { Riya } from "./Riya";

// Scene 3 (39.6 - 48.6 s): next morning in the purple room. An orange ball rolls in, Meeku hops after it
// across the room, Riya runs in after them, and Meeku pounces on the ball.

const CAM: readonly Key[] = [
  { t: 39.6, s: 1.05, x: 960, y: 540 },
  { t: 41.3, s: 1.05, x: 980, y: 540 },
  { t: 42.6, s: 1.05, x: 1150, y: 540 },
  { t: 46.6, s: 1.02, x: 2330, y: 540 },
  { t: 48.6, s: 1.12, x: 2420, y: 560 },
];

const GROUND = 1000;
const BALL_R = 80;
const KS = 0.85;

// Ball: rolls in from the right, then bounces away to the right after Meeku bats it
const ballX = (t: number) =>
  t < 42.7
    ? interpolate(t, [41.5, 42.4], [2250, 1180], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) })
    : interpolate(t, [42.7, 46.5], [1180, 2800], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) });
const ballHop = (t: number) => {
  if (t < 42.7 || t > 46.5) return 0;
  const d = t - 42.7;
  return Math.abs(Math.sin((d / 0.62) * Math.PI)) * 150 * Math.exp(-d * 0.55);
};

// Meeku: sits until 42.6, hops after the ball until 46.2, then a big pounce 46.9-47.5
const HOP = 0.6;
const kitX = (t: number) =>
  t < 46.9 ? interpolate(t, [42.5, 46.2], [760, 2440], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : r(t, 46.9, 47.5, 2440, 2620);
const kitHop = (t: number) => {
  if (t >= 42.5 && t < 46.2) return ((t - 42.5) % HOP) / HOP;
  if (t >= 46.9 && t < 47.5) return (t - 46.9) / 0.6;
  return 0;
};

const Ball: React.FC<{ readonly x: number; readonly hop: number }> = ({ x, hop }) => {
  const rot = (x / BALL_R) * (180 / Math.PI);
  return (
    <g>
      <ellipse cx={x} cy={GROUND} rx={BALL_R * (1 - hop / 400)} ry={14} fill="#000" opacity={0.2} />
      <g transform={`translate(${x} ${GROUND - BALL_R - hop})`}>
        <circle r={BALL_R} fill="#e8622a" />
        <g transform={`rotate(${rot})`} stroke="#5a2410" strokeWidth={5} fill="none">
          <path d={`M0,${-BALL_R} C40,-30 40,30 0,${BALL_R}`} />
          <path d={`M${-BALL_R},0 L${BALL_R},0`} />
          <path d={`M-58,-55 C-20,-20 -20,20 -58,55`} />
        </g>
        <path d={`M${-BALL_R},0 A${BALL_R},${BALL_R} 0 0 0 ${BALL_R},0 A${BALL_R},${BALL_R * 0.7} 0 0 1 ${-BALL_R},0 Z`} fill="#b8461a" opacity={0.35} />
        <ellipse cx={-28} cy={-34} rx={26} ry={16} fill="#ffb07a" opacity={0.8} transform="rotate(-30 -28 -34)" />
      </g>
    </g>
  );
};

export const SceneBall: React.FC<{ readonly t: number }> = ({ t }) => {
  const c = camAt(CAM, t);
  const bx = ballX(t);
  const kx = kitX(t);
  const kh = kitHop(t);
  const noticed = t > 41.6;
  const meow = t > 47.6 && t < 48.25 ? Math.sin(((t - 47.6) / 0.65) * Math.PI) : 0;

  const running = t > 44.3 && t < 46.4;
  const rxp = r(t, 44.3, 46.4, 650, 2000);
  const riyaTalk = talkAt(t, "RIYA");

  return (
    <Cam c={c}>
      {/* wall tiles, wainscot, floor */}
      <rect x={-600} y={-500} width={4800} height={1000} fill="#d47cdb" />
      {Array.from({ length: 18 }, (_, i) => (
        <rect key={i} x={-600 + i * 290} y={-500} width={10} height={920} fill="#ecb4ef" />
      ))}
      <rect x={-600} y={160} width={4800} height={10} fill="#ecb4ef" />
      <rect x={-600} y={420} width={4800} height={160} fill="#b556bb" />
      <rect x={-600} y={420} width={4800} height={14} fill="#9c45a3" />
      <rect x={-600} y={580} width={4800} height={1000} fill="#7f8b36" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={-600} y={640 + i * 110} width={4800} height={46} fill="#6c772d" />
      ))}
      {/* teal curtain + picture frame */}
      <path d="M1640,-500 L2060,-500 L2100,150 Q1990,175 1880,150 Q1770,175 1660,150 Z" fill="#2f6f79" />
      <path d="M1720,-500 L1760,150 M1880,-500 L1880,160 M2000,-500 L1990,150" stroke="#245a63" strokeWidth={8} />
      <g transform="translate(2560 200)">
        <rect x={-130} y={-100} width={260} height={200} rx={8} fill="#f2b51c" />
        <rect x={-110} y={-80} width={220} height={160} fill="#bfe6ea" />
        <path d="M-110,80 L-40,-10 L10,40 L50,0 L110,80 Z" fill="#7bb661" />
        <circle cx={60} cy={-40} r={18} fill="#ffd94d" />
      </g>
      {/* dresser */}
      <g>
        <rect x={180} y={560} width={1120} height={50} rx={6} fill="#c25b2e" />
        <rect x={210} y={610} width={1060} height={300} fill="#9a4126" />
        <rect x={250} y={640} width={480} height={220} rx={6} fill="#8a3a22" />
        <rect x={760} y={640} width={480} height={220} rx={6} fill="#8a3a22" />
        <circle cx={490} cy={750} r={24} fill="#5a1f10" />
        <circle cx={1000} cy={750} r={24} fill="#5a1f10" />
        <rect x={230} y={905} width={46} height={95} fill="#7a3220" />
        <rect x={1204} y={905} width={46} height={95} fill="#7a3220" />
        <ellipse cx={740} cy={1000} rx={600} ry={22} fill="#000" opacity={0.15} />
      </g>
      {/* yellow armchair */}
      <g transform="translate(3150 0)">
        <rect x={-260} y={360} width={520} height={420} rx={50} fill="#e3a516" />
        <rect x={-300} y={640} width={600} height={180} rx={40} fill="#f2b51c" />
        <rect x={-340} y={560} width={110} height={300} rx={40} fill="#d9970f" />
        <rect x={230} y={560} width={110} height={300} rx={40} fill="#d9970f" />
        <rect x={-250} y={860} width={40} height={140} fill="#b97a0a" />
        <rect x={210} y={860} width={40} height={140} fill="#b97a0a" />
      </g>
      <Ball x={bx} hop={ballHop(t)} />
      <g transform={`translate(${kx} ${GROUND}) scale(${KS})`}>
        <Kitten
          t={t}
          hop={kh}
          perk={noticed ? 1 : 0}
          mood={t > 47.5 ? "joy" : "happy"}
          meow={meow}
          lookX={noticed ? 0.8 : 0}
          lookY={noticed && t < 42.5 ? 0.3 : 0}
          tilt={noticed && t < 42.5 ? -8 : 0}
          tail={t > 41.6 ? 2.2 : 1}
        />
      </g>
      {t > 44.3 ? (
        <g transform={`translate(${rxp} 1060) scale(0.95)`}>
          <Riya
            t={t}
            pose={running || (t > 44.5 && t < 46.0) ? "reach" : "stand"}
            moving={running}
            run
            walk={walkPhase(t, 44.3, 46.4, 13)}
            lean={t > 46.4 && t < 47.6 ? 4 : 0}
            lookX={0.8}
            lookY={0.3}
            face={t > 47.6 ? "joy" : riyaTalk > 0 ? "smile" : "surprise"}
            talk={riyaTalk}
          />
        </g>
      ) : null}
      <Hearts t={t} t0={47.7} x={kx + 60} y={GROUND - 250} n={4} />
    </Cam>
  );
};
