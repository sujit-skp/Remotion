// Berry-Blossom Valley as FIVE different places joined into one continuous world (user, 2026-10-26: the single long strip
// "looks like a long beach"; scenes should change, move from one place into the next, and not crawl).
//   BAKERY (forest edge, pines) | CROSSROADS (open meadow, Red Clay Hill far away) | STRAW FIELD (haystacks, pond) |
//   TWIG WOODS (inside an autumn wood, sunbeams) | RED CLAY HILL (hilltop above the valley, clay cliff)
// Each place has its own far/mid/ground/fore layers (parallax) and is clipped to its own strip; a big SEAM TREE stands
// on every join, so the camera passes behind its trunk from one place straight into the next (a quick "walk-through").
// Characters stand on feetY(x). Backgrounds stay soft (hazed, olBg) so the cast reads clearly in front.
import React from "react";
import { Para } from "./cam";
import { Bakery, BakeryShed, BrickHouse, HayBale, Signpost, StickHouse, StrawHouse } from "./props";
import { AppleTree, AutumnTree, BrickStack, Bush, FlowerClump, Haystack, LeafPile, PineTree, Pond, Sunflower, WoodPile } from "./world";
import { BG, G, blend, hazed, olBg } from "./theme";

const rnd = (k: number) => {
  const x = Math.sin(k * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const smooth = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};
const H = 1080;
const FEET = 940; // feet on the path at every join

// ---------------------------------------------------------------- state shared by the places
export type VState = {
  t: number;
  strawBuilt?: number;
  strawLift?: number;
  strawWobble?: number;
  strawGone?: boolean; // straw scattered on the grass after the first sneeze
  stickBuilt?: number;
  stickPop?: number;
  feathers?: number;
  woodPile?: number;
  arch?: number;
  vane?: number;
  shake?: number;
  door?: number;
  sparkle?: number;
  shed?: number;
  hayLit?: number[];
  hayNums?: boolean;
  lit?: number;
  seams?: boolean; // false = no seam trees (films that cut between places instead of travelling)
};

type Place = {
  name: string;
  w: number;
  feet: (x: number) => number; // local x → feet y
  Far: React.FC<{ st: VState; w: number }>;
  Mid: React.FC<{ st: VState; w: number }>;
  Ground: React.FC<{ st: VState; w: number }>;
  Fore?: React.FC<{ st: VState; w: number }>;
};

// ---------------------------------------------------------------- shared background pieces
const hillPath = (x0: number, x1: number, base: number, amp: number, period: number, ph: number) => {
  const p: string[] = [];
  for (let x = x0; x <= x1; x += 60) p.push(`${x} ${base - amp * (0.55 + 0.45 * Math.sin(x / period + ph))}`);
  return `M ${x0} ${H + 200} L ${p.join(" L ")} L ${x1} ${H + 200} Z`;
};
const FarHills: React.FC<{ w: number; base?: number; seed?: number }> = ({ w, base = 640, seed = 0 }) => (
  <g>
    <path d={hillPath(-1400, w + 1400, base, 150, 520, seed)} fill={BG.farA} {...olBg(BG.farA)} />
    <path d={hillPath(-1400, w + 1400, base + 70, 110, 380, seed + 2)} fill={BG.farB} {...olBg(BG.farB)} />
  </g>
);
const GrassGround: React.FC<{ w: number; feet: (x: number) => number; col?: string }> = ({ w, feet, col = BG.grass }) => {
  const p: string[] = [];
  for (let x = -40; x <= w + 40; x += 40) p.push(`${x} ${feet(x) - 64}`);
  const q: string[] = [];
  for (let x = -40; x <= w + 40; x += 40) q.push(`${x} ${feet(x) + 8 + Math.sin(x / 300) * 6}`);
  return (
    <g>
      <path d={`M -40 ${H + 200} L ${p.join(" L ")} L ${w + 40} ${H + 200} Z`} fill={col} {...olBg(col)} />
      <path d={`M ${q.join(" L ")}`} fill="none" stroke={BG.pathEdge} strokeWidth={96} strokeLinejoin="round" />
      <path d={`M ${q.join(" L ")}`} fill="none" stroke={BG.path} strokeWidth={84} strokeLinejoin="round" />
      {Array.from({ length: Math.floor(w / 140) }, (_, i) => {
        const x = i * 140 + rnd(i) * 80;
        const y = feet(x) + 70 + rnd(i + 5) * 70;
        return <path key={i} d={`M ${x - 14} ${y + 16} Q ${x - 8} ${y - 14} ${x} ${y - 20} Q ${x + 6} ${y - 10} ${x + 14} ${y + 16} Z`} fill={BG.grassDark} />;
      })}
    </g>
  );
};
const FarTrees: React.FC<{ xs: number[]; y: number; s?: number; pals?: number[] }> = ({ xs, y, s = 0.45, pals = [4, 2, 0, 4] }) => (
  <g>
    {xs.map((x, i) => <AutumnTree key={i} x={x} y={y} s={s} pal={pals[i % pals.length]} />)}
  </g>
);
const Butterfly: React.FC<{ x: number; y: number; t: number; col: string }> = ({ x, y, t, col }) => {
  const f = Math.abs(Math.sin(t * 12 + x));
  return (
    <g transform={`translate(${x + Math.sin(t * 1.3 + x) * 40} ${y + Math.sin(t * 2.1 + x) * 20})`}>
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 12 * f} cy={0} rx={12 * f + 2} ry={10} fill={col} stroke={blend(col, "#000000", 0.3)} strokeWidth={1.4} />)}
      <rect x={-2} y={-8} width={4} height={16} rx={2} fill="#3a2147" />
    </g>
  );
};

// Autumn leaves drifting down (world coords, looping); seeded so every frame is deterministic
export const FallingLeaves: React.FC<{ t: number; x0: number; x1: number; n?: number; seed?: number; y0?: number; y1?: number }> = ({ t, x0, x1, n = 18, seed = 0, y0 = 60, y1 = 980 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const sp = 50 + rnd(seed + i * 3) * 50; // px per second
      const span = y1 - y0;
      const y = y0 + (((t * sp + rnd(seed + i) * span) % span) + span) % span;
      const x = x0 + rnd(seed + i * 7) * (x1 - x0) + Math.sin(t * 1.4 + i) * 40;
      const col = ["#ff9a1f", "#ffcf1f", "#ff4f3a", "#b05cf0"][i % 4];
      return <path key={i} d="M 0 0 q 12 -14 26 0 q -12 14 -26 0 Z" fill={col} stroke={blend(col, "#000000", 0.25)} strokeWidth={1.6} transform={`translate(${x} ${y}) rotate(${t * 90 + i * 40})`} />;
    })}
  </g>
);

// Grass blades and flowers right in front of the lens (screen space, moving ~1.35x the ground, so the depth shows)
export const ScreenFore: React.FC<{ t: number; fx: number; z: number }> = ({ t, fx, z }) => {
  const step = 230;
  const shift = (fx * 1.35 * z) % step;
  return (
    <g>
      {Array.from({ length: Math.ceil(1920 / step) + 2 }, (_, i) => {
        const k = Math.floor((fx * 1.35 * z) / step) + i;
        const x = i * step - shift + rnd(k) * 80;
        const h = 50 + rnd(k + 3) * 40;
        const flower = rnd(k + 9) > 0.55;
        const col = ["#ff6f9a", "#ffcf2e", "#ffffff", "#b77bff"][Math.floor(rnd(k + 11) * 4)];
        const sw = Math.sin(t * 1.6 + k) * 4;
        return (
          <g key={k} transform={`translate(${x} 1090) rotate(${sw})`}>
            <path d={`M -34 10 Q -24 ${-h * 0.6} -14 ${-h} Q -8 ${-h * 0.4} 0 ${-h * 1.1} Q 8 ${-h * 0.4} 14 ${-h * 0.9} Q 24 ${-h * 0.5} 34 10 Z`} fill="#4fbf4a" stroke="#3a9a3a" strokeWidth={2} />
            {flower && (
              <g transform={`translate(${rnd(k + 5) * 30 - 15} ${-h * 1.05})`}>
                {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-9} rx={7} ry={11} fill={col} transform={`rotate(${r})`} stroke={blend(col, "#000000", 0.2)} strokeWidth={1.2} />)}
                <circle r={6} fill={col === "#ffcf2e" ? "#ff8a3a" : "#ffcf2e"} />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------- 1 · the bakery at the forest edge
const bakeryFeet = (x: number) => FEET + Math.sin(x / 420) * 10;
const BAKERY: Place = {
  name: "bakery",
  w: 3000,
  feet: bakeryFeet,
  Far: ({ w }) => (
    <g>
      {/* soft blue mountains */}
      {Array.from({ length: 9 }, (_, i) => {
        const x = -1200 + i * 700;
        const h = 300 + rnd(i) * 160;
        return <path key={i} d={`M ${x - 420} 760 L ${x} ${760 - h} Q ${x + 20} ${760 - h - 10} ${x + 40} ${760 - h} L ${x + 460} 760 Z`} fill={hazed("#7fb6e8", 0.35)} {...olBg("#a8cdf0")} />;
      })}
      <FarHills w={w} base={720} seed={1} />
    </g>
  ),
  Mid: ({ w }) => (
    <g>
      {Array.from({ length: Math.floor((w + 2400) / 150) }, (_, i) => <PineTree key={i} x={-1200 + i * 150 + rnd(i) * 60} y={800 + rnd(i + 3) * 20} s={0.55 + rnd(i + 7) * 0.2} col={hazed("#2fbf8f", 0.42)} />)}
    </g>
  ),
  Ground: ({ st, w }) => (
    <g>
      <GrassGround w={w} feet={bakeryFeet} />
      <PineTree x={260} y={bakeryFeet(260) - 50} s={1.25} col="#28b884" />
      <PineTree x={2050} y={bakeryFeet(2050) - 52} s={1.15} col="#2fc79a" />
      <AutumnTree x={2500} y={bakeryFeet(2500) - 60} s={0.95} pal={2} t={st.t} />
      <g transform={`translate(1150 ${bakeryFeet(1150) - 46})`}>
        <Bakery s={1.15} t={st.t} lit={st.lit ?? 0} />
      </g>
      <FlowerClump x={720} y={bakeryFeet(720) - 50} t={st.t} seed={1} />
      <FlowerClump x={1560} y={bakeryFeet(1560) - 50} t={st.t} seed={3} />
      <Bush x={1760} y={bakeryFeet(1760) - 48} s={0.8} />
      {/* bench */}
      <g transform={`translate(2280 ${bakeryFeet(2280) - 44})`}>
        <rect x={-90} y={-70} width={180} height={18} rx={6} fill={G.oak} {...olBg(G.oak)} />
        <rect x={-90} y={-40} width={180} height={18} rx={6} fill={G.oak} {...olBg(G.oak)} />
        {[-70, 70].map((x) => <rect key={x} x={x - 6} y={-22} width={12} height={24} fill={G.stickDark} />)}
      </g>
    </g>
  ),
};

// ---------------------------------------------------------------- 2 · the crossroads meadow
const CROSS: Place = {
  name: "crossroads",
  w: 3000,
  feet: () => FEET,
  Far: ({ w }) => (
    <g>
      <FarHills w={w} base={660} seed={3} />
      {/* Red Clay Hill far away on the horizon, with a tiny brick house (where the story is heading) */}
      <g>
        <path d="M 2050 700 Q 2250 560 2450 560 Q 2650 560 2850 700 Z" fill={hazed(G.clay, 0.35)} {...olBg(G.clay)} />
        <rect x={2420} y={526} width={44} height={34} fill={hazed(G.brick, 0.3)} />
        <path d="M 2412 528 L 2442 504 L 2472 528 Z" fill={hazed("#3f8cff", 0.3)} />
      </g>
      <FarTrees xs={[300, 520, 900, 1400, 1700]} y={720} s={0.4} />
    </g>
  ),
  Mid: ({ st, w }) => (
    <g>
      <path d={hillPath(-1400, w + 1400, 820, 70, 300, 1.2)} fill={BG.midB} {...olBg(BG.midB)} />
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={-800 + i * 120 + rnd(i) * 60} cy={790 + rnd(i + 2) * 50} r={6} fill={["#ff8ab0", "#ffe14a", "#ffffff", "#b77bff"][i % 4]} opacity={0.8} />)}
      {/* the branch path running off into the distance (towards the far hill) */}
      <path d="M 1380 960 Q 1520 820 1700 720 L 1760 720 Q 1620 830 1640 960 Z" fill={BG.path} {...olBg(BG.pathEdge)} />
      <Butterfly x={900} y={620} t={st.t} col="#ff8ab0" />
      <Butterfly x={2200} y={560} t={st.t + 1} col="#ffcf2e" />
    </g>
  ),
  Ground: ({ st, w }) => (
    <g>
      <GrassGround w={w} feet={() => FEET} />
      <g transform={`translate(1520 ${FEET - 40})`}>
        <Signpost
          s={0.85}
          boards={[
            { text: "PINEBERRY BAKERY", dir: 1, col: "#ff6f9a" },
            { text: "SUNNY STRAW FIELD", dir: 1, col: "#f0a81c" },
            { text: "WHISPERING TWIG WOODS", dir: 1, col: "#9b5be0" },
            { text: "RED CLAY HILL", dir: 1, col: "#e8475a" },
          ]}
        />
      </g>
      <Bush x={520} y={FEET - 46} s={1} col="#4fcf6a" berry="#ff4f6e" />
      <Bush x={2560} y={FEET - 46} s={0.9} col="#5fd06a" berry="#ffcf2e" />
      {[300, 980, 1960, 2300, 2800].map((x, i) => <FlowerClump key={x} x={x} y={FEET - 48} t={st.t} seed={i + 2} />)}
    </g>
  ),
};

// ---------------------------------------------------------------- 3 · Sunny Straw Field
export const STRAW_SPOT = { house: 1300, pond: 760, apple: 1960, barrow: 2470, bumble: 1560 };
export const STRAW_BALES: [number, number][] = [
  [430, 955], // 1 by the fence
  [930, 1010], // 2 by the pond
  [2080, 955], // 3 under the apple tree
  [2580, 1000], // 4 next to the wheelbarrow
  [1640, 1030], // 5 right behind Bumble
];
const STRAW: Place = {
  name: "straw",
  w: 3200,
  feet: () => FEET,
  Far: ({ w }) => (
    <g>
      <FarHills w={w} base={650} seed={5} />
      {/* golden field stripes far away + a little red barn */}
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-600 + i * 380} ${700 + (i % 2) * 14} q 160 -26 320 0`} fill="none" stroke={hazed(i % 2 ? G.hay : "#9be36a", 0.4)} strokeWidth={26} strokeLinecap="round" />)}
      <g transform="translate(2350 690)" opacity={0.8}>
        <rect x={-50} y={-60} width={100} height={60} fill={hazed("#ff5a4a", 0.35)} />
        <path d="M -62 -58 L 0 -100 L 62 -58 Z" fill={hazed("#ffffff", 0.2)} />
      </g>
    </g>
  ),
  Mid: ({ w }) => (
    <g>
      <path d={hillPath(-1400, w + 1400, 830, 60, 340, 0.2)} fill={BG.midA} {...olBg(BG.midA)} />
      <g>
        {[200, 900, 2750, 3300].map((x, i) => <Haystack key={x} x={x} y={815 + (i % 2) * 8} s={0.6} />)}
      </g>
    </g>
  ),
  Ground: ({ st, w }) => (
    <g>
      <GrassGround w={w} feet={() => FEET} />
      <g transform={`translate(0 ${FEET - 40})`}>
        <rect x={140} y={-62} width={480} height={12} rx={5} fill="#fff0d6" {...olBg("#e8d6b8")} />
        <rect x={140} y={-32} width={480} height={12} rx={5} fill="#fff0d6" {...olBg("#e8d6b8")} />
        {[160, 240, 320, 400, 480, 560].map((x) => <path key={x} d={`M ${x - 10} 0 L ${x - 10} -80 L ${x} -94 L ${x + 10} -80 L ${x + 10} 0 Z`} fill="#fff0d6" {...olBg("#e8d6b8")} />)}
      </g>
      <AppleTree x={STRAW_SPOT.apple} y={FEET - 60} s={1.05} t={st.t} />
      {[2200, 2290, 2920].map((x) => <Sunflower key={x} x={x} y={FEET - 50} s={0.95} t={st.t} />)}
      <g transform={`translate(${STRAW_SPOT.house} ${FEET - 10})`}>
        {(st.strawBuilt ?? 1) > 0.5 ? (
          <StrawHouse s={1.22} t={st.t} wobble={st.strawWobble ?? 0} lift={st.strawLift ?? 0} />
        ) : (
          [-130, -40, 50, 140].map((x) => <rect key={x} x={x - 40} y={-70} width={80} height={70} rx={16} fill={G.hay} {...olBg(G.hayDark)} />)
        )}
      </g>
      {st.strawGone &&
        Array.from({ length: 46 }, (_, i) => {
          const x = STRAW_SPOT.house - 700 + rnd(i) * 1500;
          const y = FEET - 30 + rnd(i + 9) * 120;
          return <path key={i} d={`M ${x} ${y} l ${18 + rnd(i + 2) * 20} ${-6 + rnd(i + 4) * 12}`} stroke={i % 3 ? G.straw : G.strawDark} strokeWidth={5} strokeLinecap="round" />;
        })}
      <g transform={`translate(${STRAW_SPOT.barrow} ${FEET - 20}) scale(0.8)`}>
        <path d="M -130 -60 L -170 -40" stroke={G.oak} strokeWidth={10} strokeLinecap="round" />
        <path d="M -126 -40 L -110 0" stroke="#5a5a7a" strokeWidth={8} strokeLinecap="round" />
        <path d="M -140 -100 L 40 -100 L 10 -36 L -120 -36 Z" fill="#4fb3ff" {...olBg("#4fb3ff")} />
        <circle cx={30} cy={-26} r={26} fill="#3a3a5a" />
      </g>
      <Pond x={STRAW_SPOT.pond} y={FEET + 110} t={st.t} />
      {STRAW_BALES.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <HayBale num={st.hayNums ? i + 1 : 0} lit={st.hayLit?.[i] ?? 0} />
        </g>
      ))}
    </g>
  ),
};

// ---------------------------------------------------------------- 4 · Whispering Twig Woods (inside the wood)
export const WOODS_SPOT = { house: 1600, scooter: 1180, puddles: 2020 };
const WOODS: Place = {
  name: "woods",
  w: 3200,
  feet: () => FEET,
  Far: ({ w }) => (
    <g>
      {/* the wood closes in: soft lilac-blue air between rows of hazy trunks */}
      <rect x={-1400} y={-200} width={w + 2800} height={H + 400} fill={BG.woodsBack} />
      {Array.from({ length: Math.floor((w + 2800) / 90) }, (_, i) => {
        const x = -1400 + i * 90 + rnd(i) * 40;
        const tw = 22 + rnd(i + 4) * 16;
        return <rect key={i} x={x} y={-100} width={tw} height={900} fill={BG.woodsTrunkFar} />;
      })}
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-1400 + i * 200 + rnd(i) * 80} cy={60 + rnd(i + 8) * 120} r={150} fill={hazed(["#ff9a1f", "#ffcf1f", "#b05cf0", "#ff4f3a"][i % 4], 0.2)} />)}
    </g>
  ),
  Mid: ({ st, w }) => (
    <g>
      {Array.from({ length: Math.floor((w + 2400) / 260) }, (_, i) => {
        const x = -1200 + i * 260 + rnd(i + 3) * 90;
        if (x > 1200 && x < 2000) return null; // keep the clearing open behind the stick house
        return <rect key={i} x={x} y={-100} width={46} height={980} rx={18} fill={hazed("#b07a4a", 0.2)} {...olBg("#b07a4a")} />;
      })}
      {/* sunbeams into the clearing */}
      {[1250, 1600, 1950].map((x, i) => <path key={x} d={`M ${x - 60} -100 L ${x + 60} -100 L ${x + 240} 980 L ${x - 120} 980 Z`} fill="#fffbe0" opacity={0.28 + 0.06 * Math.sin(st.t * 1.5 + i)} />)}
    </g>
  ),
  Ground: ({ st, w }) => (
    <g>
      <GrassGround w={w} feet={() => FEET} col={BG.woodsFloor} />
      <ellipse cx={WOODS_SPOT.house} cy={FEET + 30} rx={900} ry={120} fill={BG.sunPool} opacity={0.75} />
      {[260, 620, 2650, 3000].map((x, i) => <AutumnTree key={x} x={x} y={FEET - 60} s={1.05} pal={[3, 1, 2, 0][i]} t={st.t} tall={1.5} />)}
      <LeafPile x={850} y={FEET + 70} s={0.9} seed={3} />
      <LeafPile x={2380} y={FEET + 80} s={1.05} seed={8} />
      {/* red toadstools */}
      {[2200, 2260, 980].map((x, i) => (
        <g key={x} transform={`translate(${x} ${FEET - 30 + i * 6})`}>
          <rect x={-7} y={-30} width={14} height={30} rx={5} fill="#fff4e0" {...olBg("#e8d6b8")} />
          <path d="M -30 -26 Q 0 -66 30 -26 Z" fill="#ff4f5e" {...olBg("#ff4f5e")} />
          {[-12, 4, 14].map((dx) => <circle key={dx} cx={dx} cy={-38 + Math.abs(dx) * 0.4} r={4} fill="#ffffff" />)}
        </g>
      ))}
      <g transform={`translate(${WOODS_SPOT.house} ${FEET - 10})`}>{(st.stickBuilt ?? 1) > 0.5 ? <StickHouse s={1.2} t={st.t} pop={st.stickPop ?? 0} feathers={st.feathers ?? 0} /> : null}</g>
      {(st.woodPile ?? 0) > 0 && (
        <g opacity={st.woodPile}>
          <WoodPile x={WOODS_SPOT.house - 40} y={FEET} s={0.9} />
        </g>
      )}
    </g>
  ),
  // the canopy hangs over the top of the frame; leaves drift down through the clearing
  Fore: ({ st, w }) => (
    <g>
      <FallingLeaves t={st.t} x0={0} x1={w} n={26} seed={4} />
      {Array.from({ length: Math.floor(w / 110) + 6 }, (_, i) => {
        const x = -300 + i * 110;
        const r = 70 + rnd(i) * 50;
        return <circle key={i} cx={x} cy={-30 + rnd(i + 4) * 50 + Math.sin(st.t + i) * 4} r={r} fill={["#ff9a1f", "#ffcf1f", "#ff4f3a", "#b05cf0", "#3ec96a"][i % 5]} {...olBg("#d07a1a")} />;
      })}
    </g>
  ),
};

// ---------------------------------------------------------------- 5 · Red Clay Hill (on top, the valley below)
const TOP = 820;
const hillFeet = (x: number) => FEET - (FEET - TOP) * smooth(150, 1000, x);
export const HILL_SPOT = { house: 1950, shed: 2650, top: TOP };
const HILL: Place = {
  name: "hill",
  w: 3200,
  feet: hillFeet,
  Far: ({ w }) => (
    <g>
      <FarHills w={w} base={560} seed={7} />
      {/* the valley far below: patchwork fields, the twig woods, a speck of straw */}
      <path d={`M -1400 640 L ${w + 1400} 640 L ${w + 1400} ${H} L -1400 ${H} Z`} fill={hazed("#9be36a", 0.2)} />
      {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-1200 + i * 260} y={650 + (i % 3) * 40} width={220} height={34} rx={10} fill={hazed([G.hay, "#7ed957", "#ffb38a"][i % 3], 0.2)} />)}
      <g>
        {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={300 + i * 70} cy={640 + (i % 2) * 10} r={40} fill={hazed(["#ff9a1f", "#b05cf0", "#ffcf1f"][i % 3], 0.2)} />)}
      </g>
    </g>
  ),
  Mid: () => null,
  Ground: ({ st, w }) => {
    const top: string[] = [];
    for (let x = -40; x <= w + 40; x += 40) top.push(`${x} ${hillFeet(x) - 60}`);
    return (
      <g>
        {/* the hill: grass cap over a red-clay cliff with terraces */}
        <path d={`M -40 ${H + 200} L ${top.join(" L ")} L ${w + 40} ${H + 200} Z`} fill={G.clay} {...olBg(G.clayDark)} />
        {[0, 1, 2, 3].map((k) => {
          const p: string[] = [];
          for (let x = -40; x <= w + 40; x += 40) p.push(`${x} ${hillFeet(x) + 60 + k * 70}`);
          return <path key={k} d={`M ${p.join(" L ")}`} fill="none" stroke={k % 2 ? G.clayDark : "#ffb48a"} strokeWidth={22} strokeLinecap="round" opacity={0.9} />;
        })}
        {(() => {
          const p: string[] = [];
          for (let x = -40; x <= w + 40; x += 40) p.push(`${x} ${hillFeet(x) - 60}`);
          const q: string[] = [];
          for (let x = w + 40; x >= -40; x -= 40) q.push(`${x} ${hillFeet(x) + 40}`);
          return <path d={`M ${p.join(" L ")} L ${q.join(" L ")} Z`} fill={BG.grass} {...olBg(BG.grass)} />;
        })()}
        {(() => {
          const q: string[] = [];
          for (let x = -40; x <= w + 40; x += 40) q.push(`${x} ${hillFeet(x) + 6}`);
          return (
            <>
              <path d={`M ${q.join(" L ")}`} fill="none" stroke={BG.pathEdge} strokeWidth={70} strokeLinejoin="round" />
              <path d={`M ${q.join(" L ")}`} fill="none" stroke={BG.path} strokeWidth={60} strokeLinejoin="round" />
            </>
          );
        })()}
        <AutumnTree x={3000} y={hillFeet(3000) - 50} s={1} pal={1} t={st.t} />
        <AutumnTree x={1250} y={hillFeet(1250) - 56} s={0.9} pal={2} t={st.t} />
        <g transform={`translate(${HILL_SPOT.house} ${TOP - 20})`}>
          <BrickHouse s={1.12} t={st.t} arch={st.arch ?? 3} vane={st.vane ?? 0} shake={st.shake ?? 0} door={st.door ?? 0} lit={st.lit ?? 0} sparkle={st.sparkle ?? 0} />
        </g>
        <BrickStack x={2330} y={TOP - 14} s={0.7} n={6} />
        {(st.shed ?? 0) > 0 && (
          <g transform={`translate(${HILL_SPOT.shed} ${TOP - 16})`}>
            <BakeryShed s={1.2} build={st.shed} />
          </g>
        )}
        <g transform={`translate(0 ${TOP - 56})`}>
          {[2860, 2930, 3000, 3070, 3140].map((x) => <path key={x} d={`M ${x - 10} 0 L ${x - 10} -80 L ${x} -94 L ${x + 10} -80 L ${x + 10} 0 Z`} fill="#ffe6f0" {...olBg("#e8c8d6")} />)}
          <rect x={2840} y={-60} width={320} height={12} rx={5} fill="#ffe6f0" {...olBg("#e8c8d6")} />
        </g>
        <FlowerClump x={1500} y={TOP - 50} t={st.t} seed={6} />
        <FlowerClump x={2450} y={TOP - 50} t={st.t} seed={9} />
      </g>
    );
  },
};

// ---------------------------------------------------------------- the chain + the seam trees
// Story order, left to right: the crossroads (start) → past Barnaby's bakery → straw field → woods → hill
export const PLACES: Place[] = [CROSS, BAKERY, STRAW, WOODS, HILL];
export const OFFSET: number[] = PLACES.reduce<number[]>((a, p, i) => [...a, i === 0 ? 0 : a[i - 1] + PLACES[i - 1].w], []);
export const VALLEY_W = OFFSET[OFFSET.length - 1] + PLACES[PLACES.length - 1].w;
export const AT = { cross: OFFSET[0], bakery: OFFSET[1], straw: OFFSET[2], woods: OFFSET[3], hill: OFFSET[4] };
export const feetY = (x: number) => {
  for (let i = PLACES.length - 1; i >= 0; i--) if (x >= OFFSET[i]) return PLACES[i].feet(x - OFFSET[i]);
  return FEET;
};

// A big tree that hides a join: canopy over the top of the frame, a wide trunk to the ground, a bush at its foot
const SEAM_COLS = [
  ["#ff9a1f", "#ffb84a"],
  ["#ff4f3a", "#ff7a5a"],
  ["#ffcf1f", "#ffe36a"],
  ["#3ec96a", "#6ee08a"],
];
const SeamTree: React.FC<{ x: number; k: number; t: number }> = ({ x, k, t }) => {
  const [c1, c2] = SEAM_COLS[k % SEAM_COLS.length];
  const sway = Math.sin(t * 0.9 + k) * 6;
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M -170 1200 Q -150 700 -130 330 L 130 330 Q 150 700 170 1200 Z" fill="#b8763e" stroke="#8f5428" strokeWidth={3} />
      <path d="M -60 1100 Q -50 700 -40 380 M 50 1080 Q 40 760 30 400" fill="none" stroke="#8f5428" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
      <g transform={`rotate(${sway} 0 330)`}>
        {[[-260, 220, 260], [240, 200, 270], [0, 60, 330], [-180, -60, 240], [200, -80, 250], [0, 340, 200]].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? c2 : c1} stroke={blend(c1, "#000000", 0.25)} strokeWidth={3} />
        ))}
      </g>
      {[[-220, 1010, 120], [220, 1020, 130], [0, 1060, 110]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i === 2 ? "#4fcf6a" : "#3ec96a"} stroke="#2f9a45" strokeWidth={3} />)}
    </g>
  );
};

// The whole valley. `children` (the characters) are drawn after the ground and before the seam trees + fore layers.
export const Valley: React.FC<{ st: VState; children?: React.ReactNode }> = ({ st, children }) => (
  <g>
    {PLACES.map((p, i) => {
      const ox = OFFSET[i];
      const id = `vclip-${p.name}`;
      return (
        <g key={p.name}>
          <clipPath id={id}>
            <rect x={ox} y={-400} width={p.w} height={H + 800} />
          </clipPath>
          <g clipPath={`url(#${id})`}>
            <Para p={0.35} cx={ox + p.w / 2}>
              <g transform={`translate(${ox} 0)`}>
                <p.Far st={st} w={p.w} />
              </g>
            </Para>
            <Para p={0.65} cx={ox + p.w / 2}>
              <g transform={`translate(${ox} 0)`}>
                <p.Mid st={st} w={p.w} />
              </g>
            </Para>
            <g transform={`translate(${ox} 0)`}>
              <p.Ground st={st} w={p.w} />
            </g>
          </g>
        </g>
      );
    })}
    {children}
    {st.seams !== false && OFFSET.slice(1).map((ox, i) => <SeamTree key={ox} x={ox} k={i} t={st.t} />)}
    {PLACES.map((p, i) =>
      p.Fore ? (
        <g key={p.name} transform={`translate(${OFFSET[i]} 0)`}>
          <p.Fore st={st} w={p.w} />
        </g>
      ) : null,
    )}
  </g>
);

// The sky sits behind everything in screen space (it barely moves)
export const ValleySky: React.FC<{ t: number; fx: number; night?: boolean }> = ({ t, fx, night = false }) => (
  <g>
    <defs>
      <linearGradient id="vsky" x1={0} y1={0} x2={0} y2={1}>
        <stop offset="0" stopColor={night ? "#1f3fa8" : BG.skyTop} />
        <stop offset="0.6" stopColor={night ? "#3f63d8" : BG.skyMid} />
        <stop offset="1" stopColor={night ? "#7f8ff0" : BG.skyLow} />
      </linearGradient>
    </defs>
    <rect x={-100} y={-100} width={2120} height={1280} fill="url(#vsky)" />
    {!night && (
      <g transform={`translate(${1500 - (fx * 0.02) % 400} 190)`}>
        <circle r={150} fill="#fff6b0" opacity={0.4} />
        <circle r={80} fill={G.sun} stroke="#ffcf2e" strokeWidth={3} />
      </g>
    )}
    {!night &&
      [0, 1, 2].map((i) => {
        const bx = ((i * 700 + t * (40 + i * 12) - fx * 0.12) % 2400 + 2400) % 2400 - 240;
        const by = 150 + i * 70 + Math.sin(t * 0.8 + i) * 20;
        const f = Math.sin(t * 7 + i * 2) * 10;
        return <path key={`b${i}`} d={`M ${bx - 22} ${by + f * 0.3} Q ${bx - 10} ${by - 10 - f} ${bx} ${by} Q ${bx + 10} ${by - 10 - f} ${bx + 22} ${by + f * 0.3}`} fill="none" stroke="#3a4a8a" strokeWidth={4} strokeLinecap="round" />;
      })}
    {[[200, 160, 1], [900, 110, 0.8], [1500, 260, 0.9], [2300, 140, 1]].map(([x, y, s], i) => {
      const cx = ((x - fx * 0.08 + t * 6) % 2600 + 2600) % 2600 - 300;
      return (
        <g key={i} transform={`translate(${cx} ${y}) scale(${s})`}>
          <path d="M -150 30 Q -170 -20 -110 -30 Q -100 -90 -30 -80 Q 10 -130 70 -90 Q 140 -100 140 -30 Q 190 -10 160 30 Q 120 62 60 46 Q 0 68 -60 48 Q -120 62 -150 30 Z" fill={night ? "#8fa8ff" : "#ffffff"} opacity={0.95} />
        </g>
      );
    })}
  </g>
);
