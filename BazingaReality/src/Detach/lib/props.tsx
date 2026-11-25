// Story 13 recurring props: the REMOTE (buttons = your triggers), the JAGGED BUBBLE (an incoming provocation that
// bounces off Kai's field), the FISHHOOK (the four hidden hooks), red STRINGS (the leash), and small icons.
import React from "react";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { INK, O, PAL } from "./cast";

/** A TV remote (centre x, y; ~ 70×170 at s 1). `lit` = index of the glowing button (−1 none); `labels` print on a side tag. */
export const Remote: React.FC<{ readonly x?: number; readonly y?: number; readonly s?: number; readonly rot?: number; readonly lit?: number; readonly glow?: number }> = ({ x = 0, y = 0, s = 1, rot = 0, lit = -1, glow = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    <rect x={-34} y={-86} width={68} height={172} rx={18} fill="#2d3142" />
    <circle cx={0} cy={-58} r={11} fill={lit === 0 ? "#ff5a3c" : "#e76f51"} />
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const bx = (i % 2 ? 13 : -13);
      const by = -22 + Math.floor(i / 2) * 30;
      const on = lit === i + 1;
      return (
        <g key={i}>
          {on && <circle cx={bx} cy={by} r={16 * glow} fill="#ff5a3c" opacity={0.35} stroke="none" />}
          <rect x={bx - 9} y={by - 7} width={18} height={14} rx={4} fill={on ? "#ff7a5c" : "#8a94a6"} strokeWidth={1.4 / s} />
        </g>
      );
    })}
  </g>
);

/** Big floating remote with labelled buttons (the Act II "universal remote"). Centre x, y; each label lights at its time. */
export const BigRemote: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly labels: readonly string[]; readonly lit?: number; readonly shown?: readonly number[]; readonly rot?: number }> = ({
  x, y, s = 1, labels, lit = -1, shown, rot = 0,
}) => {
  const n = labels.length;
  const h = 150 + n * 92;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...O} strokeWidth={2.4 / s}>
      <rect x={-150} y={-h / 2} width={300} height={h} rx={46} fill="#2d3142" />
      <rect x={-118} y={-h / 2 + 22} width={236} height={60} rx={14} fill="#1d2030" />
      <circle cx={92} cy={-h / 2 + 52} r={14} fill="#e76f51" />
      <text x={-96} y={-h / 2 + 62} fontFamily={TITLE_FONT} fontSize={28} fill="#8fd3e0" stroke="none">YOUR TRIGGERS</text>
      {labels.map((t, i) => {
        const by = -h / 2 + 128 + i * 92;
        const on = lit === i;
        const vis = shown ? shown[i] ?? 0 : 1;
        return (
          <g key={t} opacity={0.35 + 0.65 * vis}>
            {on && <rect x={-134} y={by - 40} width={268} height={80} rx={26} fill="#ff5a3c" opacity={0.45} stroke="none" />}
            <rect x={-118} y={by - 30} width={236} height={60} rx={20} fill={on ? "#ff7a5c" : "#e2e6f0"} />
            <text x={0} y={by + 11} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={on ? "#fff" : INK} stroke="none">
              {t}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/** Points of a spiky bubble around an ellipse (rx, ry), `n` spikes. */
const spiky = (rx: number, ry: number, n: number, depth: number) => {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2;
    const k = i % 2 ? 1 - depth : 1 + depth * 0.35;
    pts.push(`${(Math.cos(a) * rx * k).toFixed(1)},${(Math.sin(a) * ry * k).toFixed(1)}`);
  }
  return `M ${pts.join(" L ")} Z`;
};

/** A jagged angry speech bubble (centre x, y) with short text. `hot` 0–1 shifts coral → red; `rot` tilts it. */
export const Jagged: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly s?: number; readonly rot?: number; readonly o?: number; readonly size?: number; readonly color?: string }> = ({
  x, y, t, s = 1, rot = 0, o = 1, size = 30, color = "#e76f51",
}) => {
  if (o <= 0.01 || s <= 0.01) return null;
  const rx = Math.max(90, t.length * size * 0.33 + 40);
  const ry = size * 1.55;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <path d={spiky(rx, ry, 11, 0.2)} fill={color} {...O} strokeWidth={2.4 / s} />
      <path d={spiky(rx * 0.86, ry * 0.8, 11, 0.12)} fill="#ffd9c9" stroke="none" opacity={0.95} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={size} fill={INK} stroke="none">
        {t}
      </text>
    </g>
  );
};

/** Flight of a jagged bubble from (x0,y0) toward a target, hitting a field of radius r around (tx,ty) at `hit`
 *  (absolute s) and ricocheting off and fading. Returns the bubble's pose at `now`. */
export const ricochet = (now: number, start: number, hit: number, x0: number, y0: number, tx: number, ty: number, r: number, spin = 1) => {
  if (now < start) return null;
  const dx = tx - x0;
  const dy = ty - y0;
  const d = Math.hypot(dx, dy) || 1;
  const ix = tx - (dx / d) * r;
  const iy = ty - (dy / d) * r;
  if (now <= hit) {
    const k = (now - start) / Math.max(0.01, hit - start);
    const e = k * k * (3 - 2 * k) * 0.3 + k * 0.7;
    return { x: x0 + (ix - x0) * e, y: y0 + (iy - y0) * e, rot: (1 - e) * 8 * spin, o: Math.min(1, (now - start) / 0.2), s: 1 };
  }
  const u = now - hit;
  // bounce back out and up, falling with gravity, fading over 1.1 s
  const bx = ix - (dx / d) * 260 * u + spin * 90 * u;
  const by = iy - (dy / d) * 180 * u - 260 * u + 420 * u * u;
  return { x: bx, y: by, rot: spin * 120 * u, o: Math.max(0, 1 - u / 1.1), s: 1 - 0.25 * Math.min(1, u) };
};

/** A burst of small sparks where a bubble hits the field (centre x, y), 0.5 s long from `t`. */
export const Sparks: React.FC<{ readonly now: number; readonly t: number; readonly x: number; readonly y: number; readonly c?: string }> = ({ now, t, x, y, c = "#3fc7dd" }) => {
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

/** A metal fishhook hanging from a line (eye at x, y; ~ 150 tall at s 1), with a hanging label tag. */
export const FishHook: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly line?: number; readonly label?: string; readonly n?: number; readonly swing?: number; readonly glint?: number }> = ({
  x, y, s = 1, line = 300, label, n, swing = 0, glint = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${swing})`}>
    <path d={`M 0 ${-line} L 0 0`} stroke="#5c6672" strokeWidth={3} />
    <g transform={`scale(${s})`} {...O} strokeWidth={2.2 / s}>
      <circle cx={0} cy={8} r={9} fill="none" strokeWidth={9 / 1} stroke={INK} />
      <circle cx={0} cy={8} r={9} fill="none" strokeWidth={5} stroke="#c7ced9" />
      <path d="M 0 17 L 0 100 Q 0 150 -40 146 Q -76 140 -72 96" fill="none" strokeWidth={12} stroke={INK} />
      <path d="M 0 17 L 0 100 Q 0 150 -40 146 Q -76 140 -72 96" fill="none" strokeWidth={7} stroke="#c7ced9" />
      <path d="M -72 96 L -58 112 L -78 116 Z" fill="#c7ced9" />
      {glint > 0 && <path d="M 4 40 L 4 80" stroke="#ffffff" strokeWidth={3} opacity={glint} />}
    </g>
    {label && (
      <g transform={`translate(${46 * s} ${70 * s})`}>
        <path d={`M 0 0 L ${-30 * s} ${-40 * s}`} stroke="#5c6672" strokeWidth={2} />
        <rect x={0} y={-26} width={label.length * 17 + 56} height={52} rx={12} fill={PAL.paper} {...O} strokeWidth={2.2} />
        {n !== undefined && (
          <g>
            <circle cx={26} cy={0} r={17} fill={PAL.coral} {...O} strokeWidth={2} />
            <text x={26} y={9} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={24} fill="#fff" stroke="none">{n}</text>
          </g>
        )}
        <text x={n !== undefined ? 50 : 22} y={10} fontFamily={TITLE_FONT} fontSize={28} fill={INK} stroke="none">
          {label}
        </text>
      </g>
    )}
  </g>
);

/** Red strings (the leash) from a point on Kai to each holder point; `p` draws them in, `snap` 0–1 breaks them. */
export const Strings: React.FC<{ readonly from: { readonly x: number; readonly y: number }; readonly to: readonly { readonly x: number; readonly y: number }[]; readonly p: number; readonly snap?: number; readonly now: number }> = ({
  from, to, p, snap = 0, now,
}) => {
  if (p <= 0.01) return null;
  return (
    <g opacity={1 - snap * 0.9}>
      {to.map((q, i) => {
        const mx = (from.x + q.x) / 2;
        const my = (from.y + q.y) / 2 + 40 + Math.sin(now * 2 + i) * 8;
        if (snap > 0.01) {
          // two halves curling back to their ends
          const k = 0.5 * (1 - snap);
          const ax = from.x + (mx - from.x) * k;
          const ay = from.y + (my - from.y) * k + snap * 60;
          const bx = q.x + (mx - q.x) * k;
          const by = q.y + (my - q.y) * k + snap * 60;
          return (
            <g key={i}>
              <path d={`M ${from.x} ${from.y} Q ${(from.x + ax) / 2} ${(from.y + ay) / 2 + 20} ${ax} ${ay}`} stroke="#d63b2a" strokeWidth={3.5} fill="none" />
              <path d={`M ${q.x} ${q.y} Q ${(q.x + bx) / 2} ${(q.y + by) / 2 + 20} ${bx} ${by}`} stroke="#d63b2a" strokeWidth={3.5} fill="none" />
            </g>
          );
        }
        const len = 1;
        return (
          <path key={i} d={`M ${from.x} ${from.y} Q ${mx} ${my} ${q.x} ${q.y}`} stroke="#d63b2a" strokeWidth={3.5} fill="none" pathLength={len} strokeDasharray={`${p} 1`} />
        );
      })}
      {to.map((q, i) => (
        <circle key={`d${i}`} cx={q.x} cy={q.y} r={5} fill="#d63b2a" opacity={p} />
      ))}
    </g>
  );
};
