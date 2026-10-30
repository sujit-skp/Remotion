// Story 09 community-post carousel: 4 cards, 1080×1080 → --scale=2 --frame=15 → 2160×2160 PNG (pattern: src/Brainwash/community.tsx).
// Card 1 = hook (Siffre's lost 25 days), 2 = the seven things isolation takes, 3 = ten hours alone looks like hunger (MIT 2020),
// 4 = the three free fixes + "Full video on the channel now ▶". Every line is said in the film (voiceover script.txt).
import React from "react";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Host } from "../core/Host";
import { Brain, Ethan, PAL, Siffre } from "./lib/cast";

export const Frame: React.FC<{ readonly bg: string; readonly n: number; readonly title: string; readonly title2?: string; readonly caption: string; readonly dark?: boolean; readonly children: React.ReactNode }> = ({
  bg,
  n,
  title,
  title2,
  caption,
  dark = false,
  children,
}) => (
  <div style={{ position: "absolute", inset: 0, background: bg }}>
    <svg viewBox="0 0 1080 1080" width={1080} height={1080}>
      <g stroke={PAL.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {children}
        <text x={540} y={150} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={88} fill="#fff" stroke={PAL.ink} strokeWidth={16} paintOrder="stroke">
          {title}
        </text>
        {title2 && (
          <text x={540} y={250} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={80} fill={PAL.mustard} stroke={PAL.ink} strokeWidth={16} paintOrder="stroke">
            {title2}
          </text>
        )}
        <rect x={60} y={900} width={960} height={86} rx={22} fill={PAL.paper} />
        <text x={540} y={956} textAnchor="middle" fontFamily={HAND_FONT} fontSize={38} fill={PAL.navy} stroke="none">
          {caption}
        </text>
        <rect x={60} y={1006} width={330} height={50} rx={14} fill={dark ? PAL.coral : PAL.navy} stroke="none" />
        <text x={225} y={1041} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill="#fff" stroke="none">
          BAZINGA REALITY
        </text>
        <text x={1010} y={1044} textAnchor="end" fontFamily={TITLE_FONT} fontSize={34} fill={dark ? PAL.paper : PAL.navy} stroke="none">
          {n}/4
        </text>
      </g>
    </svg>
  </div>
);

const DateCard: React.FC<{ readonly x: number; readonly y: number; readonly mon: string; readonly day: string; readonly hot?: boolean; readonly struck?: boolean; readonly tilt: number }> = ({ x, y, mon, day, hot, struck, tilt }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <rect x={-120} y={-140} width={240} height={280} rx={24} fill="#fff" stroke={hot ? PAL.coral : PAL.ink} strokeWidth={6} />
    <path d="M -120 -116 Q -120 -140 -96 -140 L 96 -140 Q 120 -140 120 -116 L 120 -66 L -120 -66 Z" fill={hot ? PAL.coral : PAL.navy} stroke="none" />
    <text x={0} y={-86} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={50} fill="#fff" stroke="none">{mon}</text>
    <text x={0} y={90} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={140} fill={PAL.navy} stroke="none">{day}</text>
    {struck && <path d="M -96 120 L 96 -50" stroke={PAL.coral} strokeWidth={16} />}
  </g>
);

export const Post1: React.FC = () => (
  <Frame bg="#2f3b57" n={1} title="NO CLOCK. NO SUN." title2="25 DAYS GONE" caption="He guessed August 20. It was September 14." dark>
    <ellipse cx={300} cy={872} rx={200} ry={22} fill="#000" opacity={0.25} stroke="none" />
    <Siffre x={300} y={870} scale={1.1} expression="worried" leftArm={14} rightArm={30} />
    <DateCard x={640} y={560} mon="AUG" day="20" struck tilt={-5} />
    <DateCard x={890} y={640} mon="SEP" day="14" hot tilt={4} />
  </Frame>
);

const TAKES = ["YOUR CLOCK", "YOUR REALITY", "YOUR EDGES", "YOUR MAP", "YOUR DEFENCES", "YOUR RADAR", "YOUR PEACE"];
export const Post2: React.FC = () => (
  <Frame bg={PAL.sky} n={2} title="7 THINGS" title2="ISOLATION TAKES" caption="One at a time, from your clock to your peace.">
    {TAKES.map((t, k) => {
      const col = k < 4 ? 0 : 1;
      const row = k < 4 ? k : k - 4;
      return (
        <g key={t} transform={`translate(${215 + col * 345} ${360 + row * 125})`}>
          <rect x={-160} y={-46} width={320} height={92} rx={24} fill={PAL.paper} strokeWidth={3} />
          <circle cx={-118} cy={0} r={28} fill={PAL.coral} stroke="none" />
          <text x={-118} y={12} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill="#fff" stroke="none">{k + 1}</text>
          <text x={-78} y={12} fontFamily={TITLE_FONT} fontSize={29} fill={PAL.navy} stroke="none">{t}</text>
        </g>
      );
    })}
    <Ethan x={900} y={870} scale={1.0} expression="worried" leftArm={16} rightArm={16} />
  </Frame>
);

export const Post3: React.FC = () => (
  <Frame bg={PAL.sand} n={3} title="10 HOURS ALONE" title2="LOOKS LIKE HUNGER" caption="MIT, 2020: the same craving area fired for both.">
    {/* left bubble: a plate (food); right bubble: two friends (people); the brain between */}
    <g transform="translate(250 450)">
      <circle r={130} fill={PAL.paper} strokeWidth={5} />
      <ellipse cx={0} cy={10} rx={86} ry={60} fill="#fff" strokeWidth={5} />
      <ellipse cx={0} cy={10} rx={52} ry={34} fill={PAL.orange} strokeWidth={4} />
      <path d="M -112 -40 L -112 60 M 112 -40 L 112 60" strokeWidth={6} />
    </g>
    <g transform="translate(830 450)">
      <circle r={130} fill={PAL.paper} strokeWidth={5} />
      {[-40, 40].map((dx, k) => (
        <g key={dx} transform={`translate(${dx} 0)`}>
          <circle cx={0} cy={-36} r={28} fill={k ? PAL.coral : PAL.blue} strokeWidth={4} />
          <path d="M -40 70 Q -40 4 0 4 Q 40 4 40 70 Z" fill={k ? PAL.coral : PAL.blue} strokeWidth={4} />
        </g>
      ))}
    </g>
    <text x={540} y={480} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={110} fill={PAL.navy} stroke="none">=</text>
    <Brain x={540} y={860} scale={0.95} mood="worried" leftArm={40} rightArm={40} />
  </Frame>
);

const FIXES = ["1  MORNING LIGHT", "2  SMALL TALK", "3  A REAL VOICE"];
export const Post4: React.FC = () => (
  <Frame bg={PAL.sageLight} n={4} title="3 FREE FIXES" title2="FOR A LONELY BRAIN" caption="Full video on the channel now ▶">
    {FIXES.map((t, k) => (
      <g key={t} transform={`translate(380 ${400 + k * 150})`}>
        <rect x={-290} y={-55} width={580} height={110} rx={26} fill={PAL.paper} strokeWidth={3} />
        <text x={-240} y={16} fontFamily={TITLE_FONT} fontSize={48} fill={PAL.navy} stroke="none">{t}</text>
      </g>
    ))}
    <Host x={880} y={870} scale={0.62} mood="happy" leftArm={30} rightArm={120} />
  </Frame>
);

export const POSTS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "TI-Post1", C: Post1 },
  { id: "TI-Post2", C: Post2 },
  { id: "TI-Post3", C: Post3 },
  { id: "TI-Post4", C: Post4 },
];
