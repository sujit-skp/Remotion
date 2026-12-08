// Bacteria & immune cast for Story 15 (Teeth). Cute-but-gross, big eyes, thin outlines, NO talking mouths.
// Every exported component is wrapped with `layered("cast", …)`.
import React from "react";
import { INK, O, PAL } from "./cast";
import { layered } from "./qa";

export type MicrobeProps = {
  readonly x: number;
  readonly y: number;
  readonly s?: number;
  readonly now?: number;
  readonly facing?: 1 | -1;
  readonly opacity?: number;
};

/** Shared cartoon eyes (no talking mouth). */
const Eyes: React.FC<{ readonly cx?: number; readonly cy?: number; readonly gap?: number; readonly r?: number; readonly angry?: boolean; readonly sw?: number }> = ({
  cx = 0,
  cy = 0,
  gap = 12,
  r = 9,
  angry = false,
  sw = 2,
}) => (
  <g>
    {[-1, 1].map((side) => {
      const ex = cx + side * gap;
      return (
        <g key={side}>
          <circle cx={ex} cy={cy} r={r} fill="#ffffff" stroke={INK} strokeWidth={sw} />
          <circle cx={ex + 1.5} cy={cy + 0.5} r={r * 0.48} fill={INK} stroke="none" />
          <circle cx={ex + 3} cy={cy - 2} r={r * 0.18} fill="#ffffff" stroke="none" />
          {angry && (
            <path
              d={`M ${ex - side * r} ${cy - r - 2} L ${ex + side * r * 0.6} ${cy - r * 0.45}`}
              stroke={INK}
              strokeWidth={sw * 1.4}
              strokeLinecap="round"
            />
          )}
        </g>
      );
    })}
  </g>
);

// ------------------------------------------------------------------ 1. Pioneer cocci (round blue blob)
const Cocci0: React.FC<MicrobeProps> = ({ x, y, s = 1, now = 0, facing = 1, opacity = 1 }) => {
  if (opacity <= 0.01 || s < 0.01) return null;
  const sw = 2.2 / s;
  const bob = Math.sin(now * 4 + x * 0.05) * 3;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s * facing} ${s})`} opacity={opacity} {...O} strokeWidth={sw}>
      {/* sticky pili hairs */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
        const rad = (a * Math.PI) / 180;
        return <path key={a} d={`M ${Math.cos(rad) * 34} ${Math.sin(rad) * 34} L ${Math.cos(rad) * 44} ${Math.sin(rad) * 44}`} fill="none" strokeWidth={sw * 1.2} />;
      })}
      <circle cx={0} cy={0} r={35} fill="#5aa5d6" />
      <ellipse cx={-12} cy={-16} rx={10} ry={6} fill="#96cbed" stroke="none" opacity={0.7} />
      <Eyes cx={0} cy={-2} gap={11} r={8.5} sw={sw} />
      <path d="M -5 14 Q 0 17 5 14" fill="none" strokeWidth={sw} />
    </g>
  );
};
export const Cocci = layered("cast", Cocci0);

// ------------------------------------------------------------------ 2. Streptococcus mutans (orange bead chain + acid droplet)
const Mutans0: React.FC<MicrobeProps & { readonly acid?: number }> = ({ x, y, s = 1, now = 0, facing = 1, opacity = 1, acid = 1 }) => {
  if (opacity <= 0.01 || s < 0.01) return null;
  const sw = 2.2 / s;
  const w = (i: number) => Math.sin(now * 4.5 + i * 1.1) * 4;
  const beads: readonly [number, number, number][] = [
    [-44, 10 + w(0), 18],
    [-22, 2 + w(1), 20],
    [0, -2 + w(2), 23],
    [24, 4 + w(3), 26],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} opacity={opacity} {...O} strokeWidth={sw}>
      {beads.map(([bx, by, r], i) => (
        <g key={i}>
          <circle cx={bx} cy={by} r={r} fill={i === 3 ? "#f4974e" : PAL.orange} />
          <circle cx={bx - r * 0.3} cy={by - r * 0.35} r={r * 0.25} fill="#ffd2a6" stroke="none" opacity={0.7} />
        </g>
      ))}
      <Eyes cx={25} cy={w(3) - 2} gap={10} r={8} sw={sw} />
      {/* tiny acid droplet held below lead bead */}
      {acid > 0.01 && (
        <g transform={`translate(46 ${22 + Math.sin(now * 5) * 3}) scale(${acid})`}>
          <path d="M 0 -16 Q 12 0 11 10 A 11 11 0 1 1 -11 10 Q -12 0 0 -16 Z" fill="#c9eb34" stroke={INK} strokeWidth={sw} />
          <circle cx={-3} cy={8} r={2.5} fill="#ffffff" stroke="none" />
        </g>
      )}
    </g>
  );
};
export const Mutans = layered("cast", Mutans0);

// ------------------------------------------------------------------ 3. Filament (long green thread)
const Filament0: React.FC<MicrobeProps> = ({ x, y, s = 1, now = 0, facing = 1, opacity = 1 }) => {
  if (opacity <= 0.01 || s < 0.01) return null;
  const sw = 2.2 / s;
  const sway = Math.sin(now * 3.2 + x * 0.03) * 8;
  const d = `M -4 56 Q ${-18 + sway * 0.4} 22 ${2 + sway * 0.6} -8 Q ${18 + sway * 0.8} -36 ${-2 + sway} -68`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} opacity={opacity} {...O} strokeWidth={sw}>
      <path d={d} fill="none" stroke={INK} strokeWidth={24 + 2 * sw} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#5ab879" strokeWidth={24} strokeLinecap="round" />
      {/* cell segment stripes */}
      {[-38, -14, 12, 36].map((sy, i) => (
        <path key={i} d={`M ${-9 + sway * (0.6 - i * 0.12)} ${sy} L ${9 + sway * (0.6 - i * 0.12)} ${sy}`} fill="none" stroke="#3c8a56" strokeWidth={sw} />
      ))}
      <Eyes cx={-2 + sway} cy={-64} gap={8} r={7} sw={sw} />
    </g>
  );
};
export const Filament = layered("cast", Filament0);

// ------------------------------------------------------------------ 4. Spirochete (purple corkscrew)
const Spirochete0: React.FC<MicrobeProps> = ({ x, y, s = 1, now = 0, facing = 1, opacity = 1 }) => {
  if (opacity <= 0.01 || s < 0.01) return null;
  const sw = 2.2 / s;
  const pts: string[] = [];
  for (let i = 0; i <= 24; i++) {
    const u = i / 24;
    const px = -54 + u * 100;
    const py = Math.sin(u * Math.PI * 5 - now * 7) * 14;
    pts.push(`${px.toFixed(1)} ${py.toFixed(1)}`);
  }
  const hy = Math.sin(Math.PI * 5 - now * 7) * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} opacity={opacity} {...O} strokeWidth={sw}>
      <path d={`M ${pts.join(" L ")}`} fill="none" stroke={INK} strokeWidth={14 + 2 * sw} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M ${pts.join(" L ")}`} fill="none" stroke="#8b5cf6" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={48} cy={hy} r={14} fill="#8b5cf6" />
      <Eyes cx={49} cy={hy - 2} gap={7} r={6} sw={sw} />
    </g>
  );
};
export const Spirochete = layered("cast", Spirochete0);

// ------------------------------------------------------------------ 5. P. gingivalis (dark plum "keystone" villain with cape)
const Gingivalis0: React.FC<MicrobeProps> = ({ x, y, s = 1, now = 0, facing = 1, opacity = 1 }) => {
  if (opacity <= 0.01 || s < 0.01) return null;
  const sw = 2.2 / s;
  const hover = Math.sin(now * 3) * 3;
  return (
    <g transform={`translate(${x} ${y + hover}) scale(${s * facing} ${s})`} opacity={opacity} {...O} strokeWidth={sw}>
      {/* sinister high-collared cape */}
      <path d="M -26 -24 L -48 -42 L -42 36 L 0 46 L 42 36 L 48 -42 L 26 -24 Z" fill="#3a1c42" />
      <path d="M -26 -24 L -42 -36 L -34 28 L 0 38 L 34 28 L 42 -36 L 26 -24 Z" fill="#6f2848" />
      {/* plum rod body */}
      <rect x={-24} y={-44} width={48} height={82} rx={24} fill="#62326b" />
      <ellipse cx={-9} cy={-24} rx={6} ry={12} fill="#8c5096" stroke="none" opacity={0.6} />
      {/* tiny fimbriae */}
      {[-34, 34].map((fx) => (
        <path key={fx} d={`M ${fx * 0.7} 0 L ${fx} -4 M ${fx * 0.7} 14 L ${fx} 18`} fill="none" strokeWidth={sw} />
      ))}
      <Eyes cx={0} cy={-12} gap={11} r={8.5} angry sw={sw} />
      <path d="M -8 10 Q 0 6 8 10" fill="none" strokeWidth={sw} />
    </g>
  );
};
export const Gingivalis = layered("cast", Gingivalis0);

// ------------------------------------------------------------------ 6. Anaerobe (tongue bacterium puffing yellow stink cloud)
const Anaerobe0: React.FC<MicrobeProps & { readonly stink?: number }> = ({ x, y, s = 1, now = 0, facing = 1, opacity = 1, stink = 1 }) => {
  if (opacity <= 0.01 || s < 0.01) return null;
  const sw = 2.2 / s;
  const rise = (now * 28) % 36;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} opacity={opacity} {...O} strokeWidth={sw}>
      {stink > 0.01 && (
        <g opacity={stink * 0.85} transform={`translate(0 ${-48 - rise * 0.5})`}>
          <circle cx={-12} cy={0} r={12} fill="#d9e05a" />
          <circle cx={4} cy={-8} r={15} fill="#e6ed7b" />
          <circle cx={18} cy={2} r={11} fill="#d9e05a" />
          <ellipse cx={4} cy={2} rx={18} ry={9} fill="#e6ed7b" stroke="none" />
        </g>
      )}
      <path d="M -36 12 Q -40 -26 -12 -32 Q 18 -38 36 -14 Q 44 16 18 28 Q -18 36 -36 12 Z" fill="#7c9687" />
      <circle cx={-18} cy={14} r={5} fill="#5e7869" stroke="none" />
      <circle cx={18} cy={16} r={4} fill="#5e7869" stroke="none" />
      <Eyes cx={0} cy={-8} gap={11} r={8.5} sw={sw} />
      <path d="M -6 10 L 6 10" fill="none" strokeWidth={sw} />
    </g>
  );
};
export const Anaerobe = layered("cast", Anaerobe0);

// ------------------------------------------------------------------ 7. White blood cell (heroic white blob with a shield)
const WhiteCell0: React.FC<MicrobeProps> = ({ x, y, s = 1, now = 0, facing = 1, opacity = 1 }) => {
  if (opacity <= 0.01 || s < 0.01) return null;
  const sw = 2.2 / s;
  const bob = Math.sin(now * 3.5 + x * 0.04) * 3;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s * facing} ${s})`} opacity={opacity} {...O} strokeWidth={sw}>
      {/* soft lobed neutrophil shape */}
      <path
        d="M -38 -6 Q -44 -34 -14 -38 Q 10 -46 32 -28 Q 48 -8 36 20 Q 22 42 -6 38 Q -36 40 -38 -6 Z"
        fill="#f7fbff"
      />
      {/* faint multi-lobed nucleus inside */}
      <circle cx={-14} cy={10} r={10} fill="#d7e4f2" stroke="none" />
      <circle cx={4} cy={14} r={9} fill="#d7e4f2" stroke="none" />
      <Eyes cx={-4} cy={-12} gap={11} r={8.5} sw={sw} />
      {/* determined hero brows */}
      <path d="M -22 -24 L -8 -20 M 14 -24 L 0 -20" fill="none" strokeWidth={sw * 1.2} />
      {/* blue shield held on the front-right */}
      <g transform="translate(34 6)">
        <path d="M -18 -22 L 18 -22 L 18 4 Q 18 22 0 30 Q -18 22 -18 4 Z" fill={PAL.blue} />
        <path d="M 0 -12 L 0 18 M -10 2 L 10 2" stroke={PAL.paper} strokeWidth={sw * 1.6} fill="none" />
      </g>
    </g>
  );
};
export const WhiteCell = layered("cast", WhiteCell0);

// ------------------------------------------------------------------ 8. Swarm (n microbes scattered deterministically by seed, wiggling with now)
export type MicrobeKind = "cocci" | "mutans" | "filament" | "spirochete" | "gingivalis" | "anaerobe";
const Swarm0: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly n: number;
  readonly seed?: number;
  readonly now?: number;
  readonly s?: number;
  readonly types?: readonly MicrobeKind[];
  readonly opacity?: number;
}> = ({ x, y, w, h, n, seed = 17, now = 0, s = 0.75, types = ["cocci", "mutans", "filament", "spirochete"], opacity = 1 }) => {
  if (opacity <= 0.01 || n <= 0) return null;
  const rng = (i: number, salt: number) => {
    const v = Math.sin((seed + 1) * 12.9898 + i * 78.233 + salt * 43.123) * 43758.5453;
    return v - Math.floor(v);
  };
  return (
    <g opacity={opacity}>
      {Array.from({ length: n }, (_, i) => {
        const kind = types[i % types.length];
        const px = x - w / 2 + rng(i, 1) * w;
        const py = y - h / 2 + rng(i, 2) * h;
        const wigX = Math.sin(now * (2.2 + rng(i, 3) * 2) + i) * 7;
        const wigY = Math.cos(now * (2.0 + rng(i, 4) * 2) + i * 1.3) * 6;
        const rot = Math.sin(now * 2 + i) * 8 + (rng(i, 5) - 0.5) * 24;
        const ms = s * (0.78 + rng(i, 6) * 0.44);
        const f: 1 | -1 = rng(i, 7) > 0.5 ? 1 : -1;
        return (
          <g key={i} transform={`translate(${px + wigX} ${py + wigY}) rotate(${rot})`}>
            {kind === "cocci" && <Cocci0 x={0} y={0} s={ms} now={now + i} facing={f} />}
            {kind === "mutans" && <Mutans0 x={0} y={0} s={ms} now={now + i} facing={f} />}
            {kind === "filament" && <Filament0 x={0} y={0} s={ms} now={now + i} facing={f} />}
            {kind === "spirochete" && <Spirochete0 x={0} y={0} s={ms} now={now + i} facing={f} />}
            {kind === "gingivalis" && <Gingivalis0 x={0} y={0} s={ms} now={now + i} facing={f} />}
            {kind === "anaerobe" && <Anaerobe0 x={0} y={0} s={ms} now={now + i} facing={f} />}
          </g>
        );
      })}
    </g>
  );
};
export const Swarm = layered("cast", Swarm0);
