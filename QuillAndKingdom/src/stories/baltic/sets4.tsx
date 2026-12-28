// 16 Baltic Fleet — props and places for parts 8–12 (same flat style: thick ink outlines, bright colours).
import React from "react";
import { P } from "../../branding/art";
import { NUM, TITLE } from "../../kit/ui";
import { INK } from "./draw";

const S = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** open water from the side with the seabed: surface at y, sand at `bed` */
export const UnderSea: React.FC<{ y: number; bed?: number; sec?: number; tropic?: boolean }> = ({ y, bed = 960, sec = 0, tropic = false }) => (
  <g {...S}>
    <rect x={-60} y={y} width={2040} height={1200 - y} fill={tropic ? "#1f9aa8" : "#2f7fc1"} stroke="none" />
    <rect x={-60} y={y + (bed - y) * 0.45} width={2040} height={1200 - y} fill={tropic ? "#18808f" : "#24689f"} stroke="none" />
    <path d={`M -60 ${y} ${Array.from({ length: 15 }, (_, i) => `q 35 ${-10 * Math.sin(sec * 2 + i)} 70 0 t 70 0`).join(" ")}`} fill="none" stroke="#cfeefd" strokeWidth={7} />
    <path d={`M -60 ${bed + 20} Q 300 ${bed - 30} 700 ${bed + 10} T 1400 ${bed} T 1980 ${bed + 16} L 1980 1200 L -60 1200 Z`} fill="#d9bd7e" />
    {[[200, 40], [620, 90], [1150, 60], [1600, 100]].map(([x, d]) => <ellipse key={x} cx={x} cy={bed + d} rx={44} ry={15} fill="#b99a5c" strokeWidth={3} />)}
    {[0, 1, 2, 3].map((i) => { const x = (300 + i * 470 + sec * (30 + i * 8)) % 2000; return <path key={i} d={`M ${x} ${y + 170 + i * 70} q 30 -22 62 0 l 20 -14 l 0 28 l -20 -14 q -32 22 -62 0 z`} fill={["#ffd84a", "#ff9a5a", "#cfe6f4", "#ffd84a"][i]} strokeWidth={3.5} />; })}
  </g>
);

/** a ship's anchor, ring at (x, y) */
export const Anchor: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...S}>
    <circle cy={-16} r={18} fill="none" strokeWidth={12} />
    <path d="M 0 0 L 0 150 M -50 34 L 50 34" fill="none" strokeWidth={24} /><path d="M 0 0 L 0 150 M -50 34 L 50 34" fill="none" stroke="#6a6e78" strokeWidth={13} />
    <path d="M -96 84 Q -84 168 0 176 Q 84 168 96 84 L 116 112 M 96 84 L 70 104 M -96 84 L -116 112 M -96 84 L -70 104" fill="none" strokeWidth={24} />
    <path d="M -96 84 Q -84 168 0 176 Q 84 168 96 84 L 116 112 M 96 84 L 70 104 M -96 84 L -116 112 M -96 84 L -70 104" fill="none" stroke="#6a6e78" strokeWidth={13} />
  </g>
);

/** the big wall thermometer: k 0..1, reading in °F printed under it */
export const Thermo: React.FC<{ x: number; y: number; k: number; s?: number; text?: string }> = ({ x, y, k, s = 1, text }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-92} y={-330} width={184} height={520} rx={26} fill="#fbfaf6" />
    <rect x={-24} y={-290} width={48} height={330} rx={24} fill="#e9f0f4" />
    <rect x={-14} y={34 - 300 * k} width={28} height={300 * k + 20} fill={P.crimson} stroke="none" />
    <circle cy={66} r={46} fill={P.crimson} />
    {Array.from({ length: 7 }, (_, i) => <line key={i} x1={30} y1={24 - i * 48} x2={i % 2 ? 50 : 66} y2={24 - i * 48} strokeWidth={5} />)}
    {text && <text y={168} textAnchor="middle" fontFamily={NUM} fontWeight={700} fontSize={50} fill={INK} stroke="none">{text}</text>}
  </g>
);

/** big storm waves in front of the ships; y = mean crest */
export const StormWaves: React.FC<{ y: number; sec?: number; c?: string; amp?: number }> = ({ y, sec = 0, c = "#2f5a7a", amp = 60 }) => {
  const d = Array.from({ length: 60 }, (_, i) => { const x = -60 + i * 36; return `${i ? "L" : "M"} ${x} ${y + amp * Math.sin(x / 150 + sec * 1.6) + amp * 0.3 * Math.sin(x / 47 - sec * 2.4)}`; }).join(" ");
  return <g><path d={`${d} L 2100 1200 L -60 1200 Z`} fill={c} stroke={INK} strokeWidth={5} /><path d={d} fill="none" stroke="#dff0fa" strokeWidth={9} transform="translate(0 7)" /></g>;
};
export const Rain: React.FC<{ sec?: number }> = ({ sec = 0 }) => <g stroke="#cfe0ec" strokeWidth={4} opacity={0.55}>{Array.from({ length: 70 }, (_, i) => { const x = (i * 173 - sec * 260) % 2100, y = (i * 97 + sec * 900) % 1180; return <line key={i} x1={(x + 2100) % 2100} y1={y - 60} x2={((x + 2100) % 2100) - 18} y2={y} />; })}</g>;

/** a battleship in a dry dock, seen from the side: stone steps, props, empty dock floor; keel at y */
export const DryDock: React.FC<{ y?: number; children?: React.ReactNode }> = ({ y = 850, children }) => (
  <g {...S}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#9fd0ee" stroke="none" />
    <path d="M -60 430 Q 300 250 700 400 Q 1100 270 1500 410 Q 1760 330 1980 420 L 1980 620 L -60 620 Z" fill="#7fae6a" />
    {[120, 420, 1320, 1620].map((x) => <g key={x}><rect x={x} y={440} width={220} height={170} fill="#b8604a" /><path d={`M ${x - 12} 440 L ${x + 110} 380 L ${x + 232} 440 Z`} fill="#5a6470" />{[30, 95, 160].map((k) => <rect key={k} x={x + k} y={490} width={34} height={56} fill="#cfe6f4" strokeWidth={3} />)}</g>)}
    <rect x={-60} y={600} width={2040} height={600} fill="#a8a294" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-60 + 0} y={640 + i * 56} width={2040} height={56} fill={i % 2 ? "#958f80" : "#b5af9f"} strokeWidth={4} />)}
    {children}
    <rect x={-60} y={y + 24} width={2040} height={400} fill="#8a8474" />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={560 + i * 100} y={y + 2} width={52} height={28} fill="#8a5a34" strokeWidth={4} />)}
  </g>
);

/** the bottom of a battleship under water, seen close: dark plates, bilge keel; k = how much weed and barnacles grow */
export const FoulHull: React.FC<{ y?: number; k: number; sec?: number }> = ({ y = 260, k, sec = 0 }) => (
  <g {...S}>
    <path d={`M -60 ${y - 180} L 1980 ${y - 180} L 1980 ${y + 210} Q 1000 ${y + 330} -60 ${y + 230} Z`} fill="#8a3a30" strokeWidth={8} />
    <rect x={-60} y={y - 330} width={2040} height={150} fill="#26262c" />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={120 + i * 220} y1={y - 178} x2={120 + i * 220} y2={y + 246 + 26 * Math.sin(i / 2.9)} stroke="#6e2c24" strokeWidth={5} />)}
    {Array.from({ length: 26 }, (_, i) => {
      const x = 20 + i * 76, yb = y + 232 + 62 * Math.sin(((x + 60) / 2040) * Math.PI), len = (60 + ((i * 37) % 90)) * Math.min(1, Math.max(0, k * 1.6 - (i % 5) * 0.12)), sw = 16 * Math.sin(sec * 1.4 + i);
      return len > 4 ? <g key={i}><path d={`M ${x} ${yb - 8} Q ${x + sw} ${yb + len * 0.5} ${x + sw * 1.6} ${yb + len}`} fill="none" strokeWidth={17} /><path d={`M ${x} ${yb - 8} Q ${x + sw} ${yb + len * 0.5} ${x + sw * 1.6} ${yb + len}`} fill="none" stroke={i % 3 ? "#4fa04a" : "#7fbf4a"} strokeWidth={10} /></g> : null;
    })}
    {Array.from({ length: 54 }, (_, i) => {
      const x = (i * 211 + 40) % 1960, yy = y - 120 + ((i * 83) % 320), r = (13 + (i % 4) * 5) * Math.min(1, Math.max(0, k * 2 - (i % 9) * 0.12));
      return r > 2 ? <g key={i} transform={`translate(${x} ${yy})`}><path d={`M ${-r} ${r * 0.7} L ${-r * 0.4} ${-r * 0.7} L ${r * 0.4} ${-r * 0.7} L ${r} ${r * 0.7} Z`} fill="#e9e2cf" strokeWidth={3.5} /><ellipse cy={-r * 0.6} rx={r * 0.36} ry={r * 0.18} fill={INK} stroke="none" /></g> : null;
    })}
  </g>
);

/** a hammock slung between two posts with a sick sailor's head on the pillow */
export const Hammock: React.FC<{ x: number; y: number; w?: number; sec?: number; children?: React.ReactNode }> = ({ x, y, w = 420, sec = 0, children }) => (
  <g transform={`translate(${x} ${y})`} {...S}>
    <path d={`M ${-w / 2} -90 L ${-w / 2 + 60} -20 M ${w / 2} -90 L ${w / 2 - 60} -20`} fill="none" strokeWidth={6} />
    <g transform={`rotate(${2 * Math.sin(sec * 1.2 + x)})`}>
      {children}
      <path d={`M ${-w / 2 + 50} -26 Q 0 90 ${w / 2 - 50} -26 Q 0 30 ${-w / 2 + 50} -26 Z`} fill="#e9dcb8" />
    </g>
  </g>
);

/** a floating gunnery target: raft, frame, canvas with rings; waterline at y */
export const Target: React.FC<{ x: number; y: number; s?: number; sec?: number }> = ({ x, y, s = 1, sec = 0 }) => (
  <g transform={`translate(${x} ${y + 4 * Math.sin(sec * 2)}) scale(${s})`} {...S}>
    <path d="M -90 0 L -90 -170 M 90 0 L 90 -170" strokeWidth={10} />
    <rect x={-90} y={-180} width={180} height={150} fill="#fbfaf6" />
    <circle cy={-105} r={56} fill={P.crimson} /><circle cy={-105} r={36} fill="#fbfaf6" /><circle cy={-105} r={16} fill={P.crimson} />
    <rect x={-120} y={-22} width={240} height={26} fill="#a8733f" />
  </g>
);

/** a full-rigged British school ship at anchor (black hull, white band with gun ports); waterline at y */
export const SchoolShip: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    {[-250, 0, 240].map((m, i) => <g key={m}><line x1={m} y1={-120} x2={m} y2={-560 - (i === 1 ? 50 : 0)} strokeWidth={14} />{[-300, -400, -490].map((r, k) => <line key={r} x1={m - 120 + k * 24} y1={r} x2={m + 120 - k * 24} y2={r} strokeWidth={8} />)}<path d={`M ${m} -550 L ${m - 110} -130 M ${m} -550 L ${m + 110} -130`} fill="none" strokeWidth={3} /></g>)}
    <path d="M 400 -170 L 560 -250" strokeWidth={12} />
    <path d="M -430 -200 L 430 -180 Q 420 -40 350 6 L -380 6 Q -440 -60 -430 -200 Z" fill="#26262c" />
    <path d="M -436 -140 L 424 -126 L 414 -70 L -428 -80 Z" fill="#fbfaf6" strokeWidth={4} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-380 + i * 86} y={-124} width={34} height={34} fill={INK} strokeWidth={3} />)}
  </g>
);

/** a coal net full of sacks hanging from a derrick wire; hook at (x, y) */
export const CoalNet: React.FC<{ x: number; y: number; s?: number; sec?: number }> = ({ x, y, s = 1, sec = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${5 * Math.sin(sec * 1.5)}) scale(${s})`} {...S}>
    <line y1={-600} y2={0} strokeWidth={7} />
    {[[-52, 96], [0, 110], [52, 96], [-28, 60], [28, 60]].map(([a, b]) => <path key={`${a}${b}`} d={`M ${a - 34} ${b + 34} Q ${a - 42} ${b - 30} ${a - 12} ${b - 36} L ${a + 12} ${b - 36} Q ${a + 42} ${b - 30} ${a + 34} ${b + 34} Z`} fill="#4a4038" />)}
    <path d="M 0 0 L -100 60 Q -110 160 0 166 Q 110 160 100 60 Z M -100 60 L 100 60 M -106 100 L 106 100 M -60 32 L -60 158 M 0 0 L 0 166 M 60 32 L 60 158" fill="none" stroke="#c9a86a" strokeWidth={5} />
  </g>
);

/** a red cross-out over something */
export const Cross: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 80, o = 1 }) => <path d={`M ${x - r} ${y - r} L ${x + r} ${y + r} M ${x + r} ${y - r} L ${x - r} ${y + r}`} stroke={P.crimson} strokeWidth={r * 0.28} strokeLinecap="round" opacity={o} />;

/** a factory standing still: no smoke from the stacks */
export const Factory: React.FC<{ y?: number }> = ({ y = 860 }) => (
  <g {...S}>
    <rect x={-60} y={-60} width={2040} height={y + 60} fill="#aac0d2" stroke="none" />
    {[300, 520, 1500].map((x) => <path key={x} d={`M ${x - 34} ${y - 300} L ${x - 24} ${y - 660} L ${x + 24} ${y - 660} L ${x + 34} ${y - 300} Z`} fill="#a85a44" />)}
    <path d={`M 80 ${y} L 80 ${y - 330} ${[0, 1, 2, 3, 4, 5].map((i) => `L ${80 + i * 290} ${y - 330} L ${80 + i * 290 + 200} ${y - 450} L ${80 + (i + 1) * 290} ${y - 330}`).join(" ")} L 1820 ${y} Z`} fill="#b8604a" />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={130 + i * 140} y={y - 270} width={84} height={110} fill="#5a6a7a" strokeWidth={4} />)}
    <rect x={840} y={y - 210} width={240} height={210} fill="#4a3a2a" /><line x1={960} y1={y - 210} x2={960} y2={y} />
    <rect x={-60} y={y} width={2040} height={1200 - y} fill="#e4ebf1" />
  </g>
);
void TITLE;
