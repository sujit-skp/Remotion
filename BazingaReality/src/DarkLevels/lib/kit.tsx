// Story 17.3 (DarkLevels) copy of Story 17.2 src/LabTests/lib, itself a copy of Story 17.1 src/Dopamine/lib (itself from Story 17 Witness) — stories never import another story's folder.
// Story 17 (Witness) copy of Story 16 (Bed), itself a copy of Teeth, originally src/SelfControl/lib — stories never import another story's folder.
// Shared widgets: math helpers (clamp01, lerp, ease, pop, fr), board cards (BoardTitle, BigNum, Tally, Bars, Cycle,
// VsPanels, Mark, Sticky, Src, ToolCard, WordPill), and BrainSide. All text: stroke none, ≥ 30 px on screen.
import React from "react";
import { FPS, HAND_FONT, popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { PAL } from "./cast";
import { Txt } from "./ui";
import { layered } from "./qa";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const smooth = (k: number) => k * k * (3 - 2 * k);
export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** eased 0→1 between a and b */
export const ease = (now: number, a: number, b: number) => smooth(ramp(now, a, b));
/** spring pop 0→~1 from t (0 before) */
export const pop = (now: number, t: number) => (now < t ? 0 : popAt(now, t));
export const CHALK = "#fdf6e3";
export const CHALK_Y = "#ffd75e";

// ------------------------------------------------------------------ board pieces
/** Chalk title at the top of a board. */
const BoardTitle0: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly size?: number }> = ({ x, y, t, p, size = 54 }) =>
  p <= 0.01 ? null : (
    <g opacity={clamp01(p)}>
      <Txt x={x} y={y} t={t} size={size} color={CHALK} />
      <path d={`M ${x - t.length * size * 0.3} ${y + 18} L ${x - t.length * size * 0.3 + t.length * size * 0.6 * clamp01(p)} ${y + 18}`} stroke={CHALK_Y} strokeWidth={4} strokeLinecap="round" />
    </g>
  );

/** Big counting number with a caption and an optional source line. `count` = the value it counts to (decimals = `dp`). */
const BigNum0: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly now: number;
  readonly at: number;
  readonly count: number;
  readonly dp?: number;
  readonly suffix?: string;
  readonly prefix?: string;
  readonly cap?: string;
  readonly src?: string;
  readonly size?: number;
  readonly color?: string;
  readonly capColor?: string;
}> = ({ x, y, now, at, count, dp = 0, suffix = "", prefix = "", cap, src, size = 170, color = CHALK_Y, capColor = CHALK }) => {
  if (now < at) return null;
  const p = pop(now, at);
  const v = count * ease(now, at, at + 1.1);
  return (
    <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * Math.min(1, p)})`} opacity={Math.min(1, p * 1.6)}>
      <Txt x={0} y={0} t={`${prefix}${v.toFixed(dp)}${suffix}`} size={size} color={color} />
      {cap && <Txt x={0} y={size * 0.48} t={cap} size={44} color={capColor} />}
      {src && <Txt x={0} y={size * 0.48 + 58} t={src} size={30} color="#bfe3d9" font={HAND_FONT} />}
    </g>
  );
};

/** A small stick person icon (for tallies), feet at (x, y), height ~h. */
const Mini: React.FC<{ readonly x: number; readonly y: number; readonly h?: number; readonly c: string; readonly o?: number }> = ({ x, y, h = 70, c, o = 1 }) => (
  <g opacity={o} {...O} strokeWidth={2}>
    <circle cx={x} cy={y - h * 0.82} r={h * 0.16} fill={c} />
    <path d={`M ${x - h * 0.2} ${y} L ${x - h * 0.2} ${y - h * 0.42} Q ${x} ${y - h * 0.68} ${x + h * 0.2} ${y - h * 0.42} L ${x + h * 0.2} ${y} Z`} fill={c} />
  </g>
);
/** Tally rows: each row a label + n of `of` mini people filled (the rest pale). `p` reveals left → right. */
const Tally0: React.FC<{ readonly x: number; readonly y: number; readonly rows: readonly { readonly label: string; readonly n: number; readonly of: number; readonly c: string }[]; readonly p: readonly number[]; readonly gap?: number; readonly maxW?: number }> = ({
  x,
  y,
  rows,
  p,
  gap = 150,
  maxW = 760,
}) => (
  <g>
    {rows.map((r, i) => {
      const k = p[i] ?? 0;
      if (k <= 0.01) return null;
      const per = Math.min(36, maxW / Math.max(...rows.map((q) => q.of)));
      return (
        <g key={r.label} opacity={Math.min(1, k * 2)}>
          <Txt x={x} y={y + i * gap} t={r.label} size={40} color={CHALK} anchor="end" />
          {Array.from({ length: r.of }, (_, j) => (
            <Mini key={j} x={x + 40 + j * per} y={y + i * gap + 14} h={Math.min(66, per * 1.9)} c={j < r.n * clamp01(k * 1.4) ? r.c : "#5f8f87"} o={j / r.of < k * 1.2 ? 1 : 0} />
          ))}
          <Txt x={x + 60 + r.of * per} y={y + i * gap} t={`${r.n} / ${r.of}`} size={44} color={CHALK_Y} anchor="start" />
        </g>
      );
    })}
  </g>
);

/** Vertical bars on a board: base line at y, each bar grows to v / max × h. */
const Bars0: React.FC<{ readonly x: number; readonly y: number; readonly h?: number; readonly bars: readonly { readonly label: string; readonly v: number; readonly c: string; readonly tag?: string }[]; readonly p: readonly number[]; readonly max?: number; readonly gap?: number }> = ({
  x,
  y,
  h = 300,
  bars,
  p,
  max = 1,
  gap = 300,
}) => (
  <g>
    <path d={`M ${x - 60} ${y} L ${x + gap * (bars.length - 1) + 160} ${y}`} stroke={CHALK} strokeWidth={4} strokeLinecap="round" />
    {bars.map((b, i) => {
      const k = smooth(clamp01(p[i] ?? 0));
      const bh = (b.v / max) * h * k;
      const bx = x + i * gap;
      return (
        <g key={b.label} opacity={Math.min(1, (p[i] ?? 0) * 3)}>
          <rect x={bx} y={y - bh} width={110} height={bh} rx={8} fill={b.c} {...O} />
          <Txt x={bx + 55} y={y + 50} t={b.label} size={32} color={CHALK} />
          {b.tag && k > 0.9 && <Txt x={bx + 55} y={y - bh - 18} t={b.tag} size={36} color={CHALK_Y} />}
        </g>
      );
    })}
  </g>
);

/** A loop diagram: labels around a circle with arrows between them; `p` reveals labels in order, `spin` turns a marker. */
const Cycle0: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly labels: readonly string[]; readonly p: number; readonly spin?: number; readonly size?: number; readonly panel?: boolean }> = ({
  x,
  y,
  r,
  labels,
  p,
  spin = 0,
  size = 34,
  panel = true,
}) => {
  const n = labels.length;
  const P = (i: number) => ({ x: x + Math.sin((i / n) * 2 * Math.PI) * r, y: y - Math.cos((i / n) * 2 * Math.PI) * r });
  return (
    <g>
      {labels.map((l, i) => {
        const k = clamp01(p * n - i);
        if (k <= 0.01) return null;
        const a = P(i);
        const b = P(i + 1);
        const am = ((i + 0.5) / n) * 2 * Math.PI;
        const mx = x + Math.sin(am) * r * 1.02;
        const my = y - Math.cos(am) * r * 1.02;
        const w = l.length * size * 0.6 + 40;
        return (
          <g key={l} opacity={k}>
            {clamp01(p * n - i - 0.5) > 0 && <path d={`M ${a.x} ${a.y} Q ${mx + (mx - x) * 0.25} ${my + (my - y) * 0.25} ${b.x} ${b.y}`} fill="none" stroke={CHALK_Y} strokeWidth={5} strokeDasharray="14 10" />}
            {panel && <rect x={a.x - w / 2} y={a.y - size * 0.95} width={w} height={size * 1.6} rx={14} fill={PAL.paper} {...O} />}
            <Txt x={a.x} y={a.y + size * 0.3} t={l} size={size} color={panel ? PAL.navy : CHALK} />
          </g>
        );
      })}
      {p >= 1 && (
        <circle cx={x + Math.sin(spin) * r * 0.62} cy={y - Math.cos(spin) * r * 0.62} r={12} fill={PAL.coral} {...O} />
      )}
    </g>
  );
};

/** A-vs-B: two paper panels side by side with a heading and lines, an optional ✓ / ✗ (blue vs orange, shape too). */
const VsPanels0: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly a: { readonly h: string; readonly lines: readonly string[]; readonly mark?: "tick" | "cross" };
  readonly b: { readonly h: string; readonly lines: readonly string[]; readonly mark?: "tick" | "cross" };
  readonly pa: number;
  readonly pb: number;
  readonly w?: number;
  readonly hgt?: number;
}> = ({ x, y, a, b, pa, pb, w = 500, hgt = 300 }) => (
  <g>
    {[
      { d: a, p: pa, cx: x - w / 2 - 30 },
      { d: b, p: pb, cx: x + w / 2 + 30 },
    ].map(({ d, p, cx }) =>
      p <= 0.01 ? null : (
        <g key={d.h} transform={`translate(${cx} ${y}) scale(${0.7 + 0.3 * Math.min(1, p)})`} opacity={Math.min(1, p * 1.6)}>
          <rect x={-w / 2} y={-hgt / 2} width={w} height={hgt} rx={22} fill={PAL.paper} {...O} strokeWidth={2.6} />
          <Txt x={0} y={-hgt / 2 + 62} t={d.h} size={40} color={PAL.navy} />
          {d.lines.map((l, i) => (
            <Txt key={l} x={0} y={-hgt / 2 + 128 + i * 50} t={l} size={34} font={HAND_FONT} color={INK} />
          ))}
          {d.mark && <Mark x={w / 2 - 4} y={-hgt / 2 + 4} kind={d.mark} />}
        </g>
      ),
    )}
  </g>
);

/** ✓ (blue disc) or ✗ (orange disc). */
export const Mark: React.FC<{ readonly x: number; readonly y: number; readonly kind: "tick" | "cross"; readonly r?: number }> = ({ x, y, kind, r = 28 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={kind === "tick" ? PAL.good : PAL.bad} {...O} />
    {kind === "tick" ? (
      <path d={`M ${x - r * 0.45} ${y} L ${x - r * 0.1} ${y + r * 0.38} L ${x + r * 0.5} ${y - r * 0.4}`} stroke={PAL.paper} strokeWidth={r * 0.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path d={`M ${x - r * 0.38} ${y - r * 0.38} L ${x + r * 0.38} ${y + r * 0.38} M ${x + r * 0.38} ${y - r * 0.38} L ${x - r * 0.38} ${y + r * 0.38}`} stroke={PAL.paper} strokeWidth={r * 0.2} strokeLinecap="round" />
    )}
  </g>
);

/** Sticky note with handwriting (up to 3 lines), centre at (x, y), slight tilt. */
const Sticky0: React.FC<{ readonly x: number; readonly y: number; readonly lines: readonly string[]; readonly p: number; readonly c?: string; readonly rot?: number; readonly w?: number; readonly size?: number }> = ({
  x,
  y,
  lines,
  p,
  c = "#fff2a8",
  rot = -3,
  w = 340,
  size = 34,
}) => {
  if (p <= 0.01) return null;
  const h = 70 + lines.length * size * 1.25;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.6 + 0.4 * Math.min(1, p)})`} opacity={Math.min(1, p * 1.6)}>
      <rect x={-w / 2 + 6} y={-h / 2 + 6} width={w} height={h} fill={INK} opacity={0.15} stroke="none" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={c} {...O} />
      {lines.map((l, i) => (
        <Txt key={l} x={0} y={-h / 2 + 52 + i * size * 1.25} t={l} size={size} font={HAND_FONT} color={INK} />
      ))}
    </g>
  );
};

/** Source chip: small paper pill with the study (who · where · year). Centre at (x, y). */
const Src0: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly size?: number }> = ({ x, y, t, p, size: sz = 34 }) => {
  if (p <= 0.01) return null;
  const size = Math.max(34, sz); // readable-labels rule: ≥ 34 px at 1080p
  const w = t.length * size * 0.56 + 48;
  return (
    <g opacity={clamp01(p * 1.5)} transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-size * 0.9} width={w} height={size * 1.6} rx={size * 0.8} fill={PAL.navy} {...O} />
      <Txt x={0} y={size * 0.32} t={t} size={size} color={PAL.paper} />
    </g>
  );
};

// ------------------------------------------------------------------ brain diagram (side view, facing left = front)
/** Side-view brain (front on the LEFT), centre (x, y), width ~ 520 × s. `dmn` 0–1 lights the region spots;
 *  `sg` 0–1 lights a sub-region dot; `cable` 0–1 draws a link; `task` 0–1 lights outer spots. */
export const BrainSide: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly dmn?: number; readonly sg?: number; readonly cable?: number; readonly task?: number; readonly sgDim?: number; readonly pulse?: number }> = ({
  x,
  y,
  s = 1,
  dmn = 0,
  sg = 0,
  cable = 0,
  task = 0,
  sgDim = 0,
  pulse = 0,
}) => {
  const glow = (cx: number, cy: number, r: number, c: string, o: number) =>
    o > 0.01 ? (
      <g opacity={o}>
        <circle cx={cx} cy={cy} r={r * 1.5} fill={c} opacity={0.35} stroke="none" />
        <circle cx={cx} cy={cy} r={r} fill={c} stroke={INK} strokeWidth={2 / s} />
      </g>
    ) : null;
  const DMN: readonly (readonly [number, number, number])[] = [
    [-170, -40, 46],
    [60, -120, 50],
    [170, -20, 40],
    [10, 60, 34],
  ];
  const TASK: readonly (readonly [number, number, number])[] = [
    [-90, -150, 34],
    [130, -150, 30],
    [220, 70, 30],
  ];
  const sgP = { x: -150, y: 50 };
  const k = 1 + 0.06 * pulse;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M -250 20 Q -270 -120 -150 -190 Q -40 -250 90 -220 Q 230 -190 260 -70 Q 290 40 220 110 Q 160 160 60 140 Q 0 190 -60 150 Q -150 160 -210 110 Q -260 80 -250 20 Z"
        fill="#f6c6d4"
        stroke={INK}
        strokeWidth={2.6 / s}
      />
      <path d="M 160 120 Q 200 180 180 250 L 140 250 Q 150 190 110 140" fill="#efb3c4" stroke={INK} strokeWidth={2.4 / s} />
      <path d="M 120 120 Q 200 120 240 80 Q 250 130 200 150 Q 150 160 120 120 Z" fill="#e8a2b7" stroke={INK} strokeWidth={2 / s} />
      {["M -200 -60 Q -150 -90 -120 -40", "M -60 -180 Q -40 -120 -90 -80", "M 40 -190 Q 20 -140 70 -110", "M 150 -160 Q 120 -110 170 -80", "M -140 60 Q -60 40 0 80", "M 60 40 Q 120 0 200 30", "M -40 -40 Q 20 -60 60 -20"].map((d) => (
        <path key={d} d={d} fill="none" stroke="#c87a92" strokeWidth={3 / s} strokeLinecap="round" />
      ))}
      {TASK.map(([cx, cy, r]) => (
        <g key={`t${cx}`}>{glow(cx, cy, r, "#7fb3e8", task)}</g>
      ))}
      {DMN.map(([cx, cy, r]) => (
        <g key={`d${cx}`}>{glow(cx, cy, r * k, PAL.mustard, dmn)}</g>
      ))}
      {cable > 0.01 && (
        <path d={`M ${sgP.x} ${sgP.y} Q ${-60} ${-10} ${-170 + (60 + 170) * cable} ${-40 - 80 * cable}`} fill="none" stroke={PAL.plum} strokeWidth={14 + 6 * cable} strokeLinecap="round" opacity={0.9} />
      )}
      {sg > 0.01 && (
        <g opacity={sg * (1 - 0.65 * sgDim)}>
          <circle cx={sgP.x} cy={sgP.y} r={40 * (1 - 0.3 * sgDim)} fill="#8db4e8" opacity={0.4} stroke="none" />
          <circle cx={sgP.x} cy={sgP.y} r={20} fill="#5b7fc7" stroke={INK} strokeWidth={2 / s} />
        </g>
      )}
    </g>
  );
};

// ------------------------------------------------------------------ numbered cards + word pills
export const TOOL_COLORS = [PAL.blue, PAL.orange, PAL.teal, PAL.plum, PAL.sage, PAL.coral] as const;
/** A big numbered card (number disc + title), centre (x, y). */
const ToolCard0: React.FC<{ readonly x: number; readonly y: number; readonly n: number; readonly t: string; readonly p: number; readonly w?: number }> = ({ x, y, n, t, p, w }) => {
  if (p <= 0.01) return null;
  const W = w ?? t.length * 30 + 190;
  const c = TOOL_COLORS[(n - 1) % TOOL_COLORS.length];
  return (
    <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * Math.min(1, p)}) rotate(${(1 - Math.min(1, p)) * -8})`} opacity={Math.min(1, p * 1.6)}>
      <rect x={-W / 2 + 8} y={-62} width={W} height={124} rx={24} fill={INK} opacity={0.16} stroke="none" />
      <rect x={-W / 2} y={-70} width={W} height={124} rx={24} fill={PAL.paper} {...O} strokeWidth={2.8} />
      <rect x={-W / 2} y={-70} width={110} height={124} rx={24} fill={c} {...O} strokeWidth={2.8} />
      <Txt x={-W / 2 + 55} y={8} t={String(n)} size={64} color={PAL.paper} />
      <Txt x={55} y={4} t={t} size={46} color={PAL.navy} />
    </g>
  );
};

/** Word balloon: x, y centre; plain paper pill. */
const WordPill0: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly o?: number; readonly size?: number; readonly rot?: number }> = ({ x, y, t, o = 1, size = 38, rot = 0 }) => {
  if (o <= 0.01) return null;
  const w = t.length * size * 0.62 + 36;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-w / 2} y={-size * 0.9} width={w} height={size * 1.55} rx={size * 0.7} fill={PAL.paper} {...O} />
      <Txt x={0} y={size * 0.3} t={t} size={size} color={PAL.navy} />
    </g>
  );
};

/** seconds → frames helper for frame-based wobbles */
export const fr = (s: number) => Math.round(s * FPS);

// QA layers (lib/qa.tsx): each of these is one overlay element
export const BoardTitle = layered("overlay", BoardTitle0);
export const BigNum = layered("overlay", BigNum0);
export const Tally = layered("overlay", Tally0);
export const Bars = layered("overlay", Bars0);
export const Cycle = layered("overlay", Cycle0);
export const VsPanels = layered("overlay", VsPanels0);
export const Sticky = layered("overlay", Sticky0);
export const Src = layered("overlay", Src0);
export const ToolCard = layered("overlay", ToolCard0);
export const WordPill = layered("overlay", WordPill0);
