// 13 Boxer Rebellion — sets and props of 1900 (same Bean style as sets.tsx: thick ink outlines, bright flat colours).
// Ground line ≈ 900 in a 1920×1080 frame unless a set says otherwise.
import React from "react";
import { P } from "../../branding/art";
import { shade } from "../../kit/Bean";
import { INK, S, TILE, WALL, CJK } from "./sets";

// ---------- Tsinghua, 1911 ----------
/** the white Old Gate of Tsing Hua (二校门), base at y: three arches, columns, a lintel with the school's name */
export const TsinghuaGate: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-360} y={-420} width={720} height={420} fill="#f4f1e8" />
    {[-1, 1].map((k) => <path key={k} d={`M ${k * 250 - 60} 0 L ${k * 250 - 60} -170 Q ${k * 250} -230 ${k * 250 + 60} -170 L ${k * 250 + 60} 0 Z`} fill="#3a4a3a" />)}
    <path d="M -110 0 L -110 -250 Q 0 -350 110 -250 L 110 0 Z" fill="#3a4a3a" />
    {[-330, -170, 170, 330].map((xx) => <rect key={xx} x={xx - 24} y={-400} width={48} height={400} fill="#e6e1d2" />)}
    <rect x={-380} y={-470} width={760} height={60} fill="#e6e1d2" />
    <rect x={-150} y={-400} width={300} height={70} rx={4} fill="#f4f1e8" />
    <text x={0} y={-352} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={44} fill="#2a3a2a" stroke="none">清華園</text>
    <path d="M -400 -470 L -360 -510 L 360 -510 L 400 -470 Z" fill="#cfc8b4" />
  </g>
);

/** a steamship (side view) facing right, waterline at y; `sec` moves the smoke */
export const Steamship: React.FC<{ x: number; y: number; s?: number; sec?: number; flag?: "us" | "none" }> = ({ x, y, s = 1, sec = 0, flag = "us" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    {[0, 1, 2].map((k) => <circle key={k} cx={-40 - ((sec * 30 + k * 40) % 120)} cy={-330 - k * 22} r={36 + k * 10} fill="#9a9aa2" stroke="none" opacity={0.55} />)}
    <path d="M -420 -60 L -390 20 L 360 20 L 440 -90 L -420 -90 Z" fill="#2a2e3a" />
    <rect x={-420} y={-96} width={860} height={12} fill={P.crimson} stroke="none" />
    <rect x={-280} y={-170} width={520} height={80} fill="#fbfaf6" />
    {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-250 + i * 56} cy={-130} r={11} fill="#5fa8d8" strokeWidth={3} />)}
    <rect x={-130} y={-230} width={240} height={60} fill="#fbfaf6" />
    <rect x={-40} y={-320} width={56} height={150} fill="#c0392b" />
    <rect x={-40} y={-320} width={56} height={22} fill="#1d1712" />
    <line x1={-330} y1={-90} x2={-330} y2={-330} strokeWidth={6} />
    <line x1={330} y1={-90} x2={330} y2={-300} strokeWidth={6} />
    {flag === "us" && (
      <g>
        <rect x={-330} y={-330} width={90} height={56} fill="#fbfaf6" />
        {[0, 1, 2, 3].map((k) => <rect key={k} x={-330} y={-330 + k * 14} width={90} height={7} fill={P.crimson} stroke="none" />)}
        <rect x={-330} y={-330} width={40} height={30} fill="#2a3a7a" strokeWidth={3} />
      </g>
    )}
  </g>
);

/** a pennant on a stick: a university name */
export const Pennant: React.FC<{ x: number; y: number; text: string; c: string; s?: number; rot?: number }> = ({ x, y, text, c, s = 1, rot = -8 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...S}>
    <line x1={0} y1={0} x2={0} y2={-160} strokeWidth={7} stroke="#7a4a22" />
    <path d="M 0 -160 L 300 -125 L 0 -90 Z" fill={c} />
    <text x={22} y={-115} fontFamily="Georgia, serif" fontWeight={900} fontSize={28} fill="#fbfaf6" stroke="none">{text}</text>
  </g>
);

// ---------- silver ----------
/** a silver sycee ingot (boat-shaped), centre at x,y */
export const Ingot: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>
    <path d="M -70 -10 Q -80 -50 -46 -46 Q -30 -20 0 -22 Q 30 -20 46 -46 Q 80 -50 70 -10 Q 60 26 0 28 Q -60 26 -70 -10 Z" fill="#d6dbe0" />
    <ellipse cx={0} cy={-18} rx={26} ry={16} fill="#eef1f4" />
    <path d="M -50 0 Q 0 16 50 0" fill="none" stroke="#9aa2aa" strokeWidth={3} />
  </g>
);
/** a pile of ingots (n rows), base at y */
export const IngotPile: React.FC<{ x: number; y: number; s?: number; rows?: number }> = ({ x, y, s = 1, rows = 4 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: rows }, (_, r) =>
      Array.from({ length: rows - r }, (_, i) => <Ingot key={`${r}-${i}`} x={(i - (rows - r - 1) / 2) * 130} y={-30 - r * 52} />),
    )}
  </g>
);

// ---------- North China villages ----------
/** a mud-brick farmhouse with a flat roof (north China style), base at y */
export const MudHouse: React.FC<{ x: number; y: number; s?: number; c?: string; door?: boolean }> = ({ x, y, s = 1, c = "#c9a777", door = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-170} y={-190} width={340} height={190} fill={c} />
    {[-120, -40, 40, 120].map((xx, i) => <line key={xx} x1={xx} y1={-190 + (i % 2) * 20} x2={xx + 24} y2={-150 + (i % 2) * 20} stroke={shade(c, -0.2)} strokeWidth={3} />)}
    <path d="M -190 -186 Q 0 -230 190 -186 L 190 -200 Q 0 -246 -190 -200 Z" fill={shade(c, -0.25)} />
    {door && <rect x={-40} y={-120} width={80} height={120} fill="#5a3a22" />}
    <rect x={70} y={-140} width={64} height={52} fill="#efe2c4" />
    <line x1={102} y1={-140} x2={102} y2={-88} strokeWidth={3} />
  </g>
);
/** cracked dry earth over a strip (drought) */
export const Cracks: React.FC<{ y?: number; c?: string }> = ({ y = 900, c = "#d7b77e" }) => (
  <g>
    <rect x={-60} y={y} width={2040} height={1200 - y} fill={c} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 22 }, (_, i) => {
      const x0 = (i * 97) % 1980;
      const yy = y + 30 + ((i * 53) % 150);
      return <path key={i} d={`M ${x0} ${yy} l 40 12 l 22 -18 l 36 20 l 18 -10`} fill="none" stroke={shade(c, -0.35)} strokeWidth={3} />;
    })}
  </g>
);
/** a well: stone ring + windlass, base at y; `dry` shows the empty bucket */
export const Well: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-90} y={-90} width={180} height={90} fill="#a8a090" />
    {[-60, 0, 60].map((xx) => <line key={xx} x1={xx} y1={-90} x2={xx} y2={0} stroke="#7a7262" strokeWidth={3} />)}
    <line x1={-80} y1={-90} x2={-80} y2={-240} strokeWidth={10} stroke="#7a4a22" />
    <line x1={80} y1={-90} x2={80} y2={-240} strokeWidth={10} stroke="#7a4a22" />
    <rect x={-90} y={-252} width={180} height={22} fill="#7a4a22" />
    <line x1={0} y1={-230} x2={0} y2={-140} strokeWidth={3} />
    <path d="M -24 -140 L 24 -140 L 18 -100 L -18 -100 Z" fill="#8a6a4a" />
  </g>
);

/** a Boxer altar: table with incense, paper god-slips, a red cloth; base at y */
export const Altar: React.FC<{ x: number; y: number; s?: number; sec?: number }> = ({ x, y, s = 1, sec = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    {[-60, 0, 60].map((xx, k) => (
      <g key={xx}>
        <path d={`M ${xx} -250 q ${12 * Math.sin(sec * 2 + k)} -40 0 -80 q ${-12 * Math.sin(sec * 2 + k)} -40 0 -80`} fill="none" stroke="#b8b0a8" strokeWidth={5} opacity={0.7} />
        <line x1={xx} y1={-250} x2={xx} y2={-200} stroke="#7a3a22" strokeWidth={5} />
      </g>
    ))}
    <rect x={-110} y={-210} width={220} height={40} rx={8} fill="#8a6a4a" />
    <rect x={-220} y={-170} width={440} height={36} fill="#7a3a22" />
    <path d="M -220 -134 L 220 -134 L 200 -30 L -200 -30 Z" fill={P.crimson} />
    <text x={0} y={-62} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={46} fill={P.goldLight} stroke="none">扶清滅洋</text>
    <line x1={-200} y1={-30} x2={-200} y2={0} strokeWidth={10} />
    <line x1={200} y1={-30} x2={200} y2={0} strokeWidth={10} />
    {[-170, 170].map((xx, i) => <rect key={xx} x={xx - 22} y={-300} width={44} height={120} fill="#f6d65a" transform={`rotate(${i ? 6 : -6} ${xx} -240)`} />)}
  </g>
);

/** a yellow paper charm with brush strokes */
export const Charm: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...S} strokeWidth={4}>
    <rect x={-60} y={-130} width={120} height={260} fill="#f6d65a" />
    <path d="M -30 -100 Q 10 -80 -20 -50 Q 30 -30 -10 0 Q 30 30 -20 60 Q 20 80 0 110" fill="none" stroke={P.crimson} strokeWidth={9} />
    <path d="M 20 -100 L 30 -60 M 24 10 L 36 40" fill="none" stroke={INK} strokeWidth={6} />
  </g>
);

// ---------- railway, telegraph ----------
/** a railway track along y (sleepers + rails) from x0 to x1; `torn` (0–1) lifts rails off near x1 */
export const Track: React.FC<{ y: number; x0?: number; x1?: number; torn?: number }> = ({ y, x0 = -60, x1 = 1980, torn = 0 }) => (
  <g {...S}>
    {Array.from({ length: Math.ceil((x1 - x0) / 70) }, (_, i) => <rect key={i} x={x0 + i * 70} y={y - 8} width={34} height={30} fill="#7a5a3a" strokeWidth={3} />)}
    {[0, 14].map((d) => (
      <line key={d} x1={x0} y1={y - 4 + d} x2={x1 - torn * (x1 - x0) * 0.4} y2={y - 4 + d} stroke="#5a5e66" strokeWidth={7} />
    ))}
    {torn > 0 && <line x1={x1 - torn * (x1 - x0) * 0.4} y1={y} x2={x1 - torn * (x1 - x0) * 0.2} y2={y - 160 * torn} stroke="#5a5e66" strokeWidth={9} />}
  </g>
);
/** a telegraph pole with wires going off-frame; base at y */
export const Pole: React.FC<{ x: number; y: number; s?: number; down?: number }> = ({ x, y, s = 1, down = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${down * 70}) scale(${s})`} {...S}>
    <rect x={-10} y={-420} width={20} height={420} fill="#7a4a22" />
    <rect x={-70} y={-400} width={140} height={14} fill="#7a4a22" />
    {[-60, -20, 20, 60].map((xx) => <circle key={xx} cx={xx} cy={-406} r={7} fill="#e8e2d4" strokeWidth={3} />)}
  </g>
);
/** a little steam locomotive facing right, rails at y; `sec` moves the wheels/smoke */
export const Loco: React.FC<{ x: number; y: number; s?: number; sec?: number; c?: string }> = ({ x, y, s = 1, sec = 0, c = "#2a3a5a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    {[0, 1, 2].map((k) => <circle key={k} cx={150 - ((sec * 40 + k * 50) % 150)} cy={-280 - k * 24} r={34 + k * 10} fill="#7a7a80" stroke="none" opacity={0.5} />)}
    <rect x={-220} y={-230} width={150} height={170} fill={c} />
    <rect x={-200} y={-210} width={70} height={60} fill="#cfe6f2" />
    <rect x={-70} y={-170} width={250} height={110} rx={50} fill={c} />
    <rect x={120} y={-250} width={40} height={80} fill="#1d1712" />
    <path d="M 180 -70 L 240 -20 L 180 -20 Z" fill={P.crimson} />
    {[-160, -40, 80].map((cx, i) => (
      <g key={cx}>
        <circle cx={cx} cy={-40} r={i === 0 ? 46 : 36} fill={P.crimson} />
        <line x1={cx} y1={-40} x2={cx + Math.cos(sec * 8) * 30} y2={-40 + Math.sin(sec * 8) * 30} strokeWidth={5} />
      </g>
    ))}
  </g>
);

// ---------- churches ----------
/** a small village mission chapel with a cross, base at y */
export const Chapel: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-150} y={-230} width={300} height={230} fill="#efe6d4" />
    <path d="M -170 -226 L 0 -360 L 170 -226 Z" fill="#7a3a2a" />
    <rect x={-40} y={-120} width={80} height={120} fill="#5a3a22" />
    <path d="M -40 -120 Q 0 -170 40 -120 Z" fill="#5a3a22" />
    <line x1={0} y1={-360} x2={0} y2={-440} strokeWidth={8} />
    <line x1={-26} y1={-414} x2={26} y2={-414} strokeWidth={8} />
  </g>
);
/** Beitang, the Gothic North Cathedral: twin spires, rose window, base at y; `hit` (0–1) chips the facade */
export const Cathedral: React.FC<{ x: number; y: number; s?: number; hit?: number }> = ({ x, y, s = 1, hit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-240} y={-480} width={480} height={480} fill="#e8e2d4" />
    {[-1, 1].map((k) => (
      <g key={k}>
        <rect x={k * 240 - 80} y={-640} width={160} height={640} fill="#dcd6c6" />
        <path d={`M ${k * 240 - 90} -636 L ${k * 240} -820 L ${k * 240 + 90} -636 Z`} fill="#8a8e98" />
        <line x1={k * 240} y1={-820} x2={k * 240} y2={-880} strokeWidth={6} />
        <line x1={k * 240 - 18} y1={-860} x2={k * 240 + 18} y2={-860} strokeWidth={6} />
        <path d={`M ${k * 240 - 34} -420 L ${k * 240 - 34} -520 Q ${k * 240} -580 ${k * 240 + 34} -520 L ${k * 240 + 34} -420 Z`} fill="#4a5a7a" />
      </g>
    ))}
    <path d="M -250 -476 L 0 -620 L 250 -476 Z" fill="#8a8e98" />
    <circle cx={0} cy={-370} r={70} fill="#c0392b" />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={0} y1={-370} x2={Math.cos((i * Math.PI) / 4) * 66} y2={-370 + Math.sin((i * Math.PI) / 4) * 66} stroke="#f6d65a" strokeWidth={4} />)}
    <path d="M -80 0 L -80 -180 Q 0 -280 80 -180 L 80 0 Z" fill="#4a3a2a" />
    {hit > 0 &&
      [[-170, -300], [130, -540], [-30, -470], [200, -200], [-260, -560]].map(([hx, hy], i) => (
        <path key={i} d={`M ${hx} ${hy} l 22 -10 l 10 18 l -16 16 l -20 -6 Z`} fill="#5a5250" opacity={Math.min(1, hit * 5 - i)} />
      ))}
  </g>
);

// ---------- the Legation Quarter ----------
/** a section of the Tartar Wall seen from the side: brick face, crenellated top at y - h; feet at y */
export const TartarWall: React.FC<{ y: number; h?: number; x0?: number; x1?: number }> = ({ y, h = 420, x0 = -60, x1 = 1980 }) => (
  <g {...S}>
    <rect x={x0} y={y - h} width={x1 - x0} height={h} fill="#8e8a84" />
    {Array.from({ length: Math.ceil(h / 42) }, (_, r) => (
      <line key={r} x1={x0} y1={y - h + r * 42} x2={x1} y2={y - h + r * 42} stroke="#77736c" strokeWidth={2.5} />
    ))}
    {Array.from({ length: Math.ceil((x1 - x0) / 90) }, (_, i) => <rect key={i} x={x0 + i * 90} y={y - h - 44} width={56} height={46} fill="#8e8a84" />)}
  </g>
);
/** a row of sandbags (silk, curtains, carpets — colourful), base at y */
export const Sandbags: React.FC<{ x0: number; x1: number; y: number; rows?: number }> = ({ x0, x1, y, rows = 3 }) => {
  const cols = ["#c0392b", "#f2c41f", "#5a8ac8", "#7aa86a", "#e0567a", "#d9c9a0", "#8a5ab0"];
  return (
    <g {...S} strokeWidth={4}>
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: Math.ceil((x1 - x0) / 110) }, (_, i) => {
          const xx = x0 + i * 110 + (r % 2) * 55;
          if (xx + 110 > x1 + 20) return null;
          return <rect key={`${r}-${i}`} x={xx} y={y - 56 * (r + 1)} width={110} height={56} rx={24} fill={cols[(i * 3 + r * 2) % cols.length]} />;
        }),
      )}
    </g>
  );
};
/** a western legation building (two storeys, veranda), base at y */
export const Legation: React.FC<{ x: number; y: number; s?: number; c?: string; flag?: string[] }> = ({ x, y, s = 1, c = "#e8dcc4", flag }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-300} y={-340} width={600} height={340} fill={c} />
    <path d="M -330 -336 L -300 -400 L 300 -400 L 330 -336 Z" fill="#7a3a2a" />
    {[-220, -110, 0, 110, 220].map((xx) => (
      <g key={xx}>
        <rect x={xx - 30} y={-300} width={60} height={80} fill="#5a7a9a" />
        <rect x={xx - 30} y={-160} width={60} height={90} fill="#5a7a9a" />
      </g>
    ))}
    <rect x={-310} y={-200} width={620} height={18} fill={shade(c, -0.2)} />
    {flag && (
      <g>
        <line x1={0} y1={-400} x2={0} y2={-540} strokeWidth={6} />
        {flag.map((fc, i) => <rect key={i} x={0} y={-540 + (i * 60) / flag.length} width={100} height={60 / flag.length} fill={fc} strokeWidth={3} />)}
        {flag.length === 5 && <rect x={0} y={-540} width={44} height={36} fill="#2a3a7a" strokeWidth={3} />}
      </g>
    )}
  </g>
);
/** "Old Betsy", the International Gun: an old barrel on a small two-wheeled carriage; base at y; `kick` recoils it */
export const OldBetsy: React.FC<{ x: number; y: number; s?: number; facing?: 1 | -1; kick?: number; flash?: number }> = ({ x, y, s = 1, facing = 1, kick = 0, flash = 0 }) => (
  <g transform={`translate(${x - kick * 40 * facing} ${y}) scale(${s * facing} ${s})`} {...S}>
    {flash > 0 && (
      <g opacity={flash}>
        <circle cx={330} cy={-150} r={70} fill="#ffe27a" />
        <circle cx={400} cy={-150} r={50} fill="#ffb02e" />
        {[0, 1, 2].map((k) => <circle key={k} cx={460 + k * 60} cy={-170 - k * 20} r={40 + k * 14} fill="#b8b0a8" stroke="none" opacity={0.7} />)}
      </g>
    )}
    <path d="M -150 -120 L -150 -60 L 150 -90 L 300 -110 L 300 -190 L 150 -200 L -150 -180 Z" fill="#6a4a2a" />
    <path d="M -120 -180 L 300 -170 L 300 -130 L -120 -120 Z" fill="#4a4e56" />
    <rect x={280} y={-178} width={30} height={54} fill="#3a3e46" />
    <circle cx={-20} cy={-60} r={60} fill="#8a5a2b" />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={-20} y1={-60} x2={-20 + Math.cos((i * Math.PI) / 4) * 56} y2={-60 + Math.sin((i * Math.PI) / 4) * 56} strokeWidth={4} />)}
    <line x1={-150} y1={-120} x2={-260} y2={0} strokeWidth={14} stroke="#6a4a2a" />
  </g>
);

// ---------- flags of 1900 ----------
export const FLAGS: Record<string, string[]> = {
  uk: ["#2a3a7a", "#c0392b", "#2a3a7a"],
  us: ["#c0392b", "#fbfaf6", "#c0392b", "#fbfaf6", "#c0392b"],
  fr: ["#2a3a7a", "#fbfaf6", "#c0392b"],
  de: ["#1d1712", "#fbfaf6", "#c0392b"],
  ru: ["#fbfaf6", "#2a3a7a", "#c0392b"],
  jp: ["#fbfaf6"],
  it: ["#3a9a5a", "#fbfaf6", "#c0392b"],
  at: ["#c0392b", "#fbfaf6", "#c0392b"],
};
/** a flag on a pole (vertical bands for fr/it, horizontal otherwise; jp gets the red disc); pole foot at y */
export const Flag: React.FC<{ x: number; y: number; k: keyof typeof FLAGS | string; s?: number; sec?: number }> = ({ x, y, k, s = 1, sec = 0 }) => {
  const c = FLAGS[k] ?? ["#ccc"];
  const vert = k === "fr" || k === "it";
  const wave = 6 * Math.sin(sec * 3);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>
      <line x1={0} y1={0} x2={0} y2={-300} strokeWidth={7} stroke="#5a4a3a" />
      <g transform={`skewY(${wave * 0.3})`}>
        {c.map((col, i) =>
          vert ? <rect key={i} x={(i * 150) / c.length} y={-300} width={150 / c.length} height={100} fill={col} /> : <rect key={i} x={0} y={-300 + (i * 100) / c.length} width={150} height={100 / c.length} fill={col} />,
        )}
        {k === "us" && (
          <g>
            <rect x={0} y={-300} width={64} height={57} fill="#2a3a7a" />
            {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={12 + (i % 3) * 20} cy={-286 + Math.floor(i / 3) * 28} r={4.5} fill="#fbfaf6" stroke="none" />)}
          </g>
        )}
        {k === "jp" && <circle cx={75} cy={-250} r={26} fill="#c0392b" />}
        {k === "uk" && <path d="M 0 -300 L 150 -200 M 150 -300 L 0 -200 M 75 -300 L 75 -200 M 0 -250 L 150 -250" stroke="#fbfaf6" strokeWidth={10} />}
      </g>
    </g>
  );
};

/** a film clapperboard "THE HOLLYWOOD VERSION" */
export const Clapper: React.FC<{ x: number; y: number; s?: number; open?: number; text?: string }> = ({ x, y, s = 1, open = 0.3, text = "THE HOLLYWOOD VERSION" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-220} y={-120} width={440} height={240} fill="#26232a" />
    <text x={0} y={30} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={Math.min(34, 600 / Math.max(1, text.length))} fill="#fbfaf6" stroke="none">{text}</text>
    <g transform={`rotate(${-open * 25} -220 -120)`}>
      <rect x={-220} y={-170} width={440} height={50} fill="#26232a" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-200 + i * 90} -170 l 50 0 l -30 50 l -50 0 Z`} fill="#fbfaf6" strokeWidth={2} />)}
    </g>
  </g>
);

/** a ledger book open on a desk with columns of figures; `k` (0–1) writes the rows */
export const Ledger: React.FC<{ x: number; y: number; s?: number; k?: number; rows?: string[] }> = ({ x, y, s = 1, k = 1, rows = [] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <path d="M -330 -200 L 0 -220 L 330 -200 L 330 140 L 0 160 L -330 140 Z" fill="#f7ecc8" />
    <line x1={0} y1={-220} x2={0} y2={160} strokeWidth={4} />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={-300} y1={-160 + i * 36} x2={300} y2={-160 + i * 36} stroke="#c9b98a" strokeWidth={2} />)}
    {rows.map((r, i) =>
      i < Math.floor(k * rows.length + 0.001) ? (
        <text key={i} x={i % 2 ? 30 : -300} y={-130 + Math.floor(i / 2) * 72} fontFamily="Georgia, serif" fontWeight={700} fontSize={28} fill={i % 4 === 3 ? P.crimson : INK} stroke="none">{r}</text>
      ) : null,
    )}
  </g>
);

void TILE; void WALL;
