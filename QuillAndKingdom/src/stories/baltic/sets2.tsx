// 16 Baltic Fleet — props and places added while building the parts (after the approved look sheet, same style).
import React from "react";
import type { Ctx } from "../../kit/film";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";
import { INK, Stage, Tag, ramp } from "./draw";

const S = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** a small brown monkey sitting at (x, y); `hat` = it has stolen a sailor's cap */
export const Monkey: React.FC<{ x: number; y: number; s?: number; sec?: number; hat?: boolean }> = ({ x, y, s = 1, sec = 0, hat = false }) => {
  const a = Math.sin(sec * 5) * 16;
  return (
    <g transform={`translate(${x} ${y + Math.abs(Math.sin(sec * 3)) * -10}) scale(${s})`} {...S}>
      <path d="M 44 -30 Q 120 -20 112 -90 Q 104 -130 76 -112" fill="none" strokeWidth={17} />
      <path d="M 44 -30 Q 120 -20 112 -90 Q 104 -130 76 -112" fill="none" stroke="#8a5a34" strokeWidth={9} />
      <g transform={`rotate(${-20 + a} -40 -90)`}><path d="M -40 -90 Q -90 -110 -96 -160" fill="none" strokeWidth={21} /><path d="M -40 -90 Q -90 -110 -96 -160" fill="none" stroke="#8a5a34" strokeWidth={12} /></g>
      <ellipse cx={0} cy={-56} rx={52} ry={60} fill="#8a5a34" />
      <ellipse cx={0} cy={-46} rx={30} ry={38} fill="#e3b98a" strokeWidth={3} />
      <path d="M -40 -4 Q -60 6 -70 -6 M 40 -4 Q 60 6 70 -6" fill="none" strokeWidth={16} />
      <circle cx={-54} cy={-146} r={19} fill="#e3b98a" />
      <circle cx={54} cy={-146} r={19} fill="#e3b98a" />
      <circle cx={0} cy={-146} r={54} fill="#8a5a34" />
      <path d="M -36 -150 Q -30 -180 0 -168 Q 30 -180 36 -150 Q 40 -106 0 -104 Q -40 -106 -36 -150 Z" fill="#f0cfa4" strokeWidth={3} />
      <circle cx={-14} cy={-146} r={6} fill={INK} stroke="none" />
      <circle cx={14} cy={-146} r={6} fill={INK} stroke="none" />
      <path d="M -16 -122 Q 0 -108 16 -122" fill="none" strokeWidth={4} />
      <g transform={`rotate(${20 - a} 40 -90)`}><path d="M 40 -90 Q 84 -104 92 -150" fill="none" strokeWidth={21} /><path d="M 40 -90 Q 84 -104 92 -150" fill="none" stroke="#8a5a34" strokeWidth={12} /></g>
      {hat && (
        <g transform="translate(0 -196) rotate(-6)">
          <path d="M -62 0 Q -70 -40 0 -42 Q 70 -40 62 0 Z" fill="#fbfaf6" />
          <path d="M -60 -4 Q 0 -14 60 -4 L 60 14 Q 0 4 -60 14 Z" fill="#141414" strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

/** one little ship of a tally board: `st` 0 afloat, 1 sunk, 2 captured (white flag), 3 interned (chain), 4 escaped (gold) */
export const MiniShip: React.FC<{ x: number; y: number; s?: number; st?: number; k?: number }> = ({ x, y, s = 1, st = 0, k = 1 }) => {
  const c = st === 1 ? "#7d8790" : st === 4 ? P.gold : st === 3 ? "#6a8a5a" : st === 2 ? "#fbfaf6" : "#26262c";
  const sunk = st === 1 ? k : 0;
  return (
    <g transform={`translate(${x} ${y + sunk * 20 * s}) scale(${s}) rotate(${sunk * 24})`} opacity={1 - sunk * 0.45} {...S} strokeWidth={4}>
      <rect x={-20} y={-44} width={12} height={28} fill={st === 0 ? "#e3b54a" : c} />
      <rect x={4} y={-44} width={12} height={28} fill={st === 0 ? "#e3b54a" : c} />
      <rect x={-34} y={-24} width={66} height={14} fill={st === 0 ? "#e9e2cf" : c} />
      <path d="M -56 -12 L 58 -12 L 48 14 L -46 14 Z" fill={c} />
      {st === 2 && <g opacity={k}><line x1={40} y1={-12} x2={40} y2={-66} /><rect x={40} y={-66} width={32} height={22} fill="#fff" /></g>}
      {st === 3 && <g opacity={k}><path d="M 0 14 L 0 34 M -14 26 Q 0 46 14 26" fill="none" strokeWidth={6} /></g>}
    </g>
  );
};

/** the 38 ships on a parchment board; groups change state at their spoken times */
export const FleetGrid: React.FC<{ c: Ctx; title: string; sunk: number; captured: number; interned: number; escaped?: number; over?: React.ReactNode }> = ({ c, title, sunk, captured, interned, escaped, over }) => {
  const G: [number, number, number, string, string][] = [[21, 1, sunk, "21 SUNK", P.crimson], [7, 2, captured, "7 CAPTURED", INK], [6, 3, interned, "6 DISARMED IN NEUTRAL PORTS", "#3a6a3a"], [4, escaped ? 4 : 0, escaped ?? 1e9, "", INK]];
  let n = 0;
  return (
    <Stage c={c} z0={1} z1={1.03} over={over}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#8fc3e8" />
      {Array.from({ length: 9 }, (_, r) => <path key={r} d={`M -60 ${r * 130 + 60} ${Array.from({ length: 15 }, (_, i) => `q 35 ${-14 * Math.sin(c.sec * 2 + r + i)} 70 0 t 70 0`).join(" ")}`} fill="none" stroke="#b5dbf4" strokeWidth={6} />)}
      <rect x={160} y={46} width={1600} height={96} rx={16} fill={P.cream} stroke={INK} strokeWidth={5} />
      <text x={960} y={112} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={50} fill={INK}>{title}</text>
      {G.map(([m, st, t]) =>
        Array.from({ length: m }, () => {
          const i = n++;
          const j = i - (n > 0 ? 0 : 0);
          const col = j % 10, row = Math.floor(j / 10);
          const on = ramp(c.abs, t + (j % m) * 0.045 - 0.1, 0.35);
          return <MiniShip key={i} x={285 + col * 150} y={290 + row * 160} s={1.05} st={on > 0 ? st : 0} k={on} />;
        }),
      )}
      {G.slice(0, 3).map(([, , t, l, col], i) => {
        const o = ramp(c.abs, t - 0.1, 0.35);
        const W = [380, 460, 820][i], X = [150, 560, 1050][i];
        return (
          <g key={l} opacity={o}>
            <rect x={X} y={900} width={W - 10} height={90} rx={14} fill={P.cream} stroke={col} strokeWidth={6} />
            <text x={X + W / 2 - 5} y={960} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={col}>{l}</text>
          </g>
        );
      })}
    </Stage>
  );
};
void Tag;

// ---------------------------------------------------------------- parts 2–3
/** pack ice across the water from `y` down */
export const Ice: React.FC<{ y: number; sec?: number }> = ({ y, sec = 0 }) => (
  <g>
    <rect x={-60} y={y} width={2040} height={1200 - y} fill="#7fb2d0" />
    {Array.from({ length: 5 }, (_, r) =>
      Array.from({ length: 9 - r }, (_, i) => {
        const w = 130 + r * 34, x = -40 + i * (w * 1.72) + (r % 2) * 90 + 4 * Math.sin(sec + i + r), yy = y + 26 + r * (54 + r * 10);
        const h = 24 + r * 9;
        return (
          <g key={`${r}${i}`} {...S} strokeWidth={4}>
            <path d={`M ${x} ${yy + h * 0.5} L ${x + w * 0.18} ${yy} L ${x + w * 0.8} ${yy - h * 0.15} L ${x + w * 1.1} ${yy + h * 0.45} L ${x + w * 0.86} ${yy + h} L ${x + w * 0.2} ${yy + h * 1.05} Z`} fill="#b9d8ea" />
            <path d={`M ${x} ${yy + h * 0.3} L ${x + w * 0.18} ${yy - h * 0.2} L ${x + w * 0.8} ${yy - h * 0.35} L ${x + w * 1.1} ${yy + h * 0.25} L ${x + w * 0.86} ${yy + h * 0.75} L ${x + w * 0.2} ${yy + h * 0.8} Z`} fill="#f6fbff" />
          </g>
        );
      }),
    )}
  </g>
);

/** a horned sea mine floating at (x, y) (y = waterline) */
export const Mine: React.FC<{ x: number; y: number; s?: number; sec?: number }> = ({ x, y, s = 1, sec = 0 }) => (
  <g transform={`translate(${x} ${y + 5 * Math.sin(sec * 1.6 + x)}) scale(${s})`} {...S}>
    {[-70, -35, 0, 35, 70].map((a) => <g key={a} transform={`rotate(${a})`}><line x1={0} y1={-44} x2={0} y2={-66} strokeWidth={9} /><circle cx={0} cy={-68} r={7} fill="#c8202a" strokeWidth={3} /></g>)}
    <path d="M -50 8 Q -52 -48 0 -50 Q 52 -48 50 8 Z" fill="#3a3a42" />
    <path d="M -34 -14 Q -30 -34 -10 -38" fill="none" stroke="#8a8a94" strokeWidth={5} />
    <path d="M -86 10 Q -40 0 0 10 T 86 10" fill="none" stroke="#e8f6ff" strokeWidth={6} />
  </g>
);

/** a big explosion: fire ball + smoke column, `t` seconds since it went off */
export const Blast: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => {
  if (t < 0) return null;
  const g = Math.min(1, t / 0.35), fade = Math.max(0, 1 - Math.max(0, t - 0.6) / 1.4);
  const star = (R: number, n: number, q: number) => Array.from({ length: n * 2 }, (_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2 + 0.2, r = i % 2 ? R * q : R * (0.86 + 0.14 * Math.sin(i * 5));
    return `${i ? "L" : "M"} ${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
  }).join(" ") + " Z";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const u = Math.min(1, Math.max(0, t - 0.15 - i * 0.1) / 2.2);
        return <circle key={i} cx={(i % 2 ? 1 : -1) * (20 + i * 12) * u} cy={-60 - i * 78 * Math.min(1, u * 1.6)} r={(60 + i * 12) * Math.min(1, u * 3)} fill={i % 2 ? "#3a3438" : "#544c50"} opacity={0.85 - u * 0.25} />;
      })}
      <g opacity={fade} strokeLinejoin="round">
        <path d={star(190 * g, 11, 0.6)} fill="#ff8a2e" stroke="#d8481f" strokeWidth={6} />
        <path d={star(118 * g, 10, 0.62)} fill="#ffd84a" />
        <circle r={50 * g} fill="#fffbe0" />
      </g>
    </g>
  );
};

/** a steam locomotive + `n` wagons; (x, y) = rail height at the front of the engine, moving right */
export const Train: React.FC<{ x: number; y: number; s?: number; sec?: number; n?: number; load?: "guns" | "men" }> = ({ x, y, s = 1, sec = 0, n = 2, load = "men" }) => {
  const wheel = (cx: number, r: number) => (
    <g key={cx} transform={`translate(${cx} ${-r}) rotate(${sec * 150})`}><circle r={r} fill="#8a2f2a" /><line x1={-r} y1={0} x2={r} y2={0} strokeWidth={4} /><line x1={0} y1={-r} x2={0} y2={r} strokeWidth={4} /></g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
      {Array.from({ length: 7 }, (_, i) => { const u = (sec * 0.5 + i / 7) % 1; return <circle key={i} cx={-70 - u * 420} cy={-250 - u * 90} r={18 + u * 46} fill="#d9dde2" opacity={0.75 * (1 - u)} stroke="none" />; })}
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(${-560 - i * 330} 0)`}>
          <rect x={-150} y={-160} width={300} height={124} fill={load === "guns" ? "#6a6a72" : "#8a5a34"} />
          {load === "men" ? [-90, 0, 90].map((k) => <g key={k}><rect x={k - 32} y={-142} width={64} height={52} fill="#3a2a1c" strokeWidth={4} /><circle cx={k} cy={-112} r={20} fill="#fdfcf8" strokeWidth={3} /><path d={`M ${k - 24} -120 Q ${k} -150 ${k + 24} -120 Z`} fill="#4a5a3a" strokeWidth={3} /></g>) : <path d="M -110 -160 L 100 -196 L 104 -178 L -90 -150 Z" fill="#2a2a30" />}
          <line x1={150} y1={-46} x2={190} y2={-46} strokeWidth={9} />
          {[-96, 96].map((k) => wheel(k, 26))}
        </g>
      ))}
      <rect x={-370} y={-214} width={120} height={176} fill="#1f5a3a" />
      <rect x={-350} y={-196} width={62} height={56} fill="#cfe6f2" strokeWidth={4} />
      <rect x={-382} y={-232} width={146} height={22} rx={6} fill="#14402a" />
      <rect x={-250} y={-160} width={220} height={104} rx={24} fill="#2a7a4e" />
      <path d="M -110 -160 L -118 -236 L -58 -236 L -66 -160 Z" fill="#1a1a1e" />
      <rect x={-186} y={-186} width={34} height={28} rx={10} fill="#d8ad48" />
      <circle cx={-30} cy={-108} r={18} fill="#ffe9a8" />
      <path d="M -30 -40 L 14 0 L -60 0 Z" fill="#8a2f2a" />
      {[[-310, 40], [-215, 40], [-120, 40], [-50, 24]].map(([k, r]) => wheel(k, r))}
      <line x1={-310} y1={-40 + 12 * Math.sin(sec * 3)} x2={-120} y2={-40 + 12 * Math.sin(sec * 3)} stroke="#c9ccd2" strokeWidth={10} />
    </g>
  );
};

/** an 11-inch siege howitzer on its mount, muzzle up to the right; `fire` 0..1 */
export const Howitzer: React.FC<{ x: number; y: number; s?: number; fire?: number }> = ({ x, y, s = 1, fire = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-150} y={-34} width={300} height={34} rx={8} fill="#5a5a44" />
    <path d="M -96 -34 L -40 -150 L 40 -150 L 96 -34 Z" fill="#6e7050" />
    <g transform={`translate(${-14 * fire} ${10 * fire}) rotate(-48 0 -150)`}>
      <rect x={-90} y={-196} width={250} height={92} rx={16} fill="#4a4c3a" />
      <rect x={150} y={-204} width={34} height={108} rx={8} fill="#3a3c2e" />
      <circle cx={-88} cy={-150} r={44} fill="#4a4c3a" />
      {fire > 0 && <g opacity={fire}><circle cx={250} cy={-150} r={76} fill="#ff9a2e" stroke="#e8602a" /><circle cx={242} cy={-150} r={40} fill="#ffe27a" stroke="none" /></g>}
    </g>
    <circle cx={0} cy={-150} r={20} fill="#8a8a70" />
  </g>
);

/** a rough palace office: gold-panelled wall, tall window with snow, a parquet floor */
export const PalaceRoom: React.FC<{ sec?: number; map?: boolean; snow?: boolean }> = ({ sec = 0, map = false, snow = true }) => (
  <g {...S}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#2f6a5a" />
    {[60, 420, 1240, 1600].map((x) => <g key={x}><rect x={x} y={90} width={270} height={620} rx={8} fill="#377a68" stroke="#e3b54a" strokeWidth={8} /><path d={`M ${x + 95} 130 q 40 -34 80 0`} fill="none" stroke="#e3b54a" strokeWidth={7} /></g>)}
    <rect x={790} y={90} width={340} height={560} rx={150} fill="#e3b54a" />
    <rect x={814} y={114} width={292} height={536} rx={130} fill="#a9cbe4" />
    <line x1={960} y1={114} x2={960} y2={650} strokeWidth={8} /><line x1={814} y1={380} x2={1106} y2={380} strokeWidth={8} />
    {snow && Array.from({ length: 18 }, (_, i) => <circle key={i} cx={830 + ((i * 61) % 260)} cy={140 + ((i * 83 + sec * 60) % 490)} r={5} fill="#fff" stroke="none" />)}
    {map && (
      <g transform="translate(1735 330)">
        <rect x={-150} y={-130} width={300} height={230} fill="#f7e8c6" />
        <path d="M -120 60 Q -60 -40 0 -50 Q 60 -90 120 -60 L 110 40 Q 40 20 0 60 Z" fill="#7fae6a" strokeWidth={3} />
        <path d="M 60 -40 Q 80 20 70 60" fill="none" stroke={P.crimson} strokeWidth={6} strokeDasharray="12 8" />
      </g>
    )}
    <rect x={-60} y={800} width={2040} height={340} fill="#b07a48" />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${-60 + i * 160} 1140 L ${120 + i * 130} 800`} stroke="#936238" strokeWidth={4} />)}
    <rect x={-60} y={780} width={2040} height={24} fill="#e3b54a" />
  </g>
);

/** a snow landscape with pines + telegraph poles; ground line at y */
export const Snowfield: React.FC<{ y?: number; hills?: boolean }> = ({ y = 800, hills = true }) => (
  <g {...S}>
    <rect x={-60} y={-60} width={2040} height={y + 60} fill="#a9c8de" stroke="none" />
    {hills && <path d={`M -60 ${y} L -60 ${y - 170} Q 240 ${y - 330} 560 ${y - 180} Q 860 ${y - 350} 1180 ${y - 190} Q 1500 ${y - 340} 1980 ${y - 160} L 1980 ${y} Z`} fill="#dbe8f2" />}
    {[80, 210, 1560, 1700, 1840].map((x, i) => <g key={x} transform={`translate(${x} ${y + 6}) scale(${0.8 + (i % 3) * 0.16})`}><rect x={-8} y={-40} width={16} height={40} fill="#6a4a2a" strokeWidth={4} />{[0, 1, 2].map((k) => <path key={k} d={`M ${-62 + k * 14} ${-36 - k * 50} L 0 ${-120 - k * 44} L ${62 - k * 14} ${-36 - k * 50} Z`} fill="#3f7a5a" strokeWidth={4} />)}</g>)}
    <rect x={-60} y={y} width={2040} height={1200 - y} fill="#f3f8fc" />
  </g>
);

/** a big dial: the coal left in the bunkers (k 1 = full … 0 = empty) */
export const CoalGauge: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <circle r={190} fill="#d8ad48" />
    <circle r={164} fill="#fbfaf6" />
    <path d="M -110 74 A 132 132 0 0 1 -114 -66" fill="none" stroke={P.crimson} strokeWidth={26} strokeLinecap="butt" />
    {[0, 0.25, 0.5, 0.75, 1].map((q) => { const a = ((-125 + 250 * q) * Math.PI) / 180; return <line key={q} x1={Math.sin(a) * 118} y1={-Math.cos(a) * 118} x2={Math.sin(a) * 146} y2={-Math.cos(a) * 146} strokeWidth={8} />; })}
    <text x={0} y={-52} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={INK} stroke="none">COAL</text>
    <g transform={`rotate(${-125 + 250 * k})`}><path d="M -9 20 L 0 -122 L 9 20 Z" fill={P.crimson} strokeWidth={4} /></g>
    <circle r={18} fill={INK} />
    <text x={-78} y={122} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={P.crimson} stroke="none">E</text>
    <text x={78} y={122} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK} stroke="none">F</text>
  </g>
);

/** a shipyard slip: scaffolding + a travelling crane hook at (hookX, hookY) carrying a load */
export const Shipyard: React.FC<{ y?: number; hookX?: number; hookY?: number; load?: string; sec?: number }> = ({ y = 860, hookX = 900, hookY = 420, load, sec = 0 }) => (
  <g {...S}>
    {[60, 1800].map((x) => <g key={x}><rect x={x - 26} y={120} width={52} height={y - 120} fill="#8a8f98" />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${x - 26} ${160 + i * 100} L ${x + 26} ${240 + i * 100}`} strokeWidth={4} />)}</g>)}
    <rect x={20} y={110} width={1820} height={44} fill="#a8adb6" />
    <rect x={hookX - 60} y={96} width={120} height={70} rx={8} fill="#e3b54a" />
    <line x1={hookX} y1={166} x2={hookX} y2={hookY - 60} strokeWidth={7} />
    <path d={`M ${hookX} ${hookY - 60} L ${hookX - 90} ${hookY} M ${hookX} ${hookY - 60} L ${hookX + 90} ${hookY}`} strokeWidth={5} />
    {load && <g transform={`rotate(${2 * Math.sin(sec * 1.6)} ${hookX} ${hookY - 60})`}><rect x={hookX - 130} y={hookY} width={260} height={84} rx={8} fill="#c98a4a" /><text x={hookX} y={hookY + 54} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={load.length > 9 ? 27 : 34} fill={INK} stroke="none">{load}</text></g>}
  </g>
);
