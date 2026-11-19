// Leo the Lion (Story 10): traced from the user's own reference sheet
// (Stories/10 TheTinyMouseWhoSavedtheKing/media/images/charRef/char1.png: front view + side view) — the drawing is the
// user's art, vectorised part by part (src/characters/traced/leo-*.json). s = 1 → LEO_H px tall, origin at the feet.
import React from "react";
import front from "../traced/leo-front.json";
import side from "../traced/leo-side.json";
import { blink } from "../theme";
import { EXPRS, type ExprName } from "../exprs";
import { FaceOverlay, RigView, type FaceSpec, type TracedView } from "../rig";

export const LEO_H = 700;

const LINE = "#40150e";
const BASE = { face: "#fba637", muzzle: "#ffcf83", line: LINE, white: "#fef0cd", iris: "#cd6c0b", pupil: "#481c11", brow: "#85401f", tongue: "#f27a7a", inside: "#7a1f14" };
const FRONT_FACE: FaceSpec = {
  ...BASE,
  eyes: [
    { c: [375, 385], rx: 40, ry: 38, iris: [384, 389], ir: 32, pr: 20, hl: [398, 377], hr: 8, lidR: [53, 50] },
    { c: [596, 385], rx: 40, ry: 38, iris: [584, 389], ir: 32, pr: 20, hl: [598, 377], hr: 8, lidR: [53, 50] },
  ],
  brows: [
    { c: [378, 298], w: 88, h: 22, patch: [58, 33] },
    { c: [595, 298], w: 88, h: 22, patch: [58, 33] },
  ],
  mouth: { c: [487, 548], w: 150, patch: [102, 31], top: 532 },
  nose: [487, 508],
  lw: 6.5,
};
const SIDE_FACE: FaceSpec = {
  ...BASE,
  eyes: [{ c: [222, 385], rx: 36, ry: 40, iris: [200, 384], ir: 21, iry: 30, pr: 13, hl: [203, 375], hr: 7, lidR: [47, 51] }],
  brows: [{ c: [223, 296], w: 90, h: 22, patch: [58, 31] }],
  mouth: { c: [95, 547], w: 120, patch: [74, 26], top: 538, side: true },
  nose: [40, 505],
  lw: 6.5,
};
// feet origin + height in each traced view
const FRONT_O = { x: 487, y: 1568, h: 1538 };
const SIDE_O = { x: 330, y: 1566, h: 1536 };
const HIP_Y = 1240;
const SIT_K = 0.42;

// ---- lying down (user, 2026-11-13: "Leo sleeping standing"): the traced head resting low, on a drawn lying body
// in Leo's own colours and line, front paws in front of the mane, hind legs folded at the sides, tail curled.
const LIE_DY = 600; // the head drops this far (front-view units)
const LC = { fur: "#fba637", shade: "#e48d28", light: "#ffcf83", line: "#792a03", tuft: "#7d3a1a" };
const LLW = 11;
const lell = (cx: number, cy: number, rx: number, ry: number) => `M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;
const LMerged: React.FC<{ shapes: { d: string; fill: string }[] }> = ({ shapes }) => (
  <>
    <g fill="none" stroke={LC.line} strokeWidth={LLW * 2} strokeLinejoin="round">
      {shapes.map((x, i) => <path key={i} d={x.d} />)}
    </g>
    {shapes.map((x, i) => <path key={i} d={x.d} fill={x.fill} />)}
  </>
);
const Toes: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <path d={`M ${x - 26} ${y - 2} l 0 26 M ${x} ${y - 6} l 0 30 M ${x + 26} ${y - 2} l 0 26`} stroke={LC.line} strokeWidth={7} strokeLinecap="round" />
);
/** Points on the lying Leo in front-view units (convert: world = pos + (p - FRONT_O) * k). */
export const LEO_LIE = { nose: [487, 1108], face: [487, 1020], maneTop: [487, 640], pawL: [374, 1478], pawR: [600, 1478], earL: [358, 830], earR: [616, 830] } as const;
/** World position of a lying-Leo point, for Leo drawn at (x, y) with scale s (front view, not flipped). */
export const leoLieAt = (pt: readonly number[], x: number, y: number, s = 1): [number, number] => {
  const k = (LEO_H / FRONT_O.h) * s;
  return [x + (pt[0] - FRONT_O.x) * k, y + (pt[1] - FRONT_O.y) * k];
};

export type LeoProps = {
  s?: number;
  view?: "front" | "side";
  /** side view faces LEFT as drawn; flip to face right */
  flip?: boolean;
  expr?: ExprName;
  t?: number;
  talk?: number;
  look?: [number, number];
  /** front: raise each arm outward (deg); side: swing the arm forward (+) */
  armL?: number;
  armR?: number;
  /** walking: seconds into the walk */
  walk?: number;
  headTilt?: number;
  /** front view: sitting on the ground (legs foreshortened towards the camera) */
  sit?: boolean;
  /** lying down (sleeping / resting): armR slides the right paw out sideways (paw down beside Milo) */
  lie?: boolean;
  /** lying: lift the head (0 resting on the paws … 1 raised, awake) */
  headUp?: number;
  /** 0..1 shake (struggling, laughing) */
  shake?: number;
  seed?: number;
};

export const Leo: React.FC<LeoProps> = ({ s = 1, view = "front", flip = false, expr = "neutral", t = 0.5, talk = 0, look, armL = 0, armR = 0, walk, headTilt = 0, shake = 0, sit = false, lie = false, headUp = 0, seed = 3 }) => {
  const E = { ...EXPRS[expr], ...(look ? { look } : {}) };
  const shut = blink(t, seed) < 0.3;
  const breath = Math.sin(t * 2.2) * 0.008;
  const tail = Math.sin(t * 1.6) * 7;
  const wob = shake ? Math.sin(t * 26) * 3 * shake : 0;
  const ph = walk !== undefined ? walk * Math.PI * 2 * 1.1 : 0;
  const isWalk = walk !== undefined;
  const O = view === "front" ? FRONT_O : SIDE_O;
  const k = (LEO_H / O.h) * s;
  let rig: React.ReactNode;
  if (lie) {
    const b = Math.sin(t * (expr === "sleep" ? 1.5 : 2.2)) * (expr === "sleep" ? 10 : 4);
    const tw = Math.sin(t * 1.3) * 6;
    const slide = armR * 2.2;
    const hdy = LIE_DY - headUp * 90 - b * 0.6;
    rig = (
      <g>
        {/* back: body loaf + folded hind legs */}
        <g transform={`translate(0 ${-b * 0.5})`}>
          <LMerged
            shapes={[
              { d: lell(487, 1380, 400, 200), fill: LC.fur },
              { d: lell(168, 1452, 142, 122), fill: LC.fur },
              { d: lell(806, 1452, 142, 122), fill: LC.fur },
              { d: lell(118, 1540, 86, 32), fill: LC.fur },
              { d: lell(856, 1540, 86, 32), fill: LC.fur },
            ]}
          />
          <path d="M 200 1500 C 300 1540 674 1540 774 1500" fill="none" stroke={LC.shade} strokeWidth={26} strokeLinecap="round" opacity={0.6} />
          <path d="M 140 1384 C 120 1420 118 1470 134 1500 M 834 1384 C 854 1420 856 1470 840 1500" fill="none" stroke={LC.line} strokeWidth={7} strokeLinecap="round" opacity={0.8} />
          <Toes x={92} y={1530} />
          <Toes x={882} y={1530} />
        </g>
        {/* tail curled along the ground at the right */}
        <path d={`M 880 1500 C 960 1545 1010 ${1500 + tw} 990 ${1440 + tw}`} fill="none" stroke={LC.line} strokeWidth={30 + LLW * 2} strokeLinecap="round" />
        <path d={`M 880 1500 C 960 1545 1010 ${1500 + tw} 990 ${1440 + tw}`} fill="none" stroke={LC.fur} strokeWidth={30} strokeLinecap="round" />
        <path transform={`translate(990 ${1440 + tw}) rotate(-20)`} d="M 0 0 C 30 -10 48 -44 36 -84 C 28 -64 16 -62 8 -76 C 4 -56 -6 -50 -16 -66 C -28 -36 -24 -10 0 0 Z" fill={LC.tuft} stroke={LC.line} strokeWidth={8} strokeLinejoin="round" />
        {/* the traced head, resting low */}
        <RigView
          view={front as TracedView}
          order={["head"]}
          pose={{ head: { rot: headTilt + wob, dy: hdy } }}
          over={{ head: <FaceOverlay spec={FRONT_FACE} expr={E} blinkShut={shut} talk={talk} /> }}
        />
        {/* front legs + big paws in front of the mane */}
        <LMerged
          shapes={[
            { d: "M 300 1440 C 296 1400 330 1380 372 1380 C 414 1380 446 1400 444 1440 L 448 1520 L 302 1520 Z", fill: LC.fur },
            { d: lell(374, 1522, 98, 48), fill: LC.fur },
            { d: `M ${530 + slide} 1440 C ${528 + slide} 1400 ${560 + slide} 1380 ${602 + slide} 1380 C ${644 + slide} 1380 ${676 + slide} 1400 ${674 + slide} 1440 L ${672 + slide} 1520 L ${526 + slide} 1520 Z`, fill: LC.fur },
            { d: lell(600 + slide, 1522, 98, 48), fill: LC.fur },
          ]}
        />
        <path d={`M 326 1430 C 322 1460 324 1490 330 1506 M ${556 + slide} 1430 C ${552 + slide} 1460 ${554 + slide} 1490 ${560 + slide} 1506`} fill="none" stroke={LC.light} strokeWidth={16} strokeLinecap="round" opacity={0.8} />
        <Toes x={374} y={1526} />
        <Toes x={600 + slide} y={1526} />
      </g>
    );
  } else if (view === "front") {
    // sitting: legs shortened about the hip (feet stay on the ground), everything above drops by the difference
    const SD = sit ? (FRONT_O.y - HIP_Y) * (1 - SIT_K) : 0;
    const lift = (v: number) => (isWalk ? -Math.max(0, v) * 34 : 0);
    const bob = isWalk ? -Math.abs(Math.sin(ph)) * 10 : 0;
    const sw = isWalk ? Math.sin(ph) * 6 : 0;
    rig = (
      <g transform={`translate(0 ${bob})`}>
        <RigView
          view={front as TracedView}
          pose={{
            tail: { rot: tail, dy: SD },
            legL: { dy: lift(Math.sin(ph)) - bob + SD, sy: sit ? SIT_K : undefined },
            legR: { dy: lift(-Math.sin(ph)) - bob + SD, sy: sit ? SIT_K : undefined },
            body: { sy: 1 + breath, rot: wob * 0.4, dy: SD },
            armL: { rot: armL + sw + wob, dy: -breath * 300 + SD },
            armR: { rot: -armR + sw - wob, dy: -breath * 300 + SD },
            head: { rot: headTilt + wob, dy: -breath * 500 + SD },
          }}
          showSides={[Math.abs(armL + sw + wob) > 6 ? "armL" : "", Math.abs(armR - sw + wob) > 6 ? "armR" : ""]}
          over={{ head: <FaceOverlay spec={FRONT_FACE} expr={E} blinkShut={shut} talk={talk} /> }}
        />
      </g>
    );
  } else {
    const a = isWalk ? Math.sin(ph) * 10 : 0;
    const bob = isWalk ? -Math.abs(Math.sin(ph)) * 10 : 0;
    rig = (
      <g transform={`translate(0 ${bob})`}>
        <RigView
          view={side as TracedView}
          pose={{
            tail: { rot: tail },
            legB: { dy: -Math.max(0, -a) * 2.6 - bob },
            legF: { dy: -Math.max(0, a) * 2.6 - bob },
            body: { sy: 1 + breath, rot: wob * 0.4 },
            arm: { rot: -a * 0.3 - armL + wob, dy: -breath * 300 },
            head: { rot: headTilt + wob, dy: -breath * 500 },
          }}
          over={{ head: <FaceOverlay spec={SIDE_FACE} expr={E} blinkShut={shut} talk={talk} side /> }}
        />
      </g>
    );
  }
  return (
    <g filter="url(#lm-pop)">
      <g transform={`scale(${(flip ? -1 : 1) * k} ${k}) translate(${-O.x} ${-O.y})`}>{rig}</g>
    </g>
  );
};
