import React from "react";
import { important } from "../../GoldenGoose/hide";
import { Cue, c } from "../cues";
import { Burst, DropFall, Dust, Sparkles, WaterDrop, Word } from "../props";
import { Actor, ActorView, Cam, Layer, Opts, camAt, drift, stage, useView } from "../stage";
import { FONT, P, Pt, bump, clamp01, ease, hold, ol, pop, ramp } from "../theme";
import { L, Name, W, WE } from "../timing";
import { Bathroom, SINK } from "../town";
import { SceneProps } from "./types";

// 1. The Hook — a shiny tap in a dark bathroom: drip… drip… drip; the tap coughs dry; Max and Emma pop in; the title card.

// ---------------------------------------------------------------- small pieces shared by scenes 1–3 (scene builders' own helpers)
// The tap of the Bathroom set in world coordinates
export const TAP = { foot: [SINK.x - 58, SINK.rim - 24] as Pt, handle: [SINK.x - 58, SINK.rim - 24 - 112] as Pt, spout: [SINK.spout[0], SINK.spout[1]] as Pt, basin: SINK.rim + 8 };

// World-space content drawn above a set's dark/night overlay (pass it in `overlay`)
export const Above: React.FC<{ readonly cam: Cam; readonly children: React.ReactNode }> = ({ cam, children }) => (
  <Layer cam={cam} p={1}>
    {children}
  </Layer>
);

// A cartoon arm + mitten hand reaching from `from` to grip a tap handle at `at`; turn = handle angle (the hand turns with it)
export const ReachArm: React.FC<{ readonly from: Pt; readonly at: Pt; readonly turn?: number; readonly sleeve?: string; readonly cuff?: string; readonly s?: number }> = ({
  from,
  at,
  turn = 0,
  sleeve = P.maxPj,
  cuff = "#ffffff",
  s = 1,
}) => {
  const mid: Pt = [(from[0] + at[0]) / 2, Math.min(from[1], at[1]) - 40 * s];
  const wrist: Pt = [at[0] - 26 * s, at[1] - 10 * s];
  return (
    <g>
      <path d={`M${from[0]} ${from[1]} Q${mid[0]} ${mid[1]} ${wrist[0]} ${wrist[1]}`} stroke={sleeve} strokeWidth={34 * s} fill="none" strokeLinecap="round" />
      <path d={`M${from[0]} ${from[1]} Q${mid[0]} ${mid[1]} ${wrist[0]} ${wrist[1]}`} stroke="#ffffff" strokeWidth={4 * s} fill="none" strokeLinecap="round" opacity={0.35} strokeDasharray={`${8 * s} ${18 * s}`} />
      <circle cx={wrist[0]} cy={wrist[1]} r={19 * s} fill={cuff} {...ol(cuff)} />
      <g transform={`rotate(${turn * 0.5} ${at[0]} ${at[1]})`}>
        <ellipse cx={at[0] - 6 * s} cy={at[1]} rx={30 * s} ry={24 * s} fill={P.skin} {...ol(P.skin)} />
        {[-14, 0, 14].map((dx) => (
          <ellipse key={dx} cx={at[0] + dx * s} cy={at[1] - 18 * s} rx={8 * s} ry={11 * s} fill={P.skin} {...ol(P.skin, 2)} />
        ))}
        <ellipse cx={at[0] - 26 * s} cy={at[1] - 12 * s} rx={9 * s} ry={13 * s} transform={`rotate(-30 ${at[0] - 26 * s} ${at[1] - 12 * s})`} fill={P.skin} {...ol(P.skin, 2)} />
      </g>
    </g>
  );
};

// A bright red step stool (kids stand on it at the sink). Origin at the floor centre; top at y −h.
export const STOOL_H = 125;
export const Stool: React.FC<{ readonly x: number; readonly y: number; readonly w?: number }> = ({ x, y, w = 210 }) => {
  const c1 = "#ff4f6d";
  const c2 = "#ffd23f";
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-w / 2 + 14} 0 L${-w / 2 + 30} ${-STOOL_H + 14} L${w / 2 - 30} ${-STOOL_H + 14} L${w / 2 - 14} 0 L${w / 2 - 42} 0 L${w / 2 - 50} -40 L${-w / 2 + 50} -40 L${-w / 2 + 42} 0Z`} fill={c1} {...ol(c1)} />
      <rect x={-w / 2} y={-STOOL_H} width={w} height={26} rx={12} fill={c1} {...ol(c1)} />
      <rect x={-w / 2 + 12} y={-STOOL_H + 5} width={w - 24} height={6} rx={3} fill="#ffffff" opacity={0.5} />
      <path d="M0 -84 L7 -70 L22 -68 L11 -58 L14 -43 L0 -51 L-14 -43 L-11 -58 L-22 -68 L-7 -70Z" fill={c2} {...ol(c2, 2)} />
    </g>
  );
};

// Floating music notes rising from (x, y) while on > 0
export const MusicNotes: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly on: number; readonly s?: number; readonly dir?: number }> = ({ x, y, t, on, s = 1, dir = -1 }) => {
  if (on <= 0.01) return null;
  const cols = ["#ff5fa2", "#38b6ff", "#ffb21f", "#a05cff", "#2fd07a"];
  return (
    <g opacity={on}>
      {[0, 1, 2, 3, 4].map((i) => {
        const u = (t * 0.55 + i / 5) % 1;
        const nx = x + dir * u * 190 * s + Math.sin(u * 9 + i) * 22 * s;
        const ny = y - u * 260 * s;
        const k = Math.sin(u * Math.PI) * s;
        const col = cols[i];
        return (
          <g key={i} transform={`translate(${nx} ${ny}) rotate(${Math.sin(t * 4 + i) * 14}) scale(${k})`}>
            {i % 2 === 0 ? (
              <>
                <ellipse cx={0} cy={0} rx={16} ry={12} transform="rotate(-20)" fill={col} {...ol(col, 2)} />
                <rect x={11} y={-56} width={7} height={56} rx={3} fill={col} {...ol(col, 1.6)} />
                <path d="M15 -56 Q38 -46 32 -24 Q30 -38 15 -40Z" fill={col} {...ol(col, 1.6)} />
              </>
            ) : (
              <>
                <ellipse cx={-18} cy={0} rx={14} ry={10} transform="rotate(-20 -18 0)" fill={col} {...ol(col, 2)} />
                <ellipse cx={22} cy={-8} rx={14} ry={10} transform="rotate(-20 22 -8)" fill={col} {...ol(col, 2)} />
                <path d="M-8 -2 L-8 -54 L32 -62 L32 -10" stroke={col} strokeWidth={7} fill="none" strokeLinejoin="round" />
                <path d="M-8 -54 L32 -62" stroke={col} strokeWidth={12} />
              </>
            )}
          </g>
        );
      })}
    </g>
  );
};

// A round portrait bubble with a character inside (screen space), popping in with s
const FaceBubbleArt: React.FC<{ readonly a: Actor; readonly x: number; readonly y: number; readonly r: number; readonly s: number; readonly t: number; readonly ring: string; readonly id: string }> = ({ a, x, y, r, s, t, ring, id }) => {
  if (s <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 2.2 + x) * 3})`}>
      <defs>
        <clipPath id={`ld-s1-${id}`}>
          <circle r={r} />
        </clipPath>
        <radialGradient id={`ld-s1-g-${id}`} cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#fffbe0" />
          <stop offset="1" stopColor={ring} stopOpacity={0.55} />
        </radialGradient>
      </defs>
      <circle r={r + 16} fill={ring} {...ol(ring, 3)} />
      <circle r={r} fill={`url(#ld-s1-g-${id})`} />
      <g clipPath={`url(#ld-s1-${id})`}>
        <ActorView a={a} t={t} />
      </g>
      <circle r={r} fill="none" stroke="#ffffff" strokeWidth={6} opacity={0.8} />
      <ellipse cx={-r * 0.55} cy={-r * 0.6} rx={r * 0.16} ry={r * 0.08} transform={`rotate(-40 ${-r * 0.55} ${-r * 0.6})`} fill="#ffffff" opacity={0.85} />
    </g>
  );
};
const FaceBubble = important(FaceBubbleArt);

// ---------------------------------------------------------------- timings
// (the old opening line "Shhh… listen. Drip…" was cut on 2026-10-06: the tap now drips under "What if one morning…")
const WHATIF = L(1, "NARRATOR");
const DRIPS = [W(1, "what"), W(1, "one"), W(1, "morning")];
const FIRST = Math.max(0.15, WHATIF.start - 0.35); // a first drip as the film opens
const TURNED = W(1, "turned");
const NOTHING = W(1, "nothing");
const CAMEOUT = W(1, "out");
const TINY = W(1, "tiny");
const DROP1 = W(1, "drop");
const UHOH = L(2, "MAX");
const WHERE = L(3, "EMMA");
const COME = L(4, "NARRATOR");
const MAXW = W(4, "max");
const EMMAW = W(4, "emma");
const WDROP = W(4, "water");
const THIS = W(4, "this");
const THE = W(4, "the");
const LAST = W(4, "last");
const TDROP = W(4, "drop", 1);

const [SX, SY] = TAP.spout;
const BASIN = TAP.basin;
const DRIP_TIMES = [FIRST, ...DRIPS];

const CAM: [number, Cam][] = [
  [0, { x: 990, y: 585, z: 3.0 }],
  [DRIPS[0] - 0.4, { x: 995, y: 590, z: 3.5 }],
  [WHATIF.start, { x: 995, y: 590, z: 3.5 }],
  [TURNED - 0.3, { x: 975, y: 560, z: 2.3 }],
  [NOTHING - 0.2, { x: 975, y: 565, z: 2.3 }],
  [NOTHING + 0.3, { x: 990, y: 575, z: 2.9 }],
  [TINY - 0.3, { x: 1000, y: 585, z: 3.3 }],
  [UHOH.start - 0.1, { x: 980, y: 540, z: 1.75 }],
  [COME.start, { x: 980, y: 530, z: 1.6 }],
  [WDROP - 0.3, { x: 985, y: 480, z: 1.75 }],
  [THIS, { x: 990, y: 440, z: 2.2 }],
];

const WAVE = [THIS + 0.1, THIS + 0.9] as const; // water wipe up to the title

// Glossy title: THE / LAST DROP, with a water drop for the O (screen space)
const TitleArt: React.FC<{ readonly t: number }> = ({ t }) => {
  const v = useView();
  const k = Math.min(1, (v.w - 140) / 1500);
  const pThe = pop(t, THE, 0.35);
  const pLast = pop(t, LAST, 0.4);
  const pDrop = pop(t, TDROP, 0.45);
  const wob = (ph: number) => Math.sin(t * 3 + ph) * 4;
  const big = 250;
  const letters = (txt: string, x: number, anchor: "start" | "middle" | "end", s: number, ph: number) =>
    s <= 0.01 ? null : (
      <g transform={`translate(${x} ${wob(ph)}) scale(${s})`}>
        {[
          { fill: "#0d4f9e", stroke: "#0d4f9e", sw: 34, dx: 8, dy: 12 },
          { fill: "url(#ld-title-g)", stroke: "#0f5fb8", sw: 26, dx: 0, dy: 0 },
          { fill: "url(#ld-title-g)", stroke: "#ffffff", sw: 9, dx: 0, dy: 0 },
          { fill: "url(#ld-title-g)", stroke: "none", sw: 0, dx: 0, dy: 0 },
        ].map((o, i) => (
          <text key={i} x={o.dx} y={o.dy} textAnchor={anchor} fontFamily={FONT} fontWeight={800} fontSize={big} fill={o.fill} stroke={o.stroke} strokeWidth={o.sw} strokeLinejoin="round" paintOrder="stroke">
            {txt}
          </text>
        ))}
      </g>
    );
  return (
    <g transform={`translate(${v.w / 2} ${v.h / 2 + 40}) scale(${k})`}>
      <defs>
        <linearGradient id="ld-title-g" x1="0" y1="-1" x2="0" y2="0.1" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#e9fbff" />
          <stop offset="0.45" stopColor="#5fd0ff" />
          <stop offset="1" stopColor="#1e8cf0" />
        </linearGradient>
      </defs>
      {/* THE on a little ribbon */}
      {pThe > 0.01 && (
        <g transform={`translate(0 ${-250 + wob(0)}) scale(${pThe}) rotate(-3)`}>
          <path d="M-190 -52 L190 -52 L160 0 L190 52 L-190 52 L-160 0Z" fill="#ff5fa2" {...ol("#ff5fa2", 3)} />
          <path d="M-168 -40 L168 -40" stroke="#ffffff" strokeWidth={4} opacity={0.6} strokeDasharray="12 10" />
          <text y={30} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={92} fill="#ffffff" stroke="#c2306f" strokeWidth={10} paintOrder="stroke">
            THE
          </text>
        </g>
      )}
      {letters("LAST", -40, "end", pLast, 1)}
      {/* DROP: D R (drop) P */}
      {letters("DR", 300, "end", pDrop, 2)}
      {pDrop > 0.01 && (
        <g transform={`translate(${385} ${-90 + wob(3)}) scale(${pDrop})`}>
          <WaterDrop r={78} face color="#38b6ff" open={Math.sin(t * 1.3) > 0.96 ? 0.1 : 1} />
        </g>
      )}
      {letters("P", 470, "start", pDrop, 4)}
      <Sparkles x={-300} y={-120} t={t} r={260} n={7} on={pLast} s={1.4} />
      <Sparkles x={380} y={-110} t={t + 0.5} r={240} n={7} on={pDrop} s={1.4} color="#ffffff" />
      <Burst x={385} y={-110} t={t} at={TDROP + 0.1} s={2} />
    </g>
  );
};
const Title = important(TitleArt);

// The water wipe + aqua backdrop for the title (screen space)
const TitleBack: React.FC<{ readonly t: number }> = ({ t }) => {
  const v = useView();
  const u = ease(ramp(t, WAVE[0], WAVE[1]));
  if (u <= 0) return null;
  const top = v.h + 120 - u * (v.h + 260);
  let d = `M-20 ${v.h + 20} L-20 ${top}`;
  const n = 8;
  for (let i = 0; i < n; i++) {
    const x0 = -20 + ((v.w + 40) / n) * i;
    const x1 = x0 + (v.w + 40) / n;
    d += ` Q${(x0 + x1) / 2} ${top + (i % 2 ? 40 : -40) * Math.sin(t * 5 + i)} ${x1} ${top}`;
  }
  d += ` L${v.w + 20} ${v.h + 20}Z`;
  return (
    <g>
      <defs>
        <linearGradient id="ld-s1-wave" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fe6ff" />
          <stop offset="0.5" stopColor="#3fc2ff" />
          <stop offset="1" stopColor="#2a8ff0" />
        </linearGradient>
        <radialGradient id="ld-s1-rays" cx="0.5" cy="0.48" r="0.6">
          <stop offset="0" stopColor="#ffffff" stopOpacity={0.75} />
          <stop offset="1" stopColor="#ffffff" stopOpacity={0} />
        </radialGradient>
      </defs>
      <path d={d} fill="url(#ld-s1-wave)" stroke="#ffffff" strokeWidth={8} />
      {u > 0.9 && (
        <g opacity={ramp(t, WAVE[1] - 0.1, WAVE[1] + 0.3)}>
          <rect x={0} y={0} width={v.w} height={v.h} fill="url(#ld-s1-rays)" />
          {/* turning light rays */}
          <g transform={`translate(${v.w / 2} ${v.h / 2}) rotate(${t * 12})`}>
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} d="M0 0 L-90 -1400 L90 -1400Z" transform={`rotate(${i * 30})`} fill="#ffffff" opacity={0.12} />
            ))}
          </g>
          {/* rising bubbles */}
          {Array.from({ length: 22 }, (_, i) => {
            const bu = (t * 0.35 + i * 0.137) % 1;
            const bx = ((i * 0.618) % 1) * v.w + Math.sin(t * 2 + i) * 20;
            const by = v.h + 40 - bu * (v.h + 120);
            const br = 8 + (i % 4) * 7;
            return <circle key={i} cx={bx} cy={by} r={br} fill="#ffffff" fillOpacity={0.25} stroke="#ffffff" strokeWidth={3} opacity={0.8} />;
          })}
        </g>
      )}
    </g>
  );
};

// ---------------------------------------------------------------- the scene
export const S1_CUES: Cue[] = [
  c(FIRST, "drip", 1.2, 0.7),
  c(DRIPS[0], "drip1", 1.2),
  c(DRIPS[1], "drip2", 1.2),
  c(DRIPS[2], "drip", 1.2),
  c(TURNED, "squeak", 1),
  c(NOTHING, "gurgle", 0.9, 0.6),
  c(NOTHING + 0.55, "pop-small", 0.6, 0.6),
  c(CAMEOUT + 0.2, "boing", 1, 0.5),
  c(TINY, "pop-small", 0.6),
  c(DROP1 + 0.05, "swipe", 0.8),
  c(UHOH.start, "pop", 0.8),
  c(UHOH.start + 0.05, "gasp", 1.2, 0.7),
  c(WHERE.start, "pop", 0.8),
  c(MAXW, "boing", 0.9, 0.6),
  c(EMMAW, "boing", 0.9, 0.6),
  c(WDROP - 0.2, "heavenly-shimmer", 2),
  c(THIS - 0.1, "tension-riser", 1.8, 0.6),
  c(WAVE[0], "splash", 1.5),
  c(THE, "pop", 0.6),
  c(LAST, "pop-small", 0.6),
  c(TDROP, "ding", 1.2),
  c(TDROP + 0.12, "heavenly-shimmer1", 2),
  c(TDROP + 0.2, "cheer", 1.6, 0.5),
];

export const S1Hook: React.FC<SceneProps> = ({ t }) => {
  const v = useView();
  // camera, with a little shake when the tap coughs
  const cough = bump(t, NOTHING, NOTHING + 0.5) + bump(t, NOTHING + 0.55, NOTHING + 0.95) * 0.7;
  const base = drift(camAt(t, CAM), t, 0.6);
  const cam: Cam = { x: base.x + Math.sin(t * 60) * 5 * cough, y: base.y + Math.cos(t * 53) * 3 * cough, z: base.z };
  // the light: a softly dimmed bathroom at the start, brightening into a morning glow
  const dark = 0.4 - ramp(t, WHATIF.start + 0.2, TURNED) * 0.3 - ramp(t, COME.start, WDROP) * 0.1; // a soft dim, never dull (user, 2026-10-06)
  const night = 1 - ramp(t, WHATIF.start + 0.2, TURNED + 0.4);
  const turn = ease(ramp(t, TURNED, TURNED + 0.45)) * 110;
  const handIn = hold(t, TURNED - 0.6, TURNED - 0.15, CAMEOUT + 0.4, CAMEOUT + 0.9);
  // faces
  const maxS = pop(t, UHOH.start - 0.05, 0.4) * (1 - ease(ramp(t, THIS - 0.1, THIS + 0.3)));
  const emmaS = pop(t, WHERE.start - 0.05, 0.4) * (1 - ease(ramp(t, THIS - 0.1, THIS + 0.3)));
  const r = Math.min(200, v.w * 0.17);
  const fy = v.h * 0.44;
  const fxL = Math.max(r + 60, v.w * 0.19);
  const fxR = v.w - fxL;
  const list: [Name, number, number, Opts][] = [
    [
      "MAX",
      -8,
      332 * 1.15 + 20,
      {
        s: 1.15,
        face: 1,
        wide: t < WHERE.start ? 1 : 0.4,
        slant: t < COME.start ? 0.7 : 0,
        expr: t < WHERE.start + 0.3 ? "o" : t > COME.start ? "grin" : undefined,
        hop: bump(t, MAXW, MAXW + 0.35) * 30,
        lookAt: t > COME.start + 0.4 ? "cam" : undefined,
        armR: 10,
        armL: 10,
      },
    ],
    [
      "EMMA",
      8,
      294 * 1.25 + 20,
      {
        s: 1.25,
        face: -1,
        wide: t < COME.start ? 0.7 : 0.2,
        brow: t < COME.start ? 1 : 0.4,
        slant: t > WHERE.start && t < COME.start ? 0.5 : 0,
        hop: bump(t, EMMAW, EMMAW + 0.35) * 30,
        lookAt: t > COME.start + 0.4 ? "cam" : undefined,
        armR: 10,
        armL: 10,
      },
    ],
  ];
  const [maxA, emmaA] = stage(t, list);
  // the little star of the film: a smiling water drop that hops out of the tap on "water drop"
  const dropU = ease(ramp(t, WDROP - 0.2, WDROP + 0.6));
  const dropOn = t > WDROP - 0.2 && t < WAVE[1];
  const dropPos: Pt = [SX + dropU * -15, SY + 20 - dropU * 150 - Math.abs(Math.sin((t - WDROP) * 4)) * 14 * dropU];
  // "not even one tiny drop": a tiny drop peeks out of the spout, then zips back in
  const peek = hold(t, TINY - 0.05, TINY + 0.15, DROP1, DROP1 + 0.12);

  return (
    <Bathroom
      t={t}
      cam={cam}
      dark={dark}
      night={night}
      turn={turn}
      shine={0.6 + 0.4 * Math.sin(t * 2)}
      curtain={0.9}
      overlay={
        <g>
          <Above cam={cam}>
            {/* moonlight on the tap so it gleams in the dark */}
            <defs>
              <radialGradient id="ld-s1-spot" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="#d8f4ff" stopOpacity={0.55} />
                <stop offset="1" stopColor="#d8f4ff" stopOpacity={0} />
              </radialGradient>
            </defs>
            <ellipse cx={SX - 30} cy={SY + 10} rx={230} ry={190} fill="url(#ld-s1-spot)" opacity={clamp01(dark * 1.2)} />
            {/* the drips, each landing on its word */}
            {DRIP_TIMES.map((d, i) => (
              <DropFall key={i} x={SX} y0={SY - 4} y1={BASIN} t={t} t0={d - 0.22} t1={d} hang={i === 0 ? 0.9 : 0.36} s={0.75} />
            ))}
            {DRIPS.map((d, i) => (
              <Word key={i} x={SX + 120 + i * 40} y={SY - 60 + i * 50} s={hold(t, d, d + 0.2, WHATIF.start - 0.1, WHATIF.start + 0.2) * (0.42 + i * 0.1)} text={i === 2 ? "drip." : "drip..."} color="#8fdcff" size={90} rot={-6 + i * 5} t={t} />
            ))}
            {/* a hand turns the tap… */}
            {handIn > 0.01 && <ReachArm from={[TAP.handle[0] - 260 - (1 - handIn) * 220, TAP.handle[1] - 150 - (1 - handIn) * 120]} at={[TAP.handle[0] - 6, TAP.handle[1] + 4]} turn={turn} sleeve={P.maxTee} cuff={P.maxStripe} s={0.85} />}
            {/* …and the tap coughs dry */}
            <Dust x={SX + 6} y={SY + 14} t={t} at={NOTHING} s={0.45} color="#e8e2f2" />
            <Dust x={SX + 6} y={SY + 14} t={t} at={NOTHING + 0.55} s={0.35} color="#e8e2f2" />
            <Word x={SX + 150} y={SY - 30} s={hold(t, NOTHING, NOTHING + 0.2, TINY - 0.4, TINY - 0.1) * 0.45} text="cough!" color="#ffd23f" size={90} rot={8} t={t} />
            <Word x={SX - 160} y={SY - 90} s={hold(t, CAMEOUT, CAMEOUT + 0.25, TINY - 0.4, TINY - 0.1) * 0.6} text="?" color="#ff5c8a" size={130} rot={-6} t={t} />
            {peek > 0.01 && <WaterDrop x={SX} y={SY + 6 + peek * 6} r={9} s={peek} face open={1} happy={false} />}
            <Word x={SX + 110} y={SY + 20} s={hold(t, DROP1, DROP1 + 0.2, UHOH.start - 0.2, UHOH.start + 0.1) * 0.42} text="zip!" color="#7fe0ff" size={90} rot={-10} t={t} />
            {/* the important little water drop */}
            {dropOn && (
              <g>
                <WaterDrop x={dropPos[0]} y={dropPos[1]} r={14 + dropU * 22} face happy open={Math.sin(t * 1.7) > 0.95 ? 0.1 : 1} sx={1 + Math.sin(t * 7) * 0.05} sy={1 - Math.sin(t * 7) * 0.05} />
                <Sparkles x={dropPos[0]} y={dropPos[1] - 20} t={t} r={90} n={6} on={dropU} />
              </g>
            )}
            <Burst x={SX - 10} y={SY - 110} t={t} at={WDROP + 0.4} s={0.8} />
          </Above>
          <FaceBubble a={maxA} x={fxL} y={fy} r={r} s={maxS} t={t} ring="#ff8a1f" id="max" />
          <FaceBubble a={emmaA} x={fxR} y={fy} r={r} s={emmaS} t={t} ring="#a05cff" id="emma" />
          <Word x={fxL} y={fy - r - 40} s={hold(t, UHOH.start, UHOH.start + 0.25, WE(3, "go") + 0.3, WE(3, "go") + 0.6) * 0.75} text="Uh-oh!" color="#ffb21f" size={90} rot={-8} t={t} />
          <Word x={fxR} y={fy - r - 40} s={hold(t, W(3, "water"), W(3, "water") + 0.25, COME.start + 0.6, COME.start + 0.9) * 0.9} text="?" color="#c48cff" size={110} rot={8} t={t} />
          <TitleBack t={t} />
          {t > THE - 0.2 && <Title t={t} />}
        </g>
      }
    />
  );
};
