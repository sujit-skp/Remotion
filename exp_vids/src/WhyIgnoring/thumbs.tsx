// Story 04 thumbnails (1920×1080 → rendered --scale=4 --frame=15 to 8K PNG; wrapped in branded() in Root).
// Keep the top corners clear (logo top-left, 4K badge top-right) and nothing important bottom-right.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Brain, Ethan, Maya } from "./lib/cast";
import { PAL } from "./lib/palette";
import { Stage04 } from "./lib/places";

// Big thumbnail words: white (or colour) fill with a thick dark outline painted underneath.
const Big: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number; readonly fill?: string; readonly anchor?: "start" | "middle" | "end"; readonly rot?: number }> = ({ x, y, t, size, fill = "#fff", anchor = "middle", rot = 0 }) => (
  <text
    x={x}
    y={y}
    textAnchor={anchor}
    fontFamily={TITLE_FONT}
    fontSize={size}
    fill={fill}
    stroke={PAL.ink}
    strokeWidth={size * 0.16}
    strokeLinejoin="round"
    paintOrder="stroke"
    transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}
  >
    {t}
  </text>
);

const Phone: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly rot?: number; readonly children?: React.ReactNode }> = ({ x, y, s, rot = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} stroke={PAL.ink} strokeWidth={3}>
    <rect x={-150} y={-260} width={300} height={520} rx={42} fill={PAL.navy} />
    <rect x={-128} y={-228} width={256} height={456} rx={24} fill={PAL.paper} />
    {children}
  </g>
);

const Hand: React.FC<{ readonly t: string; readonly y: number; readonly size: number; readonly c?: string }> = ({ t, y, size, c = PAL.navy }) => (
  <text x={0} y={y} textAnchor="middle" fontFamily={HAND_FONT} fontSize={size} fill={c} stroke="none">
    {t}
  </text>
);

// 1 — The Stone Age brain: Stone-Age Maya at night holds a phone ("Seen 11:42 PM"); predator eyes in the dark.
export const ThumbStoneAge: React.FC = () => (
  <AbsoluteFill style={{ background: "#2e3a6b" }}>
    <Stage04>
      <defs>
        <radialGradient id="th1-fire" cx="0.32" cy="0.78" r="0.55">
          <stop offset="0" stopColor="#f4a261" stopOpacity="0.85" />
          <stop offset="1" stopColor="#2e3a6b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#th1-fire)" stroke="none" />
      <path d="M 0 860 Q 900 800 1920 860 L 1920 1080 L 0 1080 Z" fill="#4f7d6b" />
      {/* the predator: big glowing eyes in a bush on the right */}
      <path d="M 1150 880 Q 1120 600 1380 600 Q 1500 470 1660 590 Q 1900 580 1900 880 Z" fill="#2f5a48" />
      {[1420, 1600].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={700} rx={58} ry={34} fill="#ffe27a" stroke={PAL.ink} strokeWidth={3} />
          <ellipse cx={x + 6} cy={700} rx={10} ry={30} fill={PAL.ink} stroke="none" />
        </g>
      ))}
      {/* campfire */}
      <g transform="translate(270 900)" stroke={PAL.ink} strokeWidth={3}>
        <path d="M -70 0 L 70 -24 M -70 -24 L 70 0" strokeWidth={16} stroke={PAL.woodDark} />
        <path d="M -48 -14 Q -56 -100 0 -160 Q 56 -100 48 -14 Z" fill={PAL.orange} />
        <path d="M -22 -18 Q -22 -70 0 -100 Q 22 -70 22 -18 Z" fill={PAL.mustard} />
      </g>
      <Maya x={560} y={1030} scale={1.9} stoneAge expression="shock" rightArm={128} leftArm={20} />
      <Phone x={850} y={330} s={0.58} rot={10}>
        <Hand t="Seen" y={-10} size={78} />
        <Hand t="11:42 PM" y={70} size={52} c={PAL.bad} />
      </Phone>
      <Big x={1450} y={300} t="STONE AGE" size={140} fill={PAL.mustard} />
      <Big x={1450} y={440} t="BRAIN" size={150} />
    </Stage04>
  </AbsoluteFill>
);

// 2 — Fight vs silence: warm split (the fight, ✓) vs cold split (silence, ✗).
export const ThumbFightSilence: React.FC = () => (
  <AbsoluteFill style={{ background: PAL.cream }}>
    <Stage04>
      <rect x={0} y={0} width={960} height={1080} fill="#f4a261" stroke="none" />
      <rect x={960} y={0} width={960} height={1080} fill="#457b9d" stroke="none" />
      <path d="M 960 0 L 960 1080" stroke={PAL.ink} strokeWidth={8} />
      {/* left: the fight */}
      <Maya x={330} y={1040} scale={1.75} expression="angry" rightArm={80} leftArm={30} />
      <Ethan x={690} y={1040} scale={1.75} facing={-1} expression="angry" leftArm={80} rightArm={30} />
      <path d="M 430 470 L 480 420 L 510 480 L 560 410 L 590 470" fill="none" stroke={PAL.mustard} strokeWidth={14} strokeLinejoin="round" />
      <g transform="translate(150 880)">
        <circle r={78} fill="#fff" stroke={PAL.ink} strokeWidth={5} />
        <path d="M -38 0 L -10 30 L 40 -34" fill="none" stroke={PAL.good} strokeWidth={18} strokeLinecap="round" />
      </g>
      {/* right: silence */}
      <Maya x={1440} y={1040} scale={1.75} expression="sad" hold={<g><rect x={-17} y={-38} width={34} height={56} rx={7} fill={PAL.navy} /><rect x={-12} y={-32} width={24} height={42} rx={3} fill={PAL.skyLight} /></g>} />
      <g transform="translate(1780 650)">
        <circle r={78} fill="#fff" stroke={PAL.ink} strokeWidth={5} />
        <path d="M -30 -30 L 30 30 M 30 -30 L -30 30" stroke={PAL.bad} strokeWidth={18} strokeLinecap="round" />
      </g>
      <Big x={960} y={250} t="SILENCE HURTS" size={140} />
      <Big x={960} y={390} t="MORE" size={150} fill={PAL.mustard} />
    </Stage04>
  </AbsoluteFill>
);

// 3 — "They saw it": giant phone with the unanswered message + Maya's worried face.
export const ThumbTheySawIt: React.FC = () => (
  <AbsoluteFill style={{ background: "#e07a5f" }}>
    <Stage04>
      <rect width={1920} height={1080} fill="#e07a5f" stroke="none" />
      {Array.from({ length: 10 }, (_, i) => (
        <circle key={i} cx={1300} cy={560} r={140 + i * 110} fill="none" stroke="#f4a261" strokeWidth={30} opacity={0.35} />
      ))}
      <Phone x={1330} y={580} s={1.55} rot={6}>
        <rect x={-110} y={-150} width={200} height={70} rx={26} fill={PAL.blue} />
        <Hand t="can we talk?" y={-104} size={34} c={PAL.paper} />
        <Hand t="Seen" y={40} size={96} />
        <Hand t="3h ago" y={120} size={64} c={PAL.bad} />
      </Phone>
      <Maya x={560} y={1150} scale={2.0} expression="worried" />
      <text x={600} y={250} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={140} stroke={PAL.ink} strokeWidth={22} strokeLinejoin="round" paintOrder="stroke">
        <tspan fill="#fff">THEY </tspan>
        <tspan fill={PAL.mustard}>SAW IT</tspan>
      </text>
    </Stage04>
  </AbsoluteFill>
);

// 4 — Silence hurts: a cracked heart with the phone inside it, the Brain holding its head.
export const ThumbHeart: React.FC = () => (
  <AbsoluteFill style={{ background: "#3d405b" }}>
    <Stage04>
      <rect width={1920} height={1080} fill="#3d405b" stroke="none" />
      <circle cx={1180} cy={560} r={480} fill="#e76f51" opacity={0.25} stroke="none" />
      <g transform="translate(1180 600) scale(15)" stroke={PAL.ink} strokeWidth={0.35}>
        <path d="M 0 14 C -36 -10 -22 -38 0 -20 C 22 -38 36 -10 0 14 Z" fill="#e76f51" />
        <path d="M 0 -20 L -4 -10 L 3 -3 L -3 5 L 0 14" fill="none" strokeWidth={0.8} stroke={PAL.ink} />
      </g>
      <Phone x={1180} y={560} s={0.72} rot={-4}>
        <rect x={-100} y={-120} width={200} height={70} rx={26} fill={PAL.blue} />
        <Hand t="hey?" y={-72} size={40} c={PAL.paper} />
        <g transform="translate(40 30)">
          <path d="M -60 0 L -40 22 L -4 -20 M -24 0 L -4 22 L 32 -20" fill="none" stroke="#9aa3b2" strokeWidth={12} strokeLinecap="round" />
        </g>
      </Phone>
      <g transform="translate(330 1000)">
        <Brain x={0} y={0} scale={1.5} mood="scared" leftArm={150} rightArm={150} />
      </g>
      <Big x={430} y={330} t="SILENCE" size={150} />
      <Big x={430} y={480} t="HURTS" size={170} fill={PAL.mustard} />
    </Stage04>
  </AbsoluteFill>
);

export const THUMBS = [
  { id: "WI-Thumb1-StoneAge", C: ThumbStoneAge },
  { id: "WI-Thumb2-FightSilence", C: ThumbFightSilence },
  { id: "WI-Thumb3-TheySawIt", C: ThumbTheySawIt },
  { id: "WI-Thumb4-Heart", C: ThumbHeart },
] as const;
