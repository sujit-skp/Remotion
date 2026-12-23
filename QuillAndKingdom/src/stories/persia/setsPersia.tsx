// 15 Persia — sets and props for the drawn scenes: Cyrus's tomb at Pasargadae, the clay cylinder, the running ledger
// (the film's signature card), stamps/coins/emblem, the museum case, sheep, the dig mound, the open Shahnameh.
// Thick ink outlines + flat bright colours, like the Boxer/Ottoman sets.
import React from "react";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";
import { INK, S } from "../boxer/sets";

const CLAY = "#d9b07a";
const CLAY_D = "#b88a52";

/** Desert plain with a low hill line (Fars) */
export const Plain: React.FC<{ y?: number; c?: string; hills?: string }> = ({ y = 860, c = "#e3c98f", hills = "#c9a86a" }) => (
  <g>
    <path d={`M -60 ${y} Q 240 ${y - 120} 520 ${y - 40} Q 760 ${y - 150} 1080 ${y - 50} Q 1380 ${y - 160} 1640 ${y - 60} Q 1820 ${y - 110} 1980 ${y - 30} L 1980 ${y} Z`} fill={hills} {...S} />
    <rect x={-60} y={y} width={2040} height={1140 - y} fill={c} {...S} />
    {[160, 520, 940, 1300, 1700].map((x, i) => <path key={x} d={`M ${x} ${y + 60 + (i % 2) * 70} q 30 -14 60 0`} fill="none" stroke="#b89a5a" strokeWidth={4} />)}
  </g>
);

/** Tomb of Cyrus: six-stepped limestone plinth + gabled chamber. (x, y) = bottom centre. `niche` shows the medieval
 *  prayer niche; `cols` = the medieval mosque columns around it (removed in 1971). */
export const CyrusTomb: React.FC<{ x: number; y: number; s?: number; cols?: number; label?: string }> = ({ x, y, s = 1, cols = 0 }) => {
  const steps = [
    [560, 46], [500, 40], [440, 38], [380, 34], [330, 30], [290, 28],
  ];
  let top = 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {cols > 0 &&
        [-420, -330, 330, 420].map((cx) => (
          <g key={cx} opacity={cols}>
            <rect x={cx - 16} y={-330} width={32} height={330} fill="#e8dcc0" {...S} />
            <rect x={cx - 26} y={-346} width={52} height={20} fill="#d8c9a6" {...S} />
          </g>
        ))}
      {steps.map(([w, h], i) => {
        const y0 = -top - h;
        top += h;
        return <rect key={i} x={-w / 2} y={y0} width={w} height={h} fill={i % 2 ? "#ecdfc2" : "#e4d5b4"} {...S} />;
      })}
      {/* chamber */}
      <rect x={-130} y={-top - 150} width={260} height={150} fill="#efe4ca" {...S} />
      <path d={`M -160 ${-top - 150} L 0 ${-top - 230} L 160 ${-top - 150} Z`} fill="#e4d5b4" {...S} />
      <rect x={-34} y={-top - 120} width={68} height={120} rx={4} fill="#3a2a1e" {...S} />
      {/* weathering */}
      {[-200, -80, 60, 180].map((xx, i) => <path key={xx} d={`M ${xx} ${-40 - i * 30} l 18 10`} stroke="#b8a888" strokeWidth={3} />)}
    </g>
  );
};

/** The Cyrus Cylinder: a barrel of baked clay lying on its side, cuneiform lines, the broken flank. (x, y) = centre. */
export const Cylinder: React.FC<{ x: number; y: number; s?: number; glow?: number; rot?: number; lines?: number }> = ({ x, y, s = 1, glow = 0, rot = 0, lines = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow > 0 && <ellipse cx={0} cy={0} rx={300} ry={170} fill="url(#cxGlow)" opacity={glow} />}
    <path d="M -230 -86 Q -258 0 -230 86 L 230 92 Q 262 0 230 -92 Z" fill={CLAY} {...S} />
    <ellipse cx={230} cy={0} rx={30} ry={92} fill={CLAY_D} {...S} />
    {/* missing piece (broken flank) */}
    <path d="M -120 -90 L -40 -92 L -60 -40 L -110 -30 L -150 -60 Z" fill="#a07848" {...S} />
    {/* cuneiform rows: tiny wedges */}
    {Array.from({ length: 6 }).map((_, r) =>
      Array.from({ length: 22 }).map((__, k) => {
        const xx = -200 + k * 19;
        const yy = -62 + r * 26;
        if (xx > -160 && xx < -30 && yy < -20) return null;
        return k / 22 < lines ? <path key={`${r}-${k}`} d={`M ${xx} ${yy} l 9 -3 l -3 9 Z`} fill="#6a4a2a" /> : null;
      }),
    )}
    <path d="M 40 -92 L 60 -20 L 30 40 L 52 92" fill="none" stroke="#8a6238" strokeWidth={4} />
  </g>
);

/** A postage stamp with the cylinder on it */
export const Stamp: React.FC<{ x: number; y: number; s?: number; text?: string; c?: string; rot?: number }> = ({ x, y, s = 1, text = "IRAN 1971", c = "#2a55b8", rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-190} width={300} height={380} fill="#fbfaf6" {...S} strokeDasharray="10 8" />
    <rect x={-124} y={-164} width={248} height={300} fill={c} {...S} />
    <g transform="scale(0.42) translate(0 -40)">
      <Cylinder x={0} y={0} />
    </g>
    <text x={0} y={-118} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill="#fbfaf6">2500</text>
    <text x={0} y={170} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={INK}>{text}</text>
  </g>
);

/** A gold coin with the cylinder on it */
export const Coin: React.FC<{ x: number; y: number; s?: number; spin?: number }> = ({ x, y, s = 1, spin = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * Math.max(0.15, Math.abs(Math.cos(spin)))} ${s})`}>
    <circle cx={0} cy={0} r={150} fill={P.gold} {...S} />
    <circle cx={0} cy={0} r={122} fill="none" stroke={P.goldDeep} strokeWidth={6} />
    <g transform="scale(0.36)">
      <path d="M -230 -86 Q -258 0 -230 86 L 230 92 Q 262 0 230 -92 Z" fill={P.goldDeep} {...S} />
      {Array.from({ length: 4 }).map((_, r) => <line key={r} x1={-190} y1={-50 + r * 34} x2={200} y2={-50 + r * 34} stroke="#7a5a1a" strokeWidth={8} strokeDasharray="14 10" />)}
    </g>
  </g>
);

/** The celebration's emblem: the cylinder inside a ringed medallion */
export const Emblem: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={0} r={190} fill="#2a55b8" {...S} />
    <circle cx={0} cy={0} r={160} fill="#fbfaf6" {...S} />
    {Array.from({ length: 24 }).map((_, i) => {
      const a = (i / 24) * Math.PI * 2;
      return <circle key={i} cx={Math.cos(a) * 175} cy={Math.sin(a) * 175} r={6} fill={P.gold} />;
    })}
    <g transform="scale(0.5)">
      <Cylinder x={0} y={0} />
    </g>
  </g>
);

/** A glass museum case on a plinth, with the cylinder inside. (x, y) = bottom centre. */
export const Vitrine: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0.4 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-300} width={340} height={300} fill="#3a3a4a" {...S} />
    <rect x={-150} y={-280} width={300} height={40} fill="#4a4a5a" />
    <g transform="translate(0 -420) scale(0.5)">
      <Cylinder x={0} y={0} glow={glow} />
    </g>
    <rect x={-190} y={-560} width={380} height={260} fill="#bfe4f2" fillOpacity={0.28} {...S} />
    <path d="M -150 -540 L -70 -320" stroke="#fbfdff" strokeWidth={8} opacity={0.6} />
  </g>
);

/** A sheep (grazing bob with `sec`) */
export const Sheep: React.FC<{ x: number; y: number; s?: number; sec?: number; facing?: 1 | -1 }> = ({ x, y, s = 1, sec = 0, facing = 1 }) => {
  const bob = Math.sin(sec * 2.2 + x) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`}>
      {[-40, -10, 20, 50].map((lx) => <rect key={lx} x={lx - 6} y={-40} width={12} height={40} fill="#3a2a22" {...S} strokeWidth={3} />)}
      <ellipse cx={0} cy={-70} rx={78} ry={44} fill="#f4efe4" {...S} />
      {[-40, -10, 20, 50].map((cx) => <circle key={cx} cx={cx} cy={-104} r={16} fill="#f4efe4" {...S} strokeWidth={3} />)}
      <ellipse cx={86} cy={-66 + bob} rx={24} ry={18} fill="#3a2a22" {...S} />
      <circle cx={92} cy={-72 + bob} r={3} fill="#fbfaf6" />
    </g>
  );
};

/** Earth mound of a dig (Babylon, Amran ibn Ali) with a trench */
export const DigMound: React.FC<{ y?: number }> = ({ y = 880 }) => (
  <g>
    <path d={`M -60 ${y} Q 300 ${y - 260} 760 ${y - 220} Q 1200 ${y - 300} 1600 ${y - 160} Q 1820 ${y - 120} 1980 ${y - 60} L 1980 1140 L -60 1140 Z`} fill="#c9a26a" {...S} />
    <path d={`M 560 ${y + 10} L 600 ${y - 120} L 1180 ${y - 120} L 1220 ${y + 10} Z`} fill="#a8804a" {...S} />
    {[0, 1, 2, 3].map((r) => <line key={r} x1={610} y1={y - 90 + r * 26} x2={1170} y2={y - 90 + r * 26} stroke="#8a6238" strokeWidth={4} strokeDasharray="40 20" />)}
    {[640, 760, 880, 1000, 1120].map((bx) => <rect key={bx} x={bx} y={y - 150} width={70} height={30} fill="#b88a52" {...S} strokeWidth={3} />)}
  </g>
);

/** An open book (the Shahnameh) */
export const OpenBook: React.FC<{ x: number; y: number; s?: number; c?: string; lines?: number }> = ({ x, y, s = 1, c = "#7a2a2a", lines = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -330 -200 L 0 -170 L 330 -200 L 340 40 L 0 70 L -340 40 Z" fill={c} {...S} />
    <path d="M -310 -190 Q -150 -210 0 -160 L 0 50 Q -150 10 -310 30 Z" fill="#f7ecd2" {...S} />
    <path d="M 310 -190 Q 150 -210 0 -160 L 0 50 Q 150 10 310 30 Z" fill="#f4e6c6" {...S} />
    {Array.from({ length: 7 }).map((_, i) =>
      [-1, 1].map((d) => (
        <line key={`${i}${d}`} x1={d * 40} y1={-140 + i * 26} x2={d * (40 + 230 * Math.min(1, Math.max(0, lines * 7 - i)))} y2={-148 + i * 26 - d * 0} stroke="#3a2a1e" strokeWidth={5} strokeDasharray="22 8" />
      )),
    )}
  </g>
);

/** THE LEDGER — the film's running card: three rows (WHO RULES IRAN · LANGUAGE OF THE COURT · WHERE IS CYRUS?) with
 *  their current values. `on` 0–1 per row fades the value in; `hi` = index of the row that is highlighted. */
export const Ledger: React.FC<{ x: number; y: number; s?: number; vals: [string, string, string]; on?: [number, number, number]; hi?: number; era?: string; o?: number }> = ({
  x, y, s = 1, vals, on = [1, 1, 1], hi = -1, era, o = 1,
}) => {
  const rows = ["WHO RULES IRAN", "LANGUAGE OF THE COURT", "WHERE IS CYRUS?"];
  const W = 820;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <rect x={-W / 2 - 8} y={-40} width={W + 16} height={430} rx={18} fill="#2a1d12" opacity={0.25} transform="translate(10 12)" />
      <rect x={-W / 2} y={-40} width={W} height={430} rx={18} fill="#f7e8c6" {...S} />
      <rect x={-W / 2} y={-40} width={W} height={78} rx={18} fill={P.crimson} {...S} />
      <text x={0} y={14} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill="#fbfaf6">
        {era ? `THE LEDGER · ${era}` : "THE LEDGER"}
      </text>
      {rows.map((r, i) => (
        <g key={r} transform={`translate(0 ${80 + i * 104})`}>
          {hi === i && <rect x={-W / 2 + 14} y={-12} width={W - 28} height={96} rx={12} fill={P.gold} opacity={0.45} />}
          <text x={-W / 2 + 36} y={22} fontFamily={TITLE} fontWeight={900} fontSize={24} fill="#8a5a2a">
            {r}
          </text>
          <text x={-W / 2 + 36} y={66} fontFamily={TITLE} fontWeight={900} fontSize={38} fill={INK} opacity={on[i]}>
            {vals[i]}
          </text>
          {i < 2 && <line x1={-W / 2 + 24} y1={88} x2={W / 2 - 24} y2={88} stroke="#c9b48a" strokeWidth={3} />}
        </g>
      ))}
    </g>
  );
};

/** A speech panel (quoted words) — parchment with a tail pointing down-left to the speaker */
export const Quote: React.FC<{ x: number; y: number; w: number; lines: string[]; o?: number; size?: number; tail?: [number, number] }> = ({ x, y, w, lines, o = 1, size = 40, tail }) => {
  if (o <= 0) return null;
  const h = lines.length * size * 1.3 + 50;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${0.9 + 0.1 * o})`}>
      {tail && <path d={`M -40 ${h / 2 - 4} L ${tail[0]} ${tail[1]} L 30 ${h / 2 - 4} Z`} fill="#fbf3dc" {...S} />}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill="#fbf3dc" {...S} />
      {lines.map((l, i) => (
        <text key={i} x={0} y={-h / 2 + 32 + size + i * size * 1.3 - size * 0.25} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontWeight={700} fontSize={size} fill={INK}>
          {l}
        </text>
      ))}
    </g>
  );
};

/** A classical post-office facade with a carved frieze (New York's main post office, 1914) */
export const PostOffice: React.FC<{ x: number; y: number; s?: number; text?: string; k?: number }> = ({ x, y, s = 1, text = "", k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-760} y={-120} width={1520} height={120} fill="#d8d0bf" {...S} />
    <rect x={-720} y={-560} width={1440} height={440} fill="#efe8d8" {...S} />
    {Array.from({ length: 12 }).map((_, i) => (
      <g key={i}>
        <rect x={-680 + i * 122} y={-500} width={44} height={380} fill="#fbf7ee" {...S} strokeWidth={4} />
        <rect x={-690 + i * 122} y={-516} width={64} height={18} fill="#e2d9c4" {...S} strokeWidth={3} />
      </g>
    ))}
    <rect x={-740} y={-660} width={1480} height={100} fill="#e2d9c4" {...S} />
    <text x={0} y={-598} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill="#4a3a2a" opacity={k}>
      {text.slice(0, Math.round(text.length * k))}
    </text>
  </g>
);

/** A cliff with a carved relief panel and three columns of inscription (Behistun: Old Persian, Elamite, Babylonian) */
export const Cliff: React.FC<{ k?: number; labels?: [string, string, string] }> = ({ k = 1, labels }) => (
  <g>
    <path d="M -60 1140 L -60 120 Q 300 40 700 110 Q 1100 30 1500 120 Q 1800 80 1980 140 L 1980 1140 Z" fill="#b8a07a" {...S} />
    {[200, 520, 900, 1300, 1700].map((x, i) => <path key={x} d={`M ${x} ${200 + i * 30} l 60 140 l -30 120`} fill="none" stroke="#8a7656" strokeWidth={5} />)}
    <rect x={620} y={220} width={680} height={300} rx={10} fill="#cdb894" {...S} />
    {/* the relief: a king with a raised hand, captives in a line, a winged symbol above */}
    <g opacity={0.85}>
      <path d="M 960 250 q -60 -10 -110 14 q 60 4 110 20 q 50 -16 110 -20 q -50 -24 -110 -14 Z" fill="#a8906a" {...S} strokeWidth={3} />
      <rect x={700} y={330} width={50} height={170} rx={10} fill="#a8906a" {...S} strokeWidth={3} />
      {[820, 890, 960, 1030, 1100, 1170, 1240].map((cx) => <rect key={cx} x={cx} y={390} width={34} height={110} rx={8} fill="#a8906a" {...S} strokeWidth={3} />)}
    </g>
    {[0, 1, 2].map((i) => (
      <g key={i} opacity={Math.min(1, Math.max(0, k * 3 - i))}>
        <rect x={420 + i * 380} y={560} width={320} height={380} rx={8} fill="#cdb894" {...S} />
        {Array.from({ length: 10 }).map((_, r) => <line key={r} x1={440 + i * 380} y1={600 + r * 32} x2={720 + i * 380} y2={600 + r * 32} stroke="#6a5a3a" strokeWidth={4} strokeDasharray="10 7" />)}
        {labels && (
          <text x={580 + i * 380} y={985} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill="#2a1d12">{labels[i]}</text>
        )}
      </g>
    ))}
  </g>
);

/** An ancient Near-Eastern hall (Babylon / Persepolis): mudbrick walls, a blue glazed band with rosettes, columns with
 *  double-bull capitals, a stone floor. `dark` dims it for night scenes. */
export const AncientHall: React.FC<{ dark?: number }> = ({ dark = 0 }) => (
  <g>
    <rect x={-60} y={-60} width={2040} height={900} fill="#d9b98a" />
    {Array.from({ length: 16 }).map((_, r) => <line key={r} x1={-60} y1={40 + r * 52} x2={1980} y2={40 + r * 52} stroke="#c4a172" strokeWidth={3} />)}
    <rect x={-60} y={150} width={2040} height={90} fill="#2f5fae" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 14 }).map((_, i) => (
      <g key={i} transform={`translate(${70 + i * 140} 195)`}>
        {[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cx={Math.cos((a * Math.PI) / 180) * 14} cy={Math.sin((a * Math.PI) / 180) * 14} rx={10} ry={6} transform={`rotate(${a} ${Math.cos((a * Math.PI) / 180) * 14} ${Math.sin((a * Math.PI) / 180) * 14})`} fill="#f7e8c6" />)}
        <circle cx={0} cy={0} r={8} fill={P.gold} />
      </g>
    ))}
    {[180, 760, 1160, 1740].map((x) => (
      <g key={x}>
        <rect x={x - 30} y={300} width={60} height={540} fill="#e8dcc0" {...S} />
        {Array.from({ length: 8 }).map((_, k) => <line key={k} x1={x - 20 + k * 6} y1={310} x2={x - 20 + k * 6} y2={830} stroke="#cdbf9e" strokeWidth={2} />)}
        {/* double-bull capital */}
        <path d={`M ${x - 90} 300 q 20 -50 60 -40 l 60 0 q 40 -10 60 40 l -30 0 q -10 -20 -30 -18 l -60 0 q -20 -2 -30 18 Z`} fill="#c9a26a" {...S} />
        <circle cx={x - 70} cy={272} r={8} fill={INK} />
        <circle cx={x + 70} cy={272} r={8} fill={INK} />
      </g>
    ))}
    <rect x={-60} y={840} width={2040} height={300} fill="#bfa47a" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 10 }).map((_, k) => <line key={k} x1={k * 220} y1={840} x2={k * 220 - 120} y2={1140} stroke="#a88e64" strokeWidth={3} />)}
    {dark > 0 && <rect x={-60} y={-60} width={2040} height={1200} fill="#000" opacity={dark} />}
  </g>
);

/** A low Persian/Babylonian throne on a dais: straight back, lion legs, gold trim. (x, y) = floor centre. */
export const ThroneP: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-200} y={-40} width={400} height={40} fill="#d8c49a" {...S} />
    <rect x={-120} y={-330} width={240} height={30} rx={8} fill={P.gold} {...S} />
    <rect x={-100} y={-300} width={30} height={160} fill="#8a5a2a" {...S} />
    <rect x={70} y={-300} width={30} height={160} fill="#8a5a2a" {...S} />
    <rect x={-120} y={-150} width={240} height={36} rx={6} fill="#6a2a7a" {...S} />
    {[-100, 70].map((lx) => <path key={lx} d={`M ${lx} -114 l 0 60 q 0 14 14 14 l 16 0 l 0 -74 Z`} fill={P.gold} {...S} strokeWidth={3} />)}
  </g>
);
