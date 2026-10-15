import React, { useId } from "react";
import { P, SKY, SkyName, blend, ink, ol } from "./theme";

// The world of Pumpkin Patch Village: an autumn valley with a crooked cosy village, orange-gold lollipop trees,
// purple hills, a forest of round trees and Windmill Hill. Night scenes stay bright: violet skies, gold glows.

const useUid = () => useId().replace(/:/g, "");
export const W = 1920;
export const H = 1080;

// Ground colours per time of day
export const GROUND: Record<SkyName, { grass: string; grassFar: string; hill1: string; hill2: string; path: string }> = {
  day: { grass: "#8ed65a", grassFar: "#b5e36a", hill1: "#c58cf0", hill2: "#f29fd0", path: "#f6cf8e" },
  afternoon: { grass: "#8ed65a", grassFar: "#b5e36a", hill1: "#b98cf0", hill2: "#f2a0c8", path: "#f6cf8e" },
  dusk: { grass: "#6cc06a", grassFar: "#8fc76e", hill1: "#8a5ad8", hill2: "#c860b8", path: "#efb98a" },
  night: { grass: "#3fae8f", grassFar: "#4f9fb0", hill1: "#5b4bc0", hill2: "#7d55c8", path: "#c9a3e0" },
  deep: { grass: "#36a08a", grassFar: "#4590a8", hill1: "#4d40b0", hill2: "#6a4bb8", path: "#b896d8" },
};

export const Sky: React.FC<{ sky: SkyName; t: number; sunX?: number; sunY?: number; moon?: boolean; stars?: boolean; noOrb?: boolean }> = ({ sky, t, sunX = 1580, sunY = 230, moon, stars, noOrb = false }) => {
  const id = useUid();
  const [a, b, c] = SKY[sky];
  const night = sky === "night" || sky === "deep";
  const showMoon = moon ?? night;
  const showStars = stars ?? night;
  return (
    <g>
      <defs>
        <linearGradient id={`sk${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="0.55" stopColor={b} />
          <stop offset="1" stopColor={c} />
        </linearGradient>
        <radialGradient id={`sg${id}`}>
          <stop offset="0" stopColor="#fffbe0" stopOpacity={0.9} />
          <stop offset="1" stopColor="#fffbe0" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill={`url(#sk${id})`} />
      {showStars &&
        Array.from({ length: 46 }, (_, i) => {
          const x = (i * 397) % 1900 + 10;
          const y = (i * 211) % 520 + 20;
          const tw = 0.55 + 0.45 * Math.sin(t * 2.5 + i * 1.7);
          return <circle key={i} cx={x} cy={y} r={i % 5 === 0 ? 3.6 : 2.2} fill="#fff7c8" opacity={tw} />;
        })}
      {noOrb ? null : showMoon ? (
        <g transform={`translate(${sunX} ${sunY})`}>
          <circle r={190} fill={`url(#sg${id})`} />
          <circle r={78} fill="#fff4c2" {...ol("#fff4c2", 2.6)} />
          <circle cx={-22} cy={-14} r={14} fill="#f3e3a0" />
          <circle cx={20} cy={22} r={10} fill="#f3e3a0" />
          <circle cx={26} cy={-28} r={6} fill="#f3e3a0" />
        </g>
      ) : (
        <g transform={`translate(${sunX} ${sunY + (sky === "dusk" ? 260 : 0)})`}>
          <circle r={200} fill={`url(#sg${id})`} />
          <circle r={82} fill={sky === "dusk" ? "#ffb347" : "#ffe14d"} {...ol(sky === "dusk" ? "#ffb347" : "#ffe14d", 2.6)} />
          {sky !== "dusk" &&
            Array.from({ length: 12 }, (_, i) => (
              <path key={i} d="M 0 -104 L 0 -128" stroke="#ffd23a" strokeWidth={8} strokeLinecap="round" transform={`rotate(${i * 30 + t * 8})`} />
            ))}
          <circle cx={-26} cy={-10} r={7} fill="#5a3a1e" />
          <circle cx={26} cy={-10} r={7} fill="#5a3a1e" />
          <path d="M -26 16 Q 0 38 26 16" fill="none" stroke="#5a3a1e" strokeWidth={6} strokeLinecap="round" />
          <ellipse cx={-46} cy={12} rx={10} ry={6} fill="#ff8a70" opacity={0.6} />
          <ellipse cx={46} cy={12} rx={10} ry={6} fill="#ff8a70" opacity={0.6} />
        </g>
      )}
    </g>
  );
};

// Puffy clouds: soft cream by day, lilac at dusk/night
export const Clouds: React.FC<{ sky: SkyName; t: number; list?: [number, number, number][] }> = ({ sky, t, list = [[260, 170, 1], [860, 110, 0.8], [1260, 200, 0.9]] }) => {
  const col = sky === "day" || sky === "afternoon" ? "#ffffff" : sky === "dusk" ? "#ffc2d8" : "#9c86e8";
  return (
    <g>
      {list.map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x + ((t * 8 * (i + 1)) % 200) - 100} ${y}) scale(${s})`} opacity={0.95}>
          <path d="M -120 30 Q -130 -10 -86 -14 Q -76 -60 -24 -52 Q 10 -88 56 -56 Q 104 -66 110 -18 Q 146 -6 130 30 Z" fill={col} {...ol(col, 2.4)} />
        </g>
      ))}
    </g>
  );
};

// Rolling hills (two layers) and the ground
export const Hills: React.FC<{ sky: SkyName; horizon?: number }> = ({ sky, horizon = 640 }) => {
  const g = GROUND[sky];
  const y = horizon;
  return (
    <g>
      <path d={`M -400 ${y - 40} Q 200 ${y - 220} 640 ${y - 90} Q 1000 ${y - 250} 1420 ${y - 100} Q 1760 ${y - 200} 2320 ${y - 60} L 2320 ${H + 400} L -400 ${H + 400} Z`} fill={g.hill1} {...ol(g.hill1)} />
      <path d={`M -400 ${y} Q 340 ${y - 130} 900 ${y - 30} Q 1400 ${y - 140} 2320 ${y - 10} L 2320 ${H + 400} L -400 ${H + 400} Z`} fill={g.hill2} {...ol(g.hill2)} />
      <path d={`M -400 ${y + 40} Q 600 ${y - 30} 1200 ${y + 30} Q 1700 ${y + 60} 2320 ${y + 20} L 2320 ${H + 400} L -400 ${H + 400} Z`} fill={g.grassFar} {...ol(g.grassFar)} />
    </g>
  );
};

export const Ground: React.FC<{ sky: SkyName; y?: number }> = ({ sky, y = 820 }) => {
  const g = GROUND[sky];
  return (
    <g>
      <path d={`M -900 ${y} Q 960 ${y - 50} 2820 ${y} L 2820 ${H + 400} L -900 ${H + 400} Z`} fill={g.grass} {...ol(g.grass)} />
      {Array.from({ length: 24 }, (_, i) => {
        const x = (i * 263) % 1900 + 20;
        const yy = y + 40 + ((i * 97) % 200);
        return <path key={i} d={`M ${x} ${yy} l -6 -16 M ${x} ${yy} l 0 -20 M ${x} ${yy} l 6 -16`} stroke={ink(g.grass, 0.8)} strokeWidth={3} strokeLinecap="round" />;
      })}
    </g>
  );
};

// Fallen leaves scattered on the ground
export const LeafLitter: React.FC<{ y0: number; y1: number; n?: number; seed?: number }> = ({ y0, y1, n = 26, seed = 1 }) => {
  const cols = [P.treeLeafA, P.treeLeafB, P.treeLeafC];
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x = ((i + seed) * 331) % 1900 + 10;
        const y = y0 + (((i + seed) * 137) % Math.max(1, y1 - y0));
        const c = cols[i % 3];
        return <path key={i} d="M 0 0 Q 10 -12 22 0 Q 10 12 0 0 Z" fill={c} {...ol(c, 1.6)} transform={`translate(${x} ${y}) rotate(${(i * 47) % 360})`} />;
      })}
    </g>
  );
};

// Lollipop autumn tree: round canopy of orange/gold/red puffs
export const AutumnTree: React.FC<{ x: number; y: number; s?: number; t?: number; palette?: 0 | 1 | 2; glow?: number }> = ({ x, y, s = 1, t = 0, palette = 0, glow = 0 }) => {
  const sets = [
    [P.treeLeafA, P.treeLeafB, "#ff7a2a"],
    [P.treeLeafC, "#ff9a3a", P.treeLeafB],
    [P.treeLeafB, "#ffe04a", P.treeLeafA],
  ][palette];
  const sway = Math.sin(t * 1.1 + x) * 1.5;
  const puffs: [number, number, number][] = [[0, -300, 120], [-90, -250, 90], [90, -250, 92], [-50, -360, 80], [60, -370, 78], [0, -220, 80]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={90} ry={14} fill="#000" opacity={0.14} />
      <path d="M -22 0 Q -16 -120 -12 -220 L 12 -220 Q 16 -120 22 0 Z" fill={P.bark} {...ol(P.bark)} />
      <path d="M -6 -150 Q -40 -180 -60 -200 M 6 -170 Q 40 -200 56 -214" stroke={P.bark} strokeWidth={10} strokeLinecap="round" />
      <g transform={`rotate(${sway} 0 -200)`}>
        {puffs.map(([px, py, r], i) => (
          <circle key={i} cx={px} cy={py} r={r} fill={blend(sets[i % 3], P.glow, glow * 0.4)} {...ol(sets[i % 3])} />
        ))}
        {[[-40, -330], [40, -280], [-80, -240], [20, -380]].map(([px, py], i) => (
          <path key={i} d="M 0 0 Q 8 -10 16 0 Q 8 10 0 0 Z" fill={ink(sets[(i + 1) % 3], 0.9)} transform={`translate(${px} ${py}) rotate(${i * 50})`} />
        ))}
      </g>
    </g>
  );
};

// Cosy house: straight walls (the user found leaning walls ugly, 2026-10-14), pointy roof, round window, chimney
export const House: React.FC<{ x: number; y: number; s?: number; wall?: string; roof?: string; lean?: number; lit?: number; web?: boolean; tall?: number }> = ({ x, y, s = 1, wall = P.wallA, roof = P.roofA, lit = 0, web = false, tall = 1 }) => {
  const h = 200 * tall;
  const win = blend("#7fb8ff", P.window, lit);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={130} ry={14} fill="#000" opacity={0.12} />
      <g>
        <rect x={60} y={-h - 130} width={30} height={70} fill="#c26a4a" {...ol("#c26a4a")} />
        <path d={`M -110 0 L -104 ${-h} L 104 ${-h} L 110 0 Z`} fill={wall} {...ol(wall)} />
        <path d={`M -136 ${-h + 10} Q -40 ${-h - 160} 10 ${-h - 190} Q 60 ${-h - 150} 136 ${-h + 10} Z`} fill={roof} {...ol(roof)} />
        <path d={`M -100 ${-h - 20} Q 10 ${-h - 60} 110 ${-h - 20}`} fill="none" stroke={ink(roof, 0.8)} strokeWidth={4} opacity={0.6} />
        <circle cx={10} cy={-h - 80} r={22} fill={win} {...ol(win)} />
        <path d={`M ${10 - 22} ${-h - 80} L ${10 + 22} ${-h - 80} M 10 ${-h - 102} L 10 ${-h - 58}`} stroke={ink(win)} strokeWidth={3} />
        <path d="M -30 0 L -30 -96 Q 0 -126 30 -96 L 30 0 Z" fill={P.door} {...ol(P.door)} />
        <circle cx={18} cy={-46} r={5} fill={P.gold} />
        {[-72, 72].map((wx) => (
          <g key={wx}>
            <rect x={wx - 24} y={-h + 50} width={48} height={52} rx={8} fill={win} {...ol(win)} />
            <path d={`M ${wx} ${-h + 50} L ${wx} ${-h + 102} M ${wx - 24} ${-h + 76} L ${wx + 24} ${-h + 76}`} stroke={ink(win)} strokeWidth={3} />
            <rect x={wx - 30} y={-h + 102} width={60} height={12} rx={4} fill="#ff7eb6" {...ol("#ff7eb6", 2)} />
          </g>
        ))}
        {web && (
          <g transform={`translate(${-104} ${-h})`} stroke="#ffffff" strokeWidth={2} fill="none" opacity={0.9}>
            <path d="M 0 0 L 60 0 M 0 0 L 0 60 M 0 0 L 46 40" />
            <path d="M 20 0 Q 16 14 0 18 M 40 0 Q 34 28 0 38 M 58 0 Q 50 44 0 58" />
          </g>
        )}
      </g>
      {lit > 0 && <circle cx={-60} cy={-120} r={60} fill={P.glow} opacity={0.25 * lit} />}
    </g>
  );
};

// Little round lantern on a string
export const Lantern: React.FC<{ x: number; y: number; col?: string; lit?: number; s?: number }> = ({ x, y, col = "#ff7a1c", lit = 1, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {lit > 0 && <circle r={42} fill={P.glow} opacity={0.35 * lit} />}
    <rect x={-8} y={-26} width={16} height={8} rx={2} fill="#5a3a6e" />
    <ellipse cx={0} cy={0} rx={20} ry={22} fill={blend(blend(col, "#7a6a8a", 0.5), col, lit)} {...ol(col, 2)} />
    <path d="M -10 -16 Q -16 0 -10 16 M 10 -16 Q 16 0 10 16" fill="none" stroke={ink(col)} strokeWidth={2} />
  </g>
);

export const LanternString: React.FC<{ x0: number; x1: number; y: number; sag?: number; lit?: number }> = ({ x0, x1, y, sag = 60, lit = 1 }) => {
  const n = Math.max(3, Math.round((x1 - x0) / 120));
  const cols = ["#ff7a1c", "#ffcf2e", "#ff5c9a", "#7b5cff"];
  return (
    <g>
      <path d={`M ${x0} ${y} Q ${(x0 + x1) / 2} ${y + sag * 2} ${x1} ${y}`} fill="none" stroke="#5a3a6e" strokeWidth={3} />
      {Array.from({ length: n }, (_, i) => {
        const u = (i + 0.5) / n;
        const lx = x0 + (x1 - x0) * u;
        const ly = y + sag * 2 * 2 * u * (1 - u) + 24;
        return <Lantern key={i} x={lx} y={ly} col={cols[i % 4]} lit={lit} s={0.9} />;
      })}
    </g>
  );
};

// Wooden picket fence
export const Fence: React.FC<{ x0: number; x1: number; y: number; col?: string }> = ({ x0, x1, y, col = "#ffe2b8" }) => (
  <g>
    <rect x={x0} y={y - 62} width={x1 - x0} height={12} rx={4} fill={col} {...ol(col)} />
    <rect x={x0} y={y - 30} width={x1 - x0} height={12} rx={4} fill={col} {...ol(col)} />
    {Array.from({ length: Math.floor((x1 - x0) / 46) + 1 }, (_, i) => (
      <path key={i} d={`M ${x0 + i * 46 - 11} ${y} L ${x0 + i * 46 - 11} ${y - 80} L ${x0 + i * 46} ${y - 94} L ${x0 + i * 46 + 11} ${y - 80} L ${x0 + i * 46 + 11} ${y} Z`} fill={col} {...ol(col)} />
    ))}
  </g>
);

// Curly vines along the ground of the patch
export const Vines: React.FC<{ y: number; x0?: number; x1?: number }> = ({ y, x0 = -40, x1 = 1960 }) => (
  <g>
    <path d={`M ${x0} ${y} ${Array.from({ length: 12 }, (_, i) => `Q ${x0 + (i + 0.5) * ((x1 - x0) / 12)} ${y + (i % 2 ? 26 : -26)} ${x0 + (i + 1) * ((x1 - x0) / 12)} ${y}`).join(" ")}`} fill="none" stroke={P.vine} strokeWidth={7} strokeLinecap="round" />
    {Array.from({ length: 12 }, (_, i) => (
      <g key={i} transform={`translate(${x0 + (i + 0.5) * ((x1 - x0) / 12)} ${y + (i % 2 ? 14 : -14)}) rotate(${i % 2 ? 20 : -30})`}>
        <path d="M 0 0 C 10 -26 40 -28 46 -8 C 32 6 12 6 0 0 Z" fill={P.leaf} {...ol(P.leaf, 2)} />
        <path d="M 10 10 q 10 8 4 18 q -6 6 -10 -2" fill="none" stroke={P.vine} strokeWidth={3} />
      </g>
    ))}
  </g>
);

// Village bell on a little wooden post (rings ding-dong)
export const VillageBell: React.FC<{ x: number; y: number; swing?: number; s?: number }> = ({ x, y, swing = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -70 0 L -60 -260 M 70 0 L 60 -260" stroke={P.wood} strokeWidth={18} strokeLinecap="round" />
    <path d="M -86 -270 Q 0 -320 86 -270 L 80 -250 Q 0 -294 -80 -250 Z" fill={P.roofA} {...ol(P.roofA)} />
    <g transform={`translate(0 -246) rotate(${swing})`}>
      <path d="M -40 70 Q -44 10 0 4 Q 44 10 40 70 L 50 82 L -50 82 Z" fill={P.gold} {...ol(P.gold)} />
      <circle cx={0} cy={88} r={10} fill={ink(P.gold, 0.8)} />
      <ellipse cx={-14} cy={36} rx={6} ry={16} fill="#fff" opacity={0.5} />
    </g>
  </g>
);

// Old wooden windmill. `spin` = blade angle in degrees; `cob` = cobwebs on the blades
export const Windmill: React.FC<{ x: number; y: number; s?: number; spin?: number; cob?: boolean; night?: boolean }> = ({ x, y, s = 1, spin = 0, cob = true, night = true }) => {
  const body = night ? "#d7a26a" : "#e8b47a";
  const roof = night ? "#c8476a" : P.roofA;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={150} ry={18} fill="#000" opacity={0.15} />
      <path d="M -110 0 L -70 -360 L 70 -360 L 110 0 Z" fill={body} {...ol(body)} />
      {[-300, -220, -140, -60].map((yy) => <path key={yy} d={`M ${-70 - (yy + 360) * 0.11} ${yy} L ${70 + (yy + 360) * 0.11} ${yy}`} stroke={ink(body, 0.8)} strokeWidth={3} opacity={0.5} />)}
      <path d="M -94 -350 Q 0 -470 94 -350 Z" fill={roof} {...ol(roof)} />
      <path d="M -34 0 L -34 -90 Q 0 -124 34 -90 L 34 0 Z" fill={P.door} {...ol(P.door)} />
      <rect x={-26} y={-250} width={52} height={56} rx={10} fill={P.window} {...ol(P.window)} />
      <path d="M 0 -250 L 0 -194 M -26 -222 L 26 -222" stroke={ink(P.window)} strokeWidth={3} />
      {/* the wooden wheel the rope is tied to */}
      <g transform="translate(96 -130)">
        <circle r={36} fill={P.wood} {...ol(P.wood)} />
        <g transform={`rotate(${spin * 0.6})`}>
          {[0, 60, 120].map((a) => <path key={a} d="M -32 0 L 32 0" stroke={P.woodDark} strokeWidth={6} transform={`rotate(${a})`} />)}
        </g>
        <circle r={8} fill={P.woodDark} />
      </g>
      {/* blades */}
      <g transform={`translate(0 -380) rotate(${spin})`}>
        {[0, 90, 180, 270].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <rect x={-8} y={-300} width={16} height={300} fill={P.woodDark} {...ol(P.woodDark)} />
            <rect x={8} y={-290} width={64} height={240} fill="#fff0d6" {...ol("#fff0d6")} />
            {[-250, -200, -150, -100].map((yy) => <path key={yy} d={`M 8 ${yy} L 72 ${yy}`} stroke="#d9b98a" strokeWidth={3} />)}
            {cob && <path d="M 8 -60 Q 30 -70 40 -50 M 8 -60 L 44 -40 M 8 -60 Q 20 -40 30 -36" stroke="#ffffff" strokeWidth={2} fill="none" opacity={0.85} />}
          </g>
        ))}
        <circle r={22} fill={P.woodDark} {...ol(P.woodDark)} />
      </g>
    </g>
  );
};

// Big silver bell lying upside down (mouth down), golden light leaking from under the rim. tip = 0 → 1 tips it over.
export const BigBell: React.FC<{ x: number; y: number; s?: number; tip?: number; light?: number; t?: number }> = ({ x, y, s = 1, tip = 0, light = 1, t = 0 }) => {
  const id = useUid();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <radialGradient id={`bl${id}`} cx="0.5" cy="1" r="0.8">
          <stop offset="0" stopColor={P.glowHi} stopOpacity={0.95} />
          <stop offset="1" stopColor={P.glow} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`bm${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#f2f4ff" />
          <stop offset="0.5" stopColor={P.bell} />
          <stop offset="1" stopColor={P.bellDark} />
        </linearGradient>
      </defs>
      {light > 0 && <ellipse cx={0} cy={-6} rx={220} ry={70} fill={`url(#bl${id})`} opacity={light * (0.8 + Math.sin(t * 3) * 0.2)} />}
      <g transform={`rotate(${-tip * 100} 120 0)`}>
        <ellipse cx={0} cy={0} rx={130} ry={14} fill={ink(P.bellDark, 0.7)} />
        <path d="M -130 0 Q -126 -60 -96 -110 Q -80 -190 0 -196 Q 80 -190 96 -110 Q 126 -60 130 0 Z" fill={`url(#bm${id})`} {...ol(P.bell)} />
        <path d="M -120 -24 Q 0 -40 120 -24" fill="none" stroke={P.bellDark} strokeWidth={5} />
        <path d="M -24 -196 Q -20 -236 0 -238 Q 20 -236 24 -196" fill="none" stroke={P.bellDark} strokeWidth={14} />
        <ellipse cx={-60} cy={-110} rx={12} ry={46} fill="#ffffff" opacity={0.6} transform="rotate(14 -60 -110)" />
      </g>
    </g>
  );
};

// Rope from (x0,y0) to (x1,y1); slack 0 = tight
export const Rope: React.FC<{ x0: number; y0: number; x1: number; y1: number; slack?: number }> = ({ x0, y0, x1, y1, slack = 60 }) => (
  <path d={`M ${x0} ${y0} Q ${(x0 + x1) / 2} ${(y0 + y1) / 2 + slack} ${x1} ${y1}`} fill="none" stroke={P.rope} strokeWidth={7} strokeDasharray="12 4" strokeLinecap="round" />
);

// Forest tree: tall rounded friendly tree for the forest (purple-trunk at dusk)
export const ForestTree: React.FC<{ x: number; y: number; s?: number; col?: string; trunk?: string }> = ({ x, y, s = 1, col = "#ff9a3a", trunk = P.bark }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={70} ry={12} fill="#000" opacity={0.15} />
    <path d="M -20 0 L -14 -300 L 14 -300 L 20 0 Z" fill={trunk} {...ol(trunk)} />
    <path d="M 0 -560 Q 110 -520 120 -380 Q 126 -270 0 -250 Q -126 -270 -120 -380 Q -110 -520 0 -560 Z" fill={col} {...ol(col)} />
    {[[-50, -450, 20], [40, -390, -30], [-30, -320, 60], [50, -480, 110]].map(([lx, ly, a], i) => (
      <path key={i} d="M 0 0 Q 12 -14 26 0 Q 12 14 0 0 Z" fill={ink(col, 0.85)} transform={`translate(${lx} ${ly}) rotate(${a})`} />
    ))}
    <ellipse cx={-50} cy={-470} rx={14} ry={40} fill="#ffffff" opacity={0.25} transform="rotate(20 -50 -470)" />
  </g>
);

// Stream crossing the ground, and the little wooden bridge
export const Stream: React.FC<{ y: number; t: number }> = ({ y, t }) => (
  <g>
    <path d={`M -100 ${y} Q 600 ${y - 40} 960 ${y} Q 1400 ${y + 40} 2020 ${y} L 2020 ${y + 120} Q 1400 ${y + 160} 960 ${y + 120} Q 600 ${y + 80} -100 ${y + 120} Z`} fill={P.water} {...ol(P.water)} />
    {Array.from({ length: 10 }, (_, i) => {
      const x = ((i * 211 + t * 60) % 2000) - 40;
      return <path key={i} d={`M ${x} ${y + 50 + (i % 3) * 20} q 20 -8 40 0`} fill="none" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.75} />;
    })}
  </g>
);

export const Bridge: React.FC<{ x: number; y: number; w?: number; loose?: number }> = ({ x, y, w = 560, loose = 1 }) => {
  const n = 9;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M ${-w / 2} 40 Q 0 -40 ${w / 2} 40`} fill="none" stroke={P.woodDark} strokeWidth={16} />
      {Array.from({ length: n }, (_, i) => {
        const u = i / (n - 1);
        const bx = -w / 2 + 20 + u * (w - 40);
        const by = 40 - 80 * 4 * u * (1 - u) * 0.5 - 20;
        const tilt = i === 4 ? loose * 8 : 0;
        return <rect key={i} x={bx - 26} y={by - 12} width={52} height={24} rx={4} fill={i % 2 ? P.wood : blend(P.wood, "#ffffff", 0.12)} {...ol(P.wood)} transform={`rotate(${tilt + (u - 0.5) * 20} ${bx} ${by})`} />;
      })}
      {[-1, 1].map((k) => (
        <g key={k}>
          <path d={`M ${k * (w / 2 - 10)} 40 L ${k * (w / 2 - 10)} -80`} stroke={P.woodDark} strokeWidth={14} strokeLinecap="round" />
          <path d={`M ${k * (w / 2 - 10)} -70 Q ${k * (w / 4)} -110 0 -100`} fill="none" stroke={P.wood} strokeWidth={8} />
        </g>
      ))}
    </g>
  );
};

// The town square stage with bunting
export const Stage: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 520 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-70} width={w} height={70} rx={10} fill={P.wood} {...ol(P.wood)} />
    <rect x={-w / 2 - 10} y={-84} width={w + 20} height={18} rx={6} fill={blend(P.wood, "#ffffff", 0.2)} {...ol(P.wood)} />
    {Array.from({ length: Math.floor(w / 60) }, (_, i) => {
      const cols = ["#ff7a1c", "#ffcf2e", "#8f4fe0", "#3ec98a"];
      return <path key={i} d={`M ${-w / 2 + 20 + i * 60} -60 l 20 0 l -10 22 Z`} fill={cols[i % 4]} {...ol(cols[i % 4], 1.6)} />;
    })}
  </g>
);

// Cobbled square floor (night-friendly lilac stones)
export const Cobbles: React.FC<{ y: number; col?: string }> = ({ y, col = "#b9a6ea" }) => (
  <g>
    <rect x={-1400} y={y} width={W + 2800} height={H - y + 400} fill={col} {...ol(col)} />
    {Array.from({ length: 60 }, (_, i) => {
      const r = Math.floor(i / 12);
      const x = ((i % 12) * 170 + (r % 2) * 85) - 20;
      const yy = y + 30 + r * 52;
      return <ellipse key={i} cx={x} cy={yy} rx={58 + r * 6} ry={16 + r * 2} fill={blend(col, "#ffffff", 0.12)} stroke={ink(col, 0.85)} strokeWidth={2} />;
    })}
  </g>
);

// Thought / memory bubble frame (full colour inside)
export const Bubble: React.FC<{ x: number; y: number; w: number; h: number; tail?: [number, number]; children?: React.ReactNode }> = ({ x, y, w, h, tail, children }) => {
  const id = useUid();
  return (
    <g>
      <defs>
        <clipPath id={`bc${id}`}>
          <rect x={x - w / 2 + 14} y={y - h / 2 + 14} width={w - 28} height={h - 28} rx={40} />
        </clipPath>
      </defs>
      {tail && [0.25, 0.55, 0.8].map((u, i) => <circle key={i} cx={x + (tail[0] - x) * (0.55 + u * 0.5)} cy={y + h / 2 + (tail[1] - y - h / 2) * u} r={18 - i * 5} fill="#ffffff" {...ol("#ffffff", 2.4)} />)}
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={52} fill="#ffffff" {...ol("#ffffff", 3)} />
      <g clipPath={`url(#bc${id})`}>{children}</g>
    </g>
  );
};

export const Glow: React.FC<{ x: number; y: number; r: number; o?: number; col?: string }> = ({ x, y, r, o = 1, col = P.glow }) => {
  const id = useUid();
  return (
    <g>
      <defs>
        <radialGradient id={`gw${id}`}>
          <stop offset="0" stopColor={col} stopOpacity={0.8} />
          <stop offset="1" stopColor={col} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r} fill={`url(#gw${id})`} opacity={o} />
    </g>
  );
};

// ---------- garden plants: bushes and flower clusters ----------

// Round bush with a few berries (origin on the ground under its middle)
export const Bush: React.FC<{ x: number; y: number; s?: number; col?: string; berry?: string }> = ({ x, y, s = 1, col = "#4fc45a", berry = "#ff4f6e" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={2} rx={78} ry={10} fill="#000" opacity={0.12} />
    {[[-44, -34, 40], [44, -34, 40], [0, -58, 50], [-18, -30, 40], [22, -28, 40]].map(([bx, by, r], i) => (
      <circle key={i} cx={bx} cy={by} r={r} fill={i === 2 ? blend(col, "#ffffff", 0.1) : col} {...ol(col)} />
    ))}
    <path d="M -30 -66 Q -20 -78 -6 -74" fill="none" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.35} />
    {[[-40, -46], [-6, -78], [30, -52], [10, -30], [-24, -22], [46, -26]].map(([bx, by], i) => (
      <circle key={i} cx={bx} cy={by} r={6} fill={berry} {...ol(berry, 1.4)} />
    ))}
  </g>
);

export type FlowerKind = "marigold" | "cosmos" | "aster" | "daisy";
const FLOWER: Record<FlowerKind, { petal: string; centre: string; n: number; r: number }> = {
  marigold: { petal: "#ffb21f", centre: "#ff7a1c", n: 10, r: 15 },
  cosmos: { petal: "#ff6fb0", centre: "#ffd23f", n: 8, r: 16 },
  aster: { petal: "#9b6bff", centre: "#ffd23f", n: 12, r: 14 },
  daisy: { petal: "#ffffff", centre: "#ffc21a", n: 9, r: 14 },
};
// One flower on a stem (origin at the stem's base)
export const Flower: React.FC<{ x: number; y: number; s?: number; kind: FlowerKind; h?: number; sway?: number }> = ({ x, y, s = 1, kind, h = 46, sway = 0 }) => {
  const f = FLOWER[kind];
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sway})`}>
      <path d={`M 0 0 Q -4 ${-h / 2} 0 ${-h}`} fill="none" stroke="#3fa84a" strokeWidth={4} strokeLinecap="round" />
      <path d={`M 0 ${-h * 0.4} q 14 -10 20 -2 q -10 8 -20 2`} fill="#4fc45a" {...ol("#4fc45a", 1.4)} />
      <g transform={`translate(0 ${-h})`}>
        {Array.from({ length: f.n }, (_, i) => (
          <ellipse key={i} cx={0} cy={-f.r * 0.62} rx={f.r * 0.36} ry={f.r * 0.62} fill={f.petal} {...ol(f.petal, 1.4)} transform={`rotate(${(i * 360) / f.n})`} />
        ))}
        <circle r={f.r * 0.42} fill={f.centre} {...ol(f.centre, 1.4)} />
      </g>
    </g>
  );
};

// A little clump of 3–5 flowers
export const Flowers: React.FC<{ x: number; y: number; s?: number; seed?: number; t?: number }> = ({ x, y, s = 1, seed = 0, t = 0 }) => {
  const kinds: FlowerKind[] = ["marigold", "cosmos", "aster", "daisy"];
  const n = 3 + (seed % 3);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({ length: n }, (_, i) => {
        const k = kinds[(seed + i) % 4];
        const dx = (i - (n - 1) / 2) * 22;
        return <Flower key={i} x={dx} y={(i % 2) * 6} kind={k} h={38 + ((seed * 7 + i * 13) % 22)} sway={Math.sin(t * 1.6 + i + seed) * 4} />;
      })}
      {[-1, 1].map((k) => <path key={k} d={`M ${k * 10} 2 q ${k * 18} -22 ${k * 34} -18 q ${-k * 10} 14 ${-k * 34} 18`} fill="#4fc45a" {...ol("#4fc45a", 1.4)} />)}
    </g>
  );
};

// Bushes along a fence line and flower clumps in given spots
export const GardenDecor: React.FC<{ t: number; fenceY: number; bushes?: number[]; flowers?: [number, number, number?][]; night?: boolean }> = ({ t, fenceY, bushes = [], flowers = [], night = false }) => (
  <g>
    {bushes.map((x, i) => (
      <Bush key={`b${i}`} x={x} y={fenceY + 6} s={0.85 + (i % 3) * 0.12} col={night ? ["#3fae6a", "#46b88f", "#3a9f7a"][i % 3] : ["#4fc45a", "#5fd06a", "#3fb85a"][i % 3]} berry={["#ff4f6e", "#ffb21f", "#9b6bff"][i % 3]} />
    ))}
    {flowers.map(([x, y, s], i) => (
      <Flowers key={`f${i}`} x={x} y={y} s={s ?? 1.3} seed={i * 3 + 1} t={t} />
    ))}
  </g>
);
