// Story 17 — the STREET (one 1920×1080 frame: the script's "objective master" is one wide shot) and the 11-second
// master accident. MASTER(t) gives every moving thing's state at master time t (0–11 s); <Street> draws the street at
// any state. The master is identical in every replay (user's script: "Save this master for every objective replay").
// Script rules kept here: daylight; bakery left with a round YELLOW clock; bus stop right; blue delivery van rolls right
// along the curb; cyclist in green passes in the foreground; red umbrella rolls off the bakery step into the road; the
// van brakes and nudges a parked silver hatchback; its loose rear hubcap falls flat; a metal tray clatters inside the
// bakery a beat later (sound only — the window shows nothing readable); the van's amber roof beacon stays DARK; no horn,
// glass, phone, child or flashing light; a small ambiguous rectangular glint low on the windscreen; the driver's hands
// stay below the window line and his gaze is unreadable (a tinted-glass silhouette).
import React from "react";
import { INK, O, PAL } from "./cast";
import { Bea, Cyclist, Vic } from "./cast";
import { T } from "./common";
import { clamp01, ease, lerp } from "./kit";
import { L } from "./qa";
import { NEO, NeonLine, NeonProp, circleProp, rectProp } from "./neon";

export const STREET_W = 1920;
/** y of the far pavement's top, the far kerb, the road, the near pavement. */
export const Y = { pave: 700, kerb: 772, road: 784, lane: 862, near: 975, nearLane: 958 } as const;
export const BAKERY = { x0: 40, x1: 700, win: { x: 80, y: 392, w: 400, h: 268 }, door: { x: 520, y: 370, w: 130, h: 330 }, clock: { x: 585, y: 300, r: 38 } } as const;
export const PHARM = { x0: 770, x1: 1290, win: { x: 810, y: 380, w: 300, h: 220 } } as const;
export const STOP = { x0: 1480, x1: 1860, vic: 1650 } as const;
export const CAR = { rear: 760, len: 380 } as const;
export const VAN = { len: 600 } as const;
/** People on the street (the van is ~340 px tall). */
export const PEOPLE_S = 0.8;

// ------------------------------------------------------------------ master timing (seconds of master time)
export const M = {
  dur: 11,
  umbrella0: 3.2,
  umbrella1: 4.4,
  brake: 4.3,
  impact: 6.2,
  hubcap0: 6.4,
  hubcap1: 6.9,
  tray: 7.2,
  rider0: 1.0,
  rider1: 6.0,
  glint0: 5.0,
  glint1: 6.6,
} as const;

/** Van front x at master time t (rolls at 150 px/s, brakes at M.brake, touches the car's rear at M.impact). */
export const vanFront = (t: number) => {
  const v = 150;
  const x0 = -100;
  if (t <= M.brake) return x0 + v * t;
  const xb = x0 + v * M.brake;
  const tau = Math.min(t, M.impact) - M.brake;
  const T_ = M.impact - M.brake;
  const a = (2 * (v * T_ - (CAR.rear - xb))) / (T_ * T_);
  const x = xb + v * tau - (a * tau * tau) / 2;
  if (t <= M.impact) return x;
  return CAR.rear - 6 * Math.sin(clamp01((t - M.impact) / 0.4) * Math.PI) * (1 - clamp01((t - M.impact) / 0.4));
};

export interface StreetState {
  readonly van: number; // front x
  readonly carJolt: number;
  readonly umbrella: { readonly x: number; readonly y: number; readonly rot: number } | null;
  readonly hubcap: { readonly x: number; readonly y: number; readonly flat: number; readonly on: boolean };
  readonly rider: number | null; // x, or null when out of frame
  readonly glint: number;
}

/** The street at master time t. */
export const MASTER = (t: number): StreetState => {
  const ku = clamp01((t - M.umbrella0) / (M.umbrella1 - M.umbrella0));
  const umbrella = t < M.umbrella0 ? { x: 600, y: 696, rot: 0 } : { x: lerp(600, 705, ku), y: lerp(696, Y.nearLane - 12, Math.pow(ku, 1.5)), rot: ku * 300 };
  const jolt = t < M.impact ? 0 : 12 * Math.sin(clamp01((t - M.impact) / 0.35) * Math.PI) * (1 - clamp01((t - M.impact - 0.35) / 0.4)) + 4 * clamp01((t - M.impact) / 0.2);
  const kh = clamp01((t - M.hubcap0) / (M.hubcap1 - M.hubcap0));
  const hub = { x: CAR.rear + 74 + 30 * kh, y: lerp(Y.lane - 40, Y.lane - 6, kh * kh), flat: kh, on: t < M.hubcap0 };
  const kr = (t - M.rider0) / (M.rider1 - M.rider0);
  return {
    van: vanFront(t),
    carJolt: jolt,
    umbrella,
    hubcap: hub,
    rider: kr < 0 || kr > 1 ? null : lerp(2060, -160, kr),
    glint: t > M.glint0 && t < M.glint1 ? Math.sin(((t - M.glint0) / (M.glint1 - M.glint0)) * Math.PI) : 0,
  };
};
/** The street after the master (van stopped on the car, umbrella in the road, hubcap flat). */
export const AFTER: StreetState = { ...MASTER(M.dur), rider: null };

// ------------------------------------------------------------------ pieces
/** Blue delivery van, side view facing +x. `fx` = front x; wheels on `y`. Beacon always DARK. Driver = tinted silhouette. */
export const Van: React.FC<{ readonly fx: number; readonly y: number; readonly glint?: number; readonly doorOpen?: number; readonly driver?: boolean; readonly blankCab?: boolean; readonly spin?: number }> = ({
  fx,
  y,
  glint = 0,
  doorOpen = 0,
  driver = true,
  blankCab = false,
  spin = 0,
}) => {
  const x0 = fx - VAN.len;
  const top = y - 340;
  const cab = fx - 175;
  const wheel = (cx: number) => (
    <g key={cx}>
      <circle cx={cx} cy={y - 42} r={42} fill="#2b2d33" {...O} strokeWidth={3} />
      <circle cx={cx} cy={y - 42} r={20} fill="#c9ccd2" stroke={INK} strokeWidth={2} />
      <path d={`M ${cx} ${y - 42} l ${14 * Math.cos(spin)} ${14 * Math.sin(spin)}`} stroke="#6b6f78" strokeWidth={3} />
    </g>
  );
  return (
    <L kind="props">
      <g>
        <ellipse cx={fx - VAN.len / 2} cy={y + 2} rx={VAN.len / 2 + 10} ry={10} fill="#000" opacity={0.16} stroke="none" />
        {/* cargo box */}
        <rect x={x0} y={top} width={VAN.len - 175} height={300} rx={16} fill="#3b6fd8" {...O} strokeWidth={3} />
        <rect x={x0} y={top + 196} width={VAN.len - 175} height={22} fill="#ffffff" opacity={0.85} stroke="none" />
        <path d={`M ${x0 + 30} ${top + 30} L ${x0 + 30} ${top + 270} M ${x0 + 200} ${top + 30} L ${x0 + 200} ${top + 270}`} stroke="#2f5bb5" strokeWidth={3} />
        {/* cab */}
        <path d={`M ${cab} ${top + 300} L ${cab} ${top + 60} Q ${cab} ${top + 44} ${cab + 16} ${top + 44} L ${fx - 70} ${top + 44} L ${fx - 6} ${top + 190} L ${fx} ${top + 300} Z`} fill="#3b6fd8" {...O} strokeWidth={3} />
        {/* windscreen strip (slanted front) */}
        <path d={`M ${fx - 66} ${top + 52} L ${fx - 12} ${top + 182} L ${fx - 24} ${top + 186} L ${fx - 80} ${top + 56} Z`} fill="#bfe3f5" stroke={INK} strokeWidth={2} />
        {glint > 0.01 && <rect x={-9} y={-6} width={18} height={12} rx={2} fill="#ffffff" stroke="none" opacity={0.55 + 0.45 * glint} transform={`translate(${fx - 28} ${top + 162}) rotate(66)`} />}
        {/* cab side window (driver = tinted silhouette, no eyes; hands below the window line) */}
        <rect x={cab + 18} y={top + 64} width={112} height={102} rx={10} fill="#a9cfe6" stroke={INK} strokeWidth={2.4} />
        {driver && !blankCab && (
          <g opacity={0.55}>
            <circle cx={cab + 70} cy={top + 112} r={30} fill="#33415c" stroke="none" />
            <path d={`M ${cab + 38} ${top + 96} Q ${cab + 70} ${top + 64} ${cab + 102} ${top + 96} Z`} fill="#22304a" stroke="none" />
            <path d={`M ${cab + 40} ${top + 166} Q ${cab + 70} ${top + 138} ${cab + 100} ${top + 166} Z`} fill="#33415c" stroke="none" />
          </g>
        )}
        <path d={`M ${cab + 22} ${top + 78} L ${cab + 60} ${top + 70} M ${cab + 30} ${top + 92} L ${cab + 90} ${top + 80}`} stroke="#ffffff" strokeWidth={5} opacity={0.6} strokeLinecap="round" />
        {/* the witness can't see in: same glass, no driver, a dashed line just inside the frame + "?" (user, 2026-12-09:
            the old paper-white patch "is not fitting") */}
        {blankCab && (
          <g>
            <rect x={cab + 18} y={top + 64} width={112} height={102} rx={10} fill="#a9cfe6" stroke={INK} strokeWidth={2.4} />
            <rect x={cab + 27} y={top + 73} width={94} height={84} rx={6} fill="none" stroke="#3d405b" strokeWidth={2.4} strokeDasharray="9 7" />
            <T x={cab + 74} y={top + 132} t="?" size={44} c="#3d405b" />
          </g>
        )}
        {/* solid door below the window; opens outward (towards the viewer) when the driver gets out */}
        <g transform={doorOpen > 0 ? `translate(${cab + 6} 0) scale(${1 - 0.55 * doorOpen} 1) translate(${-(cab + 6)} 0)` : undefined}>
          <rect x={cab + 6} y={top + 52} width={140} height={244} rx={8} fill={doorOpen > 0 ? "#3466c9" : "none"} stroke={INK} strokeWidth={2.4} />
          <path d={`M ${cab + 112} ${top + 196} L ${cab + 132} ${top + 196}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        </g>
        {/* bumper + lights */}
        <rect x={fx - 14} y={top + 262} width={20} height={40} rx={6} fill="#c9ccd2" stroke={INK} strokeWidth={2} />
        <rect x={fx - 18} y={top + 214} width={14} height={22} rx={4} fill="#fff4c2" stroke={INK} strokeWidth={2} />
        {/* amber roof beacon — DARK the whole film */}
        <rect x={cab + 60} y={top + 34} width={56} height={12} rx={4} fill="#5b5f6b" stroke={INK} strokeWidth={2} />
        <path d={`M ${cab + 66} ${top + 34} Q ${cab + 88} ${top + 2} ${cab + 110} ${top + 34} Z`} fill="#b98a3a" stroke={INK} strokeWidth={2.2} />
        <path d={`M ${cab + 76} ${top + 26} Q ${cab + 84} ${top + 14} ${cab + 94} ${top + 14}`} stroke="#d9b46a" strokeWidth={3} fill="none" opacity={0.6} />
        {wheel(x0 + 110)}
        {wheel(fx - 110)}
      </g>
    </L>
  );
};

/** Parked silver hatchback, facing +x, rear at `rear`; `hub` = the loose rear hubcap's state. */
export const Hatchback: React.FC<{ readonly rear: number; readonly y: number; readonly hub: StreetState["hubcap"]; readonly dent?: number }> = ({ rear, y, hub, dent = 0 }) => {
  const x1 = rear + CAR.len;
  const top = y - 200;
  return (
    <L kind="props">
      <g>
        <ellipse cx={rear + CAR.len / 2} cy={y + 2} rx={CAR.len / 2 + 8} ry={9} fill="#000" opacity={0.16} stroke="none" />
        <path d={`M ${rear + 6} ${y - 40} L ${rear} ${top + 70} Q ${rear + 6} ${top + 40} ${rear + 40} ${top + 30} L ${rear + 70} ${top} L ${rear + 240} ${top} L ${x1 - 70} ${top + 56} L ${x1 - 8} ${top + 80} Q ${x1 + 6} ${top + 100} ${x1} ${y - 40} Z`} fill="#c7ccd4" {...O} strokeWidth={3} />
        <path d={`M ${rear + 64} ${top + 16} L ${rear + 150} ${top + 16} L ${rear + 150} ${top + 62} L ${rear + 40} ${top + 62} Z M ${rear + 166} ${top + 16} L ${rear + 236} ${top + 16} L ${x1 - 88} ${top + 62} L ${rear + 166} ${top + 62} Z`} fill="#a9cfe6" stroke={INK} strokeWidth={2} />
        <rect x={rear - 6} y={y - 92} width={16} height={36} rx={5} fill="#e05a4a" stroke={INK} strokeWidth={2} />
        {dent > 0.01 && <path d={`M ${rear + 2} ${y - 118} q 16 14 0 30`} fill="none" stroke={INK} strokeWidth={3} opacity={dent} />}
        {[rear + 74, x1 - 76].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy={y - 40} r={40} fill="#2b2d33" {...O} strokeWidth={3} />
            <circle cx={cx} cy={y - 40} r={14} fill="#8d929b" stroke="none" />
          </g>
        ))}
        {hub.on ? (
          <circle cx={rear + 74} cy={y - 40} r={27} fill="#e3e6ea" stroke={INK} strokeWidth={2.4} />
        ) : (
          <ellipse cx={hub.x} cy={hub.y} rx={27} ry={27 * (1 - 0.82 * hub.flat)} fill="#e3e6ea" stroke={INK} strokeWidth={2.4} />
        )}
      </g>
    </L>
  );
};

/** A red closed umbrella (lying), centre (x, y), rotation in degrees. */
export const Umbrella: React.FC<{ readonly x: number; readonly y: number; readonly rot?: number; readonly s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <L kind="props">
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M -52 0 L 30 -14 L 30 14 Z" fill="#e0402f" {...O} strokeWidth={2.4} />
      <path d="M 30 0 L 50 0" stroke={INK} strokeWidth={4} />
      <path d="M -52 0 L -66 0 q -10 0 -10 10" fill="none" stroke="#6b3a1e" strokeWidth={6} strokeLinecap="round" />
    </g>
  </L>
);

/** The round yellow clock on the bakery facade (the "bright yellow circle in the scene"). */
export const YellowClock: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly glow?: number }> = ({ x, y, r, glow = 0 }) => (
  <L kind="props">
    <g>
      {glow > 0.01 && <circle cx={x} cy={y} r={r + 22} fill="#ffe680" opacity={0.6 * glow} stroke="none" />}
      <circle cx={x} cy={y} r={r} fill="#ffd23f" {...O} strokeWidth={3} />
      <circle cx={x} cy={y} r={r * 0.78} fill="#fff4c2" stroke={INK} strokeWidth={1.6} />
      <path d={`M ${x} ${y} L ${x} ${y - r * 0.6} M ${x} ${y} L ${x + r * 0.42} ${y + 6}`} stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
    </g>
  </L>
);

/** Bread loaves stacked in the bakery window (bottom-left corner of the stack at x, base y). */
const Bread: React.FC<{ readonly x: number; readonly y: number; readonly n?: number }> = ({ x, y, n = 3 }) => (
  <g>
    {Array.from({ length: n }, (_, row) =>
      Array.from({ length: 4 - row }, (_, i) => (
        <g key={`${row}-${i}`} transform={`translate(${x + 50 + row * 42 + i * 84} ${y - 26 - row * 42})`}>
          <ellipse cx={0} cy={0} rx={44} ry={24} fill="#d99b55" {...O} strokeWidth={2.2} />
          <path d="M -20 -10 q 6 8 0 16 M 0 -14 q 6 10 0 20 M 20 -10 q 6 8 0 16" fill="none" stroke="#a5652c" strokeWidth={2.4} />
        </g>
      )),
    )}
  </g>
);

// ------------------------------------------------------------------ the street
export interface StreetOpts {
  /** Show Bea's head behind the bread (default true). */
  readonly bea?: boolean;
  /** Vic at the bus stop: "stand" (shopping in hand), or a custom node. */
  readonly vic?: React.ReactNode | "stand" | null;
  /** Extra things drawn on the road layer (characters out on the pavement…). */
  readonly front?: React.ReactNode;
  /** Things on the FAR pavement (behind the parked car and the van). */
  readonly pave?: React.ReactNode;
  readonly clockGlow?: number;
  readonly beaconRing?: number;
  readonly van?: Partial<React.ComponentProps<typeof Van>>;
  readonly hideVan?: boolean;
  /** Content shown INSIDE the bakery window (e.g. a Flow clip), above the bread, under the glass reflections. */
  readonly win?: React.ReactNode;
  /** Content shown in the pharmacy window (under the people on the pavement). */
  readonly pharmWin?: React.ReactNode;
  /** Steady neon on the three signs (default true: the SAME in every shot of the street, master included — user,
   *  2026-12-09 "they are not in sync"). Pass false where a NeonGroup with the same props draws them (lap-capable). */
  readonly neon?: boolean;
}

export const Street: React.FC<{ readonly s: StreetState; readonly now: number; readonly o?: StreetOpts }> = ({ s, now, o = {} }) => {
  const { bea = true, vic = "stand", clockGlow = 0 } = o;
  const W_ = BAKERY.win;
  return (
    <g>
      <L kind="bg">
        <defs>
          <linearGradient id="w17sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8fd0f2" />
            <stop offset="1" stopColor="#d9f1fb" />
          </linearGradient>
        </defs>
        <rect x={-100} y={-100} width={STREET_W + 200} height={Y.pave + 100} fill="url(#w17sky)" stroke="none" />
        <circle cx={1190} cy={96} r={50} fill="#fff1a8" stroke="none" opacity={0.9} />
        {[260, 980, 1420].map((cx, i) => (
          <g key={cx} opacity={0.9}>
            <ellipse cx={cx} cy={110 + i * 18} rx={90} ry={30} fill="#ffffff" stroke="none" />
            <ellipse cx={cx + 60} cy={96 + i * 18} rx={60} ry={28} fill="#ffffff" stroke="none" />
          </g>
        ))}
        {/* back pavement, kerb, road, near pavement */}
        <rect x={-100} y={Y.pave} width={STREET_W + 200} height={Y.kerb - Y.pave} fill="#e3ddd2" stroke="none" />
        <rect x={-100} y={Y.kerb} width={STREET_W + 200} height={Y.road - Y.kerb} fill="#b9b1a4" stroke="none" />
        <rect x={-100} y={Y.road} width={STREET_W + 200} height={Y.near - Y.road} fill="#8c919c" stroke="none" />
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={i * 180 - 40} y={(Y.lane + Y.nearLane) / 2 - 22} width={100} height={10} rx={5} fill="#f4f1ea" stroke="none" />
        ))}
        <rect x={-100} y={Y.near} width={STREET_W + 200} height={200} fill="#e3ddd2" stroke="none" />
        <rect x={-100} y={Y.near} width={STREET_W + 200} height={10} fill="#b9b1a4" stroke="none" />
      </L>
      {/* bakery */}
      <L kind="props">
        <rect x={BAKERY.x0} y={170} width={BAKERY.x1 - BAKERY.x0} height={Y.pave - 170} fill="#f6d9b8" {...O} strokeWidth={3} />
        <rect x={BAKERY.x0 + 60} y={196} width={360} height={84} rx={12} fill="#7a4a2a" {...O} strokeWidth={2.6} />
        <T x={BAKERY.x0 + 240} y={256} t="BAKERY" size={52} c="#fff4dc" />
        {Array.from({ length: 6 }, (_, i) => (
          <path key={i} d={`M ${BAKERY.x0 + 20 + i * 76} 300 L ${BAKERY.x0 + 96 + i * 76} 300 L ${BAKERY.x0 + 90 + i * 76} 356 Q ${BAKERY.x0 + 58 + i * 76} 374 ${BAKERY.x0 + 26 + i * 76} 356 Z`} fill={i % 2 ? "#fff4dc" : PAL.coral} {...O} strokeWidth={2.2} />
        ))}
        {/* window: dim interior + reflections (interior unreadable from outside), bread stack, Bea's head */}
        <rect x={W_.x} y={W_.y} width={W_.w} height={W_.h} fill="#6f8796" {...O} strokeWidth={3} />
        <clipPath id="w17win">
          <rect x={W_.x} y={W_.y} width={W_.w} height={W_.h} />
        </clipPath>
        <g clipPath="url(#w17win)">
          {bea && <Bea x={W_.x + 250} y={W_.y + 326} scale={0.8} facing={1} expression="neutral" />}
          <Bread x={W_.x + 20} y={W_.y + W_.h} n={3} />
          {o.win}
          <path d={`M ${W_.x + 40} ${W_.y + W_.h} L ${W_.x + 200} ${W_.y} L ${W_.x + 250} ${W_.y} L ${W_.x + 90} ${W_.y + W_.h} Z M ${W_.x + 260} ${W_.y + W_.h} L ${W_.x + 380} ${W_.y} L ${W_.x + 400} ${W_.y} L ${W_.x + 290} ${W_.y + W_.h} Z`} fill="#ffffff" opacity={0.28} stroke="none" />
        </g>
        <rect x={W_.x} y={W_.y} width={W_.w} height={W_.h} fill="none" stroke={INK} strokeWidth={6} />
        <rect x={BAKERY.door.x} y={BAKERY.door.y} width={BAKERY.door.w} height={BAKERY.door.h} fill="#9b5e34" {...O} strokeWidth={3} />
        <rect x={BAKERY.door.x + 22} y={BAKERY.door.y + 24} width={BAKERY.door.w - 44} height={110} rx={6} fill="#8aa7b6" stroke={INK} strokeWidth={2} />
        <circle cx={BAKERY.door.x + BAKERY.door.w - 22} cy={BAKERY.door.y + 160} r={7} fill="#ffd23f" stroke={INK} strokeWidth={2} />
        <rect x={BAKERY.door.x - 18} y={Y.pave - 4} width={BAKERY.door.w + 36} height={18} rx={4} fill="#cfc6b8" {...O} strokeWidth={2.4} />
      </L>
      <YellowClock x={BAKERY.clock.x} y={BAKERY.clock.y} r={BAKERY.clock.r} glow={clockGlow} />
      {/* pharmacy */}
      <L kind="props">
        <rect x={PHARM.x0} y={230} width={PHARM.x1 - PHARM.x0} height={Y.pave - 230} fill="#dfeee6" {...O} strokeWidth={3} />
        <rect x={PHARM.x0 + 120} y={254} width={300} height={70} rx={12} fill="#ffffff" {...O} strokeWidth={2.4} />
        <T x={PHARM.x0 + 270} y={304} t="PHARMACY" size={44} c="#2f7a5a" />
        <path d={`M ${PHARM.x0 + 60} 270 h 24 v 24 h 24 v 24 h -24 v 24 h -24 v -24 h -24 v -24 h 24 Z`} fill="#3fae5a" stroke={INK} strokeWidth={2} />
        <rect x={PHARM.x0 + 40} y={380} width={300} height={220} rx={8} fill="#bfe3f5" {...O} strokeWidth={3} />
        {o.pharmWin}
        <rect x={PHARM.x0 + 380} y={400} width={110} height={300} fill="#5f8f7a" {...O} strokeWidth={3} />
      </L>
      {/* lamp post */}
      <L kind="props">
        <rect x={1372} y={330} width={14} height={Y.pave - 330} fill="#4a4e5a" stroke={INK} strokeWidth={2} />
        <path d="M 1379 334 q 0 -40 50 -40 l 20 0" fill="none" stroke="#4a4e5a" strokeWidth={10} />
        <rect x={1430} y={290} width={50} height={22} rx={8} fill="#fff4c2" stroke={INK} strokeWidth={2} />
      </L>
      {/* bus stop */}
      <L kind="props">
        <rect x={STOP.x0} y={360} width={STOP.x1 - STOP.x0 - 60} height={18} rx={6} fill="#4a4e5a" stroke={INK} strokeWidth={2} />
        <rect x={STOP.x0 + 10} y={378} width={STOP.x1 - STOP.x0 - 80} height={240} fill="#d7eef0" opacity={0.55} stroke={INK} strokeWidth={2} />
        <rect x={STOP.x0 + 4} y={378} width={10} height={Y.pave - 378} fill="#4a4e5a" stroke="none" />
        <rect x={STOP.x1 - 76} y={378} width={10} height={Y.pave - 378} fill="#4a4e5a" stroke="none" />
        <rect x={STOP.x1 - 20} y={300} width={10} height={Y.pave - 300} fill="#4a4e5a" stroke={INK} strokeWidth={1.6} />
        <circle cx={STOP.x1 - 15} cy={290} r={34} fill="#e05a4a" stroke={INK} strokeWidth={2.4} />
        <T x={STOP.x1 - 15} y={302} t="BUS" size={26} c="#ffffff" />
      </L>
      {o.neon !== false && streetNeon(STREET_SIGNS).map((p) => <NeonLine key={p.id} d={p.d} color={p.color} w={p.w} />)}
      {vic === "stand" ? <Vic x={STOP.vic} y={Y.pave + 30} scale={PEOPLE_S} facing={-1} expression="neutral" leftItem={<ShoppingBag />} /> : vic}
      {o.pave}
      {/* road layer: parked car, van, umbrella, then the near-lane cyclist */}
      <g transform={`translate(${s.carJolt} 0)`}>
        <Hatchback rear={CAR.rear} y={Y.lane - 4} hub={s.hubcap.on ? s.hubcap : { ...s.hubcap, on: true }} dent={s.van >= CAR.rear - 2 ? 1 : 0} />
      </g>
      {!s.hubcap.on && (
        <L kind="props">
          <ellipse cx={s.hubcap.x} cy={s.hubcap.y} rx={27} ry={27 * (1 - 0.82 * s.hubcap.flat)} fill="#e3e6ea" stroke={INK} strokeWidth={2.4} />
        </L>
      )}
      {!o.hideVan && <Van fx={s.van} y={Y.lane} glint={s.glint} spin={s.van / 42} {...o.van} />}
      {s.umbrella && <Umbrella x={s.umbrella.x} y={s.umbrella.y} rot={s.umbrella.rot} />}
      {o.front}
      {s.rider !== null && <Cyclist x={s.rider} y={Y.near + 40} s={0.9} facing={-1} spin={-now * 600} />}
    </g>
  );
};

/** A paper shopping bag with a carton of eggs + a baguette poking out. Origin = the handle (for leftItem/rightItem). */
export const ShoppingBag: React.FC<{ readonly x?: number; readonly y?: number }> = ({ x = 0, y = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -10 0 q 10 -20 20 0" fill="none" stroke={INK} strokeWidth={3} />
    <path d="M -34 0 L 34 0 L 30 70 L -30 70 Z" fill="#e8c89a" {...O} strokeWidth={2.4} />
    <rect x={-22} y={-14} width={30} height={16} rx={3} fill="#fff4dc" stroke={INK} strokeWidth={2} />
    <path d="M 12 2 L 30 -40" stroke="#d99b55" strokeWidth={10} strokeLinecap="round" />
  </g>
);

/** Neon tubes for the street (NEVER in the master or its replays, never on the beacon, clock or umbrella — the film's
 *  test details). dx/dy shift the street (Bea's account draws it shifted). Mandatory neon: user, 2026-12-09. */
export const streetNeon = (ids: readonly ("bakery-win" | "bakery-sign" | "pharm-sign" | "bus-sign")[], dx = 0, dy = 0): NeonProp[] => {
  const all: Record<string, NeonProp> = {
    "bakery-win": rectProp("bakery-win", BAKERY.win.x - 12 + dx, BAKERY.win.y - 12 + dy, BAKERY.win.w + 24, BAKERY.win.h + 24, 10, NEO.orange, 3.4),
    "bakery-sign": rectProp("bakery-sign", BAKERY.x0 + 52 + dx, 188 + dy, 376, 100, 16, NEO.orange, 3.4),
    "pharm-sign": rectProp("pharm-sign", PHARM.x0 + 110 + dx, 244 + dy, 320, 90, 16, NEO.green, 3.4),
    "bus-sign": circleProp("bus-sign", STOP.x1 - 15 + dx, 290 + dy, 46, NEO.pink, 3.4),
  };
  return ids.map((k) => all[k]);
};

/** The street's neon set: the three signs (never the window under the van, the clock, the beacon or the umbrella). */
export const STREET_SIGNS = ["bakery-sign", "pharm-sign", "bus-sign"] as const;

/** Master time for a film time, given when the master starts (clamped to 0..11). */
export const masterT = (now: number, start: number) => Math.max(0, Math.min(M.dur, now - start));
export const ease01 = (now: number, a: number, b: number) => ease(now, a, b);
