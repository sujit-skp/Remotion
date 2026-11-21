// Story 04 Shorts: own Remotion entry (keeps Root.tsx independent of the Shorts' voiceover files).
//   npx remotion render src/WhyIgnoring/shorts/entry.tsx WI-Short1 "Stories/04 WhyIgnoringWorks/shorts/short1-painkiller/Short1-Painkiller-4K.mp4" --scale=2
//   npx remotion still  src/WhyIgnoring/shorts/entry.tsx WI-Short1-Thumb ".../Short1-Painkiller-V-8K.png" --frame=15 --scale=4
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { branded } from "../../branding/ChannelBadges";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { Ethan, Maya, Toon } from "../lib/cast";
import { PAL } from "../lib/palette";
import { HeldPhone, Room } from "./kit";
import { S1_END, Short1 } from "./Short1";
import { S2_END, Short2 } from "./Short2";
import { S3_END, Short3 } from "./Short3";

const f = (s: number) => Math.ceil(s * 30);

// ---------- vertical thumbnails (9:16, 3 words max, nothing important in the bottom ~25%) ----------
const Big: React.FC<{ readonly y: number; readonly t: string; readonly size: number; readonly fill?: string }> = ({ y, t, size, fill = "#fff" }) => (
  <text x={540} y={y} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={size} fill={fill} stroke={PAL.ink} strokeWidth={size * 0.16} strokeLinejoin="round" paintOrder="stroke">
    {t}
  </text>
);
const Svg: React.FC<{ readonly bg: string; readonly children: React.ReactNode }> = ({ bg, children }) => (
  <AbsoluteFill style={{ background: bg }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <g stroke={PAL.ink} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {children}
      </g>
    </svg>
  </AbsoluteFill>
);

const Thumb1: React.FC = () => (
  <Svg bg={PAL.lavender}>
    <Room wall={PAL.lavender} floor="#bfa9d6">
      <Big y={330} t="A PILL FOR" size={130} />
      <Big y={480} t="HURT FEELINGS?" size={110} fill={PAL.mustard} />
      <g transform="translate(790 800) rotate(-28)" strokeWidth={5}>
        <path d="M 0 -62 L -110 -62 A 62 62 0 0 0 -110 62 L 0 62 Z" fill={PAL.blue} />
        <path d="M 0 -62 L 110 -62 A 62 62 0 0 1 110 62 L 0 62 Z" fill={PAL.paper} />
        <path d="M -120 -36 Q -150 -30 -150 0" stroke="#fff" strokeWidth={8} opacity={0.6} />
      </g>
      <Maya x={400} y={1240} scale={1.75} expression="shock" hold={<HeldPhone />} />
    </Room>
  </Svg>
);

const Thumb2: React.FC = () => (
  <Svg bg={PAL.navy}>
    <rect width={1080} height={1920} fill={PAL.navy} stroke="none" />
    <Big y={260} t="IT STILL" size={150} />
    <Big y={430} t="HURT" size={190} fill={PAL.bad} />
    {/* the Cyberball cabinet: two players pass only to each other, Maya left out */}
    <rect x={70} y={520} width={940} height={860} rx={50} fill={PAL.coral} />
    <rect x={110} y={600} width={860} height={740} rx={26} fill={PAL.sky} />
    <rect x={110} y={880} width={860} height={460} fill={PAL.sage} stroke="none" />
    <path d="M 110 880 L 970 880" />
    <rect x={110} y={600} width={860} height={740} rx={26} fill="none" />
    <rect x={330} y={540} width={420} height={64} rx={18} fill={PAL.mustard} />
    <text x={540} y={586} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={42} fill={PAL.navy} stroke="none">CYBERBALL</text>
    {[{ x: 300, f: 1 as const }, { x: 780, f: -1 as const }].map((p) => (
      <g key={p.x}>
        <ellipse cx={p.x} cy={1000} rx={95} ry={22} fill={PAL.mustard} />
        <Toon x={p.x} y={1000} scale={0.72} body="shirt" color={p.f === 1 ? PAL.blue : PAL.orange} hair="short" hairColor="#2b1d14" facing={p.f} expression="grin" rightArm={p.f === 1 ? 90 : 20} leftArm={p.f === 1 ? 20 : 90} />
      </g>
    ))}
    <path d="M 410 810 Q 540 690 670 810" strokeDasharray="14 12" strokeWidth={4} />
    <circle cx={540} cy={720} r={30} fill={PAL.coral} />
    <ellipse cx={540} cy={1290} rx={100} ry={22} fill={PAL.mustard} />
    <Maya x={540} y={1290} scale={0.95} expression="sad" />
  </Svg>
);

const Thumb3: React.FC = () => (
  <Svg bg={PAL.blue}>
    <rect width={1080} height={760} fill={PAL.orange} stroke="none" />
    <path d="M 0 760 L 1080 760" strokeWidth={8} />
    <Maya x={330} y={740} scale={1.1} expression="angry" rightArm={80} />
    <Ethan x={760} y={740} scale={1.1} facing={-1} expression="angry" leftArm={80} />
    <Maya x={540} y={1420} scale={1.35} expression="sad" hold={<HeldPhone />} />
    <Big y={250} t="YELLING ✓" size={120} fill={PAL.mustard} />
    <Big y={920} t="SILENCE ✗" size={140} />
  </Svg>
);

const Shorts: React.FC = () => (
  <>
    <Composition id="WI-Short1" component={Short1} width={1080} height={1920} fps={30} durationInFrames={f(S1_END)} />
    <Composition id="WI-Short2" component={Short2} width={1080} height={1920} fps={30} durationInFrames={f(S2_END)} />
    <Composition id="WI-Short3" component={Short3} width={1080} height={1920} fps={30} durationInFrames={f(S3_END)} />
    <Composition id="WI-Short1-Thumb" component={branded(Thumb1)} width={1080} height={1920} fps={30} durationInFrames={30} />
    <Composition id="WI-Short2-Thumb" component={branded(Thumb2)} width={1080} height={1920} fps={30} durationInFrames={30} />
    <Composition id="WI-Short3-Thumb" component={branded(Thumb3)} width={1080} height={1920} fps={30} durationInFrames={30} />
  </>
);

registerRoot(Shorts);
