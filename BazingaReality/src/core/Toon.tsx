// Shared adult Toon figure (core). Started as a copy of src/GoQuiet/lib/Toon.tsx (Story 05); new stories import from here.
// Story 06 changes (user, 2026-10-17): real hands (palm + 4 separate fingers + thumb), long hair as two side locks drawn
// behind the neck (the neck always shows; no hood/hijab look), optional blush + sweat.
// Story 05 copy of Story 04's Toon (src/WhyIgnoring/lib/Toon.tsx stays unchanged for that finished film).
// Changes for Story 05 (user, 2026-10-16): real hands with fingers + thumb (no round balls), a proper seated pose
// (thighs forward, knees bent, shins down; a lap for dresses), a visible neck, and a chin-only beard.
// Story 04 character style: adult stick figures (25+ audience), thin outlines.
// Adult proportions (~4 heads tall), small dot eyes + eyebrows, a hint of a nose, no kid blush.
// Women: fitted dress with a waist (or a lab coat over it); men: collared shirt + trousers.
// Arms are slim outlined tubes that come out from UNDER a sleeve cap, so the shoulder joint never shows,
// and they are drawn in front of the body so both arms stay visible in every pose.
// Same pose API as ExtremeWealth/lib/Figure: feet at (x, y); arm angles in degrees from straight down,
// positive = outward; walkPhase; sitting; facing; expressions; leftItem/rightItem.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { Expression } from "../ExtremeWealth/lib/Figure";
import { INK, WHITE } from "../ExtremeWealth/lib/theme";

// Story 09 (user, 2026-10-29: "every character has similar hair … give some funny looking hair styles"): spiky, curly,
// bald (side tufts only), swoop (side-swept fringe), messy (tousled tufts), curlybob (women: curls to the ears),
// bangs (women: bob + straight fringe). The first quiff/afro drafts were rejected ("these look ugly") and removed.
// New branches only — the old styles draw exactly as before.
export type HairStyle = "long" | "bob" | "bun" | "lowpony" | "short" | "none" | "spiky" | "curly" | "bald" | "swoop" | "messy" | "curlybob" | "bangs";

export interface ToonProps {
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
  /** "dress" (fitted, knee length), "tunic" (Stone Age, zig-zag hem), "shirt" (collared shirt + trousers). */
  /** "hoodie" (Story 13): the shirt shape with a ribbed round neckline, no collar or buttons. */
  readonly body?: "dress" | "tunic" | "shirt" | "hide" | "hoodie";
  readonly color?: string;
  readonly trousers?: string;
  readonly shoes?: string;
  readonly labcoat?: boolean;
  readonly apron?: string;
  readonly hair?: HairStyle;
  readonly hairColor?: string;
  /** Small hair clip colour (Maya). */
  readonly clip?: string;
  /** Stud earrings colour. */
  readonly earrings?: string;
  readonly beard?: boolean;
  /** "chin" (default, unchanged) or "full" (Story 17.2, user 2026-12-21 "fix ethan beard"): sideburns that join the hair,
   *  a jaw-hugging short beard with skin left round the mouth, and a small moustache. */
  readonly beardStyle?: "chin" | "full";
  readonly glasses?: boolean;
  readonly cap?: string;
  readonly expression?: Expression;
  readonly leftArm?: number;
  readonly rightArm?: number;
  readonly crossedArms?: boolean;
  /** Hold an item (e.g. a phone) in front of the chest with both hands; the eyes look down at it. Origin = between the hands. */
  readonly hold?: React.ReactNode;
  /** Half-distance between the hands for `hold` (default 16, a phone). Wider (e.g. 74) grips a newspaper at its sides. */
  readonly holdSpan?: number;
  readonly walkPhase?: number;
  readonly sitting?: boolean;
  readonly facing?: 1 | -1;
  readonly blinkOffset?: number;
  readonly rightItem?: React.ReactNode;
  readonly leftItem?: React.ReactNode;
  readonly opacity?: number;
  /** 0–1: warm red blush on cheeks, neck and ears (embarrassment). Optional, default off. */
  readonly blush?: number;
  /** Number of sweat drops at the temples (0–3). Optional, default 0. */
  readonly sweat?: number;
  /** Story 09 (user, 2026-10-29: "change the face shape a little bit char to char"): round (default, unchanged),
   *  oval (a little taller), wide (a little wider), square (rounded box). Same size, so hair and hats still fit. */
  readonly headShape?: "round" | "oval" | "wide" | "square";
}

// A hand with a palm, four separate fingers and a thumb. Origin = wrist; it points along `dir` (degrees, 0 = straight down,
// positive = toward +x). `side` puts the thumb on the outside. `k` scales it (1 ≈ an adult hand).
// Each finger is its own outlined capsule (pinky first, so every finger edge shows); the palm fill then hides the finger
// roots so the knuckles read as one smooth hand. The thumb is tucked back behind the palm (user, 2026-10-17: not sticking out).
const FINGERS: readonly (readonly [number, number, number, number])[] = [
  // [root x, root y, tip x, tip y]  pinky → index (the index is next to the thumb at +x)
  [-6.6, 9, -8.4, 19.2],
  [-2.3, 10, -3.0, 22.6],
  [2.0, 10, 2.3, 23.6],
  [6.2, 9, 7.6, 21.4],
];
export const Hand: React.FC<{ readonly x: number; readonly y: number; readonly dir: number; readonly side: 1 | -1; readonly k?: number; readonly sw: number; readonly fill?: string }> = ({
  x,
  y,
  dir,
  side,
  k = 1,
  sw,
  fill = WHITE,
}) => {
  const w = sw / k;
  const FW = 3.9; // finger width
  const cap = (d: string, width: number, key: string) => (
    <g key={key}>
      <path d={d} stroke={INK} strokeWidth={width + 2 * w} strokeLinecap="round" fill="none" />
      <path d={d} stroke={fill} strokeWidth={width} strokeLinecap="round" fill="none" />
    </g>
  );
  const palm = "M -7.4 -1 L 7.4 -1 Q 9.6 4 9.3 10.4 Q 0 12.6 -9.3 10.4 Q -9.4 4 -7.4 -1 Z";
  return (
    <g transform={`translate(${x} ${y}) rotate(${-dir}) scale(${-side * 1} 1) scale(${k})`} strokeLinejoin="round">
      {/* thumb first, tucked back along the index side: the palm covers its root, only the end shows */}
      {cap("M 5.8 3 Q 8.8 7.5 9.6 12.8", 4.2, "thumb")}
      <path d={palm} fill={fill} stroke={INK} strokeWidth={w} />
      {FINGERS.map(([ax, ay, bx, by], i) => cap(`M ${ax} ${ay} L ${bx} ${by}`, FW, `f${i}`))}
      <path d={palm} fill={fill} stroke="none" transform="translate(0 -0.6)" />
      <path d="M -7.4 -1 Q -9.4 4 -9.3 9.6" fill="none" stroke={INK} strokeWidth={w} />
    </g>
  );
};
const dirOf = (ax: number, ay: number, bx: number, by: number) => (Math.atan2(bx - ax, by - ay) * 180) / Math.PI;

const HEAD_Y = -318;
const HEAD_R = 44;
const ARM = 112;

// Chin beard that follows the jaw of each head shape (Story 11, user 2026-11-12: "beard not matching face jaw line").
// "round" is the original path, unchanged, so earlier films draw exactly as before.
const beardPath = (shape: "round" | "oval" | "wide" | "square") => {
  if (shape === "round")
    return `M ${-HEAD_R + 6} ${HEAD_Y + 18} Q ${-HEAD_R + 14} ${HEAD_Y + HEAD_R + 2} 0 ${HEAD_Y + HEAD_R + 4} Q ${HEAD_R - 14} ${HEAD_Y + HEAD_R + 2} ${HEAD_R - 6} ${HEAD_Y + 18} Q ${HEAD_R - 16} ${HEAD_Y + 32} 0 ${HEAD_Y + 33} Q ${-HEAD_R + 16} ${HEAD_Y + 32} ${-HEAD_R + 6} ${HEAD_Y + 18} Z`;
  // face outline (must match the head drawing below)
  const [cy, rx, ry] = shape === "oval" ? [HEAD_Y + 2, HEAD_R - 5, HEAD_R + 4] : shape === "wide" ? [HEAD_Y + 1, HEAD_R + 5, HEAD_R - 3] : [HEAD_Y + 1, HEAD_R - 2, HEAD_R + 1];
  const y0 = HEAD_Y + 18; // starts at the cheeks, below the ears
  const inner = cy + ry * 0.74; // under the mouth
  if (shape === "square") {
    const w = rx + 2;
    const b = cy + ry + 3;
    return `M ${-w} ${y0} L ${-w} ${b - 20} Q ${-w} ${b} ${-w + 20} ${b} L ${w - 20} ${b} Q ${w} ${b} ${w} ${b - 20} L ${w} ${y0} Q ${w - 12} ${inner} 0 ${inner + 1} Q ${-w + 12} ${inner} ${-w} ${y0} Z`;
  }
  const ox = rx + 2;
  const oy = ry + 3;
  const x0 = ox * Math.sqrt(Math.max(0, 1 - ((y0 - cy) / oy) ** 2));
  return `M ${-x0} ${y0} A ${ox} ${oy} 0 0 0 ${x0} ${y0} Q ${x0 * 0.6} ${inner} 0 ${inner + 1} Q ${-x0 * 0.6} ${inner} ${-x0} ${y0} Z`;
};
// Short full beard (beardStyle "full"): outer edge just outside the jaw, sideburns from ear level, inner edge leaves the
// cheeks and the mouth in skin. Ellipse heads only (square falls back to the chin beard).
const fullBeardPath = (shape: "round" | "oval" | "wide" | "square") => {
  const [cy, rx, ry] = shape === "oval" ? [HEAD_Y + 2, HEAD_R - 5, HEAD_R + 4] : shape === "wide" ? [HEAD_Y + 1, HEAD_R + 5, HEAD_R - 3] : [HEAD_Y, HEAD_R, HEAD_R];
  const ox = rx + 1;
  const oy = ry + 2;
  const ys = cy - 6; // sideburn top, level with the eyes' bottom, under the hair
  const xs = ox * Math.sqrt(1 - ((ys - cy) / oy) ** 2);
  const sb = 10; // sideburn width
  const ib = cy + ry * 0.8; // inner edge under the mouth
  return `M ${-xs} ${ys} A ${ox} ${oy} 0 1 0 ${xs} ${ys} L ${xs - sb} ${ys} L ${xs - sb - 1} ${cy + 12} Q ${xs - sb - 4} ${ib} 0 ${ib} Q ${-(xs - sb - 4)} ${ib} ${-(xs - sb - 1)} ${cy + 12} L ${-(xs - sb)} ${ys} Z`;
};
const SKIN = WHITE;

// Mouths around the head centre (small, adult).
const MOUTHS: Record<Exclude<Expression, "shock" | "grin">, string> = {
  asleep: "M -8 22 Q 0 25 8 22",
  blissful: "M -13 18 Q 0 30 13 18",
  neutral: "M -9 22 L 9 22",
  happy: "M -13 18 Q 0 30 13 18",
  sad: "M -11 27 Q 0 18 11 27",
  angry: "M -11 26 Q 0 19 11 26",
  smug: "M -12 21 Q 4 27 14 16",
  worried: "M -11 24 Q -5 20 0 24 Q 5 28 11 24",
};
// Eyebrows per expression: [inner y offset, outer y offset] relative to the brow line.
const BROWS: Record<Expression, readonly [number, number]> = {
  neutral: [0, 0],
  happy: [-2, 0],
  grin: [-3, 0],
  sad: [-5, 3],
  worried: [-6, 2],
  angry: [5, -3],
  shock: [-6, -6],
  smug: [2, -2],
  asleep: [0, 0],
  blissful: [-2, 0],
};

export const Toon: React.FC<ToonProps> = ({
  x,
  y,
  scale = 1.5,
  body = "dress",
  color = "#e07a5f",
  trousers = "#3d405b",
  shoes,
  labcoat = false,
  apron,
  hair = "long",
  hairColor = "#3b2a20",
  clip,
  earrings,
  beard = false,
  beardStyle = "chin",
  glasses = false,
  cap,
  expression = "neutral",
  leftArm = 12,
  rightArm = 12,
  crossedArms = false,
  hold,
  holdSpan = 16,
  walkPhase,
  sitting = false,
  facing = 1,
  blinkOffset = 0,
  rightItem,
  leftItem,
  opacity = 1,
  blush = 0,
  sweat = 0,
  headShape = "round",
}) => {
  const frame = useCurrentFrame();
  if (scale < 0.01 || opacity <= 0) return null;
  // Thin outline: ~2.2 px on screen whatever the scale.
  const sw = 2.2 / scale;
  const thin = 1.6 / scale;
  const isDress = body === "dress" || body === "tunic";
  const shoeColor = shoes ?? (isDress ? "#3d405b" : "#4a3b33");
  const walking = walkPhase !== undefined;
  const swing = walking ? Math.sin(walkPhase) : 0;
  const bob = (walking ? -Math.abs(Math.sin(walkPhase)) * 5 : 0) + (sitting ? 70 : 0);
  const es = hold ? facing * 1.5 : facing * 4;
  const eyeDy = hold ? 4 : 0;
  const blinking = (frame + blinkOffset) % 97 < 4;
  const coat = labcoat ? WHITE : color;

  const tube = (d: string, w: number, fill: string) => (
    <>
      <path d={d} strokeWidth={w + 2 * sw} />
      <path d={d} stroke={fill} strokeWidth={w} />
    </>
  );

  // ---- legs ----
  const hipY = isDress ? -112 : -168;
  const legW = isDress ? 10 : 22;
  const legFill = isDress ? SKIN : trousers;
  // seated dress: the torso, then the skirt folds over the lap to the knees (drawn mirrored for facing -1)
  const lapDress =
    "M -24 -264 Q 0 -270 24 -264 L 32 -250 L 24 -200 L 34 -176 L 104 -172 Q 114 -158 104 -146 L -44 -146 Q -52 -170 -24 -200 L -32 -250 Z";
  // Seated: thighs forward (the way the figure faces), knees bent, shins straight down. Seat height = -SEAT.
  const SEAT = 98;
  const kneeX = facing * 74;
  const legs: string[] = sitting
    ? [-1, 1].map((s) => `M ${s * 12} ${-SEAT} L ${kneeX + s * 9} ${-SEAT + 4} L ${kneeX + s * 9 + facing * 2} -8`)
    : walking
      ? [swing * 0.38 + 0.08, -swing * 0.38 - 0.08].map((a, i) => `M ${(i ? 1 : -1) * 6} ${hipY + bob} L ${Math.sin(a) * (-hipY - 8)} -8`)
      : [-1, 1].map((s) => (isDress ? `M ${s * 14} ${hipY} L ${s * 17} -8` : `M ${s * 15} ${hipY} L ${s * 27} -8`));
  const footOf = (d: string) => {
    const m = d.match(/L (-?[\d.]+) (-?[\d.]+)$/);
    return m ? [parseFloat(m[1]), parseFloat(m[2])] : [0, 0];
  };

  // ---- arms ----
  const shoulderX = isDress ? 26 : 34;
  const armW = isDress ? 9 : 15;
  const armFill = isDress ? SKIN : coat;
  const hk = isDress ? 0.95 : 1.15; // hand size
  const arm = (side: 1 | -1, angle: number) => {
    // never let an arm hide inside the body outline
    const ang = Math.max(angle, isDress ? 10 : 8);
    const a = ((ang + (walking ? side * swing * 14 : 0)) * Math.PI) / 180;
    const sx = side * shoulderX;
    const sy = -252;
    return { sx, sy, hx: sx + side * Math.sin(a) * ARM, hy: sy + Math.cos(a) * ARM };
  };
  const L = arm(-1, leftArm);
  const R = arm(1, rightArm);

  // ---- clothes ----
  const dressPath =
    body === "tunic"
      ? "M -24 -264 Q 0 -270 24 -264 L 32 -250 L 24 -200 L 56 -118 L 42 -106 L 28 -118 L 14 -106 L 0 -118 L -14 -106 L -28 -118 L -42 -106 L -56 -118 L -24 -200 L -32 -250 Z"
      : "M -24 -264 Q 0 -270 24 -264 L 32 -250 L 24 -200 L 58 -112 Q 0 -100 -58 -112 L -24 -200 L -32 -250 Z";
  const shirtPath = "M -26 -266 Q 0 -272 26 -266 L 40 -254 L 36 -168 Q 0 -162 -36 -168 L -40 -254 Z";
  const capPath = (s: number) =>
    isDress
      ? `M ${s * 14} -266 Q ${s * 36} -270 ${s * 38} -246 Q ${s * 34} -236 ${s * 22} -240 Z`
      : `M ${s * 18} -268 Q ${s * 44} -268 ${s * 46} -242 Q ${s * 40} -230 ${s * 28} -236 Z`;

  const hairBack =
    hair === "long" ? (
      <path d={`M ${-HEAD_R - 6} ${HEAD_Y} Q ${-HEAD_R - 12} ${HEAD_Y - 58} 0 ${HEAD_Y - 58} Q ${HEAD_R + 12} ${HEAD_Y - 58} ${HEAD_R + 6} ${HEAD_Y} Q ${HEAD_R + 14} ${HEAD_Y + 44} ${HEAD_R + 4} ${HEAD_Y + 70} Q ${HEAD_R - 6} ${HEAD_Y + 76} ${HEAD_R - 14} ${HEAD_Y + 62} Q ${HEAD_R - 16} ${HEAD_Y + 40} ${HEAD_R - 12} ${HEAD_Y + 20} L ${-HEAD_R + 12} ${HEAD_Y + 20} Q ${-HEAD_R + 16} ${HEAD_Y + 40} ${-HEAD_R + 14} ${HEAD_Y + 62} Q ${-HEAD_R + 6} ${HEAD_Y + 76} ${-HEAD_R - 4} ${HEAD_Y + 70} Q ${-HEAD_R - 14} ${HEAD_Y + 44} ${-HEAD_R - 6} ${HEAD_Y} Z`} fill={hairColor} />
    ) : hair === "bob" ? (
      <path d={`M ${-HEAD_R - 6} ${HEAD_Y} Q ${-HEAD_R - 10} ${HEAD_Y - 56} 0 ${HEAD_Y - 56} Q ${HEAD_R + 10} ${HEAD_Y - 56} ${HEAD_R + 6} ${HEAD_Y} L ${HEAD_R + 6} ${HEAD_Y + 34} Q ${HEAD_R - 6} ${HEAD_Y + 40} ${HEAD_R - 10} ${HEAD_Y + 30} L ${-HEAD_R + 10} ${HEAD_Y + 30} Q ${-HEAD_R + 6} ${HEAD_Y + 40} ${-HEAD_R - 6} ${HEAD_Y + 34} Z`} fill={hairColor} />
    ) : hair === "lowpony" ? (
      <path d={`M ${-30 * facing} ${HEAD_Y + 24} Q ${-62 * facing} ${HEAD_Y + 40} ${-54 * facing} ${HEAD_Y + 92} Q ${-40 * facing} ${HEAD_Y + 60} ${-22 * facing} ${HEAD_Y + 36} Z`} fill={hairColor} />
    ) : hair === "curly" ? (
      <g>
        {[-165, -140, -115, -90, -65, -40, -15].map((a) => (
          <circle key={a} cx={Math.cos((a * Math.PI) / 180) * (HEAD_R + 2)} cy={HEAD_Y + Math.sin((a * Math.PI) / 180) * (HEAD_R + 2)} r={17} fill={hairColor} />
        ))}
      </g>
    ) : hair === "curlybob" ? (
      <g>
        {[150, 180, 210, 240, 270, 300, 330, 360, 390].map((a) => (
          <circle key={a} cx={Math.cos((a * Math.PI) / 180) * (HEAD_R + 6)} cy={HEAD_Y + Math.sin((a * Math.PI) / 180) * (HEAD_R + 6)} r={16} fill={hairColor} />
        ))}
      </g>
    ) : hair === "bangs" ? (
      <path d={`M ${-HEAD_R - 6} ${HEAD_Y} Q ${-HEAD_R - 10} ${HEAD_Y - 56} 0 ${HEAD_Y - 56} Q ${HEAD_R + 10} ${HEAD_Y - 56} ${HEAD_R + 6} ${HEAD_Y} L ${HEAD_R + 6} ${HEAD_Y + 34} Q ${HEAD_R - 6} ${HEAD_Y + 40} ${HEAD_R - 10} ${HEAD_Y + 30} L ${-HEAD_R + 10} ${HEAD_Y + 30} Q ${-HEAD_R + 6} ${HEAD_Y + 40} ${-HEAD_R - 6} ${HEAD_Y + 34} Z`} fill={hairColor} />
    ) : hair === "bald" ? (
      <g>
        {[-1, 1].map((s) => (
          <ellipse key={s} cx={s * (HEAD_R - 2)} cy={HEAD_Y - 4} rx={13} ry={22} fill={hairColor} />
        ))}
      </g>
    ) : hair === "bun" ? (
      <circle cx={0} cy={HEAD_Y - HEAD_R - 8} r={18} fill={hairColor} />
    ) : null;

  const hairFront =
    hair === "none" || hair === "bald" ? null : hair === "spiky" ? (
      <path
        d={`M ${-HEAD_R - 2} ${HEAD_Y - 4} L ${-HEAD_R + 4} ${HEAD_Y - HEAD_R + 6} L ${-34} ${HEAD_Y - HEAD_R - 22} L ${-22} ${HEAD_Y - HEAD_R - 4} L ${-6} ${HEAD_Y - HEAD_R - 34} L ${4} ${HEAD_Y - HEAD_R - 6} L ${26} ${HEAD_Y - HEAD_R - 28} L ${28} ${HEAD_Y - HEAD_R - 2} L ${54} ${HEAD_Y - HEAD_R - 14} L ${HEAD_R - 2} ${HEAD_Y - 30} L ${HEAD_R + 2} ${HEAD_Y - 4} Q ${HEAD_R - 8} ${HEAD_Y - 26} ${18 * facing} ${HEAD_Y - 28} Q ${-22 * facing} ${HEAD_Y - 32} ${-HEAD_R - 2} ${HEAD_Y - 4} Z`}
        fill={hairColor}
      />
    ) : hair === "curly" ? (
      <g>
        {[-26, -8, 10, 28].map((cx) => (
          <circle key={cx} cx={cx} cy={HEAD_Y - HEAD_R + 8} r={13} fill={hairColor} />
        ))}
      </g>
    ) : hair === "swoop" ? (
      <g>
        <path
          d={`M ${-HEAD_R * facing} ${HEAD_Y - 2} Q ${(-HEAD_R - 4) * facing} ${HEAD_Y - HEAD_R - 12} ${4 * facing} ${HEAD_Y - HEAD_R - 14} Q ${(HEAD_R + 8) * facing} ${HEAD_Y - HEAD_R - 12} ${(HEAD_R + 2) * facing} ${HEAD_Y - 4} Q ${(HEAD_R - 4) * facing} ${HEAD_Y - 22} ${(HEAD_R - 14) * facing} ${HEAD_Y - 26} Q ${8 * facing} ${HEAD_Y - 22} ${-24 * facing} ${HEAD_Y - 30} Q ${-36 * facing} ${HEAD_Y - 22} ${-HEAD_R * facing} ${HEAD_Y - 2} Z`}
          fill={hairColor}
        />
        <path d={`M ${16 * facing} ${HEAD_Y - HEAD_R - 6} Q ${-4 * facing} ${HEAD_Y - HEAD_R + 4} ${-20 * facing} ${HEAD_Y - 32}`} strokeWidth={thin} />
        <path d={`M ${30 * facing} ${HEAD_Y - HEAD_R - 2} Q ${14 * facing} ${HEAD_Y - HEAD_R + 8} ${4 * facing} ${HEAD_Y - 28}`} strokeWidth={thin} />
      </g>
    ) : hair === "messy" ? (
      <path
        d={`M ${-HEAD_R} ${HEAD_Y - 4} L ${-HEAD_R + 2} ${HEAD_Y - HEAD_R + 4} Q ${-38} ${HEAD_Y - HEAD_R - 20} ${-22} ${HEAD_Y - HEAD_R - 10} Q ${-14} ${HEAD_Y - HEAD_R - 26} ${0} ${HEAD_Y - HEAD_R - 12} Q ${12} ${HEAD_Y - HEAD_R - 26} ${22} ${HEAD_Y - HEAD_R - 10} Q ${38} ${HEAD_Y - HEAD_R - 22} ${HEAD_R - 2} ${HEAD_Y - HEAD_R + 4} L ${HEAD_R} ${HEAD_Y - 4} Q ${HEAD_R - 6} ${HEAD_Y - 20} ${26} ${HEAD_Y - 24} L ${18} ${HEAD_Y - 16} L ${8} ${HEAD_Y - 27} L ${-4} ${HEAD_Y - 17} L ${-14} ${HEAD_Y - 28} L ${-24} ${HEAD_Y - 19} Q ${-36} ${HEAD_Y - 24} ${-HEAD_R} ${HEAD_Y - 4} Z`}
        fill={hairColor}
      />
    ) : hair === "curlybob" ? (
      <g>
        {[
          [-26, HEAD_Y - HEAD_R + 12],
          [-8, HEAD_Y - HEAD_R + 6],
          [10, HEAD_Y - HEAD_R + 6],
          [27, HEAD_Y - HEAD_R + 12],
        ].map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r={12} fill={hairColor} />
        ))}
      </g>
    ) : hair === "bangs" ? (
      <path
        d={`M ${-HEAD_R - 2} ${HEAD_Y - 4} Q ${-HEAD_R - 4} ${HEAD_Y - HEAD_R - 10} 0 ${HEAD_Y - HEAD_R - 10} Q ${HEAD_R + 4} ${HEAD_Y - HEAD_R - 10} ${HEAD_R + 2} ${HEAD_Y - 4} L ${HEAD_R - 4} ${HEAD_Y - 22} L ${-HEAD_R + 4} ${HEAD_Y - 22} Z`}
        fill={hairColor}
      />
    ) : hair === "short" ? (
      <path d={`M ${-HEAD_R} ${HEAD_Y - 4} Q ${-HEAD_R - 2} ${HEAD_Y - HEAD_R - 8} 0 ${HEAD_Y - HEAD_R - 8} Q ${HEAD_R + 2} ${HEAD_Y - HEAD_R - 8} ${HEAD_R} ${HEAD_Y - 4} Q ${HEAD_R - 8} ${HEAD_Y - 26} ${18 * facing} ${HEAD_Y - 28} Q ${-22 * facing} ${HEAD_Y - 32} ${-HEAD_R} ${HEAD_Y - 4} Z`} fill={hairColor} />
    ) : (
      // side-parted fringe
      <path d={`M ${-HEAD_R - 2} ${HEAD_Y - 8} Q ${-HEAD_R - 4} ${HEAD_Y - HEAD_R - 10} 0 ${HEAD_Y - HEAD_R - 10} Q ${HEAD_R + 4} ${HEAD_Y - HEAD_R - 10} ${HEAD_R + 2} ${HEAD_Y - 8} Q ${HEAD_R - 10} ${HEAD_Y - 30} ${16 * facing} ${HEAD_Y - 36} Q ${-10 * facing} ${HEAD_Y - 32} ${-HEAD_R - 2} ${HEAD_Y - 8} Z`} fill={hairColor} />
    );

  // hair follows the head shape: squeezed for oval/square, widened for wide (round = no wrapper, old pixels unchanged)
  const hairK = headShape === "oval" ? (HEAD_R - 5) / HEAD_R : headShape === "wide" ? (HEAD_R + 5) / HEAD_R : headShape === "square" ? (HEAD_R - 2) / HEAD_R : 1;
  const fitHair = (el: React.ReactNode) => (hairK === 1 ? el : <g transform={`translate(0 ${HEAD_Y}) scale(${hairK} 1) translate(0 ${-HEAD_Y})`}>{el}</g>);
  const [bIn, bOut] = BROWS[expression];
  const browY = HEAD_Y - 16;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={INK} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={opacity}>
      {/* Legs + shoes */}
      {legs.map((d, i) => {
        const [fx, fy] = footOf(d);
        // Side-view shoe: heel under the leg, toe pointing the way the figure faces (both feet the same way).
        const f = facing;
        const k = isDress ? 1 : 1.3; // men's shoes a little bigger
        const P = (dx: number, dy: number) => `${fx + f * dx * k} ${fy + dy * k}`;
        const shoe = `M ${P(-9, 2)} Q ${P(-11, -9)} ${P(-3, -11)} L ${P(9, -10)} Q ${P(25, -8)} ${P(27, 1)} Q ${P(27, 6)} ${P(21, 6)} L ${P(-6, 6)} Q ${P(-10, 6)} ${P(-9, 2)} Z`;
        return (
          <g key={i}>
            {tube(isDress ? d : d.replace(/L (-?[\d.]+) (-?[\d.]+)$/, (_m, a, b) => `L ${a} ${parseFloat(b) - 7}`), legW, legFill)}
            <path d={shoe} fill={shoeColor} />
            <path d={`M ${P(-7, 5)} L ${P(22, 5)}`} stroke={shoeColor === "#3d405b" ? "#2a2c40" : "#2e241e"} strokeWidth={2.4 / scale} />
          </g>
        );
      })}

      <g transform={`translate(0 ${bob})`}>
        {/* Body */}
        {isDress ? (
          <>
            {sitting && body === "dress" ? (
              <path d={lapDress} fill={coat} transform={`scale(${facing} 1)`} />
            ) : (
              <path d={dressPath} fill={coat} />
            )}
            {!labcoat && body === "dress" && <path d="M -24 -200 L 24 -200" strokeWidth={thin} />}
          </>
        ) : (
          <>
            {body === "hide" ? (
              <path d="M -26 -266 Q 0 -272 26 -266 L 40 -254 L 38 -170 L 26 -158 L 14 -170 L 0 -158 L -14 -170 L -26 -158 L -38 -170 L -40 -254 Z" fill={coat} />
            ) : body === "hoodie" ? (
              <>
                <path d={shirtPath} fill={coat} />
                <path d="M -17 -268 Q 0 -250 17 -268" strokeWidth={thin * 2.2} />
                <path d="M -36 -176 Q 0 -170 36 -176" strokeWidth={thin} />
              </>
            ) : (
              <>
                <path d={shirtPath} fill={coat} />
                <path d="M -14 -267 L -4 -252 L 0 -262 L 4 -252 L 14 -267" strokeWidth={thin} fill={labcoat ? coat : WHITE} />
                <path d="M 0 -258 L 0 -172" strokeWidth={thin} />
                {[-232, -210, -188].map((by) => (
                  <circle key={by} cx={4} cy={by} r={1.8} fill={INK} stroke="none" />
                ))}
              </>
            )}
          </>
        )}
        {labcoat && (
          <>
            <path d="M -12 -268 L 0 -238 L 12 -268 Z" fill={color} strokeWidth={thin} />
            <path d={`M 0 -238 L 0 ${isDress ? -106 : -166}`} strokeWidth={thin} />
            <rect x={-30} y={-222} width={16} height={13} rx={2} fill={WHITE} strokeWidth={thin} />
          </>
        )}
        {apron && <path d={`M -22 -236 L 22 -236 L 26 ${isDress ? -112 : -150} L -26 ${isDress ? -112 : -150} Z`} fill={apron} strokeWidth={thin} />}

        {/* Arms in front of the body (always visible), crossed arms, then sleeve caps over the joints */}
        {hold ? (
          <>
            {[-1, 1].map((s) => (
              <g key={s}>{tube(`M ${s * shoulderX} -250 L ${s * Math.max(shoulderX + 10, holdSpan + 16)} -200 L ${s * holdSpan} -218`, armW, armFill)}</g>
            ))}
            <g transform="translate(0 -218)">{hold}</g>
            {[-1, 1].map((s) => (
              <Hand key={s} x={s * holdSpan} y={-218} dir={dirOf(s * Math.max(shoulderX + 10, holdSpan + 16), -200, s * holdSpan, -218)} side={s as 1 | -1} k={hk} sw={sw} />
            ))}
          </>
        ) : crossedArms ? (
          <>
            {tube(`M ${-shoulderX} -250 L ${-shoulderX - 6} -214 L ${shoulderX - 4} -204`, armW, armFill)}
            <Hand x={shoulderX - 4} y={-204} dir={dirOf(-shoulderX - 6, -214, shoulderX - 4, -204)} side={-1} k={hk * 0.9} sw={sw} />
            {tube(`M ${shoulderX} -250 L ${shoulderX + 6} -218 L ${-shoulderX + 4} -210`, armW, armFill)}
            <Hand x={-shoulderX + 4} y={-210} dir={dirOf(shoulderX + 6, -218, -shoulderX + 4, -210)} side={1} k={hk * 0.9} sw={sw} />
          </>
        ) : sitting && leftArm <= 20 && rightArm <= 20 ? (
          // seated, arms at rest: elbows bent, hands on the lap toward the knees
          [-1, 1].map((s) => {
            const ex = s * (shoulderX + 6);
            const hx = facing * 30 + s * 14;
            return (
              <g key={s}>
                {tube(`M ${s * shoulderX} -250 L ${ex} -204 L ${hx} -176`, armW, armFill)}
                <Hand x={hx} y={-176} dir={dirOf(ex, -204, hx, -176)} side={s as 1 | -1} k={hk} sw={sw} />
              </g>
            );
          })
        ) : (
          [L, R].map((A, i) => (
            <g key={i}>
              {tube(`M ${A.sx} ${A.sy} L ${A.hx} ${A.hy}`, armW, armFill)}
              <Hand x={A.hx} y={A.hy} dir={dirOf(A.sx, A.sy, A.hx, A.hy)} side={i ? 1 : -1} k={hk} sw={sw} />
            </g>
          ))
        )}
        {[-1, 1].map((s) => (
          <path key={s} d={capPath(s)} fill={coat} />
        ))}

        {/* Neck, hair (back), head, hair (front) */}
        {fitHair(hairBack)}
        {tube(`M 0 ${HEAD_Y + HEAD_R - 8} L 0 -262`, 13, SKIN)}
        {headShape === "oval" ? (
          <ellipse cx={0} cy={HEAD_Y + 2} rx={HEAD_R - 5} ry={HEAD_R + 4} fill={SKIN} />
        ) : headShape === "wide" ? (
          <ellipse cx={0} cy={HEAD_Y + 1} rx={HEAD_R + 5} ry={HEAD_R - 3} fill={SKIN} />
        ) : headShape === "square" ? (
          <rect x={-HEAD_R + 2} y={HEAD_Y - HEAD_R} width={2 * HEAD_R - 4} height={2 * HEAD_R + 2} rx={20} fill={SKIN} />
        ) : (
          <circle cx={0} cy={HEAD_Y} r={HEAD_R} fill={SKIN} />
        )}
        {fitHair(hairFront)}
        {/* short chin beard: stays on the jaw so the neck shows */}
        {beard && beardStyle === "full" && headShape !== "square" ? (
          <>
            <path d={fullBeardPath(headShape)} fill={hairColor} />
            <path d={`M ${es - 15} ${HEAD_Y + 18} Q ${es - 9} ${HEAD_Y + 10} ${es} ${HEAD_Y + 14} Q ${es + 9} ${HEAD_Y + 10} ${es + 15} ${HEAD_Y + 18} Q ${es} ${HEAD_Y + 15} ${es - 15} ${HEAD_Y + 18} Z`} fill={hairColor} />
          </>
        ) : (
          beard && <path d={beardPath(headShape)} fill={hairColor} />
        )}
        {clip && <rect x={20 * facing - 7} y={HEAD_Y - 40} width={14} height={6} rx={3} fill={clip} strokeWidth={thin} transform={`rotate(${-20 * facing} ${20 * facing} ${HEAD_Y - 37})`} />}
        {cap && (
          <>
            <path d={`M ${-HEAD_R} ${HEAD_Y - 8} Q ${-HEAD_R} ${HEAD_Y - HEAD_R - 14} 0 ${HEAD_Y - HEAD_R - 14} Q ${HEAD_R} ${HEAD_Y - HEAD_R - 14} ${HEAD_R} ${HEAD_Y - 8} Z`} fill={cap} />
            <path d={`M ${18 * facing} ${HEAD_Y - 12} L ${78 * facing} ${HEAD_Y - 9} Q ${80 * facing} ${HEAD_Y - 3} ${72 * facing} ${HEAD_Y - 1} L ${18 * facing} ${HEAD_Y - 4} Z`} fill={cap} />
          </>
        )}
        {earrings && [-1, 1].map((s) => <circle key={s} cx={s * (HEAD_R - 1)} cy={HEAD_Y + 14} r={3.2} fill={earrings} strokeWidth={thin} />)}

        {blush > 0 && (
          <g stroke="none" opacity={Math.min(1, blush)}>
            {[-1, 1].map((s) => (
              <ellipse key={s} cx={s * 25 + es} cy={HEAD_Y + 12} rx={11} ry={6.5} fill="#ef7d6b" opacity={0.85} />
            ))}
          </g>
        )}
        {sweat > 0 &&
          [
            [-HEAD_R - 6, HEAD_Y - 18],
            [HEAD_R + 6, HEAD_Y - 22],
            [HEAD_R + 12, HEAD_Y + 6],
          ]
            .slice(0, sweat)
            .map(([sx, sy], i) => <path key={i} d={`M ${sx} ${sy} q -7 12 0 16 q 7 -4 0 -16 z`} fill="#bfe3f2" strokeWidth={thin} />)}
        {/* Face: small eyes, brows, a hint of a nose, small mouth */}
        {[-14 + es, 14 + es].map((ex) =>
          expression === "asleep" ? (
            <path key={ex} d={`M ${ex - 6} ${HEAD_Y - 2} Q ${ex} ${HEAD_Y + 3} ${ex + 6} ${HEAD_Y - 2}`} />
          ) : expression === "blissful" ? (
            <path key={ex} d={`M ${ex - 6} ${HEAD_Y} Q ${ex} ${HEAD_Y - 7} ${ex + 6} ${HEAD_Y}`} />
          ) : blinking ? (
            <path key={ex} d={`M ${ex - 5} ${HEAD_Y - 2} L ${ex + 5} ${HEAD_Y - 2}`} />
          ) : (
            <circle key={ex} cx={ex} cy={HEAD_Y - 2 + eyeDy} r={expression === "shock" ? 5.5 : 4.2} fill={INK} stroke="none" />
          ),
        )}
        {[-1, 1].map((s) => (
          <path key={s} d={`M ${s * 8 + es} ${browY + bIn} L ${s * 21 + es} ${browY + bOut}`} strokeWidth={2 / scale} />
        ))}
        <path d={`M ${es + 2 * facing} ${HEAD_Y + 4} q ${3 * facing} 6 ${-2 * facing} 8`} strokeWidth={thin} />
        {glasses && (
          <>
            <circle cx={-14 + es} cy={HEAD_Y - 2} r={11} strokeWidth={thin} />
            <circle cx={14 + es} cy={HEAD_Y - 2} r={11} strokeWidth={thin} />
            <path d={`M ${-3 + es} ${HEAD_Y - 3} L ${3 + es} ${HEAD_Y - 3}`} strokeWidth={thin} />
          </>
        )}
        <g transform={`translate(${es} ${HEAD_Y})`}>
          {expression === "shock" ? (
            <ellipse cx={0} cy={24} rx={6} ry={8} fill={INK} stroke="none" />
          ) : expression === "grin" ? (
            <path d="M -15 16 Q 0 34 15 16 Z" fill={INK} />
          ) : (
            <path d={MOUTHS[expression]} />
          )}
        </g>

        {rightItem && <g transform={`translate(${R.hx} ${R.hy})`}>{rightItem}</g>}
        {leftItem && <g transform={`translate(${L.hx} ${L.hy})`}>{leftItem}</g>}
      </g>
    </g>
  );
};
