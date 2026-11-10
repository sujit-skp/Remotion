// Story 8 places, drawn at a bug's-eye scale: grass blades taller than Milo, mushrooms like little houses, dandelions like
// trees. Five distinct places (meadow, brook, berry tree, Shiver Hill, inside Cozy Hill) + the snowy night outside.
// Every set is 1920×1080 at camera zoom 1 (the wide shot); closer shots are crops of the same set (still shots + cuts).
import React from "react";
import { A, blend, ink } from "./theme";

const olB = (fill: string, w = 3) => ({ stroke: ink(fill, 0.6), strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
const rnd = (seed: number) => {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
};

// ---------------------------------------------------------------- sky + weather
export type SkyMode = "day" | "afternoon" | "twilight" | "night";
const SKIES: Record<SkyMode, [string, string, string]> = {
  day: ["#38b6ff", "#8fd8ff", "#fff0c2"],
  afternoon: ["#4aa8ff", "#a8dcff", "#ffe2b0"],
  twilight: ["#6a5cf0", "#a88cf5", "#8fd8ff"],
  night: ["#1c2f8f", "#3448b8", "#5a70d8"],
};
export const Sky: React.FC<{ mode: SkyMode; id: string; w?: number }> = ({ mode, id, w = 1920 }) => {
  const [a, b, c] = SKIES[mode];
  return (
    <>
      <defs>
        <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={a} />
          <stop offset="55%" stopColor={b} />
          <stop offset="100%" stopColor={c} />
        </linearGradient>
      </defs>
      <rect x={-40} y={0} width={w + 80} height={1080} fill={`url(#sky-${id})`} />
    </>
  );
};

export const SmileSun: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 95 }) => (
  <g>
    <circle cx={x} cy={y} r={r * 1.7} fill="#fff6b0" opacity={0.45} />
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return <line key={i} x1={x + Math.cos(a) * r * 1.15} y1={y + Math.sin(a) * r * 1.15} x2={x + Math.cos(a) * r * 1.42} y2={y + Math.sin(a) * r * 1.42} stroke="#ffc21f" strokeWidth={14} strokeLinecap="round" />;
    })}
    <circle cx={x} cy={y} r={r} fill="#ffe14a" {...olB("#ffe14a", 4)} />
    <circle cx={x - r * 0.32} cy={y - r * 0.1} r={r * 0.09} fill="#8a4a10" />
    <circle cx={x + r * 0.32} cy={y - r * 0.1} r={r * 0.09} fill="#8a4a10" />
    <path d={`M ${x - r * 0.35} ${y + r * 0.22} Q ${x} ${y + r * 0.55} ${x + r * 0.35} ${y + r * 0.22}`} fill="none" stroke="#8a4a10" strokeWidth={7} strokeLinecap="round" />
    <ellipse cx={x - r * 0.55} cy={y + r * 0.2} rx={r * 0.14} ry={r * 0.08} fill="#ff9f6a" />
    <ellipse cx={x + r * 0.55} cy={y + r * 0.2} rx={r * 0.14} ry={r * 0.08} fill="#ff9f6a" />
  </g>
);

export const Cloud: React.FC<{ x: number; y: number; s?: number; col?: string }> = ({ x, y, s = 1, col = "#ffffff" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={col} {...olB(col, 2.5)}>
    <path d="M -120 30 Q -150 30 -150 0 Q -150 -35 -110 -35 Q -100 -80 -50 -80 Q -20 -115 30 -95 Q 80 -110 100 -60 Q 150 -60 150 -10 Q 155 30 120 30 Z" />
  </g>
);

export const Moon: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 80 }) => (
  <g>
    <circle cx={x} cy={y} r={r * 2.2} fill="url(#an-glow)" opacity={0.55} />
    <path d={`M ${x} ${y - r} A ${r} ${r} 0 1 0 ${x} ${y + r} A ${r * 0.72} ${r} 0 1 1 ${x} ${y - r} Z`} fill="#fff1a8" {...olB("#fff1a8", 3)} />
    <circle cx={x - r * 0.42} cy={y - r * 0.1} r={r * 0.07} fill="#8a6a2a" />
    <path d={`M ${x - r * 0.62} ${y + r * 0.22} Q ${x - r * 0.45} ${y + r * 0.38} ${x - r * 0.3} ${y + r * 0.24}`} fill="none" stroke="#8a6a2a" strokeWidth={5} strokeLinecap="round" />
  </g>
);

export const Stars: React.FC<{ n?: number; seed?: number; t?: number }> = ({ n = 40, seed = 3, t = 0 }) => {
  const r = rnd(seed);
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x = r() * 1920;
        const y = r() * 520;
        const s = 5 + r() * 9;
        const tw = 0.6 + 0.4 * Math.sin(t * 3 + i);
        return <path key={i} d={`M ${x} ${y - s} L ${x + s * 0.3} ${y - s * 0.3} L ${x + s} ${y} L ${x + s * 0.3} ${y + s * 0.3} L ${x} ${y + s} L ${x - s * 0.3} ${y + s * 0.3} L ${x - s} ${y} L ${x - s * 0.3} ${y - s * 0.3} Z`} fill="#ffe680" opacity={tw} />;
      })}
    </g>
  );
};

export const Snow: React.FC<{ n?: number; seed?: number; t?: number; wind?: number }> = ({ n = 60, seed = 5, t = 0, wind = -40 }) => {
  const r = rnd(seed);
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x0 = r() * 2100;
        const sp = 60 + r() * 70;
        const y = ((r() * 1200 + t * sp) % 1200) - 60;
        const x = ((x0 + t * wind + Math.sin(t * 1.5 + i) * 18) % 2000 + 2000) % 2000 - 40;
        const s = 4 + r() * 7;
        return <circle key={i} cx={x} cy={y} r={s} fill="#ffffff" opacity={0.92} />;
      })}
    </g>
  );
};

export const Leaves: React.FC<{ n?: number; seed?: number; t?: number; w?: number }> = ({ n = 16, seed = 7, t = 0, w = 1920 }) => {
  const r = rnd(seed);
  const cols = ["#ff5a3a", "#ff9a1f", "#ffc21f", "#e8402a"];
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x0 = r() * w;
        const y = ((r() * 1100 + t * (50 + r() * 40)) % 1140) - 60;
        const x = x0 + Math.sin(t * 1.2 + i * 1.7) * 40;
        const rot = (t * 60 + i * 40) % 360;
        const c = cols[i % 4];
        return <path key={i} transform={`translate(${x} ${y}) rotate(${rot})`} d="M 0 -16 Q 14 -6 0 16 Q -14 -6 0 -16 Z" fill={c} {...olB(c, 2)} />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- bug-scale plants and props
export const GrassBlade: React.FC<{ x: number; y: number; h: number; lean?: number; col?: string; snow?: boolean }> = ({ x, y, h, lean = 0, col = "#4fcf5a", snow = false }) => (
  <g>
    <path d={`M ${x - 14} ${y} Q ${x - 10 + lean * 0.4} ${y - h * 0.6} ${x + lean} ${y - h} Q ${x + 10 + lean * 0.4} ${y - h * 0.6} ${x + 14} ${y} Z`} fill={col} {...olB(col, 2.5)} />
    {snow && <circle cx={x + lean} cy={y - h + 6} r={9} fill="#ffffff" />}
  </g>
);

export const GrassFringe: React.FC<{ y: number; x0?: number; x1?: number; seed?: number; hMin?: number; hMax?: number; cols?: string[]; snow?: boolean }> = ({
  y,
  x0 = -40,
  x1 = 1960,
  seed = 1,
  hMin = 60,
  hMax = 160,
  cols = ["#4fcf5a", "#6fdc4a", "#3fbf6a"],
  snow = false,
}) => {
  const r = rnd(seed);
  const out: React.ReactNode[] = [];
  for (let x = x0; x < x1; x += 22 + r() * 26) out.push(<GrassBlade key={x} x={x} y={y + r() * 10} h={hMin + r() * (hMax - hMin)} lean={(r() - 0.5) * 50} col={cols[Math.floor(r() * cols.length)]} snow={snow} />);
  return <g>{out}</g>;
};

export const Mushroom: React.FC<{ x: number; y: number; s?: number; cap?: string }> = ({ x, y, s = 1, cap = "#ff4f4f" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -28 0 Q -34 -70 -22 -110 L 22 -110 Q 34 -70 28 0 Z" fill="#fff4e0" {...olB("#fff4e0", 3)} />
    <path d="M -110 -100 Q -100 -200 0 -205 Q 100 -200 110 -100 Q 0 -80 -110 -100 Z" fill={cap} {...olB(cap, 3.5)} />
    {[[-55, -150, 16], [10, -175, 13], [55, -130, 15], [-15, -125, 10]].map(([cx, cy, r]) => (
      <circle key={cx} cx={cx} cy={cy} r={r} fill="#ffffff" />
    ))}
  </g>
);

export const Dandelion: React.FC<{ x: number; y: number; h: number; s?: number; t?: number }> = ({ x, y, h, s = 1, t = 0 }) => {
  const sway = Math.sin(t * 1.3 + x) * 6;
  const tx = x + sway;
  const ty = y - h;
  return (
    <g>
      <path d={`M ${x} ${y} Q ${x + 10} ${y - h * 0.5} ${tx} ${ty}`} fill="none" stroke="#5ccf4a" strokeWidth={12 * s} strokeLinecap="round" />
      <circle cx={tx} cy={ty} r={95 * s} fill="#ffffff" opacity={0.95} stroke="#d8e6f0" strokeWidth={3} />
      {Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI * 2;
        return <line key={i} x1={tx} y1={ty} x2={tx + Math.cos(a) * 88 * s} y2={ty + Math.sin(a) * 88 * s} stroke="#e4eef6" strokeWidth={2.5} />;
      })}
      <circle cx={tx} cy={ty} r={12 * s} fill="#c9d48a" />
    </g>
  );
};

export const Flower: React.FC<{ x: number; y: number; h: number; col: string; s?: number }> = ({ x, y, h, col, s = 1 }) => (
  <g>
    <path d={`M ${x} ${y} L ${x} ${y - h}`} stroke="#4fbf4a" strokeWidth={8 * s} strokeLinecap="round" />
    <ellipse cx={x + 18 * s} cy={y - h * 0.45} rx={22 * s} ry={9 * s} fill="#5ccf4a" transform={`rotate(-30 ${x + 18 * s} ${y - h * 0.45})`} />
    {Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2;
      return <circle key={i} cx={x + Math.cos(a) * 22 * s} cy={y - h + Math.sin(a) * 22 * s} r={16 * s} fill={col} {...olB(col, 2)} />;
    })}
    <circle cx={x} cy={y - h} r={13 * s} fill="#ffd21f" {...olB("#ffd21f", 2)} />
  </g>
);

export const BigLeaf: React.FC<{ x: number; y: number; s?: number; rot?: number; col?: string; glow?: boolean }> = ({ x, y, s = 1, rot = 0, col = "#ff7a1f", glow = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow && <ellipse cx={0} cy={10} rx={110} ry={50} fill="#fff3b0" opacity={0.75} />}
    <path d="M -90 0 Q -40 -60 30 -40 Q 80 -30 95 0 Q 70 30 20 38 Q -50 40 -90 0 Z" fill={col} {...olB(col, 3)} />
    <path d="M -90 0 Q 0 -6 95 0 M -40 -2 L -10 -30 M 0 -3 L 30 -30 M -30 0 L 0 26 M 20 0 L 45 24" fill="none" stroke={ink(col, 0.75)} strokeWidth={4} strokeLinecap="round" />
  </g>
);

export const RoundTree: React.FC<{ x: number; y: number; s?: number; cols?: [string, string] }> = ({ x, y, s = 1, cols = ["#ff8a1f", "#ffb52e"] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -24 0 L -18 -160 L 18 -160 L 24 0 Z" fill="#a8622a" {...olB("#a8622a", 3)} />
    <circle cx={-60} cy={-200} r={80} fill={cols[0]} {...olB(cols[0], 3)} />
    <circle cx={60} cy={-210} r={85} fill={cols[0]} {...olB(cols[0], 3)} />
    <circle cx={0} cy={-280} r={95} fill={cols[1]} {...olB(cols[1], 3)} />
  </g>
);

const Pebbles: React.FC<{ x: number; y: number; n?: number; seed?: number }> = ({ x, y, n = 4, seed = 2 }) => {
  const r = rnd(seed);
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const c = ["#c9d2e8", "#d8cfc0", "#b8c6dc"][i % 3];
        return <ellipse key={i} cx={x + i * 46 + r() * 10} cy={y - r() * 6} rx={26 + r() * 14} ry={15 + r() * 6} fill={c} {...olB(c, 2.5)} />;
      })}
    </g>
  );
};

// Cozy Hill: a round grassy mound with a round wooden door, round windows and a chimney
export const CozyHill: React.FC<{ x: number; y: number; s?: number; snow?: boolean; night?: boolean; open?: number }> = ({ x, y, s = 1, snow = false, night = false, open = 0 }) => {
  const g = snow ? "#f4f8ff" : "#5fd25a";
  const win = night ? "#ffd84a" : "#fff0a0";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={150} y={-470} width={60} height={110} rx={8} fill="#d8735a" {...olB("#d8735a", 3)} />
      {snow && <ellipse cx={180} cy={-472} rx={40} ry={14} fill="#ffffff" />}
      <path d="M -420 0 Q -400 -380 0 -420 Q 400 -380 420 0 Z" fill={g} {...olB(g, 3.5)} />
      {/* round windows */}
      {[-250, 250].map((wx) => (
        <g key={wx}>
          {night && <circle cx={wx} cy={-170} r={90} fill="#ffe680" opacity={0.35} />}
          <circle cx={wx} cy={-170} r={52} fill={win} stroke="#8a5a2a" strokeWidth={12} />
          <path d={`M ${wx - 50} -170 L ${wx + 50} -170 M ${wx} -220 L ${wx} -120`} stroke="#8a5a2a" strokeWidth={7} />
        </g>
      ))}
      {/* round door */}
      {night && <ellipse cx={0} cy={-120} rx={170} ry={150} fill="#ffe680" opacity={0.35} />}
      <path d="M -105 0 L -105 -120 A 105 105 0 0 1 105 -120 L 105 0 Z" fill="#ffd96a" stroke="#8a5a2a" strokeWidth={14} />
      <g transform={`translate(-105 0) scale(${1 - open * 0.85} 1)`}>
        <path d="M 0 0 L 0 -120 A 105 105 0 0 1 210 -120 L 210 0 Z" fill="#c9763a" {...olB("#c9763a", 3)} />
        {[50, 105, 160].map((dx) => (
          <line key={dx} x1={dx} y1={-8} x2={dx} y2={dx === 105 ? -218 : -200} stroke="#a8582a" strokeWidth={5} />
        ))}
        <circle cx={170} cy={-100} r={12} fill="#ffd21f" {...olB("#ffd21f", 2)} />
      </g>
      <path d="M -130 0 L 130 0" stroke="#d8b080" strokeWidth={16} strokeLinecap="round" />
      {snow && <path d="M -420 0 Q -400 -380 0 -420 Q 400 -380 420 0" fill="none" stroke="#dce8ff" strokeWidth={8} />}
    </g>
  );
};

// ---------------------------------------------------------------- 1. Whispering Meadow (Cozy Hill + Sunny's stump)
export const MEADOW = { hill: 400, stump: 2600, groundY: 900, W: 4800 };
/** Feet line on the meadow path (characters walk along it from Cozy Hill's door to Sunny's stage). */
export const meadowFeet = (x: number) => (x < 400 ? 905 : x < 1000 ? 905 + ((x - 400) / 600) * 85 : 990);
// Calm on purpose (user, 2026-11-10: "characters are barely visible because the scene is very noisy"): big plain shapes behind
// the cast, the dandelion heads ABOVE Sunny (bug-scale "trees"), nothing busy at character height, short grass that never
// reaches anyone's feet, only a few falling leaves. 3600 px wide: Cozy Hill (left) and Sunny's stage (right) are a walk
// apart, so the camera can travel between them.
/** `farTree` false hides the tree at 4420 (its trunk read as a stray post under the top edge of the brook-bank close-ups). */
export const Meadow: React.FC<{ t?: number; wiggle?: number; farTree?: boolean }> = ({ t = 0, wiggle = 0, farTree = true }) => (
  <g>
    <Sky mode="day" id="meadow" w={MEADOW.W} />
    <SmileSun x={760} y={140} r={70} />
    <Cloud x={1150} y={120} s={0.7} />
    <Cloud x={2050} y={170} s={0.6} />
    <Cloud x={3250} y={110} s={0.75} />
    <Cloud x={4350} y={150} s={0.65} />
    {/* one far hill, a few trees well apart */}
    <path d="M -40 660 Q 400 540 900 600 Q 1400 660 1900 570 Q 2500 470 3000 580 Q 3350 640 3640 560 Q 4100 480 4500 560 Q 4700 600 4840 570 L 4840 1080 L -40 1080 Z" fill="#8fe0c0" {...olB("#8fe0c0", 2)} />
    <RoundTree x={1000} y={640} s={0.45} cols={["#ff8a1f", "#ffb52e"]} />
    <RoundTree x={1720} y={600} s={0.5} cols={["#ff5a3a", "#ff8a3a"]} />
    <RoundTree x={3350} y={630} s={0.48} cols={["#ffc21f", "#ffd84a"]} />
    {farTree && <RoundTree x={4420} y={560} s={0.5} cols={["#ff8a1f", "#ffb52e"]} />}
    <path d="M -40 790 Q 500 720 1000 760 Q 1500 800 2000 750 Q 2600 700 3100 760 Q 3400 790 3640 750 Q 4200 700 4840 760 L 4840 1080 L -40 1080 Z" fill="#a8e86a" {...olB("#a8e86a", 2)} />
    {/* Sunny's five giant dandelions: tall stems, heads up above the stage */}
    {[2390, 2500, 2740, 2850, 2930].map((dx, i) => (
      <Dandelion key={dx} x={dx} y={MEADOW.groundY - 10} h={[560, 660, 640, 560, 480][i]} s={[0.72, 0.8, 0.8, 0.72, 0.62][i]} t={t} />
    ))}
    {/* Cozy Hill on the left */}
    <CozyHill x={MEADOW.hill} y={MEADOW.groundY} s={0.85} />
    {/* near ground + winding path */}
    <path d="M -40 880 Q 600 850 1100 870 Q 1600 895 2200 865 Q 2900 840 3640 870 Q 4200 890 4840 865 L 4840 1080 L -40 1080 Z" fill="#7ed957" {...olB("#7ed957", 2)} />
    <path d="M 400 905 Q 700 930 1000 990 Q 1150 1030 1800 1000 Q 2600 975 3640 1005 Q 4200 1015 4840 1000 L 4840 1058 Q 4200 1072 3640 1062 Q 2600 1035 1800 1058 Q 1100 1090 900 1030 Q 600 960 400 935 Z" fill="#ffe2a8" {...olB("#ffe2a8", 2)} />
    {/* a few flowers + a bush along the walk (low, behind the path) */}
    <Flower x={1330} y={890} h={120} col="#ff6fae" s={0.8} />
    <Flower x={1420} y={895} h={90} col="#ffffff" s={0.7} />
    <Flower x={2050} y={885} h={110} col="#b87aff" s={0.8} />
    {/* the stump stage */}
    <g transform={`translate(${MEADOW.stump} ${MEADOW.groundY})`}>
      <path d="M -170 0 L -150 -150 L 150 -150 L 170 0 Z" fill="#b8703a" {...olB("#b8703a", 3)} />
      <ellipse cx={0} cy={-150} rx={150} ry={34} fill="#e8b878" {...olB("#e8b878", 3)} />
      <ellipse cx={0} cy={-150} rx={95} ry={21} fill="none" stroke="#c99858" strokeWidth={4} />
      <path d="M -150 -150 Q -120 -175 -60 -168 Q 0 -190 60 -170 Q 120 -178 150 -150 Q 120 -140 0 -136 Q -120 -140 -150 -150 Z" fill="#7fe07a" opacity={0.9} />
    </g>
    <g transform={`rotate(${Math.sin(t * 14) * 9 * wiggle} 3150 ${MEADOW.groundY + 30})`}>
      <Mushroom x={3150} y={MEADOW.groundY + 30} s={0.6} />
    </g>
    <Flower x={3980} y={890} h={110} col="#ff6fae" s={0.8} />
    <GrassFringe y={1086} x0={-40} x1={4840} seed={9} hMin={20} hMax={55} />
    <Leaves t={t} n={9} w={MEADOW.W} />
  </g>
);

/** The five leaves by Sunny's stump that hide berries (drawn above the path; `lift` 0..1 each leaf flips up). */
export const BerryLeaves: React.FC<{ lift?: number[]; glow?: boolean }> = ({ lift = [0, 0, 0, 0, 0], glow = false }) => (
  <g>
    {[0, 1, 2, 3, 4].map((i) => (
      <BigLeaf key={i} x={MEADOW.stump - 200 + i * 95} y={MEADOW.groundY + 70 + (i % 2) * 14 - lift[i] * 60} s={0.5} rot={-10 + i * 7 - lift[i] * 40} col={["#ff5a3a", "#ff9a1f", "#ffc21f", "#e8402a", "#ff7a1f"][i]} glow={glow} />
    ))}
  </g>
);

// ---------------------------------------------------------------- 2. Giggle Brook + the mossy log bridge
export const BROOK = { logY: 740, logX0: 420, logX1: 1500, bankL: 330, bankR: 1600 };
export const Brook: React.FC<{ t?: number }> = ({ t = 0 }) => (
  <g>
    <Sky mode="afternoon" id="brook" />
    <Cloud x={300} y={150} s={0.8} />
    <Cloud x={1500} y={190} s={1} />
    {/* far wood: orange/red/gold round trees on a teal hill */}
    <path d="M -20 560 Q 500 470 1000 520 Q 1500 570 1940 480 L 1940 1080 L -20 1080 Z" fill="#6fd8b0" {...olB("#6fd8b0", 2)} />
    {[[560, 520, 0.6, 1], [1420, 540, 0.55, 2]].map(([x, y, s, p]) => (
      <RoundTree key={x} x={x} y={y} s={s} cols={[["#ff5a3a", "#ff8a3a"], ["#ff8a1f", "#ffb52e"], ["#ffc21f", "#ffd84a"]][p] as [string, string]} />
    ))}
    {/* banks */}
    <path d="M -20 700 Q 200 680 420 720 L 380 1080 L -20 1080 Z" fill="#7ed957" {...olB("#7ed957", 2)} />
    <path d="M 1500 720 Q 1720 680 1940 700 L 1940 1080 L 1540 1080 Z" fill="#7ed957" {...olB("#7ed957", 2)} />
    {/* the brook */}
    <path d="M 420 720 Q 960 760 1500 720 L 1540 1080 L 380 1080 Z" fill="#38c4ff" {...olB("#38c4ff", 2)} />
    {[800, 880, 960, 1040].map((y, i) => (
      <path key={y} d={`M ${430 + i * 12} ${y} q 60 ${-12 + Math.sin(t * 2 + i) * 4} 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0`} fill="none" stroke="#bff0ff" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
    ))}
    {[[600, 900], [1200, 840], [930, 1000], [1380, 980]].map(([x, y], i) => (
      <path key={i} d={`M ${x} ${y - 14} L ${x + 4} ${y - 4} L ${x + 14} ${y} L ${x + 4} ${y + 4} L ${x} ${y + 14} L ${x - 4} ${y + 4} L ${x - 14} ${y} L ${x - 4} ${y - 4} Z`} fill="#ffffff" opacity={0.5 + 0.5 * Math.sin(t * 4 + i)} />
    ))}
    <Pebbles x={520} y={1010} n={3} seed={3} />
    <Pebbles x={1230} y={1050} n={3} seed={8} />
    {/* the mossy hollow log bridge */}
    <g>
      <rect x={BROOK.logX0 - 90} y={BROOK.logY - 30} width={BROOK.logX1 - BROOK.logX0 + 180} height={130} rx={60} fill="#b8703a" {...olB("#b8703a", 3.5)} />
      <ellipse cx={BROOK.logX1 + 90} cy={BROOK.logY + 35} rx={44} ry={65} fill="#e8b878" {...olB("#e8b878", 3)} />
      <ellipse cx={BROOK.logX1 + 90} cy={BROOK.logY + 35} rx={22} ry={34} fill="#8a4a1e" />
      {[560, 760, 1000, 1240].map((x) => (
        <path key={x} d={`M ${x} ${BROOK.logY + 20} q 40 -10 80 0`} fill="none" stroke="#9a5a2a" strokeWidth={5} strokeLinecap="round" />
      ))}
      <path d={`M ${BROOK.logX0 - 70} ${BROOK.logY - 22} Q ${BROOK.logX0 + 200} ${BROOK.logY - 55} ${BROOK.logX0 + 500} ${BROOK.logY - 30} Q ${BROOK.logX0 + 800} ${BROOK.logY - 50} ${BROOK.logX1 + 60} ${BROOK.logY - 24} L ${BROOK.logX1 + 60} ${BROOK.logY - 6} Q ${BROOK.logX0 + 500} ${BROOK.logY - 10} ${BROOK.logX0 - 70} ${BROOK.logY - 4} Z`} fill="#6fe07a" {...olB("#6fe07a", 2)} />
    </g>
    {/* calm banks (user 2026-11-10: no busy shapes behind the cast) */}
        <GrassFringe y={1086} x0={-40} x1={420} seed={12} hMin={20} hMax={55} />
    <GrassFringe y={1086} x0={1520} x1={1960} seed={13} hMin={20} hMax={55} />
    <Leaves t={t} n={4} seed={11} />
  </g>
);

// ---------------------------------------------------------------- 3. the Giant Honey-Berry Tree (autumn → snowy twilight)
export const TREE = { trunkX: 960, groundY: 960, lowBranch: [700, 560] as const, midBranch: [1250, 420] as const, top: [930, 250] as const };
const LanternBerry: React.FC<{ x: number; y: number; col: string; r?: number; t?: number }> = ({ x, y, col, r = 26, t = 0 }) => (
  <g>
    <line x1={x} y1={y - r - 30} x2={x} y2={y - r} stroke="#8a4a1e" strokeWidth={4} />
    <circle cx={x} cy={y} r={r * 1.9} fill={blend(col, "#ffffff", 0.6)} opacity={0.4 + 0.15 * Math.sin(t * 3 + x)} />
    <circle cx={x} cy={y} r={r} fill={col} {...olB(col, 3)} />
    <ellipse cx={x - r * 0.3} cy={y - r * 0.35} rx={r * 0.24} ry={r * 0.14} fill="#ffffff" opacity={0.85} />
  </g>
);
/** `goldTaken` / `midTaken` hide the low branch's golden berry and the middle branch's berry once they are picked (Part 5). */
export const BerryTree: React.FC<{ t?: number; snow?: number; topTaken?: boolean; goldTaken?: boolean; midTaken?: boolean }> = ({ t = 0, snow = 0, topTaken = false, goldTaken = false, midTaken = false }) => {
  const twilight = snow > 0;
  const canopy = twilight ? ["#ff8a3a", "#ffb52e", "#ff6a3a"] : ["#ff8a1f", "#ffb52e", "#ff6a2a"];
  const berries: [number, number, string][] = [
    [520, 330, "#4fb3ff"], [610, 260, "#ff4f5e"], [760, 300, "#ffc21f"], [1180, 300, "#4fb3ff"], [1330, 340, "#ff4f5e"],
    [1430, 280, "#ffc21f"], [1080, 220, "#ff4f5e"], [820, 200, "#4fb3ff"], [1500, 420, "#4fb3ff"], [430, 460, "#ff4f5e"],
  ];
  return (
    <g>
      <Sky mode={twilight ? "twilight" : "day"} id={`tree-${twilight ? 1 : 0}`} />
      {!twilight && <SmileSun x={1720} y={170} r={80} />}
      {/* rolling hills behind */}
      <path d="M -20 760 Q 400 620 900 700 Q 1400 780 1940 640 L 1940 1080 L -20 1080 Z" fill={twilight ? "#9adcf0" : "#7fdcb8"} {...olB("#7fdcb8", 2)} />
      <path d="M -20 880 Q 600 820 1100 860 Q 1600 900 1940 850 L 1940 1080 L -20 1080 Z" fill={twilight ? "#f2f6ff" : "#7ed957"} {...olB("#7ed957", 2)} />
      {/* trunk + branches */}
      <path d="M 860 960 Q 880 700 905 400 L 1015 400 Q 1040 700 1060 960 Z" fill="#a8622a" {...olB("#a8622a", 3.5)} />
      <path d="M 915 430 Q 860 360 800 300 L 830 280 Q 890 340 950 410 Z M 1005 430 Q 1060 360 1120 300 L 1090 280 Q 1030 340 970 410 Z" fill="#a8622a" {...olB("#a8622a", 3)} />
      <path d="M 900 600 Q 780 580 700 560 L 700 590 Q 800 620 905 640 Z" fill="#a8622a" {...olB("#a8622a", 3)} />
      <path d="M 1020 520 Q 1150 450 1250 420 L 1255 450 Q 1160 490 1025 560 Z" fill="#a8622a" {...olB("#a8622a", 3)} />
      {/* pulley rope + basket */}
      <line x1={1060} y1={520} x2={1060} y2={850} stroke="#d8a868" strokeWidth={6} />
      <circle cx={1060} cy={515} r={16} fill="#8a8a9a" {...olB("#8a8a9a", 3)} />
      <path d="M 1020 850 L 1100 850 L 1090 910 L 1030 910 Z" fill={A.basket} {...olB(A.basket, 3)} />
      {/* canopy */}
      {[[600, 380, 200, 0], [1320, 360, 210, 0], [960, 260, 260, 1], [760, 220, 180, 2], [1160, 200, 190, 2], [960, 120, 140, 1], [470, 470, 120, 1], [1460, 470, 130, 1]].map(([x, y, r, c], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill={canopy[c]} {...olB(canopy[c], 3)} />
          {twilight && <path d={`M ${x - r * 0.8} ${y - r * 0.55} Q ${x} ${y - r * 1.12} ${x + r * 0.8} ${y - r * 0.55} Q ${x} ${y - r * 0.8} ${x - r * 0.8} ${y - r * 0.55} Z`} fill="#ffffff" opacity={Math.min(1, snow)} />}
        </g>
      ))}
      {berries.map(([x, y, c], i) => (
        <LanternBerry key={i} x={x} y={y} col={c} t={t} />
      ))}
      {/* the three on the low branch: blue · golden · red, and the big 100th berry at the very top */}
      {[["#4fb3ff", -90], ["#ffc21f", 0], ["#ff4f5e", 90]].map(([c, dx]) =>
        goldTaken && dx === 0 ? null : <LanternBerry key={String(c)} x={TREE.lowBranch[0] + Number(dx) - 30} y={TREE.lowBranch[1] + 70} col={String(c)} r={30} t={t} />,
      )}
      {!midTaken && <LanternBerry x={TREE.midBranch[0]} y={TREE.midBranch[1] + 60} col="#ffc21f" r={30} t={t} />}
      <path d={`M ${TREE.top[0]} ${TREE.top[1] + 70} Q ${TREE.top[0] + 10} ${TREE.top[1] + 20} ${TREE.top[0] + 30} ${TREE.top[1] - 10}`} fill="none" stroke="#8a4a1e" strokeWidth={6} strokeLinecap="round" />
      {!topTaken && <LanternBerry x={TREE.top[0] + 30} y={TREE.top[1] + 30} col="#ffd21f" r={40} t={t} />}
      {/* ground: moss pad (Sunny's launch spot), mushrooms, leaves */}
      <ellipse cx={400} cy={970} rx={120} ry={30} fill="#7fe07a" {...olB("#7fe07a", 3)} />
      <Mushroom x={1450} y={980} s={0.7} cap="#b87aff" />
      <Mushroom x={1560} y={990} s={0.5} />
      <GrassFringe y={1086} seed={21} hMin={20} hMax={55} snow={twilight} />
      {twilight ? <Snow t={t} n={70} /> : <Leaves t={t} n={12} seed={17} />}
    </g>
  );
};

// ---------------------------------------------------------------- 4. Shiver Hill: a snowy slope up to Cozy Hill's door
export const SHIVER = { foot: [220, 1000] as const, top: [1560, 560] as const, slope: -0.33 };
export const shiverY = (x: number) => 1000 + (Math.min(Math.max(x, 220), 1560) - 220) * SHIVER.slope;
export const ShiverHill: React.FC<{ t?: number }> = ({ t = 0 }) => (
  <g>
    <Sky mode="twilight" id="shiver" />
    <path d="M -20 700 Q 400 560 800 640 Q 1200 720 1940 520 L 1940 1080 L -20 1080 Z" fill="#b8d8ff" {...olB("#b8d8ff", 2)} />
    {[[200, 690], [520, 640], [820, 650]].map(([x, y]) => (
      <g key={x} transform={`translate(${x} ${y})`}>
        <path d="M 0 -170 L 70 -40 L -70 -40 Z M 0 -110 L 85 20 L -85 20 Z" fill="#3fbf8f" {...olB("#3fbf8f", 3)} />
        <path d="M 0 -170 L 30 -115 L -30 -115 Z" fill="#ffffff" />
        <rect x={-12} y={20} width={24} height={30} fill="#a8622a" />
      </g>
    ))}
    {/* the slope */}
    <path d={`M -20 1080 L -20 1010 L 220 1000 L 1560 560 L 1940 520 L 1940 1080 Z`} fill="#f6f9ff" {...olB("#f6f9ff", 3)} />
    <path d="M 220 1000 L 1560 560" stroke="#d8e6ff" strokeWidth={60} strokeLinecap="round" opacity={0.8} />
    {/* frost patches on the path */}
    <ellipse cx={900} cy={shiverY(900) + 4} rx={110} ry={16} fill="#bfefff" opacity={0.9} />
    <ellipse cx={1250} cy={shiverY(1250) + 4} rx={80} ry={12} fill="#bfefff" opacity={0.9} />
    {/* the flat rock where Sunny plays */}
    <path d={`M 980 ${shiverY(1040) + 10} Q 990 ${shiverY(1040) - 60} 1060 ${shiverY(1040) - 70} Q 1140 ${shiverY(1040) - 70} 1150 ${shiverY(1040) - 10} Z`} fill="#c9d2e8" {...olB("#c9d2e8", 3)} />
    {/* Cozy Hill at the top, glowing door */}
    <CozyHill x={1630} y={540} s={0.55} snow night />
    <GrassFringe y={1086} x0={-40} x1={700} seed={31} hMin={20} hMax={55} snow cols={["#5fcf8a", "#4fbf9a"]} />
    <Snow t={t} n={80} wind={-90} />
  </g>
);

/** Shiver Hill, side view, in the one connected world right after the berry tree (x 10360 → 14800): a long gentle snowy
 * slope (−4.7°, the top low enough that Sunny's antennae stay clear of the berry counter) so the cast keeps their film sizes while they climb; the frost patch, Sunny's flat rock, Cozy Hill at the top. */
export const SHIVER2 = { x0: 10360, foot: 10700, topX: 13500, topY: 760, frost: 11350, rock: 12100, door: 13900, W: 14800 };
export const shiverFeet = (x: number) => (x < SHIVER2.foot ? 990 : x < SHIVER2.topX ? 990 - ((x - SHIVER2.foot) * (990 - SHIVER2.topY)) / (SHIVER2.topX - SHIVER2.foot) : SHIVER2.topY);
export const SHIVER_ANG = (-Math.atan((990 - SHIVER2.topY) / (SHIVER2.topX - SHIVER2.foot)) * 180) / Math.PI;
/** the rock's height above the path at x (Sunny stands on it) */
export const rockH = (x: number) => 60 * Math.max(0, Math.min(1, 1.6 - Math.abs(x - SHIVER2.rock) / 75));
export const ShiverPath: React.FC<{ t?: number }> = ({ t = 0 }) => {
  const { x0, foot, topX, topY, frost, rock, door, W } = SHIVER2;
  const fy = shiverFeet;
  return (
    <g>
      <g transform={`translate(${x0} 0)`}>
        <Sky mode="twilight" id="shiver2" w={W + 40 - x0} />
      </g>
      {/* far snowy hills + a few pines (calm: nothing busy at character height) */}
      <path d={`M ${x0 - 40} 700 Q 11000 580 11800 650 Q 12600 720 13400 570 Q 14000 480 ${W + 40} 540 L ${W + 40} 1080 L ${x0 - 40} 1080 Z`} fill="#c4dcff" {...olB("#c4dcff", 2)} />
      {[[11000, 600], [11780, 650], [12620, 700], [14450, 515]].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(1.1)`}>
          <path d="M 0 -170 L 70 -40 L -70 -40 Z M 0 -110 L 85 20 L -85 20 Z" fill="#3fbf8f" {...olB("#3fbf8f", 3)} />
          <path d="M 0 -170 L 30 -115 L -30 -115 Z" fill="#ffffff" />
          <rect x={-12} y={20} width={24} height={30} fill="#a8622a" />
        </g>
      ))}
      {/* the slope (snow) and the trodden path */}
      <path d={`M ${x0 - 40} 1080 L ${x0 - 40} 990 L ${foot} 990 L ${topX} ${topY} L ${W + 40} ${topY} L ${W + 40} 1080 Z`} fill="#f6f9ff" {...olB("#f6f9ff", 3)} />
      <path d={`M ${x0 - 40} 1012 L ${foot} 1012 L ${topX} ${topY + 22} L ${W + 40} ${topY + 22}`} fill="none" stroke="#dce8ff" strokeWidth={34} strokeLinejoin="round" />
      {/* the shiny frost patch where Milo slips */}
      <ellipse cx={frost} cy={fy(frost) + 6} rx={130} ry={15} fill="#bfefff" opacity={0.95} transform={`rotate(${SHIVER_ANG} ${frost} ${fy(frost)})`} />
      <path d={`M ${frost - 80} ${fy(frost - 80) + 2} l 30 -4 M ${frost + 20} ${fy(frost + 20) + 4} l 34 -4`} stroke="#ffffff" strokeWidth={5} strokeLinecap="round" />
      {/* Sunny's flat rock */}
      <path d={`M ${rock - 120} ${fy(rock - 120) + 8} Q ${rock - 110} ${fy(rock) - 62} ${rock - 40} ${fy(rock) - 64} L ${rock + 40} ${fy(rock) - 64} Q ${rock + 110} ${fy(rock) - 62} ${rock + 120} ${fy(rock + 120) + 8} Z`} fill="#c9d2e8" {...olB("#c9d2e8", 3)} />
      <path d={`M ${rock - 50} ${fy(rock) - 60} Q ${rock} ${fy(rock) - 72} ${rock + 50} ${fy(rock) - 60}`} fill="none" stroke="#ffffff" strokeWidth={10} strokeLinecap="round" />
      {/* Cozy Hill at the top, its windows glowing */}
      <CozyHill x={door} y={topY} s={0.85} snow night />
      <GrassFringe y={1086} x0={x0 - 40} x1={foot + 200} seed={41} hMin={20} hMax={50} snow cols={["#5fcf8a", "#4fbf9a"]} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${x0 + i * 1960} 0)`}>
          <Snow t={t + i * 7} n={70} seed={5 + i} wind={-90} />
        </g>
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- 5. inside Cozy Hill: the bakery + pantry
export const BAKERY = { floorY: 960, fire: 360, chair: 620, jar: 1450, door: 1780, window: 1060 };
export const Bakery: React.FC<{ t?: number; night?: boolean }> = ({ t = 0 }) => {
  const flick = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 4.3);
  return (
    <g>
      {/* earthy walls (cutaway arch) */}
      <rect x={0} y={0} width={1920} height={1080} fill="#ffe9c2" />
      <path d="M 0 0 L 1920 0 L 1920 140 Q 960 30 0 140 Z" fill="#c98a4a" {...olB("#c98a4a", 3)} />
      {[[140, 220], [520, 160], [1320, 170], [1700, 240], [900, 120]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y + 120} rx={36} ry={16} fill="#f5d8a8" />
      ))}
      {/* wooden beams + berry lanterns */}
      {[300, 960, 1620].map((x) => (
        <rect key={x} x={x - 22} y={60} width={44} height={900} fill="#c9864a" {...olB("#c9864a", 3)} />
      ))}
      <rect x={0} y={150} width={1920} height={40} fill="#b8743a" {...olB("#b8743a", 3)} />
      {[520, 1240, 1780].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={190} x2={x} y2={260} stroke="#8a4a1e" strokeWidth={4} />
          <circle cx={x} cy={290} r={70} fill="#fff3b0" opacity={0.45 + 0.1 * Math.sin(t * 2 + i)} />
          <circle cx={x} cy={290} r={30} fill="url(#an-berry)" {...olB("#ffc21f", 3)} />
        </g>
      ))}
      {/* round window with snow outside */}
      <circle cx={BAKERY.window} cy={420} r={130} fill="#3448b8" />
      <g clipPath="url(#bk-win)">
        <defs>
          <clipPath id="bk-win">
            <circle cx={BAKERY.window} cy={420} r={130} />
          </clipPath>
        </defs>
        {Array.from({ length: 16 }, (_, i) => {
          const y = ((i * 37 + t * 40) % 300) + 280;
          const x = BAKERY.window - 120 + ((i * 71) % 240) + Math.sin(t + i) * 8;
          return <circle key={i} cx={x} cy={y} r={4 + (i % 3) * 2} fill="#ffffff" />;
        })}
        {[[-60, 340], [50, 320], [90, 380], [-20, 300]].map(([dx, y], i) => (
          <circle key={`s${i}`} cx={BAKERY.window + dx} cy={y} r={3} fill="#ffe680" />
        ))}
        <path d={`M ${BAKERY.window - 140} 500 Q ${BAKERY.window} 460 ${BAKERY.window + 140} 490 L ${BAKERY.window + 140} 560 L ${BAKERY.window - 140} 560 Z`} fill="#f4f8ff" />
      </g>
      <circle cx={BAKERY.window} cy={420} r={130} fill="none" stroke="#a8622a" strokeWidth={22} />
      <path d={`M ${BAKERY.window - 130} 420 L ${BAKERY.window + 130} 420 M ${BAKERY.window} 290 L ${BAKERY.window} 550`} stroke="#a8622a" strokeWidth={12} />
      {/* stone fireplace */}
      <g transform={`translate(${BAKERY.fire} ${BAKERY.floorY})`}>
        <path d="M -200 0 L -200 -420 L 200 -420 L 200 0 Z" fill="#c9c3e6" {...olB("#c9c3e6", 3)} />
        {[[-150, -380], [-60, -360], [50, -385], [140, -350], [-170, -280], [160, -260], [-160, -160], [165, -150], [-100, -60], [120, -60]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx={40} ry={22} fill="#b4add8" />
        ))}
        <path d="M -120 0 L -120 -180 Q 0 -280 120 -180 L 120 0 Z" fill="#5a3a2a" />
        <ellipse cx={0} cy={-80} rx={160 * flick} ry={130 * flick} fill="#ffb84a" opacity={0.35} />
        <path d={`M -70 -10 Q -80 ${-90 * flick} -20 ${-150 * flick} Q -10 -90 10 ${-170 * flick} Q 40 -100 60 ${-130 * flick} Q 90 -60 70 -10 Z`} fill="#ff8a1f" />
        <path d={`M -35 -10 Q -40 ${-70 * flick} 0 ${-110 * flick} Q 30 -70 35 -10 Z`} fill="#ffe14a" />
        <rect x={-90} y={-20} width={180} height={24} rx={10} fill="#8a4a1e" />
        <rect x={-230} y={-440} width={460} height={34} rx={8} fill="#c9864a" {...olB("#c9864a", 3)} />
      </g>
      {/* pantry shelves + the big jar */}
      {[420, 600].map((y) => (
        <rect key={y} x={1250} y={y} width={400} height={20} fill="#b8743a" {...olB("#b8743a", 2)} />
      ))}
      {[1290, 1370, 1450, 1530, 1610].map((x, i) => (
        <g key={x}>
          <rect x={x - 28} y={340} width={56} height={80} rx={14} fill="#e8f6ff" opacity={0.85} stroke="#9ab8d0" strokeWidth={3} />
          <circle cx={x} cy={392} r={16} fill="url(#an-berry)" />
          <rect x={x - 28} y={520} width={56} height={80} rx={14} fill="#e8f6ff" opacity={0.85} stroke="#9ab8d0" strokeWidth={3} />
          <circle cx={x} cy={572} r={16} fill={i % 2 ? "url(#an-berry)" : "#ffd84a"} />
        </g>
      ))}
      {/* floor + rug + table */}
      <rect x={0} y={BAKERY.floorY - 10} width={1920} height={130} fill="#d99a5c" {...olB("#d99a5c", 3)} />
      {[200, 600, 1000, 1400, 1800].map((x) => (
        <line key={x} x1={x} y1={BAKERY.floorY} x2={x - 40} y2={1080} stroke="#c4864a" strokeWidth={4} />
      ))}
      <ellipse cx={700} cy={1010} rx={360} ry={50} fill="#ff7a8a" {...olB("#ff7a8a", 3)} />
      <ellipse cx={700} cy={1010} rx={290} ry={36} fill="none" stroke="#ffd0d8" strokeWidth={6} />
      <g transform={`translate(1180 ${BAKERY.floorY})`}>
        <rect x={-220} y={-200} width={440} height={30} rx={10} fill="#c9864a" {...olB("#c9864a", 3)} />
        <rect x={-190} y={-170} width={26} height={170} fill="#a8622a" />
        <rect x={164} y={-170} width={26} height={170} fill="#a8622a" />
        <path d="M -110 -200 Q -110 -250 -50 -250 Q 10 -250 10 -200 Z" fill="#ffc21f" {...olB("#ffc21f", 3)} />
        <path d="M -90 -232 L -30 -232 M -80 -218 L -20 -218" stroke="#e8902a" strokeWidth={5} />
        <rect x={70} y={-250} width={50} height={50} rx={10} fill="#4fb3ff" {...olB("#4fb3ff", 3)} />
        <path d="M 84 -262 q 8 -16 0 -30 M 104 -262 q 8 -16 0 -30" fill="none" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
      </g>
      {/* the big armchair by the fire */}
      <g transform={`translate(${BAKERY.chair} ${BAKERY.floorY})`}>
        <path d="M -150 0 L -150 -260 Q -150 -320 -90 -320 L 90 -320 Q 150 -320 150 -260 L 150 0 Z" fill="#4fb3ff" {...olB("#4fb3ff", 3)} />
        <rect x={-180} y={-170} width={70} height={170} rx={30} fill="#3f9be8" {...olB("#3f9be8", 3)} />
        <rect x={110} y={-170} width={70} height={170} rx={30} fill="#3f9be8" {...olB("#3f9be8", 3)} />
        <rect x={-120} y={-120} width={240} height={60} rx={20} fill="#7fcaff" {...olB("#7fcaff", 3)} />
      </g>
      {/* the round door (right), open to the snowy night */}
      <g transform={`translate(${BAKERY.door} ${BAKERY.floorY})`}>
        <path d="M -120 0 L -120 -200 A 120 120 0 0 1 120 -200 L 120 0 Z" fill="#3448b8" stroke="#8a5a2a" strokeWidth={16} />
        <path d="M -110 0 L -110 -60 Q 0 -90 110 -60 L 110 0 Z" fill="#f4f8ff" />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- 6. snowy night over Cozy Hill (the ending)
export const NightHill: React.FC<{ t?: number; dim?: number }> = ({ t = 0, dim = 0 }) => (
  <g>
    <Sky mode="night" id="night" />
    <Stars n={60} t={t} />
    <Moon x={1600} y={190} />
    <path d="M -20 820 Q 500 700 1000 760 Q 1500 820 1940 720 L 1940 1080 L -20 1080 Z" fill="#dce8ff" {...olB("#dce8ff", 2)} />
    {[[260, 800], [1600, 760], [1780, 790]].map(([x, y]) => (
      <g key={x} transform={`translate(${x} ${y}) scale(0.9)`}>
        <path d="M 0 -170 L 70 -40 L -70 -40 Z M 0 -110 L 85 20 L -85 20 Z" fill="#2fae8f" {...olB("#2fae8f", 3)} />
        <path d="M 0 -170 L 30 -115 L -30 -115 Z M -40 -40 L 40 -40 L 50 -20 L -50 -20 Z" fill="#ffffff" />
      </g>
    ))}
    <CozyHill x={960} y={930} s={1.05} snow night />
    <rect x={0} y={0} width={1920} height={1080} fill="#0a1450" opacity={dim * 0.35} />
    {/* music notes floating out of the chimney */}
    {[0, 1, 2].map((i) => {
      const k = ((t * 0.25 + i / 3) % 1);
      return (
        <text key={i} x={960 + 190 * 1.05 + Math.sin(k * 6 + i) * 30} y={930 - 480 * 1.05 - k * 260} fontSize={46} fill="#ffd84a" opacity={1 - k}>
          ♪
        </text>
      );
    })}
    <path d="M -20 1000 Q 960 940 1940 1000 L 1940 1080 L -20 1080 Z" fill="#f4f8ff" />
    <Snow t={t} n={50} seed={2} wind={-15} />
  </g>
);

// ---------------------------------------------------------------- the berry wagon (Rosie's), origin under the wheels' middle
export const Wagon: React.FC<{ x: number; y: number; s?: number; berries?: number; rot?: number; t?: number; handle?: boolean }> = ({ x, y, s = 1, berries = 0, rot = 0, t = 0, handle = true }) => {
  const spots: [number, number][] = [[-70, -95], [-25, -95], [20, -95], [65, -95], [-48, -130], [-2, -132], [44, -130], [-25, -165], [20, -165], [0, -198]];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {handle && <path d="M 120 -70 Q 190 -80 230 -40" fill="none" stroke="#c9864a" strokeWidth={8} strokeLinecap="round" />}
      {spots.slice(0, Math.min(10, berries)).map(([bx, by], i) => (
        <g key={i}>
          <circle cx={bx} cy={by} r={26} fill="url(#an-berry)" stroke="#d8901a" strokeWidth={3} />
          <ellipse cx={bx - 8} cy={by - 9} rx={7} ry={4} fill="#ffffff" opacity={0.85} />
        </g>
      ))}
      <path d="M -120 -90 L 120 -90 L 105 -30 L -105 -30 Z" fill="#e85a3a" stroke="#a8382a" strokeWidth={4} strokeLinejoin="round" />
      <path d="M -112 -70 L 112 -70" stroke="#ffd0a0" strokeWidth={6} />
      {[-70, 70].map((wx) => (
        <g key={wx} transform={`translate(${wx} -22) rotate(${t * 120})`}>
          <circle r={26} fill="#ffd21f" stroke="#b88a1a" strokeWidth={4} />
          <path d="M -24 0 L 24 0 M 0 -24 L 0 24" stroke="#b88a1a" strokeWidth={4} />
          <circle r={7} fill="#b88a1a" />
        </g>
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- 2b. Giggle Brook in side view (Part 3 on), right after the meadow
// Same look as the approved brook (the stream runs toward the camera, mossy log, stones, sparkles, calm banks), but the log
// bridge lies in the FOREGROUND at path height, so everyone walks straight across while the camera travels with them.
// World x (global, after the 4800-px meadow): left bank 4800–6000 · stream 6000–7300 · log 5960–7340 (top y 985) · right bank 7300–8400.
export const BROOK2 = { x0: 4800, bankL: [4800, 6000] as const, log: [5960, 7340] as const, logTop: 985, ollie: 6650, bankR: [7300, 8400] as const, W: 8400 };
export const brookFeet = (x: number) => (x >= BROOK2.log[0] && x <= BROOK2.log[1] ? BROOK2.logTop : 990);
export const BrookSide: React.FC<{ t?: number }> = ({ t = 0 }) => {
  const [l0, l1] = BROOK2.log;
  return (
    <g>
      {/* the same day sky as the meadow (vertical gradient only, so the two skies meet without a seam) */}
      <g transform="translate(4880 0)">
        <Sky mode="day" id="brook2" w={3560} />
      </g>
      <Cloud x={5300} y={150} s={0.8} />
      <Cloud x={7600} y={190} s={0.9} />
      {/* far + middle hills (continuing the meadow's heights at 4840) */}
      <path d="M 4836 570 Q 5300 500 5900 560 Q 6600 620 7200 540 Q 7800 480 8440 560 L 8440 1080 L 4836 1080 Z" fill="#8fe0c0" />
      <path d="M 4836 570 Q 5300 500 5900 560 Q 6600 620 7200 540 Q 7800 480 8440 560" fill="none" {...olB("#8fe0c0", 2)} />
      <RoundTree x={5350} y={600} s={0.5} cols={["#ff8a1f", "#ffb52e"]} />
      <RoundTree x={7850} y={560} s={0.48} cols={["#ffc21f", "#ffd84a"]} />
      <path d="M 4836 760 Q 5400 720 6000 760 Q 6650 790 7300 755 Q 7900 725 8440 760 L 8440 1080 L 4836 1080 Z" fill="#a8e86a" />
      <path d="M 4836 760 Q 5400 720 6000 760 Q 6650 790 7300 755 Q 7900 725 8440 760" fill="none" {...olB("#a8e86a", 2)} />
      {/* the stream, coming toward us between the banks */}
      <path d={`M 6420 760 L 6880 760 L 7300 1080 L 6000 1080 Z`} fill="#38c4ff" {...olB("#38c4ff", 2)} />
      {[800, 860, 920].map((y, i) => (
        <path key={y} d={`M ${6420 - (y - 760) * 1.31 + 40} ${y} q 60 ${-10 + Math.sin(t * 2 + i) * 4} 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0`} fill="none" stroke="#bff0ff" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
      ))}
      {[[6550, 820], [6760, 880], [6450, 900]].map(([x, y], i) => (
        <path key={i} d={`M ${x} ${y - 13} L ${x + 4} ${y - 4} L ${x + 13} ${y} L ${x + 4} ${y + 4} L ${x} ${y + 13} L ${x - 4} ${y + 4} L ${x - 13} ${y} L ${x - 4} ${y - 4} Z`} fill="#ffffff" opacity={0.5 + 0.5 * Math.sin(t * 4 + i)} />
      ))}
      <Pebbles x={6560} y={850} n={3} seed={3} />
      {/* near banks + the path */}
      {/* near banks slope down into the stream (no straight block edges) */}
      <path d="M 4836 865 Q 5400 855 5900 872 Q 6080 880 6180 930 L 6040 1080 L 4836 1080 Z" fill="#7ed957" />
      <path d="M 4836 865 Q 5400 855 5900 872 Q 6080 880 6180 930 L 6040 1080" fill="none" {...olB("#7ed957", 2)} />
      <path d="M 7120 930 Q 7220 880 7400 872 Q 7900 858 8440 870 L 8440 1080 L 7260 1080 Z" fill="#7ed957" {...olB("#7ed957", 2)} />
      <path d="M 4836 1000 Q 5400 1010 5980 995 L 5980 1060 Q 5400 1068 4836 1058 Z" fill="#ffe2a8" />
      <path d="M 4836 1000 Q 5400 1010 5980 995 L 5980 1060 Q 5400 1068 4836 1058" fill="none" {...olB("#ffe2a8", 2)} />
      <path d="M 7320 995 Q 7900 1010 8440 1000 L 8440 1058 Q 7900 1068 7320 1060 Z" fill="#ffe2a8" {...olB("#ffe2a8", 2)} />
      {/* the stepping stone at the water's edge (Sunny's spot in line 40) */}
      <ellipse cx={5900} cy={1000} rx={70} ry={22} fill="#c9d2e8" {...olB("#c9d2e8", 3)} />
      {/* the mossy log bridge, in front, at path height */}
      <rect x={l0} y={BROOK2.logTop} width={l1 - l0} height={92} rx={40} fill="#b8703a" {...olB("#b8703a", 3.5)} />
      <ellipse cx={l1} cy={BROOK2.logTop + 46} rx={34} ry={46} fill="#e8b878" {...olB("#e8b878", 3)} />
      <ellipse cx={l1} cy={BROOK2.logTop + 46} rx={17} ry={23} fill="#8a4a1e" />
      {[6150, 6400, 6900, 7150].map((x) => (
        <path key={x} d={`M ${x} ${BROOK2.logTop + 45} q 40 -10 80 0`} fill="none" stroke="#9a5a2a" strokeWidth={5} strokeLinecap="round" />
      ))}
      <path d={`M ${l0 + 20} ${BROOK2.logTop + 6} Q ${l0 + 400} ${BROOK2.logTop - 14} ${(l0 + l1) / 2} ${BROOK2.logTop + 2} Q ${l1 - 400} ${BROOK2.logTop - 12} ${l1 - 20} ${BROOK2.logTop + 6} L ${l1 - 20} ${BROOK2.logTop + 16} Q ${(l0 + l1) / 2} ${BROOK2.logTop + 12} ${l0 + 20} ${BROOK2.logTop + 16} Z`} fill="#6fe07a" {...olB("#6fe07a", 2)} />
      <GrassFringe y={1086} x0={4760} x1={5960} seed={14} hMin={20} hMax={55} />
      <GrassFringe y={1086} x0={7340} x1={8440} seed={15} hMin={20} hMax={55} />
      <Leaves t={t} n={4} seed={11} w={3600} />
    </g>
  );
};

/** A giant leafy plant in the very front (bug scale) that the camera passes while travelling — it wipes the frame and hides
 * the seam between two places. Draw it LAST (over the characters) and only while the camera is travelling past. */
export const ForegroundBush: React.FC<{ x: number; s?: number }> = ({ x, s = 1 }) => {
  // [angle°, length, width, colour]: leaves fanning up from one base, bug-scale (taller than the frame)
  const leaves: [number, number, number, string][] = [
    [-62, 760, 230, "#3fbf6a"], [-38, 980, 260, "#4fcf5a"], [-14, 1180, 270, "#5ccf4a"], [8, 1220, 280, "#4fcf5a"],
    [30, 1060, 260, "#3fbf6a"], [54, 820, 240, "#5ccf4a"], [-26, 620, 200, "#6fdc4a"], [40, 600, 200, "#6fdc4a"],
  ];
  return (
    <g transform={`translate(${x} 1110) scale(${s})`}>
      {leaves.map(([a, L, w, c], i) => (
        <g key={i} transform={`rotate(${a})`}>
          <path d={`M 0 0 L 0 ${-L * 0.25}`} stroke="#2f9a4a" strokeWidth={16} strokeLinecap="round" />
          <path d={`M 0 ${-L * 0.22} C ${w} ${-L * 0.35} ${w * 0.8} ${-L * 0.8} 0 ${-L} C ${-w * 0.8} ${-L * 0.8} ${-w} ${-L * 0.35} 0 ${-L * 0.22} Z`} fill={c} {...olB(c, 4)} />
          <path d={`M 0 ${-L * 0.24} L 0 ${-L * 0.96}`} stroke={ink(c, 0.72)} strokeWidth={7} strokeLinecap="round" />
          {[0.4, 0.55, 0.7, 0.82].map((k) => (
            <path key={k} d={`M 0 ${-L * k} l ${w * 0.45} ${-L * 0.08} M 0 ${-L * k} l ${-w * 0.45} ${-L * 0.08}`} stroke={ink(c, 0.78)} strokeWidth={4} strokeLinecap="round" />
          ))}
        </g>
      ))}
    </g>
  );
};
