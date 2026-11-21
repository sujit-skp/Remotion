import React from "react";
import {
  AbsoluteFill,
  Html5Audio,
  Sequence,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  Birds,
  Clouds,
  FarMountains,
  Hills,
  Kailash,
  LotusBack,
  LotusFront,
  Meadow,
  ORBIT,
  Sun,
} from "./Background";
import { Ganesha, GaneshaPose, HAND, Mouse } from "./Ganesha";
import { Kartikeya, RiderPose } from "./Kartikeya";
import { Parvati, Shiva } from "./Parents";
import { Defs, Heart, MangoArt, Sparkle } from "./shapes";
import {
  C,
  FONT,
  FPS,
  OUT,
  Pt,
  blink,
  bump,
  clamp01,
  ease,
  easeOut,
  mix,
  pop,
  qbez,
  ramp,
  window4,
  ink,
} from "./theme";

// Story script + timing windows: Stories/s8-ganesh-race/Story Script.txt
// 1 Beginning 0–5 · 2 Magic mango 5–10 · 3 Kartikeya flies 10–14 · 4 Idea 14–17 · 5 Three rounds 17–23 · 6 Win 23–27 · 7 Lesson 27–30

const lerpPt = (a: Pt, b: Pt, u: number): Pt => [
  mix(a[0], b[0], u),
  mix(a[1], b[1], u),
];

// ---------- Camera ----------
interface Cam {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}
const KEYS: [number, Cam][] = [
  [0, { x: 960, y: 560, z: 1.0 }],
  [4.8, { x: 960, y: 600, z: 1.12 }],
  [5.6, { x: 960, y: 580, z: 1.4 }],
  [9.6, { x: 985, y: 590, z: 1.45 }],
  [10.5, { x: 1300, y: 700, z: 1.55 }],
  [11.4, { x: 1330, y: 640, z: 1.45 }],
  [13.3, { x: 1300, y: 470, z: 1.3 }],
  [14.3, { x: 630, y: 720, z: 1.9 }],
  [16.6, { x: 645, y: 715, z: 1.85 }],
  [17.5, { x: 960, y: 690, z: 1.12 }],
  [22.8, { x: 960, y: 700, z: 1.15 }],
  [23.6, { x: 960, y: 690, z: 1.3 }],
  [26.6, { x: 960, y: 680, z: 1.32 }],
  [28.4, { x: 960, y: 580, z: 1.05 }],
  [30, { x: 960, y: 575, z: 1.03 }],
];
const camAt = (t: number): Cam => {
  for (let i = 0; i < KEYS.length - 1; i++) {
    const [ta, a] = KEYS[i];
    const [tb, b] = KEYS[i + 1];
    if (t <= tb) {
      const u = ease(ramp(t, ta, tb));
      return { x: mix(a.x, b.x, u), y: mix(a.y, b.y, u), z: mix(a.z, b.z, u) };
    }
  }
  return KEYS[KEYS.length - 1][1];
};

// Parallax layer: p = 1 moves with the world, smaller p = farther away
const Layer: React.FC<{
  readonly cam: Cam;
  readonly p: number;
  readonly children: React.ReactNode;
}> = ({ cam, p, children }) => {
  const z = 1 + (cam.z - 1) * p;
  const cx = 960 + (cam.x - 960) * p;
  const cy = 540 + (cam.y - 540) * p;
  return (
    <g transform={`translate(960 540) scale(${z}) translate(${-cx} ${-cy})`}>
      {children}
    </g>
  );
};

// ---------- Ganesha's three rounds ----------
const PHI0 = -1.066;
const RUN_T0 = 17.0;
const RUN_T1 = 22.8;
const ACC = 0.35;
const VMAX = 1 / (RUN_T1 - RUN_T0 - ACC);
const runProgress = (t: number) => {
  const D = RUN_T1 - RUN_T0;
  const tau = Math.min(Math.max(t - RUN_T0, 0), D);
  if (tau < ACC) return (VMAX * tau * tau) / (2 * ACC);
  if (tau < D - ACC) return VMAX * (ACC / 2 + tau - ACC);
  return 1 - (VMAX * (D - tau) * (D - tau)) / (2 * ACC);
};
export const LAP_TIMES = [
  RUN_T0 + 1 / 3 / VMAX + ACC / 2,
  RUN_T0 + 2 / 3 / VMAX + ACC / 2,
  RUN_T1,
];
const phiAt = (t: number) => PHI0 - 6 * Math.PI * runProgress(t);
const orbitPt = (phi: number): Pt => [
  ORBIT.cx + ORBIT.rx * Math.sin(phi),
  ORBIT.cy + ORBIT.ry * Math.cos(phi),
];
const depthScale = (y: number) => 0.8 + (0.2 * (y - 705)) / 230;
const G_START = orbitPt(PHI0);
const G_SIZE = 0.92;

interface GState {
  readonly x: number;
  readonly y: number;
  readonly s: number;
  readonly face: number;
  readonly behind: boolean;
  readonly pose: GaneshaPose;
}

const ganeshaAt = (t: number): GState => {
  const open = blink(t, 1);
  const running = t > RUN_T0 && t < RUN_T1;
  const phi = phiAt(t);
  const [x, y] = running ? orbitPt(phi) : G_START;
  const s = G_SIZE * depthScale(y);
  const c = Math.cos(phi);

  let face = 1;
  if (t >= 16.75 && t <= RUN_T0)
    face = mix(1, -1, ease(ramp(t, 16.75, RUN_T0)));
  else if (running)
    face = (c > 0 ? -1 : 1) * mix(0.6, 1, clamp01(Math.abs(c) * 3));
  else if (t > RUN_T1)
    face = mix(-1, 1, ease(ramp(t, RUN_T1 + 0.05, RUN_T1 + 0.35)));

  let handL = HAND.restL;
  let handR = HAND.restR;
  let look: Pt = [0.2, 0];
  let mouth: GaneshaPose["mouth"] = "smile";
  let tilt = Math.sin(t * 1.4) * 2;
  let hop = 0;
  let happyEyes = false;
  let wideEyes = 0;
  let brow = 0;
  let walk = 0;
  let mango = false;
  let mangoY = -150;
  const phase = runProgress(t) * Math.PI * 2 * 38;

  // 1: wave hello
  const wv = window4(t, 1.2, 1.45, 2.4, 2.65);
  handR = lerpPt(
    handR,
    [HAND.waveR[0] + Math.sin(t * 13) * 14, HAND.waveR[1]],
    wv,
  );
  if (t > 1.2 && t < 2.7) mouth = "big";
  // 2: wow, a mango!
  if (t > 5.3 && t < 9.9) {
    look = [0.4, -1];
    if (t < 6.5) {
      mouth = "o";
      wideEyes = 1;
      brow = 1;
    }
  }
  // 3: watching Kartikeya fly away
  if (t > 10.1 && t < 13.8) {
    look = [1, -0.4 - ramp(t, 10.9, 12.5) * 0.6];
    brow = 0.7;
    if (t > 10.9 && t < 12.2) mouth = "o";
  }
  // 4: thinking… then the idea
  const th = window4(t, 14.2, 14.5, 15.8, 16.05);
  handR = lerpPt(
    handR,
    [HAND.scratchR[0] + Math.sin(t * 16) * 5, HAND.scratchR[1]],
    th,
  );
  handL = lerpPt(handL, HAND.bellyL, th);
  if (t > 14.2 && t < 16.05) {
    look = [-0.5, -1];
    tilt = Math.sin((t - 14.2) * 3.2) * 9;
    brow = 0.5;
  }
  const idea = window4(t, 16.05, 16.2, 16.55, 16.8);
  handL = lerpPt(handL, HAND.upL, idea);
  handR = lerpPt(handR, HAND.upR, idea);
  if (t >= 16.05 && t < RUN_T0) {
    mouth = "big";
    wideEyes = 1;
    brow = 1;
    look = [0, -0.3];
  }
  hop += bump(t, 16.05, 16.45) * 44;
  // 5: running three rounds
  if (running) {
    walk = clamp01(Math.min((t - RUN_T0) / 0.25, (RUN_T1 - t) / 0.25));
    const sw = Math.sin(phase) * 22 * walk;
    handL = lerpPt(handL, [-78 - sw * 0.3, -128 + sw], walk);
    handR = lerpPt(handR, [78 + sw * 0.3, -128 - sw], walk);
    mouth = "big";
    look = [1, 0];
    tilt = Math.sin(phase) * 3;
  }
  // 6: namaste to his parents, then the mango arrives
  const nm = window4(t, 23.15, 23.4, 24.55, 24.8);
  handL = lerpPt(handL, HAND.namasteL, nm);
  handR = lerpPt(handR, HAND.namasteR, nm);
  if (t > 23.3 && t < 24.7) {
    happyEyes = true;
    tilt = 6;
  }
  const ct = ramp(t, 24.7, 25.1) * (1 - ramp(t, 25.8, 26.15));
  handL = lerpPt(handL, HAND.catchL, ct);
  handR = lerpPt(handR, HAND.catchR, ct);
  if (t > 24.7 && t < 25.9) {
    look = [0.3, -1];
    mouth = "o";
    brow = 1;
  }
  if (t >= 25.8) {
    mango = true;
    const down = ease(ramp(t, 25.8, 26.15));
    mangoY = mix(-312, -136, down);
    handL = lerpPt(HAND.catchL, HAND.holdL, down);
    handR = lerpPt(HAND.catchR, HAND.holdR, down);
    mouth = "big";
    look = [0, 0];
    hop += bump(t, 26.15, 26.55) * 40;
    if (t > 26.3) happyEyes = true;
    if (t > 27.6) {
      happyEyes = false;
      mouth = "smile";
    }
  }

  return {
    x,
    y,
    s,
    face,
    behind: running && c < 0,
    pose: {
      handL,
      handR,
      walk,
      phase,
      look,
      open,
      happyEyes,
      wideEyes,
      mouth,
      tilt,
      hop,
      back: running && c < -0.2,
      mango,
      mangoY,
      brow,
    },
  };
};

// ---------- Kartikeya's flight ----------
const K_BASE: Pt = [1390, 905];
const K_SIZE = 0.9;
const FLY_OUT: [Pt, Pt, Pt] = [K_BASE, [1450, 500], [2000, -300]];
const FLY_IN: [Pt, Pt, Pt] = [[2320, -420], [1720, 420], K_BASE];

interface KState {
  readonly x: number;
  readonly y: number;
  readonly s: number;
  readonly face: number;
  readonly rot: number;
  readonly flying: number;
  readonly pose: RiderPose;
}

const kartikAt = (t: number): KState => {
  let [x, y] = K_BASE;
  let s = K_SIZE;
  let rot = 0;
  let face = -1;
  const outU = Math.pow(ramp(t, 10.9, 13.6), 1.5);
  const inR = ramp(t, 23.4, 24.9);
  const inU = 1 - (1 - inR) * (1 - inR);
  if (t > 10.9 && t < 23.4) {
    [x, y] = qbez(...FLY_OUT, outU);
    s = mix(K_SIZE, 0.6, outU);
    rot = -16 * ramp(t, 10.9, 11.3);
  } else if (t >= 23.4) {
    [x, y] = qbez(...FLY_IN, inU);
    s = mix(0.6, K_SIZE, inU);
    rot = 14 * (1 - ramp(t, 24.4, 24.9));
  }
  if (t > 10.3 && t <= 23.4) face = mix(-1, 1, ease(ramp(t, 10.3, 10.6)));

  const flap = ramp(t, 10.4, 10.6) * (1 - ramp(t, 24.7, 25.1));
  const wing = mix(0, -40 + Math.sin(t * 26) * 42, flap);
  const fan = 1 - ramp(t, 10.45, 10.8) + ramp(t, 24.8, 25.3);
  const tuck = ramp(t, 10.9, 11.2) * (1 - ramp(t, 24.5, 24.85));

  let hand: Pt = [34, -40];
  let look: Pt = [0.6, 0];
  let mouth: RiderPose["mouth"] = "smile";
  let wide = 0;
  const wv = window4(t, 2.3, 2.55, 3.4, 3.65);
  hand = lerpPt(hand, [44 + Math.sin(t * 13) * 12, -172], wv);
  if (t > 2.3 && t < 3.7) mouth = "big";
  if (t > 5.3 && t < 9.8) look = [1, -1];
  const pt = window4(t, 9.8, 10.05, 10.35, 10.5);
  hand = lerpPt(hand, [70, -196], pt);
  if (t > 9.8 && t < 13.5) {
    mouth = "big";
    look = [1, -0.3];
  }
  if (t > 25.0 && t < 26.8) {
    wide = 1;
    mouth = "o";
    look = [1, 0.2];
    hand = lerpPt(hand, [48, -150], window4(t, 25.0, 25.25, 26.5, 26.8));
  }
  const cheer = ramp(t, 27.3, 27.6);
  hand = lerpPt(hand, [44 + Math.sin(t * 12) * 12, -176], cheer);
  if (t > 27.3) mouth = "big";

  return {
    x,
    y,
    s,
    face,
    rot,
    flying: tuck,
    pose: {
      fan: clamp01(fan),
      wing,
      tuck,
      hand,
      look,
      open: blink(t, 3),
      wide,
      mouth,
      birdOpen: blink(t, 4),
    },
  };
};

// ---------- Small effects ----------
const Dust: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly t: number;
  readonly at: number;
}> = ({ x, y, t, at }) => {
  const u = ramp(t, at, at + 0.7);
  if (u <= 0 || u >= 1) return null;
  return (
    <g opacity={1 - u}>
      {[-1, -0.4, 0.4, 1].map((d) => (
        <circle
          key={d}
          cx={x + d * (40 + u * 90)}
          cy={y - 10 - u * 20 * (1 - Math.abs(d) * 0.3)}
          r={14 + u * 22}
          fill="#fff6e0"
        />
      ))}
    </g>
  );
};

const Bulb: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly t: number;
}> = ({ x, y, t }) => {
  const s = pop(t, 16.05, 0.35) * (1 - ramp(t, 16.8, 17.05));
  if (s <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={70} fill="url(#mangoGlow)" />
      <g transform={`rotate(${t * 60})`}>
        {new Array(8).fill(true).map((_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 45})`}
            d="M0 -46 L0 -64"
            stroke="#ffcf33"
            strokeWidth={7}
            strokeLinecap="round"
          />
        ))}
      </g>
      <circle
        cy={-4}
        r={30}
        fill="url(#bulb)"
        stroke={ink("url(#bulb)")}
        strokeWidth={4.5}
      />
      <path
        d="M-8 4 L-4 -8 L4 -8 L8 4"
        stroke="#e39b10"
        strokeWidth={3.5}
        fill="none"
        strokeLinecap="round"
      />
      <rect
        x={-14}
        y={24}
        width={28}
        height={18}
        rx={5}
        fill="#9aa3b5"
        stroke={ink("#9aa3b5")}
        strokeWidth={4}
      />
      <path d="M-14 31 L14 31" stroke={ink("#9aa3b5")} strokeWidth={3} />
    </g>
  );
};

// A tiny spinning world with a ring, to show "three rounds of the world"
const Globe: React.FC<{ readonly t: number }> = ({ t }) => {
  const s = pop(t, 7.55, 0.4) * (1 - ramp(t, 9.6, 9.9));
  if (s <= 0.01) return null;
  const a = ramp(t, 7.9, 9.4) * Math.PI * 2 * 3;
  const dot: Pt = [Math.cos(a) * 92, Math.sin(a) * 30];
  const front = Math.sin(a) > 0;
  return (
    <g transform={`translate(1262 330) scale(${s})`}>
      <g transform="rotate(-14)">
        <ellipse
          rx={92}
          ry={30}
          fill="none"
          stroke="#ffffff"
          strokeWidth={5}
          strokeDasharray="12 10"
          opacity={0.9}
        />
        {!front && (
          <circle
            cx={dot[0]}
            cy={dot[1]}
            r={11}
            fill={C.gold}
            stroke={ink(C.gold)}
            strokeWidth={3.5}
          />
        )}
      </g>
      <circle
        r={52}
        fill="url(#earth)"
        stroke={ink("url(#earth)")}
        strokeWidth={5}
      />
      <path
        d="M-30 -26 C-10 -34 4 -20 -6 -8 C-16 4 -34 -4 -30 -26Z M10 6 C26 0 40 12 30 28 C18 38 4 26 10 6Z M18 -36 C28 -38 36 -30 30 -24 C24 -22 16 -28 18 -36Z"
        fill="#5cc462"
        stroke={ink("#5cc462")}
        strokeWidth={3}
      />
      <g transform="rotate(-14)">
        {front && (
          <circle
            cx={dot[0]}
            cy={dot[1]}
            r={11}
            fill={C.gold}
            stroke={ink(C.gold)}
            strokeWidth={3.5}
          />
        )}
      </g>
      <g transform={`translate(96 -58) scale(${pop(t, 7.9, 0.35)})`}>
        <circle r={36} fill={C.red} stroke={ink(C.red)} strokeWidth={4.5} />
        <text
          textAnchor="middle"
          y={15}
          fontFamily={FONT}
          fontWeight={800}
          fontSize={44}
          fill="#fff"
        >
          ×3
        </text>
      </g>
    </g>
  );
};

const PETAL_COLS = ["#ff8fb3", "#ffd23f", "#ff9f43", "#ffffff", "#ff6f91"];
const Petals: React.FC<{ readonly t: number; readonly cam: Cam }> = ({
  t,
  cam,
}) => {
  if (t < 25.9) return null;
  const e = t - 25.9;
  return (
    <g>
      {new Array(46).fill(true).map((_, i) => {
        const x =
          cam.x - 1000 + random(`px${i}`) * 2000 + Math.sin(e * 1.5 + i) * 30;
        const y =
          cam.y -
          620 -
          random(`py${i}`) * 700 +
          e * (170 + random(`pv${i}`) * 80);
        return (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={11}
            ry={6}
            transform={`rotate(${e * 120 + i * 40} ${x} ${y})`}
            fill={PETAL_COLS[i % PETAL_COLS.length]}
            stroke={ink(PETAL_COLS[i % PETAL_COLS.length])}
            strokeWidth={2}
            opacity={Math.min(1, e * 2)}
          />
        );
      })}
    </g>
  );
};

// ---------- Sound effects (shared library in Stories/sfx → BazingaReality/public/sfx) ----------
const FILE_LEVEL: Record<string, number> = {
  "heavenly-shimmer1": 0.019,
  "heavenly-shimmer2": 0.032,
};
const SFX: { at: number; name: string; len?: number }[] = [
  { at: 0.3, name: "heavenly-shimmer" },
  { at: 1.3, name: "pop-small" },
  { at: 2.4, name: "pop-small" },
  { at: 5.3, name: "pop" },
  { at: 5.35, name: "heavenly-shimmer1" },
  { at: 7.55, name: "pop-small" },
  { at: 7.9, name: "whoosh-soft", len: 1.5 },
  { at: 9.8, name: "pop-small" },
  { at: 10.3, name: "swipe" },
  { at: 10.55, name: "swipe" },
  { at: 10.9, name: "whoosh" },
  { at: 11.5, name: "whoosh-soft", len: 1.6 },
  { at: 13.4, name: "whoosh-soft", len: 0.9 },
  { at: 14.35, name: "clock-tick", len: 1.6 },
  { at: 16.05, name: "ding" },
  { at: 16.1, name: "boing", len: 0.7 },
  { at: 16.8, name: "swipe" },
  { at: 17.0, name: "footsteps", len: 2.7 },
  { at: 19.7, name: "footsteps", len: 2.7 },
  { at: 22.4, name: "footsteps", len: 0.4 },
  ...LAP_TIMES.map((at) => ({ at, name: "pop" })),
  { at: 23.3, name: "heavenly-shimmer2" },
  { at: 23.5, name: "whoosh-soft", len: 1.4 },
  { at: 24.85, name: "heavenly-shimmer" },
  { at: 24.95, name: "pop-small" },
  { at: 25.85, name: "ding" },
  { at: 26.2, name: "boing", len: 0.6 },
  { at: 27.8, name: "heavenly-shimmer1" },
  { at: 27.85, name: "pop" },
];

const Sfx: React.FC = () => (
  <>
    {SFX.map((c, i) => {
      const frames = Math.round((c.len ?? 3) * FPS);
      const level = FILE_LEVEL[c.name] ?? 1;
      return (
        <Sequence
          key={i}
          from={Math.round(c.at * FPS)}
          durationInFrames={frames}
          layout="none"
          name={`sfx ${c.name}`}
        >
          <Html5Audio
            src={staticFile(`sfx/${c.name}.mp3`)}
            volume={(f) =>
              level *
              interpolate(f, [frames - 6, frames], [1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      );
    })}
  </>
);

// ---------- Screen overlays ----------
const outline = (w: number, col: string): React.CSSProperties => ({
  WebkitTextStroke: `${w}px ${col}`,
  paintOrder: "stroke fill",
});

const Title: React.FC<{ readonly t: number }> = ({ t }) => {
  const s = pop(t, 0.5, 0.5);
  const o = 1 - ramp(t, 4.2, 4.6);
  if (s <= 0.01 || o <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: 58,
        left: 0,
        right: 0,
        textAlign: "center",
        transform: `scale(${s}) translateY(${(1 - o) * -40}px)`,
        opacity: o,
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 150,
          lineHeight: 1.15,
          color: "#fff",
          ...outline(18, "#e8590c"),
          textShadow: "0 10px 0 #9c3a06, 0 16px 30px rgba(0,0,0,0.25)",
        }}
      >
        गणेश जी की दौड़
      </div>
      <div
        style={{
          display: "inline-block",
          marginTop: 6,
          padding: "4px 34px",
          borderRadius: 40,
          background: "#ffd23f",
          border: `6px solid ${ink("#ffd23f")}`,
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 44,
          color: OUT,
          transform: `scale(${pop(t, 1.0, 0.4)})`,
        }}
      >
        एक प्यारी सी कहानी
      </div>
    </div>
  );
};

const LapCounter: React.FC<{ readonly t: number }> = ({ t }) => {
  const s = pop(t, 17.0, 0.4) * (1 - ramp(t, 23.2, 23.5));
  if (s <= 0.01) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: 44,
        right: 50,
        padding: "14px 26px 18px",
        borderRadius: 36,
        background: "rgba(255,255,255,0.92)",
        border: `6px solid ${ink("#f1ece2")}`,
        transform: `scale(${s})`,
        transformOrigin: "top right",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 44,
          color: OUT,
          lineHeight: 1.1,
        }}
      >
        चक्कर
      </div>
      <div style={{ display: "flex", gap: 16, marginTop: 8 }}>
        {LAP_TIMES.map((at, i) => {
          const done = t >= at;
          const ps = done ? pop(t, at, 0.35) : 1;
          return (
            <div
              key={i}
              style={{
                width: 84,
                height: 84,
                borderRadius: 42,
                border: `6px solid ${done ? ink("#ff8c1a") : ink("#f1ece2")}`,
                background: done ? "#ff8c1a" : "#f1ece2",
                color: done ? "#fff" : "#c9bfae",
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: 56,
                lineHeight: "84px",
                transform: `scale(${ps})`,
              }}
            >
              {i + 1}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Lesson: React.FC<{ readonly t: number }> = ({ t }) => {
  const s = pop(t, 27.8, 0.5);
  if (s <= 0.01) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: 40,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          transform: `scale(${s})`,
          padding: "10px 60px 20px",
          borderRadius: 50,
          background: "linear-gradient(#fff9e8, #ffe9b8)",
          border: `7px solid ${ink("#ffe9b8")}`,
          boxShadow: "0 12px 0 rgba(59,36,23,0.35)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 40,
            color: "#e8590c",
          }}
        >
          ❤ सीख ❤
        </div>
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 72,
            lineHeight: 1.15,
            color: OUT,
          }}
        >
          माता-पिता ही हमारी पूरी दुनिया हैं
        </div>
      </div>
    </div>
  );
};

// ---------- The film ----------
export const GANESH_RACE_V2_DURATION = 30 * FPS;

// V2: same film, every shape outlined in a deeper shade of its own colour
export const GaneshRaceV2: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const cam = camAt(t);
  const g = ganeshaAt(t);
  const k = kartikAt(t);

  const mangoShown = t >= 5.3 && t < 25.8;
  const mangoFly = ease(ramp(t, 24.85, 25.8));
  const hold: Pt = [g.x, g.y + (-312 - g.pose.hop) * g.s];
  const mangoPos: Pt =
    mangoFly > 0
      ? qbez([962, 350], [740, 330], hold, mangoFly)
      : [962, 350 + Math.sin(t * 2.2) * 9];
  const mangoS = pop(t, 5.3, 0.45) * mix(1.25, g.s * 0.78, mangoFly);

  const ganeshaNode = (
    <g transform={`translate(${g.x} ${g.y}) scale(${g.s * g.face} ${g.s})`}>
      <Ganesha t={t} pose={g.pose} />
    </g>
  );
  // Dust behind his feet while he runs, split by depth
  const dust = (behind: boolean) =>
    t > RUN_T0 && t < RUN_T1 + 0.5
      ? new Array(7).fill(true).map((_, i) => {
          const tk = t - (i + 1) * 0.07;
          if (tk < RUN_T0 || tk > RUN_T1) return null;
          const ph = phiAt(tk);
          if (Math.cos(ph) < 0 !== behind) return null;
          const [dx, dy] = orbitPt(ph);
          return (
            <circle
              key={i}
              cx={dx}
              cy={dy - 8}
              r={(10 + i * 5) * depthScale(dy)}
              fill="#fff6e0"
              opacity={0.55 * (1 - i / 7)}
            />
          );
        })
      : null;

  const hearts =
    t > 23.3 && t < 25.8
      ? new Array(6).fill(true).map((_, i) => {
          const u = ramp(t, 23.35 + i * 0.28, 24.75 + i * 0.28);
          if (u <= 0 || u >= 1) return null;
          return (
            <Heart
              key={i}
              x={g.x + 50 + u * 230 + Math.sin(u * 9 + i) * 18}
              y={g.y - 300 * g.s - u * 170}
              s={pop(u, 0, 0.25) * (0.9 + (i % 3) * 0.2)}
              opacity={1 - ramp(u, 0.7, 1)}
            />
          );
        })
      : null;

  const speed = k.flying > 0.5 && t < 13.6 ? 1 : t > 23.4 && t < 24.6 ? 1 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#aee0ff" }}>
      <svg
        viewBox="0 0 1920 1080"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <Defs />
        <rect width={1920} height={1080} fill="url(#sky)" />
        <Layer cam={cam} p={0.1}>
          <Sun t={t} />
        </Layer>
        <Layer cam={cam} p={0.22}>
          <Clouds t={t} />
          <Birds t={t} />
        </Layer>
        <Layer cam={cam} p={0.4}>
          <FarMountains />
        </Layer>
        <Layer cam={cam} p={0.5}>
          <Kailash t={t} />
        </Layer>
        <Layer cam={cam} p={0.75}>
          <Hills />
        </Layer>
        <Layer cam={cam} p={1}>
          <Meadow t={t} />
          {dust(true)}
          {g.behind && ganeshaNode}
          <LotusBack />
          <g transform="translate(850 772)">
            <Shiva t={t} bless={ease(ramp(t, 26.0, 26.5))} open={blink(t, 2)} />
          </g>
          <g transform="translate(1072 772)">
            <Parvati
              t={t}
              open={blink(t, 5)}
              happy={t > 23.3 && t < 24.8}
              look={
                t > 5.3 && t < 9.8
                  ? [-0.6, -1]
                  : t > 10.2 && t < 13.6
                    ? [1, -0.6]
                    : t > RUN_T0 && t < RUN_T1
                      ? [clamp01((g.x - 700) / 700) * 2 - 1, 0.3]
                      : t >= RUN_T1
                        ? [-1, 0.3]
                        : [0, 0]
              }
              pose={{
                present:
                  ease(ramp(t, 5.0, 5.5)) * (1 - ease(ramp(t, 9.6, 10.1))),
                heart:
                  ease(ramp(t, 23.2, 23.7)) * (1 - ease(ramp(t, 25.6, 26.0))),
                bless: ease(ramp(t, 26.1, 26.6)),
              }}
            />
          </g>
          <LotusFront />
          {dust(false)}
          <g transform="translate(425 925) scale(0.95)">
            <Mouse
              t={t}
              open={blink(t, 6)}
              hop={
                bump(t, 16.1, 16.45) * 30 +
                LAP_TIMES.reduce((a, at) => a + bump(t, at, at + 0.3) * 18, 0) +
                bump(t, 26.15, 26.55) * 34
              }
            />
          </g>
          {!g.behind && ganeshaNode}
          <Dust x={K_BASE[0]} y={K_BASE[1]} t={t} at={10.9} />
          <Dust x={K_BASE[0]} y={K_BASE[1]} t={t} at={24.85} />
          {/* Kartikeya + peacock */}
          <g
            transform={`translate(${k.x} ${k.y}) rotate(${k.rot * k.face}) scale(${k.s * k.face} ${k.s})`}
          >
            {speed > 0 &&
              [-150, -110, -70].map((dy, i) => (
                <path
                  key={dy}
                  d={`M${-150 - i * 30} ${dy} L${-300 - i * 40} ${dy + 10}`}
                  stroke="#ffffff"
                  strokeWidth={9}
                  strokeLinecap="round"
                  opacity={0.75}
                />
              ))}
            <Kartikeya t={t} pose={k.pose} />
          </g>
          <Globe t={t} />
          <Bulb x={g.x + 10 * g.s} y={g.y - 455 * g.s} t={t} />
          {hearts}
          {mangoShown && (
            <g
              transform={`translate(${mangoPos[0]} ${mangoPos[1]}) rotate(${Math.sin(t * 2) * 8 + mangoFly * 360}) scale(${mangoS})`}
            >
              <MangoArt glow={1} />
            </g>
          )}
          {mangoShown &&
            [0, 1, 2, 3].map((i) => {
              const a = t * 2.2 + (i * Math.PI) / 2;
              return (
                <Sparkle
                  key={i}
                  x={mangoPos[0] + Math.cos(a) * 80 * mangoS}
                  y={mangoPos[1] + Math.sin(a) * 60 * mangoS}
                  s={(0.7 + Math.sin(t * 7 + i) * 0.35) * clamp01(mangoS)}
                  rot={t * 90}
                />
              );
            })}
          {t > 25.8 &&
            [0, 1, 2, 3, 4].map((i) => {
              const a = t * 1.6 + (i * Math.PI * 2) / 5;
              const [hx, hy] = [
                g.x,
                g.y + (g.pose.mangoY ?? -150) * g.s - g.pose.hop * g.s,
              ];
              return (
                <Sparkle
                  key={i}
                  x={hx + Math.cos(a) * 90}
                  y={hy + Math.sin(a) * 70}
                  s={
                    easeOut(ramp(t, 25.8, 26.1)) *
                    (0.6 + Math.sin(t * 6 + i) * 0.3)
                  }
                  rot={t * 80}
                />
              );
            })}
          <Petals t={t} cam={cam} />
        </Layer>
      </svg>

      <Title t={t} />
      <LapCounter t={t} />
      <Lesson t={t} />
      <AbsoluteFill
        style={{
          backgroundColor: "#fffaf0",
          opacity: 1 - ramp(t, 0, 0.6) + ramp(t, 29.5, 30),
        }}
      />
      <Sfx />
    </AbsoluteFill>
  );
};
