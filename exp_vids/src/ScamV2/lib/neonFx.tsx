// Story 11 v2 — neon on the props INSIDE the scenes (user, 2026-11-16: "we need neon animation on the scenes … the lamp,
// the screen showing the money, the earth's outer layer, things popping up"). A NeonLine is a glowing tube along any path:
// it draws itself on (`draw` 0–1, the one-time "appear" animation) and then glows STILL (halo + coloured tube + thin
// white-hot core; no breathing, no flicker). Crisp, not blurry (user, 2026-11-17): the halo is tight (blur 0.55 × w).
// Round 3 (user, 2026-11-17: "only ONE, slow and smooth … not a big pipe, a DOT like a shooting star"): a line may carry a
// shooting star — a small bright head with a short fading tail — but only inside a window handed out by the scene's
// SparkPlan, so at most one star moves on screen in any frame. One pass = one lap of the line in 6–9 s, eased in/out,
// fading in at the start and out at the end.
import React, { createContext, useContext } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useSid } from "./view";

export type SparkWin = {
  readonly id: string;
  readonly s: number;
  readonly e: number;
};
type Plan = { readonly now: number; readonly wins: readonly SparkWin[] };
const SparkCtx = createContext<Plan | null>(null);

/** Seconds per pass of the star for each hero prop (screens slowest). */
const PASS: Record<string, number> = {
  tv: 9,
  hqscreen: 9,
  console: 8,
  globe: 7,
  binder: 7,
  lamp: 6,
  // Part 2 (Paris 1925)
  easel: 9,
  suitewin: 9,
  chandelier: 6,
  walllamp: 6,
  // Part 3 (the call)
  flatwin: 9,
  clock: 7,
  amzdesk: 8,
  ftcdesk: 8,
  ciadesk: 8,
  // Part 4 (the hand-over + Ch 3)
  brownstone: 9,
  // Parts 5+ (kit)
  laptop: 8,
  bankcounter: 9,
  townbank: 9,
  compoundwin: 9,
  hkmonitor: 9,
};
const REST = 4;

/**
 * One scene's star schedule. `segs` = [start, end, id] in absolute voice seconds, in time order and not overlapping;
 * each segment is filled with passes of that prop's star (pass + ~4 s rest), and a pass is only placed if it fits.
 */
export const sparkPlan = (
  segs: readonly (readonly [number, number, string])[],
): SparkWin[] => {
  const out: SparkWin[] = [];
  for (const [a, b, id] of segs) {
    const pass = PASS[id] ?? 7;
    let s = a + 0.6;
    while (s + pass <= b - 0.2) {
      out.push({ id, s, e: s + pass });
      s += pass + REST;
    }
    // a short segment still gets one (shorter) pass if there are at least 4.5 s
    if (!out.some((w) => w.s >= a && w.e <= b) && b - a - 0.8 >= 4.5)
      out.push({ id, s: a + 0.6, e: b - 0.2 });
  }
  return out;
};

/** Gives every NeonLine inside it the scene's clock + star windows. */
export const SparkPlan: React.FC<{
  readonly now: number;
  readonly wins: readonly SparkWin[];
  readonly children: React.ReactNode;
}> = ({ now, wins, children }) => (
  <SparkCtx.Provider value={{ now, wins }}>{children}</SparkCtx.Provider>
);

const smoothstep = (x: number) => x * x * (3 - 2 * x);

/** Glowing tube along `d`. `w` = tube width in the drawing's units; `star` = id this line answers to in the SparkPlan. */
export const NeonLine: React.FC<{
  readonly d: string;
  readonly color: string;
  readonly w?: number;
  readonly draw?: number;
  readonly opacity?: number;
  readonly glow?: number;
  /** the SparkPlan id of this line (only hero props get one) */
  readonly star?: string;
  /** or an explicit star window [start, end] in absolute voice seconds */
  readonly spark?: readonly [number, number];
}> = ({ d, color, w = 4, draw = 1, opacity = 1, glow = 1, star, spark }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const plan = useContext(SparkCtx);
  const sid = useSid();
  if (draw <= 0.001 || opacity <= 0.001) return null;
  const now = plan ? plan.now : frame / fps;
  let win: readonly [number, number] | null =
    spark && now >= spark[0] && now < spark[1] ? spark : null;
  if (!win && star && plan) {
    const f = plan.wins.find((x) => x.id === star && now >= x.s && now < x.e);
    if (f) win = [f.s, f.e];
  }
  const k = opacity;
  const dash = {
    pathLength: 1000,
    strokeDasharray: "1000 1000",
    strokeDashoffset: 1000 * (1 - Math.min(1, draw)),
  };
  const big = {
    x: -6000,
    y: -6000,
    width: 16000,
    height: 16000,
    filterUnits: "userSpaceOnUse" as const,
  };
  // the star: eased position along the path, fades in/out over the first/last 15 % of the pass
  let starEl: React.ReactNode = null;
  if (win && draw >= 1) {
    const u = Math.min(1, Math.max(0, (now - win[0]) / (win[1] - win[0])));
    const fade = Math.min(1, u / 0.15, (1 - u) / 0.15) * k;
    const pos = smoothstep(u) * 1000;
    const TAIL = 50; // 5 % of the path
    const N = 6;
    const seg = (from: number, len: number) => ({
      pathLength: 1000,
      strokeDasharray: `${len} ${2000 - len}`,
      strokeDashoffset: -from,
    });
    starEl = (
      <g opacity={fade}>
        {Array.from({ length: N }, (_, i) => {
          const end = pos - (i * TAIL) / N;
          return (
            <path
              key={i}
              d={d}
              stroke={i < 2 ? "#ffffff" : color}
              strokeWidth={w * (1.05 - i * 0.14)}
              opacity={0.85 * (1 - i / N)}
              {...seg(end - TAIL / N, TAIL / N)}
            />
          );
        })}
        <path
          d={d}
          stroke={color}
          strokeWidth={w * 2.4}
          opacity={0.55}
          filter={`url(#ns${sid})`}
          {...seg(pos, 0.01)}
        />
        <path
          d={d}
          stroke="#ffffff"
          strokeWidth={w * 1.6}
          {...seg(pos, 0.01)}
        />
      </g>
    );
  }
  return (
    <g
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ pointerEvents: "none" }}
    >
      <defs>
        <filter id={`nb${sid}`} {...big}>
          <feGaussianBlur stdDeviation={w * 0.55} />
        </filter>
        <filter id={`ns${sid}`} {...big}>
          <feGaussianBlur stdDeviation={w * 0.45} />
        </filter>
      </defs>
      <path
        d={d}
        stroke={color}
        strokeWidth={w * 1.7}
        opacity={0.45 * k * glow}
        filter={`url(#nb${sid})`}
        {...dash}
      />
      <path d={d} stroke={color} strokeWidth={w} opacity={k} {...dash} />
      <path
        d={d}
        stroke="#ffffff"
        strokeWidth={w * 0.25}
        opacity={0.7 * k}
        {...dash}
      />
      {starEl}
    </g>
  );
};

/** Rounded-rect path (clockwise from the top-left corner). */
export const rectPath = (x: number, y: number, w: number, h: number, r = 0) =>
  r <= 0
    ? `M ${x} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x} ${y + h} Z`
    : `M ${x + r} ${y} L ${x + w - r} ${y} Q ${x + w} ${y} ${x + w} ${y + r} L ${x + w} ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} L ${x + r} ${y + h} Q ${x} ${y + h} ${x} ${y + h - r} L ${x} ${y + r} Q ${x} ${y} ${x + r} ${y} Z`;

/** Circle path starting at the top, clockwise. */
export const circlePath = (cx: number, cy: number, r: number) =>
  `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${cy - r} Z`;

/** Soft coloured light pool (e.g. under a lamp shade). */
export const LightPool: React.FC<{
  readonly cx: number;
  readonly cy: number;
  readonly rx: number;
  readonly ry: number;
  readonly color: string;
  readonly opacity?: number;
}> = ({ cx, cy, rx, ry, color, opacity = 0.35 }) => {
  const sid = useSid();
  return (
    <g style={{ pointerEvents: "none" }}>
      <defs>
        <radialGradient id={`lp${sid}`}>
          <stop offset="0" stopColor={color} stopOpacity={opacity} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#lp${sid})`} />
    </g>
  );
};
