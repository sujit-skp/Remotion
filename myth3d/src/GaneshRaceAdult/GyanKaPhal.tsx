import React from "react";
import { loadFont } from "@remotion/google-fonts/TiroDevanagariHindi";
import { AbsoluteFill, Html5Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { LotusBack, LotusFront, ORBIT } from "../GaneshRace/Background";
import { AdultParvati, AdultShiva } from "./cast";
import { AH, AdultGanesha, AdultGaneshaPose, AdultKartikeya, AdultMouse, AdultRiderPose, FRUIT_Y } from "./cast2";
import { Defs, MangoArt, Sparkle } from "../GaneshRace/shapes";
import { FPS, Pt, blink, clamp01, ease, mix, qbez, ramp, window4 } from "../GaneshRace/theme";
import { AdultDefs, Cosmos, FarRidge, Ground, KailashSil, MidRidge, Mist, Stars, SunDisc } from "./set";

// Adult retelling of s8. Script + timing windows: Stories/s9-gyan-ka-phal/Story Script.txt
// 1 Fruit 0–5 · 2 Condition 5–10 · 3 Speed 10–15 · 4 Question 15–19 · 5 Circle 19–24 · 6 Return 24–27 · 7 Point 27–30

const SERIF = loadFont("normal", { weights: ["400"], subsets: ["devanagari", "latin"] }).fontFamily;

export const GYAN_DURATION = 30 * FPS;

const lerpPt = (a: Pt, b: Pt, u: number): Pt => [mix(a[0], b[0], u), mix(a[1], b[1], u)];
const cubic = (p: [Pt, Pt, Pt, Pt], u: number): Pt => {
  const v = 1 - u;
  const w = [v * v * v, 3 * v * v * u, 3 * v * u * u, u * u * u];
  return [p.reduce((s, q, i) => s + q[0] * w[i], 0), p.reduce((s, q, i) => s + q[1] * w[i], 0)];
};

// ---------- Camera: slow, deliberate moves ----------
interface Cam {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}
const KEYS: [number, Cam][] = [
  [0, { x: 960, y: 540, z: 1.0 }],
  [5.0, { x: 960, y: 560, z: 1.1 }],
  [9.4, { x: 962, y: 520, z: 1.32 }],
  [10.6, { x: 1250, y: 640, z: 1.35 }],
  [12.6, { x: 1120, y: 430, z: 1.1 }],
  [14.8, { x: 900, y: 420, z: 1.0 }],
  [16.0, { x: 620, y: 700, z: 1.7 }],
  [18.6, { x: 640, y: 690, z: 1.76 }],
  [19.8, { x: 960, y: 640, z: 1.08 }],
  [24.0, { x: 960, y: 650, z: 1.12 }],
  [25.0, { x: 1000, y: 650, z: 1.2 }],
  [27.0, { x: 960, y: 640, z: 1.22 }],
  [30, { x: 960, y: 560, z: 1.0 }],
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
const Layer: React.FC<{ readonly cam: Cam; readonly p: number; readonly children: React.ReactNode }> = ({ cam, p, children }) => {
  const z = 1 + (cam.z - 1) * p;
  const cx = 960 + (cam.x - 960) * p;
  const cy = 540 + (cam.y - 540) * p;
  return <g transform={`translate(960 540) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;
};

// ---------- Ganesha: three quiet circles ----------
const PHI0 = -1.066;
const WALK_T0 = 19.3;
const WALK_T1 = 23.9;
const ACC = 0.4;
const VMAX = 1 / (WALK_T1 - WALK_T0 - ACC);
const walkProgress = (t: number) => {
  const D = WALK_T1 - WALK_T0;
  const tau = Math.min(Math.max(t - WALK_T0, 0), D);
  if (tau < ACC) return (VMAX * tau * tau) / (2 * ACC);
  if (tau < D - ACC) return VMAX * (ACC / 2 + tau - ACC);
  return 1 - (VMAX * (D - tau) * (D - tau)) / (2 * ACC);
};
const LAPS = [WALK_T0 + 1 / 3 / VMAX + ACC / 2, WALK_T0 + 2 / 3 / VMAX + ACC / 2, WALK_T1];
const phiAt = (t: number) => PHI0 - 6 * Math.PI * walkProgress(t);
const orbitPt = (phi: number, grow = 0): Pt => [ORBIT.cx + (ORBIT.rx + grow) * Math.sin(phi), ORBIT.cy + (ORBIT.ry + grow * 0.28) * Math.cos(phi)];
const depthScale = (y: number) => 0.8 + (0.2 * (y - 705)) / 230;
const G_START = orbitPt(PHI0);

interface GState {
  readonly x: number;
  readonly y: number;
  readonly s: number;
  readonly face: number;
  readonly behind: boolean;
  readonly pose: AdultGaneshaPose;
}

const ganeshaAt = (t: number): GState => {
  const walking = t > WALK_T0 && t < WALK_T1;
  const phi = phiAt(t);
  const [x, y] = walking ? orbitPt(phi) : G_START;
  const c = Math.cos(phi);
  let face = 1;
  if (t >= 19.0 && t <= WALK_T0) face = mix(1, -1, ease(ramp(t, 19.0, WALK_T0)));
  else if (walking) face = (c > 0 ? -1 : 1) * mix(0.6, 1, clamp01(Math.abs(c) * 3));
  else if (t > WALK_T1) face = mix(-1, 1, ease(ramp(t, WALK_T1 + 0.05, WALK_T1 + 0.4)));

  const walk = walking ? clamp01(Math.min((t - WALK_T0) / 0.3, (WALK_T1 - t) / 0.3)) * 0.55 : 0;
  const phase = walkProgress(t) * Math.PI * 2 * 26;
  let handL = AH.restL;
  let handR = AH.restR;
  let tilt = 0;
  // Contemplation: a hand rises to the chin, the head bows slightly
  const th = window4(t, 15.6, 16.2, 18.4, 18.9);
  handR = lerpPt(handR, AH.chinR, th);
  if (t > 15.6 && t < 18.9) tilt = -5 * th + Math.sin((t - 15.6) * 1.2) * 1.5;
  if (walking) {
    const sw = Math.sin(phase) * 12 * walk;
    handL = [-90, -200 + sw];
    handR = [90, -200 - sw];
  }
  // Pranam after the third circle, then receiving the fruit
  const nm = window4(t, 23.95, 24.3, 24.9, 25.2);
  handL = lerpPt(handL, AH.namasteL, nm);
  handR = lerpPt(handR, AH.namasteR, nm);
  const hold = ease(ramp(t, 25.1, 25.6));
  handL = lerpPt(handL, AH.holdL, hold);
  handR = lerpPt(handR, AH.holdR, hold);
  if (t > 24.0 && t < 25.2) tilt = 7 * nm;

  return {
    x,
    y,
    s: 0.8 * depthScale(y),
    face,
    behind: walking && c < 0,
    pose: { handL, handR, walk, phase, tilt, back: walking && c < -0.2 },
  };
};

// ---------- Kartikeya: peacock → comet → peacock ----------
const K_BASE: Pt = [1390, 905];
const ARC: [Pt, Pt, Pt, Pt] = [K_BASE, [1720, 180], [640, -120], [-420, 260]];
const OUT_T: [number, number] = [10.6, 14.9];
const IN_T: [number, number] = [23.9, 25.5];

// Position along the sky arc (0 = on the ground, 1 = gone past the left edge)
const arcU = (t: number) => {
  if (t >= IN_T[0]) {
    const r = ramp(t, IN_T[0], IN_T[1]);
    return 1 - (1 - (1 - r) * (1 - r));
  }
  return Math.pow(ramp(t, OUT_T[0], OUT_T[1]), 1.35);
};

const kartikAt = (t: number) => {
  const u = t > OUT_T[0] ? arcU(t) : 0;
  const [x, y] = cubic(ARC, u);
  const bird = 1 - ramp(u, 0.12, 0.3); // silhouette visible near the ground only
  const leaving = t < IN_T[0];
  let face = -1;
  if (t > 9.7 && leaving) face = mix(-1, 1, ease(ramp(t, 9.7, 10.1)));
  const flap = ramp(t, 10.15, 10.4) * (1 - ramp(t, 25.3, 25.7));
  const pose: AdultRiderPose = {
    fan: clamp01(1 - ramp(t, 10.1, 10.5) + ramp(t, 25.4, 25.9)),
    wing: mix(0, -40 + Math.sin(t * 22) * 40, flap),
    tuck: ramp(t, 10.6, 10.9) * (1 - ramp(t, 25.1, 25.45)),
    hand: [36, -44],
  };
  const rot = leaving ? -18 * ramp(t, 10.6, 11.0) : 12 * (1 - ramp(t, 25.0, 25.5));
  return { x, y, u, s: mix(0.9, 0.35, ramp(u, 0, 0.3)), bird, face, rot, pose, comet: t > OUT_T[0] && u > 0.02 && u < 0.999 ? ramp(u, 0.05, 0.2) : 0 };
};

const CometTrail: React.FC<{ readonly t: number }> = ({ t }) => {
  const segs = [];
  for (let i = 0; i < 40; i++) {
    const t0 = t - i * 0.035;
    const t1 = t - (i + 1) * 0.035;
    const inFlight = (tt: number) => (tt > OUT_T[0] && tt < OUT_T[1] + 0.3) || (tt > IN_T[0] && tt < IN_T[1]);
    if (!inFlight(t0) || !inFlight(t1)) continue;
    const a = cubic(ARC, arcU(t0));
    const b = cubic(ARC, arcU(t1));
    segs.push(<path key={i} d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`} stroke="#ffe2a8" strokeWidth={10 * (1 - i / 40) + 1} strokeLinecap="round" opacity={0.85 * (1 - i / 40)} />);
  }
  return <g filter="url(#softGlow)">{segs}</g>;
};

// ---------- The fruit ----------
const FRUIT_REST: Pt = [962, 390];

// ---------- Sound (shared library; loud un-mixed files get a small gain) ----------
const GAIN: Record<string, number> = { "tunnel-wind": 0.03, "door-light": 0.04, "heavenly-shimmer1": 0.019, "heavenly-shimmer2": 0.032, footsteps: 0.6 };
const SFX: { at: number; name: string; len?: number }[] = [
  { at: 0, name: "crickets", len: 9.1 },
  { at: 9, name: "crickets", len: 9.1 },
  { at: 18, name: "crickets", len: 9.1 },
  { at: 27, name: "crickets", len: 3 },
  { at: 0.8, name: "heavenly-shimmer" },
  { at: 3.6, name: "door-light" },
  { at: 5.2, name: "whoosh-soft", len: 2.5 },
  { at: 10.6, name: "whoosh" },
  { at: 11.0, name: "tunnel-wind", len: 3.5 },
  { at: 15.8, name: "tension-riser" },
  { at: 18.2, name: "heavenly-shimmer2" },
  { at: 19.3, name: "footsteps", len: 2.7 },
  { at: 22.0, name: "footsteps", len: 1.9 },
  ...LAPS.map((at) => ({ at, name: "ding" })),
  { at: 23.9, name: "whoosh-soft", len: 1.6 },
  { at: 24.6, name: "heavenly-shimmer" },
  { at: 25.6, name: "door-light" },
  { at: 27.3, name: "heavenly-shimmer1" },
];
const Sfx: React.FC = () => (
  <>
    {SFX.map((c, i) => {
      const frames = Math.round((c.len ?? 3) * FPS);
      const level = GAIN[c.name] ?? 1;
      return (
        <Sequence key={i} from={Math.round(c.at * FPS)} durationInFrames={frames} layout="none" name={`sfx ${c.name}`}>
          <Html5Audio
            src={staticFile(`sfx/${c.name}.mp3`)}
            volume={(f) => level * interpolate(f, [0, 8, frames - 8, frames], [c.name === "crickets" ? 0 : 1, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          />
        </Sequence>
      );
    })}
  </>
);

// ---------- Text ----------
const BAR = 138; // 2.39:1 letterbox inside 16:9

const Title: React.FC<{ readonly t: number }> = ({ t }) => {
  const o = window4(t, 1.4, 2.4, 4.2, 4.9);
  if (o <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 150, top: BAR + 60, opacity: o, transform: `translateY(${(1 - o) * 12}px)` }}>
      <div style={{ fontFamily: SERIF, fontSize: 120, color: "#ffe9c4", letterSpacing: 4, textShadow: "0 0 30px rgba(255,190,110,0.55)" }}>ज्ञान का फल</div>
      <div style={{ fontFamily: SERIF, fontSize: 34, color: "#f3cfa0", letterSpacing: 5, marginTop: -6, opacity: ramp(t, 2.0, 2.8) }}>
        गणेश और कार्तिकेय की कथा
      </div>
    </div>
  );
};

const Quote: React.FC<{ readonly t: number }> = ({ t }) => {
  const o = window4(t, 21.3, 21.9, 23.6, 24.1);
  if (o <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: BAR, display: "flex", alignItems: "center", justifyContent: "center", opacity: o }}>
      <div style={{ fontFamily: SERIF, fontSize: 40, color: "#f3d7a8", letterSpacing: 2 }}>“मेरे लिए… आप ही मेरी सृष्टि हैं।”</div>
    </div>
  );
};

const Closing: React.FC<{ readonly t: number }> = ({ t }) => {
  const a = ramp(t, 27.3, 28.2);
  const b = ramp(t, 28.0, 28.9);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", top: BAR + 40, left: 0, right: 0, textAlign: "center", fontFamily: SERIF, color: "#ffe9c4", textShadow: "0 0 26px rgba(255,190,110,0.5)" }}>
      <div style={{ fontSize: 58, opacity: a, transform: `translateY(${(1 - a) * 10}px)` }}>कुछ दौड़ें रफ़्तार से नहीं…</div>
      <div style={{ fontSize: 66, opacity: b, transform: `translateY(${(1 - b) * 10}px)` }}>नज़रिये से जीती जाती हैं।</div>
    </div>
  );
};

// ---------- The film ----------
export const GyanKaPhal: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const cam = camAt(t);
  const g = ganeshaAt(t);
  const k = kartikAt(t);

  // Fruit: falls from the sky as a point of light, floats, then goes to Ganesha
  const fall = ease(ramp(t, 0.8, 3.7));
  const toG = ease(ramp(t, 24.6, 25.5));
  const holdPt: Pt = [g.x, g.y + FRUIT_Y * g.s];
  const fruitPos: Pt =
    t < 3.7
      ? lerpPt([962, -180], FRUIT_REST, fall)
      : toG > 0
        ? qbez([FRUIT_REST[0], FRUIT_REST[1] + Math.sin(t * 1.8) * 6], [760, 360], holdPt, toG)
        : [FRUIT_REST[0], FRUIT_REST[1] + Math.sin(t * 1.8) * 6];
  const fruitS = t < 0.8 ? 0 : mix(0.35, 1.05, ramp(t, 2.6, 3.9)) * mix(1, g.s * 0.8, toG);
  const fruitGlow = 0.8 + Math.sin(t * 2.6) * 0.15 + (1 - ramp(t, 3.6, 4.6)) * 0.8 * ramp(t, 3.3, 3.7);

  // Cosmos: opens around the fruit, then settles around the parents
  const settle = ease(ramp(t, 15.6, 18.6));
  const cosmosC = lerpPt([962, 420], [962, 640], settle);
  const cosmosS = mix(mix(0.55, 1, ease(ramp(t, 5.2, 7.2))), 0.46, settle);
  const cosmosO = ramp(t, 5.2, 6.4) * mix(1, 0.45, ramp(t, 10.5, 12.0)) * (settle > 0 ? mix(0.45, 0.8, settle) / 0.45 : 1) * (1 - ramp(t, 28.5, 29.6));

  const echoes = (behind: boolean) =>
    t > WALK_T0 && t < WALK_T1
      ? [2, 1].map((i) => {
          const te = t - i * 0.05;
          if (te < WALK_T0) return null;
          const ge = ganeshaAt(te);
          if (ge.behind !== behind) return null;
          return (
            <g key={i} opacity={0.3 * (1 - i / 4)}>
              <g filter="url(#silh)">
                <g transform={`translate(${ge.x} ${ge.y}) scale(${ge.s * ge.face} ${ge.s})`}>
                  <AdultGanesha t={te} pose={ge.pose} />
                </g>
              </g>
            </g>
          );
        })
      : null;

  const ganeshaNode = (
    <g transform={`translate(${g.x} ${g.y}) scale(${g.s * g.face} ${g.s})`}>
      <AdultGanesha t={t} pose={g.pose} />
    </g>
  );

  // Three rings of light left on the ground, one per circle
  const rings = [0, 1, 2].map((lap) => {
    const p0 = lap / 3;
    const p = Math.min(Math.max(walkProgress(t) - p0, 0), 1 / 3);
    if (t < WALK_T0 || p <= 0) return null;
    const n = Math.max(2, Math.ceil(p * 3 * 90));
    const pts: string[] = [];
    for (let i = 0; i <= n; i++) {
      const phi = PHI0 - 6 * Math.PI * (p0 + (p * i) / n);
      const [px, py] = orbitPt(phi, (lap - 1) * 16);
      pts.push(`${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    return <path key={lap} d={`M${pts.join(" L")}`} stroke="#ffd28a" strokeWidth={4} fill="none" opacity={0.75 * (1 - ramp(t, 28.5, 29.6))} strokeLinecap="round" />;
  });

  const blessing = ramp(t, 25.6, 26.3);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <Defs />
        <AdultDefs />
        <rect width={1920} height={1080} fill="url(#duskSky)" />
        <rect width={1920} height={1080} fill="url(#nightVeil)" opacity={0.3 * ramp(t, 8, 29)} />
        <Layer cam={cam} p={0.05}>
          <Stars t={t} />
        </Layer>
        <Layer cam={cam} p={0.25}>
          <SunDisc t={t} />
        </Layer>
        <Layer cam={cam} p={0.35}>
          <FarRidge />
        </Layer>
        <Layer cam={cam} p={0.45}>
          <KailashSil />
        </Layer>
        <Layer cam={cam} p={0.7}>
          <MidRidge />
          <Mist t={t} />
        </Layer>
        <Layer cam={cam} p={1}>
          <Ground />
          <g filter="url(#softGlow)">{rings}</g>
          {/* Cosmos map */}
          <g transform={`translate(${cosmosC[0]} ${cosmosC[1]}) scale(${cosmosS})`}>
            <Cosmos t={t} opacity={cosmosO} />
          </g>
          {/* Divine light behind the parents, stronger as they bless */}
          <circle cx={850} cy={510} r={150 + blessing * 60} fill="url(#holyGlow)" opacity={0.35 + blessing * 0.45 + settle * 0.15} />
          <circle cx={1072} cy={536} r={140 + blessing * 60} fill="url(#holyGlow)" opacity={0.35 + blessing * 0.45 + settle * 0.15} />
          {echoes(true)}
          <g filter="url(#silh)">{g.behind && ganeshaNode}</g>
          <g filter="url(#silh)">
            <LotusBack />
          </g>
          <g filter="url(#silh)" transform="translate(850 772)">
            <AdultShiva t={t} bless={ease(ramp(t, 25.6, 26.2))} />
          </g>
          <g filter="url(#silh)" transform="translate(1072 772)">
            <AdultParvati t={t} open={blink(t, 5)} look={t > 10.6 && t < 14 ? 0.8 : t > 19 && t < 25 ? -0.8 : 0} bless={ease(ramp(t, 25.8, 26.4))} />
          </g>
          <g filter="url(#silh)">
            <LotusFront />
          </g>
          <g filter="url(#silh)" transform="translate(425 925) scale(1.35)">
            <AdultMouse t={t} />
          </g>
          {echoes(false)}
          <g filter="url(#silh)">{!g.behind && ganeshaNode}</g>
          {/* Kartikeya: silhouette near the ground, a comet in the sky */}
          <CometTrail t={t} />
          {k.bird > 0.01 && (
            <g filter="url(#silh)" opacity={k.bird}>
              <g transform={`translate(${k.x} ${k.y}) rotate(${k.rot * k.face}) scale(${k.s * k.face} ${k.s})`}>
                <AdultKartikeya t={t} pose={k.pose} />
              </g>
            </g>
          )}
          {k.comet > 0 && (
            <g transform={`translate(${k.x} ${k.y})`} opacity={k.comet}>
              <circle r={46} fill="url(#holyGlow)" />
              <circle r={9} fill="#fffaf0" />
            </g>
          )}
          {/* The fruit of wisdom */}
          {fruitS > 0 && (
            <g transform={`translate(${fruitPos[0]} ${fruitPos[1]})`}>
              <circle r={160 * fruitS} fill="url(#holyGlow)" opacity={clamp01(fruitGlow)} />
              {t < 3.7 && <path d={`M0 ${-40 * fruitS} L0 ${-40 * fruitS - 260 * (1 - fall)}`} stroke="#ffe6b0" strokeWidth={6} strokeLinecap="round" opacity={0.6 * (1 - fall)} filter="url(#softGlow)" />}
              <g transform={`rotate(${Math.sin(t * 1.4) * 5}) scale(${fruitS})`}>
                <MangoArt glow={0.8} />
              </g>
              {[0, 1, 2].map((i) => {
                const a = t * 1.3 + (i * Math.PI * 2) / 3;
                return <Sparkle key={i} x={Math.cos(a) * 85 * fruitS} y={Math.sin(a) * 55 * fruitS} s={0.5 * fruitS * (0.7 + Math.sin(t * 5 + i) * 0.3)} rot={t * 60} color="#fff1c9" />;
              })}
            </g>
          )}
        </Layer>
        <rect width={1920} height={1080} fill="url(#vignette)" />
      </svg>

      <Title t={t} />
      <Closing t={t} />
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: 1 - ramp(t, 0, 1.2) + ramp(t, 29.2, 30) }} />
      {/* Letterbox */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: BAR, background: "#000" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: BAR, background: "#000" }} />
      <Quote t={t} />
      <Sfx />
    </AbsoluteFill>
  );
};
