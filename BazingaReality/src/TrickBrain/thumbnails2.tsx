// More thumbnails for "How To Trick Your Brain" (set 2): two from the user's screenshots + four concepts.
// Same look as branding.tsx: Hero (teal shirt, glasses), the pink Brain mascot, comic rays, Luckiest Guy titles.
// 1920x1080 → render --frame=15 --scale=4 for 8K PNG.
import React from "react";
import { Floor, Gradient } from "../ExtremeWealth/lib/backgrounds";
import { Brain } from "../ExtremeWealth/lib/Brain";
import { Sparkle, Stage, Title } from "../ExtremeWealth/lib/draw";
import { Lightbulb } from "../ExtremeWealth/lib/props2";
import { Coffee, Sweat } from "../ExtremeWealth/lib/props3";
import { Stopwatch, Table } from "../ExtremeWealth/lib/props5";
import { PaperStack, Pencil } from "../ExtremeWealth/lib/props6";
import { GOLD, H, INK, RED, TITLE_FONT, W, WHITE } from "../ExtremeWealth/lib/theme";
import { Book } from "../WhenYouDie/lib/props6";
import { Glow } from "../WhenYouDie/lib/spirit";
import { Doodles, Rays, Vignette } from "./branding";
import { HeroAs } from "./part1/props";

const GREEN_NEON = "#3dff8a";

// Laptop seen from the side-front (base at y=0)
export const Laptop: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 -150 L 110 -150 L 110 -10 L -110 -10 Z" fill="#3a4450" strokeWidth={6} />
    <rect x={-92} y={-134} width={184} height={108} rx={6} fill="#7fd4ff" strokeWidth={4} />
    <path d="M -70 -110 L 40 -110 M -70 -86 L 60 -86 M -70 -62 L 20 -62" stroke={WHITE} strokeWidth={8} />
    <path d="M -140 -10 L 140 -10 L 120 10 L -120 10 Z" fill="#9aa7b5" strokeWidth={6} />
  </g>
);

// Notebook with a "2 MIN" note
const Notebook: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(-6)`}>
    <rect x={-110} y={-140} width={220} height={150} rx={10} fill={WHITE} strokeWidth={6} />
    {[-110, -80, -50, -20].map((ly) => (
      <path key={ly} d={`M -80 ${ly} L 80 ${ly}`} stroke="#9ec5ff" strokeWidth={4} />
    ))}
    <rect x={-116} y={-140} width={20} height={150} fill={RED} strokeWidth={5} />
  </g>
);

// Headphones (band over the top, two cups)
export const Headphones: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -90 20 Q -100 -110 0 -115 Q 100 -110 90 20" strokeWidth={22} stroke={INK} />
    <path d="M -90 20 Q -100 -110 0 -115 Q 100 -110 90 20" strokeWidth={12} stroke="#ff6b6b" />
    <rect x={-125} y={0} width={60} height={95} rx={26} fill="#ff6b6b" strokeWidth={6} />
    <rect x={65} y={0} width={60} height={95} rx={26} fill="#ff6b6b" strokeWidth={6} />
  </g>
);

// Padlock whose body is a brain; the shackle has clicked open
export const BrainLock: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform="translate(110 -150) rotate(28) translate(-110 150)">
      <path d="M -110 -120 L -110 -230 Q -110 -340 0 -340 Q 110 -340 110 -230 L 110 -150" strokeWidth={50} stroke={INK} />
      <path d="M -110 -120 L -110 -230 Q -110 -340 0 -340 Q 110 -340 110 -230 L 110 -150" strokeWidth={34} stroke="#c9d2dc" />
    </g>
    <path
      d="M -230 40 Q -270 -40 -210 -100 Q -200 -170 -120 -160 Q -70 -205 0 -170 Q 70 -205 130 -160 Q 210 -165 215 -95 Q 275 -40 230 40 Q 255 120 180 150 Q 140 205 60 180 Q 0 215 -60 180 Q -140 205 -180 150 Q -255 120 -230 40 Z"
      fill="#ff9ec0"
      strokeWidth={8}
    />
    {["M -170 -40 Q -130 -80 -90 -50", "M 100 -120 Q 140 -95 170 -80", "M 150 60 Q 185 85 170 120", "M -150 90 Q -120 65 -90 100"].map((d) => (
      <path key={d} d={d} strokeWidth={7} />
    ))}
    <rect x={-75} y={-50} width={150} height={150} rx={22} fill={GOLD} strokeWidth={8} />
    <circle cx={0} cy={10} r={22} fill={INK} stroke="none" />
    <path d="M -10 20 L -16 70 L 16 70 L 10 20 Z" fill={INK} stroke="none" />
  </g>
);

// ---------- SS1 — "DO IT ANYWAY": Hero, jaw set, carries the reluctant Brain ----------
export const NewThumb1: React.FC = () => (
  <Stage>
    <Rays cx={1300} cy={560} r={1600} n={24} a="#ffd43b" b="#ffe066" />
    <Doodles w={W} h={H} color={INK} opacity={0.07} />
    <Glow id="s1-glow" x={1320} y={560} r={520} color="#ffffff" opacity={0.6} />
    <HeroAs x={1320} y={1040} scale={2.3} expression="angry" facing={1} leftArm={22} rightArm={22} />
    <Brain x={1320} y={1010} scale={1.25} mood="scared" leftArm={150} rightArm={150} lookX={0.6} lookY={-0.6} />
    <Sweat x={1450} y={640} s={1.6} />
    <Vignette id="s1v" strength={0.25} />
    <Title x={560} y={360} text="DO IT" size={240} color={WHITE} rotate={-4} />
    <Title x={560} y={620} text="ANYWAY!" size={220} color={RED} rotate={-4} />
  </Stage>
);

// ---------- SS2 — the line-up: many moods of Hero, Brain peeking in ----------
export const NewThumb2: React.FC = () => (
  <Stage>
    <Rays cx={960} cy={1100} r={1800} n={28} a="#4dabf7" b="#74c0fc" />
    <Doodles w={W} h={H} color={WHITE} opacity={0.14} />
    <HeroAs x={250} y={1050} scale={1.5} expression="angry" facing={1} leftArm={165} rightArm={30} />
    <HeroAs x={590} y={1050} scale={1.5} expression="worried" facing={1} leftArm={60} rightArm={100} />
    <Sweat x={680} y={540} s={1.2} />
    <HeroAs x={930} y={1050} scale={1.5} expression="neutral" facing={-1} leftArm={20} rightArm={20} />
    <HeroAs x={1190} y={1050} scale={1.5} expression="smug" facing={-1} leftArm={60} rightArm={60} rightItem={<Book x={0} y={0} s={0.7} />} />
    <HeroAs x={1530} y={1050} scale={1.0} expression="angry" crossedArms facing={-1} />
    <Brain x={1740} y={1050} scale={1.0} mood="happy" leftArm={150} rightArm={30} lookX={-1} />
    <Title x={960} y={115} text="HOW TO TRICK YOUR MIND" size={118} color={WHITE} rotate={-2} />
    <Title x={960} y={250} text="TO ACHIEVE ANYTHING" size={118} color={GOLD} rotate={-2} />
  </Stage>
);

// ---------- C1 — split screen: buried and forcing it | calm and flowing beside a glowing Brain ----------
export const NewThumb3: React.FC = () => (
  <Stage>
    <defs>
      <clipPath id="c1-l">
        <path d="M -80 -80 L 1010 -80 L 910 1160 L -80 1160 Z" />
      </clipPath>
      <clipPath id="c1-r">
        <path d="M 1010 -80 L 2000 -80 L 2000 1160 L 910 1160 Z" />
      </clipPath>
    </defs>
    <g clipPath="url(#c1-l)">
      <Gradient id="c1-cold" top="#5c7cfa" bottom="#364fc7" />
      <Floor color="#4263eb" />
      <HeroAs x={470} y={1000} scale={1.7} shirt="#8a99a8" expression="worried" facing={1} leftArm={150} rightArm={150} />
      <Sweat x={560} y={480} s={1.4} />
      <Sweat x={380} y={510} s={1.1} />
      <PaperStack x={250} y={1000} s={1.25} />
      <PaperStack x={470} y={1000} s={1.15} />
      <PaperStack x={700} y={1000} s={1.35} />
      {[
        [300, 540, -18],
        [660, 600, 22],
        [520, 360, 8],
      ].map(([px, py, r], i) => (
        <rect key={i} x={px - 60} y={py - 40} width={120} height={80} rx={4} fill={WHITE} strokeWidth={5} transform={`rotate(${r} ${px} ${py})`} />
      ))}
    </g>
    <g clipPath="url(#c1-r)">
      <Rays cx={1450} cy={600} r={1400} n={24} a="#ff922b" b="#ffa94d" />
      <Floor color="#e8590c" />
      <Glow id="c1-brain" x={1720} y={520} r={330} color="#fff3a0" opacity={0.9} />
      <Brain x={1720} y={1000} scale={1.4} mood="happy" leftArm={150} rightArm={150} />
      <Table x={1290} y={1000} s={1} w={460} />
      <rect x={1180} y={668} width={200} height={34} rx={4} fill={WHITE} strokeWidth={5} transform="rotate(-4 1280 685)" />
      <HeroAs x={1180} y={1000} scale={1.55} expression="happy" facing={1} leftArm={20} rightArm={70} rightItem={<Pencil s={1.2} />} />
      <Lightbulb x={1720} y={300} s={0.7} />
    </g>
    <path d="M 1010 -80 L 910 1160" stroke={WHITE} strokeWidth={22} />
    <path d="M 1010 -80 L 910 1160" strokeWidth={8} />
    <Vignette id="c1v" strength={0.3} />
    <Title x={500} y={140} text="FORCE IT" size={150} color={WHITE} rotate={-3} />
    <Title x={1420} y={140} text="TRICK IT" size={150} color={GOLD} rotate={-3} />
    <circle cx={960} cy={150} r={70} fill={RED} strokeWidth={8} />
    <text x={960} y={175} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={72} fill={WHITE} stroke="none">
      VS
    </text>
  </Stage>
);

// ---------- C2 — the staircase: a 2-minute notebook → a tidy desk → Hero relaxed at a laptop ----------
const STEP = [
  { x: 260, top: 860, color: "#ffd43b" },
  { x: 700, top: 660, color: "#69db7c" },
  { x: 1140, top: 460, color: "#4dabf7" },
];
export const NewThumb4: React.FC = () => (
  <Stage>
    <Rays cx={1400} cy={300} r={1800} n={26} a="#20c997" b="#38d9a9" />
    <Doodles w={W} h={H} color={WHITE} opacity={0.12} />
    {STEP.map((st, i) => (
      <rect key={i} x={st.x} y={st.top} width={440} height={1040 - st.top} fill={st.color} strokeWidth={8} />
    ))}
    <rect x={-80} y={1040} width={W + 160} height={120} fill="#0ca678" stroke="none" />
    <path d="M -80 1040 L 2000 1040" strokeWidth={8} />
    {/* step 1: the tiny start */}
    <Notebook x={420} y={860} s={0.9} />
    <Stopwatch x={600} y={770} s={0.6} t={2 / 60} />
    <text x={480} y={980} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={64} fill={INK} stroke="none">
      2 MIN
    </text>
    {/* step 2: organised desk */}
    <Table x={920} y={660} s={0.62} w={420} />
    <Coffee x={840} y={460} s={0.7} now={0.5} />
    <PaperStack x={990} y={474} s={0.4} />
    {/* step 3: Hero relaxed with his laptop */}
    <HeroAs x={1300} y={460} scale={1.05} expression="happy" facing={1} leftArm={30} rightArm={30} />
    <Laptop x={1470} y={460} s={0.9} />
    <path d="M 420 760 Q 600 560 760 600" stroke={WHITE} strokeWidth={14} strokeDasharray="1 26" />
    <path d="M 900 560 Q 1050 360 1200 400" stroke={WHITE} strokeWidth={14} strokeDasharray="1 26" />
    <Title x={470} y={170} text="JUST 2" size={180} color={WHITE} rotate={-4} />
    <Title x={470} y={350} text="MINUTES" size={150} color={GOLD} rotate={-4} />
  </Stage>
);

// ---------- C3 — A affects B: coffee + headphones beam a neon arrow into the Brain ----------
export const NewThumb5: React.FC = () => (
  <Stage>
    <Gradient id="c3-bg" top="#3b1d8f" bottom="#1b0f4d" />
    <Doodles w={W} h={H} color={WHITE} opacity={0.08} />
    <Glow id="c3-l" x={420} y={640} r={380} color="#ffd8a8" opacity={0.55} />
    <Glow id="c3-r" x={1480} y={620} r={460} color={GREEN_NEON} opacity={0.4} />
    <Coffee x={330} y={820} s={2.6} now={0.4} />
    <Headphones x={600} y={560} s={1.6} />
    <path d="M 820 640 Q 990 520 1150 600" stroke={GREEN_NEON} strokeWidth={70} opacity={0.35} />
    <path d="M 820 640 Q 990 520 1150 600" stroke={INK} strokeWidth={40} />
    <path d="M 820 640 Q 990 520 1150 600" stroke={GREEN_NEON} strokeWidth={26} />
    <path d="M 1110 530 L 1215 615 L 1095 670 Z" fill={GREEN_NEON} strokeWidth={8} />
    <Brain x={1480} y={1030} scale={2.1} mood="happy" leftArm={150} rightArm={150} lookX={-0.8} />
    {[0, 1, 2, 3, 4].map((i) => (
      <Sparkle key={i} x={1480 + Math.cos(i * 1.25) * 380} y={560 + Math.sin(i * 1.25) * 280} size={34} now={i * 0.6} color={i % 2 ? GOLD : GREEN_NEON} />
    ))}
    <Vignette id="c3v" strength={0.5} />
    <Title x={960} y={140} text="BRIBE YOUR BRAIN" size={170} color={WHITE} rotate={-3} />
  </Stage>
);

// ---------- C4 — Hero, calm, faces a giant brain-padlock that has clicked open ----------
export const NewThumb6: React.FC = () => (
  <Stage>
    <Rays cx={1300} cy={600} r={1700} n={26} a="#3b5bdb" b="#4c6ef5" />
    <Doodles w={W} h={H} color={WHITE} opacity={0.1} />
    <Glow id="c4-lock" x={1320} y={600} r={560} color="#fff3a0" opacity={0.85} />
    <BrainLock x={1320} y={660} s={1.25} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <Sparkle key={i} x={1320 + Math.cos(i * 1.05) * 470} y={600 + Math.sin(i * 1.05) * 330} size={40} now={i * 0.5} color={i % 2 ? GOLD : WHITE} />
    ))}
    <HeroAs x={430} y={1050} scale={2.2} expression="smug" facing={1} leftArm={15} rightArm={15} />
    <Vignette id="c4v" strength={0.35} />
    <Title x={960} y={130} text="UNLOCK YOUR BRAIN" size={160} color={WHITE} rotate={-3} />
  </Stage>
);
