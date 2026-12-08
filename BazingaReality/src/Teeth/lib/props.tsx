// Story 15 (Teeth) — story props. Thin black outlines (~2.2 px), bright colours, every <text> stroke="none".
// Every exported prop is wrapped with `layered("props", …)` (except BrainSide re-exported from kit.tsx).
import React from "react";
import { HAND_FONT, TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { INK, O, PAL } from "./cast";
import { BrainSide, clamp01 } from "./kit";
import { layered } from "./qa";

export { BrainSide };

const T: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly t: string;
  readonly size?: number;
  readonly c?: string;
  readonly font?: string;
  readonly anchor?: "start" | "middle" | "end";
}> = ({ x, y, t, size = 30, c = INK, font = TITLE_FONT, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={font} fontSize={size} fill={c} stroke="none">
    {t}
  </text>
);

// ------------------------------------------------------------------ 1. Toothbrush (dry / wet)
const Toothbrush0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly wet?: boolean; readonly paste?: boolean }> = ({
  x,
  y,
  s = 1,
  rot = 0,
  wet = false,
  paste = false,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    {/* bristles */}
    <rect x={-96} y={-28} width={52} height={22} rx={4} fill="#ffffff" />
    {[-86, -74, -62, -50].map((bx) => (
      <path key={bx} d={`M ${bx} -28 L ${bx} -8`} strokeWidth={1.6 / s} />
    ))}
    {/* handle */}
    <path d="M -100 -8 L 100 -8 Q 112 -8 112 2 Q 112 12 100 12 L -20 12 L -40 4 L -100 4 Q -108 4 -108 -2 Q -108 -8 -100 -8 Z" fill={PAL.teal} />
    <rect x={16} y={-5} width={64} height={14} rx={6} fill="#ffffff" opacity={0.6} stroke="none" />
    {/* paste ribbon */}
    {paste && <path d="M -94 -28 Q -74 -44 -50 -28 Q -64 -20 -94 -28 Z" fill="#64c7eb" />}
    {/* water drops when wet */}
    {wet && (
      <g>
        {[[-88, 22], [-64, 34]].map(([dx, dy], i) => (
          <path key={i} d={`M ${dx} ${dy - 8} Q ${dx + 7} ${dy + 2} ${dx} ${dy + 8} Q ${dx - 7} ${dy + 2} ${dx} ${dy - 8} Z`} fill="#8de0ff" />
        ))}
      </g>
    )}
  </g>
);
export const Toothbrush = layered("props", Toothbrush0);

// ------------------------------------------------------------------ 2. ToothpasteTube
const ToothpasteTube0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly label?: string }> = ({
  x,
  y,
  s = 1,
  rot = 0,
  label = "MINT",
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    <rect x={-90} y={-34} width={140} height={68} rx={10} fill="#ffffff" />
    <path d="M -90 -34 L -104 -26 L -104 26 L -90 34 Z" fill="#cfd6de" />
    <rect x={50} y={-16} width={28} height={32} rx={4} fill={PAL.blue} />
    <rect x={-66} y={-20} width={96} height={40} rx={6} fill={PAL.sky} />
    <T x={-18} y={8} t={label} size={22} c={PAL.navy} />
  </g>
);
export const ToothpasteTube = layered("props", ToothpasteTube0);

// ------------------------------------------------------------------ 3. Mint
const Mint0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    <circle r={24} fill="#eefaf7" />
    <circle r={17} fill="#bfeae0" stroke="none" />
    <path d="M -8 0 Q 0 -10 8 0 Q 0 10 -8 0 Z" fill={PAL.teal} />
  </g>
);
export const Mint = layered("props", Mint0);

// ------------------------------------------------------------------ 4. GumPack
const GumPack0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    <rect x={-42} y={-26} width={84} height={52} rx={8} fill={PAL.teal} />
    <rect x={-32} y={-16} width={64} height={32} rx={4} fill={PAL.paper} />
    <T x={0} y={8} t="GUM" size={24} c={PAL.teal} />
    {/* sticking-out stick */}
    <rect x={22} y={-40} width={18} height={24} rx={3} fill="#ffffff" />
  </g>
);
export const GumPack = layered("props", GumPack0);

// ------------------------------------------------------------------ 5. Apple (with optional pink smear)
const Apple0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly bitten?: boolean; readonly pinkSmear?: boolean }> = ({
  x,
  y,
  s = 1,
  bitten = true,
  pinkSmear = false,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    <path d="M 0 -42 L 4 -64" stroke={PAL.woodDark} strokeWidth={6 / s} fill="none" />
    <path d="M 4 -54 Q 24 -68 28 -48 Q 12 -42 4 -54 Z" fill={PAL.sage} />
    <path
      d={
        bitten
          ? "M 0 -42 C -32 -48 -52 -20 -44 18 C -36 48 -12 52 0 44 C 12 52 36 48 44 18 C 30 14 26 0 38 -8 C 28 -18 28 -30 38 -32 C 26 -44 12 -46 0 -42 Z"
          : "M 0 -42 C -32 -48 -52 -20 -44 18 C -36 48 -12 52 0 44 C 12 52 36 48 44 18 C 52 -20 32 -48 0 -42 Z"
      }
      fill="#e0564d"
    />
    {bitten && (
      <path d="M 38 -32 C 26 -24 24 -10 36 -4 C 24 4 28 16 42 18 L 32 20 C 16 14 14 -20 30 -34 Z" fill="#fff5d6" />
    )}
    {bitten && pinkSmear && (
      <ellipse cx={28} cy={-8} rx={7} ry={12} fill="#e84a5f" opacity={0.85} stroke="none" />
    )}
  </g>
);
export const Apple = layered("props", Apple0);

// ------------------------------------------------------------------ 6. Mirror (rectangular bathroom wall mirror with top light bar)
const Mirror0: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s?: number;
  readonly rot?: number;
  readonly w?: number;
  readonly h?: number;
}> = ({ x, y, s = 1, rot = 0, w = 110, h = 150 }) => {
  const hw = w / 2;
  const hh = h / 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
      {/* Wall mirror outer frame */}
      <rect x={-hw} y={-hh} width={w} height={h} rx={10} fill="#2d3345" />
      {/* Inner reflective glass */}
      <rect x={-hw + 8} y={-hh + 8} width={w - 16} height={h - 16} rx={6} fill="#e1f3fa" />

      {/* Warm soft light beam cast down mirror glass */}
      <polygon
        points={`${-hw + 12},${-hh + 8} ${hw - 12},${-hh + 8} ${hw - 4},${-hh + 50} ${-hw + 4},${-hh + 50}`}
        fill="#ffefa6"
        opacity={0.35}
        stroke="none"
      />

      {/* Diagonal glass reflection sheen stripes */}
      <path
        d={`M ${-hw + 24} ${hh - 24} L ${hw - 24} ${-hh + 24} M ${-hw + 42} ${hh - 16} L ${hw - 16} ${-hh + 42}`}
        stroke="#ffffff"
        strokeWidth={5 / s}
        strokeLinecap="round"
        opacity={0.65}
      />

      {/* Light bar mount bracket at top center */}
      <rect x={-12} y={-hh - 12} width={24} height={14} rx={3} fill="#232736" />

      {/* Top horizontal LED light fixture / bar */}
      <rect x={-hw + 6} y={-hh - 24} width={w - 12} height={14} rx={7} fill="#fff6d2" stroke="#2d3345" strokeWidth={2 / s} />
      {/* Inner illuminated core */}
      <rect x={-hw + 14} y={-hh - 20} width={w - 28} height={6} rx={3} fill="#ffffff" stroke="none" />
    </g>
  );
};
export const Mirror = layered("props", Mirror0);

// ------------------------------------------------------------------ 7. Stopwatch
const Stopwatch0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly now?: number; readonly running?: boolean; readonly label?: string }> = ({
  x,
  y,
  s = 1,
  now = 0,
  running = true,
  label,
}) => {
  const a = running ? now * 2.5 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
      <rect x={-14} y={-108} width={28} height={22} rx={4} fill="#9aa3ad" />
      <circle cx={0} cy={0} r={86} fill={PAL.mustard} />
      <circle cx={0} cy={0} r={70} fill={PAL.paper} />
      <path d={`M 0 0 L ${Math.sin(a) * 54} ${-Math.cos(a) * 54}`} stroke={PAL.coral} strokeWidth={5 / s} />
      <circle cx={0} cy={0} r={7} fill={INK} />
      {label && <T x={0} y={124} t={label} size={32} c={PAL.navy} />}
    </g>
  );
};
export const Stopwatch = layered("props", Stopwatch0);

// ------------------------------------------------------------------ 8. PhGauge (pH value 2–8, dashed 5.5 critical line)
const PhGauge0: React.FC<{ readonly x: number; readonly y: number; readonly value: number; readonly s?: number }> = ({ x, y, value, s = 1 }) => {
  const min = 3.5;
  const max = 7.5;
  const u = clamp01((value - min) / (max - min));
  const critU = (5.5 - min) / (max - min);
  const a = Math.PI * (1 - u);
  const ca = Math.PI * (1 - critU);
  const r = 120;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
      <path d={`M ${-r - 24} 28 A ${r + 24} ${r + 24} 0 0 1 ${r + 24} 28 Z`} fill={PAL.paper} />
      {/* danger (orange/red < 5.5) vs safe (blue >= 5.5) */}
      <path d={`M ${-r} 0 A ${r} ${r} 0 0 1 ${Math.cos(ca) * r} ${-Math.sin(ca) * r}`} fill="none" stroke={PAL.bad} strokeWidth={22} />
      <path d={`M ${Math.cos(ca) * r} ${-Math.sin(ca) * r} A ${r} ${r} 0 0 1 ${r} 0`} fill="none" stroke={PAL.good} strokeWidth={22} />
      {/* 5.5 marker */}
      <path d={`M ${Math.cos(ca) * (r - 24)} ${-Math.sin(ca) * (r - 24)} L ${Math.cos(ca) * (r + 20)} ${-Math.sin(ca) * (r + 20)}`} stroke={INK} strokeWidth={4} strokeDasharray="6 4" />
      <T x={Math.cos(ca) * (r + 44)} y={-Math.sin(ca) * (r + 44)} t="5.5" size={26} c={PAL.coral} />
      <path d={`M 0 0 L ${Math.cos(a) * (r - 20)} ${-Math.sin(a) * (r - 20)}`} stroke={INK} strokeWidth={7} />
      <circle r={12} fill={INK} />
      <T x={0} y={66} t={`pH ${value.toFixed(1)}`} size={36} c={value < 5.5 ? PAL.bad : PAL.navy} />
    </g>
  );
};
export const PhGauge = layered("props", PhGauge0);

// ------------------------------------------------------------------ 9. DayCounter (overlay)
const DayCounter0: React.FC<{ readonly x: number; readonly y: number; readonly day: number | string; readonly sub?: string; readonly p?: number }> = ({
  x,
  y,
  day,
  sub,
  p = 1,
}) => {
  if (p <= 0.01) return null;
  const label = typeof day === "number" ? `DAY ${day}` : day;
  const w = Math.max(330, label.length * 40 + 110, (sub?.length ?? 0) * 26 + 100);
  const h = sub ? 162 : 114;
  return (
    <g transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * Math.min(1, p)})`} opacity={clamp01(p * 1.5)}>
      <rect x={-w / 2 + 8} y={-h / 2 + 8} width={w} height={h} rx={24} fill={INK} opacity={0.16} stroke="none" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={24} fill={PAL.paper} {...O} strokeWidth={3} />
      <T x={0} y={sub ? -8 : 20} t={label} size={62} c={PAL.navy} />
      {sub && <T x={0} y={48} t={sub} size={36} c={PAL.coral} font={HAND_FONT} />}
    </g>
  );
};
export const DayCounter = layered("overlay", DayCounter0);

// ------------------------------------------------------------------ 10. CreditCard (with "37 cm²" option)
const CreditCard0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly areaLabel?: boolean }> = ({
  x,
  y,
  s = 1,
  rot = 0,
  areaLabel = true,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...O} strokeWidth={2.4 / s}>
    <rect x={-130} y={-82} width={260} height={164} rx={16} fill={PAL.blue} />
    <rect x={-130} y={-50} width={260} height={32} fill={PAL.navy} stroke="none" />
    <rect x={-106} y={-4} width={44} height={32} rx={6} fill={PAL.mustard} />
    {areaLabel && <T x={28} y={32} t="37 cm²" size={40} c={PAL.paper} />}
  </g>
);
export const CreditCard = layered("props", CreditCard0);

// ------------------------------------------------------------------ 11. Dot ("0.3 cm²")
const Dot0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly label?: string }> = ({ x, y, s = 1, label = "0.3 cm²" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    <circle r={18} fill={PAL.coral} />
    <T x={0} y={52} t={label} size={32} c={PAL.navy} />
  </g>
);
export const Dot = layered("props", Dot0);

// ------------------------------------------------------------------ 12. Scaler (dental hook)
const Scaler0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    <rect x={-8} y={-30} width={16} height={140} rx={6} fill="#9aa3ad" />
    <path d="M 0 -30 L 0 -92 Q 0 -122 24 -126 L 34 -116 Q 16 -108 14 -88 L 4 -30 Z" fill="#d7dde5" />
  </g>
);
export const Scaler = layered("props", Scaler0);

// ------------------------------------------------------------------ 13. Probe (periodontal ruler in mm)
const Probe0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly mm?: number }> = ({ x, y, s = 1, mm = 3 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    <rect x={-18} y={-140} width={36} height={240} rx={8} fill={PAL.paper} />
    {[1, 2, 3, 4, 5, 6].map((m) => (
      <g key={m}>
        <path d={`M -18 ${-100 + m * 32} L 4 ${-100 + m * 32}`} stroke={m <= mm ? PAL.coral : INK} strokeWidth={3} />
        <T x={12} y={-92 + m * 32} t={String(m)} size={20} c={m <= mm ? PAL.coral : PAL.navy} anchor="start" />
      </g>
    ))}
    <T x={0} y={136} t={`${mm} mm`} size={32} c={mm >= 4 ? PAL.bad : PAL.navy} />
  </g>
);
export const Probe = layered("props", Probe0);

// ------------------------------------------------------------------ 14. Snow / Ice analogy board
const SnowIceBoard0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly stage?: number }> = ({ x, y, s = 1, stage = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4 / s}>
    <rect x={-230} y={-110} width={460} height={220} rx={20} fill={PAL.paper} />
    {/* snow pile (left) */}
    <path d="M -190 46 Q -130 -40 -70 46 Z" fill="#eef8ff" />
    <T x={-130} y={84} t="SNOW (PLAQUE)" size={24} c={PAL.blue} />
    <path d="M -35 0 L 25 0 M 10 -14 L 25 0 L 10 14" fill="none" strokeWidth={5} />
    {/* ice crystal block (right) */}
    <g opacity={clamp01(stage * 1.4)}>
      <path d="M 70 46 L 84 -32 L 156 -32 L 176 46 Z" fill="#9fd8f0" />
      <path d="M 102 -18 L 128 24 M 140 -22 L 116 20" stroke="#ffffff" strokeWidth={3} />
      <T x={124} y={84} t="ICE (TARTAR)" size={24} c={PAL.coral} />
    </g>
  </g>
);
export const SnowIceBoard = layered("props", SnowIceBoard0);

// ------------------------------------------------------------------ 15. StinkCloud
const StinkCloud0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly now?: number }> = ({ x, y, s = 1, now = 0 }) => (
  <g transform={`translate(${x} ${y + Math.sin(now * 3) * 5}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    <circle cx={-34} cy={6} r={28} fill="#dce364" />
    <circle cx={6} cy={-16} r={36} fill="#e8ef7a" />
    <circle cx={42} cy={4} r={26} fill="#dce364" />
    <ellipse cx={6} cy={10} rx={52} ry={22} fill="#e8ef7a" stroke="none" />
    <path d="M -18 -46 Q -26 -68 -14 -84 M 16 -52 Q 24 -74 12 -90" fill="none" stroke="#b6bf38" strokeWidth={4} />
  </g>
);
export const StinkCloud = layered("props", StinkCloud0);

// ------------------------------------------------------------------ 16. Egg & Cabbage icons (sulfur gases: H2S & methyl mercaptan)
const EggIcon0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly label?: string }> = ({ x, y, s = 1, label = "H₂S" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    <path d="M 0 -46 C -26 -46 -36 0 -30 28 C -24 46 24 46 30 28 C 36 0 26 -46 0 -46 Z" fill="#f6e9c8" />
    <path d="M -14 -8 L 0 -18 L 8 -4 L 18 -14" fill="none" stroke="#9aa3ad" strokeWidth={3} />
    <T x={0} y={76} t={label} size={28} c={PAL.navy} />
  </g>
);
export const EggIcon = layered("props", EggIcon0);

const CabbageIcon0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly label?: string }> = ({ x, y, s = 1, label = "CH₃SH" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    <circle r={42} fill="#78b878" />
    <path d="M -28 -10 Q 0 -36 28 -10 M -24 14 Q 0 -10 24 14" fill="none" stroke="#4d8a4d" strokeWidth={3} />
    <T x={0} y={76} t={label} size={28} c={PAL.navy} />
  </g>
);
export const CabbageIcon = layered("props", CabbageIcon0);

// ------------------------------------------------------------------ 17. Acorn & PineNut
const Acorn0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    <path d="M -26 -6 Q -26 36 0 46 Q 26 36 26 -6 Z" fill="#c98e52" />
    <path d="M -32 -6 Q -32 -32 0 -32 Q 32 -32 32 -6 Z" fill={PAL.woodDark} />
    <path d="M 0 -32 L 4 -48" strokeWidth={5} />
  </g>
);
export const Acorn = layered("props", Acorn0);

const PineNut0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    <path d="M 0 -34 C -20 -24 -24 18 0 36 C 24 18 20 -24 0 -34 Z" fill="#e6cfa3" />
    <path d="M 0 -22 L 0 24" stroke="#b99762" strokeWidth={2} />
  </g>
);
export const PineNut = layered("props", PineNut0);

// ------------------------------------------------------------------ 18. Skull (visible upper & lower teeth rows, worn flat)
const Skull0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4 / s}>
    {/* Cranium and cheekbone arches */}
    <path
      d="M -48 -14 A 52 52 0 1 1 48 -14 C 48 10 42 22 36 26 L 34 36 L 24 62 L -24 62 L -34 36 L -36 26 C -42 22 -48 10 -48 -14 Z"
      fill="#f3ebd8"
    />
    {/* Eye orbits */}
    <circle cx={-20} cy={-10} r={14} fill="#2f3245" />
    <circle cx={20} cy={-10} r={14} fill="#2f3245" />
    {/* Nasal cavity */}
    <path d="M 0 4 L 6 18 C 3 21 -3 21 -6 18 Z" fill="#2f3245" />

    {/* Upper jaw maxilla framing */}
    <path d="M -26 26 L 26 26 L 23 38 L -23 38 Z" fill="#eee5ce" strokeWidth={1.8 / s} />

    {/* VISIBLE UPPER ROW OF TEETH (worn flat along occlusal line y = 38) */}
    <rect x={-22} y={26} width={44} height={12} fill="#ffffff" strokeWidth={1.8 / s} />
    {[-15, -7, 0, 7, 15].map((tx) => (
      <path key={`u-${tx}`} d={`M ${tx} 26 L ${tx} 38`} strokeWidth={1.6 / s} />
    ))}

    {/* VISIBLE LOWER ROW OF TEETH (meets upper row at flat occlusal line y = 38) */}
    <rect x={-20} y={38} width={40} height={12} fill="#ffffff" strokeWidth={1.8 / s} />
    {[-13, -6, 0, 6, 13].map((tx) => (
      <path key={`l-${tx}`} d={`M ${tx} 38 L ${tx} 50`} strokeWidth={1.6 / s} />
    ))}

    {/* Horizontal flat attrition wear line where upper and lower bite together */}
    <path d="M -22 38 L 22 38" stroke={INK} strokeWidth={2.2 / s} />

    {/* Lower jaw (mandible) chin */}
    <path d="M -22 50 L -18 60 L 18 60 L 22 50" fill="none" strokeWidth={2.2 / s} />
  </g>
);
export const Skull = layered("props", Skull0);

// ------------------------------------------------------------------ 19. Microscope1683 & ModernMicroscope
const Microscope1683_0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    <rect x={-22} y={-80} width={44} height={90} rx={6} fill="#d6a43e" />
    <circle cx={0} cy={-44} r={8} fill="#bfe6f5" />
    <path d="M 0 10 L 0 44 M 0 -10 L 34 -44" stroke="#a67c24" strokeWidth={6} />
    <rect x={-24} y={44} width={48} height={12} rx={4} fill={PAL.woodDark} />
  </g>
);
export const Microscope1683 = layered("props", Microscope1683_0);

const ModernMicroscope0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    <rect x={-56} y={-14} width={112} height={22} rx={6} fill="#5c6672" />
    <path d="M 28 -14 L 28 -110 Q 28 -130 4 -130 L -16 -130" fill="none" stroke="#9aa3ad" strokeWidth={14} />
    <rect x={-32} y={-150} width={22} height={68} rx={4} transform="rotate(-18 -20 -120)" fill="#3d405b" />
    <rect x={-38} y={-54} width={66} height={10} rx={3} fill="#3d405b" />
  </g>
);
export const ModernMicroscope = layered("props", ModernMicroscope0);

// ------------------------------------------------------------------ 20. Billboard frame
const Billboard0: React.FC<{ readonly x: number; readonly y: number; readonly w?: number; readonly h?: number; readonly title?: string; readonly children?: React.ReactNode }> = ({
  x,
  y,
  w = 460,
  h = 280,
  title,
  children,
}) => (
  <g transform={`translate(${x} ${y})`} {...O} strokeWidth={2.6}>
    <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={12} fill={PAL.woodDark} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={PAL.paper} />
    {title && <T x={0} y={-h / 2 + 46} t={title} size={32} c={PAL.navy} />}
    {children}
  </g>
);
export const Billboard = layered("props", Billboard0);

// ------------------------------------------------------------------ 21. BloodVessel segment
const BloodVessel0: React.FC<{ readonly x: number; readonly y: number; readonly w?: number; readonly s?: number }> = ({ x, y, w = 420, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    <rect x={-w / 2} y={-50} width={w} height={100} rx={18} fill="#d95252" />
    <path d={`M ${-w / 2 + 24} 0 L ${w / 2 - 24} 0`} stroke="#f49d9d" strokeWidth={6} strokeDasharray="24 18" />
  </g>
);
export const BloodVessel = layered("props", BloodVessel0);

// ------------------------------------------------------------------ 22. HeartIcon
const HeartIcon0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4 / s}>
    <path d="M 0 46 C -64 4 -58 -52 -24 -52 C -8 -52 0 -36 0 -24 C 0 -36 8 -52 24 -52 C 58 -52 64 4 0 46 Z" fill="#e05252" />
  </g>
);
export const HeartIcon = layered("props", HeartIcon0);

// ------------------------------------------------------------------ 23. Bubble (dotted personal-space circle)
const Bubble0: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly r?: number;
  readonly label?: string;
  readonly labelY?: number;
  readonly now?: number;
}> = ({
  x,
  y,
  r = 210,
  label = "POLITE DISTANCE",
  labelY,
  now = 0,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle
      r={r}
      fill="none"
      stroke={PAL.coral}
      strokeWidth={5}
      strokeDasharray="16 14"
      strokeDashoffset={-now * 24}
    />
    {label && <T x={0} y={labelY ?? r + 38} t={label} size={30} c={PAL.coral} />}
  </g>
);
export const Bubble = layered("props", Bubble0);
