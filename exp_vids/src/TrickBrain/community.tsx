// YouTube community-post carousel for "How To Trick Your Brain" — four 1:1 cards (1080x1080).
// Vector only: render as stills at frame 15 with --scale=2 for 2160x2160.
import React from "react";
import { Brain } from "../ExtremeWealth/lib/Brain";
import { Sparkle, Title } from "../ExtremeWealth/lib/draw";
import { Stopwatch } from "../ExtremeWealth/lib/props5";
import { GOLD, HAND_FONT, INK, RED, TITLE_FONT, WHITE } from "../ExtremeWealth/lib/theme";
import { Hero } from "./lib/cast";
import { CakeSlice, Plate, RedX } from "./part1/props";
import { Padlock } from "./part3/props";
import { Couch, Zzz } from "./part5/props";

const S = 1080;

export const Card: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <svg viewBox={`0 0 ${S} ${S}`} width={S} height={S} style={{ position: "absolute", inset: 0 }}>
    <g stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none">
      {children}
    </g>
  </svg>
);

export const Rays: React.FC<{ readonly cx: number; readonly cy: number; readonly a: string; readonly b: string; readonly n?: number }> = ({ cx, cy, a, b, n = 22 }) => (
  <g stroke="none">
    <rect x={0} y={0} width={S} height={S} fill={a} />
    {Array.from({ length: n }, (_, i) => {
      const a0 = (i / n) * Math.PI * 2;
      const a1 = ((i + 0.5) / n) * Math.PI * 2;
      const r = 2000;
      return <path key={i} d={`M ${cx} ${cy} L ${cx + Math.cos(a0) * r} ${cy + Math.sin(a0) * r} L ${cx + Math.cos(a1) * r} ${cy + Math.sin(a1) * r} Z`} fill={b} />;
    })}
  </g>
);

export const Vignette: React.FC<{ readonly id: string }> = ({ id }) => (
  <>
    <defs>
      <radialGradient id={id} cx="50%" cy="45%" r="75%">
        <stop offset="55%" stopColor="#000" stopOpacity={0} />
        <stop offset="100%" stopColor="#000" stopOpacity={0.4} />
      </radialGradient>
    </defs>
    <rect x={0} y={0} width={S} height={S} fill={`url(#${id})`} stroke="none" />
  </>
);

// Bottom caption strip + channel tag and "n/4" page marker
export const Footer: React.FC<{ readonly n: number; readonly text: string; readonly accent: string }> = ({ n, text, accent }) => (
  <g>
    <rect x={50} y={880} width={980} height={120} rx={30} fill={WHITE} strokeWidth={8} />
    <text x={540} y={955} textAnchor="middle" fontFamily={HAND_FONT} fontSize={50} fill={INK} stroke="none">
      {text}
    </text>
    <rect x={60} y={1018} width={330} height={46} rx={23} fill={INK} stroke="none" />
    <text x={225} y={1050} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill={GOLD} stroke="none" letterSpacing={1}>
      BAZINGA REALITY
    </text>
    <rect x={930} y={1018} width={90} height={46} rx={23} fill={accent} stroke={INK} strokeWidth={5} />
    <text x={975} y={1051} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={WHITE} stroke="none">
      {n}/4
    </text>
  </g>
);

// 1 — the hook: "YOU'RE NOT LAZY"
export const Post1: React.FC = () => (
  <Card>
    <Rays cx={540} cy={560} a="#0b7285" b="#12a39a" />
    <Hero x={290} y={870} scale={1.75} expression="shock" leftArm={160} rightArm={160} />
    <Brain x={800} y={860} scale={1.25} mood="scared" leftArm={140} rightArm={140} lookX={-0.7} />
    <g transform="rotate(-6 760 330)">
      <rect x={500} y={235} width={520} height={190} rx={26} fill={WHITE} strokeWidth={12} />
      <Title x={760} y={340} text="LAZY" size={170} color={RED} />
    </g>
    <RedX x={760} y={330} r={160} progress={1} width={32} />
    <Vignette id="p1v" />
    <Title x={540} y={115} text="YOU'RE NOT" size={130} color={WHITE} rotate={-3} />
    <Footer n={1} accent="#0b7285" text="Your brain is dodging a bad feeling." />
  </Card>
);

// 2 — the 2-minute rule
export const Post2: React.FC = () => (
  <Card>
    <Rays cx={700} cy={520} a="#d9480f" b="#ff6b35" />
    <Hero x={300} y={870} scale={1.7} expression="grin" leftArm={170} rightArm={60} facing={1} />
    <Stopwatch x={760} y={560} s={1.25} t={0} />
    <text x={760} y={685} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={78} fill={RED} stroke="none">
      2:00
    </text>
    {[0, 1, 2, 3].map((i) => (
      <Sparkle key={i} x={760 + Math.cos(i * 1.6 + 0.4) * 230} y={560 + Math.sin(i * 1.6 + 0.4) * 210} size={36} now={i * 0.5} color={GOLD} />
    ))}
    <Vignette id="p2v" />
    <Title x={540} y={120} text="THE 2-MINUTE" size={115} color={WHITE} rotate={-3} />
    <Title x={560} y={265} text="RULE" size={150} color={GOLD} rotate={-3} />
    <Footer n={2} accent="#d9480f" text="Shrink it till it's too small to fear." />
  </Card>
);

// 3 — temptation bundling: the treat stays locked until the task is done
export const Post3: React.FC = () => (
  <Card>
    <Rays cx={540} cy={560} a="#5b21b6" b="#7c3aed" />
    <Brain x={330} y={860} scale={1.9} mood="shock" leftArm={150} rightArm={110} lookX={0.8} />
    <Plate x={790} y={670} s={1.3}>
      <CakeSlice now={0.6} glow={1} />
    </Plate>
    <Padlock x={790} y={740} s={1.2} open={0} />
    <Vignette id="p3v" />
    <Title x={540} y={120} text="LOCK THE" size={120} color={WHITE} rotate={-3} />
    <Title x={560} y={275} text="TREAT" size={160} color={GOLD} rotate={-3} />
    <Footer n={3} accent="#5b21b6" text="Fun only while doing the boring task." />
  </Card>
);

// 4 — strategic laziness: rest on purpose
export const Post4: React.FC = () => (
  <Card>
    <Rays cx={540} cy={600} a="#1c2a5a" b="#253a78" />
    {[
      [120, 380],
      [960, 420],
      [880, 640],
      [170, 640],
    ].map(([x, y], i) => (
      <Sparkle key={i} x={x} y={y} size={26} now={i * 0.7 + 0.2} color={GOLD} />
    ))}
    <Couch x={540} y={860} s={1.15} />
    <Hero x={540} y={780} scale={1.5} expression="blissful" leftArm={20} rightArm={20} sitting />
    <Zzz x={610} y={480} now={0.4} s={1.1} />
    <Vignette id="p4v" />
    <Title x={540} y={120} text="REST IS A" size={120} color={WHITE} rotate={-3} />
    <Title x={560} y={275} text="WEAPON" size={160} color={GOLD} rotate={-3} />
    <Footer n={4} accent="#253a78" text="Full video on the channel now ▶" />
  </Card>
);
