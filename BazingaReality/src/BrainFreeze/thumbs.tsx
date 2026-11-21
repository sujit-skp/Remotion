// Story 06 thumbnails (1920×1080 → rendered --scale=4 --frame=15 to 8K PNG; wrapped in branded() in Root).
// The four concepts from the user's package, in the channel's look. Logo top-left (branded); nothing important bottom-right.
import React from "react";
import { AbsoluteFill } from "remotion";
import { TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Brain, Ethan, PAL, Rachel } from "./lib/cast";
import { GiftBox, GOLD, Meteor, SelfMap, Shield, SpotCone, Stage04, Trophy } from "./lib/places";

const Big: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number; readonly fill?: string; readonly anchor?: "start" | "middle" | "end" }> = ({ x, y, t, size, fill = "#fff", anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={TITLE_FONT} fontSize={size} fill={fill} stroke={PAL.ink} strokeWidth={size * 0.16} strokeLinejoin="round" paintOrder="stroke">
    {t}
  </text>
);
const S = { stroke: PAL.ink, strokeWidth: 4, strokeLinejoin: "round" as const };

// 1 — PRAISE = PANIC: Rachel offers the gold trophy (left); Ethan blushing (right); his Brain ducks behind "IT'S A TRAP!".
export const ThumbPanic: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(135deg, #ffd6a5 0%, #f4a261 55%, #e07a5f 100%)" }}>
    <Stage04>
      <g transform="translate(330 1500) scale(2.3)">
        <Rachel x={0} y={0} scale={1} expression="happy" facing={1} leftArm={15} rightArm={70} />
      </g>
      <Trophy x={700} y={860} s={2.6} label="GREAT JOB!" />
      <g transform="translate(1500 1560) scale(2.5)">
        <Ethan x={0} y={0} scale={1} expression="shock" blush={1} sweat={3} facing={-1} leftArm={120} rightArm={120} />
      </g>
      {/* the Brain behind its shield, popping out of Ethan's thought */}
      <g {...S}>
        <circle cx={1060} cy={420} r={190} fill={PAL.paper} strokeWidth={6} />
        <circle cx={1250} cy={560} r={22} fill={PAL.paper} />
        <circle cx={1290} cy={610} r={14} fill={PAL.paper} />
      </g>
      <Brain x={1010} y={560} scale={0.75} mood="scared" leftArm={150} rightArm={20} />
      <g transform="translate(990 560)">
        <Shield s={0.9} text="IT'S A TRAP!" />
      </g>
      <Big x={1250} y={190} t="PRAISE =" size={140} anchor="end" />
      <Big x={1290} y={190} t="PANIC" size={160} fill="#ff6b5b" anchor="start" />
    </Stage04>
  </AbsoluteFill>
);

// 2 — SYSTEM ERROR!: the self-map dial stuck at 5/10; a gold 10/10 meteor bounces off a red shield; Ethan blushing.
export const ThumbError: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(135deg, #3d405b 0%, #457b9d 100%)" }}>
    <Stage04>
      <g transform="translate(470 1580) scale(2.6)">
        <Ethan x={0} y={0} scale={1} expression="worried" blush={1} sweat={2} />
      </g>
      <g transform="translate(760 330) scale(1.15)">
        <SelfMap x={0} y={0} value={5} error={1} />
      </g>
      <path d="M 1290 330 Q 1380 520 1290 760" fill="none" stroke="#ff6b5b" strokeWidth={22} strokeLinecap="round" />
      <path d="M 1290 330 Q 1380 520 1290 760" fill="none" stroke="#ffd0c8" strokeWidth={8} strokeLinecap="round" />
      <Meteor x={1560} y={560} s={2.0} dir={200} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M ${1370 + i * 18} ${480 + i * 26} l ${40 + i * 6} ${-30 + i * 14}`} stroke={GOLD} strokeWidth={10} strokeLinecap="round" />
      ))}
      <Big x={1350} y={210} t="SYSTEM ERROR!" size={140} fill="#ff6b5b" />
      <Big x={1560} y={900} t="10 ≠ 5" size={110} fill={GOLD} />
    </Stage04>
  </AbsoluteFill>
);

// 3 — WHY YOU FLINCH: a "NICE WORK!" gift box with trap teeth inside; Ethan leans back, hands up.
export const ThumbFlinch: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(135deg, #cfeee0 0%, #a8dadc 100%)" }}>
    <Stage04>
      <g transform="translate(1450 1600) scale(2.6)">
        <Ethan x={0} y={0} scale={1} expression="shock" blush={0.8} sweat={2} facing={-1} leftArm={140} rightArm={140} />
      </g>
      <g transform="translate(640 980) scale(3.4)">
        <GiftBox x={0} y={0} s={1} glow={0.8} />
      </g>
      {/* trap jaws peeking out of the open lid */}
      <g {...S}>
        <path d="M 440 600 Q 640 470 840 600 L 820 640 Q 640 540 460 640 Z" fill="#8d99ae" />
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M ${470 + i * 42} ${630 - Math.sin((i / 8) * Math.PI) * 70} l 20 50 l 20 -50 Z`} fill={PAL.paper} />
        ))}
      </g>
      <g transform="translate(640 420)">
        <rect x={-230} y={-60} width={460} height={120} rx={30} fill={PAL.paper} {...S} />
        <text x={0} y={22} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={66} fill={PAL.navy} stroke="none">
          NICE WORK!
        </text>
      </g>
      <Big x={960} y={200} t="WHY YOU FLINCH" size={150} fill={GOLD} />
    </Stage04>
  </AbsoluteFill>
);

// 4 — EXPOSED!: dark room, one spotlight on a shrinking Ethan; six watching eyes in the dark; a gold thumbs-up in the beam.
export const ThumbExposed: React.FC = () => (
  <AbsoluteFill style={{ background: "#1b1f2e" }}>
    <Stage04>
      <SpotCone x={1040} top={-40} floor={1000} w={330} a={1} color="#fff7d1" />
      <g transform="translate(1040 1330) scale(1.6)">
        <Ethan x={0} y={0} scale={1} expression="worried" blush={1} sweat={2} leftArm={10} rightArm={10} />
      </g>
      {[
        [300, 380],
        [420, 760],
        [1600, 360],
        [1760, 700],
        [250, 600],
        [1500, 560],
      ].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x - 30} cy={y} rx={22} ry={14} fill={GOLD} />
          <ellipse cx={x + 30} cy={y} rx={22} ry={14} fill={GOLD} />
          <circle cx={x - 30} cy={y} r={7} fill={PAL.ink} />
          <circle cx={x + 30} cy={y} r={7} fill={PAL.ink} />
        </g>
      ))}
      <Big x={1040} y={230} t="EXPOSED!" size={190} />
    </Stage04>
  </AbsoluteFill>
);

export const THUMBS: readonly { readonly id: string; readonly C: React.FC; readonly file: string }[] = [
  { id: "BF-Thumb1", C: ThumbPanic, file: "Thumb1-PraisePanic-8K.png" },
  { id: "BF-Thumb2", C: ThumbError, file: "Thumb2-SystemError-8K.png" },
  { id: "BF-Thumb3", C: ThumbFlinch, file: "Thumb3-WhyYouFlinch-8K.png" },
  { id: "BF-Thumb4", C: ThumbExposed, file: "Thumb4-Exposed-8K.png" },
];
