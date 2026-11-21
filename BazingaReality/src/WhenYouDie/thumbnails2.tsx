// "When You Die" thumbnails v2 — the four new concepts, drawn in the video's own 2D style
// (Everyman, his Soul, the Brain mascot, the teal ER). 1920×1080; render --frame=15 --scale=4 → 8K PNG.
import React from "react";
import { Gradient } from "../ExtremeWealth/lib/backgrounds";
import { Brain } from "../ExtremeWealth/lib/Brain";
import { Sparkle, Stage, Title } from "../ExtremeWealth/lib/draw";
import { Figure } from "../ExtremeWealth/lib/Figure";
import { BLUE, GOLD, H, INK, RED, TITLE_FONT, W, WHITE } from "../ExtremeWealth/lib/theme";
import { HeartMonitor, HospitalBed, HospitalRoom, Patient } from "./lib/hospital";
import { Glow, Soul, StarSky } from "./lib/spirit";

const NOW = 1.3;

const Vignette: React.FC<{ readonly id: string; readonly strength?: number }> = ({ id, strength = 0.4 }) => (
  <>
    <defs>
      <radialGradient id={id} cx="50%" cy="50%" r="75%">
        <stop offset="60%" stopColor="#000" stopOpacity={0} />
        <stop offset="100%" stopColor="#000" stopOpacity={strength} />
      </radialGradient>
    </defs>
    <rect x={-80} y={-80} width={W + 160} height={H + 160} fill={`url(#${id})`} stroke="none" />
  </>
);

// Cartoon lightning bolt (gold, ink outline)
const Bolt: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rotate?: number; readonly color?: string }> = ({
  x,
  y,
  s = 1,
  rotate = 0,
  color = GOLD,
}) => (
  <path
    transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}
    d="M -6 -70 L 30 -70 L 10 -18 L 34 -18 L -18 72 L -4 4 L -28 4 Z"
    fill={color}
    strokeWidth={6 / s}
  />
);

// Big "0 BPM" readout over the monitor screen (the monitor's own text is too small for a thumbnail)
const BigMonitor: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) => (
  <g>
    <HeartMonitor x={x} y={y} s={s} now={NOW} flatAt={-10} bpm="" label="HEART" />
    <text x={x + 150 * s} y={y - 608 * s} textAnchor="end" fontFamily={TITLE_FONT} fontSize={56 * s} fill="#ff5a4f" stroke="none">
      0 BPM
    </text>
  </g>
);

// 1 — "STILL AWAKE": flatlined monitor in the ER | the Brain mascot wide awake and crackling
export const NewThumb1: React.FC = () => (
  <Stage>
    <defs>
      <clipPath id="n1-left">
        <path d="M -80 -80 L 1010 -80 L 910 1160 L -80 1160 Z" />
      </clipPath>
      <clipPath id="n1-right">
        <path d="M 1010 -80 L 2000 -80 L 2000 1160 L 910 1160 Z" />
      </clipPath>
    </defs>
    <g clipPath="url(#n1-left)">
      <HospitalRoom now={NOW} alarm={1} />
      <BigMonitor x={480} y={1060} s={1.0} />
    </g>
    <g clipPath="url(#n1-right)">
      <StarSky now={NOW} id="n1-sky" top="#2b1d6e" bottom="#0f2a6b" />
      <Glow id="n1-glow" x={1460} y={640} r={520} color="#7ff3ff" opacity={0.6} />
      <Glow id="n1-glow2" x={1460} y={600} r={300} color="#fff1a8" opacity={0.7} />
      {[
        [1150, 420, -25, 1.1],
        [1780, 430, 22, 1.2],
        [1120, 760, -40, 0.9],
        [1800, 760, 35, 0.95],
      ].map(([bx, by, r, s], i) => (
        <Bolt key={i} x={bx} y={by} rotate={r} s={s} />
      ))}
      <Brain x={1460} y={1040} scale={2.3} mood="shock" leftArm={150} rightArm={150} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Sparkle key={i} x={1460 + Math.cos(i * 1.1) * 400} y={600 + Math.sin(i * 1.1) * 300} size={30} now={i * 0.7} color={i % 2 ? GOLD : WHITE} />
      ))}
    </g>
    <path d="M 1010 -80 L 910 1160" stroke={WHITE} strokeWidth={22} />
    <path d="M 1010 -80 L 910 1160" strokeWidth={8} />
    <Vignette id="n1-vig" strength={0.35} />
    <Title x={960} y={140} text="STILL AWAKE!" size={190} color={WHITE} rotate={-3} />
  </Stage>
);

// 2 — "THE FINAL SURGE": Everyman, eyes shut, a beam of golden light bursting out of his head
export const NewThumb2: React.FC = () => {
  const hx = 520;
  const hy = 1040 - 262 * 2.3;
  return (
    <Stage>
      <StarSky now={NOW} id="n2-sky" top="#1a1446" bottom="#3b2472" />
      <defs>
        <linearGradient id="n2-beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fffbe0" stopOpacity={1} />
          <stop offset="45%" stopColor="#ffd36b" stopOpacity={0.85} />
          <stop offset="100%" stopColor="#ffb02e" stopOpacity={0.15} />
        </linearGradient>
      </defs>
      <Glow id="n2-halo" x={hx} y={hy} r={420} color="#ffd36b" opacity={0.75} />
      <path d={`M ${hx} ${hy - 60} L 2000 ${hy - 330} L 2000 ${hy + 330} L ${hx} ${hy + 60} Z`} fill="url(#n2-beam)" stroke="none" />
      <path d={`M ${hx} ${hy - 24} L 2000 ${hy - 120} L 2000 ${hy + 120} L ${hx} ${hy + 24} Z`} fill="#fffbe0" stroke="none" opacity={0.85} />
      <Glow id="n2-core" x={hx + 60} y={hy} r={260} color="#ffffff" />
      <Figure x={hx} y={1040} scale={2.3} shirt={BLUE} hat="cap" hatColor={BLUE} facing={-1} expression="blissful" leftArm={20} rightArm={20} blinkOffset={20} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <Sparkle key={i} x={hx + 260 + i * 150} y={hy + ((i * 97) % 300) - 150} size={22 + (i % 3) * 10} now={i * 0.6} color={i % 2 ? GOLD : WHITE} />
      ))}
      <Vignette id="n2-vig" strength={0.4} />
      <Title x={1180} y={140} text="THE FINAL" size={170} color={WHITE} rotate={-3} />
      <Title x={1250} y={850} text="SURGE" size={230} color={GOLD} rotate={-3} />
    </Stage>
  );
};

// Stopwatch showing the seconds left
const Stopwatch: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={8 / s}>
    <rect x={-26} y={-205} width={52} height={40} rx={10} fill={RED} />
    <path d="M 120 -130 L 150 -160" strokeWidth={16} />
    <circle cx={0} cy={0} r={170} fill={WHITE} strokeWidth={12} />
    <circle cx={0} cy={0} r={140} fill="#fff6d6" strokeWidth={4} />
    <path d="M 0 0 L 0 -140 A 140 140 0 0 1 0 140 Z" fill="#ffd0cc" stroke="none" />
    <circle cx={0} cy={0} r={140} fill="none" strokeWidth={4} />
    <text x={0} y={30} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={110} fill={RED} stroke={INK} strokeWidth={5} paintOrder="stroke">
      0:30
    </text>
  </g>
);

// 3 — "30 SECONDS LEFT": the Brain mascot split down the middle — grey and fading | pink and surging
export const NewThumb3: React.FC = () => {
  const bx = 1180;
  return (
    <Stage>
      <Gradient id="n3-bg" top="#3a1d7a" bottom="#152a6e" />
      <defs>
        <clipPath id="n3-l">
          <rect x={-80} y={-80} width={bx + 80} height={H + 160} />
        </clipPath>
        <clipPath id="n3-r">
          <rect x={bx} y={-80} width={W} height={H + 160} />
        </clipPath>
      </defs>
      <g clipPath="url(#n3-r)">
        <Glow id="n3-glow" x={bx + 120} y={620} r={520} color="#ff6fd8" opacity={0.75} />
        <Glow id="n3-glow2" x={bx + 120} y={620} r={300} color="#7ff3ff" opacity={0.6} />
        <Bolt x={bx + 430} y={420} rotate={20} s={1.1} />
        <Bolt x={bx + 470} y={760} rotate={35} s={0.95} color="#7ff3ff" />
        {[0, 1, 2, 3, 4].map((i) => (
          <Sparkle key={i} x={bx + 160 + i * 90} y={330 + ((i * 173) % 560)} size={26} now={i * 0.8} color={i % 2 ? "#7ff3ff" : GOLD} />
        ))}
      </g>
      <g clipPath="url(#n3-l)">
        <Brain x={bx} y={1030} scale={2.3} mood="sad" drain={1} leftArm={10} rightArm={10} />
      </g>
      <g clipPath="url(#n3-r)">
        <Brain x={bx} y={1030} scale={2.3} mood="shock" leftArm={160} rightArm={160} />
      </g>
      <path d={`M ${bx} 300 L ${bx} 1000`} stroke={WHITE} strokeWidth={10} strokeDasharray="30 22" />
      <Stopwatch x={430} y={640} s={1.25} />
      <Vignette id="n3-vig" strength={0.35} />
      <Title x={960} y={140} text="30 SECONDS LEFT" size={175} color={WHITE} rotate={-3} />
    </Stage>
  );
};

// 4 — "NOT DEAD YET": flatline in the ER, Everyman's glowing soul floats above his body, tied by light
export const NewThumb4: React.FC = () => (
  <Stage>
    <HospitalRoom now={NOW} alarm={1} />
    <rect x={-80} y={-80} width={W + 160} height={H + 160} fill="#0c1030" stroke="none" opacity={0.35} />
    <BigMonitor x={330} y={1000} s={1.05} />
    <HospitalBed x={1000} y={1010} s={1.35}>
      <Patient />
    </HospitalBed>
    <Glow id="n4-chest" x={1200} y={660} r={160} color="#c9f6ff" />
    <Soul id="n4-soul" x={1230} y={700} scale={1.3} expression="shock" leftArm={115} rightArm={115} glow={1.3} blinkOffset={20} />
    {[0, 1, 2, 3, 4].map((i) => (
      <Sparkle key={i} x={1250 + Math.cos(i * 1.3) * 330} y={470 + Math.sin(i * 1.3) * 140} size={30} now={i * 0.7} color={GOLD} />
    ))}
    <Vignette id="n4-vig" strength={0.45} />
    <Title x={900} y={125} text="NOT DEAD YET" size={165} color={WHITE} rotate={-3} />
  </Stage>
);

export const NEW_THUMB_FRAME = 15;
