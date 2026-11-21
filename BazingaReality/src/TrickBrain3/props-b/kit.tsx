// Builder-B kit (S4–S6): crop-safe labels, thought bubbles, meters, the vicious-cycle loop and small props.
// Every label here is placed with keepInView() against the scene camera, so it stays >= 60 px inside the frame
// ON SCREEN for its whole life (the v3 crop rule).
import React from "react";
import { HandText } from "../../ExtremeWealth/lib/draw";
import { FLOOR_Y, GOLD, GREEN, INK, RED, TITLE_FONT, WHITE, popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { CamKey } from "../../WhenYouDie/lib/camera";
import { CakeSlice, Plate, SoggyBroccoli } from "../../TrickBrain/part1/props";
import { keepInView, useSid } from "../view";

export type CamRef = { readonly keys: readonly CamKey[]; readonly worldW: number };

// 0 before t, springs to 1 at t, shrinks back to 0 over `out` s after `until`
export const showAt = (now: number, t: number, until = Infinity, out = 0.3) => {
  if (now < t) {
    return 0;
  }
  const k = popAt(now, t, 14, 200);
  return until === Infinity ? k : k * (1 - ramp(now, until, until + out));
};
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const sm = (k: number) => {
  const c = Math.min(1, Math.max(0, k));
  return c * c * (3 - 2 * c);
};
// eased 0..1 between a and b
export const ek = (now: number, a: number, b: number) => sm((now - a) / Math.max(0.001, b - a));

const pillW = (text: string, size: number) => Math.max(...text.split("\n").map((l) => l.length)) * size * 0.62 + 60;
const pillH = (text: string, size: number) => text.split("\n").length * size * 1.08 + 34;

// A bold pill label (world coords) that pops at `at`, leaves at `until` and is kept inside the current view.
export const Lbl: React.FC<{
  readonly now: number;
  readonly cam: CamRef;
  readonly x: number;
  readonly y: number;
  readonly text: string;
  readonly at: number;
  readonly until?: number;
  readonly size?: number;
  readonly bg?: string;
  readonly color?: string;
  readonly rot?: number;
}> = ({ now, cam, x, y, text, at, until = Infinity, size = 54, bg = GOLD, color = INK, rot = -3 }) => {
  const s = showAt(now, at, until);
  if (s < 0.01) {
    return null;
  }
  const w = pillW(text, size);
  const h = pillH(text, size);
  const p = keepInView(cam.keys, now, x, y, w / 2 + 12, h / 2 + 12, 60, cam.worldW);
  const lines = text.split("\n");
  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${rot}) scale(${s})`}>
      <rect x={-w / 2 + 7} y={-h / 2 + 8} width={w} height={h} rx={Math.min(30, h / 2)} fill={INK} stroke="none" opacity={0.85} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={Math.min(30, h / 2)} fill={bg} strokeWidth={6} />
      {lines.map((l, i) => (
        <text key={i} x={0} y={(i - (lines.length - 1) / 2) * size * 1.08 + size * 0.36} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={size} fill={color} stroke="none">
          {l}
        </text>
      ))}
    </g>
  );
};

// Name tag for a real person: name + a small subtitle line (kept in view)
export const NameTag: React.FC<{ readonly now: number; readonly cam: CamRef; readonly x: number; readonly y: number; readonly name: string; readonly sub: string; readonly at: number; readonly until?: number; readonly color?: string }> = ({
  now,
  cam,
  x,
  y,
  name,
  sub,
  at,
  until = Infinity,
  color = "#1f63c6",
}) => {
  const s = showAt(now, at, until);
  if (s < 0.01) {
    return null;
  }
  const w = Math.max(name.length * 30, sub.length * 19) + 70;
  const h = 118;
  const p = keepInView(cam.keys, now, x, y, w / 2 + 10, h / 2 + 10, 60, cam.worldW);
  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(-2) scale(${s})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={WHITE} strokeWidth={6} />
      <rect x={-w / 2} y={-h / 2} width={w} height={62} rx={18} fill={color} strokeWidth={6} />
      <text x={0} y={-h / 2 + 46} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill={WHITE} stroke="none">
        {name}
      </text>
      <HandText x={0} y={h / 2 - 26} text={sub} size={32} color={INK} />
    </g>
  );
};

// Thought bubble: cloudy rim around a w x h window whose content is drawn in 1920x1080 frame coords (cover-fit,
// clipped), with three trailing puffs down to (tx, ty). `s` pops the whole bubble.
export const Thought: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly tx: number;
  readonly ty: number;
  readonly s: number;
  readonly bg?: string;
  // optional content framing: frame point (cx, cy) at the bubble centre, scaled by k (default: cover-fit 1920x1080)
  readonly view?: { readonly cx: number; readonly cy: number; readonly k: number };
  readonly children?: React.ReactNode;
}> = ({ x, y, w, h, tx, ty, s, bg = "#fff7d6", view, children }) => {
  const id = useSid();
  if (s < 0.01) {
    return null;
  }
  const k = Math.max(w / 1920, h / 1080);
  const puffs: [number, number, number][] = [];
  const n = 14;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    puffs.push([Math.cos(a) * (w / 2 + 6), Math.sin(a) * (h / 2 + 6), 46 + (i % 3) * 8]);
  }
  return (
    <g>
      {[0.25, 0.5, 0.72].map((f, i) => (
        <circle key={f} cx={lerp(tx, x, f)} cy={lerp(ty, y + h / 2, f)} r={(10 + i * 9) * s} fill={WHITE} strokeWidth={5} opacity={ramp(s, 0.3 + i * 0.2, 0.5 + i * 0.2)} />
      ))}
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <defs>
          <clipPath id={`${id}t`}>
            <ellipse cx={0} cy={0} rx={w / 2} ry={h / 2} />
          </clipPath>
        </defs>
        {puffs.map(([px, py, r], i) => (
          <circle key={`o${i}`} cx={px} cy={py} r={r} fill={WHITE} strokeWidth={6} />
        ))}
        <ellipse cx={0} cy={0} rx={w / 2 + 8} ry={h / 2 + 8} fill={WHITE} stroke="none" />
        {puffs.map(([px, py, r], i) => (
          <circle key={`f${i}`} cx={px} cy={py} r={r - 4} fill={WHITE} stroke="none" />
        ))}
        <ellipse cx={0} cy={0} rx={w / 2} ry={h / 2} fill={bg} strokeWidth={4} stroke="#e0c890" />
        <g clipPath={`url(#${id}t)`}>
          <g transform={view ? `scale(${view.k}) translate(${-view.cx} ${-view.cy})` : `scale(${k}) translate(-960 -540)`}>{children}</g>
        </g>
      </g>
    </g>
  );
};

// Vertical meter (RELIEF etc.), bottom-centre at (x, y); level 0..1
export const Meter: React.FC<{ readonly x: number; readonly y: number; readonly level: number; readonly label: string; readonly color?: string; readonly s?: number; readonly now: number }> = ({
  x,
  y,
  level,
  label,
  color = GREEN,
  s = 1,
  now,
}) => {
  if (s < 0.01) {
    return null;
  }
  const H = 380;
  const lv = Math.min(1, Math.max(0, level));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-60} y={-H - 20} width={120} height={H + 20} rx={26} fill={WHITE} strokeWidth={7} />
      <rect x={-44} y={-6 - (H - 12) * lv} width={88} height={(H - 12) * lv} rx={16} fill={color} stroke="none" />
      {lv > 0.05 && <rect x={-44} y={-6 - (H - 12) * lv} width={88} height={14} rx={7} fill={WHITE} stroke="none" opacity={0.35 + 0.25 * Math.sin(now * 8)} />}
      {[0.25, 0.5, 0.75].map((f) => (
        <path key={f} d={`M -60 ${-6 - (H - 12) * f} L -36 ${-6 - (H - 12) * f}`} strokeWidth={5} />
      ))}
      <rect x={-110} y={14} width={220} height={64} rx={16} fill={color} strokeWidth={6} />
      <text x={0} y={60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={WHITE} stroke={INK} strokeWidth={6} paintOrder="stroke">
        {label}
      </text>
    </g>
  );
};

// The vicious cycle: n labels around a ring with arrowheads chasing round it. `drawn` 0..1 reveals the labels in turn.
export const Loop: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly labels: readonly string[]; readonly colors: readonly string[]; readonly drawn: number; readonly now: number; readonly s?: number }> = ({
  x,
  y,
  r,
  labels,
  colors,
  drawn,
  now,
  s = 1,
}) => {
  if (s < 0.01 || drawn <= 0) {
    return null;
  }
  const n = labels.length;
  const spin = now * 70;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={r + 70} fill={WHITE} stroke="none" opacity={0.55 * Math.min(1, drawn * 3)} />
      <circle r={r} fill="none" stroke={RED} strokeWidth={14} strokeDasharray={`${Math.PI * 2 * r * Math.min(1, drawn * 1.4)} 99999`} transform="rotate(-90)" />
      {drawn > 0.6 &&
        [0, 1, 2, 3].map((i) => (
          <g key={i} transform={`rotate(${spin + i * 90 + 45}) translate(${r} 0)`}>
            <path d="M -22 -18 L 0 14 L 22 -18" stroke={RED} strokeWidth={12} fill="none" transform="rotate(0)" />
          </g>
        ))}
      {labels.map((l, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        const k = ramp(drawn, i / n, i / n + 0.2);
        const w = l.length * 30 + 50;
        return k < 0.01 ? null : (
          <g key={l} transform={`translate(${Math.cos(a) * r} ${Math.sin(a) * r}) scale(${k})`}>
            <rect x={-w / 2} y={-40} width={w} height={80} rx={20} fill={colors[i % colors.length]} strokeWidth={6} />
            <text x={0} y={16} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill={WHITE} stroke={INK} strokeWidth={6} paintOrder="stroke">
              {l}
            </text>
          </g>
        );
      })}
    </g>
  );
};

// The S3 -> S4 negotiation table (HANDOFF.s3s4: centre x, top y, width w; cake left, soggy broccoli right).
// `sink` 0..1 lowers it through the floor (clipped at FLOOR_Y).
export const NegotiationTable: React.FC<{ readonly x: number; readonly top: number; readonly w: number; readonly now: number; readonly sink?: number }> = ({ x, top, w, now, sink = 0 }) => {
  const id = useSid();
  if (sink >= 1) {
    return null;
  }
  const dy = sink * (FLOOR_Y - top + 160);
  return (
    <g>
      <defs>
        <clipPath id={`${id}f`}>
          <rect x={x - w} y={-400} width={w * 2} height={FLOOR_Y + 400} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}f)`}>
        <g transform={`translate(0 ${dy})`}>
          <path d={`M ${x - w / 2 + 50} ${top + 30} L ${x - w / 2 + 70} ${FLOOR_Y} M ${x + w / 2 - 50} ${top + 30} L ${x + w / 2 - 70} ${FLOOR_Y}`} strokeWidth={16} stroke="#7a4a2b" />
          <rect x={x - w / 2} y={top} width={w} height={34} rx={10} fill="#b06a3b" strokeWidth={7} />
          <Plate x={x - w / 4} y={top} s={0.8}>
            <CakeSlice now={now} glow={0.6} />
          </Plate>
          <Plate x={x + w / 4} y={top} s={0.8}>
            <SoggyBroccoli now={now} />
          </Plate>
        </g>
      </g>
    </g>
  );
};

// Small hand-held phone with a TikTok-ish feed (item for a Figure's hand)
export const TokPhone: React.FC<{ readonly now: number; readonly s?: number; readonly glow?: number }> = ({ now, s = 1, glow = 1 }) => (
  <g transform={`scale(${s}) rotate(-10)`}>
    {glow > 0 && <circle cx={0} cy={-50} r={66} fill="#7ff5e6" stroke="none" opacity={0.3 * glow} />}
    <rect x={-30} y={-104} width={60} height={110} rx={10} fill="#202020" />
    <rect x={-23} y={-96} width={46} height={86} rx={6} fill="#ff2e74" strokeWidth={2} />
    <rect x={-23} y={-96 + ((now * 60) % 86)} width={46} height={30} fill="#25f4ee" stroke="none" opacity={0.8} />
    <path d="M -6 -66 L -6 -40 Q -6 -30 -14 -30 M -6 -66 Q 0 -56 10 -56" stroke={WHITE} strokeWidth={5} fill="none" />
  </g>
);

// Vending machine (feet at x, FLOOR_Y). The candy window sits at (x - 30, FLOOR_Y - 390).
export const VENDING_WINDOW = { dx: -30, dy: -390 } as const;
export const VendingMachine: React.FC<{ readonly x: number; readonly now: number; readonly s?: number; readonly glow?: number; readonly children?: React.ReactNode }> = ({ x, now, s = 1, glow = 1, children }) => (
  <g transform={`translate(${x} ${FLOOR_Y}) scale(${s})`}>
    <rect x={-170} y={-600} width={340} height={600} rx={22} fill="#ff4f9a" strokeWidth={8} />
    <rect x={-150} y={-580} width={340 - 40 - 70} height={340} rx={12} fill="#ffe8f4" strokeWidth={6} />
    {[0, 1, 2].map((r) =>
      [0, 1, 2].map((c) => (
        <g key={`${r}${c}`}>
          <circle cx={-110 + c * 70} cy={-520 + r * 100} r={22} fill={[GOLD, "#25f4ee", "#7bd389"][(r + c) % 3]} strokeWidth={4} />
          <path d={`M ${-140 + c * 70} ${-486 + r * 100} L ${-80 + c * 70} ${-486 + r * 100}`} strokeWidth={5} />
        </g>
      )),
    )}
    <rect x={95} y={-560} width={55} height={150} rx={10} fill="#5b2a86" strokeWidth={5} />
    {[0, 1, 2, 3].map((i) => (
      <circle key={i} cx={122} cy={-535 + i * 34} r={9} fill={i === Math.floor(now * 3) % 4 ? GOLD : WHITE} strokeWidth={3} />
    ))}
    <rect x={-150} y={-200} width={300} height={90} rx={12} fill="#3a1450" strokeWidth={6} />
    <text x={0} y={-50} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={46} fill={WHITE} stroke={INK} strokeWidth={6} paintOrder="stroke">
      DOPAMINE
    </text>
    {glow > 0 && <rect x={-170} y={-600} width={340} height={600} rx={22} fill="none" stroke="#fff1a8" strokeWidth={14} opacity={0.5 * glow * (0.6 + 0.4 * Math.sin(now * 5))} />}
    {children}
  </g>
);

// A rolling ball (centre x, y; radius r; rotation from distance travelled)
export const Ball: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly rot?: number }> = ({ x, y, r = 44, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <circle r={r} fill="#ff6b3d" strokeWidth={6} />
    <path d={`M ${-r} 0 Q 0 ${-r * 0.5} ${r} 0 M 0 ${-r} Q ${r * 0.4} 0 0 ${r}`} stroke={WHITE} strokeWidth={6} fill="none" />
  </g>
);

// Fishing rod held by a Figure (item for the hand), with a line hanging to (lx, ly) relative to the hand
export const Rod: React.FC<{ readonly lx: number; readonly ly: number; readonly children?: React.ReactNode }> = ({ lx, ly, children }) => (
  <g>
    <path d={`M 0 0 L ${lx} -150`} stroke="#7a4a2b" strokeWidth={9} />
    <path d={`M ${lx} -150 L ${lx} ${ly}`} stroke={INK} strokeWidth={3} />
    <g transform={`translate(${lx} ${ly})`}>{children}</g>
  </g>
);

// Thumbs / ticks for "X" vs "✓" mini badges
export const Tick: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly ok: boolean }> = ({ x, y, s, ok }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={46} fill={ok ? GREEN : RED} strokeWidth={6} />
      {ok ? <path d="M -20 0 L -4 18 L 24 -16" stroke={WHITE} strokeWidth={11} fill="none" /> : <path d="M -18 -18 L 18 18 M 18 -18 L -18 18" stroke={WHITE} strokeWidth={11} />}
    </g>
  );
