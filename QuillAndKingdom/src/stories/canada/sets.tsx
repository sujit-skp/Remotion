// 002 Canada — the places. Each set fills 1920 × 1080; the ground line is at y ≈ 860–900 unless noted.
import React from "react";
import { TITLE } from "../../kit/ui";
import { Cloth, Flag, INK, S, type FlagKey } from "./props";

const R = (n: number) => { const v = Math.sin(n * 91.7) * 43758.5; return v - Math.floor(v); };
const W = { x: -60, width: 2040 };
export const Sky: React.FC<{ a: string; b: string; id: string }> = ({ a, b, id }) => <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs><rect {...W} y={-60} height={1200} fill={`url(#${id})`} /></g>;
export const Cloud: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 0.95 }) => <path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} fill="#fff" d="M -110 20 Q -130 -20 -80 -26 Q -64 -72 -10 -58 Q 26 -90 62 -50 Q 122 -50 112 0 Q 116 20 92 20 Z" />;
export const Water: React.FC<{ y: number; c?: string; l?: string; h?: number; sec?: number }> = ({ y, c = "#2f8fc8", l = "#a8dcf5", h = 1200, sec = 0 }) => <g><rect {...W} y={y} height={h} fill={c} />{Array.from({ length: 28 }, (_, i) => { const x = ((R(i) * 1980 + sec * 22) % 2040) - 60, q = y + 24 + R(i + 40) * Math.min(h - 40, 300); return <path key={i} d={`M ${x} ${q} q 22 -9 44 0 t 44 0`} fill="none" stroke={l} strokeWidth={5} strokeLinecap="round" />; })}</g>;
/** a pointed fir (snow = white caps) or a round maple (c) */
export const Fir: React.FC<{ x: number; y: number; s?: number; snow?: boolean; c?: string }> = ({ x, y, s = 1, snow, c = "#2f7a4a" }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...S}><rect x={-13} y={-50} width={26} height={50} fill="#7a5030" />{[0, 1, 2].map((i) => <path key={i} d={`M ${-96 + i * 20} ${-40 - i * 84} L 0 ${-190 - i * 84} L ${96 - i * 20} ${-40 - i * 84} Z`} fill={c} />)}{snow && [0, 1, 2].map((i) => <path key={i} d={`M -34 ${-140 - i * 84} L 0 ${-190 - i * 84} L 34 ${-140 - i * 84} Q 12 ${-128 - i * 84} 0 ${-142 - i * 84} Q -14 ${-126 - i * 84} -34 ${-140 - i * 84} Z`} fill="#fff" stroke="none" />)}</g>;
export const Maple: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#e2703a" }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...S}><path d="M -20 0 Q -10 -90 -14 -170 L 16 -170 Q 14 -90 26 0 Z" fill="#8a5a34" /><path d="M -130 -190 Q -170 -260 -100 -290 Q -90 -370 -10 -360 Q 60 -400 104 -330 Q 172 -310 142 -236 Q 150 -180 70 -178 Q 10 -150 -40 -176 Q -100 -160 -130 -190 Z" fill={c} /></g>;
export const Snow: React.FC<{ sec: number; n?: number; wind?: number }> = ({ sec, n = 90, wind = 260 }) => <g>{Array.from({ length: n }, (_, i) => { const x = ((R(i) * 2100 + sec * wind * (0.6 + R(i + 9))) % 2100) - 90, y = ((R(i + 50) * 1160 + sec * 230 * (0.6 + R(i + 5))) % 1160) - 40; return <circle key={i} cx={x} cy={y} r={3 + 5 * R(i + 3)} fill="#fff" opacity={0.9} />; })}</g>;
const Hills: React.FC<{ c: string; y?: number }> = ({ c, y = 640 }) => <path d={`M -60 ${y} Q 340 ${y - 130} 760 ${y - 20} Q 1200 ${y - 150} 1980 ${y - 10} L 1980 1200 L -60 1200 Z`} fill={c} {...S} />;

/** open country; `t` = summer | autumn | snow | wheat | dusk */
export const Country: React.FC<{ t?: "summer" | "autumn" | "snow" | "wheat" | "dusk"; id?: string; sec?: number; trees?: boolean; y?: number }> = ({ t = "summer", id = "cnC", sec = 0, trees = true, y = 860 }) => {
  const c = { summer: ["#5cbcec", "#dff5fb", "#8cc868", "#6fb452"], autumn: ["#6cb8e2", "#fdeecb", "#d8a24a", "#a8b04a"], snow: ["#7f9fc4", "#dfeaf5", "#c8d8ea", "#f4f8fd"], wheat: ["#58b6ea", "#fdf3cf", "#e8c25a", "#d9a838"], dusk: ["#3a3f7a", "#f2a56a", "#5a6a7a", "#4a6a4a"] }[t];
  return (
    <g>
      <Sky id={`${id}${t}`} a={c[0]} b={c[1]} /><Cloud x={300 + sec * 8} y={190} s={1.2} /><Cloud x={1400 + sec * 6} y={140} />
      <Hills c={c[2]} />
      {trees && [70, 200, 1700, 1840].map((x, i) => t === "autumn" ? <Maple key={x} x={x} y={760 + (i % 2) * 40} s={0.95} c={["#d8452e", "#e8842a", "#e2b03a", "#c8362c"][i]} /> : t === "wheat" ? null : <Fir key={x} x={x} y={770 + (i % 2) * 40} s={0.95} snow={t === "snow"} c={t === "dusk" ? "#2a4a4a" : undefined} />)}
      <rect {...W} y={y} height={400} fill={c[3]} {...S} />
      {t === "wheat" && Array.from({ length: 52 }, (_, i) => <g key={i} transform={`translate(${i * 38 - 10} ${y + 30 + 16 * R(i)}) rotate(${4 * Math.sin(sec * 1.4 + i * 0.5)})`}><path d="M 0 0 V -120" stroke="#b8862a" strokeWidth={6} /><path d="M 0 -170 Q 18 -140 0 -110 Q -18 -140 0 -170 Z" fill="#f2cf5a" stroke={INK} strokeWidth={3} /></g>)}
    </g>
  );
};
/** a panelled room; the floor starts at y 930 */
export const Room: React.FC<{ c?: string; c2?: string; floor?: string; win?: boolean }> = ({ c = "#4f7a6a", c2 = "#5a8876", floor = "#7a4a34", win }) => (
  <g><rect {...W} y={-60} height={1200} fill={c} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 170 - 40} y={-60} width={80} height={1000} fill={c2} />)}
    {win && [330, 1590].map((x) => <g key={x} {...S}><rect x={x - 120} y={210} width={240} height={360} fill="#bfe6f5" strokeWidth={9} /><path d={`M ${x} 210 V 570 M ${x - 120} 390 H ${x + 120}`} strokeWidth={7} /></g>)}
    <rect {...W} y={930} height={260} fill={floor} {...S} /></g>
);
export const Table: React.FC<{ y: number; x0?: number; x1?: number; c?: string; top?: string }> = ({ y, x0 = -60, x1 = 1980, c = "#8a4f2c", top = "#b0703e" }) => <g {...S}><rect x={x0 + 20} y={y + 40} width={x1 - x0 - 40} height={400} fill={c} /><rect x={x0} y={y - 24} width={x1 - x0} height={70} rx={8} fill={top} /></g>;
/** a hall of debate: tall columns, rows of benches; the floor starts at y 900; `flag` hangs on both sides */
export const Hall: React.FC<{ c?: string; flag?: FlagKey; bench?: string; dome?: boolean }> = ({ c = "#e8dcc0", flag, bench = "#8a4f2c", dome }) => (
  <g><rect {...W} y={-60} height={1200} fill={c} />
    {dome && <path d="M 560 170 Q 960 -60 1360 170 Z" fill="#cfe0ea" {...S} />}
    {[60, 420, 780, 1140, 1500, 1860].map((x) => <g key={x} {...S}><rect x={x - 40} y={170} width={80} height={640} fill="#fbf6e6" />{[-18, 0, 18].map((q) => <path key={q} d={`M ${x + q} 196 V 786`} strokeWidth={2.5} stroke="#c9bd9c" />)}<rect x={x - 58} y={130} width={116} height={44} fill="#fbf6e6" /><rect x={x - 58} y={800} width={116} height={40} fill="#fbf6e6" /></g>)}
    <rect {...W} y={80} height={54} fill="#d9c79c" {...S} />
    {[240, 1680].map((x) => <g key={x} {...S}><rect x={x - 76} y={270} width={152} height={300} fill="#a8d8ee" /><path d={`M ${x} 270 V 570 M ${x - 76} 420 H ${x + 76}`} strokeWidth={5} /></g>)}
    {flag && [600, 1320].map((x) => <g key={x} transform={`translate(${x - 95} 230)`}><Cloth k={flag} h={110} /></g>)}
    <rect {...W} y={830} height={90} fill={bench} {...S} />{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M ${i * 160} 834 V 916`} stroke={INK} strokeWidth={4} />)}
    <rect {...W} y={915} height={300} fill="#a8794a" {...S} /></g>
);
/** the cliff and walls of Quebec City, winter 1775; the plain in front starts at y 880 */
export const QuebecWalls: React.FC<{ night?: boolean; sec?: number }> = ({ night, sec = 0 }) => {
  const st = night ? "#4a5a7a" : "#b8b0a4", sn = night ? "#9fb4d8" : "#f4f8fd";
  return (
    <g><Sky id={night ? "cnQn" : "cnQ"} a={night ? "#101a3a" : "#8fb4d8"} b={night ? "#3a4f86" : "#e8f0f8"} />
      <path d="M -60 760 L 300 720 L 520 470 L 1980 420 L 1980 1200 L -60 1200 Z" fill={night ? "#36456a" : "#8f8a86"} {...S} /><path d="M 520 470 L 480 620 M 700 470 L 660 700 M 960 460 L 930 720 M 1240 450 L 1220 720 M 1520 440 L 1510 700" stroke={INK} strokeWidth={4} opacity={0.5} fill="none" />
      {[[640, 130], [900, 190], [1170, 150], [1460, 210]].map(([x, h], i) => <g key={x} {...S}><rect x={x} y={360 - h + 60} width={170} height={h} fill={["#d8c4a0", "#c8b090"][i % 2]} /><path d={`M ${x - 14} ${360 - h + 60} L ${x + 85} ${360 - h - 30} L ${x + 184} ${360 - h + 60} Z`} fill={sn} />{[30, 100].map((q) => <rect key={q} x={x + q} y={360 - h + 86} width={34} height={42} fill="#ffe28a" strokeWidth={4} />)}</g>)}
      <g {...S}><path d="M 1010 120 L 1040 20 L 1070 120 Z" fill={sn} /><rect x={1012} y={120} width={56} height={190} fill="#d8c4a0" /></g>
      <g {...S}><path d="M 500 480 V 340 H 540 V 370 H 590 V 340 H 640 V 370 H 690 V 340 H 740 V 370 H 790 V 340 H 840 V 370 H 890 V 340 H 940 V 370 H 990 V 340 H 1040 V 370 H 1090 V 340 H 1140 V 370 H 1190 V 340 H 1240 V 370 H 1290 V 340 H 1340 V 370 H 1390 V 340 H 1440 V 370 H 1490 V 340 H 1540 V 370 H 1590 V 340 H 1640 V 370 H 1690 V 340 H 1740 V 370 H 1790 V 340 H 1980 V 480 Z" fill={st} /></g>
      <Flag x={1300} y={344} k="gb1774" h={82} pole={210} sec={sec} />
      <path d="M -60 860 Q 500 800 960 860 Q 1500 810 1980 860 L 1980 1200 L -60 1200 Z" fill={sn} {...S} /></g>
  );
};
/** a river between two countries; left bank and right bank with their own flags; ground at y ≈ 900 on both sides */
export const River: React.FC<{ sec: number; l?: FlagKey; r?: FlagKey; t?: "day" | "dawn" | "night"; falls?: boolean }> = ({ sec, l = "us15", r = "gb", t = "day", falls }) => {
  const c = { day: ["#5cbcec", "#dff5fb", "#3f9ad0", "#7fbf5a"], dawn: ["#4a5aa0", "#fbc08a", "#5a86b8", "#6a9a5a"], night: ["#0f1a3c", "#34508a", "#27477f", "#3a6a4a"] }[t];
  return (
    <g><Sky id={`cnR${t}`} a={c[0]} b={c[1]} />{t === "night" ? Array.from({ length: 50 }, (_, i) => <circle key={i} cx={R(i) * 1920} cy={R(i + 70) * 420} r={2 + 2 * R(i + 4)} fill="#fff" />) : <Cloud x={960 + sec * 10} y={170} s={1.2} />}
      <Hills c={t === "night" ? "#24425a" : "#6fa85a"} y={620} />
      <Water y={640} c={c[2]} l={t === "night" ? "#6f93d0" : "#bfe6f5"} sec={sec} />
      {falls && <g><path d="M 1180 640 Q 1400 620 1980 640 L 1980 900 L 1180 900 Z" fill="#dff2fb" {...S} />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${1200 + i * 50} 646 V 890`} stroke="#9fd0ea" strokeWidth={9} strokeDasharray="60 34" strokeDashoffset={-sec * 260 - i * 30} />)}<g opacity={0.9}>{[1220, 1400, 1580, 1760, 1900].map((x, i) => <Cloud key={x} x={x} y={900 + 10 * Math.sin(sec * 2 + i)} s={1.3} />)}</g></g>}
      <path d="M -60 760 Q 260 730 470 800 Q 620 860 640 1200 L -60 1200 Z" fill={c[3]} {...S} />
      {!falls && <path d="M 1980 760 Q 1660 730 1450 800 Q 1300 860 1280 1200 L 1980 1200 Z" fill={c[3]} {...S} />}
      <Fir x={60} y={800} s={0.9} /><Flag x={300} y={800} k={l} h={96} pole={540} sec={sec} />
      {!falls && <><Fir x={1870} y={800} s={0.9} /><Flag x={1620} y={800} k={r} h={96} pole={540} sec={sec + 1} flip /></>}
    </g>
  );
};
/** a log fort; `white` 0→1 raises the bedsheet where the flag was; ground at y 860 */
export const Fort: React.FC<{ sec: number; white?: number; k?: FlagKey; id?: string }> = ({ sec, white = 0, k = "us15", id = "cnF" }) => (
  <g><Sky id={id} a="#5cbcec" b="#dff5fb" /><Cloud x={360 + sec * 8} y={170} s={1.2} /><Hills c="#8cc868" />
    <g {...S}><rect x={560} y={470} width={280} height={260} fill="#c9a068" /><path d="M 530 474 L 700 370 L 870 474 Z" fill="#8a5a34" /><rect x={1080} y={470} width={280} height={260} fill="#c9a068" /><path d="M 1050 474 L 1220 370 L 1390 474 Z" fill="#8a5a34" />{[610, 730, 1130, 1250].map((x) => <rect key={x} x={x} y={540} width={56} height={60} fill="#5a7a8a" strokeWidth={4} />)}</g>
    {white < 1 && <g transform={`translate(0 ${white * 300})`} opacity={1 - white}><Flag x={960} y={700} k={k} h={120} pole={480} sec={sec} /></g>}
    {white > 0 && <g><line x1={960} y1={700} x2={960} y2={220} {...S} strokeWidth={11} /><path transform={`translate(966 ${700 - 470 * white}) skewY(${3 * Math.sin(sec * 2.4)})`} d="M 0 0 H 230 Q 220 70 232 130 H 0 Z" fill="#fff" {...S} /></g>}
    <g {...S}>{Array.from({ length: 27 }, (_, i) => <path key={i} d={`M ${270 + i * 52} 860 V 640 L ${296 + i * 52} 604 L ${322 + i * 52} 640 V 860 Z`} fill={i % 2 ? "#a87a48" : "#b98a55"} strokeWidth={4} />)}</g>
    <rect {...W} y={850} height={400} fill="#7fbf5a" {...S} /></g>
);
/** the stone windmill at Prescott; ground at y 880 */
export const Windmill: React.FC<{ sec: number; x?: number; s?: number; smoke?: boolean; bare?: boolean; k?: FlagKey }> = ({ sec, x = 1180, s = 1, smoke, bare }) => (
  <g>{!bare && <><Sky id="cnW" a="#7fa8c8" b="#f3e6cf" /><Cloud x={300 + sec * 10} y={170} s={1.3} /><Cloud x={1650} y={220} /><Water y={600} c="#4f8fb8" sec={sec} /><path d="M -60 700 Q 500 650 1000 690 Q 1500 650 1980 700 L 1980 1200 L -60 1200 Z" fill="#a8a05a" {...S} /></>}
    <g transform={`translate(${x} 800) scale(${s})`} {...S}>
      <path d="M -130 0 L -100 -470 H 100 L 130 0 Z" fill="#d9d0bc" />{[[-70, -60], [20, -110], [-50, -200], [40, -260], [-30, -330], [50, -400], [-60, -420]].map(([a, b]) => <path key={`${a}${b}`} d={`M ${a} ${b} h 46 v 24 h -46 Z`} fill="none" strokeWidth={3} stroke="#8a8070" />)}
      <path d="M -112 -470 Q 0 -590 112 -470 Z" fill="#8a5a34" /><path d="M -36 0 V -90 Q 0 -124 36 -90 V 0 Z" fill="#5a3a22" />{[-250, -370].map((q) => <rect key={q} x={-20} y={q} width={40} height={56} fill="#3a4a5a" strokeWidth={4} />)}
      <g transform={`translate(0 -500) rotate(${sec * 16})`}>{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><line y2={-270} strokeWidth={10} stroke="#5a3a22" /><path d="M 8 -70 H 62 V -262 H 8 Z" fill="#f7edd4" strokeWidth={4} /><path d="M 8 -118 H 62 M 8 -166 H 62 M 8 -214 H 62" strokeWidth={3} /></g>)}<circle r={16} fill="#5a3a22" /></g>
      {smoke && <g stroke="none">{[[-20, -230], [20, -350], [-60, -30]].map(([a, b], i) => <Cloud key={i} x={a + 60} y={b + 10 * Math.sin(sec * 3 + i)} s={0.55 + 0.1 * Math.sin(sec * 4 + i * 2)} o={0.85} />)}</g>}
    </g></g>
);
/** a limestone town street (Kingston, 1838); ground at y 860 */
export const Town: React.FC<{ sec?: number; snow?: boolean; sign?: string }> = ({ sec = 0, snow, sign }) => (
  <g><Sky id={snow ? "cnTs" : "cnT"} a={snow ? "#8fa8c8" : "#5cbcec"} b="#e8f0f8" /><Cloud x={500 + sec * 8} y={130} />
    {[0, 1, 2, 3, 4].map((i) => { const x = -50 + i * 410, h = [430, 520, 400, 500, 450][i]; return <g key={i} transform={`translate(${x} 860)`} {...S}><rect y={-h} width={396} height={h} fill={["#cfc8b8", "#dcd2bc", "#c4beb0", "#d8d0c0", "#cbc2ae"][i]} /><path d={`M -14 ${-h} L 198 ${-h - 110} L 410 ${-h} Z`} fill={snow ? "#fff" : ["#5a6470", "#7a4a3a"][i % 2]} />{[60, 170, 280].map((q) => <g key={q}><rect x={q} y={-h + 50} width={62} height={92} fill="#5f86a0" strokeWidth={4} /><path d={`M ${q + 31} ${-h + 50} V ${-h + 142} M ${q} ${-h + 96} H ${q + 62}`} strokeWidth={3} /></g>)}<rect x={150} y={-150} width={92} height={150} fill="#6a3f2a" /><rect x={46} y={-150} width={70} height={84} fill="#5f86a0" strokeWidth={4} /><rect x={276} y={-150} width={70} height={84} fill="#5f86a0" strokeWidth={4} /></g>; })}
    {sign && <g transform="translate(960 330)" {...S}><rect x={-sign.length * 17 - 30} y={-40} width={sign.length * 34 + 60} height={74} rx={8} fill="#26304a" /><text y={13} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={42} fill="#f7e8c6" stroke="none">{sign}</text></g>}
    <rect {...W} y={860} height={400} fill={snow ? "#eef3fa" : "#c9b48c"} {...S} /></g>
);
/** a courtroom: the bench at the back (its top at y 560), the rail in front at y 900 */
export const Court: React.FC<{ flag?: FlagKey }> = ({ flag = "gb" }) => (
  <g><rect {...W} y={-60} height={1200} fill="#5a4a6a" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 230 - 40} y={60} width={180} height={420} rx={8} fill="#675578" {...S} strokeWidth={4} />)}
    <g transform="translate(850 110)"><Cloth k={flag} h={110} /></g><rect x={560} y={560} width={800} height={330} fill="#7a4a28" {...S} /><rect x={530} y={530} width={860} height={50} rx={8} fill="#a8693c" {...S} />{[640, 850, 1060].map((x) => <rect key={x} x={x} y={620} width={170} height={210} rx={8} fill="#8a5a34" {...S} strokeWidth={4} />)}
    <rect {...W} y={880} height={320} fill="#8a6a4a" {...S} /></g>
);
/** a potato farm on San Juan Island: sea, cabin, fence; ground at y 850 */
export const Farm: React.FC<{ sec: number }> = ({ sec }) => (
  <g><Sky id="cnP" a="#5cbcec" b="#e8f8f0" /><Cloud x={500 + sec * 9} y={150} s={1.1} /><Cloud x={1500} y={190} /><path d="M -60 480 Q 400 390 800 470 Q 1300 380 1980 470 L 1980 620 L -60 620 Z" fill="#7fa8b8" {...S} strokeWidth={4} /><Water y={560} c="#3f9ad0" sec={sec} h={200} /><path d="M -60 690 Q 600 630 1200 680 Q 1600 640 1980 690 L 1980 1200 L -60 1200 Z" fill="#8cc868" {...S} />
    <g transform="translate(250 760)" {...S}><rect x={-150} y={-190} width={300} height={190} fill="#a87a48" />{[-150, -110, -70, -30].map((q) => <path key={q} d={`M -150 ${q} H 150`} strokeWidth={4} />)}<path d="M -180 -186 L 0 -300 L 180 -186 Z" fill="#7a5030" /><rect x={-34} y={-120} width={68} height={120} fill="#5a3a22" /><rect x={66} y={-280} width={40} height={80} fill="#8a8a8a" /></g>
    <Fir x={1770} y={740} s={1.1} /><Fir x={1880} y={760} s={0.9} /><rect {...W} y={850} height={400} fill="#8a5f3c" {...S} />{[0, 1, 2].map((r) => <path key={r} d={`M -60 ${910 + r * 66} H 1980`} stroke="#6a4428" strokeWidth={9} />)}</g>
);
/** a sea with room for ships; waterline ≈ y 760 */
export const Sea: React.FC<{ sec: number; id?: string; land?: boolean }> = ({ sec, id = "cnS", land = true }) => <g><Sky id={id} a="#5cbcec" b="#e8f8fb" /><Cloud x={300 + sec * 10} y={170} s={1.2} /><Cloud x={1500 + sec * 6} y={220} />{land && <path d="M -60 560 Q 400 440 860 540 Q 1400 420 1980 550 L 1980 700 L -60 700 Z" fill="#6fa85a" {...S} strokeWidth={4} />}<Water y={640} sec={sec} /></g>;
/** the desk the film's papers lie on (top at y 700), a warm study */
export const Desk: React.FC<{ children?: React.ReactNode; c?: string }> = ({ children, c = "#7a3a3a" }) => <g><rect {...W} y={-60} height={1200} fill={c} />{Array.from({ length: 5 }, (_, i) => <rect key={i} x={40 + i * 380} y={40} width={330} height={560} rx={8} fill="#8a4646" {...S} strokeWidth={4} />)}<rect {...W} y={700} height={500} fill="#a8693c" {...S} /><rect {...W} y={700} height={34} fill="#c4824e" {...S} />{children}</g>;
/** a table top seen from above, for laying letters and maps on */
export const Top: React.FC<{ c?: string }> = ({ c = "#8a5230" }) => <g><rect {...W} y={-60} height={1200} fill={c} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M -60 ${i * 140 + 20} H 1980`} stroke="#74421f" strokeWidth={6} />)}</g>;
/** an ice rink with a crowd behind the boards; ice starts at y 720 */
export const Rink: React.FC<{ sec: number }> = ({ sec }) => <g><rect {...W} y={-60} height={1200} fill="#26304a" />{Array.from({ length: 96 }, (_, i) => { const r = Math.floor(i / 24), x = (i % 24) * 84 + (r % 2) * 42, b = 6 * Math.sin(sec * 7 + i * 1.7); return <g key={i} transform={`translate(${x} ${250 + r * 92 + b})`}><path d="M -34 60 Q -34 14 0 14 Q 34 14 34 60 Z" fill={["#d32f2f", "#fbfaf6", "#b8332a", "#4a5a7a"][(i * 7) % 4]} {...S} strokeWidth={3} /><circle cy={-10} r={25} fill="#fff" {...S} strokeWidth={3} /></g>; })}<rect {...W} y={600} height={130} fill="#fbfaf6" {...S} /><path d="M -60 706 H 1980" stroke="#f0c23a" strokeWidth={14} /><rect {...W} y={730} height={470} fill="#e8f4fb" {...S} /><path d="M 960 730 V 1140" stroke="#d32f2f" strokeWidth={18} /><circle cx={960} cy={960} r={150} fill="none" stroke="#26508f" strokeWidth={9} /></g>;
/** a stage with two flags for speeches; floor at y 880 */
export const Podium: React.FC<{ l: FlagKey; r?: FlagKey; c?: string; sec?: number }> = ({ l, r, c = "#26406a", sec = 0 }) => <g><rect {...W} y={-60} height={1200} fill={c} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 150 - 40} -60 Q ${i * 150 + 20 + 6 * Math.sin(sec + i)} 400 ${i * 150 - 40} 900`} stroke="#000" strokeOpacity={0.16} strokeWidth={34} fill="none" />)}<Flag x={190} y={880} k={l} h={170} pole={760} sec={sec} />{r && <Flag x={1500} y={880} k={r} h={170} pole={760} sec={sec + 1} />}<rect {...W} y={880} height={320} fill="#8a5a3a" {...S} /></g>;
/** the Peace Arch: white, two flags on top, open iron gates; lawn at y 840 */
export const Arch: React.FC<{ sec: number; l?: string; r?: string; s?: number; x?: number }> = ({ sec, l, r, s = 1, x = 960 }) => (
  <g><Sky id="cnA" a="#4fb6ec" b="#e6f7fd" /><Cloud x={260 + sec * 9} y={170} s={1.2} /><Cloud x={1650 + sec * 5} y={240} /><Water y={650} c="#4f9ac8" sec={sec} h={200} /><path d="M -60 740 Q 960 690 1980 740 L 1980 1200 L -60 1200 Z" fill="#7fc45a" {...S} />
    <g transform={`translate(${x} 850) scale(${s})`} {...S}>
      <Flag x={-150} y={-560} k="us" h={74} pole={170} sec={sec} /><Flag x={150} y={-560} k="ca" h={74} pole={170} sec={sec + 1} />
      <path d="M -270 0 V -500 H 270 V 0 H 120 V -270 Q 120 -390 0 -390 Q -120 -390 -120 -270 V 0 Z" fill="#fdfcf6" /><rect x={-300} y={-560} width={600} height={64} fill="#fdfcf6" /><path d="M -270 -440 H 270" strokeWidth={3} stroke="#b8b0a0" />
      <path d="M -270 -30 H -120 M 120 -30 H 270 M -240 -30 V -420 M -150 -30 V -420 M 150 -30 V -420 M 240 -30 V -420" strokeWidth={3} stroke="#c9c2b0" />{[-1, 1].map((q) => <g key={q}><path d={`M ${q * 120} -6 V -200 L ${q * 70} -180 V 6 Z`} fill="none" stroke="#4a5058" strokeWidth={5} /><path d={`M ${q * 100} -4 V -192 M ${q * 85} 2 V -186`} stroke="#4a5058" strokeWidth={4} /></g>)}
      {(l || r) && <text y={-516} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={25} fill={INK} stroke="none">{l ?? r}</text>}
    </g></g>
);
/** a modern city hall square for elections and news; ground at y 860 */
export const City: React.FC<{ sec: number; k?: FlagKey; parl?: boolean }> = ({ sec, k = "ca", parl = true }) => (
  <g><Sky id="cnCy" a="#4fb6ec" b="#e6f7fd" /><Cloud x={280 + sec * 8} y={150} /><Cloud x={1600} y={200} s={1.2} />
    {parl && <g transform="translate(960 800) scale(0.84)" {...S}><rect x={-620} y={-230} width={1240} height={230} fill="#c9b48c" />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${-590 + i * 88} -40 V -150 Q ${-568 + i * 88} -190 ${-546 + i * 88} -150 V -40 Z`} fill="#5f7a8a" strokeWidth={4} />)}<path d="M -640 -230 L -600 -310 H 600 L 640 -230 Z" fill="#4f8a72" /><rect x={-70} y={-520} width={140} height={520} fill="#d8c49a" /><path d="M -80 -520 L 0 -690 L 80 -520 Z" fill="#4f8a72" /><circle cy={-440} r={42} fill="#fdfcf6" /><path d="M 0 -440 V -468 M 0 -440 H 20" strokeWidth={5} /><path d="M -40 0 V -110 Q 0 -160 40 -110 V 0 Z" fill="#5a3a22" /></g>}
    {parl && <Flag x={960} y={224} k={k} h={56} pole={86} sec={sec} />}
    <rect {...W} y={800} height={400} fill="#8cc868" {...S} /><path d="M 700 800 H 1220 L 1500 1200 H 420 Z" fill="#dcd2bc" {...S} /></g>
);
