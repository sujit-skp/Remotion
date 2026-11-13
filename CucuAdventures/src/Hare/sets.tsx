// Story 9 places, drawn after the user's scene refs (Stories/9 TheTortoiseAndTheHare/media/images/refs/sets/set-1…5).
// One world the camera travels along the dirt path, each place 3200 px wide (a 1920 wide shot + room to travel):
//   Sunny Meadow 0–3200 · Whispering Twig Woods 3200–6400 · Muddy Puddle Bridge 6400–9600 · Big Berry Hill 9600–12800
//   · the Finish Line 12800–16000. Characters stand on the path: feet at pathY(x). Sky runs from y −1200 so the camera
//   can rise on the hill. Each seam is hidden behind a big bush/tree so the skies can differ per place.
// Generic scenery (Sky, SmileSun, Cloud, Flower, Mushroom, GrassFringe) is reused from Story 8 (src/Ants/sets.tsx).
import React from "react";
import { Cloud, Flower, GrassFringe, Mushroom, SmileSun, Moon, Stars } from "../Ants/sets";
import { blend, ink } from "../characters/theme";

export const SET_W = 3200;
export const PLACE = { meadow: 0, woods: 3200, bridge: 6400, hill: 9600, finish: 12800, W: 16000 };
export const PATH_Y = 860;
/** Hill profile along the path: up from 10000 to the top (640) at 11500, flat to 12000, down to 860 at 12700. */
export const HILL = { up0: 10000, top0: 11500, top1: 12000, down1: 12700, topY: 640, post: 10750, rock: 11780, bushes: [11560, 11700, 12020] };
const smooth = (u: number) => u * u * (3 - 2 * u);
export const pathY = (x: number) => {
  if (x <= HILL.up0 || x >= HILL.down1) return PATH_Y;
  if (x < HILL.top0) return PATH_Y - (PATH_Y - HILL.topY) * smooth((x - HILL.up0) / (HILL.top0 - HILL.up0));
  if (x <= HILL.top1) return HILL.topY;
  return HILL.topY + (PATH_Y - HILL.topY) * smooth((x - HILL.top1) / (HILL.down1 - HILL.top1));
};
/** Key spots (world x) the film walks characters to. */
export const SPOT = {
  startLine: 820,
  hive: 5650,
  log: 4750,
  leaves: [4950, 5130, 5310, 5490, 5670],
  bridge: [7700, 8500] as const,
  stones: [[7560, 975], [7700, 1010], [7850, 985], [7990, 1012], [8130, 980]] as const,
  hazel: 8920,
  hay: 9330, // (moved from 9150 so Dash asleep on it stays clear of Bramble's bush)
  ribbon: 14200,
  podium: 14800,
};

const C = {
  sky: ["#4cc3ff", "#9fe0ff", "#d8f4ff"] as const,
  skyHill: ["#7cc8ff", "#ffd2b0", "#ffe8c8"] as const,
  skyTwilight: ["#6c5ce8", "#c48ce8", "#ffb8c8"] as const,
  hillFar: "#a8dc6a",
  hillMid: "#d8e86a",
  hillNear: "#7fcf4a",
  grass: "#8fd84a",
  grassNear: "#7ccb3c",
  path: "#ecc285",
  pathEdge: "#c99558",
  wood: "#b8763e",
  bark: "#9a5a2e",
  leaf: "#6cc04a",
  leafDark: "#4aa246",
  leafTeal: "#3fae8a",
  bush: "#5cba4a",
  water: "#6ec4f2",
  mud: "#9a6a3e",
};
const olB = (fill: string, w = 4) => ({ stroke: ink(fill, 0.55), strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
const rnd = (seed: number) => {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
};

// ---------------------------------------------------------------- building blocks
const SkyBox: React.FC<{ x: number; w: number; cols: readonly [string, string, string]; id: string }> = ({ x, w, cols, id }) => (
  <>
    <defs>
      <linearGradient id={`hs-${id}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={cols[0]} />
        <stop offset="62%" stopColor={cols[1]} />
        <stop offset="100%" stopColor={cols[2]} />
      </linearGradient>
    </defs>
    <rect x={x} y={-1200} width={w} height={1200 + 700} fill={`url(#hs-${id})`} />
  </>
);

/** A row of soft rounded hills (a bumpy ridge filled down to y 1300). */
const Ridge: React.FC<{ x0: number; x1: number; y: number; amp: number; step: number; col: string; seed?: number }> = ({ x0, x1, y, amp, step, col, seed = 1 }) => {
  const r = rnd(seed);
  let d = `M ${x0} 1300 L ${x0} ${y}`;
  for (let x = x0; x < x1; x += step) {
    const h = amp * (0.55 + r() * 0.45);
    d += ` Q ${x + step / 2} ${y - h * 2} ${x + step} ${y}`;
  }
  d += ` L ${x1} 1300 Z`;
  return <path d={d} fill={col} {...olB(col, 3)} />;
};

/** The dirt path: a band whose centre follows pathY. */
const Path: React.FC<{ x0: number; x1: number }> = ({ x0, x1 }) => {
  const pts: [number, number][] = [];
  for (let x = x0; x <= x1; x += 40) pts.push([x, pathY(x)]);
  const top = pts.map(([x, y]) => `${x} ${y - 62}`).join(" L ");
  const bot = pts
    .slice()
    .reverse()
    .map(([x, y]) => `${x} ${y + 64}`)
    .join(" L ");
  const r = rnd(x0 + 3);
  return (
    <g>
      <path d={`M ${top} L ${bot} Z`} fill={C.path} {...olB(C.path, 4)} />
      {Array.from({ length: Math.floor((x1 - x0) / 140) }, (_, i) => {
        const x = x0 + 60 + i * 140 + r() * 60;
        const y = pathY(x) - 30 + r() * 70;
        return <path key={i} d={`M ${x} ${y} q 14 -5 28 0`} fill="none" stroke={C.pathEdge} strokeWidth={4} strokeLinecap="round" opacity={0.7} />;
      })}
    </g>
  );
};

/** Grass from the hills down: the field behind the path and the strip in front of it. */
const Field: React.FC<{ x0: number; x1: number; back: string; front: string }> = ({ x0, x1, back, front }) => {
  const pts: [number, number][] = [];
  for (let x = x0; x <= x1; x += 40) pts.push([x, pathY(x)]);
  const backD = `M ${x0} 1300 L ${x0} ${pathY(x0) - 330} ` + pts.map(([x, y]) => `L ${x} ${y - 330}`).join(" ") + ` L ${x1} 1300 Z`;
  const frontD = `M ${x0} 1300 ` + pts.map(([x, y]) => `L ${x} ${y + 60}`).join(" ") + ` L ${x1} 1300 Z`;
  return (
    <>
      <path d={backD} fill={back} />
      <path d={frontD} fill={front} />
    </>
  );
};

const Tufts: React.FC<{ x0: number; x1: number; dy: number; n: number; seed: number; col?: string }> = ({ x0, x1, dy, n, seed, col = "#4fa83a" }) => {
  const r = rnd(seed);
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x = x0 + r() * (x1 - x0);
        const y = pathY(x) + dy + r() * 80;
        return <path key={i} d={`M ${x - 12} ${y} q 2 -22 -6 -34 M ${x} ${y} q 0 -28 4 -40 M ${x + 12} ${y} q -2 -22 8 -32`} fill="none" stroke={col} strokeWidth={5} strokeLinecap="round" />;
      })}
    </g>
  );
};

export const Bush: React.FC<{ x: number; y: number; s?: number; col?: string; berries?: string[] }> = ({ x, y, s = 1, col = C.bush, berries }) => {
  const r = rnd(Math.round(x));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -150 0 C -190 -40 -170 -110 -110 -110 C -100 -170 -20 -190 20 -140 C 60 -190 150 -170 150 -100 C 200 -90 200 -10 160 0 Z" fill={col} {...olB(col, 5 / s)} />
      <path d="M -90 -80 q 20 -20 40 0 M 30 -110 q 20 -20 40 0 M 80 -50 q 18 -18 36 0" fill="none" stroke={ink(col, 0.55)} strokeWidth={5 / s} strokeLinecap="round" />
      {berries?.map((b, i) =>
        Array.from({ length: 6 }, (_, k) => (
          <circle key={`${i}-${k}`} cx={-120 + r() * 260} cy={-20 - r() * 120} r={13} fill={b} {...olB(b, 3 / s)} />
        )),
      )}
    </g>
  );
};

const LeafyTree: React.FC<{ x: number; y: number; s?: number; col?: string; dots?: boolean; shape?: "round" | "tall" }> = ({ x, y, s = 1, col = C.leaf, dots = true, shape = "round" }) => {
  const r = rnd(Math.round(x) + 7);
  const rx = shape === "tall" ? 95 : 150;
  const ry = shape === "tall" ? 190 : 150;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -18 0 L -14 -200 M 14 0 L 12 -200" fill="none" />
      <rect x={-20} y={-230} width={40} height={230} rx={10} fill={C.bark} {...olB(C.bark, 4 / s)} />
      <path d="M 0 -140 L 50 -200 M 0 -110 L -40 -170" stroke={C.bark} strokeWidth={14} strokeLinecap="round" />
      <ellipse cx={0} cy={-230 - ry * 0.8} rx={rx} ry={ry} fill={col} {...olB(col, 5 / s)} />
      {dots &&
        Array.from({ length: 10 }, (_, i) => (
          <ellipse key={i} cx={(r() - 0.5) * rx * 1.4} cy={-230 - ry * 0.8 + (r() - 0.5) * ry * 1.4} rx={6} ry={12} fill={ink(col, 0.7)} />
        ))}
    </g>
  );
};

/** The woods' tall trees: a straight brown trunk and a big cloud-shaped canopy. */
const WoodTree: React.FC<{ x: number; y: number; h?: number; branch?: -1 | 0 | 1 }> = ({ x, y, h = 900, branch = 0 }) => (
  <g>
    <path d={`M ${x - 60} ${y} Q ${x - 90} ${y + 10} ${x - 110} ${y + 20} L ${x + 110} ${y + 20} Q ${x + 90} ${y + 10} ${x + 60} ${y} L ${x + 50} ${y - h} L ${x - 50} ${y - h} Z`} fill={C.bark} {...olB(C.bark, 5)} />
    <path d={`M ${x - 20} ${y - 80} L ${x - 24} ${y - h * 0.7} M ${x + 22} ${y - 200} L ${x + 18} ${y - h * 0.8}`} stroke={ink(C.bark, 0.75)} strokeWidth={6} strokeLinecap="round" />
    {branch !== 0 && (
      <g>
        <path d={`M ${x} ${y - h * 0.55} q ${branch * 120} -10 ${branch * 160} -120`} fill="none" stroke={C.bark} strokeWidth={34} strokeLinecap="round" />
        <path d={`M ${x + branch * 70} ${y - h * 0.62 - 100} c ${branch * -40} -70 ${branch * 60} -130 ${branch * 130} -90 c ${branch * 50} -60 ${branch * 170} -30 ${branch * 160} 40 c ${branch * 60} 20 ${branch * 30} 90 ${branch * -30} 80 z`} fill={C.leaf} {...olB(C.leaf, 5)} />
      </g>
    )}
    <path
      d={`M ${x - 330} ${y - h + 40} C ${x - 420} ${y - h - 20} ${x - 380} ${y - h - 170} ${x - 250} ${y - h - 160} C ${x - 220} ${y - h - 300} ${x - 40} ${y - h - 320} ${x} ${y - h - 230} C ${x + 80} ${y - h - 330} ${x + 280} ${y - h - 290} ${x + 270} ${y - h - 160} C ${x + 400} ${y - h - 170} ${x + 430} ${y - h - 10} ${x + 330} ${y - h + 40} Z`}
      fill={C.leafDark}
      {...olB(C.leafDark, 6)}
    />
    <path d={`M ${x - 250} ${y - h - 60} q 40 -40 80 0 M ${x + 60} ${y - h - 120} q 40 -40 80 0 M ${x + 180} ${y - h - 20} q 30 -30 60 0`} fill="none" stroke={ink(C.leafDark, 0.6)} strokeWidth={6} strokeLinecap="round" />
  </g>
);

const Daisy: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 Q -4 -40 0 -80" fill="none" stroke="#3f9a3a" strokeWidth={6} strokeLinecap="round" />
    <path d="M 0 -30 q -26 -6 -34 -24 q 22 -2 34 24" fill="#5cba4a" />
    {Array.from({ length: 10 }, (_, i) => (
      <ellipse key={i} cx={0} cy={-80 - 18} rx={8} ry={18} transform={`rotate(${i * 36} 0 -80)`} fill="#ffffff" stroke="#c8c0b0" strokeWidth={2} />
    ))}
    <circle cx={0} cy={-80} r={11} fill="#ffc21f" stroke="#d9971a" strokeWidth={3} />
  </g>
);

const Post: React.FC<{ x: number; y: number; h: number; col?: string }> = ({ x, y, h, col = C.wood }) => (
  <g>
    <rect x={x - 14} y={y - h} width={28} height={h} rx={10} fill={col} {...olB(col, 4)} />
    <ellipse cx={x} cy={y - h} rx={14} ry={6} fill={blend(col, "#ffffff", 0.25)} {...olB(col, 3)} />
  </g>
);

/** A ribbon between two post tops, sagging a little (checkered or plain). */
const Ribbon: React.FC<{ a: [number, number]; b: [number, number]; checker?: boolean; col?: string; broken?: number }> = ({ a, b, checker = false, col = "#f2443e", broken = 0 }) => {
  const sag = 40;
  if (broken > 0) {
    const m = 0.5;
    const mx = a[0] + (b[0] - a[0]) * m;
    return (
      <g>
        <path d={`M ${a[0]} ${a[1]} Q ${a[0] + 40} ${a[1] + 60 + broken * 90} ${mx - 60 * broken} ${a[1] + 120 * broken + 30}`} fill="none" stroke={col} strokeWidth={30} strokeLinecap="round" />
        <path d={`M ${b[0]} ${b[1]} Q ${b[0] - 40} ${b[1] + 60 + broken * 90} ${mx + 60 * broken} ${b[1] + 120 * broken + 30}`} fill="none" stroke={col} strokeWidth={30} strokeLinecap="round" />
      </g>
    );
  }
  const mid: [number, number] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag];
  const d = `M ${a[0]} ${a[1]} Q ${mid[0]} ${mid[1] + sag} ${b[0]} ${b[1]}`;
  if (!checker) return <path d={d} fill="none" stroke={col} strokeWidth={30} strokeLinecap="butt" {...{ strokeLinejoin: "round" }} />;
  return (
    <g>
      <path d={d} fill="none" stroke="#222222" strokeWidth={60} />
      <path d={d} fill="none" stroke="#ffffff" strokeWidth={60} strokeDasharray="30 30" />
      <path d={d} fill="none" stroke="#222222" strokeWidth={30} strokeDasharray="30 30" strokeDashoffset={30} transform="translate(0 -15)" />
      <path d={d} fill="none" stroke="#ffffff" strokeWidth={30} strokeDasharray="30 30" transform="translate(0 15)" />
    </g>
  );
};

const Bunting: React.FC<{ a: [number, number]; b: [number, number]; n: number; t?: number }> = ({ a, b, n, t = 0 }) => {
  const cols = ["#f2443e", "#ffc21f", "#38a8ff", "#4fcf5a", "#ff8a1f", "#b06cf0"];
  const sag = 70;
  const pt = (u: number): [number, number] => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + sag * 4 * u * (1 - u)];
  return (
    <g>
      <path d={`M ${a[0]} ${a[1]} Q ${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag * 2} ${b[0]} ${b[1]}`} fill="none" stroke="#7a5a3a" strokeWidth={4} />
      {Array.from({ length: n }, (_, i) => {
        const u = (i + 0.5) / n;
        const [x, y] = pt(u);
        const sw = Math.sin(t * 3 + i) * 6;
        const col = cols[i % cols.length];
        return <path key={i} d={`M ${x - 22} ${y} L ${x + 22} ${y} L ${x + sw} ${y + 50} Z`} fill={col} {...olB(col, 3)} />;
      })}
    </g>
  );
};

export const Cup: React.FC<{ x: number; y: number; s?: number; berries?: boolean }> = ({ x, y, s = 1, berries = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -50 -150 Q -100 -150 -96 -110 Q -90 -80 -44 -80 M 50 -150 Q 100 -150 96 -110 Q 90 -80 44 -80" fill="none" stroke="#e8a21a" strokeWidth={14} strokeLinecap="round" />
    {berries &&
      [[-30, -152, "#d8344a"], [0, -162, "#7a3ab0"], [28, -150, "#d8344a"], [-12, -170, "#e8344a"], [16, -172, "#5a2a9a"]].map(([bx, by, c], i) => (
        <circle key={i} cx={bx as number} cy={by as number} r={16} fill={c as string} {...olB(c as string, 3)} />
      ))}
    <path d="M -62 -160 L 62 -160 Q 60 -60 0 -50 Q -60 -60 -62 -160 Z" fill="#ffc72a" {...olB("#ffc72a", 4)} />
    <path d="M -36 -140 Q -34 -90 -10 -70" fill="none" stroke="#fff3b0" strokeWidth={10} strokeLinecap="round" />
    <rect x={-12} y={-52} width={24} height={30} fill="#ffb81a" {...olB("#ffb81a", 3)} />
    <path d="M -44 0 L 44 0 L 34 -24 L -34 -24 Z" fill="#e8a21a" {...olB("#e8a21a", 4)} />
  </g>
);

const Podium: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <path d={`M ${x - 200} ${y} L ${x - 200} ${y - 90} L ${x - 70} ${y - 90} L ${x - 70} ${y - 170} L ${x + 70} ${y - 170} L ${x + 70} ${y - 110} L ${x + 200} ${y - 110} L ${x + 200} ${y} Z`} fill="#c98a4e" {...olB("#c98a4e", 5)} />
    <path d={`M ${x - 70} ${y - 170} L ${x - 50} ${y - 190} L ${x + 90} ${y - 190} L ${x + 70} ${y - 170} M ${x + 200} ${y - 110} L ${x + 220} ${y - 125} L ${x + 220} ${y - 15} L ${x + 200} ${y}`} fill="#a86c38" {...olB("#a86c38", 4)} />
    <text x={x} y={y - 115} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={48} fill="#ffe08a">
      1
    </text>
  </g>
);

const Beehive: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -40 L 0 0" stroke="#7a4a1e" strokeWidth={8} />
    {[0, 1, 2, 3].map((i) => (
      <ellipse key={i} cx={0} cy={20 + i * 30} rx={[46, 62, 60, 40][i]} ry={22} fill="#ffbe2e" {...olB("#ffbe2e", 4)} />
    ))}
    <ellipse cx={0} cy={70} rx={16} ry={18} fill="#6a3a12" />
  </g>
);

const HollowLog: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -220 -150 L 200 -150 Q 250 -75 200 0 L -220 0 Z" fill={C.wood} {...olB(C.wood, 5)} />
    <path d="M -120 -100 L 120 -100 M -80 -50 L 160 -50" stroke={ink(C.wood, 0.7)} strokeWidth={6} strokeLinecap="round" />
    <path d="M 60 -150 L 80 -200 L 110 -195 L 100 -150" fill={C.wood} {...olB(C.wood, 4)} />
    <ellipse cx={-220} cy={-75} rx={60} ry={78} fill="#d9a066" {...olB("#d9a066", 5)} />
    <ellipse cx={-220} cy={-75} rx={42} ry={58} fill="#5a3418" />
    {[[-236, -40, "#ff8a1f"], [-208, -50, "#ffc21f"], [-226, -100, "#e8603a"]].map(([lx, ly, c], i) => (
      <ellipse key={i} cx={lx as number} cy={ly as number} rx={14} ry={8} fill={c as string} transform={`rotate(${i * 40 - 30} ${lx} ${ly})`} />
    ))}
  </g>
);

/** The front of the hollow log, drawn OVER a character lying inside it: the log's body and the rim of its opening, with
 * the dark hole left see-through so the sleeper's head shows in the opening. Same x / y / s as the HollowLog in the set. */
export const HollowLogFront: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <mask id="log-hole" maskUnits="userSpaceOnUse" x={-400} y={-300} width={800} height={400}>
        <rect x={-400} y={-300} width={800} height={400} fill="#ffffff" />
        <ellipse cx={-220} cy={-75} rx={42} ry={58} fill="#000000" />
      </mask>
    </defs>
    <g mask="url(#log-hole)">
      <path d="M -220 -150 L 200 -150 Q 250 -75 200 0 L -220 0 Z" fill={C.wood} {...olB(C.wood, 5)} />
      <path d="M -120 -100 L 120 -100 M -80 -50 L 160 -50" stroke={ink(C.wood, 0.7)} strokeWidth={6} strokeLinecap="round" />
      <path d="M 60 -150 L 80 -200 L 110 -195 L 100 -150" fill={C.wood} {...olB(C.wood, 4)} />
      <ellipse cx={-220} cy={-75} rx={60} ry={78} fill="#d9a066" {...olB("#d9a066", 5)} />
    </g>
    <ellipse cx={-220} cy={-75} rx={42} ry={58} fill="none" stroke="#7a4a20" strokeWidth={4} />
  </g>
);

const Twig: React.FC<{ x: number; y: number }> = ({ x, y }) => <path d={`M ${x} ${y} l 70 -14 m -30 6 l 18 -22`} stroke="#9a5a2e" strokeWidth={8} strokeLinecap="round" fill="none" />;

const Cattail: React.FC<{ x: number; y: number; h?: number }> = ({ x, y, h = 160 }) => (
  <g>
    <path d={`M ${x} ${y} Q ${x + 6} ${y - h / 2} ${x} ${y - h}`} fill="none" stroke="#3f9a3a" strokeWidth={6} />
    <rect x={x - 11} y={y - h - 10} width={22} height={60} rx={11} fill="#8a5428" {...olB("#8a5428", 3)} />
    <path d={`M ${x - 30} ${y} q 10 -60 -10 -110 M ${x + 26} ${y} q -4 -70 20 -120`} fill="none" stroke="#4fae3a" strokeWidth={7} strokeLinecap="round" />
  </g>
);

const Fence: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
  <g>
    {Array.from({ length: Math.floor((x1 - x0) / 80) + 1 }, (_, i) => (
      <rect key={i} x={x0 + i * 80 - 9} y={y - 90} width={18} height={95} rx={5} fill={C.wood} {...olB(C.wood, 3)} />
    ))}
    <rect x={x0} y={y - 72} width={x1 - x0} height={14} fill={C.wood} {...olB(C.wood, 3)} />
    <rect x={x0} y={y - 38} width={x1 - x0} height={14} fill={C.wood} {...olB(C.wood, 3)} />
  </g>
);

export const HayBale: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1.5 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}>
    <rect x={x - 130} y={y - 120} width={260} height={120} rx={26} fill="#ffcf4a" {...olB("#ffcf4a", 5)} />
    {[-80, -30, 20, 70].map((d) => (
      <path key={d} d={`M ${x + d} ${y - 105} q 8 50 -4 95`} fill="none" stroke="#d9a21f" strokeWidth={5} strokeLinecap="round" />
    ))}
    <path d={`M ${x - 130} ${y - 60} L ${x + 130} ${y - 60}`} stroke="#c9802a" strokeWidth={8} />
  </g>
);

export const MossyRock: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <path d={`M ${x - 170} ${y} Q ${x - 180} ${y - 130} ${x - 40} ${y - 150} Q ${x + 120} ${y - 160} ${x + 170} ${y - 40} L ${x + 175} ${y} Z`} fill="#9aa8a0" {...olB("#9aa8a0", 5)} />
    <path d={`M ${x - 150} ${y - 90} Q ${x - 140} ${y - 150} ${x - 40} ${y - 152} Q ${x + 110} ${y - 160} ${x + 150} ${y - 80} Q ${x + 90} ${y - 110} ${x + 40} ${y - 90} Q ${x - 40} ${y - 120} ${x - 150} ${y - 90} Z`} fill="#7cc84a" {...olB("#7cc84a", 4)} />
  </g>
);

/** The arched plank bridge over the stream (side-on, the path runs over it). */
const Bridge: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => {
  const mid = (x0 + x1) / 2;
  const rise = 90;
  const deck = `M ${x0} ${y} Q ${mid} ${y - rise * 2} ${x1} ${y}`;
  return (
    <g>
      <path d={`${deck} L ${x1} ${y + 40} Q ${mid} ${y - rise * 2 + 40} ${x0} ${y + 40} Z`} fill="#c98a4e" {...olB("#c98a4e", 5)} />
      {Array.from({ length: 11 }, (_, i) => {
        const u = (i + 0.5) / 11;
        const x = x0 + (x1 - x0) * u;
        const yy = y - rise * 4 * u * (1 - u);
        return <line key={i} x1={x} y1={yy + 4} x2={x} y2={yy + 36} stroke="#9a5a2e" strokeWidth={4} />;
      })}
      {[0.08, 0.3, 0.5, 0.7, 0.92].map((u) => {
        const x = x0 + (x1 - x0) * u;
        const yy = y - rise * 4 * u * (1 - u);
        return <rect key={u} x={x - 12} y={yy - 110} width={24} height={115} rx={6} fill={C.wood} {...olB(C.wood, 4)} />;
      })}
      <path d={`M ${x0 - 20} ${y - 110} Q ${mid} ${y - rise * 2 - 110} ${x1 + 20} ${y - 110}`} fill="none" stroke={C.wood} strokeWidth={26} strokeLinecap="round" />
      <path d={`M ${x0 - 20} ${y - 110} Q ${mid} ${y - rise * 2 - 110} ${x1 + 20} ${y - 110}`} fill="none" stroke={blend(C.wood, "#ffffff", 0.25)} strokeWidth={8} strokeLinecap="round" />
      <path d={`M ${x0 + 20} ${y + 40} L ${x0 + 40} ${y + 150} M ${x1 - 20} ${y + 40} L ${x1 - 40} ${y + 150}`} stroke="#9a5a2e" strokeWidth={26} strokeLinecap="round" />
    </g>
  );
};

const STONE_COLS = ["#ff4a4a", "#ffd21f", "#3a8cff", "#3fcf5a", "#a85cf0"];
/** The five painted stepping stones (red, yellow, blue, green, purple — the order of the colour game). `glow` lights one. */
export const Stones: React.FC<{ glow?: number }> = ({ glow = -1 }) => (
  <g>
    {SPOT.stones.map(([x, y], i) => (
      <g key={i}>
        {glow === i && <ellipse cx={x} cy={y - 10} rx={110} ry={52} fill="#fff6b0" opacity={0.8} />}
        <ellipse cx={x} cy={y} rx={70} ry={30} fill={ink(STONE_COLS[i], 0.6)} />
        <ellipse cx={x} cy={y - 10} rx={70} ry={28} fill={STONE_COLS[i]} {...olB(STONE_COLS[i], 4)} />
        <ellipse cx={x - 24} cy={y - 18} rx={18} ry={7} fill="#ffffff" opacity={0.6} />
      </g>
    ))}
  </g>
);

const Leaf5: React.FC<{ taken?: number }> = ({ taken = 0 }) => (
  <g>
    {SPOT.leaves.map((x, i) => (
      <g key={i} transform={`translate(${x} ${PATH_Y + 112})`}>
        {[0, 120, 240].map((a) => (
          <ellipse key={a} cx={0} cy={-22} rx={20} ry={26} transform={`rotate(${a})`} fill="#5ccf4a" {...olB("#5ccf4a", 3)} />
        ))}
        {i >= taken && <ellipse cx={0} cy={-8} rx={15} ry={12} fill="#ffc21f" stroke="#e8961a" strokeWidth={3} />}
      </g>
    ))}
  </g>
);

// ---------------------------------------------------------------- 1 · Sunny Meadow start line (ref set-1)
const Meadow: React.FC<{ t?: number; sky?: "day" | "twilight" }> = ({ t = 0, sky = "day" }) => {
  const x0 = PLACE.meadow;
  return (
    <g>
      <SkyBox x={x0} w={SET_W} cols={sky === "twilight" ? C.skyTwilight : C.sky} id={`meadow-${sky}`} />
      {sky === "day" ? <SmileSun x={x0 + 620} y={150} r={90} /> : <Moon x={x0 + 2300} y={170} r={70} />}
      {sky === "twilight" && <Stars n={24} seed={9} t={t} />}
      {[[300, 140, 1.1], [1200, 110, 1.3], [1900, 230, 0.9], [2700, 130, 1.2]].map(([cx, cy, cs]) => (
        <Cloud key={cx} x={x0 + cx} y={cy} s={cs} col={sky === "twilight" ? "#ffd8e8" : "#ffffff"} />
      ))}
      <Ridge x0={x0 - 50} x1={x0 + SET_W + 50} y={470} amp={90} step={700} col={C.hillFar} seed={2} />
      <Ridge x0={x0 - 50} x1={x0 + SET_W + 50} y={530} amp={80} step={900} col={C.hillMid} seed={5} />
      <LeafyTree x={x0 + 2500} y={520} s={0.9} />
      <LeafyTree x={x0 + 2720} y={500} s={0.7} shape="tall" />
      <Bush x={x0 + 120} y={560} s={0.9} />
      <Bush x={x0 + 2250} y={560} s={0.8} />
      <Field x0={x0} x1={x0 + SET_W} back={C.grass} front={C.grassNear} />
      <Path x0={x0} x1={x0 + SET_W} />
      <Tufts x0={x0} x1={x0 + SET_W} dy={-150} n={40} seed={4} />
      {/* start line: a checkered stripe across the path, a post on each edge, the checkered ribbon held high between them */}
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <rect x={x0 + SPOT.startLine - 20} y={PATH_Y - 62 + i * 15.75} width={20} height={15.75} fill={i % 2 ? "#ffffff" : "#2a2a2a"} />
          <rect x={x0 + SPOT.startLine} y={PATH_Y - 62 + i * 15.75} width={20} height={15.75} fill={i % 2 ? "#2a2a2a" : "#ffffff"} />
        </g>
      ))}
      <Post x={x0 + SPOT.startLine - 420} y={PATH_Y - 50} h={560} />
      <Post x={x0 + SPOT.startLine + 420} y={PATH_Y - 50} h={560} />
      <Ribbon checker a={[x0 + SPOT.startLine - 420, PATH_Y - 570]} b={[x0 + SPOT.startLine + 420, PATH_Y - 570]} />
      {[1500, 1560, 1620, 2980, 3040].map((x, i) => (
        <Daisy key={x} x={x0 + x} y={PATH_Y + 200 + (i % 2) * 20} s={0.9} />
      ))}
      <Bush x={x0 + 420} y={PATH_Y + 230} s={0.9} />
      <Bush x={x0 + 2300} y={PATH_Y + 220} s={1} col="#4aa246" />
      <Flower x={x0 + 1000} y={PATH_Y + 190} h={60} col="#ff6fa8" />
      <Flower x={x0 + 1900} y={PATH_Y + 180} h={60} col="#ffd21f" />
    </g>
  );
};

// ---------------------------------------------------------------- 2 · Whispering Twig Woods (ref set-2)
const Woods: React.FC<{ t?: number }> = () => {
  const x0 = PLACE.woods;
  return (
    <g>
      <SkyBox x={x0} w={SET_W} cols={C.sky} id="woods" />
      <Ridge x0={x0} x1={x0 + SET_W} y={560} amp={60} step={500} col="#5cb85a" seed={8} />
      <Field x0={x0} x1={x0 + SET_W} back={C.grass} front={C.grassNear} />
      <Bush x={x0 + 700} y={PATH_Y - 150} s={1.3} col="#4a9a46" />
      <Bush x={x0 + 1700} y={PATH_Y - 160} s={1.1} col="#55a84a" />
      <Bush x={x0 + 2600} y={PATH_Y - 150} s={1.3} col="#4a9a46" />
      <WoodTree x={x0 + 450} y={PATH_Y - 160} h={560} branch={1} />
      <WoodTree x={x0 + 1250} y={PATH_Y - 190} h={600} />
      <WoodTree x={x0 + 2150} y={PATH_Y - 170} h={580} branch={-1} />
      <WoodTree x={x0 + 2900} y={PATH_Y - 160} h={570} />
      {/* the golden hive hangs from a branch off the tree at 2150 */}
      <path d={`M ${x0 + 2150} ${PATH_Y - 520} q 250 -10 330 -90`} fill="none" stroke={C.bark} strokeWidth={30} strokeLinecap="round" />
      <Beehive x={SPOT.hive} y={PATH_Y - 580} s={1.2} />
      <HollowLog x={SPOT.log} y={PATH_Y - 70} s={1.35} />
      <Mushroom x={x0 + 380} y={PATH_Y - 110} s={0.9} cap="#c9783e" />
      <Mushroom x={x0 + 1420} y={PATH_Y - 150} s={0.7} cap="#c9783e" />
      <Twig x={x0 + 2500} y={PATH_Y - 100} />
      <Path x0={x0} x1={x0 + SET_W} />
      <Tufts x0={x0} x1={x0 + SET_W} dy={-140} n={36} seed={11} />
      <Leaf5 />
      <Twig x={x0 + 1900} y={PATH_Y + 200} />
      <Bush x={x0 + 300} y={PATH_Y + 260} s={1.1} col="#4a9a46" />
      <Bush x={x0 + 2700} y={PATH_Y + 250} s={1.2} col="#4a9a46" />
      <GrassFringe y={PATH_Y + 220} x0={x0 + 600} x1={x0 + 1300} seed={4} hMin={30} hMax={60} />
    </g>
  );
};

// ---------------------------------------------------------------- 3 · Muddy Puddle Bridge (ref set-3)
const BridgeSet: React.FC<{ t?: number; stoneGlow?: number }> = ({ t = 0, stoneGlow = -1 }) => {
  const x0 = PLACE.bridge;
  const [b0, b1] = SPOT.bridge;
  return (
    <g>
      <SkyBox x={x0} w={SET_W} cols={C.sky} id="bridge" />
      <Cloud x={x0 + 500} y={160} s={1.1} />
      <Cloud x={x0 + 1500} y={120} s={1.3} />
      <Cloud x={x0 + 2500} y={190} s={1} />
      <Ridge x0={x0} x1={x0 + SET_W} y={520} amp={70} step={600} col={C.hillFar} seed={12} />
      <LeafyTree x={x0 + 200} y={560} s={1.1} />
      <LeafyTree x={x0 + 420} y={560} s={1} col={C.leafTeal} shape="tall" />
      <LeafyTree x={x0 + 640} y={540} s={0.7} col="#7cd0a0" shape="tall" />
      <LeafyTree x={x0 + 2850} y={600} s={1.4} col="#3fae8a" dots={false} />
      <Field x0={x0} x1={x0 + SET_W} back={C.grass} front={C.grassNear} />
      <Fence x0={x0 + 1900} x1={x0 + 2500} y={640} />
      <Bush x={x0 + 300} y={680} s={0.9} col="#7cc04a" />
      <Path x0={x0} x1={b0 + 30} />
      <Path x0={b1 - 30} x1={x0 + SET_W} />
      {/* the stream runs under the bridge and down toward us, the mud puddle and stones beside it */}
      <path d={`M ${b0 + 200} ${PATH_Y - 40} C ${b0 + 300} ${PATH_Y + 60} ${b1 - 100} ${PATH_Y + 120} ${b1 + 250} ${PATH_Y + 260} L ${b1 + 600} 1300 L ${b1 + 160} 1300 C ${b1 - 120} ${PATH_Y + 200} ${b0 + 80} ${PATH_Y + 120} ${b0 + 40} ${PATH_Y - 40} Z`} fill={C.water} {...olB(C.water, 4)} />
      <path d={`M ${b0 + 300} ${PATH_Y + 40} q 40 10 80 0 M ${b1} ${PATH_Y + 170} q 40 10 80 0 M ${b1 + 200} ${PATH_Y + 300} q 40 10 80 0`} fill="none" stroke="#e8f8ff" strokeWidth={6} strokeLinecap="round" opacity={0.8 + 0.2 * Math.sin(t * 2)} />
      <path d={`M ${b0 - 260} ${PATH_Y + 70} C ${b0 - 200} ${PATH_Y + 20} ${b1 - 300} ${PATH_Y + 30} ${b1 - 120} ${PATH_Y + 90} C ${b1 - 60} ${PATH_Y + 170} ${b1 - 220} ${PATH_Y + 220} ${b0 + 200} ${PATH_Y + 210} C ${b0 - 200} ${PATH_Y + 205} ${b0 - 330} ${PATH_Y + 150} ${b0 - 260} ${PATH_Y + 70} Z`} fill={C.mud} {...olB(C.mud, 4)} />
      <ellipse cx={b0 + 60} cy={PATH_Y + 140} rx={90} ry={16} fill="#c99a6a" opacity={0.6} />
      <Bridge x0={b0} x1={b1} y={PATH_Y - 20} />
      <Stones glow={stoneGlow} />
      <Cattail x={b0 - 280} y={PATH_Y + 160} h={190} />
      <Cattail x={b1 + 80} y={PATH_Y + 220} h={170} />
      <Bush x={SPOT.hazel} y={PATH_Y - 70} s={1.5} col="#5cb04a" />
      <HayBale x={SPOT.hay} y={PATH_Y + 20} />
      <Tufts x0={x0} x1={x0 + SET_W} dy={-160} n={30} seed={13} />
      <Bush x={x0 + 150} y={PATH_Y + 260} s={1.2} col="#4a9a46" />
      <Bush x={x0 + 3050} y={PATH_Y + 270} s={1.3} col="#4a9a46" />
    </g>
  );
};

// ---------------------------------------------------------------- 4 · Big Berry Hill (ref set-4)
const Hill: React.FC<{ t?: number }> = () => {
  const x0 = PLACE.hill;
  const pts: [number, number][] = [];
  for (let x = x0; x <= x0 + SET_W; x += 40) pts.push([x, pathY(x)]);
  const hillD = `M ${x0} 1300 L ${x0} ${pathY(x0) - 200} ` + pts.map(([x, y]) => `L ${x} ${y - 200}`).join(" ") + ` L ${x0 + SET_W} 1300 Z`;
  return (
    <g>
      <SkyBox x={x0} w={SET_W} cols={C.skyHill} id="hill" />
      <Cloud x={x0 + 400} y={-120} s={1.2} />
      <Cloud x={x0 + 1300} y={60} s={1} />
      <Cloud x={x0 + 2400} y={-60} s={1.3} col="#fff4ea" />
      <Ridge x0={x0} x1={x0 + SET_W} y={560} amp={80} step={800} col="#b8dcc0" seed={21} />
      <Ridge x0={x0} x1={x0 + SET_W} y={640} amp={60} step={700} col="#a8d890" seed={22} />
      <path d={hillD} fill={C.grass} {...olB(C.grass, 4)} />
      {/* the shade tree, the berry bushes and the mossy rock on the top */}
      <LeafyTree x={x0 + 2150} y={HILL.topY - 150} s={1.5} col="#4fa846" dots={false} />
      <Bush x={HILL.bushes[0]} y={HILL.topY - 160} s={1.1} col="#4fa846" berries={["#e8344a", "#7a3ab0"]} />
      <Bush x={HILL.bushes[1]} y={HILL.topY - 150} s={0.95} col="#55b04a" berries={["#d8344a", "#5a2a9a"]} />
      <Bush x={HILL.bushes[2]} y={HILL.topY - 150} s={1.05} col="#4fa846" berries={["#e8344a", "#7a3ab0"]} />
      <MossyRock x={HILL.rock} y={HILL.topY - 60} />
      <Path x0={x0} x1={x0 + SET_W} />
      <Post x={HILL.post} y={pathY(HILL.post) - 70} h={170} />
      <Tufts x0={x0} x1={x0 + SET_W} dy={-150} n={34} seed={23} />
      <path d={`M ${x0} 1300 ` + pts.map(([x, y]) => `L ${x} ${y + 60}`).join(" ") + ` L ${x0 + SET_W} 1300 Z`} fill={C.grassNear} />
      <Tufts x0={x0} x1={x0 + SET_W} dy={110} n={24} seed={24} />
    </g>
  );
};

// ---------------------------------------------------------------- 5 · The Finish Line (ref set-5)
const Finish: React.FC<{ t?: number; broken?: number; cup?: boolean; sky?: "day" | "twilight" }> = ({ t = 0, broken = 0, cup = true, sky = "day" }) => {
  const x0 = PLACE.finish;
  const r0 = SPOT.ribbon;
  return (
    <g>
      <SkyBox x={x0} w={SET_W} cols={sky === "twilight" ? C.skyTwilight : C.sky} id={`finish-${sky}`} />
      {sky === "day" ? <SmileSun x={x0 + 1400} y={110} r={80} /> : <Moon x={x0 + 1900} y={150} r={70} />}
      <Cloud x={x0 + 400} y={150} s={1.1} />
      <Cloud x={x0 + 900} y={260} s={0.8} />
      <Cloud x={x0 + 2100} y={140} s={1.2} />
      <Ridge x0={x0} x1={x0 + SET_W} y={540} amp={70} step={650} col={C.hillFar} seed={31} />
      <LeafyTree x={x0 + 300} y={560} s={1.1} />
      <LeafyTree x={x0 + 560} y={570} s={0.9} />
      <LeafyTree x={x0 + 2900} y={560} s={1} />
      <Ridge x0={x0} x1={x0 + SET_W} y={610} amp={40} step={900} col={C.hillMid} seed={32} />
      <Field x0={x0} x1={x0 + SET_W} back={C.grass} front={C.grassNear} />
      <Path x0={x0} x1={x0 + SET_W} />
      <Tufts x0={x0} x1={x0 + SET_W} dy={-150} n={30} seed={33} />
      {/* bunting from the ribbon posts down to little pegs, and across the top */}
      <Post x={r0 - 160} y={PATH_Y - 60} h={330} />
      <Bunting a={[r0 - 160, PATH_Y - 385]} b={[r0 + 160, PATH_Y - 345]} n={8} t={t} />
      <Bunting a={[r0 - 160, PATH_Y - 385]} b={[r0 - 520, PATH_Y - 90]} n={7} t={t + 1} />
      <Post x={r0 - 520} y={PATH_Y - 60} h={50} />
      <Ribbon a={[r0 - 160, PATH_Y - 170]} b={[r0 + 160, PATH_Y - 130]} broken={broken} />
      <Post x={r0 + 160} y={PATH_Y + 90} h={440} />
      <Bunting a={[r0 + 160, PATH_Y - 345]} b={[r0 + 560, PATH_Y + 40]} n={7} t={t + 2} />
      <Post x={r0 + 560} y={PATH_Y + 90} h={60} />
      <Podium x={SPOT.podium} y={PATH_Y + 200} />
      {cup && <Cup x={SPOT.podium} y={PATH_Y + 30} s={0.9} />}
      {[300, 380, 450, 1500, 1580, 2400, 2470].map((x, i) => (
        <Daisy key={x} x={x0 + x} y={PATH_Y + 200 + (i % 3) * 18} s={0.8} />
      ))}
      <Flower x={x0 + 900} y={PATH_Y - 140} h={50} col="#ff6fa8" />
      <Flower x={x0 + 1000} y={PATH_Y - 150} h={50} col="#ff4a4a" />
      <Bush x={x0 + 120} y={PATH_Y + 270} s={1.1} col="#4a9a46" />
      <Bush x={x0 + 3080} y={PATH_Y + 260} s={1.2} col="#4a9a46" />
    </g>
  );
};

/** The whole world, left to right. `only` draws one place (cheaper for stills). Seam bushes hide the sky joins. */
export const World: React.FC<{ t?: number; stoneGlow?: number; ribbonBroken?: number; cup?: boolean; twilight?: boolean; only?: keyof typeof PLACE | (keyof typeof PLACE)[] }> = ({ t = 0, stoneGlow, ribbonBroken = 0, cup = true, twilight = false, only }) => {
  const show = (k: keyof typeof PLACE) => !only || (Array.isArray(only) ? only.includes(k) : only === k);
  return (
    <g>
      {show("meadow") && <Meadow t={t} sky={twilight ? "twilight" : "day"} />}
      {show("woods") && <Woods t={t} />}
      {show("bridge") && <BridgeSet t={t} stoneGlow={stoneGlow} />}
      {show("hill") && <Hill t={t} />}
      {show("finish") && <Finish t={t} broken={ribbonBroken} cup={cup} sky={twilight ? "twilight" : "day"} />}
      {[PLACE.woods, PLACE.bridge, PLACE.hill, PLACE.finish].map((x) => (
        <g key={x}>
          <rect x={x - 120} y={-1200} width={240} height={1200 + PATH_Y - 600} fill="none" />
          <LeafyTree x={x} y={pathY(x) - 90} s={2.4} col="#4aa246" dots={false} />
          <Bush x={x} y={pathY(x) + 300} s={1.6} col="#3f9a40" />
        </g>
      ))}
    </g>
  );
};
