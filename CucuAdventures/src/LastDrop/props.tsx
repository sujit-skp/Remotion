import React from "react";
import { random } from "remotion";
import { important } from "../GoldenGoose/hide";
import { FEAT, FONT, P, Pt, backOut, bump, clamp01, ease, ink, mix, ol, pop, qbez, ramp } from "./theme";

// "The Last Drop" — small reusable props and effects.
// Conventions: every prop takes optional x, y (world position, default 0,0), s (scale; scenes pass pop-in values — at s ≤ 0.01
// most props draw nothing) and t (film seconds) for idle life. One-shot effects take `at` (start time). Origins are noted per prop.

// ---------------------------------------------------------------- helpers
const range = (n: number) => Array.from({ length: Math.max(0, Math.round(n)) }, (_, i) => i);
const f1 = (v: number) => v.toFixed(1);
const tf = (x = 0, y = 0, s = 1, rot = 0) => `translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${s.toFixed(3)})`;

// Mix two #rrggbb colours (stays hex so ol() can derive an outline from it)
const hexMix = (a: string, b: string, u: number) => {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (sh: number) => Math.round(mix((pa >> sh) & 255, (pb >> sh) & 255, clamp01(u)));
  return `#${((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1)}`;
};
const light = (c: string, u = 0.5) => hexMix(c, "#ffffff", u);
const deep = (c: string, u = 0.3) => hexMix(c, "#10204a", u);

const NAVY = "#1b2a5a"; // eyes of drops
const WOOD = "#e3a35f";

// A drop with its point up; the centre of the round part is at (0,0), point at y = −1.7r, bottom at y = r
const dropD = (r: number) =>
  `M0 ${f1(-1.7 * r)} C${f1(0.35 * r)} ${f1(-1.15 * r)} ${f1(r)} ${f1(-0.6 * r)} ${f1(r)} 0 A${f1(r)} ${f1(r)} 0 0 1 ${f1(-r)} 0 C${f1(-r)} ${f1(-0.6 * r)} ${f1(-0.35 * r)} ${f1(-1.15 * r)} 0 ${f1(-1.7 * r)}Z`;
const circleD = (cx: number, cy: number, r: number) => `M${f1(cx - r)} ${f1(cy)} a${f1(r)} ${f1(r)} 0 1 0 ${f1(2 * r)} 0 a${f1(r)} ${f1(r)} 0 1 0 ${f1(-2 * r)} 0`;
const lineD = (pts: readonly Pt[]) => `M${pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L")}`;
const rotPt = (p: Pt, deg: number): Pt => {
  const a = (deg * Math.PI) / 180;
  return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
};

// Points of a thrown water jet: from o, direction ang (deg, 0 = +x, 90 = down), speed v px/s, gravity g px/s², over T seconds,
// with a travelling wobble across the stream
const jetPts = (o: Pt, ang: number, v: number, g: number, T: number, t: number, wob = 4, n = 18, seed = 0): Pt[] => {
  const a = (ang * Math.PI) / 180;
  const nx = -Math.sin(a);
  const ny = Math.cos(a);
  return range(n + 1).map((i) => {
    const u = i / n;
    const tau = T * u;
    const w = wob * u * Math.sin(t * 13 - i * 0.85 + seed);
    return [o[0] + Math.cos(a) * v * tau + nx * w, o[1] + Math.sin(a) * v * tau + 0.5 * g * tau * tau + ny * w];
  });
};
const normals = (pts: readonly Pt[]) =>
  pts.map((_, i) => {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const l = Math.hypot(dx, dy) || 1;
    return [-dy / l, dx / l] as Pt;
  });
const offsetPts = (pts: readonly Pt[], d: number): Pt[] => {
  const ns = normals(pts);
  return pts.map((p, i) => [p[0] + ns[i][0] * d, p[1] + ns[i][1] * d]);
};
const ribbonD = (pts: readonly Pt[], w0: number, w1: number) => {
  const ns = normals(pts);
  const n = pts.length - 1;
  const side = (k: number) => pts.map((p, i) => [p[0] + ns[i][0] * k * mix(w0, w1, i / n) * 0.5, p[1] + ns[i][1] * k * mix(w0, w1, i / n) * 0.5] as Pt);
  const L = side(1);
  const R = side(-1).reverse();
  const last = pts[n];
  return `${lineD(L)} Q${f1(last[0] + (L[n][0] - last[0]) * 0.2 + (last[0] - pts[n - 1][0]) * 0.6)} ${f1(last[1] + (last[1] - pts[n - 1][1]) * 0.6)} ${f1(R[0][0])} ${f1(R[0][1])} L${R.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L")}Z`;
};
const pathLen = (pts: readonly Pt[]) => pts.reduce((acc, p, i) => (i === 0 ? 0 : acc + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1])), 0);

// A glossy translucent ribbon of water along pts, with flowing glints
const Jet: React.FC<{ readonly pts: readonly Pt[]; readonly w0: number; readonly w1: number; readonly t: number; readonly color?: string; readonly alpha?: number }> = ({ pts, w0, w1, t, color = P.water, alpha = 1 }) => {
  if (alpha <= 0.01 || w0 + w1 <= 0.2) return null;
  const len = pathLen(pts);
  const wm = (w0 + w1) / 2;
  return (
    <g opacity={alpha}>
      <path d={ribbonD(pts, w0, w1)} fill={color} fillOpacity={0.86} {...ol(color, Math.min(2.2, 0.8 + wm * 0.06))} />
      <path d={lineD(offsetPts(pts, -wm * 0.18))} stroke={light(color, 0.55)} strokeWidth={Math.max(1.2, wm * 0.26)} fill="none" strokeLinecap="round" opacity={0.85} />
      <path
        d={lineD(offsetPts(pts, -wm * 0.22))}
        stroke="#ffffff"
        strokeWidth={Math.max(1, wm * 0.1)}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={`${f1(len * 0.12 + 4)} ${f1(len * 0.2 + 8)}`}
        strokeDashoffset={f1(-t * 520)}
        opacity={0.95}
      />
    </g>
  );
};

// Flying droplets: n drops thrown from o, each on its own looping life
const Spray: React.FC<{
  readonly o: Pt;
  readonly ang: number;
  readonly spread: number;
  readonly v: number;
  readonly g: number;
  readonly life: number;
  readonly n: number;
  readonly t: number;
  readonly size: number;
  readonly seed: string;
  readonly color?: string;
  readonly alpha?: number;
}> = ({ o, ang, spread, v, g, life, n, t, size, seed, color = P.waterLight, alpha = 1 }) =>
  alpha <= 0.01 ? null : (
    <g opacity={alpha}>
      {range(n).map((i) => {
        const u = (t / life + random(`${seed}p${i}`)) % 1;
        const tau = u * life;
        const a = ((ang + (random(`${seed}a${i}`) - 0.5) * spread) * Math.PI) / 180;
        const vv = v * (0.65 + 0.7 * random(`${seed}v${i}`));
        const x = o[0] + Math.cos(a) * vv * tau;
        const y = o[1] + Math.sin(a) * vv * tau + 0.5 * g * tau * tau;
        const r = size * (0.55 + 0.7 * random(`${seed}r${i}`)) * (1 - 0.45 * u);
        return (
          <g key={i} opacity={1 - Math.pow(u, 3)}>
            <circle cx={x} cy={y} r={r} fill={color} {...ol(color, Math.min(1.4, r * 0.3))} />
            <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.3} fill="#ffffff" />
          </g>
        );
      })}
    </g>
  );

// A four-point twinkle star
const Star4: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly color?: string; readonly rot?: number; readonly opacity?: number }> = ({ x, y, s, color = "#fff27a", rot = 0, opacity = 1 }) =>
  s <= 0.01 ? null : (
    <path transform={tf(x, y, s, rot)} d="M0 -20 Q3.5 -3.5 20 0 Q3.5 3.5 0 20 Q-3.5 3.5 -20 0 Q-3.5 -3.5 0 -20Z" fill={color} opacity={opacity} {...ol(color, 1.6)} />
  );

// ---------------------------------------------------------------- WaterDrop: a glossy drop (centre of its round part at origin, r ≈ 30 → ~80 tall)
export const WaterDrop: React.FC<{ readonly x?: number; readonly y?: number; readonly s?: number; readonly r?: number; readonly color?: string; readonly face?: boolean; readonly open?: number; readonly happy?: boolean; readonly alpha?: number; readonly sx?: number; readonly sy?: number }> = ({
  x = 0,
  y = 0,
  s = 1,
  r = 30,
  color = P.water,
  face = false,
  open = 1,
  happy = true,
  alpha = 1,
  sx = 1,
  sy = 1,
}) =>
  s <= 0.01 ? null : (
    <g transform={`${tf(x, y, s)} scale(${sx.toFixed(3)} ${sy.toFixed(3)})`} opacity={alpha}>
      <path d={dropD(r)} fill={color} {...ol(color, Math.max(1, Math.min(2.6, r * 0.08)))} />
      <path d={dropD(r * 0.7)} transform={`translate(${f1(r * 0.14)} ${f1(r * 0.22)})`} fill={light(color, 0.35)} opacity={0.75} />
      <ellipse cx={-r * 0.45} cy={-r * 0.3} rx={r * 0.15} ry={r * 0.34} transform={`rotate(22 ${f1(-r * 0.45)} ${f1(-r * 0.3)})`} fill="#ffffff" opacity={0.9} />
      <circle cx={-r * 0.22} cy={-r * 0.92} r={r * 0.08} fill="#ffffff" />
      {face && (
        <g>
          {[-1, 1].map((k) => (
            <g key={k}>
              <ellipse cx={k * r * 0.32 + r * 0.06} cy={-r * 0.02} rx={r * 0.13} ry={r * 0.18 * Math.max(0.12, open)} fill={NAVY} />
              {open > 0.4 && <circle cx={k * r * 0.32 + r * 0.02} cy={-r * 0.08} r={r * 0.055} fill="#ffffff" />}
            </g>
          ))}
          <path
            d={happy ? `M${f1(-r * 0.16)} ${f1(r * 0.3)} Q${f1(r * 0.06)} ${f1(r * 0.52)} ${f1(r * 0.28)} ${f1(r * 0.3)}` : `M${f1(-r * 0.12)} ${f1(r * 0.42)} Q${f1(r * 0.06)} ${f1(r * 0.3)} ${f1(r * 0.24)} ${f1(r * 0.42)}`}
            stroke={FEAT}
            strokeWidth={Math.max(1.2, r * 0.07)}
            fill="none"
            strokeLinecap="round"
          />
          <circle cx={-r * 0.38} cy={r * 0.22} r={r * 0.1} fill="#ff9ab8" opacity={0.7} />
          <circle cx={r * 0.5} cy={r * 0.22} r={r * 0.1} fill="#ff9ab8" opacity={0.7} />
        </g>
      )}
    </g>
  );

// ================================================================ HAND PROPS

// Toothbrush (~136 long), origin at the grip; head at +x, bristles up (−y). foam 0..1 grows bubbly foam, paste 0..1 a stripe of paste
export const Toothbrush: React.FC<{ readonly x?: number; readonly y?: number; readonly s?: number; readonly rot?: number; readonly t?: number; readonly foam?: number; readonly paste?: number; readonly color?: string }> = ({
  x = 0,
  y = 0,
  s = 1,
  rot = 0,
  t = 0,
  foam = 0,
  paste = 0,
  color = "#ff5fa2",
}) =>
  s <= 0.01 ? null : (
    <g transform={tf(x, y, s, rot)}>
      <rect x={-42} y={-7} width={96} height={14} rx={7} fill={color} {...ol(color, 1.6)} />
      <rect x={-30} y={-6} width={40} height={12} rx={6} fill={light(color, 0.6)} {...ol(light(color, 0.6), 1.2)} />
      <path d="M50 -6 L74 -4 L74 4 L50 6Z" fill={color} {...ol(color, 1.4)} />
      <rect x={70} y={-6} width={28} height={12} rx={5} fill={color} {...ol(color, 1.4)} />
      <rect x={-36} y={-4} width={80} height={2.6} rx={1.3} fill="#ffffff" opacity={0.55} />
      {range(5).map((i) => (
        <rect key={i} x={72 + i * 5.2} y={-22} width={4.6} height={17} rx={2} fill={i % 2 ? "#7fd8ff" : "#ffffff"} {...ol(i % 2 ? "#7fd8ff" : "#ffffff", 1)} />
      ))}
      {paste > 0.01 && (
        <g transform={`translate(85 -24) scale(${clamp01(paste).toFixed(3)} 1)`}>
          <path d="M-14 0 Q-10 -12 -4 -6 Q0 -14 6 -6 Q10 -12 14 0Z" fill="#ffffff" {...ol("#ffffff", 1.2)} />
          <path d="M-9 -3 Q-4 -9 2 -4 Q6 -9 10 -3" stroke="#4fd1c5" strokeWidth={2.6} fill="none" strokeLinecap="round" />
        </g>
      )}
      {foam > 0.01 &&
        range(9).map((i) => {
          const fx = 72 + random(`tbx${i}`) * 34 - 4;
          const fy = -28 - random(`tby${i}`) * 18;
          const r = (8 + random(`tbr${i}`) * 9) * clamp01(foam * 1.4 - i * 0.05) * (1 + Math.sin(t * 7 + i) * 0.08);
          return r < 0.5 ? null : (
            <g key={i}>
              <circle cx={fx} cy={fy} r={r} fill="#ffffff" {...ol("#ffffff", 1.2)} />
              <circle cx={fx - r * 0.3} cy={fy - r * 0.3} r={r * 0.25} fill="#d4f1ff" />
            </g>
          );
        })}
    </g>
  );

// Cup / tumbler (~80 tall, 60 wide), origin at the bottom centre. water 0..1; glass = clear glass showing the water inside
export const Cup: React.FC<{ readonly x?: number; readonly y?: number; readonly s?: number; readonly rot?: number; readonly t?: number; readonly water?: number; readonly glass?: boolean; readonly color?: string }> = ({
  x = 0,
  y = 0,
  s = 1,
  rot = 0,
  t = 0,
  water = 0,
  glass = false,
  color = "#ffb020",
}) => {
  if (s <= 0.01) return null;
  const w = clamp01(water);
  const halfAt = (yy: number) => mix(24, 30, -yy / 80);
  const lv = -4 - w * 70;
  const wav = Math.sin(t * 3) * 1.2;
  return (
    <g transform={tf(x, y, s, rot)}>
      {glass ? (
        <g>
          <path d="M-30 -80 L30 -80 L24 0 L-24 0Z" fill="#e8f8ff" fillOpacity={0.55} stroke="#8fd3ff" strokeWidth={2.2} strokeLinejoin="round" />
          {w > 0.01 && (
            <g>
              <path d={`M${f1(-halfAt(lv) + 2)} ${f1(lv)} L${f1(halfAt(lv) - 2)} ${f1(lv)} L22 -2 L-22 -2Z`} fill={P.water} fillOpacity={0.75} />
              <ellipse cx={0} cy={lv + wav * 0.3} rx={halfAt(lv) - 2} ry={4} fill={P.waterLight} {...ol(P.waterLight, 1.2)} />
            </g>
          )}
          <ellipse cx={0} cy={-80} rx={30} ry={6} fill="none" stroke="#8fd3ff" strokeWidth={2.2} />
          <path d="M-20 -70 L-17 -10" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
        </g>
      ) : (
        <g>
          <ellipse cx={0} cy={-80} rx={30} ry={6} fill={deep(color, 0.25)} />
          {w > 0.6 && <ellipse cx={0} cy={-79 + (1 - w) * 6} rx={26} ry={4.5} fill={P.waterLight} {...ol(P.waterLight, 1)} />}
          <path d="M-30 -80 A30 6 0 0 0 30 -80 L24 0 Q0 4 -24 0Z" fill={color} {...ol(color, 2)} />
          <path d="M-28 -52 Q0 -46 28 -52 L27 -40 Q0 -34 -27 -40Z" fill="#ffffff" opacity={0.9} />
          {[-16, 0, 16].map((d) => (
            <circle key={d} cx={d} cy={-44.5} r={3.4} fill={P.maxStripe} />
          ))}
          <path d="M-21 -72 L-18 -12" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.6} />
        </g>
      )}
    </g>
  );
};

// Bucket (~92 tall, 120 wide), origin at the bottom centre. water 0..1, broken (jagged notch + crack), leak 0..1 (holes dribbling)
export const Bucket: React.FC<{ readonly x?: number; readonly y?: number; readonly s?: number; readonly rot?: number; readonly t?: number; readonly water?: number; readonly broken?: boolean; readonly leak?: number; readonly color?: string; readonly handle?: boolean }> = ({
  x = 0,
  y = 0,
  s = 1,
  rot = 0,
  t = 0,
  water = 0,
  broken = false,
  leak = 0,
  color = P.bucket,
  handle = true,
}) => {
  if (s <= 0.01) return null;
  const top = broken ? "M-60 -92 A60 12 0 0 0 -14 -80.6 L-6 -62 L4 -76 L12 -60 L22 -79.4 A60 12 0 0 0 60 -92" : "M-60 -92 A60 12 0 0 0 60 -92";
  const holes: Pt[] = [
    [-22, -30],
    [24, -46],
    [4, -14],
  ];
  return (
    <g transform={tf(x, y, s, rot)}>
      <ellipse cx={0} cy={-92} rx={60} ry={12} fill={deep(color, 0.35)} {...ol(deep(color, 0.35), 1.6)} />
      {water > 0.12 && (
        <g>
          <ellipse cx={0} cy={-92 + (1 - water) * 9} rx={55} ry={9} fill={P.water} {...ol(P.water, 1.4)} />
          <ellipse cx={-14 + Math.sin(t * 2) * 6} cy={-94 + (1 - water) * 9} rx={16} ry={2.6} fill="#ffffff" opacity={0.8} />
        </g>
      )}
      {broken && <path d="M-16 -92 L24 -92 L22 -58 L-14 -58Z" fill={deep(color, 0.35)} />}
      <path d={`${top} L46 0 Q0 7 -46 0Z`} fill={color} {...ol(color, 2.2)} />
      <path d="M-56 -66 Q0 -56 56 -66" stroke={deep(color, 0.18)} strokeWidth={5} fill="none" opacity={0.7} />
      <path d="M-49 -16 Q0 -8 49 -16" stroke={deep(color, 0.18)} strokeWidth={5} fill="none" opacity={0.7} />
      <path d="M-44 -82 L-34 -10" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.45} />
      {broken && <path d="M4 -62 L-2 -48 L8 -38 L0 -24" stroke={deep(color, 0.45)} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      {handle && (
        <g fill="none" strokeLinecap="round">
          <path d="M-58 -86 Q0 -176 58 -86" stroke={ink(P.metal)} strokeWidth={7} />
          <path d="M-58 -86 Q0 -176 58 -86" stroke={P.metal} strokeWidth={4} />
          <circle cx={-58} cy={-86} r={5} fill={P.metal} {...ol(P.metal, 1.4)} />
          <circle cx={58} cy={-86} r={5} fill={P.metal} {...ol(P.metal, 1.4)} />
        </g>
      )}
      {leak > 0.01 &&
        holes.map((h, i) => (
          <g key={i}>
            <ellipse cx={h[0]} cy={h[1]} rx={4} ry={3} fill={deep(color, 0.55)} />
            <Jet pts={jetPts(h, h[0] < 0 ? 120 : 60, 70 + i * 20, 900, 0.22, t, 2, 10, i)} w0={4 * leak + 1.5} w1={2} t={t} alpha={clamp01(leak * 2)} color={P.waterLight} />
            <Spray o={h} ang={h[0] < 0 ? 115 : 65} spread={30} v={80} g={900} life={0.6} n={3} t={t + i * 0.2} size={3.2} seed={`bk${i}`} alpha={leak} />
          </g>
        ))}
    </g>
  );
};

// Garden hose: origin at the nozzle grip; the nozzle points along `aim` (deg, 0 = +x), the hose trails back to the left.
// spray 0..1 (water jet), wiggle 0..1 (the hose writhes like a snake and the jet swings), len = hose length shown
export const Hose: React.FC<{ readonly x?: number; readonly y?: number; readonly s?: number; readonly t?: number; readonly spray?: number; readonly wiggle?: number; readonly aim?: number; readonly len?: number; readonly color?: string }> = ({
  x = 0,
  y = 0,
  s = 1,
  t = 0,
  spray = 0,
  wiggle = 0,
  aim = -8,
  len = 420,
  color = "#3ccf5a",
}) => {
  if (s <= 0.01) return null;
  const n = 22;
  const hose = range(n + 1).map((i): Pt => {
    const u = i / n;
    return [-8 - len * u, 8 + Math.sin(u * Math.PI) * len * 0.22 + u * u * 40 + Math.sin(t * 7 - i * 0.7) * 34 * wiggle * Math.sqrt(u)];
  });
  const a = aim + Math.sin(t * 5.5) * 22 * wiggle;
  const tip = rotPt([56, -1], a);
  const sp = clamp01(spray);
  return (
    <g transform={tf(x, y, s)}>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={lineD(hose)} stroke={ink(color)} strokeWidth={21} />
        <path d={lineD(hose)} stroke={color} strokeWidth={16.5} />
        <path d={lineD(offsetPts(hose, 3.5))} stroke={light(color, 0.5)} strokeWidth={4} opacity={0.8} />
      </g>
      {sp > 0.01 && (
        <g>
          <Jet pts={jetPts(tip, a, 950 * Math.sqrt(sp), 1300, 0.42, t, 5, 20, 1)} w0={11 * sp + 2} w1={3} t={t} alpha={clamp01(sp * 3)} />
          <Spray o={tip} ang={a} spread={14} v={950 * Math.sqrt(sp)} g={1300} life={0.62} n={26} t={t} size={5.5} seed="hose" alpha={sp} />
        </g>
      )}
      <g transform={`rotate(${f1(a)})`}>
        <rect x={-14} y={-10} width={14} height={20} rx={4} fill="#ff8a1f" {...ol("#ff8a1f", 1.6)} />
        <path d="M0 -10 L44 -8 L44 8 L0 10Z" fill="#ffd23f" {...ol("#ffd23f", 1.8)} />
        <path d="M10 9 Q12 30 4 34 L-4 32 Q4 22 2 10Z" fill="#ffd23f" {...ol("#ffd23f", 1.6)} />
        <rect x={42} y={-7} width={14} height={14} rx={3} fill="#ff8a1f" {...ol("#ff8a1f", 1.6)} />
        <path d="M6 -6 L38 -5" stroke="#ffffff" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
      </g>
    </g>
  );
};

// Watering can, origin at the handle grip (top). pour 0..1 tilts it (spout down, up to 45°) and sprinkles a shower from the rose
export const WateringCan: React.FC<{ readonly x?: number; readonly y?: number; readonly s?: number; readonly t?: number; readonly pour?: number; readonly color?: string; readonly flip?: boolean }> = ({
  x = 0,
  y = 0,
  s = 1,
  t = 0,
  pour = 0,
  color = "#29c7ac",
  flip = false,
}) => {
  if (s <= 0.01) return null;
  const a = clamp01(pour) * 45;
  const rose = rotPt([136, 20], a);
  const flow = ramp(pour, 0.35, 0.75);
  const dir = -42 + a;
  return (
    <g transform={`${tf(x, y, s)} scale(${flip ? -1 : 1} 1)`}>
      {flow > 0.01 &&
        [-2, -1, 0, 1, 2].map((k) => (
          <Jet key={k} pts={jetPts([rose[0] + k * 3, rose[1] + k * 3], dir + k * 7, 170, 1500, 0.48, t + k, 2, 12, k)} w0={4} w1={4.5} t={t} alpha={flow} color={P.water} />
        ))}
      {flow > 0.01 && <Spray o={rose} ang={dir + 10} spread={40} v={160} g={1500} life={0.5} n={10} t={t} size={3.6} seed="can" alpha={flow} />}
      <g transform={`rotate(${f1(a)})`}>
        <path d="M-56 46 Q-58 -8 0 -6 Q46 -4 48 36" stroke={ink(color)} strokeWidth={15} fill="none" strokeLinecap="round" />
        <path d="M-56 46 Q-58 -8 0 -6 Q46 -4 48 36" stroke={color} strokeWidth={10.5} fill="none" strokeLinecap="round" />
        <path d="M46 84 L124 14 L136 26 L58 108Z" fill={color} {...ol(color, 2)} />
        <rect x={-64} y={30} width={128} height={100} rx={28} fill={color} {...ol(color, 2.4)} />
        <ellipse cx={-22} cy={32} rx={22} ry={6} fill={deep(color, 0.35)} {...ol(deep(color, 0.35), 1.4)} />
        <path d="M-60 98 Q0 108 60 98" stroke={light(color, 0.45)} strokeWidth={8} fill="none" opacity={0.9} />
        <path d="M-48 48 L-46 112" stroke="#ffffff" strokeWidth={7} strokeLinecap="round" opacity={0.5} />
        <WaterDrop x={14} y={72} r={14} s={1} color="#ffffff" alpha={0.95} />
        <ellipse cx={136} cy={20} rx={9} ry={18} transform="rotate(-45 136 20)" fill="#ffd23f" {...ol("#ffd23f", 1.6)} />
        {[-8, 0, 8].map((d) => (
          <circle key={d} cx={136 + d * 0.7} cy={20 + d * 0.7} r={1.8} fill={deep("#ffd23f", 0.4)} />
        ))}
      </g>
    </g>
  );
};

// Wrench (~210 long), origin at the grip middle; open jaw at +x
export const Wrench: React.FC<{ readonly x?: number; readonly y?: number; readonly s?: number; readonly rot?: number; readonly color?: string }> = ({ x = 0, y = 0, s = 1, rot = 0, color = "#ff4f5e" }) =>
  s <= 0.01 ? null : (
    <g transform={tf(x, y, s, rot)}>
      <rect x={-48} y={-9} width={160} height={18} rx={8} fill={P.metal} {...ol(P.metal, 1.8)} />
      <path d="M104 -14 C114 -36 144 -38 156 -22 L136 -9 L136 9 L156 22 C144 38 114 36 104 14Z" fill={P.metal} {...ol(P.metal, 2)} />
      <path d={`${circleD(-52, 0, 20)} ${circleD(-52, 0, 9)}`} fillRule="evenodd" fill={P.metal} {...ol(P.metal, 1.8)} />
      <rect x={-30} y={-11} width={84} height={22} rx={10} fill={color} {...ol(color, 1.8)} />
      {[-16, -4, 8, 20, 32, 44].map((d) => (
        <path key={d} d={`M${d} -9 L${d} 9`} stroke={deep(color, 0.25)} strokeWidth={2.4} strokeLinecap="round" />
      ))}
      <path d="M60 -5 L104 -5" stroke="#ffffff" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
      <path d="M112 -22 C120 -30 136 -30 144 -24" stroke="#ffffff" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} />
    </g>
  );

// Pipe: origin at the left end on the centre line, runs to +x for len (thickness 36), with a joint collar at `joint` (0..1 along).
// leak 0..1: < 0.4 drips from the joint, above that a wobbling spray toward sprayAng (deg). patch 0..1 wraps tape on the joint and stops it.
export const Pipe: React.FC<{
  readonly x?: number;
  readonly y?: number;
  readonly s?: number;
  readonly rot?: number;
  readonly t?: number;
  readonly len?: number;
  readonly joint?: number;
  readonly leak?: number;
  readonly patch?: number;
  readonly sprayAng?: number;
  readonly dripTo?: number;
  readonly color?: string;
}> = ({ x = 0, y = 0, s = 1, rot = 0, t = 0, len = 360, joint = 0.5, leak = 0, patch = 0, sprayAng = -65, dripTo = 200, color = "#6fc3ff" }) => {
  if (s <= 0.01) return null;
  const jx = len * joint;
  const le = clamp01(leak) * (1 - clamp01(patch));
  const pk = backOut(clamp01(patch));
  return (
    <g transform={tf(x, y, s, rot)}>
      <rect x={0} y={-18} width={len} height={36} fill={color} {...ol(color, 2)} />
      <rect x={0} y={-12} width={len} height={6} fill={light(color, 0.55)} />
      <rect x={0} y={8} width={len} height={6} fill={deep(color, 0.15)} opacity={0.5} />
      {[0, len].map((ex) => (
        <rect key={ex} x={ex - 8} y={-25} width={16} height={50} rx={4} fill={deep(color, 0.1)} {...ol(deep(color, 0.1), 1.8)} />
      ))}
      <rect x={jx - 22} y={-27} width={44} height={54} rx={8} fill={deep(color, 0.1)} {...ol(deep(color, 0.1), 2)} />
      <rect x={jx - 16} y={-22} width={8} height={44} rx={3} fill={light(color, 0.45)} opacity={0.8} />
      {[-1, 1].map((k) => (
        <circle key={k} cx={jx + 11} cy={k * 15} r={3.6} fill={P.metal} {...ol(P.metal, 1)} />
      ))}
      {le > 0.01 && <path d={`M${jx - 4} -27 L${jx + 2} -12 L${jx - 3} 0 L${jx + 3} 12`} stroke={deep(color, 0.5)} strokeWidth={2.4} fill="none" strokeLinecap="round" />}
      {le > 0.01 && le < 0.4 && (
        <g>
          {[0, 0.5].map((ph) => {
            const u = (t * 1.1 + ph) % 1;
            const yy = 30 + (dripTo - 30) * u * u;
            return <WaterDrop key={ph} x={jx} y={yy} r={7 + le * 6} sy={1 + u * 0.25} color={P.waterLight} alpha={1 - ramp(u, 0.85, 1)} />;
          })}
          <WaterDrop x={jx} y={30 + Math.sin(t * 9) * 1} r={(5 + le * 6) * ((t * 1.1) % 1)} color={P.waterLight} />
        </g>
      )}
      {le >= 0.4 && (
        <g>
          <Jet pts={jetPts([jx, -24], sprayAng, 380 + 520 * le, 1400, 0.45, t, 8, 18, 2)} w0={8 + 4 * le} w1={2.5} t={t} alpha={ramp(le, 0.4, 0.55)} />
          <Spray o={[jx, -24]} ang={sprayAng} spread={30} v={380 + 520 * le} g={1400} life={0.62} n={24} t={t} size={4.5} seed="pipe" alpha={le} />
        </g>
      )}
      {pk > 0.01 && (
        <g transform={`translate(${f1(jx)} 0) scale(${pk.toFixed(3)})`}>
          <rect x={-28} y={-31} width={56} height={62} rx={10} fill="#ffd84a" {...ol("#ffd84a", 2)} />
          {[-14, 0, 14].map((d) => (
            <path key={d} d={`M${d - 6} -30 L${d + 6} 30`} stroke="#ff9f1c" strokeWidth={4} opacity={0.8} />
          ))}
          <path d="M-22 -22 L-22 22" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
        </g>
      )}
    </g>
  );
};

// ================================================================ WATER EFFECTS

// A falling stream from a point (e.g. a tap spout): flow 0..1 (width; below ~0.12 it breaks into drips), len, bend (x drift at the
// bottom), head 0..1 (how much of the stream has come out — animate it when turning on), splash at the bottom
export const WaterStream: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly t: number;
  readonly flow?: number;
  readonly len?: number;
  readonly w?: number;
  readonly bend?: number;
  readonly head?: number;
  readonly splash?: boolean;
  readonly color?: string;
  readonly seed?: number;
}> = ({ x, y, t, flow = 1, len = 300, w = 26, bend = 0, head = 1, splash = true, color = P.water, seed = 0 }) => {
  if (flow <= 0.01 || head <= 0.01) return null;
  if (flow < 0.12) {
    return (
      <g>
        {[0, 0.5].map((ph) => {
          const u = (t * 1.3 + ph + seed * 0.37) % 1;
          return <WaterDrop key={ph} x={x + bend * u * u} y={y + 8 + len * u * u} r={7} sy={1 + u * 0.3} color={color} alpha={1 - ramp(u, 0.9, 1)} />;
        })}
      </g>
    );
  }
  const L = len * clamp01(head);
  const n = 16;
  const ww = w * Math.pow(flow, 0.7);
  const pts = range(n + 1).map((i): Pt => {
    const u = i / n;
    return [x + bend * u * u * clamp01(head) + Math.sin(t * 14 - i * 0.9 + seed) * (1.5 + ww * 0.08) * u, y + L * u];
  });
  const end = pts[n];
  return (
    <g>
      <Jet pts={pts} w0={ww} w1={ww * 0.8} t={t} color={color} />
      {splash && head >= 0.99 && (
        <g>
          <ellipse cx={end[0]} cy={end[1]} rx={ww * 1.4 + 10} ry={ww * 0.35 + 4} fill={light(color, 0.4)} opacity={0.85} {...ol(light(color, 0.4), 1.4)} />
          <Spray o={[end[0], end[1] - 2]} ang={-90} spread={110} v={150 + ww * 4} g={1200} life={0.42} n={9} t={t} size={3 + ww * 0.12} seed={`ws${seed}`} />
          <Ripple x={end[0]} y={end[1]} t={t} r={ww * 2 + 30} n={2} period={0.9} />
        </g>
      )}
    </g>
  );
};

// A one-shot splash at (x, y) starting at `at` (~0.8 s): a crown, flying droplets and a spreading ring
export const Splash: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly at: number; readonly s?: number; readonly color?: string }> = ({ x, y, t, at, s = 1, color = P.water }) => {
  const u = ramp(t, at, at + 0.8);
  if (u <= 0 || u >= 1) return null;
  const h = 70 * bump(u, 0, 0.7);
  const spikes = 7;
  const crown = range(spikes * 2 + 1)
    .map((i) => {
      const k = i / (spikes * 2);
      const xx = -60 + k * 120;
      const yy = i % 2 === 0 ? -h * (0.55 + 0.45 * Math.sin(k * Math.PI)) : -h * 0.35;
      return `${f1(xx)} ${f1(yy)}`;
    })
    .join(" L");
  return (
    <g transform={tf(x, y, s)}>
      <ellipse rx={50 + u * 110} ry={10 + u * 24} fill="none" stroke="#ffffff" strokeWidth={5 * (1 - u)} opacity={1 - u} />
      {h > 2 && <path d={`M-66 0 L${crown} L66 0 Q0 14 -66 0Z`} fill={color} fillOpacity={0.85} {...ol(color, 1.6)} opacity={1 - ramp(u, 0.6, 1)} />}
      {h > 6 &&
        range(spikes + 1).map((i) => {
          const k = i / spikes;
          return <circle key={`c${i}`} cx={-60 + k * 120} cy={-h * (0.55 + 0.45 * Math.sin(k * Math.PI)) - 6} r={5 * (1 - u)} fill={light(color, 0.3)} {...ol(light(color, 0.3), 1)} />;
        })}
      {range(10).map((i) => {
        const a = ((-170 + (i / 9) * 160) * Math.PI) / 180;
        const v = 260 + random(`spl${i}`) * 200;
        const tau = u * 0.8;
        const dx = Math.cos(a) * v * tau;
        const dy = Math.sin(a) * v * tau + 0.5 * 1500 * tau * tau;
        const r = (6 + random(`splr${i}`) * 6) * (1 - u * 0.6);
        return dy > 20 ? null : (
          <g key={i}>
            <circle cx={dx} cy={dy} r={r} fill={light(color, 0.25)} {...ol(light(color, 0.25), 1.2)} />
            <circle cx={dx - r * 0.3} cy={dy - r * 0.3} r={r * 0.3} fill="#ffffff" />
          </g>
        );
      })}
    </g>
  );
};

// Expanding rings on water at (x, y): looping (period) — or a single set when `at` is given
export const Ripple: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly at?: number; readonly s?: number; readonly r?: number; readonly n?: number; readonly period?: number; readonly flat?: number; readonly color?: string; readonly on?: number }> = ({
  x,
  y,
  t,
  at,
  s = 1,
  r = 90,
  n = 3,
  period = 1.6,
  flat = 0.3,
  color = "#ffffff",
  on = 1,
}) =>
  on <= 0.01 ? null : (
    <g transform={tf(x, y, s)} opacity={on}>
      {range(n).map((i) => {
        const u = at === undefined ? (t / period + i / n) % 1 : ramp(t, at + i * 0.22, at + i * 0.22 + 1.2);
        if (u <= 0 || u >= 1) return null;
        return <ellipse key={i} rx={r * (0.15 + u)} ry={r * (0.15 + u) * flat} fill="none" stroke={color} strokeWidth={4.5 * (1 - u) + 0.5} opacity={1 - u} />;
      })}
    </g>
  );

// A drop falling from (x, y0) to y1: it hangs and swells for `hang` s before t0, falls t0 → t1, then plops (ring + mini splash)
export const DropFall: React.FC<{ readonly x: number; readonly y0: number; readonly y1: number; readonly t: number; readonly t0: number; readonly t1: number; readonly s?: number; readonly hang?: number; readonly face?: boolean; readonly color?: string; readonly ring?: boolean }> = ({
  x,
  y0,
  y1,
  t,
  t0,
  t1,
  s = 1,
  hang = 0.6,
  face = false,
  color = P.water,
  ring = true,
}) => {
  const r = 14 * s;
  if (t < t0 - hang) return null;
  if (t < t0) {
    const k = ease(ramp(t, t0 - hang, t0));
    const wob = Math.sin(t * 22) * 0.07 * k;
    return <WaterDrop x={x} y={y0 + 1.7 * r * k} r={r} s={Math.max(0.02, k)} sx={1 + wob} sy={1 - wob} face={face} color={color} />;
  }
  if (t < t1) {
    const u = ramp(t, t0, t1);
    return <WaterDrop x={x} y={y0 + 1.7 * r + (y1 - r - y0 - 1.7 * r) * u * u} r={r} sx={1 - 0.12 * u} sy={1 + 0.22 * u} face={face} color={color} />;
  }
  if (!ring || t > t1 + 1.5) return null;
  return (
    <g>
      <Ripple x={x} y={y1} t={t} at={t1} r={60 * s} n={3} />
      <Splash x={x} y={y1} t={t} at={t1} s={0.35 * s} color={color} />
    </g>
  );
};

// A shiny puddle (origin at its centre), w wide
export const Puddle: React.FC<{ readonly x?: number; readonly y?: number; readonly s?: number; readonly t?: number; readonly w?: number; readonly seed?: number; readonly color?: string; readonly on?: number }> = ({
  x = 0,
  y = 0,
  s = 1,
  t = 0,
  w = 220,
  seed = 1,
  color = "#7fd3ff",
  on = 1,
}) => {
  if (s <= 0.01 || on <= 0.01) return null;
  const n = 14;
  const pts = range(n).map((i): Pt => {
    const a = (i / n) * Math.PI * 2;
    const k = 0.82 + random(`pd${seed}-${i}`) * 0.3;
    return [Math.cos(a) * w * 0.5 * k, Math.sin(a) * w * 0.16 * k];
  });
  const d = pts.map((p, i) => {
    const q = pts[(i + 1) % n];
    const m: Pt = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    return `${i === 0 ? `M${f1((pts[n - 1][0] + p[0]) / 2)} ${f1((pts[n - 1][1] + p[1]) / 2)} ` : ""}Q${f1(p[0])} ${f1(p[1])} ${f1(m[0])} ${f1(m[1])}`;
  });
  const sh = Math.sin(t * 1.6 + seed) * w * 0.04;
  return (
    <g transform={tf(x, y, s)} opacity={on}>
      <path d={`${d.join(" ")}Z`} fill={color} fillOpacity={0.9} {...ol(color, 2)} />
      <ellipse cx={w * 0.04} cy={w * 0.02} rx={w * 0.34} ry={w * 0.08} fill={light(color, 0.45)} opacity={0.8} />
      <path d={`M${f1(-w * 0.28 + sh)} ${f1(-w * 0.03)} L${f1(-w * 0.1 + sh)} ${f1(-w * 0.06)}`} stroke="#ffffff" strokeWidth={Math.min(9, Math.max(2, w * 0.025))} strokeLinecap="round" />
      <path d={`M${f1(w * 0.06 - sh)} ${f1(w * 0.06)} L${f1(w * 0.18 - sh)} ${f1(w * 0.04)}`} stroke="#ffffff" strokeWidth={Math.min(7, Math.max(2, w * 0.02))} strokeLinecap="round" opacity={0.8} />
    </g>
  );
};

// Screen-filling rain (screen or world units, area x0,y0,w,h): on 0..1 intensity; ground (y) adds little splash rings there
export const Rain: React.FC<{ readonly t: number; readonly on?: number; readonly x0?: number; readonly y0?: number; readonly w?: number; readonly h?: number; readonly n?: number; readonly slant?: number; readonly ground?: number; readonly color?: string }> = ({
  t,
  on = 1,
  x0 = 0,
  y0 = 0,
  w = 1920,
  h = 1080,
  n = 170,
  slant = 0.16,
  ground,
  color = "#cdeeff",
}) => {
  if (on <= 0.01) return null;
  const count = Math.round(n * clamp01(on));
  const H = h + 300;
  return (
    <g strokeLinecap="round">
      {range(count).map((i) => {
        const sp = 1400 + random(`rs${i}`) * 600;
        const u = ((t * sp) / H + random(`ry${i}`)) % 1;
        const yy = y0 - 150 + u * H;
        const xx = x0 + random(`rx${i}`) * (w + 300) - 150 - slant * (yy - y0);
        const l = 36 + random(`rl${i}`) * 36;
        return <path key={i} d={`M${f1(xx)} ${f1(yy)} l${f1(-slant * l)} ${f1(l)}`} stroke={i % 3 === 0 ? "#ffffff" : color} strokeWidth={i % 4 === 0 ? 4 : 3} opacity={0.75} />;
      })}
      {ground !== undefined &&
        range(Math.round(count / 6)).map((i) => {
          const u = (t * 1.8 + random(`rg${i}`)) % 1;
          const gx = x0 + random(`rgx${i}`) * w;
          return <ellipse key={`g${i}`} cx={gx} cy={ground} rx={6 + u * 26} ry={2 + u * 6} fill="none" stroke="#ffffff" strokeWidth={2.5 * (1 - u)} opacity={(1 - u) * 0.9} />;
        })}
    </g>
  );
};

// Rising soap bubbles from an area centred at (x, y): w wide, rising h; rainbow-sheen rims; pop near the top
export const Bubbles: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number; readonly on?: number; readonly n?: number; readonly w?: number; readonly h?: number; readonly seed?: string }> = ({
  x,
  y,
  t,
  s = 1,
  on = 1,
  n = 8,
  w = 160,
  h = 400,
  seed = "bb",
}) => {
  if (on <= 0.01) return null;
  const rims = ["#6fd0ff", "#ff8fd8", "#a98bff", "#5fe6b8", "#ffcf4f"];
  return (
    <g opacity={on}>
      {range(n).map((i) => {
        const u = (t * 0.3 * (0.7 + random(`${seed}v${i}`) * 0.6) + random(`${seed}p${i}`)) % 1;
        const bx = x + (random(`${seed}x${i}`) - 0.5) * w + Math.sin(u * 7 + i) * 18 * s;
        const by = y - u * h;
        const r = (10 + random(`${seed}r${i}`) * 18) * s * Math.min(1, 0.3 + u * 5);
        const rim = rims[i % rims.length];
        if (u > 0.94) {
          return (
            <g key={i} transform={`translate(${f1(bx)} ${f1(by)})`} stroke={rim} strokeWidth={2.4} strokeLinecap="round" opacity={1 - ramp(u, 0.94, 1)}>
              {range(6).map((j) => (
                <path key={j} transform={`rotate(${j * 60})`} d={`M0 ${f1(-r * 0.9)} L0 ${f1(-r * 1.4)}`} />
              ))}
            </g>
          );
        }
        return (
          <g key={i}>
            <circle cx={bx} cy={by} r={r} fill="#ffffff" fillOpacity={0.22} stroke={rim} strokeWidth={2.2} />
            <path d={`M${f1(bx - r * 0.6)} ${f1(by - r * 0.15)} A${f1(r * 0.62)} ${f1(r * 0.62)} 0 0 1 ${f1(bx - r * 0.1)} ${f1(by - r * 0.62)}`} stroke="#ffffff" strokeWidth={Math.max(1.5, r * 0.14)} fill="none" strokeLinecap="round" />
            <circle cx={bx + r * 0.42} cy={by + r * 0.36} r={r * 0.09} fill="#ffffff" />
          </g>
        );
      })}
    </g>
  );
};

// Soft steam wisps rising from (x, y), h tall
export const Steam: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number; readonly on?: number; readonly n?: number; readonly h?: number; readonly w?: number; readonly color?: string }> = ({
  x,
  y,
  t,
  s = 1,
  on = 1,
  n = 6,
  h = 240,
  w = 80,
  color = "#ffffff",
}) =>
  on <= 0.01 ? null : (
    <g opacity={on}>
      {range(n).map((i) => {
        const u = (t * 0.45 + i / n) % 1;
        const cx = x + (random(`stx${i}`) - 0.5) * w + Math.sin(u * 5 + i) * 26 * s;
        const cy = y - u * h * s;
        const r = (16 + u * 40) * s;
        return <circle key={i} cx={cx} cy={cy} r={r} fill={color} fillOpacity={0.55 * Math.sin(u * Math.PI)} stroke="#d6efff" strokeOpacity={0.5 * Math.sin(u * Math.PI)} strokeWidth={2} />;
      })}
    </g>
  );

// Twinkling sparkles around (x, y) within radius r
export const Sparkles: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number; readonly on?: number; readonly n?: number; readonly r?: number; readonly color?: string }> = ({
  x,
  y,
  t,
  s = 1,
  on = 1,
  n = 6,
  r = 80,
  color = "#fff27a",
}) =>
  on <= 0.01 ? null : (
    <g opacity={on}>
      {range(n).map((i) => {
        const u = (t * 0.9 + random(`skp${i}`)) % 1;
        const a = random(`ska${i}`) * Math.PI * 2;
        const rr = r * (0.3 + random(`skr${i}`) * 0.7);
        return <Star4 key={i} x={x + Math.cos(a) * rr} y={y + Math.sin(a) * rr} s={Math.sin(u * Math.PI) * 0.75 * s} color={i % 3 === 2 ? "#ffffff" : color} rot={t * 60} />;
      })}
    </g>
  );

// ================================================================ MAGIC + GAME PIECES

// The key made of water drops (~280 long, bow at −x), origin at its centre. glow 0..1 (halo, rays, sparkles)
const KeyArt: React.FC<{ readonly x?: number; readonly y?: number; readonly s?: number; readonly rot?: number; readonly t?: number; readonly glow?: number }> = ({ x = 0, y = 0, s = 1, rot = 0, t = 0, glow = 0 }) => {
  if (s <= 0.01) return null;
  const c = P.water;
  const body = `${circleD(-84, 0, 56)} ${circleD(-84, 0, 28)} M-32 -13 L132 -13 Q140 -13 140 -5 L140 5 Q140 13 132 13 L124 13 L124 46 Q124 52 118 52 L106 52 Q100 52 100 46 L100 13 L88 13 L88 36 Q88 42 82 42 L72 42 Q66 42 66 36 L66 13 L-32 13Z`;
  return (
    <g transform={tf(x, y, s, rot + Math.sin(t * 1.6) * 3)}>
      <defs>
        <radialGradient id="ldKeyGlow">
          <stop offset="0" stopColor="#e6f8ff" stopOpacity={0.95} />
          <stop offset="0.45" stopColor="#7fd8ff" stopOpacity={0.5} />
          <stop offset="1" stopColor="#38b6ff" stopOpacity={0} />
        </radialGradient>
      </defs>
      {glow > 0.01 && (
        <g opacity={glow}>
          <g transform={`rotate(${f1(t * 25)})`}>
            {range(12).map((i) => (
              <path key={i} transform={`rotate(${i * 30})`} d="M-12 -70 L0 -230 L12 -70Z" fill="#e6f8ff" opacity={0.55} />
            ))}
          </g>
          <ellipse rx={260} ry={170} fill="url(#ldKeyGlow)" />
        </g>
      )}
      <path d={body} fillRule="evenodd" fill={c} fillOpacity={0.92} {...ol(c, 2.6)} />
      <path d={`${circleD(-84, 0, 48)} ${circleD(-84, 0, 36)}`} fillRule="evenodd" fill={light(c, 0.4)} opacity={0.7} />
      <path d="M-28 -2 L130 -2 L130 6 L-28 6Z" fill={light(c, 0.4)} opacity={0.7} />
      <path d="M-120 -24 A44 44 0 0 1 -92 -50" stroke="#ffffff" strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M-20 -7 L60 -7" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" strokeDasharray="30 14" strokeDashoffset={f1(-t * 40)} />
      {range(5).map((i) => {
        const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
        return <WaterDrop key={i} x={-84 + Math.cos(a) * 42} y={Math.sin(a) * 42 + 4} r={9} color={i % 2 ? "#5fd2ff" : "#2fa3ff"} />;
      })}
      {[
        [10, 2, 3],
        [44, -1, 2.4],
        [112, 30, 2.6],
      ].map(([bx, by, br], i) => (
        <circle key={i} cx={bx} cy={by + Math.sin(t * 3 + i) * 2} r={br} fill="#ffffff" opacity={0.9} />
      ))}
      <Sparkles x={0} y={0} t={t} r={170} n={7} on={glow} color="#ffffff" />
    </g>
  );
};

// A glowing point drop that flies from `from` to `to` along an arc over [at, at+dur], then bursts (optional label like "+1")
export const PointDrop: React.FC<{ readonly from: Pt; readonly to: Pt; readonly t: number; readonly at: number; readonly dur?: number; readonly s?: number; readonly arc?: number; readonly color?: string; readonly label?: string }> = ({
  from,
  to,
  t,
  at,
  dur = 0.9,
  s = 1,
  arc = -220,
  color = "#4fc8ff",
  label,
}) => {
  if (t < at || t > at + dur + 0.7) return null;
  const u = ramp(t, at, at + dur);
  const mid: Pt = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 + arc];
  const pos = (k: number) => qbez(from, mid, to, ease(clamp01(k)));
  if (u < 1) {
    const p = pos(u);
    return (
      <g>
        {range(6).map((i) => {
          const q = pos(u - (i + 1) * 0.045);
          return <Star4 key={i} x={q[0]} y={q[1]} s={(0.55 - i * 0.08) * s} color={i % 2 ? "#ffffff" : "#fff27a"} rot={t * 200 + i * 30} opacity={1 - i * 0.14} />;
        })}
        <circle cx={p[0]} cy={p[1]} r={46 * s} fill="#bdf0ff" opacity={0.45} />
        <WaterDrop x={p[0]} y={p[1] + 8 * s} r={22} s={s} face color={color} />
      </g>
    );
  }
  const k = ramp(t, at + dur, at + dur + 0.6);
  return (
    <g>
      <Burst x={to[0]} y={to[1]} t={t} at={at + dur} s={s} color="#fff27a" />
      {label && <Word x={to[0]} y={to[1] - 40 * s - k * 40 * s} s={pop(t, at + dur, 0.3) * s * (1 - ramp(k, 0.75, 1))} text={label} color="#7dff6a" size={70} rot={-6} />}
    </g>
  );
};

// Hand-held sign on a stick: origin at the bottom of the stick (hold it ~40 up). text may contain "\n"
const SignArt: React.FC<{ readonly x?: number; readonly y?: number; readonly s?: number; readonly t?: number; readonly text: string; readonly color?: string; readonly textColor?: string; readonly size?: number; readonly rot?: number; readonly stick?: boolean }> = ({
  x = 0,
  y = 0,
  s = 1,
  t = 0,
  text,
  color = "#ffd23f",
  textColor = "#1f86e0",
  size = 44,
  rot = 0,
  stick = true,
}) => {
  if (s <= 0.01) return null;
  const lines = text.split("\n");
  const w = Math.max(...lines.map((l) => l.length)) * size * 0.56 + 60;
  const h = lines.length * size * 1.05 + 36;
  const by = stick ? -150 : -h / 2;
  return (
    <g transform={tf(x, y, s, rot + Math.sin(t * 2.2) * 2)}>
      {stick && <rect x={-8} y={-160} width={16} height={160} rx={6} fill={WOOD} {...ol(WOOD, 1.8)} />}
      <g transform={`translate(0 ${f1(by - h / 2)})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={color} {...ol(color, 2.6)} />
        <rect x={-w / 2 + 9} y={-h / 2 + 9} width={w - 18} height={h - 18} rx={12} fill="#ffffff" {...ol("#ffffff", 1.6)} />
        {lines.map((l, i) => (
          <text
            key={i}
            y={(i - (lines.length - 1) / 2) * size * 1.05 + size * 0.36}
            textAnchor="middle"
            fontFamily={FONT}
            fontWeight={800}
            fontSize={size}
            fill={textColor}
            stroke={ink(textColor)}
            strokeWidth={size * 0.05}
            paintOrder="stroke"
          >
            {l}
          </text>
        ))}
        <WaterDrop x={w / 2 - 6} y={-h / 2 + 6} r={12} color={P.water} />
      </g>
    </g>
  );
};

// Giant sign / billboard on two posts (e.g. "EVERY DROP\nCOUNTS!"): origin at the ground under its centre; w × h board above posts of `post`
const BigSignArt: React.FC<{
  readonly x?: number;
  readonly y?: number;
  readonly s?: number;
  readonly t?: number;
  readonly text: string;
  readonly w?: number;
  readonly h?: number;
  readonly post?: number;
  readonly color?: string;
  readonly textColor?: string;
  readonly shine?: number;
}> = ({ x = 0, y = 0, s = 1, t = 0, text, w = 1100, h = 340, post = 160, color = "#1f86e0", textColor = "#ffffff", shine = 1 }) => {
  if (s <= 0.01) return null;
  const lines = text.split("\n");
  const maxLen = Math.max(...lines.map((l) => l.length));
  const size = Math.min((h * 0.72) / lines.length, (w - 100) / (maxLen * 0.58));
  const cy = -post - h / 2;
  const clipId = `ldbs${Math.round(w)}x${Math.round(h)}`;
  const sx = -w / 2 - 200 + (((t * 0.35) % 1.6) / 1.2) * (w + 400);
  return (
    <g transform={tf(x, y, s)}>
      <defs>
        <clipPath id={clipId}>
          <rect x={-w / 2} y={cy - h / 2} width={w} height={h} rx={34} />
        </clipPath>
      </defs>
      {[-1, 1].map((k) => (
        <rect key={k} x={k * w * 0.32 - 16} y={-post - 20} width={32} height={post + 20} rx={8} fill={WOOD} {...ol(WOOD, 2)} />
      ))}
      <rect x={-w / 2} y={cy - h / 2} width={w} height={h} rx={34} fill={color} {...ol(color, 3)} />
      <rect x={-w / 2 + 16} y={cy - h / 2 + 16} width={w - 32} height={h - 32} rx={24} fill="none" stroke={light(color, 0.5)} strokeWidth={6} strokeDasharray="22 14" />
      <g clipPath={`url(#${clipId})`}>
        {shine > 0.01 && <path d={`M${f1(sx)} ${f1(cy - h)} l90 0 l-160 ${f1(h * 2)} l-90 0Z`} fill="#ffffff" opacity={0.22 * shine} />}
      </g>
      {lines.map((l, i) => (
        <text
          key={i}
          y={cy + (i - (lines.length - 1) / 2) * size * 1.02 + size * 0.36}
          textAnchor="middle"
          fontFamily={FONT}
          fontWeight={800}
          fontSize={size}
          fill={textColor}
          stroke={deep(color, 0.35)}
          strokeWidth={size * 0.08}
          strokeLinejoin="round"
          paintOrder="stroke"
        >
          {l}
        </text>
      ))}
      {[
        [-w / 2 + 34, cy - h / 2 + 30],
        [w / 2 - 34, cy - h / 2 + 30],
        [-w / 2 + 34, cy + h / 2 - 16],
        [w / 2 - 34, cy + h / 2 - 16],
      ].map(([dx, dy], i) => (
        <WaterDrop key={i} x={dx} y={dy} r={16} color={i % 2 ? "#7fe0ff" : "#ffffff"} />
      ))}
      <Sparkles x={0} y={cy} t={t} r={w * 0.55} n={8} on={shine} />
    </g>
  );
};

// Kitchen timer (~170 tall), origin at the bottom centre: shows secs as m:ss; beep 0..1 shakes it, rings and flashes the screen
const TimerArt: React.FC<{ readonly x?: number; readonly y?: number; readonly s?: number; readonly t?: number; readonly secs?: number; readonly beep?: number; readonly color?: string }> = ({
  x = 0,
  y = 0,
  s = 1,
  t = 0,
  secs = 300,
  beep = 0,
  color = "#2ed3c6",
}) => {
  if (s <= 0.01) return null;
  const sec = Math.max(0, Math.ceil(secs));
  const label = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
  const b = clamp01(beep);
  const flash = b > 0.01 && Math.sin(t * 30) > 0;
  return (
    <g transform={tf(x, y, s, Math.sin(t * 55) * 7 * b)}>
      {b > 0.01 &&
        [-1, 1].map((k) => (
          <g key={k} stroke="#ffd23f" strokeWidth={6} fill="none" strokeLinecap="round" opacity={b}>
            <path d={`M${k * 92} -120 Q${k * 108} -86 ${k * 92} -52`} />
            <path d={`M${k * 112} -134 Q${k * 134} -86 ${k * 112} -38`} />
          </g>
        ))}
      {[-1, 1].map((k) => (
        <ellipse key={k} cx={k * 40} cy={-6} rx={16} ry={8} fill={deep(color, 0.2)} {...ol(deep(color, 0.2), 1.6)} />
      ))}
      <rect x={-16} y={-172} width={32} height={18} rx={6} fill="#ff5fa2" {...ol("#ff5fa2", 1.6)} transform={`translate(0 ${f1(b * Math.abs(Math.sin(t * 30)) * 5)})`} />
      <circle cx={0} cy={-84} r={78} fill={color} {...ol(color, 2.6)} />
      <ellipse cx={-38} cy={-128} rx={18} ry={9} transform="rotate(-35 -38 -128)" fill="#ffffff" opacity={0.6} />
      <rect x={-54} y={-118} width={108} height={52} rx={12} fill={flash ? "#fff36b" : "#eafff6"} {...ol("#eafff6", 2)} />
      <text y={-78} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={42} fill={flash ? "#ff3d6e" : "#137a8f"}>
        {label}
      </text>
      <WaterDrop x={0} y={-36} r={12} color="#ffffff" />
      {[-1, 1].map((k) => (
        <circle key={k} cx={k * 40} cy={-36} r={7} fill={k < 0 ? "#ffd23f" : "#ff8a1f"} {...ol(k < 0 ? "#ffd23f" : "#ff8a1f", 1.4)} />
      ))}
    </g>
  );
};

// "WATER PATROL" badge (~150 wide), origin at its centre
const BadgeArt: React.FC<{ readonly x?: number; readonly y?: number; readonly s?: number; readonly t?: number; readonly shine?: number; readonly rot?: number }> = ({ x = 0, y = 0, s = 1, t = 0, shine = 1, rot = 0 }) =>
  s <= 0.01 ? null : (
    <g transform={tf(x, y, s, rot)}>
      {range(12).map((i) => (
        <path key={i} transform={`rotate(${i * 30})`} d="M-10 -50 L0 -64 L10 -50Z" fill="#ffd23f" {...ol("#ffd23f", 1.4)} />
      ))}
      <circle r={54} fill="#ffd23f" {...ol("#ffd23f", 2.2)} />
      <circle r={44} fill={P.waterDeep} {...ol(P.waterDeep, 2)} />
      <circle r={37} fill="none" stroke="#ffffff" strokeWidth={2.6} strokeDasharray="6 5" opacity={0.85} />
      <WaterDrop y={8} r={17} face color={P.water} />
      <path d="M-78 22 L-62 30 L-78 48 L-50 50 L-46 34Z" fill="#ff5fa2" {...ol("#ff5fa2", 1.6)} />
      <path d="M78 22 L62 30 L78 48 L50 50 L46 34Z" fill="#ff5fa2" {...ol("#ff5fa2", 1.6)} />
      <path d="M-66 24 Q0 40 66 24 L62 54 Q0 70 -62 54Z" fill="#ff3d6e" {...ol("#ff3d6e", 2)} />
      <text y={52} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill="#ffffff" stroke={deep("#ff3d6e", 0.3)} strokeWidth={1.4} paintOrder="stroke" letterSpacing={0.5}>
        WATER PATROL
      </text>
      {shine > 0.01 && <Star4 x={36} y={-36} s={(0.5 + 0.35 * Math.sin(t * 5)) * shine} color="#ffffff" rot={t * 40} />}
    </g>
  );

// Front-loading washing machine (~270 tall, 230 wide), origin at the bottom centre. spin = drum speed, load 0..1 (0 = one lonely shirt)
const WashingMachineArt: React.FC<{ readonly x?: number; readonly y?: number; readonly s?: number; readonly t?: number; readonly spin?: number; readonly load?: number; readonly water?: number; readonly color?: string }> = ({
  x = 0,
  y = 0,
  s = 1,
  t = 0,
  spin = 1,
  load = 0,
  water = 0.45,
  color = "#f6fbff",
}) => {
  if (s <= 0.01) return null;
  const ang = t * spin * 280;
  const cy = -122;
  const extra = Math.round(clamp01(load) * 5);
  const items = ["#3d7bff", "#ffd23f", "#5fe08a", "#ff8fc7", "#a05cff"];
  const lv = cy + 62 - water * 124;
  const wave = range(13)
    .map((i) => `${f1(-70 + i * 12)} ${f1(lv + Math.sin(t * 6 + i * 0.9) * 4)}`)
    .join(" L");
  return (
    <g transform={tf(x, y + Math.abs(Math.sin(t * 20)) * 1.5 * spin, s)}>
      <defs>
        <clipPath id="ldWmGlass">
          <circle cx={0} cy={cy} r={62} />
        </clipPath>
      </defs>
      {[-1, 1].map((k) => (
        <rect key={k} x={k * 84 - 14} y={-8} width={28} height={10} rx={4} fill={P.metalDark} {...ol(P.metalDark, 1.4)} />
      ))}
      <rect x={-115} y={-270} width={230} height={264} rx={26} fill={color} {...ol(color, 2.6)} />
      <rect x={-115} y={-270} width={230} height={52} rx={22} fill="#7fd0ff" {...ol("#7fd0ff", 2.2)} />
      <rect x={-112} y={-232} width={224} height={14} fill="#7fd0ff" />
      <rect x={-92} y={-258} width={64} height={28} rx={8} fill="#e9fbff" {...ol("#e9fbff", 1.6)} />
      <text x={-60} y={-237} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill="#1f86e0">
        {spin > 0.05 ? "WASH" : "OFF"}
      </text>
      <circle cx={40} cy={-244} r={14} fill="#ffd23f" {...ol("#ffd23f", 1.6)} />
      <path d={`M40 -244 L${f1(40 + Math.cos(t * spin * 2) * 10)} ${f1(-244 + Math.sin(t * spin * 2) * 10)}`} stroke="#ff8a1f" strokeWidth={3.5} strokeLinecap="round" />
      <circle cx={80} cy={-244} r={9} fill="#ff5fa2" {...ol("#ff5fa2", 1.4)} />
      <circle cx={0} cy={cy} r={80} fill={P.metal} {...ol(P.metal, 2.4)} />
      <circle cx={0} cy={cy} r={64} fill="#c9f0ff" {...ol("#c9f0ff", 2)} />
      <g clipPath="url(#ldWmGlass)">
        <path d={`M-70 ${f1(lv)} L${wave} L74 ${cy + 80} L-74 ${cy + 80}Z`} fill={P.water} fillOpacity={0.6} />
        <g transform={`translate(0 ${cy}) rotate(${f1(ang)})`}>
          <g transform="translate(0 26)">
            <path d="M-22 -18 L-8 -24 Q0 -18 8 -24 L22 -18 L28 -4 L18 0 L16 26 L-16 26 L-18 0 L-28 -4Z" fill="#ff4f5e" {...ol("#ff4f5e", 1.8)} />
            <circle cx={0} cy={6} r={5} fill="#ffffff" />
          </g>
          {range(extra).map((i) => {
            const a = ((i + 1) / (extra + 1)) * Math.PI * 2 + Math.PI / 2;
            const c = items[i % items.length];
            return <rect key={i} x={Math.cos(a) * 30 - 16} y={Math.sin(a) * 30 - 11} width={32} height={22} rx={9} transform={`rotate(${i * 50} ${f1(Math.cos(a) * 30)} ${f1(Math.sin(a) * 30)})`} fill={c} {...ol(c, 1.6)} />;
          })}
        </g>
        {range(4).map((i) => {
          const u = (t * 0.8 + i / 4) % 1;
          return <circle key={i} cx={-30 + i * 20} cy={cy + 50 - u * 80} r={4 + i} fill="#ffffff" fillOpacity={0.5} stroke="#ffffff" strokeWidth={1.4} opacity={1 - u} />;
        })}
      </g>
      <path d={`M-44 ${cy - 28} A52 52 0 0 1 -6 ${cy - 52}`} stroke="#ffffff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
      <rect x={74} y={cy - 14} width={12} height={28} rx={5} fill={P.metalDark} {...ol(P.metalDark, 1.2)} />
      {spin > 1.2 &&
        [0, 1].map((i) => (
          <path key={i} d={`M${-96 + i * 6} ${cy - 40 + i * 70} A100 100 0 0 1 ${-60 + i * 6} ${cy - 90 + i * 70}`} stroke="#9fdcff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
        ))}
    </g>
  );
};

// Rain barrel (~220 tall, 170 wide), origin at the bottom centre: water 0..1 shown in a level window; rain 0..1 pours from the downspout
export const RainBarrel: React.FC<{ readonly x?: number; readonly y?: number; readonly s?: number; readonly t?: number; readonly water?: number; readonly rain?: number; readonly tap?: number; readonly color?: string; readonly spout?: boolean }> = ({
  x = 0,
  y = 0,
  s = 1,
  t = 0,
  water = 0.5,
  rain = 0,
  tap = 0,
  color = "#36c46f",
  spout = true,
}) => {
  if (s <= 0.01) return null;
  const lv = -36 - clamp01(water) * 134;
  return (
    <g transform={tf(x, y, s)}>
      {spout && (
        <g>
          <rect x={30} y={-500} width={30} height={230} fill="#c6d3e3" {...ol("#c6d3e3", 2)} />
          <path d="M30 -272 L60 -272 L60 -254 Q60 -246 52 -246 L38 -246 Q30 -246 30 -254Z" fill="#c6d3e3" {...ol("#c6d3e3", 2)} />
          <rect x={36} y={-490} width={6} height={210} fill="#ffffff" opacity={0.6} />
          {rain > 0.01 && <WaterStream x={45} y={-246} t={t} flow={clamp01(rain)} len={42} w={16} splash={false} />}
        </g>
      )}
      <path d="M-74 -206 Q-92 -104 -74 0 L74 0 Q92 -104 74 -206Z" fill={color} {...ol(color, 2.6)} />
      {[-180, -104, -26].map((yy) => (
        <path key={yy} d={`M${yy === -104 ? -86 : -79} ${yy} Q0 ${yy + 12} ${yy === -104 ? 86 : 79} ${yy}`} stroke={deep(color, 0.25)} strokeWidth={7} fill="none" strokeLinecap="round" />
      ))}
      <ellipse cx={0} cy={-206} rx={76} ry={14} fill={light(color, 0.25)} {...ol(light(color, 0.25), 2)} />
      <ellipse cx={45} cy={-206} rx={20} ry={5} fill={deep(color, 0.4)} />
      <path d="M-58 -188 Q-70 -104 -58 -20" stroke="#ffffff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.4} />
      <rect x={-16} y={-176} width={32} height={146} rx={14} fill="#e2f6ff" {...ol("#e2f6ff", 2)} />
      {water > 0.01 && <path d={`M-13 ${f1(lv + Math.sin(t * 3) * 2)} Q0 ${f1(lv - 3)} 13 ${f1(lv + Math.sin(t * 3 + 1) * 2)} L13 -38 Q13 -33 8 -33 L-8 -33 Q-13 -33 -13 -38Z`} fill={P.water} {...ol(P.water, 1.4)} />}
      <path d="M-6 -168 L-6 -44" stroke="#ffffff" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
      <WaterDrop x={-44} y={-96} r={14} color="#ffffff" />
      <rect x={70} y={-50} width={24} height={14} rx={4} fill="#ffd23f" {...ol("#ffd23f", 1.6)} />
      <rect x={86} y={-46} width={10} height={20} rx={3} fill="#ffd23f" {...ol("#ffd23f", 1.4)} />
      <circle cx={78} cy={-56} r={6} fill="#ff5a5a" {...ol("#ff5a5a", 1.4)} />
      {tap > 0.01 && <WaterStream x={91} y={-26} t={t} flow={tap} len={26} w={10} splash={false} />}
    </g>
  );
};

// Shower head: origin at the head's centre, arm runs up-left to the wall; spray 0..1 falls `len` px
export const Shower: React.FC<{ readonly x?: number; readonly y?: number; readonly s?: number; readonly t?: number; readonly spray?: number; readonly len?: number; readonly flip?: boolean }> = ({ x = 0, y = 0, s = 1, t = 0, spray = 0, len = 420, flip = false }) => {
  if (s <= 0.01) return null;
  const sp = clamp01(spray);
  return (
    <g transform={`${tf(x, y, s)} scale(${flip ? -1 : 1} 1)`}>
      {sp > 0.01 &&
        range(9).map((i) => {
          const k = (i - 4) / 4;
          return <Jet key={i} pts={jetPts([k * 34, 10], 90 - k * 10, 1000, 0, (len / 1000) * clamp01(sp * 2), t + i * 0.3, 2.5, 10, i)} w0={3.2} w1={4.2} t={t + i * 0.13} alpha={sp} color={P.waterLight} />;
        })}
      {sp > 0.01 && <Spray o={[0, 10]} ang={90} spread={26} v={900} g={0} life={len / 900} n={16} t={t} size={3.2} seed="shw" alpha={sp} />}
      <path d="M-120 -130 L-40 -130 Q-14 -130 -14 -104 L-14 -24" stroke={ink(P.metal)} strokeWidth={17} fill="none" strokeLinejoin="round" />
      <path d="M-120 -130 L-40 -130 Q-14 -130 -14 -104 L-14 -24" stroke={P.metal} strokeWidth={12.5} fill="none" strokeLinejoin="round" />
      <path d="M-120 -134 L-40 -134" stroke="#ffffff" strokeWidth={3} opacity={0.8} />
      <rect x={-130} y={-150} width={16} height={40} rx={5} fill={P.metalDark} {...ol(P.metalDark, 1.6)} />
      <path d="M-24 -30 L-4 -30 L44 0 L-44 0Z" fill={P.metal} {...ol(P.metal, 2)} />
      <ellipse cx={0} cy={2} rx={46} ry={11} fill="#9fb4cc" {...ol("#9fb4cc", 2)} />
      {range(7).map((i) => (
        <circle key={i} cx={(i - 3) * 11} cy={3} r={2.4} fill="#5d7593" />
      ))}
      <path d="M-14 -24 L22 -4" stroke="#ffffff" strokeWidth={3.5} strokeLinecap="round" opacity={0.75} />
    </g>
  );
};

// ================================================================ COMIC TEXT + UI

// Big comic word (e.g. "PLOP!", "DRIP!"): bold, bright, outlined, with a chunky drop shadow. Centre-bottom of the text at (x, y)
const WordArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly text: string; readonly color?: string; readonly size?: number; readonly rot?: number; readonly t?: number }> = ({
  x,
  y,
  s,
  text,
  color = "#ffd23f",
  size = 110,
  rot = -8,
  t,
}) => {
  if (s <= 0.01) return null;
  const wob = t === undefined ? 1 : 1 + Math.sin(t * 9) * 0.025;
  const common = { textAnchor: "middle" as const, fontFamily: FONT, fontWeight: 800, fontSize: size, strokeLinejoin: "round" as const, paintOrder: "stroke" as const };
  return (
    <g transform={tf(x, y, s * wob, rot)}>
      <text {...common} x={size * 0.05} y={size * 0.07} fill={deep(color, 0.45)} stroke={deep(color, 0.45)} strokeWidth={size * 0.16}>
        {text}
      </text>
      <text {...common} fill={color} stroke={ink(color)} strokeWidth={size * 0.16}>
        {text}
      </text>
      <text {...common} fill={color} stroke="#ffffff" strokeWidth={size * 0.05}>
        {text}
      </text>
      <text {...common} fill={color}>
        {text}
      </text>
    </g>
  );
};

// Thought cloud with children (local coords centred on the cloud), three puffs trailing to (tx, ty). Full colour: pale-blue fill,
// sky-blue edge, so its content stays bright.
const ThoughtArt: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s: number;
  readonly w: number;
  readonly h: number;
  readonly tx: number;
  readonly ty: number;
  readonly t?: number;
  readonly fill?: string;
  readonly edge?: string;
  readonly children?: React.ReactNode;
}> = ({ x, y, s, w, h, tx, ty, t = 0, fill = "#f4fbff", edge = "#6cc4ff", children }) => {
  if (s <= 0.01) return null;
  const puffs = range(11).map((i) => {
    const a = (i / 11) * Math.PI * 2;
    return [Math.cos(a) * w * 0.45, Math.sin(a) * h * 0.4, Math.min(w, h) * (0.23 + 0.03 * Math.sin(i * 2.1 + t * 1.5))] as const;
  });
  return (
    <g>
      {[0.25, 0.5, 0.75].map((u, i) => (
        <circle key={u} cx={tx + (x - tx) * u * 0.85} cy={ty + (y + h * 0.42 - ty) * u} r={(9 + i * 7) * clamp01(s * 1.4 - i * 0.15)} fill={fill} stroke={edge} strokeWidth={3} />
      ))}
      <g transform={tf(x, y + Math.sin(t * 1.4) * 4, s)}>
        {puffs.map(([px, py, r], i) => (
          <circle key={i} cx={px} cy={py} r={r} fill={fill} stroke={edge} strokeWidth={3.5} />
        ))}
        <ellipse rx={w * 0.47} ry={h * 0.42} fill={fill} />
        <ellipse cx={-w * 0.22} cy={-h * 0.28} rx={w * 0.12} ry={h * 0.06} fill="#ffffff" />
        {children}
      </g>
    </g>
  );
};

// Spiky shout burst with text (origin at its centre); tail (relative point) adds a pointer toward the speaker
const SpeechBurstArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly text: string; readonly color?: string; readonly textColor?: string; readonly size?: number; readonly rot?: number; readonly tail?: Pt; readonly t?: number }> = ({
  x,
  y,
  s,
  text,
  color = "#ffe14d",
  textColor = "#ff3d6e",
  size = 70,
  rot = -5,
  tail,
  t = 0,
}) => {
  if (s <= 0.01) return null;
  const lines = text.split("\n");
  const rx = (Math.max(...lines.map((l) => l.length)) * size * 0.56) / 2 + 70;
  const ry = (lines.length * size * 1.05) / 2 + 52;
  const n = 18;
  const star = range(n * 2)
    .map((i) => {
      const a = (i / (n * 2)) * Math.PI * 2;
      const k = i % 2 === 0 ? 1 + random(`sb${i}`) * 0.12 + Math.sin(t * 6 + i) * 0.02 : 0.8;
      return `${f1(Math.cos(a) * rx * k)} ${f1(Math.sin(a) * ry * k)}`;
    })
    .join(" L");
  return (
    <g transform={tf(x, y, s, rot)}>
      {tail && <path d={`M${f1(-rx * 0.2)} ${f1(ry * 0.5)} L${f1(tail[0])} ${f1(tail[1])} L${f1(rx * 0.12)} ${f1(ry * 0.55)}Z`} fill={color} {...ol(color, 2.6)} />}
      <path d={`M${star}Z`} fill={color} {...ol(color, 3)} />
      <path d={`M${star}Z`} transform="scale(0.86)" fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.7} />
      {lines.map((l, i) => (
        <text
          key={i}
          y={(i - (lines.length - 1) / 2) * size * 1.05 + size * 0.36}
          textAnchor="middle"
          fontFamily={FONT}
          fontWeight={800}
          fontSize={size}
          fill={textColor}
          stroke={ink(textColor)}
          strokeWidth={size * 0.07}
          paintOrder="stroke"
        >
          {l}
        </text>
      ))}
    </g>
  );
};

// Character name tag for introductions: name on a bright pill, optional subtitle ribbon underneath (origin at the pill centre)
const NameTagArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly name: string; readonly sub?: string; readonly color?: string; readonly subColor?: string; readonly textColor?: string; readonly rot?: number }> = ({
  x,
  y,
  s,
  name,
  sub,
  color = "#ffd23f",
  subColor = "#ff5fa2",
  textColor = "#1f86e0",
  rot = -3,
}) => {
  if (s <= 0.01) return null;
  const w = name.length * 32 + 120;
  const sw = sub ? sub.length * 17 + 60 : 0;
  return (
    <g transform={tf(x, y, s, rot)}>
      {sub && (
        <g transform="translate(14 54)">
          <path d={`M${f1(-sw / 2 - 18)} -18 L${f1(sw / 2 + 18)} -18 L${f1(sw / 2 + 6)} 2 L${f1(sw / 2 + 18)} 22 L${f1(-sw / 2 - 18)} 22 L${f1(-sw / 2 - 6)} 2Z`} fill={subColor} {...ol(subColor, 2.2)} />
          <text y={11} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#ffffff" stroke={ink(subColor)} strokeWidth={3} paintOrder="stroke">
            {sub}
          </text>
        </g>
      )}
      <rect x={-w / 2} y={-42} width={w} height={84} rx={42} fill={color} {...ol(color, 3)} />
      <rect x={-w / 2 + 9} y={-33} width={w - 18} height={66} rx={33} fill="none" stroke="#ffffff" strokeWidth={3} strokeDasharray="10 8" opacity={0.85} />
      <WaterDrop x={-w / 2 + 44} y={6} r={16} face color={P.water} />
      {/* always readable: white letters with a dark outline in a deep shade of the pill (user, 2026-10-06) */}
      <text x={22} y={18} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={54} fill="#ffffff" stroke={ink(ink(color))} strokeWidth={9} paintOrder="stroke" data-text-color={textColor}>
        {name}
      </text>
    </g>
  );
};

// Bouncing arrow; the tip is at (x, y), pointing down by default (rot turns it around the tip)
const PointerArt: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s: number; readonly rot?: number; readonly color?: string }> = ({ x, y, t, s, rot = 0, color = "#ff5c8a" }) =>
  s <= 0.01 ? null : (
    <g transform={tf(x, y, s, rot)}>
      <g transform={`translate(0 ${f1(-Math.abs(Math.sin(t * 6)) * 26)})`}>
        <path d="M0 0 L-46 -58 L-18 -58 L-18 -124 Q-18 -132 -10 -132 L10 -132 Q18 -132 18 -124 L18 -58 L46 -58Z" fill={color} {...ol(color, 2.6)} />
        <path d="M-8 -120 L-8 -66" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
      </g>
    </g>
  );

// Little hearts floating up from (x, y)
export const Hearts: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly on: number; readonly s?: number; readonly color?: string }> = ({ x, y, t, on, s = 1, color = "#ff5c8a" }) =>
  on <= 0.01 ? null : (
    <g opacity={on}>
      {[0, 1, 2].map((i) => {
        const u = (t * 0.6 + i / 3) % 1;
        const hx = x + (Math.sin(u * 7 + i) * 26 + (i - 1) * 32) * s;
        const hy = y - u * 170 * s;
        const k = Math.sin(u * Math.PI) * 0.95 * s;
        const c = i === 1 ? "#ff8fc7" : color;
        return (
          <g key={i} transform={tf(hx, hy, k)}>
            <path d="M0 10 C-26 -8 -18 -30 0 -18 C18 -30 26 -8 0 10Z" fill={c} {...ol(c, 1.8)} />
            <ellipse cx={-8} cy={-14} rx={4} ry={6} transform="rotate(-30 -8 -14)" fill="#ffffff" opacity={0.7} />
          </g>
        );
      })}
    </g>
  );

// Confetti raining over the screen area (w × h) from `at`: strips, dots and tiny drops
export const Confetti: React.FC<{ readonly t: number; readonly at: number; readonly n?: number; readonly w?: number; readonly h?: number; readonly x0?: number; readonly y0?: number }> = ({ t, at, n = 70, w = 1920, h = 1080, x0 = 0, y0 = 0 }) => {
  if (t < at) return null;
  const e = t - at;
  const cols = ["#ff6f91", "#ffd23f", "#38b6ff", "#5fe08a", "#b47cff", "#ff9f43", "#2ed3c6"];
  return (
    <g>
      {range(n).map((i) => {
        const x = x0 + random(`cfx${i}`) * w + Math.sin(e * 2.2 + i) * 30;
        const y = y0 - 60 - random(`cfy${i}`) * 500 + e * (230 + random(`cfv${i}`) * 140);
        if (y > y0 + h + 60) return null;
        const c = cols[i % cols.length];
        const kind = i % 3;
        return (
          <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(e * 220 + i * 37)}) scale(${f1(Math.max(0.2, Math.abs(Math.cos(e * 4 + i))))} 1)`}>
            {kind === 0 && <rect x={-9} y={-5} width={18} height={10} rx={3} fill={c} {...ol(c, 1.2)} />}
            {kind === 1 && <circle r={6} fill={c} {...ol(c, 1.2)} />}
            {kind === 2 && <path d={dropD(6)} fill={c} {...ol(c, 1.1)} />}
          </g>
        );
      })}
    </g>
  );
};

// Sparkle burst at time `at` (~0.6 s)
export const Burst: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly at: number; readonly s?: number; readonly color?: string; readonly n?: number }> = ({ x, y, t, at, s = 1, color = "#fff27a", n = 8 }) => {
  const u = ramp(t, at, at + 0.6);
  if (u <= 0 || u >= 1) return null;
  return (
    <g transform={tf(x, y, s)} opacity={1 - u * u}>
      <circle r={20 + u * 90} fill="none" stroke="#ffffff" strokeWidth={6 * (1 - u)} />
      {range(n).map((i) => {
        const a = (i / n) * Math.PI * 2;
        const r = 30 + u * 100;
        return <Star4 key={i} x={Math.cos(a) * r} y={Math.sin(a) * r} s={(1 - u) * 0.9} color={i % 2 ? "#ffffff" : color} rot={u * 90} />;
      })}
    </g>
  );
};

// Dust puffs (landing, running) at `at` (~0.7 s)
export const Dust: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly at: number; readonly s?: number; readonly color?: string }> = ({ x, y, t, at, s = 1, color = "#f6e6c4" }) => {
  const u = ramp(t, at, at + 0.7);
  if (u <= 0 || u >= 1) return null;
  return (
    <g opacity={1 - u} transform={tf(x, y, s)}>
      {[-1, -0.4, 0.4, 1].map((d) => (
        <circle key={d} cx={d * (30 + u * 70)} cy={-10 - u * 22 * (1 - Math.abs(d) * 0.3)} r={12 + u * 20} fill={color} {...ol(color, 1.4)} />
      ))}
    </g>
  );
};

// Big bouncing number for counting along (1, 2, 3, 4…): origin at the number's centre; pops at `at` and keeps a little hop
const CountNumberArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly t: number; readonly n: number | string; readonly at?: number; readonly color?: string; readonly size?: number; readonly bg?: boolean }> = ({
  x,
  y,
  s,
  t,
  n,
  at,
  color = "#ffd23f",
  size = 240,
  bg = true,
}) => {
  const k = s * (at === undefined ? 1 : pop(t, at, 0.4));
  if (k <= 0.01) return null;
  const since = at === undefined ? t : t - at;
  const hop = Math.abs(Math.sin(since * 5)) * 18 * Math.exp(-Math.max(0, since) * 0.6);
  return (
    <g transform={tf(x, y - hop, k)}>
      {bg && (
        <g>
          <circle r={size * 0.62} fill="#38b6ff" {...ol("#38b6ff", 3)} />
          <circle r={size * 0.54} fill="none" stroke="#ffffff" strokeWidth={5} strokeDasharray="14 10" opacity={0.7} />
          <ellipse cx={-size * 0.28} cy={-size * 0.3} rx={size * 0.1} ry={size * 0.06} transform={`rotate(-35 ${f1(-size * 0.28)} ${f1(-size * 0.3)})`} fill="#ffffff" opacity={0.7} />
        </g>
      )}
      <WordArt x={0} y={size * 0.34} s={1} text={String(n)} color={color} size={size} rot={0} />
    </g>
  );
};

// The water-cycle loop: four curved arrows in a circle (radius r) with icons sun → steam → cloud → rain (clockwise from the left),
// a little lake in the middle. step 0..4 lights the icons + arrows one by one (fractions fade in); unlit parts stay softly coloured.
const CycleIcon: React.FC<{ readonly kind: number; readonly t: number }> = ({ kind, t }) => {
  if (kind === 0) {
    return (
      <g>
        <g transform={`rotate(${f1(t * 30)})`}>
          {range(10).map((i) => (
            <path key={i} transform={`rotate(${i * 36})`} d="M-7 -36 L0 -52 L7 -36Z" fill="#ffb81f" {...ol("#ffb81f", 1.4)} />
          ))}
        </g>
        <circle r={32} fill="#ffd93d" {...ol("#ffd93d", 2)} />
        <circle cx={-11} cy={-4} r={3.5} fill={FEAT} />
        <circle cx={11} cy={-4} r={3.5} fill={FEAT} />
        <path d="M-10 8 Q0 17 10 8" stroke={FEAT} strokeWidth={3} fill="none" strokeLinecap="round" />
        <circle cx={-18} cy={6} r={4} fill="#ff8a7a" opacity={0.7} />
        <circle cx={18} cy={6} r={4} fill="#ff8a7a" opacity={0.7} />
      </g>
    );
  }
  if (kind === 1) {
    return (
      <g>
        <path d="M-40 30 Q-26 20 -12 30 Q2 40 16 30 Q30 20 42 30 L42 44 L-40 44Z" fill={P.water} {...ol(P.water, 1.8)} />
        {[-20, 0, 20].map((d, i) => {
          const u = (t * 0.8 + i / 3) % 1;
          return (
            <path
              key={d}
              d={`M${d} ${f1(22 - u * 14)} q-9 -10 0 -20 q9 -10 0 -20`}
              stroke="#8fd8ff"
              strokeWidth={7}
              fill="none"
              strokeLinecap="round"
              opacity={0.4 + 0.6 * Math.sin(u * Math.PI)}
            />
          );
        })}
        {[-20, 0, 20].map((d) => (
          <path key={`o${d}`} d={`M${d} 18 q-9 -10 0 -20 q9 -10 0 -20`} stroke="#ffffff" strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.9} />
        ))}
      </g>
    );
  }
  const cloud = (
    <g>
      <circle cx={-20} cy={0} r={20} fill="#ffffff" stroke="#7cc8f5" strokeWidth={2.6} />
      <circle cx={6} cy={-12} r={24} fill="#ffffff" stroke="#7cc8f5" strokeWidth={2.6} />
      <circle cx={28} cy={2} r={17} fill="#ffffff" stroke="#7cc8f5" strokeWidth={2.6} />
      <rect x={-34} y={0} width={70} height={18} rx={9} fill="#ffffff" stroke="#7cc8f5" strokeWidth={2.6} />
      <rect x={-30} y={-2} width={62} height={16} fill="#ffffff" />
      <circle cx={-4} cy={-2} r={2.6} fill={FEAT} />
      <circle cx={12} cy={-2} r={2.6} fill={FEAT} />
      <path d="M-1 6 Q4 10 9 6" stroke={FEAT} strokeWidth={2.2} fill="none" strokeLinecap="round" />
    </g>
  );
  if (kind === 2) return <g transform="translate(-4 4) scale(1.15)">{cloud}</g>;
  return (
    <g>
      <g transform="translate(-2 -14)">{cloud}</g>
      {range(4).map((i) => {
        const u = (t * 1.6 + i / 4) % 1;
        return <WaterDrop key={i} x={-24 + i * 16} y={14 + u * 30} r={5} color={P.water} alpha={1 - u} />;
      })}
    </g>
  );
};
const CycleArrowsArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly t: number; readonly step: number; readonly r?: number; readonly lake?: boolean }> = ({ x, y, s, t, step, r = 250, lake = true }) => {
  if (s <= 0.01) return null;
  const angs = [180, 270, 0, 90];
  const cols = ["#ffb81f", "#ff8fc7", "#38b6ff", "#2ed3c6"];
  const gap = 30;
  return (
    <g transform={tf(x, y, s)}>
      {lake && (
        <g>
          <ellipse cx={0} cy={20} rx={r * 0.42} ry={r * 0.17} fill={P.water} {...ol(P.water, 2.4)} />
          <ellipse cx={-r * 0.1} cy={14} rx={r * 0.18} ry={r * 0.04} fill="#ffffff" opacity={0.7} />
          <Ripple x={r * 0.12} y={24} t={t} r={r * 0.12} n={2} period={2} />
        </g>
      )}
      {angs.map((a0, i) => {
        const lit = clamp01(step - i);
        const a1 = a0 + 90;
        const p = (deg: number): Pt => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)];
        const A = p(a0 + gap);
        const B = p(a1 - gap - 6);
        const tipA = (a1 - gap + 4) * (Math.PI / 180);
        const tip: Pt = [r * Math.cos(tipA), r * Math.sin(tipA)];
        const tan: Pt = [-Math.sin(tipA), Math.cos(tipA)];
        const nrm: Pt = [Math.cos(tipA), Math.sin(tipA)];
        const base: Pt = [tip[0] - tan[0] * 34, tip[1] - tan[1] * 34];
        const c = cols[i];
        const arc = `M${f1(A[0])} ${f1(A[1])} A${r} ${r} 0 0 1 ${f1(B[0])} ${f1(B[1])}`;
        return (
          <g key={i} opacity={0.32 + 0.68 * lit}>
            <path d={arc} stroke={ink(c)} strokeWidth={30} fill="none" strokeLinecap="round" />
            <path d={arc} stroke={c} strokeWidth={24} fill="none" strokeLinecap="round" />
            <path d={arc} stroke="#ffffff" strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray="12 22" strokeDashoffset={f1(-t * 60 * lit)} opacity={0.8} />
            <path
              d={`M${f1(tip[0])} ${f1(tip[1])} L${f1(base[0] + nrm[0] * 30)} ${f1(base[1] + nrm[1] * 30)} L${f1(base[0] - nrm[0] * 30)} ${f1(base[1] - nrm[1] * 30)}Z`}
              fill={c}
              {...ol(c, 2.4)}
            />
          </g>
        );
      })}
      {angs.map((a0, i) => {
        const lit = clamp01(step - i);
        const fresh = lit > 0 ? pop(step, i, 0.35) : 0;
        const k = 0.82 + 0.18 * Math.min(1.15, fresh);
        const c = cols[i];
        const px = r * Math.cos((a0 * Math.PI) / 180);
        const py = r * Math.sin((a0 * Math.PI) / 180);
        return (
          <g key={`i${i}`} transform={tf(px, py, k)} opacity={0.45 + 0.55 * lit}>
            {lit > 0.5 && <circle r={84 + Math.sin(t * 4) * 4} fill={light(c, 0.6)} opacity={0.6} />}
            <circle r={70} fill="#ffffff" {...ol("#ffffff", 2)} />
            <circle r={70} fill="none" stroke={c} strokeWidth={8} />
            <CycleIcon kind={i} t={t} />
          </g>
        );
      })}
    </g>
  );
};

// ================================================================ TRACES + TOWN LIFE

// Round wet drop footprint (~50 long), origin at its centre, toes toward −y (rot turns it)
export const Footprint: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly on?: number; readonly color?: string }> = ({ x, y, s = 1, rot = 0, on = 1, color = "#5cc6ff" }) =>
  on <= 0.01 || s <= 0.01 ? null : (
    <g transform={`translate(${f1(x)} ${f1(y)}) scale(1 0.55) rotate(${f1(rot)}) scale(${s.toFixed(3)})`} opacity={on}>
      <ellipse cx={0} cy={6} rx={20} ry={23} fill={color} fillOpacity={0.8} {...ol(color, 1.8)} />
      {[-15, 0, 15].map((d) => (
        <circle key={d} cx={d} cy={-26 + Math.abs(d) * 0.3} r={7} fill={color} fillOpacity={0.8} {...ol(color, 1.4)} />
      ))}
      <ellipse cx={-7} cy={-2} rx={5} ry={8} fill="#ffffff" opacity={0.75} />
    </g>
  );

// Mud splat (~120 wide), origin at its centre; pops in at `at` if given
export const Mud: React.FC<{ readonly x: number; readonly y: number; readonly t?: number; readonly at?: number; readonly s?: number; readonly seed?: number; readonly color?: string; readonly flat?: number }> = ({
  x,
  y,
  t = 0,
  at,
  s = 1,
  seed = 1,
  color = "#b06a32",
  flat = 1,
}) => {
  const k = s * (at === undefined ? 1 : pop(t, at, 0.3));
  if (k <= 0.01) return null;
  const n = 10;
  const pts = range(n).map((i): Pt => {
    const a = (i / n) * Math.PI * 2;
    const rr = 40 * (0.75 + random(`md${seed}-${i}`) * 0.5);
    return [Math.cos(a) * rr, Math.sin(a) * rr];
  });
  const d = pts
    .map((p, i) => {
      const q = pts[(i + 1) % n];
      return `${i === 0 ? `M${f1((pts[n - 1][0] + p[0]) / 2)} ${f1((pts[n - 1][1] + p[1]) / 2)} ` : ""}Q${f1(p[0] * 1.15)} ${f1(p[1] * 1.15)} ${f1((p[0] + q[0]) / 2)} ${f1((p[1] + q[1]) / 2)}`;
    })
    .join(" ");
  return (
    <g transform={`${tf(x, y, k)} scale(1 ${flat})`}>
      <path d={`${d}Z`} fill={color} {...ol(color, 2)} />
      {range(5).map((i) => {
        const a = random(`mda${seed}-${i}`) * Math.PI * 2;
        const rr = 58 + random(`mdr${seed}-${i}`) * 18;
        const cr = 5 + random(`mds${seed}-${i}`) * 6;
        return <circle key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} r={cr} fill={color} {...ol(color, 1.4)} />;
      })}
      <ellipse cx={-12} cy={-12} rx={12} ry={6} transform="rotate(-25 -12 -12)" fill={light(color, 0.45)} opacity={0.9} />
      <circle cx={10} cy={-18} r={3} fill="#ffffff" opacity={0.7} />
    </g>
  );
};

// A small puppy, side-on facing +x (~115 tall, 190 long), origin between its feet. muddy 0..1, walk 0..1 (trot), wag 0..1
const PuppyArt: React.FC<{ readonly x?: number; readonly y?: number; readonly s?: number; readonly t: number; readonly muddy?: number; readonly walk?: number; readonly wag?: number; readonly happy?: boolean; readonly color?: string; readonly flip?: boolean }> = ({
  x = 0,
  y = 0,
  s = 1,
  t,
  muddy = 0,
  walk = 0,
  wag = 1,
  happy = true,
  color = "#ffc768",
  flip = false,
}) => {
  if (s <= 0.01) return null;
  const bob = -Math.abs(Math.sin(t * 12)) * 6 * walk + Math.sin(t * 2.4) * 1.2;
  const leg = (ph: number) => Math.sin(t * 12 + ph) * 22 * walk;
  const ear = "#c9733a";
  const mud = "#a8622f";
  const legEl = (lx: number, ph: number, back: boolean) => (
    <g transform={`rotate(${f1(leg(ph))} ${lx} -42)`}>
      <rect x={lx - 9} y={-46} width={18} height={46} rx={8} fill={back ? deep(color, 0.08) : color} {...ol(color, 1.8)} />
      <ellipse cx={lx + 3} cy={-3} rx={12} ry={6} fill={light(color, 0.45)} {...ol(light(color, 0.45), 1.4)} />
    </g>
  );
  const mo = clamp01(muddy);
  return (
    <g transform={`${tf(x, y, s)} scale(${flip ? -1 : 1} 1)`}>
      <ellipse cx={0} cy={0} rx={72} ry={8} fill="#000000" opacity={0.12} />
      {legEl(-36, Math.PI, true)}
      {legEl(34, 0, true)}
      <g transform={`translate(0 ${f1(bob)})`}>
        <g transform={`rotate(${f1(-30 + Math.sin(t * 18) * 26 * wag)} -60 -66)`}>
          <path d="M-60 -66 Q-86 -84 -84 -112" stroke={ink(color)} strokeWidth={14} fill="none" strokeLinecap="round" />
          <path d="M-60 -66 Q-86 -84 -84 -112" stroke={color} strokeWidth={9.5} fill="none" strokeLinecap="round" />
        </g>
        <ellipse cx={-4} cy={-62} rx={66} ry={32} fill={color} {...ol(color, 2.2)} />
        <ellipse cx={4} cy={-46} rx={44} ry={14} fill={light(color, 0.45)} />
        <circle cx={60} cy={-98} r={36} fill={color} {...ol(color, 2.2)} />
        <path d="M34 -84 Q66 -72 86 -86" stroke="#ff4f5e" strokeWidth={9} fill="none" strokeLinecap="round" />
        <WaterDrop x={58} y={-70} r={6} color="#38b6ff" />
        <ellipse cx={90} cy={-88} rx={22} ry={16} fill={light(color, 0.5)} {...ol(light(color, 0.5), 1.8)} />
        <ellipse cx={108} cy={-94} rx={8} ry={6.5} fill={FEAT} />
        <circle cx={105} cy={-96} r={2} fill="#ffffff" />
        {happy ? (
          <g>
            <path d="M88 -78 Q96 -70 106 -80" stroke={FEAT} strokeWidth={2.6} fill="none" strokeLinecap="round" />
            <path d="M94 -76 Q96 -62 102 -64 Q106 -66 102 -78Z" fill={P.tongue} {...ol(P.tongue, 1.4)} />
          </g>
        ) : (
          <path d="M90 -76 Q98 -80 106 -76" stroke={FEAT} strokeWidth={2.6} fill="none" strokeLinecap="round" />
        )}
        <ellipse cx={72} cy={-108} rx={7} ry={8 * Math.max(0.15, 1 - (((t + 1.3) % 3.4) < 0.14 ? 1 : 0))} fill={NAVY} />
        <circle cx={74} cy={-111} r={2.4} fill="#ffffff" />
        <path d="M62 -122 Q70 -127 78 -122" stroke={FEAT} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        <g transform={`rotate(${f1(Math.sin(t * 6) * 6 + walk * Math.sin(t * 12) * 8)} 44 -124)`}>
          <path d="M44 -126 Q24 -122 22 -94 Q22 -80 32 -82 Q44 -96 52 -122Z" fill={ear} {...ol(ear, 1.8)} />
        </g>
        <circle cx={-26} cy={-74} r={14} fill={ear} opacity={0.8} />
        {mo > 0.01 && (
          <g opacity={mo}>
            {[
              [-34, -54, 16],
              [8, -80, 12],
              [26, -48, 14],
              [-58, -62, 10],
              [86, -100, 7],
              [52, -112, 8],
            ].map(([mx, my, mr], i) => (
              <circle key={i} cx={mx} cy={my} r={mr} fill={mud} {...ol(mud, 1.4)} />
            ))}
            {range(2).map((i) => {
              const u = (t * 1.2 + i * 0.5) % 1;
              return <circle key={`d${i}`} cx={-30 + i * 50} cy={-36 + u * 36} r={4 * (1 - u * 0.5)} fill={mud} opacity={1 - u} />;
            })}
          </g>
        )}
      </g>
      {legEl(-24, 0, false)}
      {legEl(46, Math.PI, false)}
      {mo > 0.01 && (
        <g opacity={mo}>
          {[-24, 46].map((lx) => (
            <ellipse key={lx} cx={lx + 2} cy={-8} rx={13} ry={9} fill={mud} />
          ))}
        </g>
      )}
    </g>
  );
};

// A little flying bird, side-on facing +x (~70 wide), origin at its body centre
export const Bird: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number; readonly color?: string; readonly flap?: number; readonly flip?: boolean }> = ({ x, y, t, s = 1, color = "#4fb3ff", flap = 1, flip = false }) => {
  if (s <= 0.01) return null;
  const w = Math.sin(t * 16 * flap);
  return (
    <g transform={`${tf(x, y + Math.sin(t * 3) * 6, s)} scale(${flip ? -1 : 1} 1)`}>
      <path d={`M-4 -6 Q-14 ${f1(-6 - 36 * w)} -34 ${f1(-10 - 30 * w)} Q-16 4 -4 2Z`} fill={deep(color, 0.12)} {...ol(deep(color, 0.12), 1.6)} />
      <path d="M-24 -2 L-44 -10 L-40 6Z" fill={color} {...ol(color, 1.6)} />
      <ellipse rx={26} ry={17} fill={color} {...ol(color, 1.8)} />
      <ellipse cx={4} cy={6} rx={16} ry={9} fill={light(color, 0.55)} />
      <circle cx={20} cy={-10} r={13} fill={color} {...ol(color, 1.6)} />
      <path d="M31 -12 L44 -8 L31 -4Z" fill="#ffb020" {...ol("#ffb020", 1.4)} />
      <circle cx={24} cy={-13} r={3.4} fill={NAVY} />
      <circle cx={25} cy={-14} r={1.1} fill="#ffffff" />
      <path d={`M2 -4 Q6 ${f1(-4 - 32 * w)} 20 ${f1(-6 - 28 * w)} Q12 6 2 4Z`} fill={light(color, 0.2)} {...ol(light(color, 0.2), 1.6)} />
    </g>
  );
};

// Trash bag (~110 tall), origin at the bottom centre
export const TrashBag: React.FC<{ readonly x?: number; readonly y?: number; readonly s?: number; readonly rot?: number; readonly color?: string }> = ({ x = 0, y = 0, s = 1, rot = 0, color = "#3fbf74" }) =>
  s <= 0.01 ? null : (
    <g transform={tf(x, y, s, rot)}>
      <path d="M-14 -88 Q-60 -76 -58 -30 Q-56 2 0 2 Q56 2 58 -30 Q60 -76 14 -88Z" fill={color} {...ol(color, 2.2)} />
      <path d="M-14 -88 L-24 -112 L-4 -100 L0 -116 L6 -100 L24 -112 L14 -88Z" fill={color} {...ol(color, 1.8)} />
      <rect x={-16} y={-94} width={32} height={9} rx={4} fill="#ffd23f" {...ol("#ffd23f", 1.4)} />
      <path d="M-30 -60 Q-20 -44 -28 -22 M20 -66 Q30 -50 22 -30" stroke={deep(color, 0.2)} strokeWidth={3} fill="none" strokeLinecap="round" />
      <ellipse cx={-30} cy={-50} rx={8} ry={16} transform="rotate(15 -30 -50)" fill="#ffffff" opacity={0.4} />
    </g>
  );

// River litter: a plastic bottle, a soda can, a crumpled wrapper or a plastic bag (~60–80 px); bob = floating on water
export const Litter: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t?: number; readonly kind?: "bottle" | "can" | "wrapper" | "bag"; readonly rot?: number; readonly bob?: boolean; readonly seed?: number }> = ({
  x,
  y,
  s = 1,
  t = 0,
  kind = "bottle",
  rot = 0,
  bob = false,
  seed = 0,
}) => {
  if (s <= 0.01) return null;
  const by = bob ? Math.sin(t * 2 + seed) * 4 : 0;
  const br = bob ? Math.sin(t * 1.6 + seed) * 6 : 0;
  return (
    <g transform={tf(x, y + by, s, rot + br)}>
      {kind === "bottle" && (
        <g>
          <path d="M-12 -70 L12 -70 L12 -60 Q22 -52 22 -38 L22 -6 Q22 2 14 2 L-14 2 Q-22 2 -22 -6 L-22 -38 Q-22 -52 -12 -60Z" fill="#c4ecff" fillOpacity={0.85} {...ol("#9fdcff", 1.8)} />
          <rect x={-14} y={-82} width={28} height={13} rx={4} fill="#ff4f5e" {...ol("#ff4f5e", 1.4)} />
          <rect x={-22} y={-38} width={44} height={20} fill="#2ed3c6" {...ol("#2ed3c6", 1.4)} />
          <path d="M-14 -50 L-14 -8" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
        </g>
      )}
      {kind === "can" && (
        <g>
          <rect x={-18} y={-58} width={36} height={58} rx={6} fill="#ff4f5e" {...ol("#ff4f5e", 1.8)} />
          <ellipse cx={0} cy={-58} rx={18} ry={5} fill={P.metal} {...ol(P.metal, 1.4)} />
          <path d="M-18 -34 Q0 -24 18 -34" stroke="#ffffff" strokeWidth={6} fill="none" />
          <path d="M-10 -50 L-10 -8" stroke="#ffffff" strokeWidth={3.5} strokeLinecap="round" opacity={0.6} />
        </g>
      )}
      {kind === "wrapper" && (
        <g>
          <path d="M-34 -20 L-20 -34 L-4 -26 L12 -38 L32 -24 L26 -6 L34 10 L14 16 L-6 10 L-24 18 L-36 4Z" fill="#ffd23f" {...ol("#ffd23f", 1.8)} />
          <path d="M-26 -6 L26 -14" stroke="#ff4f5e" strokeWidth={7} strokeLinecap="round" />
          <path d="M-14 -24 L-8 2 M10 -28 L14 6" stroke={deep("#ffd23f", 0.2)} strokeWidth={2} />
        </g>
      )}
      {kind === "bag" && (
        <g>
          <path d="M-20 -58 Q-26 -40 -14 -40 L-34 -36 Q-44 -10 -30 2 Q0 12 30 2 Q44 -10 34 -36 L14 -40 Q26 -40 20 -58 Q10 -50 8 -40 L-8 -40 Q-10 -50 -20 -58Z" fill="#f4f8ff" {...ol("#f4f8ff", 1.8)} />
          <path d="M-20 -24 Q-10 -12 -18 -2 M14 -26 Q22 -14 12 -4" stroke="#c9d6ea" strokeWidth={2.4} fill="none" />
        </g>
      )}
    </g>
  );
};

// ---------------------------------------------------------------- hidden in mask mode (caption placement for the Shorts, see GoldenGoose/hide.tsx)
export const Key = important(KeyArt);
export const Sign = important(SignArt);
export const BigSign = important(BigSignArt);
export const Timer = important(TimerArt);
export const Badge = important(BadgeArt);
export const WashingMachine = important(WashingMachineArt);
export const Puppy = important(PuppyArt);
export const Word = important(WordArt);
export const Thought = important(ThoughtArt);
export const SpeechBurst = important(SpeechBurstArt);
export const NameTag = important(NameTagArt);
export const Pointer = important(PointerArt);
export const CountNumber = important(CountNumberArt);
export const CycleArrows = important(CycleArrowsArt);
