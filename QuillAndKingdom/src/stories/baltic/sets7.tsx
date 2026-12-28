// 16 Baltic Fleet — places and props for parts 15–17: the naval hospital at Sasebo, a Tokyo street, the pier at
// Portsmouth, the courtroom, a railway yard on strike, the Nobel medal, Politovsky's printed book.
import React from "react";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";
import { INK } from "./ships";

const S = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** a light hospital ward: big windows, a second bed at the back; floor from y = 860 */
export const Ward: React.FC = () => (
  <g {...S}>
    <rect x={-60} y={-60} width={2040} height={930} fill="#d8ece6" />
    <rect x={-60} y={560} width={2040} height={300} fill="#a9d0c4" /><rect x={-60} y={552} width={2040} height={14} fill="#fbfaf6" />
    {[330, 960, 1590].map((x) => (
      <g key={x}>
        <rect x={x - 130} y={150} width={260} height={340} fill="#fbfaf6" /><rect x={x - 112} y={168} width={224} height={304} fill="#a9d6f2" strokeWidth={4} />
        <path d={`M ${x - 112} 472 L ${x - 112} 410 Q ${x - 40} 360 ${x + 20} 400 Q ${x + 70} 370 ${x + 112} 400 L ${x + 112} 472 Z`} fill="#5fa86a" strokeWidth={4} />
        <path d={`M ${x} 168 L ${x} 472 M ${x - 112} 320 L ${x + 112} 320`} strokeWidth={6} />
      </g>
    ))}
    <rect x={-60} y={860} width={2040} height={340} fill="#c9a06a" />
    {Array.from({ length: 5 }, (_, i) => <line key={i} x1={-60} y1={900 + i * 44} x2={1980} y2={900 + i * 44} stroke="#a8804e" strokeWidth={4} />)}
  </g>
);
/** an iron bed, pillow at the left; the patient lies on it: mattress top at y, 760 wide */
export const Bed: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} {...S}>
    <path d="M 0 -150 L 0 190 M 760 -90 L 760 190" strokeWidth={18} /><path d="M 0 -150 L 0 190 M 760 -90 L 760 190" stroke="#e8e4da" strokeWidth={8} />
    <rect x={8} y={40} width={744} height={40} rx={8} fill="#8a9098" /><rect x={8} y={0} width={744} height={50} rx={18} fill="#fbfaf6" />
    <rect x={20} y={-46} width={190} height={62} rx={26} fill="#fbfaf6" />
  </g>
);

/** a Tokyo street of 1905: two-storey wooden shops with tiled roofs and paper lanterns; ground from y */
export const TokyoStreet: React.FC<{ y?: number; sec?: number; night?: boolean; lanterns?: boolean }> = ({ y = 860, sec = 0, night = false, lanterns = true }) => (
  <g {...S}>
    <rect x={-60} y={-60} width={2040} height={y + 60} fill={night ? "#26335e" : "#8fcdf0"} stroke="none" />
    {!night && <path d={`M 700 ${y - 300} L 960 ${y - 620} Q 1000 ${y - 650} 1040 ${y - 620} L 1300 ${y - 300} Z M 868 ${y - 507} L 910 ${y - 480} L 950 ${y - 520} L 1000 ${y - 480} L 1050 ${y - 520} L 1090 ${y - 480} L 1132 ${y - 507}`} fill="#7f9fc8" strokeWidth={4} />}
    {[[-40, 430], [410, 330], [1240, 330], [1590, 430]].map(([x, w], i) => (
      <g key={x}>
        <rect x={x} y={y - 420} width={w} height={420} fill={night ? "#5a3f34" : i % 2 ? "#b07a4a" : "#9a6440"} />
        <path d={`M ${x - 34} ${y - 410} L ${x + 26} ${y - 500} L ${x + w - 26} ${y - 500} L ${x + w + 34} ${y - 410} Z`} fill="#4a5a6e" />
        <path d={`M ${x - 26} ${y - 196} L ${x + 14} ${y - 246} L ${x + w - 14} ${y - 246} L ${x + w + 26} ${y - 196} Z`} fill="#4a5a6e" />
        {Array.from({ length: Math.floor(w / 82) }, (_, k) => <rect key={k} x={x + 26 + k * 80} y={y - 372} width={56} height={88} fill={night ? "#ffd77a" : "#f7eeda"} strokeWidth={4} />)}
        <rect x={x + 26} y={y - 168} width={w - 52} height={168} fill={night ? "#e8b45a" : "#f3e4c2"} strokeWidth={4} />
        {Array.from({ length: 4 }, (_, k) => <line key={k} x1={x + 26 + ((w - 52) * (k + 1)) / 5} y1={y - 168} x2={x + 26 + ((w - 52) * (k + 1)) / 5} y2={y} strokeWidth={4} />)}
      </g>
    ))}
    <rect x={-60} y={y} width={2040} height={1200 - y} fill={night ? "#5a5046" : "#d8c090"} />
    {lanterns && Array.from({ length: 11 }, (_, i) => { const lx = 60 + i * 180, ly = 250 + 46 * Math.sin((i / 10) * Math.PI); return <g key={i}><line x1={lx - 90} y1={ly - 40 - 5} x2={lx + 90} y2={ly - 40 + 5} strokeWidth={4} /><g transform={`translate(${lx} ${ly}) rotate(${5 * Math.sin(sec * 2 + i)})`}><ellipse rx={30} ry={38} fill={i % 2 ? "#fbfaf6" : "#dc3b33"} />{i % 2 === 1 && <circle r={14} fill="#dc3b33" stroke="none" />}<rect x={-14} y={-46} width={28} height={12} fill={INK} /><rect x={-14} y={34} width={28} height={10} fill={INK} /></g></g>; })}
  </g>
);
/** a flame, base at (x, y) */
export const Fire: React.FC<{ x: number; y: number; s?: number; sec?: number }> = ({ x, y, s = 1, sec = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * (1 + 0.1 * Math.sin(sec * 9 + x))})`} {...S} strokeWidth={4}>
    <path d={`M -70 0 Q -96 -80 -40 -130 Q -44 -84 -18 -92 Q -34 -170 ${20 + 8 * Math.sin(sec * 7)} -220 Q 14 -150 46 -120 Q 54 -150 48 -166 Q 104 -90 70 0 Z`} fill="#ff8a2a" />
    <path d="M -34 0 Q -50 -50 -10 -90 Q 0 -120 14 -124 Q 10 -80 34 -60 Q 48 -30 34 0 Z" fill="#ffd84a" stroke="none" />
  </g>
);
/** a small wooden police box (koban) with a pointed roof, floor at y */
export const PoliceBox: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-90} y={-270} width={180} height={270} fill="#e9e2cf" /><rect x={-44} y={-190} width={88} height={190} fill="#4a5a6e" /><path d="M -124 -262 L 0 -370 L 124 -262 Z" fill="#8a3a30" />
    <circle cy={-226} r={16} fill="#dc3b33" strokeWidth={4} />
  </g>
);

/** a courtroom: panelled wall, the judges' long desk at the back (judges stand behind it: draw them between Court and
 *  CourtDesk); floor from y = 880 */
export const Court: React.FC = () => (
  <g {...S}>
    <rect x={-60} y={-60} width={2040} height={950} fill="#a83a34" />
    {[20, 330, 1360, 1670].map((x) => <rect key={x} x={x} y={70} width={250} height={560} rx={6} fill="#b84a42" stroke="#e3b54a" strokeWidth={7} />)}
    <path d="M 700 -60 L 700 520 Q 800 400 800 -60 Z M 1240 -60 L 1240 520 Q 1140 400 1140 -60 Z" fill="#2a4a8a" />
    <rect x={-60} y={880} width={2040} height={320} fill="#8a5f36" />
  </g>
);
export const CourtDesk: React.FC = () => (
  <g {...S}>
    <rect x={560} y={610} width={820} height={230} fill="#7a4c2a" /><rect x={530} y={584} width={880} height={36} rx={6} fill="#a8733f" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={590 + i * 196} y={646} width={170} height={160} fill="none" stroke="#5a3820" />)}
    {[700, 960, 1190].map((x) => <path key={x} d={`M ${x} 584 l 10 -18 l 90 0 l 8 18 Z`} fill="#fbfaf6" strokeWidth={3} />)}
  </g>
);
/** the rail of the accused, in front of a figure at x (floor y) */
export const Dock: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} {...S}><rect x={-190} y={-170} width={380} height={24} rx={8} fill="#a8733f" />{Array.from({ length: 7 }, (_, i) => <rect key={i} x={-176 + i * 55} y={-146} width={22} height={146} fill="#8a5a32" />)}<rect x={-190} y={-14} width={380} height={24} fill="#7a4c2a" /></g>
);

/** a goods yard: signal, sheds, two tracks; rails at y */
export const RailYard: React.FC<{ y?: number }> = ({ y = 800 }) => (
  <g {...S}>
    <rect x={-60} y={-60} width={2040} height={y + 60} fill="#a9bfd0" stroke="none" />
    <path d={`M -60 ${y - 60} Q 300 ${y - 200} 700 ${y - 100} Q 1200 ${y - 220} 1980 ${y - 90} L 1980 ${y} L -60 ${y} Z`} fill="#a8945a" />
    <rect x={1380} y={y - 330} width={520} height={330} fill="#a85a44" /><path d={`M 1340 ${y - 320} L 1640 ${y - 450} L 1940 ${y - 320} Z`} fill="#5a4a44" />{[1440, 1590, 1740].map((x) => <rect key={x} x={x} y={y - 240} width={90} height={110} fill="#cfe0ea" />)}
    <rect x={-60} y={y} width={2040} height={1200 - y} fill="#b8a27a" />
    {Array.from({ length: 24 }, (_, i) => <rect key={i} x={-50 + i * 86} y={y + 6} width={44} height={20} fill="#6e4a2a" strokeWidth={3} />)}
    <line x1={-60} y1={y + 4} x2={1980} y2={y + 4} strokeWidth={10} />
    <line x1={1240} y1={y} x2={1240} y2={y - 420} strokeWidth={14} /><rect x={1240} y={y - 420} width={150} height={30} fill="#dc3b33" />
  </g>
);

/** the Nobel medal: a gold disc on a ribbonless stand-free glow, plain laurel ring (no portrait drawn) */
export const Medal: React.FC<{ x: number; y: number; r?: number; sec?: number }> = ({ x, y, r = 150, sec = 0 }) => (
  <g transform={`translate(${x} ${y})`} {...S}>
    <circle r={r * 1.5 + 8 * Math.sin(sec * 3)} fill="#ffe9a8" opacity={0.4} stroke="none" />
    <circle r={r} fill="#e3b54a" /><circle r={r * 0.86} fill="#f7d36a" strokeWidth={4} />
    {Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * Math.PI * 2; return <ellipse key={i} cx={Math.cos(a) * r * 0.68} cy={Math.sin(a) * r * 0.68} rx={r * 0.13} ry={r * 0.055} transform={`rotate(${(a * 180) / Math.PI + 60} ${Math.cos(a) * r * 0.68} ${Math.sin(a) * r * 0.68})`} fill="#c9962e" strokeWidth={3} />; })}
    <text y={-4} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={r * 0.19} fill={INK} stroke="none">PEACE</text><text y={r * 0.3} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={r * 0.27} fill={INK} stroke="none">1906</text>
  </g>
);

/** a printed book standing open to the viewer: cover with its title */
export const Book: React.FC<{ x: number; y: number; s?: number; lines: string[]; sub?: string }> = ({ x, y, s = 1, lines, sub }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <path d="M 210 -300 L 250 -270 L 250 310 L 210 290 Z" fill="#f4ead0" /><rect x={-210} y={-300} width={420} height={590} rx={8} fill="#1f3a5f" /><rect x={-184} y={-274} width={368} height={538} fill="none" stroke={P.gold} strokeWidth={6} />
    {lines.map((l, i) => <text key={l} y={-150 + i * 62} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={P.goldLight} stroke="none">{l}</text>)}
    {sub && <text y={220} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={P.goldLight} stroke="none">{sub}</text>}
    <path d="M -110 110 L 110 110 L 92 146 L -92 146 Z M -44 110 L -44 60 L -14 60 L -14 110 M 26 110 L 26 60 L 56 60 L 56 110" fill={P.gold} strokeWidth={4} />
  </g>
);
