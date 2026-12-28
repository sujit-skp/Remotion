// 16 Baltic Fleet — props and places for parts 5–9 (same flat style: thick ink outlines, bright colours).
import React from "react";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";
import { INK } from "./draw";

const S = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** a battleship's big gun from behind/side: turret at (x, y = deck), barrel to the right; `up` = degrees */
export const BigGun: React.FC<{ x: number; y: number; s?: number; up?: number; fire?: number }> = ({ x, y, s = 1, up = 8, fire = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <g transform={`translate(${-18 * fire} 0) rotate(${-up} 120 -130)`}>
      <path d="M 120 -164 L 720 -150 L 720 -110 L 120 -96 Z" fill="#3a3c44" />
      <rect x={700} y={-160} width={34} height={60} rx={6} fill="#2a2c34" />
      <path d="M 150 -152 L 690 -142" stroke="#6a6e7a" strokeWidth={6} />
      {fire > 0 && <g opacity={fire}><circle cx={830} cy={-130} r={110} fill="#ff9a2e" stroke="#e8602a" /><circle cx={820} cy={-130} r={60} fill="#ffe27a" stroke="none" /></g>}
    </g>
    <path d="M -230 0 L -210 -190 Q 0 -240 190 -190 L 230 0 Z" fill="#4a4d57" />
    <rect x={-260} y={-20} width={520} height={34} rx={8} fill="#33353d" />
    {[-140, -40, 60].map((k) => <circle key={k} cx={k} cy={-150} r={7} fill="#8a8e9a" strokeWidth={2.5} />)}
  </g>
);

/** a newspaper front page: masthead band + a big headline (typeset, no real paper's name) */
export const FrontPage: React.FC<{ x: number; y: number; s?: number; head: string; sub?: string; rot?: number; o?: number }> = ({ x, y, s = 1, head, sub, rot = -3, o = 1 }) => (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * (0.8 + 0.2 * o)})`} {...S}>
    <rect x={-250} y={-300} width={500} height={620} fill="#000" opacity={0.25} stroke="none" transform="translate(12 14)" />
    <rect x={-250} y={-300} width={500} height={620} fill="#f6f0df" />
    <line x1={-220} y1={-236} x2={220} y2={-236} strokeWidth={4} />
    <text x={0} y={-252} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK} stroke="none">HULL · OCTOBER 1904</text>
    <text x={0} y={-140} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={Math.min(96, 640 / head.length)} fill={P.crimson} stroke="none">{head}</text>
    {sub && <text x={0} y={-92} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={Math.min(30, 560 / sub.length)} fill={INK} stroke="none">{sub}</text>}
    <rect x={-220} y={-64} width={440} height={190} fill="#cfd8de" strokeWidth={4} />
    <path d="M -170 80 L 90 80 L 70 104 L -150 104 Z M -110 80 L -110 30 L -70 30 L -70 80 M -20 80 L -20 -36" fill="#5a6470" strokeWidth={4} />
    <path d="M 120 20 l 14 30 l 32 -10 l -14 30 l 20 24 l -32 2 l -16 28 l -10 -32 l -32 -4 l 24 -22 z" fill="#ff9a2e" strokeWidth={4} />
    {Array.from({ length: 8 }, (_, i) => <g key={i} stroke="#9a9484" strokeWidth={6}><line x1={-216} y1={150 + i * 20} x2={-20} y2={150 + i * 20} /><line x1={20} y1={150 + i * 20} x2={i === 7 ? 130 : 216} y2={150 + i * 20} /></g>)}
  </g>
);

/** the boiler room: iron wall, three furnaces (doors open and glowing), pipes, coal on the floor plates */
export const BoilerRoom: React.FC<{ sec?: number; heat?: number }> = ({ sec = 0, heat = 1 }) => (
  <g {...S}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#4a3a3a" />
    {[60, 160].map((y, i) => <g key={y}><rect x={-60} y={y} width={2040} height={44} fill={i ? "#a8733f" : "#8a8f98"} />{Array.from({ length: 9 }, (_, k) => <rect key={k} x={60 + k * 230} y={y - 8} width={30} height={60} rx={6} fill="#6a6e78" strokeWidth={4} />)}</g>)}
    {[330, 960, 1590].map((x, i) => {
      const f = 0.85 + 0.15 * Math.sin(sec * 9 + i * 2);
      return (
        <g key={x}>
          <circle cx={x} cy={560} r={270} fill="#5f5250" strokeWidth={8} />
          <circle cx={x} cy={560} r={236} fill="#6f605c" />
          {Array.from({ length: 16 }, (_, k) => <circle key={k} cx={x + Math.cos((k / 8) * Math.PI) * 253} cy={560 + Math.sin((k / 8) * Math.PI) * 253} r={8} fill="#3a302e" strokeWidth={2.5} />)}
          <rect x={x - 130} y={560} width={260} height={150} rx={26} fill="#ff8a2e" opacity={f} />
          <path d={`M ${x - 110} 704 Q ${x - 90} ${620 - 20 * f} ${x - 60} 660 Q ${x - 30} ${590 - 30 * f} ${x} 650 Q ${x + 40} ${596 - 20 * f} ${x + 60} 660 Q ${x + 90} ${630 - 20 * f} ${x + 110} 704 Z`} fill="#ffe27a" stroke="none" />
          <g transform={`translate(${x} 440)`}><circle r={56} fill="#fbfaf6" /><line x1={0} y1={0} x2={34 * Math.sin(1 + 0.2 * Math.sin(sec * 5 + i))} y2={-34 * Math.cos(1)} stroke={P.crimson} strokeWidth={7} /></g>
          <circle cx={x} cy={640} r={330} fill="#ff9a2e" opacity={0.13 * heat * f} stroke="none" />
        </g>
      );
    })}
    <rect x={-60} y={840} width={2040} height={360} fill="#3a3234" />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={i * 180 - 40} y1={840} x2={i * 180 - 140} y2={1160} stroke="#2a2426" strokeWidth={5} />)}
  </g>
);

/** a Welsh valley with a pit head: winding wheel turns, terraced cottages, coal wagons */
export const Colliery: React.FC<{ sec?: number }> = ({ sec = 0 }) => (
  <g {...S}>
    <rect x={-60} y={-60} width={2040} height={900} fill="#a9cfe6" stroke="none" />
    <path d="M -60 760 Q 300 380 760 560 Q 1100 330 1500 520 Q 1760 420 1980 560 L 1980 900 L -60 900 Z" fill="#6fa85a" />
    <path d="M -60 800 Q 460 620 960 730 Q 1500 620 1980 760 L 1980 1200 L -60 1200 Z" fill="#8bbf6a" />
    {[80, 190, 300, 410].map((x, i) => <g key={x}><rect x={x} y={690 + i * 4} width={110} height={90} fill="#c9b79a" /><path d={`M ${x - 6} ${690 + i * 4} L ${x + 55} ${644 + i * 4} L ${x + 116} ${690 + i * 4} Z`} fill="#5a6470" /><rect x={x + 40} y={726 + i * 4} width={30} height={54} fill="#7a3f2a" strokeWidth={3} /></g>)}
    {/* the pit head */}
    <path d="M 1190 820 L 1290 330 M 1470 820 L 1370 330 M 1238 590 L 1424 590 M 1214 706 L 1448 706 M 1238 590 L 1448 706 M 1424 590 L 1214 706" fill="none" strokeWidth={20} />
    <path d="M 1190 820 L 1290 330 M 1470 820 L 1370 330 M 1238 590 L 1424 590 M 1214 706 L 1448 706" fill="none" stroke="#8a5a34" strokeWidth={10} />
    <g transform={`translate(1330 330) rotate(${sec * 60})`}><circle r={104} fill="none" strokeWidth={22} /><circle r={104} fill="none" stroke="#8e99a5" strokeWidth={11} />{[0, 45, 90, 135].map((a) => <line key={a} x1={-100} y1={0} x2={100} y2={0} transform={`rotate(${a})`} strokeWidth={7} />)}<circle r={18} fill="#8e99a5" /></g>
    <line x1={1330} y1={226} x2={1720} y2={700} strokeWidth={5} />
    <rect x={1620} y={690} width={240} height={150} fill="#b8604a" /><path d="M 1606 690 L 1740 620 L 1874 690 Z" fill="#5a6470" />
    <rect x={1800} y={500} width={44} height={160} fill="#b8604a" />
    <rect x={-60} y={876} width={2040} height={14} fill="#8e99a5" />
    {Array.from({ length: 18 }, (_, i) => <rect key={i} x={i * 118 - 40} y={890} width={60} height={14} fill="#6a4a2a" strokeWidth={3} />)}
  </g>
);
/** a coal wagon on rails (wheels' foot at y) */
export const CoalWagon: React.FC<{ x: number; y: number; s?: number; sec?: number }> = ({ x, y, s = 1, sec = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <path d="M -120 -120 Q -90 -176 -30 -164 Q 20 -190 60 -164 Q 110 -170 120 -120 Z" fill="#26242a" />
    <path d="M -136 -120 L 136 -120 L 120 -34 L -120 -34 Z" fill="#9a4a34" />
    <text x={0} y={-62} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={P.cream} stroke="none">WELSH</text>
    {[-70, 70].map((k) => <g key={k} transform={`translate(${k} -28) rotate(${sec * 140})`}><circle r={28} fill="#3a3a42" /><line x1={-26} x2={26} y1={0} y2={0} stroke="#8e99a5" /><line y1={-26} y2={26} x1={0} x2={0} stroke="#8e99a5" /></g>)}
  </g>
);

/** the Suez Canal in cross-section: water in a sandy trench, bed at y + depth */
export const CanalCut: React.FC<{ y: number; depth: number; x?: number; half?: number }> = ({ y, depth, x = 760, half = 520 }) => (
  <g {...S}>
    <rect x={-60} y={-60} width={2040} height={y + 60} fill="#bfe3f4" stroke="none" />
    <circle cx={1640} cy={220} r={76} fill="#ffd84a" />
    <rect x={x - half} y={y} width={half * 2} height={depth} fill="#2f7fc1" stroke="none" />
    <path d={`M -60 ${y - 50} Q ${x - half - 260} ${y - 80} ${x - half} ${y} L ${x - half + depth * 0.7} ${y + depth} L ${x + half - depth * 0.7} ${y + depth} L ${x + half} ${y} Q ${x + half + 260} ${y - 90} 1980 ${y - 50} L 1980 1200 L -60 1200 Z`} fill="#e3c27a" />
    <path d={`M ${x - half + 4} ${y} L ${x + half - 4} ${y}`} stroke="#9fd0f2" strokeWidth={8} />
    {[[140, 60], [420, 200], [980, 230], [1400, 120], [1700, 240]].map(([dx, dy]) => <ellipse key={dx} cx={dx} cy={y + depth + dy * 0.6} rx={34} ry={13} fill="#cda55c" strokeWidth={3} />)}
  </g>
);

/** a fishing net hanging from a trawler at (x, y = waterline), seen through the water */
export const Net: React.FC<{ x: number; y: number; s?: number; sec?: number }> = ({ x, y, s = 1, sec = 0 }) => {
  const sway = 10 * Math.sin(sec * 1.3);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>
      <path d={`M 0 0 L ${-120 + sway} 190 M 0 0 L ${-330 + sway} 150`} fill="none" stroke="#e9dcb8" />
      <path d={`M ${-330 + sway} 150 L ${-120 + sway} 190 L ${-420 + sway * 1.6} 330 L ${-600 + sway * 1.6} 280 Z`} fill="#e9dcb8" fillOpacity={0.28} stroke="#e9dcb8" />
      {[0.2, 0.4, 0.6, 0.8].map((k) => <g key={k} stroke="#e9dcb8" strokeWidth={3}><line x1={-330 + 210 * k + sway} y1={150 + 40 * k} x2={-600 + 180 * k + sway * 1.6} y2={280 + 50 * k} /><line x1={-330 - 270 * k + sway} y1={150 + 130 * k} x2={-120 - 300 * k + sway} y2={190 + 140 * k} /></g>)}
      {[[-360, 226], [-440, 262], [-300, 236]].map(([fx, fy]) => <path key={fx} d={`M ${fx} ${fy} q 20 -16 42 0 l 14 -10 l 0 20 l -14 -10 q -22 16 -42 0 z`} fill="#c9d6de" strokeWidth={3} />)}
    </g>
  );
};
