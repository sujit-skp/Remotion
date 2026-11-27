// Story 14 props. Thin black outlines (~2.2 px), bright colours, every <text> stroke="none". Each exported prop is ONE
// "props" element for the layout QA (lib/qa.tsx), except the small effects at the bottom (Sparks, PullLines), which are
// part of whatever they decorate and are drawn inside an <L> by the scene.
import React from "react";
import { HAND_FONT, TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { INK, O, PAL } from "./cast";
import { layered } from "./qa";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const T: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size?: number; readonly c?: string; readonly font?: string; readonly anchor?: "start" | "middle" | "end" }> = ({ x, y, t, size = 30, c = INK, font = TITLE_FONT, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={font} fontSize={size} fill={c} stroke="none">
    {t}
  </text>
);
export const GLASS = "#9fe3ff";
export const FIELD = "#6fd3ff";

// ------------------------------------------------------------------ THE MAGNET: the giant phone
/** The giant glowing phone (the magnet). Bottom-centre at (x, y), height h (width h × 0.5).
 *  `glow` 0–1 screen light; `dull` 0–1 peels the neon armour off (Law 4: a grey buzzing box of static);
 *  `badge` shows a red notification dot; `now` animates the screen + static. */
const GiantPhone0: React.FC<{ readonly x: number; readonly y: number; readonly h?: number; readonly glow?: number; readonly dull?: number; readonly badge?: number; readonly now?: number; readonly screen?: "feed" | "off" | "slot" }> = ({
  x, y, h = 700, glow = 1, dull = 0, badge = 0, now = 0, screen = "feed",
}) => {
  const w = h * 0.5;
  const s = h / 700;
  const sx = x - w / 2;
  const sy = y - h;
  const pad = 22 * s;
  const scrW = w - pad * 2;
  const scrH = h - pad * 2 - 40 * s;
  const scrX = sx + pad;
  const scrY = sy + pad + 20 * s;
  const lit = glow * (1 - dull);
  const rows = [0, 1, 2, 3];
  const scroll = (now * 60 * s) % (150 * s);
  return (
    <g>
      {lit > 0.01 && <rect x={sx - 40 * s} y={sy - 40 * s} width={w + 80 * s} height={h + 60 * s} rx={70 * s} fill={GLASS} opacity={0.18 * lit} stroke="none" />}
      <rect x={sx} y={sy} width={w} height={h} rx={44 * s} fill="#23263a" {...O} strokeWidth={3} />
      <rect x={scrX} y={scrY} width={scrW} height={scrH} rx={18 * s} fill={dull > 0.5 ? "#7d8188" : "#eaf6ff"} {...O} />
      <rect x={x - 40 * s} y={sy + 14 * s} width={80 * s} height={12 * s} rx={6 * s} fill="#3d405b" stroke="none" />
      <svg x={scrX} y={scrY} width={scrW} height={scrH} overflow="hidden">
        {screen === "feed" && dull < 0.98 && (
          <g opacity={1 - dull}>
            {rows.map((r) => {
              const yy = 30 * s + r * 150 * s - scroll;
              return (
                <g key={r}>
                  <rect x={16 * s} y={yy} width={scrW - 32 * s} height={120 * s} rx={14 * s} fill={[PAL.coral, PAL.mustard, PAL.sky, PAL.plum][r]} {...O} strokeWidth={2} />
                  <circle cx={52 * s} cy={yy + 40 * s} r={18 * s} fill={PAL.paper} {...O} strokeWidth={2} />
                  <rect x={84 * s} y={yy + 28 * s} width={scrW * 0.45} height={14 * s} rx={7 * s} fill={PAL.paper} stroke="none" />
                  <rect x={34 * s} y={yy + 78 * s} width={scrW * 0.6} height={12 * s} rx={6 * s} fill={PAL.paper} opacity={0.8} stroke="none" />
                </g>
              );
            })}
          </g>
        )}
        {screen === "slot" && dull < 0.98 && (
          <g opacity={1 - dull}>
            {[0, 1, 2].map((c) => {
              const sym = ["♥", "★", "✉", "♥", "★"];
              const spin = (now * (3 + c) * 2) % sym.length;
              return (
                <g key={c}>
                  <rect x={10 * s + c * (scrW - 20 * s) / 3 + 6 * s} y={scrH * 0.3} width={(scrW - 20 * s) / 3 - 12 * s} height={scrH * 0.32} rx={10 * s} fill={PAL.paper} {...O} strokeWidth={2} />
                  <T x={10 * s + c * (scrW - 20 * s) / 3 + (scrW - 20 * s) / 6} y={scrH * 0.52} t={sym[Math.floor(spin)]} size={64 * s} c={[PAL.coral, PAL.mustard, PAL.blue][c]} />
                </g>
              );
            })}
          </g>
        )}
        {dull > 0.02 &&
          Array.from({ length: 70 }, (_, i) => {
            const px = ((i * 97 + Math.floor(now * 23) * 31) % 1000) / 1000;
            const py = ((i * 61 + Math.floor(now * 17) * 47) % 1000) / 1000;
            return <rect key={i} x={px * scrW} y={py * scrH} width={8 * s} height={3 * s} fill={i % 2 ? "#c9ccd2" : "#4b4f58"} opacity={dull} stroke="none" />;
          })}
      </svg>
      {badge > 0.01 && (
        <g transform={`translate(${sx + w - 10 * s} ${sy + 10 * s}) scale(${badge})`}>
          <circle r={38 * s} fill="#e2525c" {...O} strokeWidth={3} />
          <T x={0} y={14 * s} t="9+" size={36 * s} c={PAL.paper} />
        </g>
      )}
    </g>
  );
};
export const GiantPhone = layered("props", GiantPhone0);

/** Magnetic field rings around (x, y) — dashed ellipses pulsing outward (part of the magnet, draw inside its <L>). */
export const FieldRings: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly n?: number; readonly now: number; readonly o?: number; readonly sharp?: number }> = ({ x, y, r = 420, n = 4, now, o = 1, sharp = 0 }) => {
  if (o <= 0.01) return null;
  return (
    <g opacity={o}>
      {Array.from({ length: n }, (_, i) => {
        const k = ((now * 0.35 + i / n) % 1 + 1) % 1;
        const rr = r * (0.45 + 0.75 * k);
        return (
          <ellipse key={i} cx={x} cy={y} rx={rr} ry={rr * 0.72} fill="none" stroke={FIELD} strokeWidth={4 + 3 * sharp} strokeDasharray={sharp > 0.5 ? undefined : "26 18"} opacity={(1 - k) * 0.9} />
        );
      })}
    </g>
  );
};

/** Pull lines: wavy field lines from the magnet (x0, y0) to a target (x1, y1), flowing toward the magnet. */
export const PullLines: React.FC<{ readonly x0: number; readonly y0: number; readonly x1: number; readonly y1: number; readonly now: number; readonly p?: number; readonly n?: number; readonly spread?: number }> = ({ x0, y0, x1, y1, now, p = 1, n = 5, spread = 160 }) => {
  if (p <= 0.01) return null;
  return (
    <g opacity={p}>
      {Array.from({ length: n }, (_, i) => {
        const off = (i - (n - 1) / 2) * (spread / Math.max(1, n - 1));
        const mx = (x0 + x1) / 2;
        const my = (y0 + y1) / 2 + off;
        return (
          <path
            key={i}
            d={`M ${x1} ${y1 + off * 0.6} Q ${mx} ${my + Math.sin(now * 3 + i) * 18} ${x0} ${y0 + off * 0.25}`}
            fill="none"
            stroke={FIELD}
            strokeWidth={5}
            strokeDasharray="18 16"
            strokeDashoffset={now * 90}
            strokeLinecap="round"
            opacity={0.85}
          />
        );
      })}
    </g>
  );
};

/** WILLPOWER gauge: a vertical bar that drains (v 1 → 0), red-ish when low; label on top. Centre-bottom (x, y). */
const WillGauge0: React.FC<{ readonly x: number; readonly y: number; readonly v: number; readonly s?: number; readonly label?: string; readonly flicker?: number }> = ({ x, y, v, s = 1, label = "WILLPOWER", flicker = 0 }) => {
  const h = 260;
  const fill = v > 0.5 ? PAL.blue : v > 0.25 ? PAL.mustard : PAL.bad;
  const vv = clamp01(v) * (1 - flicker * 0.15);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-110} y={-h - 110} width={220} height={70} rx={16} fill={PAL.paper} {...O} strokeWidth={2.4} />
      <T x={0} y={-h - 62} t={label} size={34} c={PAL.navy} />
      <rect x={-44} y={-h - 20} width={88} height={h} rx={18} fill="#f4f6fb" {...O} strokeWidth={2.6} />
      <rect x={-34} y={-20 - (h - 20) * vv - 10} width={68} height={(h - 20) * vv} rx={12} fill={fill} stroke="none" />
      <rect x={-20} y={-h - 34} width={40} height={14} rx={4} fill="#9aa3ad" {...O} />
    </g>
  );
};
export const WillGauge = layered("props", WillGauge0);

/** The EGO DEPLETION battery (horizontal), centre (x, y); `v` charge 0–1; `crack` 0–1 splits it; `dust` 0–1 crumbles. */
const Battery0: React.FC<{ readonly x: number; readonly y: number; readonly v: number; readonly s?: number; readonly crack?: number; readonly dust?: number; readonly label?: string }> = ({ x, y, v, s = 1, crack = 0, dust = 0, label }) => {
  if (dust >= 1) return null;
  const sep = 30 * clamp01(crack - 0.3);
  const fall = 120 * dust * dust;
  const halves = [-1, 1].map((k) => (
    <g key={k} transform={`translate(${k * sep} ${fall}) rotate(${k * 10 * clamp01(crack - 0.3)})`} opacity={1 - dust}>
      <clipPath id={`bat-${k}-${Math.round(x)}`}>
        <path d={k < 0 ? "M -200 -120 L 10 -120 L -12 -40 L 14 10 L -10 120 L -200 120 Z" : "M 200 -120 L 10 -120 L -12 -40 L 14 10 L -10 120 L 200 120 Z"} />
      </clipPath>
      <g clipPath={`url(#bat-${k}-${Math.round(x)})`}>
        <rect x={-170} y={-80} width={320} height={160} rx={24} fill="#f4f6fb" {...O} strokeWidth={3} />
        <rect x={150} y={-34} width={30} height={68} rx={8} fill="#9aa3ad" {...O} strokeWidth={3} />
        <rect x={-154} y={-64} width={288 * clamp01(v)} height={128} rx={14} fill={v > 0.5 ? PAL.blue : v > 0.2 ? PAL.mustard : PAL.bad} stroke="none" />
        <T x={-10} y={14} t={`${Math.round(clamp01(v) * 100)}%`} size={54} c={PAL.navy} />
      </g>
    </g>
  ));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {halves}
      {crack > 0.05 && crack < 0.4 && <path d="M 10 -80 L -12 -40 L 14 10 L -10 80" fill="none" stroke={INK} strokeWidth={4} />}
      {dust > 0.01 &&
        Array.from({ length: 18 }, (_, i) => (
          <circle key={i} cx={-150 + (i * 37) % 300} cy={60 + fall * 1.4 + ((i * 53) % 60)} r={5 + (i % 3) * 2} fill="#b9bec7" opacity={1 - dust} stroke="none" />
        ))}
      {label && dust < 0.5 && <T x={0} y={-108} t={label} size={40} c={PAL.navy} />}
    </g>
  );
};
export const Battery = layered("props", Battery0);

// ------------------------------------------------------------------ the 1998 lab table
/** Plate of chocolate-chip cookies (centre-bottom x, y) with optional steam. */
const Cookies0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly n?: number; readonly steam?: number; readonly now?: number }> = ({ x, y, s = 1, n = 5, steam = 0, now = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    {steam > 0.01 &&
      [-30, 0, 30].map((dx, i) => (
        <path key={dx} d={`M ${dx} -60 Q ${dx + 14 * Math.sin(now * 2 + i)} -90 ${dx} -120 Q ${dx - 14 * Math.sin(now * 2 + i)} -150 ${dx} -175`} fill="none" stroke="#c9ccd2" strokeWidth={4} opacity={0.7 * steam} />
      ))}
    <ellipse cx={0} cy={-8} rx={120} ry={22} fill="#f4f6fb" strokeWidth={2.4} />
    {Array.from({ length: n }, (_, i) => {
      const cx = -70 + (i % 3) * 70 + (i > 2 ? 35 : 0);
      const cy = -26 - (i > 2 ? 34 : 0);
      return (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx={38} ry={20} fill="#d9a35e" />
          {[-14, 4, 16].map((d, j) => (
            <circle key={j} cx={cx + d} cy={cy - 4 + (j % 2) * 8} r={4} fill="#5a3522" stroke="none" />
          ))}
        </g>
      );
    })}
  </g>
);
export const Cookies = layered("props", Cookies0);

/** Bowl of red-and-white radishes (centre-bottom x, y). */
const Radishes0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly n?: number }> = ({ x, y, s = 1, n = 5 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    {Array.from({ length: n }, (_, i) => {
      const cx = -56 + i * 28;
      const cy = -46 - (i % 2) * 14;
      return (
        <g key={i}>
          <path d={`M ${cx} ${cy - 22} L ${cx - 8} ${cy - 46} M ${cx} ${cy - 22} L ${cx + 8} ${cy - 44}`} stroke="#5f9a52" strokeWidth={5} fill="none" />
          <circle cx={cx} cy={cy} r={22} fill="#d8455e" />
          <path d={`M ${cx - 8} ${cy + 8} Q ${cx} ${cy + 18} ${cx + 8} ${cy + 8}`} fill="#fdf3dc" strokeWidth={1.6} />
        </g>
      );
    })}
    <path d="M -96 -40 Q -90 0 0 4 Q 90 0 96 -40 Z" fill={PAL.sky} strokeWidth={2.4} />
  </g>
);
export const Radishes = layered("props", Radishes0);

/** The "impossible puzzle" sheet: dots + lines (centre x, y), `tries` scribbles. */
const Puzzle0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly tries?: number }> = ({ x, y, s = 1, tries = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <rect x={-120} y={-90} width={240} height={180} rx={8} fill={PAL.paper} strokeWidth={2.4} />
    {[
      [-60, -40],
      [0, -55],
      [60, -40],
      [-40, 30],
      [40, 30],
    ].map(([px, py], i) => (
      <circle key={i} cx={px} cy={py} r={7} fill={INK} stroke="none" />
    ))}
    {tries > 0.01 && <path d="M -60 -40 L 0 -55 L 60 -40 L 40 30 L -40 30" fill="none" stroke={PAL.blue} strokeWidth={3} strokeDasharray={`${500 * clamp01(tries)} 600`} />}
    <T x={0} y={74} t="?" size={34} c={PAL.coral} />
  </g>
);
export const Puzzle = layered("props", Puzzle0);

// ------------------------------------------------------------------ the marshmallow room
/** One marshmallow on a plate (centre-bottom x, y); `cloud` 0–1 morphs it into a puffy cloud (Mischel & Baker 1975). */
const Marshmallow0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly n?: number; readonly cloud?: number; readonly bell?: boolean }> = ({ x, y, s = 1, n = 1, cloud = 0, bell }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <ellipse cx={0} cy={-6} rx={80} ry={16} fill="#f4f6fb" strokeWidth={2.4} />
    {Array.from({ length: n }, (_, i) => {
      const cx = (i - (n - 1) / 2) * 56;
      return cloud > 0.5 ? (
        <g key={i} transform={`translate(${cx} ${-40 - 12 * cloud})`}>
          {[
            [-20, 0, 18],
            [0, -12, 22],
            [20, 0, 18],
          ].map(([dx, dy, r], j) => (
            <circle key={j} cx={dx} cy={dy} r={r} fill="#ffffff" />
          ))}
          <ellipse cx={0} cy={4} rx={36} ry={12} fill="#ffffff" stroke="none" />
        </g>
      ) : (
        <g key={i}>
          <rect x={cx - 24} y={-58} width={48} height={42} rx={14} fill="#fffdf8" />
          <ellipse cx={cx} cy={-56} rx={24} ry={8} fill="#ffffff" />
        </g>
      );
    })}
    {bell && (
      <g transform="translate(130 0)">
        <path d="M -24 -4 Q -24 -46 0 -46 Q 24 -46 24 -4 Z" fill={PAL.mustard} />
        <rect x={-30} y={-6} width={60} height={8} rx={3} fill="#9aa3ad" />
        <circle cx={0} cy={-52} r={6} fill="#9aa3ad" />
      </g>
    )}
  </g>
);
export const Marshmallow = layered("props", Marshmallow0);

// ------------------------------------------------------------------ everyday props
/** Small phone (lying flat or standing), centre (x, y). `face` "down" draws the back. */
const SmallPhone0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly face?: "up" | "down"; readonly glow?: number; readonly gray?: boolean }> = ({ x, y, s = 1, rot = 0, face = "up", glow = 1, gray }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...O}>
    {face === "up" && glow > 0.01 && <rect x={-40} y={-60} width={80} height={120} rx={20} fill={GLASS} opacity={0.3 * glow} stroke="none" />}
    <rect x={-24} y={-42} width={48} height={84} rx={9} fill={face === "down" ? "#5c6672" : "#23263a"} strokeWidth={2.4} />
    {face === "up" && (
      <g>
        <rect x={-19} y={-35} width={38} height={66} rx={5} fill={gray ? "#c9ccd2" : "#eaf6ff"} />
        {[0, 1, 2].map((r) => (
          <rect key={r} x={-14} y={-28 + r * 20} width={28} height={14} rx={4} fill={gray ? ["#8d9199", "#a7abb2", "#9a9ea6"][r] : [PAL.coral, PAL.mustard, PAL.sky][r]} stroke="none" />
        ))}
      </g>
    )}
    {face === "down" && <circle cx={-10} cy={-28} r={6} fill="#23263a" />}
  </g>
);
export const SmallPhone = layered("props", SmallPhone0);

/** Balance scale (centre-bottom x, y): `tilt` −1 (left down) … +1 (right down). Left pan holds `left`, right pan `right`. */
const Scale0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly tilt?: number; readonly left?: React.ReactNode; readonly right?: React.ReactNode }> = ({ x, y, s = 1, tilt = 0, left, right }) => {
  const a = (tilt * 16 * Math.PI) / 180;
  const arm = 230;
  const lx = -Math.cos(a) * arm;
  const ly = -340 - Math.sin(-a) * arm;
  const rx = Math.cos(a) * arm;
  const ry = -340 - Math.sin(a) * arm;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
      <path d="M -90 0 L 90 0 L 50 -30 L -50 -30 Z" fill={PAL.woodDark} strokeWidth={2.4} />
      <rect x={-12} y={-340} width={24} height={312} fill={PAL.wood} strokeWidth={2.4} />
      <path d={`M ${lx} ${ly} L ${rx} ${ry}`} stroke={INK} strokeWidth={14} />
      <path d={`M ${lx} ${ly} L ${rx} ${ry}`} stroke={PAL.mustard} strokeWidth={9} />
      <circle cx={0} cy={-340} r={16} fill={PAL.mustard} strokeWidth={2.4} />
      {[
        { px: lx, py: ly, item: left },
        { px: rx, py: ry, item: right },
      ].map(({ px, py, item }, i) => (
        <g key={i}>
          <path d={`M ${px} ${py} L ${px - 70} ${py + 120} M ${px} ${py} L ${px + 70} ${py + 120}`} fill="none" strokeWidth={2.4} />
          <path d={`M ${px - 96} ${py + 120} Q ${px} ${py + 170} ${px + 96} ${py + 120} Z`} fill="#c9ccd2" strokeWidth={2.4} />
          <g transform={`translate(${px} ${py + 118})`}>{item}</g>
        </g>
      ))}
    </g>
  );
};
export const Scale = layered("props", Scale0);

/** A coin with an icon (for the scale): icon "dumbbell" | "list" | "salad". Centre (0,0) at its bottom. */
export const Coin: React.FC<{ readonly icon: "dumbbell" | "list" | "salad"; readonly dx?: number; readonly o?: number }> = ({ icon, dx = 0, o = 1 }) =>
  o <= 0.01 ? null : (
    <g transform={`translate(${dx} -34)`} opacity={o} {...O} strokeWidth={2.2}>
      <circle r={32} fill={PAL.mustard} />
      <circle r={25} fill="#f3d27a" strokeWidth={1.4} />
      {icon === "dumbbell" && <path d="M -14 0 L 14 0 M -14 -9 L -14 9 M 14 -9 L 14 9 M -18 -6 L -18 6 M 18 -6 L 18 6" fill="none" strokeWidth={4} />}
      {icon === "list" && <path d="M -10 -10 L 12 -10 M -10 0 L 12 0 M -10 10 L 12 10 M -16 -10 L -14 -10 M -16 0 L -14 0 M -16 10 L -14 10" fill="none" strokeWidth={3} />}
      {icon === "salad" && <path d="M -14 0 Q 0 16 14 0 Z M -8 -2 Q -6 -12 0 -6 Q 6 -14 8 -2" fill="#7fb069" strokeWidth={2} />}
    </g>
  );

/** The neon voucher on the scale: "FREE PASS" ticket. Centre bottom (0,0). */
export const Voucher: React.FC<{ readonly o?: number }> = ({ o = 1 }) =>
  o <= 0.01 ? null : (
    <g transform="translate(0 -60)" opacity={o} {...O} strokeWidth={2.4}>
      <rect x={-120} y={-50} width={240} height={100} rx={14} fill="#ffd166" />
      <circle cx={-120} cy={0} r={16} fill="#c9ccd2" />
      <circle cx={120} cy={0} r={16} fill="#c9ccd2" />
      <T x={0} y={-8} t="FREE PASS" size={36} c={PAL.navy} />
      <T x={0} y={30} t="tonight" size={28} c={PAL.coral} font={HAND_FONT} />
    </g>
  );

/** A row of dominoes labelled DAY 1…n (base-left x, y). `fallAt` index where a chip falls; `smash` 0–1 knocks the
 *  rest over (what-the-hell); `chip` shows the tiny chip at `fallAt`. */
const Dominoes0: React.FC<{ readonly x: number; readonly y: number; readonly n?: number; readonly gap?: number; readonly chipAt?: number; readonly chip?: number; readonly smash?: number }> = ({ x, y, n = 10, gap = 70, chipAt = 5, chip = 0, smash = 0 }) => (
  <g {...O}>
    {Array.from({ length: n }, (_, i) => {
      const k = i > chipAt ? clamp01(smash * 3 - (i - chipAt - 1) * 0.25) : 0;
      return (
        <g key={i} transform={`translate(${x + i * gap} ${y}) rotate(${k * 80})`}>
          <rect x={-20} y={-120} width={40} height={120} rx={6} fill={i === chipAt && chip > 0.5 ? "#f6e2c6" : PAL.paper} strokeWidth={2.4} />
          <path d="M -20 -60 L 20 -60" fill="none" />
          <circle cx={0} cy={-90} r={5} fill={INK} stroke="none" />
          <T x={0} y={-24} t={String(i + 1)} size={26} c={PAL.navy} />
          {i === chipAt && chip > 0.01 && <path d="M 20 -120 L 6 -120 L 20 -104 Z" fill={PAL.bad} opacity={chip} />}
        </g>
      );
    })}
  </g>
);
export const Dominoes = layered("props", Dominoes0);

/** Milkshake glass (centre-bottom). */
const Milkshake0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly level?: number }> = ({ x, y, s = 1, level = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4}>
    <path d="M 30 -170 L 46 -230" stroke={PAL.coral} strokeWidth={8} fill="none" />
    <path d="M -46 -170 L -34 0 L 34 0 L 46 -170 Z" fill="#eaf6ff" />
    <path d={`M ${-46 + 12 * (1 - level)} ${-170 + 170 * (1 - level)} L -34 0 L 34 0 L ${46 - 12 * (1 - level)} ${-170 + 170 * (1 - level)} Z`} fill="#f2b5c4" />
  </g>
);
export const Milkshake = layered("props", Milkshake0);

/** Ice-cream tub with a spoon (centre-bottom); `scoops` taken 0–1. */
const IceCream0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly gone?: number; readonly label?: string }> = ({ x, y, s = 1, gone = 0, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4}>
    <path d="M -70 -110 L -56 0 L 56 0 L 70 -110 Z" fill={PAL.paper} />
    <path d={`M -66 -110 Q 0 ${-150 + 60 * gone} 66 -110 Z`} fill="#f6e2c6" />
    <path d="M -70 -110 L 70 -110" fill="none" />
    <path d="M 20 -130 L 70 -200" stroke="#9aa3ad" strokeWidth={8} fill="none" />
    {label && <T x={0} y={-44} t={label} size={26} c={PAL.navy} />}
  </g>
);
export const IceCream = layered("props", IceCream0);

/** The shock button box (Wilson 2014): grey box, big red button, a small lightning sign. Centre-bottom. */
const ShockBox0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly press?: number }> = ({ x, y, s = 1, press = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4}>
    <rect x={-80} y={-70} width={160} height={70} rx={10} fill="#9aa3ad" />
    <ellipse cx={0} cy={-70 + 6 * press} rx={40} ry={14} fill="#e2525c" />
    <rect x={-40} y={-84 + 6 * press} width={80} height={14} fill="#e2525c" stroke="none" />
    <ellipse cx={0} cy={-84 + 6 * press} rx={40} ry={14} fill="#f07b84" />
    <path d="M 52 -48 L 40 -30 L 52 -30 L 42 -12" stroke={PAL.mustard} strokeWidth={5} fill="none" />
  </g>
);
export const ShockBox = layered("props", ShockBox0);

/** Railway switch with the IF → THEN signal box: track splits at (x, y) into an upper "impulse" branch and a lower
 *  "plan" branch; `sw` 0 = straight to impulse, 1 = diverted to the plan; `train` 0–1 position of the train. */
const RailSwitch0: React.FC<{ readonly x: number; readonly y: number; readonly sw: number; readonly train: number; readonly len?: number; readonly lit?: number; readonly trainOpacity?: number }> = ({ x, y, sw, train, len = 1400, lit = 0, trainOpacity = 1 }) => {
  const up = `M ${x} ${y} C ${x + 300} ${y} ${x + 380} ${y - 220} ${x + 700} ${y - 220} L ${x + 1000} ${y - 220}`;
  const dn = `M ${x} ${y} C ${x + 300} ${y} ${x + 380} ${y + 160} ${x + 700} ${y + 160} L ${x + 1000} ${y + 160}`;
  // train position along: lead-in (x - len*0.5 → x) then branch
  const tx0 = x - len * 0.45;
  const k = clamp01(train);
  const onIn = k < 0.5;
  const ui = onIn ? k / 0.5 : (k - 0.5) / 0.5;
  const bx = onIn ? tx0 + (x - tx0) * ui : x + 1000 * ui;
  const by = onIn ? y : y + (sw > 0.5 ? 160 : -220) * Math.min(1, ui * 1.6);
  return (
    <g>
      {[up, dn].map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke={INK} strokeWidth={26} />
          <path d={d} fill="none" stroke={i === 1 && sw > 0.5 ? "#c7a27a" : "#a9896a"} strokeWidth={20} />
          <path d={d} fill="none" stroke="#5c6672" strokeWidth={4} strokeDasharray="6 26" />
        </g>
      ))}
      <path d={`M ${tx0} ${y} L ${x} ${y}`} stroke={INK} strokeWidth={26} />
      <path d={`M ${tx0} ${y} L ${x} ${y}`} stroke="#a9896a" strokeWidth={20} />
      {/* signal box */}
      <g transform={`translate(${x - 80} ${y - 70})`} {...O} strokeWidth={2.4}>
        <rect x={-8} y={-40} width={16} height={60} fill="#5c6672" />
        <rect x={-110} y={-200} width={220} height={160} rx={16} fill={PAL.paper} />
        <T x={0} y={-140} t="IF" size={44} c={PAL.navy} />
        <path d="M -40 -110 L 40 -110 M 24 -122 L 40 -110 L 24 -98" fill="none" strokeWidth={4} />
        <T x={0} y={-58} t="THEN" size={40} c={lit > 0.5 ? PAL.teal : PAL.navy} />
      </g>
      {/* the train */}
      <g transform={`translate(${bx} ${by - 30})`} opacity={trainOpacity} {...O} strokeWidth={2.4}>
        <rect x={-120} y={-70} width={200} height={90} rx={14} fill={PAL.coral} />
        <rect x={60} y={-50} width={60} height={70} rx={10} fill="#d9654c" />
        <rect x={-100} y={-54} width={50} height={36} rx={6} fill={PAL.skyLight} />
        {[-80, 0, 70].map((wx) => (
          <circle key={wx} cx={wx} cy={24} r={16} fill="#3d405b" />
        ))}
        <T x={-20} y={4} t="IMPULSE" size={26} c={PAL.paper} />
      </g>
    </g>
  );
};
export const RailSwitch = layered("props", RailSwitch0);

/** Kitchen timer (round), centre (x, y); `left` minutes left 0–10 drawn as a red wedge. */
const Timer0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly left: number; readonly ring?: number }> = ({ x, y, s = 1, left, ring = 0 }) => {
  const a = (clamp01(left / 10) * 2 * Math.PI) - 1e-4;
  const wedge = `M 0 0 L 0 -70 A 70 70 0 ${a > Math.PI ? 1 : 0} 1 ${Math.sin(a) * 70} ${-Math.cos(a) * 70} Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${ring > 0 ? Math.sin(ring * 40) * 8 : 0})`} {...O} strokeWidth={2.4}>
      <circle r={92} fill={PAL.paper} strokeWidth={3} />
      {left > 0.02 && <path d={wedge} fill="#f4a3a0" stroke="none" />}
      <circle r={70} fill="none" />
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={`M ${Math.sin((i / 10) * 2 * Math.PI) * 76} ${-Math.cos((i / 10) * 2 * Math.PI) * 76} L ${Math.sin((i / 10) * 2 * Math.PI) * 86} ${-Math.cos((i / 10) * 2 * Math.PI) * 86}`} fill="none" />
      ))}
      <rect x={-16} y={-112} width={32} height={22} rx={6} fill="#9aa3ad" />
      <T x={0} y={130} t={`${Math.ceil(left)} min`} size={34} c={PAL.navy} />
    </g>
  );
};
export const Timer = layered("props", Timer0);

/** Big magnifying glass (lens centre x, y), handle down-right. */
const Magnifier0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...O}>
    <path d="M 64 64 L 140 140" stroke={INK} strokeWidth={30} strokeLinecap="round" />
    <path d="M 64 64 L 140 140" stroke={PAL.woodDark} strokeWidth={24} strokeLinecap="round" />
    <circle r={90} fill="#d7eef0" opacity={0.35} strokeWidth={0} />
    <circle r={90} fill="none" stroke={INK} strokeWidth={18} />
    <circle r={90} fill="none" stroke="#9aa3ad" strokeWidth={12} />
    <path d="M -50 -40 Q -36 -64 -10 -70" stroke="#fff" strokeWidth={8} fill="none" />
  </g>
);
export const Magnifier = layered("props", Magnifier0);

/** Brick tower: `n` bricks laid (0…rows×2), each brick can carry a small engraving. Base centre (x, y). */
const BrickTower0: React.FC<{ readonly x: number; readonly y: number; readonly n: number; readonly labels?: readonly string[]; readonly rows?: number }> = ({ x, y, n, labels = [], rows = 9 }) => {
  const bw = 300;
  const bh = 64;
  const out: React.ReactNode[] = [];
  let k = 0;
  for (let r = 0; r < rows; r++) {
    const off = r % 2 ? bw / 2 : 0;
    for (let c = -1; c <= 1; c++) {
      const bx = x + c * bw - bw / 2 + off - (r % 2 ? bw / 2 : 0);
      if (bx < x - bw * 1.5 - 1 || bx + bw > x + bw * 1.5 + 1) continue;
      const p = clamp01(n - k);
      if (p > 0.01) {
        const lab = labels[k];
        out.push(
          <g key={`${r}-${c}`} opacity={clamp01(p * 2)} transform={`translate(0 ${(1 - p) * -60})`}>
            <rect x={bx} y={y - (r + 1) * bh} width={bw} height={bh} rx={6} fill={["#d88a6a", "#c97a5c", "#e09a76"][(r + c + 3) % 3]} {...O} strokeWidth={2.4} />
            {lab && <T x={bx + bw / 2} y={y - (r + 1) * bh + 42} t={lab} size={26} c={PAL.paper} />}
          </g>,
        );
      }
      k++;
    }
  }
  return <g>{out}</g>;
};
export const BrickTower = layered("props", BrickTower0);

/** Ledger book (open), centre (x, y): left page "SCROLLING", right page the value (big). */
const Ledger0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly item?: string; readonly value: string; readonly strike?: number }> = ({ x, y, s = 1, item = "SCROLLING", value, strike = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4}>
    <path d="M -300 -170 Q -150 -200 0 -170 L 0 170 Q -150 140 -300 170 Z" fill={PAL.paper} />
    <path d="M 300 -170 Q 150 -200 0 -170 L 0 170 Q 150 140 300 170 Z" fill={PAL.paper} />
    <T x={-150} y={-90} t="REWARD LEDGER" size={30} c={PAL.navy} />
    <T x={-150} y={10} t={item} size={40} c={INK} font={HAND_FONT} />
    <T x={150} y={-90} t="VALUE" size={30} c={PAL.navy} />
    <T x={150} y={30} t={value} size={70} c={PAL.coral} font={HAND_FONT} />
    {strike > 0.01 && <path d={`M 70 10 L ${70 + 170 * clamp01(strike)} 0`} stroke={PAL.blue} strokeWidth={8} strokeLinecap="round" />}
  </g>
);
export const Ledger = layered("props", Ledger0);

/** Ocean wave (side view) across [x0, x1] at sea level y; `peak` 0–1 crest height; `cx` crest position 0–1. */
const Wave0: React.FC<{ readonly x0: number; readonly x1: number; readonly y: number; readonly peak: number; readonly cx?: number; readonly now?: number; readonly c?: string }> = ({ x0, x1, y, peak, cx = 0.5, now = 0, c = "#4aa3c7" }) => {
  const pts: string[] = [];
  const W = x1 - x0;
  for (let i = 0; i <= 80; i++) {
    const u = i / 80;
    const d = (u - cx) / 0.16;
    const h = peak * 360 * Math.exp(-d * d) + Math.sin(u * 22 + now * 2) * 8;
    pts.push(`${(x0 + u * W).toFixed(1)} ${(y - h).toFixed(1)}`);
  }
  return (
    <g>
      <path d={`M ${x0} ${y + 400} L ${pts.join(" L ")} L ${x1} ${y + 400} Z`} fill={c} {...O} strokeWidth={2.4} />
      <path d={`M ${pts.join(" L ")}`} fill="none" stroke="#e6f7ff" strokeWidth={6} opacity={0.7} />
    </g>
  );
};
export const Wave = layered("props", Wave0);

/** Surfboard (centre x, y), tilted. */
export const Surfboard: React.FC<{ readonly x: number; readonly y: number; readonly rot?: number; readonly s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...O} strokeWidth={2.4}>
    <ellipse rx={150} ry={22} fill={PAL.mustard} />
    <path d="M -130 0 L 130 0" stroke={PAL.coral} strokeWidth={6} />
  </g>
);

/** Alarm clock (cheap, twin bells), centre-bottom. */
const AlarmClock0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4}>
    <path d="M -30 0 L -40 14 M 30 0 L 40 14" fill="none" strokeWidth={4} />
    <circle cx={-34} cy={-82} r={16} fill={PAL.mustard} />
    <circle cx={34} cy={-82} r={16} fill={PAL.mustard} />
    <circle cx={0} cy={-44} r={48} fill={PAL.coral} />
    <circle cx={0} cy={-44} r={38} fill={PAL.paper} />
    <path d="M 0 -44 L 0 -70 M 0 -44 L 18 -36" fill="none" strokeWidth={3} />
  </g>
);
export const AlarmClock = layered("props", AlarmClock0);

/** A pair of steel boots (Lena's), side by side, centre-bottom (x, y) — the closing image. */
const Boots0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4}>
    {[-50, 50].map((dx) => (
      <g key={dx} transform={`translate(${dx} 0)`}>
        <path d="M -26 -110 L 14 -110 L 16 -34 L 56 -26 Q 66 -20 62 0 L -30 0 Z" fill="#8f9aa8" />
        <path d="M 16 -30 Q 50 -30 62 -8" fill="none" stroke="#5f6b7a" strokeWidth={8} />
        {[-90, -66, -42].map((ly) => (
          <path key={ly} d={`M -22 ${ly} L 10 ${ly}`} fill="none" />
        ))}
      </g>
    ))}
  </g>
);
export const Boots = layered("props", Boots0);

/** The five-ton industrial electromagnet: a huge red horseshoe on a steel stand, poles facing LEFT, a "5 TON" plate.
 *  Bottom-centre (x, y), height ~h. `hum` 0–1 draws a glow at the poles. Poles at (x - 0.55 h, y - 0.62 h ± 0.17 h). */
const BigMagnet0: React.FC<{ readonly x: number; readonly y: number; readonly h?: number; readonly hum?: number }> = ({ x, y, h = 620, hum = 0 }) => {
  const s = h / 620;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-34} y={-300} width={68} height={150} fill="#9aa3ad" {...O} strokeWidth={2.6} />
      <rect x={-60} y={-160} width={120} height={160} rx={10} fill="#5c6672" {...O} strokeWidth={2.6} />
      <rect x={-130} y={-24} width={260} height={24} rx={8} fill="#3d405b" {...O} strokeWidth={2.6} />
      {hum > 0.01 && <ellipse cx={-330} cy={-385} rx={120} ry={170} fill={FIELD} opacity={0.25 * hum} stroke="none" />}
      <path d="M -330 -490 L 0 -490 A 105 105 0 0 1 0 -280 L -330 -280 L -330 -340 L 0 -340 A 45 45 0 0 0 0 -430 L -330 -430 Z" fill="#e2525c" {...O} strokeWidth={3} />
      <rect x={-380} y={-490} width={60} height={60} fill="#d7dde5" {...O} strokeWidth={3} />
      <rect x={-380} y={-340} width={60} height={60} fill="#d7dde5" {...O} strokeWidth={3} />
      <rect x={-190} y={-524} width={150} height={44} rx={8} fill={PAL.paper} {...O} strokeWidth={2.4} />
      <T x={-115} y={-491} t="5 TON" size={30} c={PAL.navy} />
    </g>
  );
};
export const BigMagnet = layered("props", BigMagnet0);

// ------------------------------------------------------------------ small effects (draw inside the element's <L>)
/** A burst of small sparks (centre x, y), 0.5 s long from `t`. */
export const Sparks: React.FC<{ readonly now: number; readonly t: number; readonly x: number; readonly y: number; readonly c?: string }> = ({ now, t, x, y, c = FIELD }) => {
  const u = now - t;
  if (u < 0 || u > 0.5) return null;
  const k = u / 0.5;
  return (
    <g opacity={1 - k}>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = (i / 8) * Math.PI * 2 + 0.3;
        const r0 = 14 + 40 * k;
        const r1 = 30 + 70 * k;
        return <path key={i} d={`M ${x + Math.cos(a) * r0} ${y + Math.sin(a) * r0} L ${x + Math.cos(a) * r1} ${y + Math.sin(a) * r1}`} stroke={c} strokeWidth={5} strokeLinecap="round" />;
      })}
    </g>
  );
};
