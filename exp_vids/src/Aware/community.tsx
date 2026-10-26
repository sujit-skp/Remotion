// Story 08 community-post carousel: 4 cards, 1080×1080 → rendered --scale=2 --frame=15 to 2160×2160 PNG.
// Card 1 = hook (the fake smile), 2 = the four reasons, 3 = the bill three hours later, 4 = the three moves + "full video".
// Pattern: src/Brainwash/community.tsx. Every line states only what the film says.
//   npx remotion bundle src/Aware/community.tsx --out-dir=<tmp>  →  npx remotion still <tmp> AW-Post1 <out> --scale=2 --frame=15
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Host } from "../core/Host";
import { Chip } from "./lib/bits";
import { Brain, Ethan, PAL } from "./lib/cast";
import { FourDoors } from "./lib/panels";
import { Dish } from "./part7/ch7";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const Frame: React.FC<{ readonly bg: string; readonly n: number; readonly title: string; readonly title2?: string; readonly caption: string; readonly children: React.ReactNode }> = ({
  bg,
  n,
  title,
  title2,
  caption,
  children,
}) => (
  <AbsoluteFill style={{ background: bg }}>
    <svg viewBox="0 0 1080 1080" width={1080} height={1080}>
      <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {children}
        <text x={540} y={150} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={88} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">
          {title}
        </text>
        {title2 && (
          <text x={540} y={250} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={88} fill={PAL.mustard} stroke={INK} strokeWidth={16} paintOrder="stroke">
            {title2}
          </text>
        )}
        <rect x={60} y={900} width={960} height={86} rx={22} fill={PAL.paper} />
        <text x={540} y={956} textAnchor="middle" fontFamily={HAND_FONT} fontSize={38} fill={PAL.navy} stroke="none">
          {caption}
        </text>
        <rect x={60} y={1006} width={330} height={50} rx={14} fill={PAL.navy} stroke="none" />
        <text x={225} y={1041} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill="#fff" stroke="none">
          BAZINGA REALITY
        </text>
        <text x={1010} y={1044} textAnchor="end" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.navy} stroke="none">
          {n}/4
        </text>
      </g>
    </svg>
  </AbsoluteFill>
);

/** Ethan with the little radar dish on his head (as in the film's park scene). Feet at (x, y). */
const RadarEthan: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly aim?: number; readonly mood?: "worried" | "happy" | "neutral" | "asleep" }> = ({
  x,
  y,
  s,
  aim = 0,
  mood = "worried",
}) => {
  const head = y - 318 * s;
  return (
    <g>
      <Ethan x={x} y={y} scale={s} facing={1} expression={mood} sweat={mood === "worried" ? 1 : 0} leftArm={14} rightArm={14} />
      <path d={`M ${x + 10} ${head - 60} L ${x + 22} ${head - 110}`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Dish x={x + 22} y={head - 110} aim={aim} s={0.75} stem={false} />
    </g>
  );
};

const Battery: React.FC<{ readonly x: number; readonly y: number; readonly cells: number; readonly s?: number }> = ({ x, y, cells, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <rect x={-70} y={-26} width={140} height={52} rx={10} fill={PAL.paper} strokeWidth={3} />
    <rect x={70} y={-10} width={10} height={20} rx={3} fill={INK} />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-62 + i * 32} y={-18} width={26} height={36} rx={4} fill={i < cells ? (cells <= 1 ? PAL.bad : PAL.teal) : "#e3e8ef"} strokeWidth={1.6} />
    ))}
  </g>
);

const Clock: React.FC<{ readonly x: number; readonly y: number; readonly t: string }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`} {...O}>
    <rect x={-92} y={-40} width={184} height={80} rx={18} fill={PAL.navy} strokeWidth={3} />
    <text x={0} y={18} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={50} fill={PAL.paper} stroke="none">
      {t}
    </text>
  </g>
);

export const Post1: React.FC = () => (
  <Frame bg="#ffd9c7" n={1} title="WHY CAN'T" title2="YOUR BRAIN STOP?" caption="You clock one fake smile before your coat is off.">
    <RadarEthan x={560} y={870} s={1.05} aim={-25} />
    {[0, 1, 2].map((k) => (
      <path key={k} d={`M ${520 - 40 * k} ${380 - 30 * k} Q ${470 - 50 * k} ${420 - 20 * k} ${480 - 50 * k} ${470 - 10 * k}`} stroke={PAL.coral} strokeWidth={5} />
    ))}
    <Chip x={830} y={420} t="FAKE SMILE · 2 s" p={1} size={28} fill={PAL.paper} />
    <Chip x={830} y={540} t="FLICKERING BULB · 5 s" p={1} size={26} fill={PAL.skyLight} color={PAL.navy} />
    <Chip x={830} y={660} t="A PAUSE · 8 s" p={1} size={28} fill={PAL.sand} />
    <Host x={190} y={870} scale={0.62} mood="surprised" pose="free" leftArm={30} rightArm={60} pointer="up" facing={1} />
  </Frame>
);

export const Post2: React.FC = () => (
  <Frame bg="#e6f0fb" n={2} title="4 REASONS" title2="IT WEARS YOU OUT" caption="An open gate · a mirror · an old alarm · a late bill">
    <FourDoors x={450} y={770} s={0.62} lit={[1, 1, 1, 1]} />
    <Host x={940} y={870} scale={0.55} mood="happy" pose="free" leftArm={40} rightArm={40} pointer="up" facing={-1} />
  </Frame>
);

export const Post3: React.FC = () => (
  <Frame bg="#fff1cf" n={3} title="THE BILL ARRIVES" title2="3 HOURS LATER" caption="Helsinki, 2017: sociable now, more tired hours later.">
    {/* left: at the party, feeling fine */}
    <Clock x={270} y={380} t="8:00" />
    <Battery x={270} y={470} cells={4} s={0.9} />
    <Ethan x={270} y={870} scale={0.95} facing={1} expression="happy" leftArm={14} rightArm={14} />
    {/* arrow between the clocks */}
    <path d="M 400 380 L 670 380" stroke={INK} strokeWidth={8} />
    <path d="M 650 355 L 680 380 L 650 405" stroke={INK} strokeWidth={8} fill="none" />
    {/* right: half past ten, drained */}
    <Clock x={810} y={380} t="10:30" />
    <Battery x={810} y={470} cells={1} s={0.9} />
    <Ethan x={810} y={870} scale={0.95} facing={-1} expression="sad" pajamas leftArm={6} rightArm={6} />
    <Host x={540} y={870} scale={0.5} mood="thinking" pose="rest" facing={1} />
  </Frame>
);

export const Post4: React.FC = () => (
  <Frame bg={PAL.sageLight} n={4} title="KEEP THE RADAR." title2="TURN IT DOWN." caption="Full video on the channel now ▶">
    {["1  NOT MY WEATHER", "2  NAME IT (3RD PERSON)", "3  A QUIET REFILL"].map((t, k) => (
      <g key={t} transform={`translate(420 ${360 + k * 120})`}>
        <rect x={-300} y={-50} width={600} height={100} rx={22} fill={PAL.paper} strokeWidth={3} />
        <text x={0} y={14} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={38} fill={PAL.navy} stroke="none">
          {t}
        </text>
      </g>
    ))}
    <Brain x={300} y={880} scale={0.55} mood="happy" leftArm={20} rightArm={150} />
    <Host x={890} y={870} scale={0.5} mood="happy" pose="free" leftArm={40} rightArm={40} pointer="up" facing={-1} />
  </Frame>
);

export const POSTS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "AW-Post1", C: Post1 },
  { id: "AW-Post2", C: Post2 },
  { id: "AW-Post3", C: Post3 },
  { id: "AW-Post4", C: Post4 },
];

const Posts: React.FC = () => (
  <>
    {POSTS.map(({ id, C }) => (
      <Composition key={id} id={id} component={C} durationInFrames={30} fps={30} width={1080} height={1080} />
    ))}
  </>
);
registerRoot(Posts);
