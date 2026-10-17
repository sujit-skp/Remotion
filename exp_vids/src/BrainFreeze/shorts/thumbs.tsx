// Story 06 Shorts: one vertical thumbnail each (1080×1920 → --scale=4 --frame=15 → 4320×7680 PNG).
// Big words in the safe zone (x 80–920, y 220–1420); characters below them, nothing in the bottom UI band.
//   npx remotion bundle src/BrainFreeze/shorts/thumbs.tsx --out-dir=<tmp>  →  npx remotion still <tmp> BF-ShortThumb1 <out> --scale=4 --frame=15
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { Brain, Ethan, PAL } from "../lib/cast";
import { BrainHelmet, Crossbar, GOLD, Meteor, O, SelfMap, Trophy } from "../lib/places";

const Big: React.FC<{ readonly y: number; readonly t: string; readonly size: number; readonly fill?: string }> = ({ y, t, size, fill = "#fff" }) => (
  <text x={500} y={y} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={size} fill={fill} stroke={PAL.ink} strokeWidth={size * 0.16} strokeLinejoin="round" paintOrder="stroke">
    {t}
  </text>
);
const Frame: React.FC<{ readonly bg: string; readonly children: React.ReactNode }> = ({ bg, children }) => (
  <AbsoluteFill style={{ background: bg }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <g stroke={PAL.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {children}
      </g>
    </svg>
  </AbsoluteFill>
);

// 1 — 5/10 BRAIN vs 10/10 PRAISE: the map dial at 5, a gold 10/10 meteor bouncing off.
export const ShortThumb1: React.FC = () => (
  <Frame bg="#457b9d">
    <Big y={330} t="5/10 BRAIN" size={140} />
    <Big y={490} t="VS 10/10 PRAISE" size={110} fill={GOLD} />
    <g transform="translate(130 570) scale(1.15)">
      <SelfMap x={0} y={0} value={5} error={1} />
    </g>
    <Meteor x={820} y={700} s={1.2} dir={210} />
    <g transform="translate(500 1960) scale(2.15)">
      <Ethan x={0} y={0} scale={1} expression="worried" blush={1} sweat={2} />
    </g>
  </Frame>
);

// 2 — THE "BUT..." REFLEX: the Brain in its helmet under a falling BUT anvil.
export const ShortThumb2: React.FC = () => (
  <Frame bg="#f7d6e4">
    <Big y={330} t={'THE "BUT..."'} size={140} fill="#ff6b5b" />
    <Big y={490} t="REFLEX" size={150} />
    <g transform="translate(500 720) scale(2)" {...O} strokeWidth={2}>
      <path d="M -130 -60 L 110 -60 Q 150 -60 160 -36 L 60 -30 L 50 0 L 90 40 L -90 40 L -50 0 L -60 -30 L -130 -30 Z" fill="#6d6875" />
      <text x={0} y={-36} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.paper} stroke="none">
        BUT
      </text>
    </g>
    <g transform="translate(500 1000)" {...O} strokeWidth={4}>
      <path d="M -260 30 Q -260 -110 0 -118 Q 260 -110 260 30 Z" fill="#e9b85c" />
      <text x={0} y={0} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={46} fill={PAL.navy} stroke="none">
        YOU'RE SO SMART...
      </text>
    </g>
    <Brain x={500} y={1520} scale={1.4} mood="scared" leftArm={25} rightArm={25} />
    <g transform="translate(500 1520) scale(1.4)">
      <BrainHelmet />
    </g>
  </Frame>
);

// 3 — PRAISE = PRESSURE: Ethan holding the trophy, looking up at a crossbar far above.
export const ShortThumb3: React.FC = () => (
  <Frame bg="#ffe2c2">
    <Big y={330} t="PRAISE =" size={150} />
    <Big y={500} t="PRESSURE" size={160} fill="#ff6b5b" />
    <g transform="translate(-280 560)">
      <Crossbar x1={600} x2={900} level={0.95} text="NEW STANDARD" />
    </g>
    <g transform="translate(470 1800) scale(1.9)">
      <Ethan x={0} y={0} scale={1} expression="worried" sweat={2} badge={false} rightArm={60} />
    </g>
    <Trophy x={640} y={1420} s={1.4} label="" />
  </Frame>
);

export const SHORT_THUMBS = [
  { id: "BF-ShortThumb1", C: ShortThumb1, file: "Short1-WhyYouArgue-V-8K.png" },
  { id: "BF-ShortThumb2", C: ShortThumb2, file: "Short2-ComplimentSandwich-V-8K.png" },
  { id: "BF-ShortThumb3", C: ShortThumb3, file: "Short3-PraisePressure-V-8K.png" },
] as const;

const Thumbs: React.FC = () => (
  <>
    {SHORT_THUMBS.map(({ id, C }) => (
      <Composition key={id} id={id} component={C} durationInFrames={30} fps={30} width={1080} height={1920} />
    ))}
  </>
);
registerRoot(Thumbs);
