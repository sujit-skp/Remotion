// 002 Canada — flags (one component for the whole film), the letter, the envelope, the red mailbox, the stamp, ships, the pig …
import React from "react";
import { NUM, TITLE } from "../../kit/ui";

export const INK = "#1d1712";
export const S = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const PAPER = "#fdf6e2";
export const star = (cx: number, cy: number, r: number, rot = 0) =>
  Array.from({ length: 10 }, (_, i) => { const a = ((-90 + rot + i * 36) * Math.PI) / 180, q = i % 2 ? r * 0.382 : r; return `${i ? "L" : "M"} ${(cx + q * Math.cos(a)).toFixed(2)} ${(cy + q * Math.sin(a)).toFixed(2)}`; }).join(" ") + " Z";

/** the eleven-point leaf of the flag of 1965, centred, 2030 units to a side of its box */
const LEAF = "M 90 2030 l -45 -863 a 95 95 0 0 1 111 -98 l 859 151 l -116 -320 a 65 65 0 0 1 20 -73 l 941 -762 l -212 -99 a 65 65 0 0 1 -34 -79 l 186 -572 l -542 115 a 65 65 0 0 1 -73 -38 l -105 -247 l -423 454 a 65 65 0 0 1 -111 -57 l 204 -1052 l -327 189 a 65 65 0 0 1 -91 -27 l -332 -652 l -332 652 a 65 65 0 0 1 -91 27 l -327 -189 l 204 1052 a 65 65 0 0 1 -111 57 l -423 -454 l -105 247 a 65 65 0 0 1 -73 38 l -542 -115 l 186 572 a 65 65 0 0 1 -34 79 l -212 99 l 941 762 a 65 65 0 0 1 20 73 l -116 320 l 859 -151 a 95 95 0 0 1 111 98 l -45 863 Z";
export const Leaf: React.FC<{ x: number; y: number; h: number; c?: string; o?: number }> = ({ x, y, h, c = "#d52b1e", o = 1 }) => <path d={LEAF} transform={`translate(${x} ${y}) scale(${h / 4030})`} fill={c} opacity={o} />;

/** us13 (1777) · us15 (1795–1818) · us26 (1837–45) · us33 (1859–61) · us36 (1865–67) · us46 (1908–12) · us48 (1912–59) · us (50 stars) · gb (since 1801) · gb1774 · ensign (Canada's Red Ensign, 1922–57 shield) · ca (since 1965) · fenian */
export type FlagKey = "us" | "us13" | "us15" | "us26" | "us33" | "us36" | "us46" | "us48" | "gb" | "gb1774" | "ensign" | "ca" | "fenian";
const RATIO: Record<FlagKey, number> = { us: 1.9, us13: 1.7, us15: 1.6, us26: 1.9, us33: 1.9, us36: 1.9, us46: 1.9, us48: 1.9, gb: 2, gb1774: 2, ensign: 2, ca: 2, fenian: 1.6 };
const ROWS: Partial<Record<FlagKey, number[]>> = { us: [6, 5, 6, 5, 6, 5, 6, 5, 6], us48: [8, 8, 8, 8, 8, 8], us46: [8, 7, 8, 8, 7, 8], us36: [8, 6, 8, 6, 8], us33: [7, 7, 5, 7, 7], us26: [7, 6, 6, 7], us15: [3, 3, 3, 3, 3] };
const usStars = (k: FlagKey, w: number, h: number) => {
  if (k === "us13") return Array.from({ length: 13 }, (_, i) => { const a = (i / 13) * 2 * Math.PI - Math.PI / 2; return { x: w / 2 + h * 0.36 * Math.cos(a), y: h / 2 + h * 0.36 * Math.sin(a) }; });
  const rows = ROWS[k]!, cols = Math.max(...rows);
  return rows.flatMap((n, r) => Array.from({ length: n }, (_, i) => ({ x: ((i + 0.5 + (cols - n) / 2) * w) / cols, y: ((r + 0.65) * h) / (rows.length + 0.3) })));
};
let uid = 0;
const Jack: React.FC<{ w: number; h: number; old?: boolean }> = ({ w, h, old }) => {
  const id = React.useMemo(() => `jack${uid++}`, []);
  const d = `M 0 0 L ${w} ${h} M ${w} 0 L 0 ${h}`;
  return (
    <g>
      <clipPath id={id}><rect width={w} height={h} /></clipPath>
      {/* the red diagonals are pinwheeled: each one fills only the clockwise half of its arm */}
      <clipPath id={`${id}t`}><path d={`M ${w / 2} ${h / 2} H ${w} V ${h} Z M ${w / 2} ${h / 2} V ${h} H 0 Z M ${w / 2} ${h / 2} H 0 V 0 Z M ${w / 2} ${h / 2} V 0 H ${w} Z`} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect width={w} height={h} fill={old ? "#1f3f8f" : "#012169"} />
        <path d={d} stroke="#fff" strokeWidth={h * 0.2} />
        {!old && <path d={d} stroke="#C8102E" strokeWidth={h * 0.134} clipPath={`url(#${id}t)`} />}
        <path d={`M ${w / 2} 0 V ${h} M 0 ${h / 2} H ${w}`} stroke="#fff" strokeWidth={h * 0.333} />
        <path d={`M ${w / 2} 0 V ${h} M 0 ${h / 2} H ${w}`} stroke="#C8102E" strokeWidth={h * 0.2} />
      </g>
    </g>
  );
};
const Harp: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => (
  <g transform={`translate(${x} ${y}) scale(${h / 100})`} fill="none" stroke="#e8b83a" strokeWidth={7} strokeLinecap="round"><path d="M -30 44 L -24 -44 Q 4 -54 14 -34 Q 22 -20 40 -30 Q 38 14 -30 44 Z" strokeLinejoin="round" />{[-14, -3, 8, 19].map((q, i) => <path key={q} d={`M ${q} ${-42 + i * 6} L ${q} ${34 - i * 10}`} strokeWidth={2.6} />)}</g>
);
/** the cloth only: top-left at (0,0), height h */
export const Cloth: React.FC<{ k: FlagKey; h: number }> = ({ k, h }) => {
  const w = h * RATIO[k];
  let art: React.ReactNode;
  if (k.startsWith("us")) {
    const n = k === "us15" ? 15 : 13, u = k === "us15" ? 8 : 7, cw = h * (k === "us13" ? 0.68 : k === "us15" ? 0.62 : 0.76), ch = (h * u) / n;
    art = <g>{Array.from({ length: n }, (_, i) => <rect key={i} y={(i * h) / n} width={w} height={h / n + 0.4} fill={i % 2 ? "#ffffff" : "#b22234"} />)}<rect width={cw} height={ch} fill="#3c3b6e" />{usStars(k, cw, ch).map((p, i) => <path key={i} d={star(p.x, p.y, h * (k === "us15" ? 0.042 : 0.03))} fill="#fff" />)}</g>;
  } else if (k === "gb" || k === "gb1774") art = <Jack w={w} h={h} old={k === "gb1774"} />;
  else if (k === "ca") art = <g><rect width={w} height={h} fill="#fff" /><rect width={w / 4} height={h} fill="#d52b1e" /><rect x={(w * 3) / 4} width={w / 4} height={h} fill="#d52b1e" /><Leaf x={w / 2} y={h * 0.502} h={h * 0.84} /></g>;
  else if (k === "ensign") art = (
    <g><rect width={w} height={h} fill="#c8102e" /><Jack w={w / 2} h={h / 2} />
      <g transform={`translate(${w * 0.75} ${h * 0.52}) scale(${h / 100})`} stroke={INK} strokeWidth={0.9}>
        <path d="M -15 -19 H 15 V 2 Q 15 17 0 21 Q -15 17 -15 2 Z" fill="#fff" />
        <path d="M -15 -19 H 0 V -7 H -15 Z" fill="#c8102e" /><path d="M 0 -19 H 15 V -7 H 0 Z" fill="#f6d24a" /><path d="M -15 -7 H 0 V 6 H -14.6 Q -15 4 -15 2 Z" fill="#1f4fa8" /><path d="M 0 -7 H 15 V 2 Q 15 4 14.6 6 H 0 Z" fill="#26508f" />
        <Leaf x={0} y={12.5} h={11} c="#2f8a42" />
      </g></g>
  );
  else art = <g><rect width={w} height={h} fill="#1f8a4a" /><Harp x={w / 2} y={h / 2} h={h * 0.66} /></g>;
  return <g><g stroke="none" strokeWidth={0}>{art}</g><rect width={w} height={h} fill="none" stroke={INK} strokeWidth={Math.max(2, h * 0.025)} strokeLinejoin="round" /></g>;
};
/** a flag on a pole; the foot of the pole is at (x, y) */
export const Flag: React.FC<{ x: number; y: number; k: FlagKey; h?: number; pole?: number; sec?: number; flip?: boolean }> = ({ x, y, k, h = 80, pole = 300, sec = 0, flip }) => (
  <g transform={`translate(${x} ${y})`}>
    <line y2={-pole} {...S} strokeWidth={11} /><line y2={-pole} stroke="#d8d4cc" strokeWidth={5} /><circle cy={-pole} r={8} fill="#e3b54a" {...S} strokeWidth={3} />
    <g transform={`translate(${flip ? -4 - h * RATIO[k] : 4} ${-pole + 10}) skewY(${(2.2 * Math.sin(sec * 2.4)).toFixed(2)})`}><Cloth k={k} h={h} /></g>
  </g>
);

// ---------------------------------------------------------------- letters
/** a sealed envelope addressed TO THE CANADIANS; centred, 620 × 380 */
export const Envelope: React.FC<{ x: number; y: number; s?: number; rot?: number; year: string; from?: string; seal?: string; to?: string }> = ({ x, y, s = 1, rot = 0, year, from = "AMERICA", seal = "#b8332a", to = "The Canadians" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-300} y={-178} width={620} height={380} rx={12} fill="#000" opacity={0.22} />
    <g {...S}><rect x={-310} y={-190} width={620} height={380} rx={12} fill={PAPER} /><path d="M -310 -178 L 0 40 L 310 -178" fill="none" stroke="#cbb88e" strokeWidth={6} /></g>
    <text x={-280} y={-140} fontFamily={TITLE} fontWeight={900} fontSize={24} fill="#6b5536">FROM: {from}</text>
    <circle cx={0} cy={34} r={42} fill={seal} {...S} /><path d="M -20 22 H 20 V 48 H -20 Z M -20 22 L 0 38 L 20 22" fill="none" stroke="#fff" strokeWidth={4} />
    <text y={140} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontWeight={700} fontSize={50} fill={INK}>{to}</text>
    <g transform="translate(236 -118) rotate(8)"><circle r={50} fill="none" stroke="#26508f" strokeWidth={5} /><circle r={38} fill="none" stroke="#26508f" strokeWidth={2.5} /><text y={13} textAnchor="middle" fontFamily={NUM} fontSize={38} fill="#26508f">{year}</text></g>
  </g>
);
/** the rubber stamp; `k` 0→1 slams it down */
export const Stamp: React.FC<{ x: number; y: number; s?: number; rot?: number; k?: number; lines?: string[]; c?: string }> = ({ x, y, s = 1, rot = -12, k = 1, lines = ["RETURN", "TO SENDER"], c = "#c8262c" }) => {
  if (k <= 0) return null;
  const w = Math.max(...lines.map((l) => l.length)) * 46 + 60, h = lines.length * 74 + 34;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * (2.2 - 1.2 * Math.min(1, k))})`} opacity={Math.min(1, k * 1.6)}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill="#fffdf6" fillOpacity={0.55} stroke={c} strokeWidth={10} />{lines.map((l, i) => <text key={l} y={-h / 2 + 76 + i * 74} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={62} fill={c}>{l}</text>)}</g>;
};
/** the red mailbox this film keeps coming back to; foot at (x, y), 470 high */
export const Mailbox: React.FC<{ x: number; y: number; s?: number; year?: string; open?: number; stuffed?: boolean }> = ({ x, y, s = 1, year, open = 0, stuffed }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <path d="M -96 0 L -96 -46 L -70 -46 L -70 0 Z M 96 0 L 96 -46 L 70 -46 L 70 0 Z" fill="#7a1c1c" />
    {stuffed && [-60, -10, 44].map((q, i) => <g key={q} transform={`translate(${q} -372) rotate(${[-16, 4, 18][i]})`}><rect x={-46} y={-66} width={92} height={76} fill={PAPER} strokeWidth={4} /><path d="M -46 -66 L 0 -30 L 46 -66" fill="none" strokeWidth={3} /></g>)}
    <path d="M -118 -40 L -118 -350 Q -118 -440 0 -440 Q 118 -440 118 -350 L 118 -40 Z" fill="#d32f2f" />
    <path d="M -100 -350 Q -98 -422 0 -422" fill="none" stroke="#ff8a80" strokeWidth={9} />
    <rect x={-82} y={-352} width={164} height={34} rx={8} fill="#2a1512" />
    {open > 0 && <g transform={`translate(0 -336) translate(0 ${-150 * (1 - open)})`}><rect x={-62} y={-60} width={124} height={62} fill={PAPER} strokeWidth={4} opacity={open < 1 ? 1 : 0} /></g>}
    <rect x={-84} y={-280} width={168} height={74} rx={8} fill={PAPER} strokeWidth={4} /><text y={-226} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={46} fill="#c8262c" stroke="none">MAIL</text>
    <g stroke="none"><Leaf x={0} y={-126} h={104} c="#fff" /></g>
    {year && <><rect x={-70} y={-66} width={140} height={8} fill="#a82222" stroke="none" /></>}
  </g>
);
/** a long-ago sheet of writing on a table; (x, y) = its middle */
export const Sheet: React.FC<{ x: number; y: number; s?: number; rot?: number; h?: string }> = ({ x, y, s = 1, rot = 0, h }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...S}><rect x={-90} y={-120} width={180} height={240} fill={PAPER} strokeWidth={4} />{h && <text y={-80} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={INK} stroke="none">{h}</text>}{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M -68 ${-52 + i * 22} H ${i === 6 ? 10 : 68}`} stroke="#6b5536" strokeWidth={4} />)}</g>
);

// ---------------------------------------------------------------- vehicles, ships, creatures
type Craft = { x: number; y: number; s?: number; rot?: number; flip?: boolean; sec?: number };
const Tr: React.FC<Craft & { children: React.ReactNode }> = ({ x, y, s = 1, rot = 0, flip, children }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${rot})`} {...S}>{children}</g>;
/** the pig: feet at (x, y), about 300 wide; `sec` makes it chew and flick its tail */
export const Pig: React.FC<Craft> = (p) => { const q = p.sec ?? 0; return (
  <Tr {...p}>
    {[-88, -52, 44, 80].map((x, i) => <path key={x} d={`M ${x - 14} -50 L ${x - 12} 0 L ${x + 14} 0 L ${x + 14} -50 Z`} fill={i % 2 ? "#f2a3a8" : "#e08c93"} />)}
    <path d={`M -126 -104 q -30 ${-8 + 8 * Math.sin(q * 6)} -24 -30 q 10 -18 22 -2 q 4 16 -14 16`} fill="none" strokeWidth={7} />
    <ellipse cx={-14} cy={-98} rx={124} ry={74} fill="#f7b5b9" />
    <g transform={`rotate(${8 + 5 * Math.sin(q * 5)} 90 -110)`}><path d="M 74 -176 L 62 -214 L 104 -186 Z" fill="#f08f98" /><ellipse cx={112} cy={-122} rx={64} ry={58} fill="#f7b5b9" /><path d="M 124 -170 L 134 -212 L 156 -166 Z" fill="#f08f98" /><ellipse cx={166} cy={-106} rx={24} ry={30} fill="#f08f98" /><circle cx={160} cy={-112} r={4.5} fill={INK} stroke="none" /><circle cx={172} cy={-110} r={4.5} fill={INK} stroke="none" /><circle cx={122} cy={-138} r={7.5} fill={INK} stroke="none" /><path d="M 128 -78 Q 146 -68 160 -76" fill="none" /></g>
  </Tr>
); };
/** a wooden warship, waterline at y, about 620 wide; k = its flag; steam = funnel too */
export const Warship: React.FC<Craft & { k?: FlagKey; steam?: boolean }> = ({ k, steam, ...p }) => (
  <Tr {...p}>
    {[-170, 0, 160].map((x, i) => <g key={x}><line x1={x} y1={-80} x2={x} y2={-430 + (i === 1 ? -40 : 0)} strokeWidth={11} stroke="#5a3a22" />{[0, 1, 2].map((j) => <path key={j} d={`M ${x - 78 + j * 12} ${-160 - j * 92 - (i === 1 ? 20 : 0)} H ${x + 78 - j * 12} L ${x + 66 - j * 12} ${-234 - j * 92 - (i === 1 ? 20 : 0)} H ${x - 66 + j * 12} Z`} fill="#fbf3df" strokeWidth={4} />)}</g>)}
    {steam && <><rect x={62} y={-176} width={40} height={100} fill="#2a2a30" /></>}
    <path d="M -310 -96 L 300 -96 L 372 -124 L 318 14 L -276 14 Z" fill="#3a2c22" /><path d="M -304 -70 H 330 L 324 -38 H -294 Z" fill="#f3ead2" strokeWidth={3} />{Array.from({ length: 10 }, (_, i) => <rect key={i} x={-262 + i * 56} y={-64} width={22} height={20} fill="#1f1d22" strokeWidth={2.5} />)}
    {k && <><g transform={`translate(-300 -190)${p.flip ? " scale(-1 1) translate(-116 0)" : ""}`}><Cloth k={k} h={58} /></g><line x1={-300} y1={-96} x2={-300} y2={-196} strokeWidth={6} /></>}
  </Tr>
);
/** the steamboat Caroline (side paddle, one tall funnel); fire 0→1 */
export const Steamboat: React.FC<Craft & { fire?: number; name?: string }> = ({ fire = 0, name = "CAROLINE", ...p }) => { const q = p.sec ?? 0; return (
  <Tr {...p}>
    <rect x={-20} y={-330} width={44} height={200} fill="#2a2a30" /><path d="M -34 -330 H 38 L 30 -350 H -26 Z" fill="#2a2a30" />
    <path d="M -300 -66 L 330 -66 L 296 14 L -272 14 Z" fill="#fbf3df" /><path d="M -290 -30 H 316" stroke="#b8332a" strokeWidth={9} />
    <rect x={-210} y={-142} width={400} height={76} fill="#e2c79a" />{[-180, -124, 100, 146].map((x) => <rect key={x} x={x} y={-124} width={34} height={36} fill="#9fd4ee" strokeWidth={4} />)}
    <circle cx={2} cy={-48} r={74} fill="#d8b27a" /><circle cx={2} cy={-48} r={50} fill="none" strokeWidth={4} />{[0, 45, 90, 135].map((a) => <path key={a} transform={`rotate(${a} 2 -48)`} d="M 2 -118 V 22" strokeWidth={4} />)}
    <text x={-150} y={0} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={25} fill={INK} stroke="none">{name}</text>
    {fire > 0 && <g stroke="none" opacity={fire}>{[-230, -150, -60, 40, 130, 220].map((x, i) => { const f = 1 + 0.18 * Math.sin(q * 9 + i * 2); return <g key={x} transform={`translate(${x} ${-70 - (i % 2) * 56}) scale(${fire} ${fire * f})`}><path d="M -58 20 Q -70 -70 -14 -150 Q -6 -96 22 -120 Q 70 -50 54 20 Z" fill="#ff8a2a" /><path d="M -30 20 Q -36 -34 -4 -84 Q 34 -30 28 20 Z" fill="#ffe07a" /></g>; })}</g>}
  </Tr>
); };
/** a gunboat of 1866: low black hull, one funnel, one gun */
export const Gunboat: React.FC<Craft & { k: FlagKey }> = ({ k, ...p }) => (
  <Tr {...p}><rect x={-30} y={-250} width={50} height={150} fill="#c98f52" /><rect x={-30} y={-250} width={50} height={26} fill="#2a2a30" /><rect x={-130} y={-140} width={210} height={64} fill="#fbf3df" />{[-100, -46, 8].map((x) => <rect key={x} x={x} y={-122} width={30} height={26} fill="#9fd4ee" strokeWidth={4} />)}<path d="M -290 -76 L 310 -76 L 270 14 L -262 14 Z" fill="#2f3440" /><path d="M -284 -52 H 300" stroke="#e8b84a" strokeWidth={6} />
    <g><rect x={146} y={-110} width={70} height={34} fill="#5a6470" /><path d="M 170 -112 L 296 -130 L 298 -112 L 186 -92 Z" fill="#3a424e" /></g><line x1={-250} y1={-76} x2={-250} y2={-230} strokeWidth={7} /><g transform={`translate(-246 -226)${p.flip ? " scale(-1 1) translate(-112 0)" : ""}`}><Cloth k={k} h={58} /></g></Tr>
);
/** a field cannon pointing right */
export const Cannon: React.FC<Craft> = (p) => <Tr {...p}><path d="M -150 -6 L 0 -70 L 20 -44 L -130 10 Z" fill="#7a5636" /><path d="M -60 -104 L 150 -92 L 150 -58 L -60 -50 Q -84 -76 -60 -104 Z" fill="#4a5058" /><circle cx={0} cy={-44} r={50} fill="#a87a48" /><circle cx={0} cy={-44} r={34} fill="none" strokeWidth={4} />{[0, 45, 90, 135].map((a) => <path key={a} transform={`rotate(${a} 0 -44)`} d="M 0 -92 V 4" strokeWidth={5} />)}<circle cx={0} cy={-44} r={10} fill={INK} /></Tr>;
/** a 1920s car, right-facing; wheels on y */
export const OldCar: React.FC<Craft & { c?: string }> = ({ c = "#3a6a5a", ...p }) => <Tr {...p}><path d="M -210 -44 L -210 -112 L 60 -112 L 74 -118 L 190 -108 L 206 -44 Z" fill={c} /><path d="M -190 -112 L -176 -206 L 44 -206 L 70 -112 Z" fill={c} /><path d="M -164 -122 L -154 -192 L -76 -192 L -76 -122 Z M -58 -122 L -58 -192 L 34 -192 L 52 -122 Z" fill="#cfeefa" strokeWidth={4} /><circle cx={204} cy={-86} r={16} fill="#ffe9a8" strokeWidth={4} />{[-134, 132].map((q) => <g key={q}><circle cx={q} cy={-42} r={44} fill="#2a2a30" /><circle cx={q} cy={-42} r={26} fill="#e9e4da" strokeWidth={4} />{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a + (p.sec ?? 0) * 260} ${q} -42)`} d={`M ${q} -66 V -18`} strokeWidth={4} />)}</g>)}</Tr>;
/** a steam locomotive with a coach, facing right; rails at y */
export const Train: React.FC<Craft> = (p) => <Tr {...p}><g transform="translate(-330 0)"><rect x={-190} y={-170} width={400} height={130} rx={10} fill="#8a2a2a" />{[-160, -90, -20, 50, 120].map((x) => <rect key={x} x={x} y={-146} width={48} height={50} fill="#ffe9a8" strokeWidth={4} />)}{[-120, 130].map((x) => <circle key={x} cx={x} cy={-28} r={27} fill="#3a3a40" />)}</g><path d="M -100 -44 L -100 -216 L 24 -216 L 24 -150 L 210 -150 Q 238 -120 210 -76 L 210 -44 Z" fill="#26304a" /><rect x={-74} y={-190} width={70} height={56} fill="#cfeefa" strokeWidth={4} /><path d="M 146 -150 L 138 -230 L 126 -250 H 194 L 182 -230 L 174 -150 Z" fill="#1f1d22" /><circle cx={78} cy={-160} r={20} fill="#e3b54a" /><path d="M 210 -44 L 276 0 L 206 0 Z" fill="#b8332a" />{[-54, 34, 116].map((x) => <g key={x}><circle cx={x} cy={-34} r={36} fill="#b8332a" /><path transform={`rotate(${(p.sec ?? 0) * 240} ${x} -34)`} d={`M ${x - 28} -34 H ${x + 28} M ${x} -62 V -6`} strokeWidth={5} /></g>)}<path d="M -64 -30 H 130" strokeWidth={9} stroke="#d8d4cc" /></Tr>;
/** a smartphone showing a post; centred, 330 × 640 */
export const Phone: React.FC<{ x: number; y: number; s?: number; rot?: number; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, children }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-155} y={-306} width={330} height={640} rx={44} fill="#000" opacity={0.25} /><rect x={-165} y={-320} width={330} height={640} rx={44} fill="#1d1f26" {...S} /><rect x={-145} y={-284} width={290} height={560} rx={16} fill="#f4f7fb" /><rect x={-40} y={-306} width={80} height={12} rx={6} fill="#4a4f5c" />{children}</g>;
/** Washington's old route marker drawn from its description: a white shield, black edge, the number */
export const RouteSign: React.FC<{ x: number; y: number; s?: number; n?: string; post?: number }> = ({ x, y, s = 1, n = "99", post = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>{post > 0 && <rect x={-13} y={110} width={26} height={post} fill="#8a8f96" />}<path d="M -112 -118 Q -80 -96 -46 -118 Q 0 -142 46 -118 Q 80 -96 112 -118 Q 150 -60 128 0 Q 118 60 60 92 Q 20 110 0 134 Q -20 110 -60 92 Q -118 60 -128 0 Q -150 -60 -112 -118 Z" fill="#fdfcf6" strokeWidth={9} /><text y={-62} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={INK} stroke="none">ROUTE</text><path d="M -122 -46 H 122" strokeWidth={5} /><text y={66} textAnchor="middle" fontFamily={NUM} fontSize={138} fill={INK} stroke="none">{n}</text></g>;
/** a grey army file; top-left at (x, y), 620 × 780; `open` hides the cover */
export const SecretFile: React.FC<{ x: number; y: number; s?: number; rot?: number; title: string[]; year: string; stamp?: string; c?: string; k?: number }> = ({ x, y, s = 1, rot = 0, title, year, stamp = "SECRET", c = "#c9a368", k = 1 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={14} y={18} width={620} height={780} rx={12} fill="#000" opacity={0.25} /><g {...S}><path d="M 0 0 H 620 V 780 H 0 Z" fill={c} /><path d="M 36 0 V -34 H 250 L 274 0 Z" fill={c} /><rect x={60} y={230} width={500} height={title.length * 74 + 90} rx={8} fill={PAPER} strokeWidth={4} /></g>{title.map((t, i) => <text key={t} x={310} y={306 + i * 74} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={Math.min(56, 700 / t.length)} fill={INK}>{t}</text>)}<text x={310} y={272 + title.length * 74 + 22} textAnchor="middle" fontFamily={NUM} fontSize={46} fill="#6b5536">{year}</text><Stamp x={310} y={128} s={0.8} rot={-7} lines={[stamp]} k={k} /></g>;
/** a wooden ballot box; foot at (x, y) */
export const BallotBox: React.FC<{ x: number; y: number; s?: number; label?: string; drop?: number }> = ({ x, y, s = 1, label = "VOTE", drop }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>{drop !== undefined && <rect x={-44} y={-300 + 80 * drop} width={88} height={110} fill={PAPER} strokeWidth={4} />}<rect x={-150} y={-190} width={300} height={190} fill="#b98a55" /><path d="M -166 -214 H 166 V -178 H -166 Z" fill="#8a5a34" /><rect x={-60} y={-208} width={120} height={14} fill={INK} /><rect x={-104} y={-138} width={208} height={84} rx={8} fill={PAPER} strokeWidth={4} /><text y={-80} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={Math.min(50, 270 / label.length)} fill={INK} stroke="none">{label}</text></g>;
/** a potato plant */
export const Potato: React.FC<{ x: number; y: number; s?: number; up?: number }> = ({ x, y, s = 1, up = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}><path d="M -60 6 Q 0 -26 60 6 Z" fill="#7a4f2e" /><g transform={`translate(0 ${-30 * up}) rotate(${up * 30})`}><path d="M 0 0 Q -10 -40 -44 -54 Q -20 -70 0 -40 Q 6 -80 34 -78 Q 26 -40 8 -30 Q 34 -44 54 -26 Q 24 -8 0 0 Z" fill="#5fae52" />{up > 0 && <ellipse cx={0} cy={16} rx={22} ry={16} fill="#d9b06a" />}</g></g>;
