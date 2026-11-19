// The Quill & Kingdom History on-screen host. v3 (user, 2026-11-18): built like the reference channel's host
// (HistorySuitcase): a big round head, one big signature hat, a small clothes block for the body, thin stick arms and
// legs with line fingers, thin outlines, dot eyes. Ours: a big black bicorne hat (gold trim, crimson cockade),
// a bold moustache (`stache`), a short royal-blue tunic with gold epaulettes, buttons and belt, and a giant quill
// he points with. v1 (beret + cape + blush) was "too kiddish"; v2 (pure line body) wasn't like the reference.
// Not a real person: no toothbrush moustache, no real uniform or insignia.
// The only character whose mouth moves, and only while the narrator speaks (`talk` 0–1).
// No Remotion hooks, so it works in stills and films alike. Feet at (x, y); height ≈ 590 × scale (hat top).
import React from "react";
import { P, Quill } from "./art";

export type HostMood = "happy" | "smug" | "surprised" | "grumpy";
export type Stache = "brush" | "handlebar" | "chevron";

export interface HostProps {
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
  readonly mood?: HostMood;
  readonly stache?: Stache;
  /** 0 = mouth closed, 1 = wide open. */
  readonly talk?: number;
  readonly blink?: boolean;
  /** Eye direction -1 … 1; lookUp raises the pupils. */
  readonly look?: number;
  readonly lookUp?: boolean;
  /** Arm angles in degrees from straight down, positive = outward. */
  readonly leftArm?: number;
  readonly rightArm?: number;
  /** The big quill in the right hand: "up" (carried upright), "point" (along the arm), "none". */
  readonly quill?: "up" | "point" | "none";
  readonly facing?: 1 | -1;
  readonly tilt?: number;
}

const HEAD = { y: -418, r: 76 };
const NECK = -342;
const SHOULDER_Y = -326;
const SHOULDER_X = 33;
const HIP = -196;
const ARM = 132;
const LINE = 5.5;
const OUT = 4.5;
const HAIR = "#3b2a1c";
const TUNIC = P.royal;

const handAt = (side: -1 | 1, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return { x: side * (SHOULDER_X + Math.sin(a) * ARM), y: SHOULDER_Y + Math.cos(a) * ARM, a };
};

/** Line fingers spreading along the arm direction (like the reference host). */
const Fingers: React.FC<{ x: number; y: number; side: -1 | 1; a: number }> = ({ x, y, side, a }) => {
  const dir = Math.atan2(Math.cos(a), side * Math.sin(a));
  return (
    <g stroke={P.ink} strokeWidth={4} strokeLinecap="round">
      {[-0.7, -0.2, 0.3, 0.8].map((d) => (
        <line key={d} x1={x} y1={y} x2={x + Math.cos(dir + d) * 18} y2={y + Math.sin(dir + d) * 18} />
      ))}
    </g>
  );
};

const Moustache: React.FC<{ kind: Stache; hy: number }> = ({ kind, hy }) => {
  const y = hy + 22;
  const common = { fill: HAIR, stroke: P.ink, strokeWidth: 3, strokeLinejoin: "round" as const };
  if (kind === "brush")
    // the chosen look (user, 2026-11-18): a small bushy brush, narrower than the first draft but still clearly wider
    // than the nose (never the narrow toothbrush shape), ragged lower edge
    return (
      <path
        d={`M -25 ${y - 6} Q 0 ${y - 12} 25 ${y - 6} L 26 ${y + 6} L 19 ${y + 3} L 13 ${y + 9} L 7 ${y + 4} L 0 ${y + 10} L -7 ${y + 4} L -13 ${y + 9} L -19 ${y + 3} L -26 ${y + 6} Z`}
        {...common}
      />
    );
  if (kind === "handlebar")
    return (
      <path
        d={`M 0 ${y - 8} C -18 ${y - 16} -38 ${y - 12} -46 ${y} C -52 ${y + 8} -64 ${y + 4} -64 ${y - 10} C -58 ${y - 4} -54 ${y - 6} -52 ${y - 12} C -46 ${y + 6} -24 ${y + 6} 0 ${y + 2} C 24 ${y + 6} 46 ${y + 6} 52 ${y - 12} C 54 ${y - 6} 58 ${y - 4} 64 ${y - 10} C 64 ${y + 4} 52 ${y + 8} 46 ${y} C 38 ${y - 12} 18 ${y - 16} 0 ${y - 8} Z`}
        {...common}
      />
    );
  return (
    <path
      d={`M 0 ${y - 12} C -26 ${y - 16} -44 ${y - 6} -48 ${y + 16} C -36 ${y + 10} -22 ${y + 8} 0 ${y + 4} C 22 ${y + 8} 36 ${y + 10} 48 ${y + 16} C 44 ${y - 6} 26 ${y - 16} 0 ${y - 12} Z`}
      {...common}
    />
  );
};

export const Host: React.FC<HostProps> = ({
  x,
  y,
  scale = 1,
  mood = "happy",
  stache = "brush",
  talk = 0,
  blink = false,
  look = 0,
  lookUp = false,
  leftArm = 28,
  rightArm = 34,
  quill = "up",
  facing = 1,
  tilt = 0,
}) => {
  const L = handAt(-1, leftArm);
  const R = handAt(1, rightArm);
  const ex = look * 5;
  const ey = lookUp ? -6 : 0;
  const hy = HEAD.y;

  const eye = (cx: number) =>
    blink ? (
      <path d={`M ${cx - 8} ${hy - 8} L ${cx + 8} ${hy - 8}`} stroke={P.ink} strokeWidth={4.5} strokeLinecap="round" />
    ) : (
      <g>
        <ellipse cx={cx + ex} cy={hy - 8 + ey} rx={mood === "surprised" ? 8.5 : 7.5} ry={mood === "surprised" ? 11 : 9.5} fill={P.ink} />
        <circle cx={cx + ex + 2.4} cy={hy - 12 + ey} r={2.4} fill="#fff" />
        {mood === "smug" && <path d={`M ${cx - 11} ${hy - 8} L ${cx + 11} ${hy - 8} L ${cx + 11} ${hy - 22} L ${cx - 11} ${hy - 22} Z`} fill={P.skin} />}
        {mood === "smug" && <line x1={cx - 10} y1={hy - 8} x2={cx + 10} y2={hy - 8} stroke={P.ink} strokeWidth={4} strokeLinecap="round" />}
      </g>
    );

  const brow =
    mood === "grumpy"
      ? ["M -42 -454 L -12 -442", "M 42 -454 L 12 -442"]
      : mood === "surprised"
        ? ["M -40 -460 Q -26 -470 -12 -462", "M 12 -462 Q 26 -470 40 -460"]
        : mood === "smug"
          ? ["M -40 -448 Q -26 -454 -12 -448", "M 12 -454 Q 26 -464 40 -456"]
          : ["M -40 -449 Q -26 -457 -12 -450", "M 12 -450 Q 26 -457 40 -449"];

  const mouthY = hy + 42;
  const mouth =
    talk > 0.05 ? (
      <ellipse cx={0} cy={mouthY} rx={10 + 3 * talk} ry={3 + 8 * talk} fill={P.crimsonDeep} stroke={P.ink} strokeWidth={3} />
    ) : mood === "surprised" ? (
      <ellipse cx={0} cy={mouthY + 2} rx={7} ry={9} fill={P.crimsonDeep} stroke={P.ink} strokeWidth={3} />
    ) : mood === "grumpy" ? (
      <path d={`M -11 ${mouthY + 4} Q 0 ${mouthY - 3} 11 ${mouthY + 4}`} fill="none" stroke={P.ink} strokeWidth={4} strokeLinecap="round" />
    ) : (
      <path d={`M -12 ${mouthY - 2} Q 0 ${mouthY + 7} 12 ${mouthY - 2}`} fill="none" stroke={P.ink} strokeWidth={4} strokeLinecap="round" />
    );

  const bigQuill =
    quill === "none" ? null : quill === "up" ? (
      <Quill x={R.x - 2} y={R.y + 46} len={260} angle={14} />
    ) : (
      <Quill x={R.x - Math.sin(R.a) * 64} y={R.y - Math.cos(R.a) * 64} len={260} angle={180 - rightArm} />
    );

  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`} strokeLinecap="round" strokeLinejoin="round">
      {/* legs with little foot ticks */}
      <line x1={-14} y1={HIP} x2={-26} y2={-6} stroke={P.ink} strokeWidth={LINE} />
      <line x1={14} y1={HIP} x2={26} y2={-6} stroke={P.ink} strokeWidth={LINE} />
      <line x1={-26} y1={-6} x2={-46} y2={-2} stroke={P.ink} strokeWidth={LINE + 1} />
      <line x1={26} y1={-6} x2={46} y2={-2} stroke={P.ink} strokeWidth={LINE + 1} />
      {/* left arm */}
      <line x1={-SHOULDER_X + 4} y1={SHOULDER_Y} x2={L.x} y2={L.y} stroke={P.ink} strokeWidth={LINE} />
      <Fingers x={L.x} y={L.y} side={-1} a={L.a} />
      {/* tunic: the body block */}
      <rect x={-36} y={NECK - 6} width={72} height={HIP - NECK + 14} rx={9} fill={TUNIC} stroke={P.ink} strokeWidth={OUT} />
      <rect x={-36} y={HIP - 22} width={72} height={13} fill={P.gold} stroke={P.ink} strokeWidth={3} />
      <rect x={-7} y={HIP - 24} width={14} height={17} rx={2} fill={P.goldLight} stroke={P.ink} strokeWidth={2.5} />
      {[-318, -290, -262].map((by) => (
        <circle key={by} cx={0} cy={by} r={4.5} fill={P.gold} stroke={P.ink} strokeWidth={2} />
      ))}
      <rect x={-18} y={NECK - 8} width={36} height={12} rx={3} fill={P.crimson} stroke={P.ink} strokeWidth={3} />
      {/* epaulettes */}
      {[-1, 1].map((s) => (
        <g key={s}>
          <ellipse cx={s * 32} cy={NECK} rx={17} ry={7} fill={P.gold} stroke={P.ink} strokeWidth={3} />
          {[0, 1, 2].map((i) => (
            <line key={i} x1={s * (22 + i * 9)} y1={NECK + 6} x2={s * (22 + i * 9)} y2={NECK + 16} stroke={P.goldDeep} strokeWidth={3} />
          ))}
        </g>
      ))}
      {/* head */}
      <g transform={`rotate(${tilt} 0 ${hy})`}>
        <circle cx={0} cy={hy} r={HEAD.r} fill={P.skin} stroke={P.ink} strokeWidth={OUT} />
        {eye(-25)}
        {eye(25)}
        {brow.map((d) => (
          <path key={d} d={d} fill="none" stroke={P.ink} strokeWidth={6} strokeLinecap="round" />
        ))}
        <path d={`M 3 ${hy - 2} Q -9 ${hy + 11} 2 ${hy + 15}`} fill="none" stroke={P.ink} strokeWidth={4} />
        {mouth}
        <Moustache kind={stache} hy={hy} />
        {/* bicorne hat, worn crosswise, wider than the head */}
        <path
          d={`M -128 ${hy - 50} C -112 ${hy - 96} -62 ${hy - 150} 0 ${hy - 154} C 62 ${hy - 150} 112 ${hy - 96} 128 ${hy - 50} Q 0 ${hy - 80} -128 ${hy - 50} Z`}
          fill="#1e2233"
          stroke={P.ink}
          strokeWidth={OUT}
        />
        <path d={`M -124 ${hy - 54} Q 0 ${hy - 84} 124 ${hy - 54}`} fill="none" stroke={P.gold} strokeWidth={7} />
        <circle cx={-34} cy={hy - 104} r={15} fill={P.crimson} stroke={P.gold} strokeWidth={5} />
      </g>
      {/* right arm + the big quill in front */}
      {bigQuill}
      <line x1={SHOULDER_X - 4} y1={SHOULDER_Y} x2={R.x} y2={R.y} stroke={P.ink} strokeWidth={LINE} />
      {quill === "none" ? <Fingers x={R.x} y={R.y} side={1} a={R.a} /> : <circle cx={R.x} cy={R.y} r={8} fill={P.skin} stroke={P.ink} strokeWidth={3.5} />}
    </g>
  );
};
