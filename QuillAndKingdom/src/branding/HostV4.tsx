// Quill & Kingdom host v4 (user, 2026-11-18: "I don't like our host — in Bazinga Reality we have a good host").
// Built like the Bazinga host (BazingaReality/src/core/Host.tsx): a big head on a slim stick body, thin stick limbs with
// line hands, one signature on the head, one bold accent. Ours: the black bicorne (channel signature), a V-shaped
// face (wide forehead, soft pointed chin), NO moustache, and a big reaper's scythe held upright in the resting hand
// with the curved blade sweeping over his head. The other hand is free to point at things (index finger out).
// The only character whose mouth moves, and only while the narrator speaks (`talk` 0–1). No Remotion hooks.
// Feet at (x, y); height ≈ 760 × scale to the top of the scythe blade (≈ 610 × scale to the top of the hat).
import React from "react";
import { P } from "./art";

export type HostMood = "happy" | "smug" | "surprised" | "grumpy";

export interface HostProps {
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
  readonly mood?: HostMood;
  /** 0 = mouth closed, 1 = wide open. */
  readonly talk?: number;
  /** Lip-sync viseme (from timing.ts `mouthAt`): mouth size + upper-teeth strip 0–1. Overrides `talk`. */
  readonly mouthShape?: { readonly rx: number; readonly ry: number; readonly teeth?: number };
  readonly blink?: boolean;
  /** Eye direction -1 … 1; lookUp raises the pupils. */
  readonly look?: number;
  readonly lookUp?: boolean;
  /** Free arm angle in degrees from straight down (positive = outward). 90 = pointing straight out.
   *  Omitted = the relaxed "presenting" hand. */
  readonly point?: number;
  /** Both hands up (surprise): drops the scythe pose and raises both arms. */
  readonly armsUp?: boolean;
  readonly scythe?: boolean;
  /** "stick" = one thin body line + small coat tails (like the Bazinga host); "tunic" = small fitted blue tunic. */
  readonly body?: "stick" | "tunic";
  readonly facing?: 1 | -1;
  readonly tilt?: number;
}

const INK = P.ink;
const HEAD_Y = -428;
const HEAD_K = 1.17;
const NECK = -322;
const SHOULDER = -300;
const HIP = -160;
const ARM = 140;
const LINE = 6.5;
const C = { skin: P.skin, cheek: "#f6a9a0", mouth: "#8a2e2e", tongue: "#f08c8c", wood: "#8a5a32", woodDark: "#5e3b1f", steel: "#c9d1da", steelLight: "#eef2f6", steelDark: "#7d8794" };

/** Where the pointing (free) hand is, for lining things up with what he points at. */
export const hostPointAt = (p: Pick<HostProps, "x" | "y" | "scale" | "point" | "facing">) => {
  const s = p.scale ?? 1;
  const f = p.facing ?? 1;
  const a = ((p.point ?? 40) * Math.PI) / 180;
  return { x: p.x + f * s * Math.sin(a) * ARM, y: p.y + s * (SHOULDER + Math.cos(a) * ARM) };
};

const LineHand: React.FC<{ x: number; y: number; dir: number; side: 1 | -1 }> = ({ x, y, dir, side }) => (
  <g transform={`translate(${x} ${y}) rotate(${-dir}) scale(${side} 1)`} stroke={INK} strokeWidth={3.8} strokeLinecap="round" fill="none">
    {[-26, -9, 8, 24].map((a) => {
      const r = (a * Math.PI) / 180;
      return <path key={a} d={`M 0 0 L ${Math.sin(r) * 15} ${Math.cos(r) * 15}`} />;
    })}
    <path d="M 0 -2 L 13 4" />
  </g>
);
/** Pointing hand: a long index finger along the arm, the other fingers curled, thumb up. */
const PointHand: React.FC<{ x: number; y: number; dir: number; side: 1 | -1 }> = ({ x, y, dir, side }) => (
  <g transform={`translate(${x} ${y}) rotate(${-dir}) scale(${side} 1)`} stroke={INK} strokeLinecap="round" fill="none">
    <path d="M 0 0 L 0 26" strokeWidth={4.4} />
    <path d="M -2 4 Q -10 9 -5 14 M -2 9 Q -9 14 -4 18" strokeWidth={3.4} />
    <path d="M 2 2 L 12 -6" strokeWidth={3.8} />
  </g>
);

export const Host: React.FC<HostProps> = ({
  x,
  y,
  scale = 1,
  mood = "happy",
  talk = 0,
  mouthShape,
  blink = false,
  look = 0,
  lookUp = false,
  point,
  armsUp = false,
  scythe = true,
  body = "stick",
  facing = 1,
  tilt = 0,
}) => {
  const arm = (side: 1 | -1, ang: number, bend = 0) => {
    const a = (Math.max(ang, 10) * Math.PI) / 180;
    const ex = side * Math.sin(a) * ARM * 0.5 + side * bend;
    const ey = SHOULDER + Math.cos(a) * ARM * 0.5;
    const hx = side * Math.sin(a) * ARM;
    const hy = SHOULDER + Math.cos(a) * ARM;
    return { hx, hy, ex, ey, dir: (Math.atan2(hx - ex, hy - ey) * 180) / Math.PI };
  };
  const holds = scythe && !armsUp;
  // surprise: a wide "whoa" — elbows out at shoulder height, open hands up and well clear of the face and hat
  const whoa = (side: 1 | -1) => {
    const ex = side * 82;
    const ey = SHOULDER + 14;
    const hx = side * 158;
    const hy = SHOULDER - 66;
    return { hx, hy, ex, ey, dir: (Math.atan2(hx - ex, hy - ey) * 180) / Math.PI };
  };
  // the scythe hand (left, -x) rests low at the side; the free hand (right, +x) presents or points
  const L = armsUp ? whoa(-1) : arm(-1, 24, -4);
  const pointing = point !== undefined && !armsUp;
  const R = armsUp ? whoa(1) : arm(1, point ?? 42, pointing ? 0 : 8);

  // ---- face (head-local coords, drawn scaled by HEAD_K about the head centre)
  const ex = 24;
  const ey = HEAD_Y + 2;
  const px = look * 3;
  const py = lookUp ? -4 : 0;
  const surprised = mood === "surprised";
  const eye = (s: 1 | -1) => {
    const cx = s * ex;
    if (blink) return <path key={s} d={`M ${cx - 8} ${ey + 1} Q ${cx} ${ey + 6} ${cx + 8} ${ey + 1}`} strokeWidth={2.8} fill="none" />;
    const r = surprised ? 8.5 : 7;
    return (
      <g key={s}>
        <circle cx={cx + px} cy={ey + py} r={r} fill={INK} />
        <circle cx={cx + px + 2.4} cy={ey + py - 2.6} r={2.3} fill="#fff" />
        {mood === "smug" && <path d={`M ${cx - 11} ${ey - 1} L ${cx + 11} ${ey - 1}`} stroke={INK} strokeWidth={3.4} />}
        {mood === "smug" && <rect x={cx - 12} y={ey - 13} width={24} height={11} fill={C.skin} stroke="none" />}
      </g>
    );
  };
  const by = ey - 22 - (surprised ? 7 : 0);
  const brow = (s: 1 | -1) =>
    mood === "grumpy"
      ? `M ${s * 36} ${by - 6} L ${s * 12} ${by + 5}`
      : mood === "smug"
        ? s === 1
          ? `M 12 ${by - 4} Q 25 ${by - 13} 38 ${by - 6}`
          : `M -12 ${by + 1} Q -25 ${by - 3} -38 ${by + 1}`
        : `M ${s * 12} ${by} Q ${s * 25} ${by - 8} ${s * 38} ${by - 1}`;
  const t = Math.max(0, Math.min(1, talk));
  const my = HEAD_Y + 42;
  const lip = mouthShape ?? null; // lip-sync drives the mouth in every mood, surprise included
  const mouth = lip ? (
    lip.ry < 2 ? (
      <path d={`M ${-lip.rx} ${my + 1} Q 0 ${my + 4} ${lip.rx} ${my + 1}`} fill="none" stroke={INK} strokeWidth={3} />
    ) : (
      <g>
        <ellipse cx={0} cy={my + 1} rx={lip.rx} ry={lip.ry} fill={C.mouth} />
        {lip.ry > 5 && <ellipse cx={0} cy={my + 1 + lip.ry * 0.45} rx={lip.rx * 0.55} ry={lip.ry * 0.35} fill={C.tongue} />}
        {(lip.teeth ?? 0) > 0.05 && (
          <path
            d={`M ${-lip.rx * 0.78} ${my + 1 - lip.ry * 0.72} Q 0 ${my + 1 - lip.ry * 1.02} ${lip.rx * 0.78} ${my + 1 - lip.ry * 0.72} L ${lip.rx * 0.7} ${my + 1 - lip.ry * 0.3} Q 0 ${my + 1 - lip.ry * 0.42} ${-lip.rx * 0.7} ${my + 1 - lip.ry * 0.3} Z`}
            fill="#fff"
            opacity={lip.teeth}
          />
        )}
        <ellipse cx={0} cy={my + 1} rx={lip.rx} ry={lip.ry} fill="none" stroke={INK} strokeWidth={2.6} />
      </g>
    )
  ) : surprised || t > 0.05 ? (
      <g>
        <ellipse cx={0} cy={my} rx={8 + 3 * t} ry={5 + 8 * t + (surprised ? 4 : 0)} fill={C.mouth} stroke={INK} strokeWidth={2.6} />
        <ellipse cx={0} cy={my + 3 + 4 * t} rx={4.5 + 2 * t} ry={2.2 + 2.5 * t} fill={C.tongue} />
      </g>
    ) : mood === "grumpy" ? (
      <path d={`M -11 ${my + 4} Q 0 ${my - 3} 11 ${my + 4}`} fill="none" stroke={INK} strokeWidth={3} />
    ) : mood === "smug" ? (
      <path d={`M -10 ${my} Q 4 ${my + 6} 14 ${my - 5}`} fill="none" stroke={INK} strokeWidth={3} />
    ) : (
      <path d={`M -13 ${my - 2} Q 0 ${my + 10} 13 ${my - 2}`} fill="none" stroke={INK} strokeWidth={3} />
    );
  // V face: the top of a circle (wide forehead), sides tapering to a soft pointed chin
  const face = `M -72 ${HEAD_Y - 6} A 72 72 0 0 1 72 ${HEAD_Y - 6} C 72 ${HEAD_Y + 34} 34 ${HEAD_Y + 74} 0 ${HEAD_Y + 86} C -34 ${HEAD_Y + 74} -72 ${HEAD_Y + 34} -72 ${HEAD_Y - 6} Z`;
  const chinY = HEAD_Y + 86 * HEAD_K;

  // ---- the scythe: upright snath through the left hand, blade over the head, sweeping toward the free side
  const sx = L.hx;
  const top = -742;
  const scytheEl = holds && (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* snath (shaft) */}
      <path d={`M ${sx} -8 L ${sx} ${top}`} stroke={INK} strokeWidth={15} />
      <path d={`M ${sx} -8 L ${sx} ${top}`} stroke={C.wood} strokeWidth={9} />
      <path d={`M ${sx - 2} -40 L ${sx - 2} ${top + 30}`} stroke={C.woodDark} strokeWidth={2} opacity={0.5} />
      {/* grip peg half way up */}
      <path d={`M ${sx} -470 L ${sx + 34} -484`} stroke={INK} strokeWidth={13} />
      <path d={`M ${sx} -470 L ${sx + 34} -484`} stroke={C.wood} strokeWidth={7} />
      {/* blade: a long crescent from the top of the snath, over the hat, tip curling down */}
      <path
        d={`M ${sx - 10} ${top + 6} Q ${sx + 120} ${top - 44} ${sx + 300} ${top + 52} Q ${sx + 314} ${top + 64} ${sx + 302} ${top + 70} Q ${sx + 160} ${top - 2} ${sx + 4} ${top + 34} Z`}
        fill={C.steel}
        stroke={INK}
        strokeWidth={4.5}
      />
      <path d={`M ${sx + 14} ${top + 26} Q ${sx + 160} ${top - 6} ${sx + 290} ${top + 62}`} fill="none" stroke={C.steelLight} strokeWidth={4} />
      {/* gold ring where blade meets snath */}
      <rect x={sx - 11} y={top + 2} width={22} height={18} rx={4} fill={P.gold} stroke={INK} strokeWidth={3.5} />
    </g>
  );

  const stick = (d: string) => <path d={d} stroke={INK} strokeWidth={LINE} fill="none" strokeLinecap="round" strokeLinejoin="round" />;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`}>
      {scytheEl}
      {/* legs + feet */}
      {[-1, 1].map((s) => (
        <g key={s}>
          {stick(`M ${s * 10} ${HIP} L ${s * 32} -6`)}
          <ellipse cx={s * 40} cy={-3} rx={14} ry={6} fill={INK} />
        </g>
      ))}
      {body === "stick" ? (
        <g strokeLinejoin="round">
          {stick(`M 0 ${NECK} L 0 ${HIP}`)}
          {/* small royal-blue coat tails at the hips, gold belt */}
          <path d={`M -15 ${HIP - 26} L 15 ${HIP - 26} L 28 ${HIP + 28} L 0 ${HIP + 18} L -28 ${HIP + 28} Z`} fill={P.royal} stroke={INK} strokeWidth={3.5} />
          <rect x={-17} y={HIP - 30} width={34} height={9} rx={3} fill={P.gold} stroke={INK} strokeWidth={2.6} />
          {/* crimson sash across the body line */}
          <path d={`M -7 ${NECK + 4} L 7 ${NECK + 4} L 6 ${HIP - 34} L -6 ${HIP - 34} Z`} fill={P.crimson} stroke={INK} strokeWidth={2.6} />
          {[NECK + 30, NECK + 62, NECK + 94].map((b) => (
            <circle key={b} cx={0} cy={b} r={3.4} fill={P.gold} stroke={INK} strokeWidth={1.6} />
          ))}
          {/* gold collar points */}
          <path d={`M -2 ${NECK} L -22 ${NECK - 4} L -12 ${NECK + 12} Z M 2 ${NECK} L 22 ${NECK - 4} L 12 ${NECK + 12} Z`} fill={P.gold} stroke={INK} strokeWidth={2.4} />
        </g>
      ) : (
        <g strokeLinejoin="round">
          {/* small fitted tunic: shoulders, nipped waist, flared hem */}
          <path
            d={`M -16 ${NECK - 2} Q -34 ${NECK - 2} -34 ${NECK + 14} L -22 ${HIP - 30} L -32 ${HIP + 22} Q 0 ${HIP + 30} 32 ${HIP + 22} L 22 ${HIP - 30} L 34 ${NECK + 14} Q 34 ${NECK - 2} 16 ${NECK - 2} Z`}
            fill={P.royal}
            stroke={INK}
            strokeWidth={4}
          />
          <path d={`M -23 ${HIP - 34} L 23 ${HIP - 34} L 22 ${HIP - 22} L -22 ${HIP - 22} Z`} fill={P.gold} stroke={INK} strokeWidth={2.6} />
          {[NECK + 22, NECK + 52, NECK + 82].map((b) => (
            <circle key={b} cx={0} cy={b} r={4} fill={P.gold} stroke={INK} strokeWidth={1.8} />
          ))}
          <path d={`M -14 ${NECK - 2} L 0 ${NECK + 16} L 14 ${NECK - 2}`} fill={P.crimson} stroke={INK} strokeWidth={2.6} />
          {[-1, 1].map((s) => (
            <ellipse key={s} cx={s * 30} cy={NECK + 2} rx={13} ry={6} fill={P.gold} stroke={INK} strokeWidth={2.6} />
          ))}
        </g>
      )}
      {/* arms + hands (the scythe hand wraps the snath) */}
      {stick(`M 0 ${SHOULDER} L ${L.ex} ${L.ey} L ${L.hx} ${L.hy}`)}
      {holds ? (
        <g stroke={INK} strokeWidth={3.6} strokeLinecap="round">
          <circle cx={L.hx} cy={L.hy} r={10} fill={C.skin} />
          <path d={`M ${L.hx - 9} ${L.hy - 4} L ${L.hx + 9} ${L.hy - 4} M ${L.hx - 9} ${L.hy + 3} L ${L.hx + 9} ${L.hy + 3}`} strokeWidth={2.4} />
        </g>
      ) : (
        <LineHand x={L.hx} y={L.hy} dir={L.dir} side={-1} />
      )}
      {stick(`M 0 ${SHOULDER} L ${R.ex} ${R.ey} L ${R.hx} ${R.hy}`)}
      {pointing ? <PointHand x={R.hx} y={R.hy} dir={R.dir} side={1} /> : <LineHand x={R.hx} y={R.hy} dir={R.dir} side={1} />}
      {/* neck */}
      {stick(`M 0 ${chinY - 8} L 0 ${NECK}`)}
      {/* head */}
      <g transform={`rotate(${tilt} 0 ${chinY}) translate(0 ${HEAD_Y}) scale(${HEAD_K}) translate(0 ${-HEAD_Y})`} strokeLinecap="round" strokeLinejoin="round">
        <path d={face} fill={C.skin} stroke={INK} strokeWidth={3.6} />
        {[-1, 1].map((s) => (
          <ellipse key={s} cx={s * 40} cy={HEAD_Y + 30} rx={11} ry={6.5} fill={C.cheek} opacity={0.7} />
        ))}
        {eye(-1)}
        {eye(1)}
        {[-1, 1].map((s) => (
          <path key={s} d={brow(s as 1 | -1)} fill="none" stroke={INK} strokeWidth={5.5} />
        ))}
        <path d={`M 2 ${HEAD_Y + 8} Q -7 ${HEAD_Y + 20} 2 ${HEAD_Y + 24}`} fill="none" stroke={INK} strokeWidth={2.8} />
        {mouth}
        {/* bicorne worn crosswise, SEATED on the head: its underside follows the curve of the skull, the two points
            stick out past the temples, gold lace runs along the top edge (user 2026-11-18: the floating dome hat
            "is not following the head line") */}
        <path
          d={`M -134 ${HEAD_Y - 30} C -114 ${HEAD_Y - 90} -66 ${HEAD_Y - 150} 0 ${HEAD_Y - 158} C 66 ${HEAD_Y - 150} 114 ${HEAD_Y - 90} 134 ${HEAD_Y - 30} Q 112 ${HEAD_Y - 14} 76 ${HEAD_Y - 10} C 58 ${HEAD_Y - 46} 32 ${HEAD_Y - 66} 0 ${HEAD_Y - 68} C -32 ${HEAD_Y - 66} -58 ${HEAD_Y - 46} -76 ${HEAD_Y - 10} Q -112 ${HEAD_Y - 14} -134 ${HEAD_Y - 30} Z`}
          fill="#1e2233"
          stroke={INK}
          strokeWidth={4}
        />
        <path d={`M -124 ${HEAD_Y - 36} C -106 ${HEAD_Y - 88} -62 ${HEAD_Y - 140} 0 ${HEAD_Y - 148} C 62 ${HEAD_Y - 140} 106 ${HEAD_Y - 88} 124 ${HEAD_Y - 36}`} fill="none" stroke={P.gold} strokeWidth={6} />
        <path d={`M -70 ${HEAD_Y - 18} C -54 ${HEAD_Y - 50} -30 ${HEAD_Y - 64} 0 ${HEAD_Y - 66} C 30 ${HEAD_Y - 64} 54 ${HEAD_Y - 50} 70 ${HEAD_Y - 18}`} fill="none" stroke="#3a4060" strokeWidth={3} />
        <circle cx={-38} cy={HEAD_Y - 104} r={13} fill={P.crimson} stroke={P.gold} strokeWidth={5} />
        <path d={`M -38 ${HEAD_Y - 117} L -32 ${HEAD_Y - 132}`} stroke={P.gold} strokeWidth={4} strokeLinecap="round" />
      </g>
    </g>
  );
};
