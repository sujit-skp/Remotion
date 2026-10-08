// Channel branding for "Bazinga Reality" + thumbnails for "How To Trick Your Brain".
// Everything is vector, so it renders sharp at any --scale (thumbnails: 1920x1080 x4 = 8K).
import React from "react";
import { Floor, Gradient } from "../ExtremeWealth/lib/backgrounds";
import { Brain } from "../ExtremeWealth/lib/Brain";
import { Sparkle, Stage, Title } from "../ExtremeWealth/lib/draw";
import { Stopwatch } from "../ExtremeWealth/lib/props5";
import {
  GOLD,
  H,
  INK,
  RED,
  TITLE_FONT,
  W,
  WHITE,
} from "../ExtremeWealth/lib/theme";
import { Hero } from "./lib/cast";
import {
  BrainShades,
  CakeSlice,
  CoinPurse,
  HeroAs,
  Plate,
  RedX,
  SoggyBroccoli,
  Wand,
} from "./part1/props";
import { BrickWall } from "./part2/props";

// ---------- shared pieces ----------

// Same stroke defaults as Stage, for canvases that are not 1920x1080
// Export these at frame 15 (STILL_FRAME): every character has its eyes open there (frame 0 lands on a blink)
export const STILL_FRAME = 15;
const Canvas: React.FC<{
  readonly w: number;
  readonly h: number;
  readonly children: React.ReactNode;
}> = ({ w, h, children }) => (
  <svg
    viewBox={`0 0 ${w} ${h}`}
    width={w}
    height={h}
    style={{ position: "absolute", inset: 0 }}
  >
    <g
      stroke={INK}
      strokeWidth={6}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      {children}
    </g>
  </svg>
);
const Still: React.FC<{ readonly children: React.ReactNode }> = ({
  children,
}) => <Stage>{children}</Stage>;

// Radiating comic-burst rays from (cx, cy)
export const Rays: React.FC<{
  readonly cx: number;
  readonly cy: number;
  readonly r: number;
  readonly n?: number;
  readonly a: string;
  readonly b: string;
  readonly spin?: number;
}> = ({ cx, cy, r, n = 24, a, b, spin = 0 }) => (
  <g stroke="none">
    <circle cx={cx} cy={cy} r={r} fill={a} />
    {Array.from({ length: n }, (_, i) => {
      const a0 = ((i * 2) / (n * 2)) * Math.PI * 2 + spin;
      const a1 = ((i * 2 + 1) / (n * 2)) * Math.PI * 2 + spin;
      return (
        <path
          key={i}
          d={`M ${cx} ${cy} L ${cx + Math.cos(a0) * r} ${cy + Math.sin(a0) * r} L ${cx + Math.cos(a1) * r} ${cy + Math.sin(a1) * r} Z`}
          fill={b}
        />
      );
    })}
  </g>
);

// Spiky speech-burst outline ("BAZINGA!" balloon)
const burstPath = (
  cx: number,
  cy: number,
  r1: number,
  r2: number,
  n: number,
  wob = 0.08,
) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
    const r = (i % 2 ? r2 : r1) * (1 + Math.sin(i * 2.3) * wob);
    return `${i ? "L" : "M"} ${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}`;
  }).join(" ") + " Z";

// Elliptical comic burst: outer radii rx/ry, spikes dip to `inner` of that, n spikes
const burstEllipse = (
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  inner: number,
  n: number,
) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
    const k = i % 2 ? inner : 1;
    return `${i ? "L" : "M"} ${cx + Math.cos(a) * rx * k} ${cy + Math.sin(a) * ry * k}`;
  }).join(" ") + " Z";

export const Vignette: React.FC<{
  readonly id: string;
  readonly w?: number;
  readonly h?: number;
  readonly strength?: number;
}> = ({ id, w = W, h = H, strength = 0.45 }) => (
  <>
    <defs>
      <radialGradient id={id} cx="50%" cy="50%" r="75%">
        <stop offset="58%" stopColor="#000" stopOpacity={0} />
        <stop offset="100%" stopColor="#000" stopOpacity={strength} />
      </radialGradient>
    </defs>
    <rect
      x={-80}
      y={-80}
      width={w + 160}
      height={h + 160}
      fill={`url(#${id})`}
      stroke="none"
    />
  </>
);

// Small doodles that tile a background (lightbulbs, gears, question marks, sparks)
export const Doodles: React.FC<{
  readonly w: number;
  readonly h: number;
  readonly color: string;
  readonly opacity?: number;
}> = ({ w, h, color, opacity = 0.18 }) => (
  <g stroke={color} strokeWidth={7} opacity={opacity}>
    {Array.from({ length: Math.round((w * h) / 90000) }, (_, i) => {
      const x = (i * 337) % w;
      const y = (i * 211 + (i % 3) * 97) % h;
      const k = i % 4;
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${(i * 37) % 360})`}>
          {k === 0 && (
            <path d="M -18 10 Q -30 -20 0 -32 Q 30 -20 18 10 Z M -10 18 L 10 18 M -8 26 L 8 26" />
          )}
          {k === 1 && (
            <path d="M -14 -16 Q 0 -34 14 -16 Q 14 -4 0 2 L 0 12 M 0 24 L 0 26" />
          )}
          {k === 2 && (
            <g>
              <circle r={16} />
              {[0, 60, 120, 180, 240, 300].map((a) => (
                <path key={a} d="M 0 -16 L 0 -26" transform={`rotate(${a})`} />
              ))}
            </g>
          )}
          {k === 3 && (
            <path d="M -18 0 L 18 0 M 0 -18 L 0 18 M -12 -12 L 12 12 M 12 -12 L -12 12" />
          )}
        </g>
      );
    })}
  </g>
);

// ---------- 1. Channel logo (1024x1024, shown as a circle) ----------

// A — "B!" comic burst on a sunburst disc
export const LogoBurst: React.FC = () => (
  <Canvas w={1024} h={1024}>
    <Rays cx={512} cy={512} r={760} n={20} a="#ffb02e" b="#ffcf3f" />
    <path
      d={burstPath(512, 520, 420, 330, 14, 0.06)}
      fill={RED}
      strokeWidth={22}
    />
    <path
      d={burstPath(512, 520, 360, 290, 14, 0.06)}
      fill="#ff5a3c"
      stroke="none"
    />
    <Title x={482} y={655} text="B" size={520} color={WHITE} rotate={-6} />
    <Title x={752} y={600} text="!" size={420} color={GOLD} rotate={10} />
    {[
      [200, 220, 46],
      [830, 200, 38],
      [860, 820, 44],
      [190, 830, 34],
    ].map(([x, y, s], i) => (
      <Sparkle key={i} x={x} y={y} size={s} now={i * 0.6 + 0.4} color={WHITE} />
    ))}
  </Canvas>
);

// B — the Brain mascot, wide-eyed, bursting out of a "BAZINGA" badge
export const LogoBrain: React.FC = () => (
  <Canvas w={1024} h={1024}>
    <Rays cx={512} cy={512} r={760} n={18} a="#16b8ac" b="#12a39a" />
    <circle
      cx={512}
      cy={512}
      r={470}
      fill="none"
      stroke={WHITE}
      strokeWidth={26}
      opacity={0.9}
    />
    <Brain
      x={512}
      y={700}
      scale={1.55}
      mood="shock"
      leftArm={150}
      rightArm={150}
      lookY={-0.2}
    />
    <rect
      x={150}
      y={720}
      width={724}
      height={150}
      rx={40}
      fill={RED}
      strokeWidth={14}
      transform="rotate(-4 512 795)"
    />
    <Title
      x={512}
      y={840}
      text="BAZINGA!"
      size={130}
      color={WHITE}
      rotate={-4}
    />
  </Canvas>
);

// ---------- 2. Channel banner (2560x1440; safe area 1546x423 in the centre) ----------

const SAFE = { x: 507, y: 508, w: 1546, h: 423 };
export const Banner: React.FC = () => (
  <Canvas w={2560} h={1440}>
    <defs>
      <linearGradient id="banner-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3b1f8f" />
        <stop offset="0.5" stopColor="#7b2ff7" />
        <stop offset="1" stopColor="#ff5a8a" />
      </linearGradient>
    </defs>
    <rect
      x={0}
      y={0}
      width={2560}
      height={1440}
      fill="url(#banner-bg)"
      stroke="none"
    />
    <Rays
      cx={1280}
      cy={720}
      r={1600}
      n={36}
      a="rgba(255,255,255,0)"
      b="rgba(255,255,255,0.07)"
    />
    <Doodles w={2560} h={1440} color={WHITE} opacity={0.16} />
    {/* title burst — sized to sit fully inside the "all devices" safe area (1546x423) */}
    <path
      d={burstEllipse(1280, 722, 735, 196, 0.8, 26)}
      fill="#ffcf3f"
      strokeWidth={12}
    />
    <Title
      x={1280}
      y={745}
      text="BAZINGA REALITY"
      size={146}
      color={WHITE}
      rotate={-2}
    />
    <Title
      x={1280}
      y={842}
      text="REAL SCIENCE. RIDICULOUS DRAWINGS."
      size={44}
      color={RED}
      rotate={-2}
    />
    {/* the cast, fully inside the desktop strip (y 508–931), outside the mobile-safe area */}
    <Hero
      x={330}
      y={912}
      scale={1.0}
      expression="happy"
      leftArm={150}
      rightArm={30}
      facing={1}
    />
    <Brain
      x={2230}
      y={905}
      scale={1.15}
      mood="happy"
      leftArm={150}
      rightArm={40}
      lookX={-0.6}
    />
    {[
      [470, 560],
      [2090, 560],
      [470, 880],
      [2090, 880],
    ].map(([x, y], i) => (
      <Sparkle key={i} x={x} y={y} size={30} now={i * 0.8 + 0.3} color={GOLD} />
    ))}
    {/* invisible guide: SAFE area (kept for reference while editing) */}
    <rect
      x={SAFE.x}
      y={SAFE.y}
      width={SAFE.w}
      height={SAFE.h}
      fill="none"
      stroke="none"
    />
  </Canvas>
);

// ---------- 3. Thumbnails (1920x1080 → render --scale=4 for 8K) ----------
// Rules: one big emotion, 3–4 words, high contrast, nothing important in the bottom-right (timestamp).

// T1 — "TRICK YOUR BRAIN": Hero the magician casts a spell on a shocked giant Brain
export const Thumb1: React.FC = () => (
  <Still>
    <Rays cx={1250} cy={560} r={1500} n={26} a="#5b21b6" b="#7c3aed" />
    <Doodles w={W} h={H} color={WHITE} opacity={0.12} />
    <Brain
      x={1180}
      y={1130}
      scale={3.1}
      mood="shock"
      leftArm={160}
      rightArm={160}
      lookX={-0.9}
      lookY={-0.2}
    />
    <HeroAs
      x={380}
      y={1160}
      scale={2.45}
      hat="tophat"
      hatColor={INK}
      expression="smug"
      facing={1}
      rightArm={120}
      leftArm={30}
      rightItem={<Wand s={0.9} now={0.5} />}
    />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <Sparkle
        key={i}
        x={760 + Math.cos(i * 1.05) * 200}
        y={300 + Math.sin(i * 1.05) * 160}
        size={44}
        now={i * 0.5}
        color={GOLD}
      />
    ))}
    <Vignette id="t1v" />
    <Title
      x={1470}
      y={190}
      text="TRICK YOUR"
      size={160}
      color={WHITE}
      rotate={-4}
    />
    <Title x={1500} y={375} text="BRAIN" size={240} color={GOLD} rotate={-4} />
  </Still>
);

// T2 — "YOUR BRAIN IS CHEAP": smug Brain in shades hugging a coin purse, cake beats broccoli
export const Thumb2: React.FC = () => (
  <Still>
    <Rays cx={760} cy={620} r={1600} n={24} a="#f59f00" b="#ffd43b" />
    <Floor color="#e67700" />
    <Brain
      x={760}
      y={1060}
      scale={3.2}
      mood="happy"
      leftArm={120}
      rightArm={120}
      lookX={0.5}
    />
    <BrainShades x={760} y={1060} scale={3.2} />
    <CoinPurse x={760} y={860} s={1.6} />
    <Plate x={1560} y={760} s={1.5}>
      <CakeSlice now={0.6} glow={1} />
    </Plate>
    <Plate x={1700} y={1000} s={0.9}>
      <SoggyBroccoli now={0.6} />
    </Plate>
    <RedX x={1700} y={940} r={110} progress={1} width={26} />
    <Vignette id="t2v" strength={0.35} />
    <Title
      x={1450}
      y={190}
      text="YOUR BRAIN"
      size={170}
      color={WHITE}
      rotate={-4}
    />
    <Title
      x={1440}
      y={385}
      text="IS CHEAP"
      size={210}
      color={RED}
      rotate={-4}
    />
  </Still>
);

// T3 — "YOU'RE NOT LAZY": Hero, shocked, as the big red LAZY label gets crossed out
export const Thumb3: React.FC = () => (
  <Still>
    <Gradient id="t3bg" top="#0b7285" bottom="#12a39a" />
    <Rays
      cx={600}
      cy={560}
      r={1500}
      n={22}
      a="rgba(255,255,255,0)"
      b="rgba(255,255,255,0.08)"
    />
    <Hero
      x={560}
      y={1200}
      scale={2.9}
      expression="shock"
      leftArm={160}
      rightArm={160}
    />
    <g transform="rotate(-6 1350 600)">
      <rect
        x={950}
        y={470}
        width={820}
        height={270}
        rx={30}
        fill={WHITE}
        strokeWidth={14}
      />
      <Title x={1360} y={680} text="LAZY" size={240} color={RED} rotate={0} />
    </g>
    <RedX x={1360} y={600} r={240} progress={1} width={40} />
    <Vignette id="t3v" />
    <Title
      x={1330}
      y={185}
      text="YOU'RE"
      size={150}
      color={WHITE}
      rotate={-3}
    />
    <Title
      x={1330}
      y={960}
      text="NOT LAZY!"
      size={190}
      color={GOLD}
      rotate={-3}
    />
  </Still>
);

// T4 — "2 MINUTES": Hero bursts through the brick wall, a giant stopwatch reads 2:00
export const Thumb4: React.FC = () => (
  <Still>
    <Rays cx={1300} cy={500} r={1600} n={24} a="#d9480f" b="#ff6b35" />
    <Floor color="#5c2b0e" />
    <BrickWall x={760} w={360} h={900} id="t4wall" />
    {/* bricks flying out */}
    {Array.from({ length: 10 }, (_, i) => (
      <rect
        key={i}
        x={-55}
        y={-28}
        width={110}
        height={56}
        rx={6}
        fill="#c2552d"
        strokeWidth={6}
        transform={`translate(${980 + (i % 5) * 120} ${260 + Math.floor(i / 5) * 360 + (i % 3) * 60}) rotate(${i * 41})`}
      />
    ))}
    <Hero
      x={1150}
      y={1170}
      scale={2.7}
      expression="grin"
      leftArm={170}
      rightArm={60}
      facing={1}
      walkPhase={1.2}
    />
    <g transform="translate(1600 330)">
      <Stopwatch x={0} y={0} s={1.5} t={0} />
    </g>
    <text
      x={1600}
      y={385}
      textAnchor="middle"
      fontFamily={TITLE_FONT}
      fontSize={118}
      fill={RED}
      stroke="none"
    >
      2:00
    </text>
    <Vignette id="t4v" strength={0.4} />
    <Title
      x={420}
      y={180}
      text="2-MINUTE"
      size={150}
      color={WHITE}
      rotate={-4}
    />
    <Title x={430} y={360} text="TRICK" size={210} color={GOLD} rotate={-4} />
  </Still>
);
