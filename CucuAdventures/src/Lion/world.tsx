// Story 10 jungle kit: reusable flat 2D vector scenery for "The Tiny Mouse Who Saved the King of the Jungle".
// Palette from the user's brief: jungle green #57B947, leaf green #83CE55, golden #FFC83D, lion orange #F59B32,
// warm brown #854B2B, sky blue #68C9F0, cream #FFF0CE, soft coral #FF8B79. Thin self-coloured outlines (ln()).
// Every piece is positioned by its base point (x = centre, y = ground) unless noted; t = seconds (for motion).
import React from "react";
import { blend, ink, ln } from "../characters/theme";

export const J = {
  jungle: "#57b947",
  leaf: "#83ce55",
  leafLight: "#a8e06a",
  deep: "#2f8f3e",
  deeper: "#22733a",
  golden: "#ffc83d",
  orange: "#f59b32",
  brown: "#854b2b",
  trunk: "#a8643a",
  trunkDark: "#7d4526",
  sky: "#68c9f0",
  skyTop: "#3fb3ea",
  cream: "#fff0ce",
  coral: "#ff8b79",
  rock: "#a9a3b8",
  rockDark: "#8a8399",
  path: "#f2c46b",
  pathDark: "#d9a24a",
  grass: "#6fcf4c",
  grassDark: "#4fae3c",
};

// deterministic pseudo-random
export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const olBg = (fill: string, w = 3) => ln(fill, w);

// ------------------------------------------------------------------ sky
export const Sky: React.FC<{ w: number; h: number; top?: string; bottom?: string; id?: string }> = ({ w, h, top = J.skyTop, bottom = "#c9f1ff", id = "sky" }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={top} />
        <stop offset="100%" stopColor={bottom} />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={w} height={h} fill={`url(#${id})`} />
  </>
);

export const Sun: React.FC<{ x: number; y: number; r?: number; color?: string; t?: number; glow?: string }> = ({ x, y, r = 70, color = "#fff3a0", t = 0, glow = "#fff8c8" }) => (
  <g>
    <circle cx={x} cy={y} r={r * 2.4} fill={glow} opacity={0.35} />
    <circle cx={x} cy={y} r={r * 1.6} fill={glow} opacity={0.45} />
    <g transform={`rotate(${t * 6} ${x} ${y})`}>
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 30} ${x} ${y})`} d={`M ${x - 9} ${y - r * 1.2} L ${x} ${y - r * 1.62} L ${x + 9} ${y - r * 1.2} Z`} fill={color} opacity={0.85} />
      ))}
    </g>
    <circle cx={x} cy={y} r={r} fill={color} {...olBg(color, 3)} />
  </g>
);

export const Cloud: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = "#ffffff" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 20 C -130 20 -140 -6 -118 -18 C -120 -48 -84 -60 -62 -44 C -50 -80 4 -86 20 -54 C 40 -74 80 -64 82 -34 C 112 -36 126 -4 108 14 C 104 22 96 24 88 24 L -104 24 Z" fill={color} {...olBg("#dfeefa", 3)} />
  </g>
);

/** Rolling hills as one band: base y, amplitude, a seed for the wave. */
export const Hills: React.FC<{ w: number; y: number; amp?: number; color: string; seed?: number; h?: number; x0?: number }> = ({ w, y, amp = 50, color, seed = 1, h = 1200, x0 = 0 }) => {
  const n = Math.ceil(w / 260) + 2;
  let d = `M ${x0 - 200} ${y + h} L ${x0 - 200} ${y}`;
  for (let i = 0; i <= n; i++) {
    const x = x0 - 200 + i * 260;
    const yy = y - amp * (0.4 + 0.6 * rnd(seed * 31 + i));
    d += ` Q ${x + 130} ${yy - amp * 0.6} ${x + 260} ${y - amp * 0.4 * rnd(seed * 17 + i)}`;
  }
  d += ` L ${x0 + w + 400} ${y + h} Z`;
  return <path d={d} fill={color} {...olBg(color, 3)} />;
};

/** Diagonal sunbeams through the canopy (soft, bright, never dull). */
export const Sunbeams: React.FC<{ x: number; y: number; n?: number; len?: number; spread?: number; t?: number; color?: string }> = ({ x, y, n = 5, len = 1100, spread = 120, t = 0, color = "#fff8c0" }) => (
  <g style={{ mixBlendMode: "screen" }}>
    {Array.from({ length: n }, (_, i) => {
      const bx = x + i * spread;
      const wob = 0.18 + 0.1 * Math.sin(t * 0.8 + i * 1.7);
      return <path key={i} d={`M ${bx} ${y} L ${bx + 40 + i * 6} ${y} L ${bx + len * 0.42 + 140} ${y + len} L ${bx + len * 0.42 - 30} ${y + len} Z`} fill={color} opacity={wob} />;
    })}
  </g>
);

// ------------------------------------------------------------------ plants
/** A leafy clump of circles (canopy / bush). */
const Clump: React.FC<{ x: number; y: number; r: number; n: number; seed: number; color: string; light: string; spread?: number; flat?: number }> = ({ x, y, r, n, seed, color, light, spread = 1, flat = 0.75 }) => {
  const balls = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + rnd(seed + i) * 0.6;
    const d = r * (0.45 + 0.35 * rnd(seed * 3 + i)) * spread;
    return { cx: x + Math.cos(a) * d, cy: y + Math.sin(a) * d * flat, rr: r * (0.42 + 0.22 * rnd(seed * 7 + i)) };
  });
  return (
    <g>
      <g fill="none" stroke={ink(color, 0.45)} strokeWidth={6}>
        {balls.map((b, i) => <circle key={i} cx={b.cx} cy={b.cy} r={b.rr} />)}
        <circle cx={x} cy={y} r={r * 0.6} />
      </g>
      <g fill={color}>
        {balls.map((b, i) => <circle key={i} cx={b.cx} cy={b.cy} r={b.rr} />)}
        <circle cx={x} cy={y} r={r * 0.6} />
      </g>
      {balls.slice(0, Math.ceil(n / 2)).map((b, i) => (
        <circle key={i} cx={b.cx - b.rr * 0.25} cy={b.cy - b.rr * 0.3} r={b.rr * 0.55} fill={light} opacity={0.9} />
      ))}
    </g>
  );
};

export const Bush: React.FC<{ x: number; y: number; s?: number; seed?: number; color?: string }> = ({ x, y, s = 1, seed = 3, color = J.jungle }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Clump x={0} y={-62} r={95} n={7} seed={seed} color={color} light={blend(color, "#ffffff", 0.25)} flat={0.55} />
  </g>
);

export const BerryBush: React.FC<{ x: number; y: number; s?: number; seed?: number; picked?: number }> = ({ x, y, s = 1, seed = 5, picked = 0 }) => {
  const cols = ["#e8344a", "#3e6ee8", "#e8344a", "#7a4ae8", "#e8344a", "#3e6ee8"];
  const n = 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Clump x={0} y={-70} r={110} n={8} seed={seed} color={J.deep} light={J.jungle} flat={0.55} />
      {Array.from({ length: n }, (_, i) => {
        if (i < picked) return null;
        const bx = (rnd(seed * 11 + i) - 0.5) * 190;
        const by = -70 + (rnd(seed * 13 + i) - 0.5) * 100;
        const c = cols[i % cols.length];
        return (
          <g key={i}>
            <circle cx={bx} cy={by} r={13} fill={c} {...ln(c, 3)} />
            <circle cx={bx - 4} cy={by - 4} r={4} fill="#ffffff" opacity={0.8} />
          </g>
        );
      })}
    </g>
  );
};

export const Flower: React.FC<{ x: number; y: number; s?: number; color?: string; t?: number; seed?: number }> = ({ x, y, s = 1, color = J.coral, t = 0, seed = 0 }) => {
  const sway = Math.sin(t * 1.4 + seed) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M 0 0 Q ${sway * 0.5} -22 ${sway} -44`} stroke={J.deep} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M 0 -14 C 10 -26 26 -24 30 -18 C 20 -12 10 -10 0 -14 Z" fill={J.leaf} {...ln(J.leaf, 2)} />
      <g transform={`translate(${sway} -48)`}>
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} transform={`rotate(${a})`} cx={0} cy={-12} rx={8} ry={12} fill={color} {...ln(color, 2.5)} />
        ))}
        <circle r={7} fill={J.golden} {...ln(J.golden, 2)} />
      </g>
    </g>
  );
};

export const Flowers: React.FC<{ x: number; y: number; w: number; n?: number; s?: number; seed?: number; t?: number }> = ({ x, y, w, n = 6, s = 1, seed = 1, t = 0 }) => {
  const cols = [J.coral, "#ff5fa2", "#ffffff", J.golden, "#b77cff", "#ff7a3d"];
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <Flower key={i} x={x + (i / Math.max(1, n - 1) - 0.5) * w + (rnd(seed + i) - 0.5) * 30} y={y + rnd(seed * 5 + i) * 14} s={s * (0.8 + 0.4 * rnd(seed * 2 + i))} color={cols[(i + seed) % cols.length]} t={t} seed={i} />
      ))}
    </g>
  );
};

export const GrassTuft: React.FC<{ x: number; y: number; s?: number; color?: string; t?: number; seed?: number }> = ({ x, y, s = 1, color = J.grassDark, t = 0, seed = 0 }) => {
  const sw = Math.sin(t * 1.8 + seed) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M -22 0 Q -20 -30 ${-30 + sw} -54 Q -10 -30 -6 0 Z M -8 0 Q -2 -44 ${4 + sw} -72 Q 12 -40 8 0 Z M 6 0 Q 16 -28 ${30 + sw} -50 Q 22 -24 22 0 Z`} fill={color} {...ln(color, 2.5)} />
    </g>
  );
};

export const Fern: React.FC<{ x: number; y: number; s?: number; rot?: number; color?: string; t?: number }> = ({ x, y, s = 1, rot = 0, color = J.deep, t = 0 }) => {
  const sw = Math.sin(t * 1.2 + x) * 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot + sw}) scale(${s})`}>
      <path d="M 0 0 Q 20 -120 90 -230" stroke={ink(color, 0.5)} strokeWidth={6} fill="none" />
      {Array.from({ length: 9 }, (_, i) => {
        const u = (i + 1) / 10;
        const px = 90 * u * u + 20 * u;
        const py = -230 * u;
        const L = 70 * (1 - u * 0.6);
        return (
          <g key={i}>
            <path d={`M ${px} ${py} q ${-L * 0.7} ${-L * 0.1} ${-L} ${L * 0.35} q ${L * 0.5} ${-L * 0.05} ${L} ${-L * 0.35} Z`} fill={color} {...ln(color, 2.5)} />
            <path d={`M ${px} ${py} q ${L * 0.7} ${-L * 0.3} ${L} ${-L * 0.05} q ${-L * 0.5} ${L * 0.15} ${-L} ${L * 0.05} Z`} fill={blend(color, "#ffffff", 0.15)} {...ln(color, 2.5)} />
          </g>
        );
      })}
    </g>
  );
};

/** Big broad jungle leaf (foreground framing). Base at x,y; points up-right by rot. */
export const BigLeaf: React.FC<{ x: number; y: number; s?: number; rot?: number; color?: string; t?: number }> = ({ x, y, s = 1, rot = 0, color = J.jungle, t = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot + Math.sin(t * 1.1 + y) * 2}) scale(${s})`}>
    <path d="M 0 0 C 40 -60 140 -150 260 -170 C 230 -60 140 10 0 0 Z" fill={color} {...ln(color, 3)} />
    <path d="M 0 0 C 80 -60 170 -120 250 -164" stroke={ink(color, 0.55)} strokeWidth={4} fill="none" />
    {[0.3, 0.5, 0.7].map((u) => (
      <path key={u} d={`M ${250 * u} ${-164 * u + 6} l ${30} ${-50 + u * 20} M ${250 * u} ${-164 * u + 6} l ${10} ${40 - u * 10}`} stroke={ink(color, 0.6)} strokeWidth={2.5} fill="none" />
    ))}
  </g>
);

/** A jungle tree: trunk + layered canopy. */
export const Tree: React.FC<{ x: number; y: number; s?: number; seed?: number; h?: number; color?: string; trunk?: string }> = ({ x, y, s = 1, seed = 2, h = 520, color = J.jungle, trunk = J.trunk }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -34 0 C -26 ${-h * 0.4} -22 ${-h * 0.7} -16 ${-h} L 16 ${-h} C 22 ${-h * 0.7} 28 ${-h * 0.4} 38 0 Z`} fill={trunk} {...olBg(trunk, 3)} />
    <path d={`M -8 ${-h * 0.62} C -50 ${-h * 0.72} -80 ${-h * 0.78} -100 ${-h * 0.86}`} stroke={trunk} strokeWidth={14} fill="none" strokeLinecap="round" />
    <Clump x={0} y={-h - 40} r={180} n={9} seed={seed} color={blend(color, "#000000", 0.12)} light={color} />
    <Clump x={-40} y={-h - 70} r={120} n={7} seed={seed + 4} color={color} light={blend(color, "#ffffff", 0.3)} />
  </g>
);

/** Leo's favourite tree: a huge trunk with roots, a wide canopy and hanging vines. Base centre at x,y. */
export const GiantTree: React.FC<{ x: number; y: number; s?: number; t?: number; dusk?: number }> = ({ x, y, s = 1, t = 0, dusk = 0 }) => {
  const trunk = blend(J.trunk, "#5a2a3a", dusk * 0.5);
  const dark = blend(J.trunkDark, "#3a1a2a", dusk * 0.5);
  const leaf = blend(J.jungle, "#2a4a3a", dusk * 0.45);
  const leafD = blend(J.deep, "#1a3a2a", dusk * 0.45);
  const leafL = blend(J.leaf, "#ffb070", dusk * 0.4);
  const sw = Math.sin(t * 0.9) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* trunk with flared roots */}
      <path d="M -150 0 C -110 -20 -95 -60 -90 -160 C -86 -320 -100 -460 -70 -600 L 70 -600 C 96 -460 84 -320 92 -160 C 98 -60 116 -20 160 0 C 120 4 90 -6 60 -20 C 40 -4 10 6 -20 -10 C -50 4 -90 6 -150 0 Z" fill={trunk} {...olBg(trunk, 4)} />
      <path d="M -40 -40 C -46 -200 -30 -360 -44 -560 M 30 -80 C 40 -240 24 -400 36 -560 M -70 -300 C -60 -340 -40 -360 -20 -370" stroke={dark} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
      <ellipse cx={18} cy={-300} rx={18} ry={26} fill={dark} />
      {/* branches */}
      <path d="M -60 -520 C -160 -560 -260 -600 -380 -620 M 60 -520 C 170 -560 280 -600 420 -630 M 0 -580 C -20 -660 -10 -720 10 -780" stroke={trunk} strokeWidth={42} fill="none" strokeLinecap="round" />
      {/* canopy */}
      <g transform={`rotate(${sw * 0.3} 0 -700)`}>
        <Clump x={-300} y={-700} r={220} n={9} seed={11} color={leafD} light={leaf} />
        <Clump x={300} y={-720} r={230} n={9} seed={17} color={leafD} light={leaf} />
        <Clump x={0} y={-820} r={260} n={10} seed={23} color={leaf} light={leafL} />
        <Clump x={-120} y={-640} r={160} n={7} seed={29} color={leaf} light={leafL} />
        <Clump x={160} y={-650} r={160} n={7} seed={31} color={leaf} light={leafL} />
      </g>
      {/* vines */}
      {[-330, -200, 220, 360].map((vx, i) => (
        <g key={vx}>
          <path d={`M ${vx} -600 C ${vx + 10 + sw * 2} -480 ${vx - 14 + sw} -380 ${vx + 4 + sw * 3} ${-300 + i * 30}`} stroke={leafD} strokeWidth={6} fill="none" />
          {[0.3, 0.55, 0.8].map((u) => (
            <ellipse key={u} cx={vx + sw * 2 * u} cy={-600 + u * (300 - i * 30)} rx={12} ry={7} fill={leafL} transform={`rotate(${30 + u * 60} ${vx + sw * 2 * u} ${-600 + u * (300 - i * 30)})`} />
          ))}
        </g>
      ))}
    </g>
  );
};

// ------------------------------------------------------------------ ground props
export const Rock: React.FC<{ x: number; y: number; s?: number; color?: string; seed?: number }> = ({ x, y, s = 1, color = J.rock, seed = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -90 0 C -96 -40 -70 ${-80 - seed * 4} -20 -86 C 30 -92 80 -70 92 -30 C 98 -10 94 0 90 0 Z`} fill={color} {...olBg(color, 3)} />
    <path d="M -50 -60 C -30 -74 0 -76 20 -70" stroke="#ffffff" strokeWidth={6} opacity={0.45} fill="none" strokeLinecap="round" />
    <path d="M -20 -20 C 0 -30 30 -30 50 -16" stroke={ink(color, 0.6)} strokeWidth={3} opacity={0.6} fill="none" strokeLinecap="round" />
  </g>
);

export const Log: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -150 -60 L 130 -66 C 160 -66 170 0 130 0 L -150 0 Z" fill={J.trunk} {...olBg(J.trunk, 3)} />
    <ellipse cx={-150} cy={-30} rx={26} ry={30} fill="#e8b27a" {...olBg("#e8b27a", 3)} />
    <ellipse cx={-150} cy={-30} rx={14} ry={16} fill="none" stroke={J.trunkDark} strokeWidth={3} />
    <path d="M -100 -40 L 60 -44 M -80 -20 L 90 -22" stroke={J.trunkDark} strokeWidth={4} opacity={0.6} strokeLinecap="round" />
    <ellipse cx={40} cy={-66} rx={30} ry={10} fill={J.leaf} />
  </g>
);

export const Mushroom: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = "#ff5a4e" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -12 0 C -14 -20 -10 -34 -10 -40 L 10 -40 C 10 -34 14 -20 12 0 Z" fill={J.cream} {...ln(J.cream, 2.5)} />
    <path d="M -36 -36 C -36 -66 36 -66 36 -36 C 20 -32 -20 -32 -36 -36 Z" fill={color} {...ln(color, 2.5)} />
    <circle cx={-14} cy={-48} r={5} fill="#ffffff" />
    <circle cx={10} cy={-52} r={6} fill="#ffffff" />
  </g>
);

/** Stone-slab path (ref-2), drawn in perspective from a near point to a far point. */
export const StonePath: React.FC<{ x0: number; y0: number; x1: number; y1: number; w0?: number; w1?: number; n?: number }> = ({ x0, y0, x1, y1, w0 = 300, w1 = 90, n = 8 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const u = i / n;
      const u2 = (i + 0.82) / n;
      const curve = (v: number) => Math.sin(v * Math.PI) * 120;
      const xa = x0 + (x1 - x0) * u + curve(u);
      const xb = x0 + (x1 - x0) * u2 + curve(u2);
      const ya = y0 + (y1 - y0) * u;
      const yb = y0 + (y1 - y0) * u2;
      const wa = w0 + (w1 - w0) * u;
      const wb = w0 + (w1 - w0) * u2;
      const c = i % 2 ? J.path : blend(J.path, "#ffffff", 0.12);
      return <path key={i} d={`M ${xa - wa / 2} ${ya} L ${xa + wa / 2} ${ya + 4} L ${xb + wb / 2} ${yb} L ${xb - wb / 2} ${yb - 3} Z`} fill={c} {...ln(J.path, 3)} strokeLinejoin="round" />;
    }).reverse()}
  </g>
);

// ------------------------------------------------------------------ critters
export const Butterfly: React.FC<{ x: number; y: number; s?: number; t?: number; color?: string; rot?: number }> = ({ x, y, s = 1, t = 0, color = "#3e9bff", rot = 0 }) => {
  const flap = 0.35 + 0.65 * Math.abs(Math.sin(t * 14));
  const light = blend(color, "#ffffff", 0.45);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <g transform={`scale(${flap} 1)`}>
        <path d="M 0 0 C -30 -40 -60 -30 -50 -6 C -60 10 -30 24 0 4 Z" fill={color} {...ln(color, 2.5)} />
        <path d="M 0 0 C 30 -40 60 -30 50 -6 C 60 10 30 24 0 4 Z" fill={color} {...ln(color, 2.5)} />
        <circle cx={-30} cy={-14} r={7} fill={light} />
        <circle cx={30} cy={-14} r={7} fill={light} />
      </g>
      <ellipse cx={0} cy={2} rx={4} ry={14} fill="#3a2a4a" />
      <path d="M 0 -10 Q -6 -22 -12 -26 M 0 -10 Q 6 -22 12 -26" stroke="#3a2a4a" strokeWidth={2} fill="none" />
    </g>
  );
};

export const Bird: React.FC<{ x: number; y: number; s?: number; t?: number; color?: string; flip?: boolean }> = ({ x, y, s = 1, t = 0, color = "#ff6f4e", flip = false }) => {
  const f = Math.sin(t * 10) * 26;
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <path d={`M -4 0 C -20 ${-10 - f} -40 ${-14 - f} -58 ${-6 - f}`} stroke={blend(color, "#000000", 0.2)} strokeWidth={8} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={0} rx={22} ry={13} fill={color} {...ln(color, 2.5)} />
      <circle cx={18} cy={-8} r={10} fill={color} {...ln(color, 2.5)} />
      <path d="M 26 -9 L 38 -6 L 26 -2 Z" fill={J.golden} />
      <circle cx={21} cy={-10} r={2.6} fill="#2a1a10" />
      <path d={`M 4 0 C 20 ${-10 - f} 36 ${-14 - f} 50 ${-4 - f}`} stroke={color} strokeWidth={9} fill="none" strokeLinecap="round" />
    </g>
  );
};

export const FallingLeaves: React.FC<{ x: number; y: number; w: number; h: number; t: number; n?: number; color?: string }> = ({ x, y, w, h, t, n = 6, color = J.leaf }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const sp = 40 + rnd(i) * 30;
      const yy = y + ((t * sp + rnd(i + 9) * h) % h);
      const xx = x + rnd(i + 3) * w + Math.sin(t * 1.5 + i) * 30;
      return <ellipse key={i} cx={xx} cy={yy} rx={12} ry={6} fill={color} transform={`rotate(${t * 60 + i * 50} ${xx} ${yy})`} {...ln(color, 2)} />;
    })}
  </g>
);

// ------------------------------------------------------------------ rope + net
export const ROPE = { fill: "#d9b072", dark: "#a07a42" };
/** One rope between two points; `fray` 0..1 shows fibres splitting at `at` (0..1 along it); `cut` true = snapped there. */
export const Rope: React.FC<{ x1: number; y1: number; x2: number; y2: number; w?: number; sag?: number; fray?: number; at?: number; cut?: boolean }> = ({ x1, y1, x2, y2, w = 14, sag = 0, fray = 0, at = 0.5, cut = false }) => {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + sag;
  const d = `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;
  const len = Math.hypot(x2 - x1, y2 - y1);
  const twists = Math.floor(len / 18);
  const px = (u: number) => (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * mx + u * u * x2;
  const py = (u: number) => (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * my + u * u * y2;
  if (cut) return null;
  return (
    <g>
      <path d={d} stroke={ROPE.dark} strokeWidth={w + 6} fill="none" strokeLinecap="round" />
      <path d={d} stroke={ROPE.fill} strokeWidth={w} fill="none" strokeLinecap="round" />
      {Array.from({ length: twists }, (_, i) => {
        const u = (i + 0.5) / twists;
        return <path key={i} d={`M ${px(u) - w * 0.35} ${py(u) - w * 0.35} l ${w * 0.7} ${w * 0.7}`} stroke={ROPE.dark} strokeWidth={2.5} strokeLinecap="round" />;
      })}
      {fray > 0 && (
        <g>
          <circle cx={px(at)} cy={py(at)} r={w * 0.9 * (1 - fray * 0.5)} fill={ROPE.fill} stroke={ROPE.dark} strokeWidth={2} />
          {Array.from({ length: 6 }, (_, i) => (
            <path key={i} d={`M ${px(at)} ${py(at)} l ${Math.cos(i) * w * 1.6 * fray} ${Math.sin(i * 1.3) * w * 1.6 * fray}`} stroke={ROPE.dark} strokeWidth={2} strokeLinecap="round" />
          ))}
        </g>
      )}
    </g>
  );
};

/**
 * A hanging rope net (a round bag) under a branch point (hx, hy). `ropes` (0..4) = how many of the 4 hanging ropes
 * are still holding; `layer` = "back" (behind whoever is inside) or "front". The bag centre is (cx, cy), radius r.
 */
export const HangingNet: React.FC<{ hx: number; hy: number; cx: number; cy: number; r: number; layer: "back" | "front"; ropes?: number; t?: number }> = ({ hx, hy, cx, cy, r, layer, ropes = 4, t = 0 }) => {
  const id = `net-${layer}-${Math.round(cx)}-${Math.round(cy)}`;
  const top = cy - r * 0.92;
  const anchors = [-0.62, -0.22, 0.22, 0.62].map((k) => [cx + k * r, top + Math.abs(k) * r * 0.32] as const);
  const step = r / 3.1;
  const lines: React.ReactNode[] = [];
  for (let k = -12; k <= 12; k++) {
    const o = k * step;
    lines.push(<line key={`a${k}`} x1={cx + o - r * 1.4} y1={cy - r * 1.4} x2={cx + o + r * 1.4} y2={cy + r * 1.4} />);
    lines.push(<line key={`b${k}`} x1={cx + o + r * 1.4} y1={cy - r * 1.4} x2={cx + o - r * 1.4} y2={cy + r * 1.4} />);
  }
  const knots: React.ReactNode[] = [];
  for (let i = -8; i <= 8; i++)
    for (let j = -8; j <= 8; j++) {
      const kx = cx + (i + j) * step * 0.5 * 2 / 2;
      const ky = cy + (j - i) * step * 0.5 * 2 / 2;
      if ((kx - cx) ** 2 / (r * r) + (ky - cy) ** 2 / (r * r * 0.98) < 0.92) knots.push(<circle key={`${i}_${j}`} cx={kx} cy={ky} r={6.5} />);
    }
  const sway = Math.sin(t * 1.1) * 0.6;
  return (
    <g transform={`rotate(${sway} ${hx} ${hy})`}>
      <clipPath id={id}>
        <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.98} />
      </clipPath>
      {layer === "back" && (
        <g>
          {anchors.slice(0, ropes).map(([ax, ay], i) => <Rope key={i} x1={hx + (i - 1.5) * 10} y1={hy} x2={ax} y2={ay} w={12} />)}
          <g clipPath={`url(#${id})`} stroke={blend(ROPE.dark, "#000000", 0.15)} strokeWidth={7} opacity={0.7}>{lines}</g>
        </g>
      )}
      {layer === "front" && (
        <g>
          <g clipPath={`url(#${id})`}>
            <g stroke={ROPE.dark} strokeWidth={9}>{lines}</g>
            <g stroke={ROPE.fill} strokeWidth={5}>{lines}</g>
            <g fill={ROPE.dark}>{knots}</g>
          </g>
          <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.98} fill="none" stroke={ROPE.dark} strokeWidth={14} />
          <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.98} fill="none" stroke={ROPE.fill} strokeWidth={8} />
          {/* the knot on the branch */}
          <ellipse cx={hx} cy={hy} rx={26} ry={18} fill={ROPE.fill} stroke={ROPE.dark} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

/** The grass floor of a set: a fresh green band with a darker lip and grass blades. */
export const Ground: React.FC<{ w: number; y: number; h?: number; color?: string; t?: number; x0?: number; seed?: number }> = ({ w, y, h = 400, color = J.grass, t = 0, x0 = 0, seed = 1 }) => (
  <g>
    <path d={`M ${x0 - 50} ${y + 10} Q ${x0 + w * 0.25} ${y - 18} ${x0 + w * 0.5} ${y + 4} T ${x0 + w + 50} ${y} L ${x0 + w + 50} ${y + h} L ${x0 - 50} ${y + h} Z`} fill={color} {...olBg(color, 3)} />
    <path d={`M ${x0 - 50} ${y + 70} Q ${x0 + w * 0.3} ${y + 50} ${x0 + w * 0.6} ${y + 76} T ${x0 + w + 50} ${y + 66} L ${x0 + w + 50} ${y + h} L ${x0 - 50} ${y + h} Z`} fill={blend(color, "#ffffff", 0.08)} />
    {Array.from({ length: Math.ceil(w / 120) }, (_, i) => (
      <GrassTuft key={i} x={x0 + i * 120 + rnd(seed + i) * 80} y={y + 30 + rnd(seed * 3 + i) * 120} s={0.6 + rnd(seed * 7 + i) * 0.4} t={t} seed={i} color={blend(color, "#000000", 0.18)} />
    ))}
  </g>
);
