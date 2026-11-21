// Story 11 Pink Brain, drawn after the user's reference `Stories/11 …/refImg/Brain.png` (2026-11-12):
// a round cauliflower-lobed pink brain with dark-magenta folds, a white sticker rim around everything,
// big white oval eyes, small brows, open cartoon mouths, thin pink arms/legs with real hands (4 fingers + thumb).
// Feet at (x, y). Unscaled height ≈ 330 (feet → top of brain). Characters never talk: mouths are expressions only.
import React, { useId } from "react";
import { useCurrentFrame } from "remotion";
import { Rim } from "./cast";

export type PinkMood = "neutral" | "happy" | "worried" | "scared" | "wince" | "shock" | "smug" | "panic";

export const PB = {
  line: "#8a1c47",
  base: "#f0789a",
  light: "#f9a6bf",
  shade: "#d65a7f",
  mouth: "#5c1230",
  tongue: "#ef6b78",
  sweat: "#7cc8ee",
  white: "#ffffff",
};

const CX = 0;
const CY = -205;
const DROP = 34; // body sits this much lower than its drawing coords (short legs, like the ref)
const RX = 128;
const RY = 104;

// Scalloped outline: N lobes around an ellipse, each a quadratic bump pushed outward. Flatter at the bottom.
const lobes = (() => {
  const N = 15;
  const pt = (a: number, k = 1) => {
    const flat = Math.sin(a) > 0.55 ? 0.93 : 1; // flatter underside
    return [CX + Math.cos(a) * RX * k, CY + Math.sin(a) * RY * k * flat] as const;
  };
  const off = -Math.PI / 2 + 0.12;
  let d = "";
  for (let i = 0; i <= N; i++) {
    const a = off + (i / N) * Math.PI * 2;
    const [x, y] = pt(a);
    if (i === 0) {
      d += `M ${x.toFixed(1)} ${y.toFixed(1)} `;
      continue;
    }
    const am = off + ((i - 0.5) / N) * Math.PI * 2;
    const bump = 1.17 + 0.03 * Math.sin(i * 2.3);
    const [qx, qy] = pt(am, bump);
    d += `Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d + "Z";
})();

// Gyri: squiggles over the top half, kept away from the face (y > -205 near the centre).
const FOLDS = [
  "M -98 -250 q 14 -22 34 -8 q 12 12 -4 26",
  "M -60 -282 q 22 -12 30 8 q 6 18 24 10",
  "M -6 -296 q 2 22 22 22 q 18 0 16 22",
  "M 40 -282 q 22 -10 34 6 q 10 16 -6 28",
  "M 82 -246 q 22 4 20 26 q -2 20 18 26",
  "M -118 -200 q 18 -8 22 12 q 2 18 22 16",
  "M 96 -196 q 16 10 4 28",
  "M -66 -236 q 10 16 30 10",
  "M 18 -246 q 14 12 34 4",
  "M -26 -262 q -14 10 -4 24",
  "M -104 -152 q 14 4 18 -12",
  "M 84 -150 q 16 2 22 -14",
];
const SHINE = ["M -84 -272 q 14 -16 34 -14", "M -112 -228 q -2 -16 10 -26", "M 30 -300 q 16 -2 28 6"];

const FINGERS: readonly (readonly [number, number, number, number])[] = [
  [-6.6, 9, -8.4, 19.2],
  [-2.3, 10, -3.0, 22.6],
  [2.0, 10, 2.3, 23.6],
  [6.2, 9, 7.6, 21.4],
];

// Same hand as core Toon, in the brain's colours.
const PinkHand: React.FC<{ x: number; y: number; dir: number; side: 1 | -1; sw: number; k?: number }> = ({ x, y, dir, side, sw, k = 1.15 }) => {
  const w = sw / k;
  const cap = (d: string, width: number, key: string) => (
    <g key={key}>
      <path d={d} stroke={PB.line} strokeWidth={width + 2 * w} strokeLinecap="round" fill="none" />
      <path d={d} stroke={PB.base} strokeWidth={width} strokeLinecap="round" fill="none" />
    </g>
  );
  const palm = "M -7.4 -1 L 7.4 -1 Q 9.6 4 9.3 10.4 Q 0 12.6 -9.3 10.4 Q -9.4 4 -7.4 -1 Z";
  return (
    <g transform={`translate(${x} ${y}) rotate(${-dir}) scale(${-side} 1) scale(${k})`} strokeLinejoin="round">
      {cap("M 5.8 3 Q 8.8 7.5 9.6 12.8", 4.4, "thumb")}
      <path d={palm} fill={PB.base} stroke={PB.line} strokeWidth={w} />
      {FINGERS.map(([ax, ay, bx, by], i) => cap(`M ${ax} ${ay} L ${bx} ${by}`, 4.1, `f${i}`))}
      <path d={palm} fill={PB.base} stroke="none" transform="translate(0 -0.6)" />
      <path d="M -7.4 -1 Q -9.4 4 -9.3 9.6" fill="none" stroke={PB.line} strokeWidth={w} />
    </g>
  );
};

/** Where a hand ends up (local, unscaled coords) for an arm angle: 0 = straight down, 90 = straight out, 160 = up. */
export const pinkHandAt = (side: 1 | -1, ang: number, reach = 92) => {
  const a = (ang * Math.PI) / 180;
  const sx = side * 112;
  const sy = -150 + DROP;
  return { sx, sy, hx: sx + side * Math.sin(a) * reach, hy: sy + Math.cos(a) * reach };
};

const PinkBrainCore: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
  readonly mood?: PinkMood;
  /** arm angles, 0 = down, 90 = out sideways, 170 = up */
  readonly leftArm?: number;
  readonly rightArm?: number;
  readonly reach?: number;
  readonly walkPhase?: number;
  readonly glasses?: boolean;
  readonly labCoat?: boolean;
  readonly sweat?: boolean;
  /** look direction for the pupils, -1..1 */
  readonly look?: number;
  readonly flip?: boolean;
  readonly shadow?: boolean;
  readonly opacity?: number;
  /** drawn between the body and the arms (props held in front of the body) */
  readonly children?: React.ReactNode;
}> = ({
  x,
  y,
  scale = 1,
  mood = "neutral",
  leftArm = 25,
  rightArm = 25,
  reach = 92,
  walkPhase,
  glasses,
  labCoat,
  sweat,
  look = 0,
  flip,
  shadow = true,
  opacity = 1,
  children,
}) => {
  const frame = useCurrentFrame();
  const id = useId().replace(/:/g, "");
  if (scale < 0.01 || opacity <= 0) return null;
  const sw = 2.6; // outline in local units (≈ 2.6 px at scale 1)
  const swing = walkPhase !== undefined ? Math.sin(walkPhase) : 0;
  const bob = walkPhase !== undefined ? Math.abs(Math.cos(walkPhase)) * -6 : 0;
  const blinking = frame % 97 < 4 && mood !== "wince";
  const tube = (d: string, w: number, key: string) => (
    <g key={key}>
      <path d={d} stroke={PB.line} strokeWidth={w + 2 * sw} fill="none" strokeLinecap="round" />
      <path d={d} stroke={PB.base} strokeWidth={w} fill="none" strokeLinecap="round" />
    </g>
  );
  const arm = (side: 1 | -1, ang: number) => {
    const A = pinkHandAt(side, ang + side * swing * 12 * (side === 1 ? 1 : -1), reach);
    const mx = (A.sx + A.hx) / 2 + side * 10;
    const my = (A.sy + A.hy) / 2 + 10;
    const dir = (Math.atan2(A.hx - mx, A.hy - my) * 180) / Math.PI;
    return (
      <g key={side}>
        {tube(`M ${A.sx} ${A.sy} Q ${mx} ${my} ${A.hx} ${A.hy}`, 10, `a${side}`)}
        <PinkHand x={A.hx} y={A.hy} dir={dir} side={side} sw={sw} />
      </g>
    );
  };
  const px = look * 5;
  const eyes = () => {
    if (mood === "wince")
      return [-1, 1].map((s) => (
        <path key={s} d={`M ${s * 44} -184 L ${s * 26} -175 L ${s * 44} -166`} stroke={PB.mouth} strokeWidth={4} fill="none" />
      ));
    const big = mood === "scared" || mood === "shock" || mood === "panic";
    const rx = big ? 21 : 17;
    const ry = big ? 24 : 21;
    const pr = big ? 5.5 : mood === "smug" ? 8 : 8.5;
    return [-1, 1].map((s) => (
      <g key={s}>
        {blinking ? (
          <path d={`M ${s * 34 - 14} -172 Q ${s * 34} -166 ${s * 34 + 14} -172`} stroke={PB.mouth} strokeWidth={3.4} fill="none" />
        ) : (
          <>
            <ellipse cx={s * 34} cy={-174} rx={rx} ry={ry} fill={PB.white} stroke={PB.mouth} strokeWidth={2.6} />
            <circle cx={s * 34 + px} cy={-172 + (big ? 0 : 3)} r={pr} fill="#16121a" />
            <circle cx={s * 34 + px - 2.5} cy={-175 + (big ? 0 : 3)} r={2.2} fill={PB.white} />
            {mood === "smug" && <path d={`M ${s * 34 - rx - 1} -180 L ${s * 34 + rx + 1} -180 L ${s * 34 + rx + 1} -196 L ${s * 34 - rx - 1} -196 Z`} fill={PB.base} stroke="none" />}
            {mood === "smug" && <path d={`M ${s * 34 - rx} -180 L ${s * 34 + rx} -180`} stroke={PB.mouth} strokeWidth={2.6} />}
          </>
        )}
      </g>
    ));
  };
  const brows = () => {
    const tilt: Record<PinkMood, number> = { neutral: 0, happy: -2, worried: 8, scared: 9, wince: 10, shock: -4, smug: -6, panic: 10 };
    const t = tilt[mood];
    const lift = mood === "shock" || mood === "scared" || mood === "panic" ? -8 : 0;
    return [-1, 1].map((s) => (
      <path key={s} d={`M ${s * 20} ${-202 + lift - t} Q ${s * 34} ${-208 + lift} ${s * 48} ${-202 + lift + t}`} stroke={PB.mouth} strokeWidth={3.4} fill="none" strokeLinecap="round" />
    ));
  };
  const mouth = () => {
    switch (mood) {
      case "happy":
        return <path d="M -16 -146 Q 0 -128 16 -146" stroke={PB.mouth} strokeWidth={3.4} fill="none" strokeLinecap="round" />;
      case "smug":
        return <path d="M -12 -142 Q 4 -134 16 -148" stroke={PB.mouth} strokeWidth={3.4} fill="none" strokeLinecap="round" />;
      case "neutral":
        return <path d="M -10 -142 Q 0 -138 10 -142" stroke={PB.mouth} strokeWidth={3.4} fill="none" strokeLinecap="round" />;
      case "worried":
        return (
          <g>
            <path d="M -15 -136 Q -14 -152 0 -151 Q 14 -152 15 -136 Q 0 -140 -15 -136 Z" fill={PB.mouth} stroke={PB.mouth} strokeWidth={2} strokeLinejoin="round" />
            <path d="M -8 -138 Q 0 -144 8 -138 Q 0 -137 -8 -138 Z" fill={PB.tongue} />
          </g>
        );
      case "wince":
      case "scared":
      case "panic":
        return (
          <g>
            <path d="M -20 -132 Q -16 -156 2 -154 Q 20 -154 20 -134 Q 0 -140 -20 -132 Z" fill={PB.mouth} stroke={PB.mouth} strokeWidth={2} strokeLinejoin="round" />
            <path d="M -10 -136 Q 2 -146 12 -137 Q 2 -138 -10 -136 Z" fill={PB.tongue} />
          </g>
        );
      case "shock":
        return (
          <g>
            <ellipse cx={0} cy={-142} rx={12} ry={15} fill={PB.mouth} />
            <ellipse cx={0} cy={-134} rx={7} ry={4} fill={PB.tongue} />
          </g>
        );
    }
  };
  const drops = sweat || mood === "panic"
    ? [
        [-150, -258, -20],
        [-128, -296, 10],
        [148, -270, 20],
        [120, -304, -8],
        [62, -228, 0],
      ].map(([dx, dy, r], i) => {
        const fall = ((frame + i * 9) % 30) / 30;
        return (
          <path
            key={i}
            d={`M ${dx} ${dy + fall * 8} q -7 10 0 14 q 7 -4 0 -14 Z`}
            transform={`rotate(${r} ${dx} ${dy})`}
            fill={PB.sweat}
            stroke="none"
            opacity={1 - fall * 0.4}
          />
        );
      })
    : null;
  const legs = [-1, 1].map((s, i) => {
    const a = (i ? -1 : 1) * swing * 0.4;
    const fx = s * 34 + Math.sin(a) * 70;
    return (
      <g key={s}>
        {tube(`M ${s * 32} ${-110 + DROP} Q ${s * 38} -50 ${fx} -12`, 10, `l${s}`)}
        <ellipse cx={fx + s * 7} cy={-7} rx={17} ry={8} fill={PB.base} stroke={PB.line} strokeWidth={sw} />
      </g>
    );
  });
  const coat = labCoat ? (
    <g>
      <path d="M -96 -132 Q -104 -80 -92 -56 L 92 -56 Q 104 -80 96 -132 Q 40 -112 0 -112 Q -40 -112 -96 -132 Z" fill={PB.white} stroke="#2c2c34" strokeWidth={sw} strokeLinejoin="round" />
      <path d="M -26 -114 L 0 -78 L 26 -114" fill="none" stroke="#2c2c34" strokeWidth={sw} strokeLinejoin="round" />
      <path d="M 0 -78 L 0 -56" stroke="#2c2c34" strokeWidth={sw} />
      <circle cx={-8} cy={-62} r={2.6} fill="#2c2c34" />
      <circle cx={-8} cy={-48} r={2.6} fill="#2c2c34" />
    </g>
  ) : null;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${(flip ? -1 : 1) * scale} ${scale})`} opacity={opacity} strokeLinejoin="round" stroke="none">
      <defs>
        <filter id={`rim${id}`} x="-30%" y="-30%" width="160%" height="160%">
          <feMorphology in="SourceAlpha" operator="dilate" radius={5.5} result="d" />
          <feFlood floodColor="#ffffff" />
          <feComposite in2="d" operator="in" result="rim" />
          <feMerge>
            <feMergeNode in="rim" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id={`clip${id}`}>
          <path d={lobes} />
        </clipPath>
      </defs>
      {shadow && <ellipse cx={0} cy={-2} rx={110} ry={14} fill="#000" opacity={0.18} />}
      <g filter={`url(#rim${id})`}>
        {legs}
        <g transform={`translate(0 ${DROP})`}>
        <path d={lobes} fill={PB.base} />
        <g clipPath={`url(#clip${id})`}>
          <ellipse cx={-30} cy={-250} rx={120} ry={70} fill={PB.light} opacity={0.75} />
          <ellipse cx={20} cy={-96} rx={170} ry={44} fill={PB.shade} opacity={0.55} />
        </g>
        <path d={lobes} fill="none" stroke={PB.line} strokeWidth={sw * 1.1} />
        {FOLDS.map((d) => (
          <path key={d} d={d} fill="none" stroke={PB.line} strokeWidth={2.4} strokeLinecap="round" opacity={0.85} />
        ))}
        {SHINE.map((d) => (
          <path key={d} d={d} fill="none" stroke={PB.white} strokeWidth={4} strokeLinecap="round" opacity={0.7} />
        ))}
        {coat}
        {eyes()}
        {brows()}
        {mouth()}
        {glasses && (
          <g fill="none" stroke="#2c2c34" strokeWidth={2.6}>
            <rect x={-60} y={-198} width={52} height={46} rx={10} fill="#ffffff" fillOpacity={0.18} />
            <rect x={8} y={-198} width={52} height={46} rx={10} fill="#ffffff" fillOpacity={0.18} />
            <path d="M -8 -182 Q 0 -188 8 -182" />
            <path d="M 60 -184 L 92 -190" />
          </g>
        )}
        </g>
        {children}
        {arm(-1, leftArm)}
        {arm(1, rightArm)}
      </g>
      <g transform={`translate(0 ${DROP})`}>{drops}</g>
    </g>
  );
};

/** v2: rimmed for the dark neon sets. */
export const PinkBrain: typeof PinkBrainCore = (p) => (
  <Rim>
    <PinkBrainCore {...p} />
  </Rim>
);
