// Story 14 (SelfControl) copy of src/Detach/lib — stories never import another story's folder.
// Story 13 (Detach) copy of src/Overthink/lib — stories never import another story's folder.
// Story 12 (Overthink) copy of src/NoSleep/lib — stories never import another story's folder.
// Small on-screen pieces, copied unchanged from src/Aware/lib/bits.tsx (Story 08): the SVG frame, paper chips,
// in/out windows, speech bubbles, room-data bubbles, name-tag pop, thought cloud.
import React from "react";
import { popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { NameTag, PAL } from "./cast";
import { Txt } from "./ui";
import { QaDefs, layered, useQa } from "./qa";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const smooth = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export const Svg: React.FC<{ readonly children: React.ReactNode; readonly bg?: string }> = ({ children, bg }) => {
  const qa = useQa();
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0, background: qa ? "#000" : bg }}>
      <QaDefs />
      {children}
    </svg>
  );
};

/** Paper chip centred at (x, y); `p` = pop 0–1. `tick` adds a blue ✓ disc on the left. */
const Chip0: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly size?: number; readonly color?: string; readonly fill?: string; readonly tick?: boolean }> = ({
  x,
  y,
  t,
  p,
  size = 32,
  color = INK,
  fill = PAL.paper,
  tick,
}) => {
  if (p <= 0.01) return null;
  const w = t.length * size * 0.62 + 52 + (tick ? size * 1.3 : 0);
  const tx = tick ? size * 0.65 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.1, p)})`} opacity={Math.min(1, p * 1.5)}>
      <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.75} rx={14} fill={fill} {...O} strokeWidth={2.6} />
      {tick && (
        <g>
          <circle cx={-w / 2 + size * 0.95} cy={-size * 0.08} r={size * 0.52} fill={PAL.blue} {...O} />
          <path
            d={`M ${-w / 2 + size * 0.7} ${-size * 0.1} L ${-w / 2 + size * 0.9} ${size * 0.14} L ${-w / 2 + size * 1.22} ${-size * 0.32}`}
            fill="none"
            stroke={PAL.paper}
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
      <Txt x={tx} y={size * 0.32} t={t} size={size} color={color} />
    </g>
  );
};

/** 0 → 1 → 0 window: in over `a`…`a+fi`, out over `b`…`b+fo`. */
export const win = (now: number, a: number, b: number, fi = 0.35, fo = 0.35) => smooth(ramp(now, a, a + fi)) * (1 - smooth(ramp(now, b, b + fo)));

/** Speech bubble centred at (x, y) with up to two lines; tail toward (tx, ty). */
const Speech0: React.FC<{ readonly x: number; readonly y: number; readonly lines: readonly string[]; readonly tx: number; readonly ty: number; readonly p: number; readonly size?: number }> = ({
  x,
  y,
  lines,
  tx,
  ty,
  p,
  size = 30,
}) => {
  if (p <= 0.01) return null;
  const w = Math.max(...lines.map((l) => l.length)) * size * 0.56 + 60;
  const h = lines.length * size * 1.25 + 34;
  const bx = x - w / 2;
  const by = y - h / 2;
  const baseX = Math.max(bx + 40, Math.min(bx + w - 40, tx));
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)}) translate(${-x} ${-y})`} opacity={Math.min(1, p * 1.5)}>
      <path d={`M ${baseX - 20} ${by + h - 4} L ${tx} ${ty} L ${baseX + 18} ${by + h - 4} Z`} fill={PAL.paper} {...O} />
      <rect x={bx} y={by} width={w} height={h} rx={26} fill={PAL.paper} {...O} />
      <path d={`M ${baseX - 18} ${by + h - 1.5} L ${baseX + 16} ${by + h - 1.5}`} stroke={PAL.paper} strokeWidth={5} />
      {lines.map((l, i) => (
        <Txt key={i} x={x} y={by + 17 + size * (1.02 + i * 1.25)} t={l} size={size} />
      ))}
    </g>
  );
};

/** Little "room data" bubbles (as in the hook) — 0 dots, 1 eye, 2 wave, 3 heart. */
export const DataBubble: React.FC<{ readonly x: number; readonly y: number; readonly kind: number; readonly s: number }> = ({ x, y, kind, s }) => {
  const fill = [PAL.paper, PAL.skyLight, "#fde3c8", "#e9def5"][kind];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
      <rect x={-30} y={-24} width={60} height={46} rx={14} fill={fill} />
      {kind === 0 && [-12, 0, 12].map((dx) => <circle key={dx} cx={dx} cy={0} r={3.6} fill={INK} stroke="none" />)}
      {kind === 1 && (
        <g>
          <path d="M -16 0 Q 0 -14 16 0 Q 0 14 -16 0 Z" fill="#fff" strokeWidth={1.8} />
          <circle cx={0} cy={0} r={5} fill={INK} stroke="none" />
        </g>
      )}
      {kind === 2 && <path d="M -16 0 L -10 0 L -6 -10 L 0 10 L 4 -6 L 8 4 L 16 0" fill="none" strokeWidth={2.4} />}
      {kind === 3 && <path d="M 0 10 C -16 -2 -9 -16 0 -8 C 9 -16 16 -2 0 10 Z" fill={PAL.coral} strokeWidth={1.8} />}
    </g>
  );
};
// Ethan's bubbles at the Mark beat: an arc on his right and above (clear of Mark, the bulb and his own face)

const NameTagPop0: React.FC<{ readonly now: number; readonly at: number; readonly x: number; readonly y: number; readonly name: string; readonly sub?: string }> = ({ now, at: t, x, y, name, sub }) => {
  const p = popAt(now, t);
  if (p <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)}) translate(${-x} ${-y})`} opacity={Math.min(1, p * 1.5)}>
      <NameTag x={x} y={y} name={name} sub={sub} />
    </g>
  );
};

/** Thought cloud centred at (x, y) with three small puffs down to `from` (the thinker's head). */
const ThoughtCloud0: React.FC<{ readonly x: number; readonly y: number; readonly from: { readonly x: number; readonly y: number }; readonly p: number; readonly children?: React.ReactNode }> = ({
  x,
  y,
  from,
  p,
  children,
}) => {
  if (p <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)}) translate(${-x} ${-y})`} opacity={Math.min(1, p * 1.5)}>
      {[0.25, 0.5, 0.75].map((k, i) => (
        <circle key={k} cx={lerp(from.x, x, k)} cy={lerp(from.y, y + 70, k)} r={8 + i * 5} fill={PAL.paper} {...O} />
      ))}
      <g fill={PAL.paper} {...O}>
        <ellipse cx={x} cy={y} rx={120} ry={72} />
      </g>
      {[[-80, -30, 46], [-20, -54, 50], [50, -44, 48], [96, 0, 40], [40, 42, 46], [-50, 40, 46], [-104, 6, 38]].map(([dx, dy, r], i) => (
        <circle key={i} cx={x + dx} cy={y + dy} r={r} fill={PAL.paper} {...O} />
      ))}
      <ellipse cx={x} cy={y} rx={118} ry={70} fill={PAL.paper} stroke="none" />
      {children}
    </g>
  );
};

// QA layers (lib/qa.tsx): each of these is one overlay element
export const Chip = layered("overlay", Chip0);
export const Speech = layered("overlay", Speech0);
export const NameTagPop = layered("overlay", NameTagPop0);
export const ThoughtCloud = layered("overlay", ThoughtCloud0);
