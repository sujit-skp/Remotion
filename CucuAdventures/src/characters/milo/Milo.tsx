// Milo the Mouse (Story 10) — v3, drawn fully in code (user, 2026-11-13: the traced Milo tore when he moved;
// "change the Milo look to one you can draw and move flawlessly"). Same look as the user's char2 ref: warm-brown
// fur, cream face band and belly, big round pink ears, big dark eyes, pink nose, curly pink tail.
// Built for clean motion: limbs are round-capped strokes with their own outline that start INSIDE the body (the body
// is drawn over the hips/shoulders), head + ears share one merged outline, nothing is cut from a picture.
// Frame: 420 units tall (feet at 0, ear tops at -420), facing the viewer (front) or right (side). s = 1 → MILO_H px.
// Not Story 8's Milo the ant.
import React, { useId } from "react";
import { blink } from "../theme";
import { EXPRS, type ExprName } from "../exprs";
import type { Expr } from "../rig";

export const MILO_H = 110;
const U = 420;
const C = {
  fur: "#d27f3b",
  furDark: "#b8682e",
  furLight: "#e59a55",
  cream: "#fbecd0",
  earIn: "#f8a39b",
  skin: "#f4a898",
  nose: "#f47f8e",
  tail: "#e8a090",
  line: "#56170f",
  iris: "#3a140c",
  mouth: "#8a2a24",
  tongue: "#f27a7a",
  blush: "#ff9a8a",
};
const LW = 7; // outline width in Milo units

/** A limb: outline stroke, then fill stroke (round caps). */
const Limb: React.FC<{ d: string; w: number; fill?: string }> = ({ d, w, fill = C.fur }) => (
  <>
    <path d={d} fill="none" stroke={C.line} strokeWidth={w + LW * 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={fill} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  </>
);
/** Shapes drawn as one: all outlines first, then all fills (no seams where they touch). */
const Merged: React.FC<{ shapes: { d: string; fill: string }[] }> = ({ shapes }) => (
  <>
    <g fill="none" stroke={C.line} strokeWidth={LW * 2} strokeLinejoin="round">
      {shapes.map((s, i) => <path key={i} d={s.d} />)}
    </g>
    {shapes.map((s, i) => <path key={i} d={s.d} fill={s.fill} />)}
  </>
);
const ell = (cx: number, cy: number, rx: number, ry: number) => `M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;

export type MiloProps = {
  s?: number;
  view?: "front" | "side";
  /** side view faces RIGHT as drawn; flip to face left */
  flip?: boolean;
  expr?: ExprName;
  t?: number;
  talk?: number;
  look?: [number, number];
  /** arms in degrees: front = raise outward (0 hangs, ~110 waving up), side = swing forward (+) */
  armL?: number;
  armR?: number;
  walk?: number;
  run?: number;
  headTilt?: number;
  /** jump: legs tucked up, 0..1 */
  tuck?: number;
  seed?: number;
};

// ------------------------------------------------------------------ face
type FaceGeo = { eyes: { x: number; y: number; rx: number; ry: number; side: -1 | 1 }[]; brows: { x: number; y: number; side: -1 | 1 }[]; mouth: [number, number]; mw: number; nose: [number, number] };

const Face: React.FC<{ g: FaceGeo; e: Expr; shut: boolean; talk: number; id: string }> = ({ g, e, shut, talk, id }) => {
  const look = e.look ?? [0, 0];
  const eyeMode = shut && (e.eye ?? "open") === "open" ? "closed" : e.eye ?? "open";
  const lid = e.lid ?? 0;
  let mouth = e.mouth ?? "traced";
  let open = e.open ?? 0.5;
  if (talk > 0.04 && mouth !== "chew") {
    mouth = mouth === "frown" || mouth === "frownOpen" ? "frownOpen" : mouth === "O" ? "O" : "open";
    open = Math.max(mouth === "O" ? open : 0, 0.25 + talk * 0.7);
  }
  const [mx, my] = g.mouth;
  const w = g.mw;
  const depth = w * (0.15 + 0.5 * open);
  const mouthPath = (() => {
    if (mouth === "O") return `M ${mx} ${my - 2} C ${mx + w * 0.26} ${my - 2} ${mx + w * 0.26} ${my + depth} ${mx} ${my + depth} C ${mx - w * 0.26} ${my + depth} ${mx - w * 0.26} ${my - 2} ${mx} ${my - 2} Z`;
    if (mouth === "frownOpen") return `M ${mx - w * 0.4} ${my + depth * 0.7} C ${mx - w * 0.25} ${my} ${mx + w * 0.25} ${my} ${mx + w * 0.4} ${my + depth * 0.7} C ${mx + w * 0.2} ${my + depth} ${mx - w * 0.2} ${my + depth} ${mx - w * 0.4} ${my + depth * 0.7} Z`;
    const ww = mouth === "grin" ? w * 0.55 : mouth === "chew" ? w * 0.36 : w * 0.42;
    return `M ${mx - ww} ${my} Q ${mx} ${my + depth * 0.2} ${mx + ww} ${my} C ${mx + ww} ${my + depth * 0.8} ${mx + ww * 0.5} ${my + depth} ${mx} ${my + depth} C ${mx - ww * 0.5} ${my + depth} ${mx - ww} ${my + depth * 0.8} ${mx - ww} ${my} Z`;
  })();
  const closedMouth = mouth === "traced" || mouth === "frown";
  return (
    <g>
      {g.eyes.map((ey, i) => (
        <ellipse key={`b${i}`} cx={ey.x + ey.side * 22} cy={ey.y + 42} rx={17} ry={9} fill={C.blush} opacity={0.35 + (e.blush ?? 0) * 0.45} />
      ))}
      <ellipse cx={g.nose[0]} cy={g.nose[1]} rx={12} ry={9} fill={C.nose} stroke={C.line} strokeWidth={4} />
      <ellipse cx={g.nose[0] - 4} cy={g.nose[1] - 3} rx={4} ry={2.5} fill="#ffffff" opacity={0.7} />
      {closedMouth ? (
        mouth === "frown" ? (
          <path d={`M ${mx - w * 0.3} ${my + 10} Q ${mx} ${my - 4} ${mx + w * 0.3} ${my + 10}`} fill="none" stroke={C.line} strokeWidth={5} strokeLinecap="round" />
        ) : (
          <g>
            <path d={`M ${mx} ${g.nose[1] + 8} L ${mx} ${my + 2}`} stroke={C.line} strokeWidth={4.5} strokeLinecap="round" />
            <path d={`M ${mx - w * 0.36} ${my - 2} Q ${mx - w * 0.18} ${my + 12} ${mx} ${my + 2} Q ${mx + w * 0.18} ${my + 12} ${mx + w * 0.36} ${my - 2}`} fill="none" stroke={C.line} strokeWidth={5} strokeLinecap="round" />
          </g>
        )
      ) : (
        <g>
          <clipPath id={`${id}m`}>
            <path d={mouthPath} />
          </clipPath>
          <path d={mouthPath} fill={C.mouth} />
          <g clipPath={`url(#${id}m)`}>
            {mouth !== "O" && mouth !== "frownOpen" && <ellipse cx={mx} cy={my + depth} rx={w * 0.3} ry={depth * 0.42} fill={C.tongue} />}
            {mouth !== "O" && (
              <g fill="#ffffff" stroke={C.line} strokeWidth={2}>
                <rect x={mx - 11} y={my - 2} width={10} height={mouth === "chew" ? 15 : 11} rx={3} />
                <rect x={mx + 1} y={my - 2} width={10} height={mouth === "chew" ? 15 : 11} rx={3} />
              </g>
            )}
          </g>
          <path d={mouthPath} fill="none" stroke={C.line} strokeWidth={4.5} strokeLinejoin="round" />
        </g>
      )}
      {g.eyes.map((ey, i) => {
        const { x, y, rx, ry } = ey;
        if (eyeMode === "closed")
          return <path key={i} d={`M ${x - rx} ${y} Q ${x} ${y + ry * 0.7} ${x + rx} ${y}`} fill="none" stroke={C.line} strokeWidth={6} strokeLinecap="round" />;
        if (eyeMode === "happy")
          return <path key={i} d={`M ${x - rx} ${y + 6} Q ${x} ${y - ry * 0.9} ${x + rx} ${y + 6}`} fill="none" stroke={C.line} strokeWidth={6.5} strokeLinecap="round" />;
        const ps = e.pupil ?? 1;
        const px = x + look[0] * rx * 0.3;
        const py = y + look[1] * ry * 0.3 + ry * 0.06;
        const lidY = y - ry + lid * 2 * ry;
        const tilt = (e.lidTilt ?? 0) * -ey.side;
        const cid = `${id}e${i}`;
        return (
          <g key={i}>
            <clipPath id={cid}>
              <ellipse cx={x} cy={y} rx={rx} ry={ry} />
            </clipPath>
            <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#ffffff" />
            <g clipPath={`url(#${cid})`}>
              <ellipse cx={px} cy={py} rx={rx * 0.72 * ps} ry={ry * 0.74 * ps} fill={C.iris} />
              <circle cx={px + rx * 0.24} cy={py - ry * 0.28} r={rx * 0.26 * Math.max(0.8, ps)} fill="#ffffff" />
              <circle cx={px - rx * 0.24} cy={py + ry * 0.3} r={rx * 0.11} fill="#ffffff" />
              {lid > 0.01 && (
                <g transform={`rotate(${tilt} ${x} ${y})`}>
                  <rect x={x - rx * 2} y={y - ry * 2} width={rx * 4} height={lidY - (y - ry * 2)} fill={C.fur} />
                  <line x1={x - rx * 2} y1={lidY} x2={x + rx * 2} y2={lidY} stroke={C.line} strokeWidth={5} />
                </g>
              )}
            </g>
            <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke={C.line} strokeWidth={5} />
          </g>
        );
      })}
      {g.brows.map((b, i) => {
        const rot = (e.brow?.rot ?? 0) * -b.side;
        const dy = e.brow?.dy ?? 0;
        return (
          <path
            key={i}
            transform={`translate(0 ${dy}) rotate(${rot} ${b.x} ${b.y})`}
            d={`M ${b.x - 16} ${b.y + 4} Q ${b.x} ${b.y - 7} ${b.x + 16} ${b.y + 4}`}
            fill="none"
            stroke={C.line}
            strokeWidth={8}
            strokeLinecap="round"
          />
        );
      })}
      {e.tear && g.eyes[0] && (
        <path d={`M ${g.eyes[g.eyes.length - 1].x + 14} ${g.eyes[0].y + 26} q 7 12 0 19 q -9 -5 0 -19 Z`} fill="#bfe9ff" stroke="#6fb8e0" strokeWidth={2.5} />
      )}
    </g>
  );
};

// ------------------------------------------------------------------ the mouse
export const Milo: React.FC<MiloProps> = ({ s = 1, view = "front", flip = false, expr = "neutral", t = 0.5, talk = 0, look, armL = 0, armR = 0, walk, run, headTilt = 0, tuck = 0, seed = 9 }) => {
  const id = useId().replace(/:/g, "");
  const e: Expr = { ...(EXPRS[expr] as Expr), ...(look ? { look } : {}) };
  const shut = blink(t, seed) < 0.3;
  const breath = Math.sin(t * 2.8) * 3;
  const tailSw = Math.sin(t * 2.4) * 10;
  const moving = walk !== undefined || run !== undefined;
  const fast = run !== undefined;
  const ph = moving ? (fast ? run! * Math.PI * 2 * 3 : walk! * Math.PI * 2 * 1.8) : 0;
  const swing = moving ? Math.sin(ph) * (fast ? 38 : 24) : 0;
  const bob = moving ? -Math.abs(Math.sin(ph)) * (fast ? 16 : 8) : 0;
  const k = (MILO_H / U) * s;

  let body: React.ReactNode;
  if (view === "front") {
    const lift = (m: number) => (moving ? Math.max(0, Math.sin(ph) * m) * (fast ? 34 : 20) : 0) + tuck * 46;
    const leg = (m: -1 | 1) => {
      const fy = -12 - lift(m);
      return (
        <g key={`l${m}`}>
          <Limb d={`M ${m * 26} -70 L ${m * 30} ${fy}`} w={36} fill={m === -1 ? C.furDark : C.fur} />
          <ellipse cx={m * 38} cy={fy + 2} rx={27} ry={13} fill={C.skin} stroke={C.line} strokeWidth={LW * 0.8} />
          <path d={`M ${m * 38 - 8} ${fy + 4} l 0 7 M ${m * 38 + 6} ${fy + 4} l 0 7`} stroke={C.line} strokeWidth={3} strokeLinecap="round" />
        </g>
      );
    };
    const arm = (m: -1 | 1, deg: number) => {
      const sh: [number, number] = [m * 36, -160];
      const a = ((18 + deg) * Math.PI) / 180;
      const len = 74;
      const hx = sh[0] + m * Math.sin(a) * len;
      const hy = sh[1] + Math.cos(a) * len;
      const ex = sh[0] + m * Math.sin(a) * len * 0.55 + m * 6;
      const ey = sh[1] + Math.cos(a) * len * 0.55;
      return (
        <g key={`a${m}`}>
          <Limb d={`M ${sh[0]} ${sh[1]} Q ${ex} ${ey} ${hx} ${hy}`} w={26} />
          <circle cx={hx} cy={hy} r={16} fill={C.skin} stroke={C.line} strokeWidth={LW * 0.8} />
          <path d={`M ${hx - m * 4} ${hy + 6} l ${-m * 3} 8 M ${hx + m * 6} ${hy + 4} l ${m * 2} 8`} stroke={C.line} strokeWidth={3} strokeLinecap="round" />
          <circle cx={sh[0]} cy={sh[1]} r={11} fill={C.fur} />
        </g>
      );
    };
    const sw = moving ? Math.sin(ph) * 14 : 0;
    const geo: FaceGeo = {
      eyes: [
        { x: -38, y: -282, rx: 24, ry: 27, side: -1 },
        { x: 38, y: -282, rx: 24, ry: 27, side: 1 },
      ],
      brows: [
        { x: -40, y: -326, side: -1 },
        { x: 40, y: -326, side: 1 },
      ],
      mouth: [0, -230],
      mw: 44,
      nose: [0, -248],
    };
    body = (
      <g transform={`translate(0 ${bob})`}>
        <Limb d={`M -30 -62 C -110 -40 ${-150 + tailSw} -90 ${-130 + tailSw} -150 C ${-120 + tailSw} -180 ${-90 + tailSw} -176 ${-96 + tailSw} -150`} w={10} fill={C.tail} />
        {leg(-1)}
        {leg(1)}
        <g transform={`translate(0 ${-breath * 0.4})`}>
          <path d={ell(0, -112, 64, 72)} fill={C.fur} stroke={C.line} strokeWidth={LW} />
          <path d={ell(0, -102, 40, 50)} fill={C.cream} />
          {arm(-1, armL + sw)}
          {arm(1, armR - sw)}
        </g>
        <g transform={`translate(0 ${-breath}) rotate(${headTilt} 0 -186)`}>
          <Merged
            shapes={[
              { d: ell(-80, -350, 62, 62), fill: C.fur },
              { d: ell(80, -350, 62, 62), fill: C.fur },
              { d: ell(0, -268, 102, 90), fill: C.fur },
            ]}
          />
          <path d={ell(-78, -348, 42, 42)} fill={C.earIn} />
          <path d={ell(78, -348, 42, 42)} fill={C.earIn} />
          <path d={`M -96 -250 C -92 -206 -46 -184 0 -184 C 46 -184 92 -206 96 -250 C 70 -238 40 -234 0 -236 C -40 -234 -70 -238 -96 -250 Z`} fill={C.cream} />
          <path d={`M -64 -330 C -40 -352 40 -352 64 -330`} fill="none" stroke={C.furLight} strokeWidth={10} strokeLinecap="round" opacity={0.6} />
          <Face g={geo} e={e} shut={shut} talk={talk} id={id} />
        </g>
      </g>
    );
  } else {
    const leg = (m: -1 | 1) => {
      const a = (m === 1 ? swing : -swing) - tuck * 40;
      const hip: [number, number] = [m === 1 ? 14 : -18, -72];
      const r = (a * Math.PI) / 180;
      const fx = hip[0] + Math.sin(r) * 58;
      const fy = hip[1] + Math.cos(r) * 58;
      return (
        <g key={`l${m}`}>
          <Limb d={`M ${hip[0]} ${hip[1]} L ${fx} ${fy}`} w={34} fill={m === -1 ? C.furDark : C.fur} />
          <ellipse cx={fx + 14} cy={fy + 2} rx={26} ry={12} fill={C.skin} stroke={C.line} strokeWidth={LW * 0.8} transform={`rotate(${-a * 0.5} ${fx} ${fy})`} />
        </g>
      );
    };
    const armDeg = (moving ? -swing * 0.8 : 0) + armL;
    const ar = ((20 + armDeg) * Math.PI) / 180;
    const sh: [number, number] = [18, -152];
    const hx = sh[0] + Math.sin(ar) * 62;
    const hy = sh[1] + Math.cos(ar) * 62;
    const lean = fast ? 10 : moving ? 3 : 0;
    const geo: FaceGeo = {
      eyes: [{ x: 64, y: -286, rx: 25, ry: 29, side: 1 }],
      brows: [{ x: 64, y: -332, side: 1 }],
      mouth: [112, -218],
      mw: 34,
      nose: [148, -250],
    };
    body = (
      <g transform={`translate(0 ${bob}) rotate(${lean} 0 0)`}>
        <Limb d={`M -50 -78 C -130 -60 ${-170 + tailSw} -110 ${-150 + tailSw} -170 C ${-140 + tailSw} -200 ${-108 + tailSw} -196 ${-114 + tailSw} -170`} w={10} fill={C.tail} />
        {leg(-1)}
        <g transform={`translate(0 ${-breath * 0.4})`}>
          <path d={ell(0, -112, 62, 72)} fill={C.fur} stroke={C.line} strokeWidth={LW} />
          <path d={`M 20 -168 C 58 -150 64 -80 30 -48 C 24 -80 22 -130 20 -168 Z`} fill={C.cream} />
        </g>
        {leg(1)}
        <g transform={`translate(0 ${-breath}) rotate(${headTilt} 10 -186)`}>
          {/* far ear peeks out behind */}
          <path d={ell(-62, -334, 46, 50)} fill={C.furDark} stroke={C.line} strokeWidth={LW} />
          <path d={ell(-62, -334, 28, 32)} fill={C.earIn} opacity={0.8} />
          {/* head + snout + near ear: one outline */}
          <Merged
            shapes={[
              { d: ell(12, -270, 96, 88), fill: C.fur },
              { d: `M 70 -290 C 112 -296 150 -274 152 -246 C 154 -222 130 -206 96 -208 L 70 -214 Z`, fill: C.fur },
              { d: ell(-4, -366, 58, 58), fill: C.fur },
            ]}
          />
          <path d={ell(-4, -366, 38, 38)} fill={C.earIn} />
          <path d={`M -40 -232 C -10 -196 80 -184 132 -206 C 146 -214 150 -226 146 -236 C 120 -230 90 -232 60 -238 C 20 -238 -14 -236 -40 -232 Z`} fill={C.cream} />
          <Face g={geo} e={e} shut={shut} talk={talk} id={id} />
        </g>
        <Limb d={`M ${sh[0]} ${sh[1]} L ${hx} ${hy}`} w={24} />
        <circle cx={hx} cy={hy} r={15} fill={C.skin} stroke={C.line} strokeWidth={LW * 0.8} />
        <circle cx={sh[0]} cy={sh[1]} r={10} fill={C.fur} />
      </g>
    );
  }
  return (
    <g filter="url(#lm-pop)">
      <g transform={`scale(${(flip ? -1 : 1) * k} ${k})`}>{body}</g>
    </g>
  );
};
