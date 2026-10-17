// Story 05 Shorts: one vertical thumbnail each (1080×1920 → --scale=4 --frame=15 → 4320×7680 PNG).
// Big words in the safe zone (x 80–920, y 220–1420); characters below them, nothing in the bottom UI band.
import React from "react";
import { AbsoluteFill } from "remotion";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { Brain, Ethan, Maya, PAL } from "../lib/cast";
import { ScanBrain } from "../lib/places";
import { HeldPhone, IconSwitch, O, RED } from "../lib/props";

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

export const ShortThumb1: React.FC = () => (
  <Frame bg="#1E2436">
    <Big y={330} t="FROZEN," size={150} />
    <Big y={500} t="NOT COLD" size={150} fill={PAL.mustard} />
    <circle cx={500} cy={1000} r={330} fill="#2c3e57" stroke="none" />
    <g transform="translate(500 1700) scale(2.4)">
      <Ethan x={0} y={0} scale={1} expression="neutral" hold={<HeldPhone />} />
    </g>
    <g transform="translate(790 820)">
      <rect x={-120} y={-90} width={240} height={180} rx={26} fill="#fde3dc" {...O} strokeWidth={4} />
      <path transform="translate(0 -30) scale(1.6)" d="M 0 18 C -40 -6 -26 -36 0 -18 C 26 -36 40 -6 0 18 Z" fill={RED} {...O} />
      <text x={0} y={70} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={64} fill={RED} stroke="none">
        100+
      </text>
    </g>
  </Frame>
);

export const ShortThumb2: React.FC = () => (
  <Frame bg="#8d4b5c">
    <Big y={330} t="WORDS" size={170} />
    <Big y={510} t="OFFLINE" size={170} fill={PAL.mustard} />
    <g transform="translate(500 860)">
      <rect x={-400} y={-250} width={800} height={500} rx={36} fill="#161a2b" {...O} strokeWidth={4} />
      <ScanBrain x={0} y={0} s={2.2} amygdala={1} broca={0.05} />
    </g>
    <g transform="translate(330 1380)">
      <Brain x={0} y={0} scale={0.9} mood="shock" leftArm={150} rightArm={40} />
    </g>
    <g transform="translate(700 1240)">
      <rect x={-90} y={-130} width={180} height={260} rx={20} fill="#8d99ae" {...O} strokeWidth={4} />
      <g transform="scale(2.6)">
        <IconSwitch on={false} />
      </g>
    </g>
  </Frame>
);

export const ShortThumb3: React.FC = () => (
  <Frame bg="#a8dadc">
    <Big y={330} t="SILENCE" size={170} />
    <Big y={510} t="HURTS MORE" size={140} fill={PAL.mustard} />
    <circle cx={500} cy={1130} r={330} fill="#1E2436" stroke="#38BDF8" strokeWidth={6} />
    <g transform="translate(500 1480) scale(1.9)">
      <Maya x={0} y={0} scale={1} expression="sad" hold={<HeldPhone />} />
    </g>
    <g transform="translate(500 660)" {...O} strokeWidth={4}>
      <rect x={-230} y={-56} width={460} height={112} rx={56} fill="#fff" stroke={RED} strokeWidth={8} />
      <text x={0} y={20} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={60} fill={RED} stroke="none">
        NO SIGNAL
      </text>
    </g>
  </Frame>
);
