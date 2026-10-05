import React from "react";
import { random } from "remotion";
import { important } from "../../GoldenGoose/hide";
import { Cue, c, each, v } from "../cues";
import { LAGOON, Lagoon, Tunnel } from "../kingdom";
import { Burst, CountNumber, Pointer, Sparkles, SpeechBurst, WaterDrop, Word } from "../props";
import { Actor, ActorView, Actors, Opts, camAt, drift, stage, useView, walker } from "../stage";
import { bump, clamp01, ease, easeOut, mix, ol, pop, ramp } from "../theme";
import { L, Name, W } from "../timing";
import { Backyard, DOOR, Footprint, PRINTS } from "../town";
import { SceneProps } from "./types";

// 5. The Tiny Blue Door — Emma finds a trail of round wet footprints by the empty tank, we count them together, they lead
// behind a bush to a tiny glowing blue door ("ONLY THOSE WHO CARE MAY ENTER"); she opens it, a blue wind sucks both kids in,
// they tumble down a spinning tunnel of water… BOOM, a white flash, and they land on something soft.

const fade = (t: number, a: number, b: number, d = 0.4) => pop(t, a, d) * (1 - ramp(t, b, b + 0.3));

// ---------------------------------------------------------------- timings
const START = L(61, "NARRATOR").start - 0.5;
const NOTICED = W(61, "noticed");
const GROUND = W(61, "ground");
const TRAIL = W(61, "trail");
const WET = W(61, "wet");
const HUMAN = W(62, "human");
const TINY = W(62, "tiny");
const ROUND = W(62, "round");
const DROPS = W(62, "water");
const FOLLOWED = W(63, "followed");
const COUNT = W(63, "count");
const NUM = [W(63, "One"), W(63, "two"), W(63, "three"), W(63, "four")];
const DISAPPEARED = W(64, "disappeared");
const MOVED = W(64, "moved");
const MAXLOOK = L(65, "EMMA");
const LOOK2 = W(65, "Look");
const BEHIND = L(66, "NARRATOR").start;
const LUNCH = W(66, "lunchbox");
const FIVE = W(66, "five");
const ONLY = L(67, "NARRATOR");
const WEIRD = L(68, "MAX");
const AWESOME = L(69, "EMMA");
const OPENED = W(70, "opened");
const WHOOSH = W(70, "Whoosh");
const WIND = W(70, "powerful");
const PULLED = W(70, "pulled");
const INSIDE = W(70, "inside");
const SCREAM = L(71, "KIDS");
const TUN = SCREAM.start - 0.25;
const FALLING = W(72, "falling");
const DOWNS = [W(72, "down", 0), W(72, "down", 1), W(72, "down", 2)];
const TUNNEL_W = W(72, "tunnel");
const SPUN = W(72, "spun");
const LEAVES = W(72, "leaves");
const BOOM = W(77, "boom");
const LANDED = W(77, "landed");
const SOFT = W(77, "soft");
const END = L(77).end + 0.5;

// ---------------------------------------------------------------- small local pieces
const DOOR_C: [number, number] = [DOOR.center[0], DOOR.center[1]];

// A big human shoe print with a red cross ("they weren't human footprints")
const ShoePrintArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly x2: number }> = ({ x, y, s, x2 }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-70 -10 C-70 -34 -30 -40 10 -36 C50 -32 80 -22 80 0 C80 22 50 30 10 32 C-30 36 -70 30 -70 8Z" fill="#c9a0ff" {...ol("#c9a0ff")} />
      {[-40, -10, 20, 50].map((xx) => (
        <rect key={xx} x={xx} y={-20} width={14} height={40} rx={6} fill="#ad7cf0" />
      ))}
      <g opacity={clamp01(x2)}>
        <path d="M-60 -50 L70 50 M70 -50 L-60 50" stroke="#ff4f5e" strokeWidth={20} strokeLinecap="round" />
        <path d="M-60 -50 L70 50 M70 -50 L-60 50" stroke="#ff9aa6" strokeWidth={6} strokeLinecap="round" />
      </g>
    </g>
  );
const ShoePrint = important(ShoePrintArt);

// A green leaf
const Leaf: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly rot: number; readonly c?: string }> = ({ x, y, s, rot, c: col = "#4fd65a" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-22 0 C-12 -14 12 -14 22 0 C12 14 -12 14 -22 0Z" fill={col} {...ol(col, 1.8)} />
    <path d="M-20 0 L20 0" stroke="#ffffff" strokeWidth={2} opacity={0.6} />
  </g>
);

// The blue wind: spiral streaks around a point (out = blowing outward, in = sucking inward)
const WindSwirl: React.FC<{ readonly t: number; readonly x: number; readonly y: number; readonly on: number; readonly dir: number; readonly r?: number }> = ({ t, x, y, on, dir, r = 900 }) => {
  if (on <= 0.01) return null;
  const n = 18;
  return (
    <g opacity={on}>
      {Array.from({ length: n }, (_, i) => {
        const ph = random(`ldw${i}`);
        const u0 = (t * 1.3 + ph) % 1;
        const u = dir > 0 ? u0 : 1 - u0;
        const a0 = ph * Math.PI * 2 + t * 2 * dir;
        const pts = Array.from({ length: 7 }, (_, k) => {
          const rr = 40 + (u * r * (0.7 + k * 0.05));
          const a = a0 + k * 0.12 - u * 1.6;
          return `${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr * 0.55).toFixed(1)}`;
        });
        const col = ["#ffffff", "#9fe8ff", "#5cc6ff"][i % 3];
        return <path key={i} d={`M${pts.join(" L")}`} stroke={col} strokeWidth={4 + 10 * Math.sin(u * Math.PI)} fill="none" strokeLinecap="round" opacity={Math.sin(u * Math.PI)} />;
      })}
      {Array.from({ length: 9 }, (_, i) => {
        const ph = random(`ldl${i}`);
        const u0 = (t * 0.9 + ph) % 1;
        const u = dir > 0 ? u0 : 1 - u0;
        const a = ph * Math.PI * 2 + t * 2.4 * dir - u * 2;
        const rr = 30 + u * r * 0.8;
        return <Leaf key={`l${i}`} x={x + Math.cos(a) * rr} y={y + Math.sin(a) * rr * 0.55} s={0.6 + u * 0.9} rot={t * 400 + i * 40} c={i % 3 === 1 ? "#86e05a" : i % 3 === 2 ? "#ffb21f" : "#4fd65a"} />;
      })}
    </g>
  );
};

// An actor drawn with an extra transform about its body centre (stretched by the wind, sucked in, tumbling)
const Twisted: React.FC<{ readonly a: Actor; readonly t: number; readonly to: [number, number]; readonly rot: number; readonly k: number; readonly sx: number; readonly sy: number; readonly h: number }> = ({ a, t, to, rot, k, sx, sy, h }) => {
  const cx = a.x;
  const cy = a.y - h / 2;
  return (
    <g transform={`translate(${to[0]} ${to[1]}) rotate(${rot}) scale(${k * sx} ${k * sy}) translate(${-cx} ${-cy})`}>
      <ActorView a={a} t={t} />
    </g>
  );
};

// ---------------------------------------------------------------- 1. BACKYARD: the trail, the count, the bush, the door
const KID_S = 0.95;
const EMMA_Y = 1008;
const MAX_Y = 990;
const SUCK_E: [number, number] = [INSIDE - 0.95, INSIDE + 0.15];
const SUCK_M: [number, number] = [INSIDE - 0.75, INSIDE + 0.45];
const PULL = [PULLED - 0.6, PULLED] as const;

const YardShot: React.FC<SceneProps> = ({ t }) => {
  const shake = t > WHOOSH && t < TUN ? Math.sin(t * 40) * 6 * clamp01(ramp(t, WHOOSH, WHOOSH + 0.2)) : 0;
  const base = camAt(t, [
    [START, { x: 1450, y: 600, z: 1.05 }],
    [NOTICED + 0.1, { x: 1520, y: 640, z: 1.15 }],
    [GROUND - 0.2, { x: 1830, y: 790, z: 1.4 }],
    [HUMAN - 0.4, { x: 1850, y: 800, z: 1.42 }],
    [HUMAN + 0.1, { x: 1990, y: 915, z: 2.2 }],
    [DROPS + 0.6, { x: 1960, y: 900, z: 2.3 }],
    [FOLLOWED + 0.3, { x: 2000, y: 640, z: 1.1 }],
    [NUM[3] + 0.6, { x: 2000, y: 640, z: 1.1 }],
    [DISAPPEARED + 0.6, { x: 2420, y: 780, z: 1.6 }],
    [MAXLOOK.start, { x: 2420, y: 780, z: 1.6 }],
    [BEHIND + 0.2, { x: 2450, y: 800, z: 1.85 }],
    [FIVE - 0.2, { x: 2470, y: 810, z: 1.9 }],
    [FIVE + 0.5, { x: 2590, y: 875, z: 4.0 }],
    [ONLY.end + 0.1, { x: 2590, y: 870, z: 4.1 }],
    [WEIRD.start + 0.15, { x: 2400, y: 790, z: 1.7 }],
    [OPENED + 0.3, { x: 2430, y: 790, z: 1.75 }],
    [WHOOSH, { x: 2430, y: 780, z: 1.6 }],
    [TUN, { x: 2480, y: 800, z: 1.85 }],
  ]);
  const cam = drift({ ...base, x: base.x + shake, y: base.y + shake * 0.6 }, t, 0.8);

  // Emma: by the tank → along the prints → in front of the bush → reaching for the door
  const e = walker(t, [
    [FOLLOWED - 0.1, 1460],
    [FOLLOWED + 1.5, 2290],
    [OPENED - 0.4, 2290],
    [OPENED + 0.1, 2410],
  ]);
  const m = walker(t, [
    [FOLLOWED + 0.3, 1300],
    [FOLLOWED + 2.0, 2430],
    [DISAPPEARED - 0.1, 2430],
    [DISAPPEARED + 1.2, 2070],
  ]);
  const counting = t > COUNT - 0.2 && t < DISAPPEARED;
  const cheer = t > NUM[3] && t < NUM[3] + 1.0;
  const lookNum = NUM.reduce((k, at, i) => (t > at - 0.1 ? i : k), -1);
  const bushOpen = ease(ramp(t, MOVED, MOVED + 0.8));
  const doorOpen = ease(ramp(t, OPENED + 0.35, OPENED + 0.95));
  const blowBack = clamp01(ramp(t, WHOOSH, WHOOSH + 0.3)) * (1 - ramp(t, PULL[0], PULL[1]));
  const pullE = ramp(t, PULL[0], SUCK_E[0]);
  const pullM = ramp(t, PULL[0] + 0.2, SUCK_M[0]);
  const flail = Math.sin(t * 16);

  const emmaFace = t < FOLLOWED - 0.1 ? 1 : counting ? -1 : t > MAXLOOK.start && t < LOOK2 - 0.1 ? -1 : e.walk > 0.1 ? e.face : 1;
  const crouchE = hold(t, NOTICED + 0.3, NOTICED + 0.8, FOLLOWED - 0.5, FOLLOWED - 0.1) * 0.45 + hold(t, OPENED - 0.3, OPENED + 0.2, WHOOSH, WHOOSH + 0.2) * 0.4;
  const list: [Name, number, number, Opts][] = [
    [
      "EMMA",
      e.x,
      EMMA_Y,
      {
        s: KID_S,
        outfit: "pj",
        face: emmaFace,
        walk: e.walk,
        phase: e.phase,
        crouch: crouchE,
        lean: blowBack * -12 + pullE * 16 + (t > MOVED && t < MOVED + 1 ? 8 : 0),
        armR:
          t > WHOOSH
            ? 120 + flail * 30
            : t > OPENED - 0.3
              ? 70
              : t > MOVED - 0.2 && t < MAXLOOK.start
                ? 75
                : t > LOOK2 - 0.1 && t < BEHIND + 0.8
                  ? 85
                  : counting && lookNum >= 0
                    ? 70
                    : cheer
                      ? 160
                      : t > WET && t < HUMAN
                        ? 60
                        : undefined,
        elbowR: t > WHOOSH ? 20 : t > OPENED - 0.3 ? 10 : counting ? 10 : undefined,
        armL: t > WHOOSH ? 120 - flail * 30 : t > MOVED - 0.2 && t < MAXLOOK.start ? 75 : cheer ? 160 : undefined,
        elbowL: t > WHOOSH ? 20 : undefined,
        lookAt:
          t > NOTICED && t < FOLLOWED
            ? { at: [1800, 970] }
            : t > COUNT - 0.2 && t < NUM[0] - 0.2
              ? "cam"
              : counting && lookNum >= 0
                ? { at: [PRINTS[lookNum][0], 650] }
                : t > DISAPPEARED && t < MAXLOOK.start
                  ? { at: [2560, 860] }
                  : t > LOOK2 && t < WEIRD.start
                    ? { at: DOOR_C }
                    : t > OPENED - 0.5 && t < WHOOSH
                      ? { at: DOOR_C }
                      : undefined,
        wide: t > NOTICED && t < NOTICED + 1.5 ? 0.8 : t > MOVED + 0.5 && t < MAXLOOK.start ? 1 : t > WHOOSH ? 1 : undefined,
        big: hold(t, MOVED + 0.4, MOVED + 0.7, MAXLOOK.start, MAXLOOK.start + 0.3),
        expr: t > WHOOSH ? "o" : cheer ? "grin" : undefined,
        happy: cheer || (t > AWESOME.start && t < AWESOME.end) ? true : undefined,
      },
    ],
    [
      "MAX",
      m.x,
      MAX_Y,
      {
        s: KID_S,
        outfit: "pj",
        face: counting ? -1 : m.walk > 0.1 ? m.face : 1,
        walk: m.walk,
        phase: m.phase,
        crouch: t > BEHIND && t < WEIRD.start + 0.2 ? 0.2 : 0,
        lean: blowBack * -12 + pullM * 16,
        armR: t > WHOOSH ? 130 - flail * 30 : cheer ? 160 : undefined,
        armL: t > WHOOSH ? 130 + flail * 30 : cheer ? 160 : t > WEIRD.start && t < WEIRD.end + 0.3 ? 40 : undefined,
        elbowR: t > WHOOSH ? 20 : undefined,
        elbowL: t > WHOOSH ? 20 : t > WEIRD.start && t < WEIRD.end + 0.3 ? 90 : undefined,
        lookAt:
          t > NOTICED + 0.5 && t < FOLLOWED
            ? { at: [1800, 970] }
            : t > COUNT - 0.2 && t < NUM[0] - 0.2
              ? "cam"
              : counting && lookNum >= 0
                ? { at: [PRINTS[lookNum][0], 650] }
                : t > LOOK2 && t < WEIRD.start
                  ? { at: DOOR_C }
                  : undefined,
        wide: t > LOOK2 && t < WEIRD.start ? 0.9 : t > WHOOSH ? 1 : undefined,
        expr: t > WHOOSH ? "o" : cheer ? "grin" : t > WEIRD.start && t < AWESOME.start ? "flat" : undefined,
        brow: t > WEIRD.start && t < AWESOME.end ? 0.8 : undefined,
        slant: t > WEIRD.start && t < AWESOME.start ? -0.3 : undefined,
        happy: cheer ? true : undefined,
      },
    ],
  ];
  const cast = stage(t, list);
  const sucked = (a: Actor, win: readonly [number, number], pull: number, h: number) => {
    const u = ease(ramp(t, win[0], win[1]));
    const from: [number, number] = [a.x, a.y - h / 2];
    const to: [number, number] = [mix(from[0], DOOR_C[0], u), mix(from[1], DOOR_C[1] - 10, u) - Math.sin(u * Math.PI) * 120];
    return <Twisted key={a.key} a={a} t={t} to={to} rot={u * 620 * (a.name === "MAX" ? -1 : 1)} k={1 - 0.97 * u} sx={1 + 0.3 * pull * (1 - u)} sy={1 - 0.12 * pull * (1 - u)} h={h} />;
  };
  const emma = cast.find((a) => a.name === "EMMA") as Actor;
  const max = cast.find((a) => a.name === "MAX") as Actor;
  const goneE = t > SUCK_E[1];
  const goneM = t > SUCK_M[1];
  const windOut = clamp01(ramp(t, WHOOSH - 0.1, WHOOSH + 0.3)) * (1 - ramp(t, PULLED - 0.3, PULLED));
  const windIn = ramp(t, PULLED - 0.5, PULLED);
  const printPop = (i: number) => 1 + 0.7 * bump(t, NUM[i] - 0.05, NUM[i] + 0.4) + 0.15 * bump(t, TINY + i * 0.12, TINY + 0.35 + i * 0.12);
  const printsOn = ease(ramp(t, TRAIL - 0.4, TRAIL + 0.4));
  const wordsGlow = ONLY.words.map((w) => bump(t, w.s - 0.05, w.e + 0.35));

  return (
    <Backyard
      t={t}
      cam={cam}
      tank={0.05}
      lid={1}
      prints={0}
      bushOpen={bushOpen}
      doorOpen={doorOpen}
      glow={1 + 0.4 * Math.max(...wordsGlow)}
      behind={
        <g>
          {PRINTS.map(([x, y], i) => (
            <Footprint key={i} x={x} y={y} rot={i % 2 ? -8 : 8} s={printsOn * printPop(i)} t={t} opacity={printsOn} />
          ))}
        </g>
      }
      children={
        <g>
          {/* door glow flare as it opens */}
          {doorOpen > 0.01 && <ellipse cx={DOOR_C[0]} cy={DOOR_C[1]} rx={140 + 260 * doorOpen + Math.sin(t * 9) * 10} ry={120 + 160 * doorOpen} fill="url(#ldBlueGlow)" opacity={0.5 + 0.5 * windOut} />}
          <Actors list={cast} t={t} only={() => t <= PULL[0]} />
          {t > PULL[0] && !goneM && sucked(max, SUCK_M, pullM, 466 * KID_S)}
          {t > PULL[0] && !goneE && sucked(emma, SUCK_E, pullE, 396 * KID_S)}
        </g>
      }
      front={
        <g>
          {/* the trail */}
          <Sparkles x={1930} y={960} t={t} on={win(t, TRAIL - 0.3, TRAIL + 0.2, WET + 0.6, WET + 1)} r={240} n={8} color="#bff6ff" />
          <Word x={1960} y={790} s={fade(t, WET, HUMAN - 0.4)} text="Wet footprints!" size={62} color="#5cc6ff" rot={-5} t={t} />
          <ShoePrint x={2270} y={1010} s={fade(t, HUMAN - 0.1, TINY - 0.1)} x2={ramp(t, HUMAN + 0.4, HUMAN + 0.7)} />
          <circle cx={PRINTS[1][0]} cy={PRINTS[1][1]} r={48} fill="none" stroke="#ffd23f" strokeWidth={6} strokeDasharray="12 9" strokeDashoffset={-t * 40} opacity={win(t, ROUND - 0.1, ROUND + 0.2, FOLLOWED - 0.4, FOLLOWED)} />
          <WaterDrop x={PRINTS[2][0] + 20} y={PRINTS[2][1] - 110 - Math.abs(Math.sin(t * 5)) * 14} s={fade(t, DROPS - 0.1, FOLLOWED - 0.2) * 1.1} face happy />
          <Word x={PRINTS[2][0] - 70} y={PRINTS[2][1] - 100} s={fade(t, DROPS + 0.1, FOLLOWED - 0.2)} text="=" size={64} color="#ffd23f" rot={0} />
          {/* count together */}
          {NUM.map((at, i) => (
            <g key={i}>
              <CountNumber x={PRINTS[i][0]} y={650} s={(1 - ramp(t, DISAPPEARED - 0.2, DISAPPEARED + 0.2)) * 0.62} t={t} n={i + 1} at={at} size={170} color={["#ffd23f", "#ff8fc8", "#7ee081", "#ffa53d"][i]} />
              <Burst x={PRINTS[i][0]} y={PRINTS[i][1]} t={t} at={at} s={0.6} color="#bff6ff" />
            </g>
          ))}
          <Word x={2000} y={320} s={fade(t, COUNT - 0.1, NUM[0] - 0.2)} text="Let's count!" size={80} color="#ffd23f" rot={-4} t={t} />
          {/* the bush and the door */}
          <Sparkles x={2560} y={860} t={t} on={win(t, MOVED + 0.5, MOVED + 0.9, BEHIND + 2, BEHIND + 3)} r={170} n={8} color="#bff6ff" />
          <Pointer x={DOOR.x} y={DOOR.y - 175} t={t} s={fade(t, LOOK2, BEHIND + 1.0) * 0.7} color="#ff5c8a" />
          <Word x={2760} y={640} s={fade(t, LUNCH, FIVE - 0.2)} text="tiny!" size={64} color="#7fd6ff" rot={6} t={t} />
          {/* the five words light up as the narrator whispers them */}
          {[0, 1, 2].map((r) => {
            const g = r === 0 ? Math.max(wordsGlow[0], wordsGlow[1]) : r === 1 ? Math.max(wordsGlow[2], wordsGlow[3]) : Math.max(wordsGlow[4], wordsGlow[5]);
            return g > 0.01 ? <ellipse key={r} cx={DOOR.x} cy={DOOR.y - 110 + r * 20} rx={46} ry={11} fill="#ffffff" opacity={g * 0.35} /> : null;
          })}
          <Sparkles x={DOOR.x} y={DOOR.y - 95} t={t} on={win(t, FIVE, FIVE + 0.4, WEIRD.start, WEIRD.start + 0.3)} r={70} n={7} s={0.35} color="#ffffff" />
          <Word x={2160} y={560} s={fade(t, WEIRD.start, AWESOME.start - 0.1)} text="Weird…" size={54} color="#c9a0ff" rot={-6} t={t} />
          <Word x={2560} y={580} s={fade(t, AWESOME.start, OPENED - 0.2)} text="Awesome!" size={70} color="#ffd23f" rot={6} t={t} />
          {/* WHOOSH */}
          <WindSwirl t={t} x={DOOR_C[0]} y={DOOR_C[1]} on={windOut} dir={1} />
          <WindSwirl t={t} x={DOOR_C[0]} y={DOOR_C[1]} on={windIn * (1 - ramp(t, TUN - 0.2, TUN))} dir={-1} />
          <Word x={2430} y={560} s={fade(t, WHOOSH, WIND + 0.4, 0.3)} text="WHOOSH!" size={110} color="#7fe6ff" rot={-8} t={t} />
        </g>
      }
    />
  );
};
const hold = (t: number, a: number, b: number, c2: number, d: number) => ease(ramp(t, a, b)) * (1 - ease(ramp(t, c2, d)));
const win = (t: number, a: number, b: number, c2: number, d: number) => ramp(t, a, b) * (1 - ramp(t, c2, d));

// ---------------------------------------------------------------- 2. THE TUNNEL: tumbling like leaves in a storm
const TunnelShot: React.FC<SceneProps> = ({ t }) => {
  const vw = useView();
  const u = t - TUN;
  const fast = 1 + ramp(t, SPUN - 0.3, SPUN + 0.5) * 0.8;
  const a = u * 0.55 * fast + Math.PI * 0.15;
  const enter = easeOut(ramp(t, TUN, TUN + 0.7));
  const pos = (ang: number): [number, number] => [960 + Math.cos(ang) * 330 * enter, 560 + Math.sin(ang) * 120 * enter];
  const pm = pos(a + Math.PI);
  const pe = pos(a);
  const flail = (k: number) => Math.sin(t * 13 + k);
  const SM = 0.62;
  const SE = 0.7;
  const cast = stage(t, [
    ["MAX", pm[0], pm[1] + (466 * SM) / 2, { s: SM, outfit: "pj", armL: 140 + flail(0) * 30, armR: 140 - flail(1) * 30, elbowL: 30, elbowR: 30, walk: 1, phase: t * 8, wide: 1, expr: "o", lookAt: "EMMA", shadow: false }],
    ["EMMA", pe[0], pe[1] + (396 * SE) / 2, { s: SE, outfit: "pj", armL: 150 + flail(2) * 25, armR: 150 - flail(3) * 25, elbowL: 30, elbowR: 30, walk: 1, phase: t * 8 + 1, wide: 1, expr: "o", lookAt: "MAX", shadow: false }],
  ]);
  const [mA, eA] = cast;
  const rotM = u * 120 * fast;
  const rotE = -u * 100 * fast + 30;
  const bubble = (line: number, who: "MAX" | "EMMA", text: string, col: string) => {
    const l = L(line, who);
    const p = who === "MAX" ? pm : pe;
    const s = fade(t, l.start - 0.05, l.end + 0.25, 0.3) * 0.78;
    const half = ((Math.max(...text.split("\n").map((q) => q.length)) * 52 * 0.56) / 2 + 70) * 0.78;
    const x = Math.min(1860 - half, Math.max(60 + half, p[0]));
    return <SpeechBurst key={line} x={x} y={Math.max(150, p[1] - 280)} s={s} text={text} size={52} color={col} textColor={who === "MAX" ? "#1f6fe0" : "#e0287a"} tail={[(p[0] - x) / 0.78, 150]} t={t} rot={who === "MAX" ? -5 : 5} />;
  };
  const flash = ramp(t, BOOM - 0.12, BOOM);
  return (
    <Tunnel
      t={t}
      speed={0.6 + 0.4 * ramp(t, FALLING - 0.3, FALLING + 0.5)}
      spin={fast}
      children={
        <g>
          {/* leaves tumbling with them */}
          {Array.from({ length: 10 }, (_, i) => {
            const ph = random(`ldtl${i}`);
            const aa = ph * Math.PI * 2 + u * (0.8 + ph) * fast;
            const rr = 180 + ph * 520;
            const on = ramp(t, LEAVES - 1.2, LEAVES - 0.4) * (1 - ramp(t, BOOM - 2, BOOM - 1));
            return on > 0.01 ? <Leaf key={i} x={960 + Math.cos(aa) * rr} y={540 + Math.sin(aa) * rr * 0.55} s={(0.9 + ph) * on} rot={t * 300 + i * 50} c={i % 3 === 0 ? "#ffb21f" : i % 3 === 1 ? "#86e05a" : "#4fd65a"} /> : null;
          })}
          <Twisted a={mA} t={t} to={pm} rot={rotM} k={enter} sx={1} sy={1} h={466 * SM} />
          <Twisted a={eA} t={t} to={pe} rot={rotE} k={enter} sx={1} sy={1} h={396 * SE} />
          {/* hair-flying streaks behind them */}
          {[pm, pe].map((p, k) =>
            [0, 1, 2].map((j) => {
              const ang = (k ? rotE : rotM) * (Math.PI / 180) + j * 0.5;
              return <path key={`${k}${j}`} d={`M${p[0] + Math.cos(ang) * 150} ${p[1] + Math.sin(ang) * 150} q40 -30 90 -10`} stroke="#ffffff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.55} />;
            }),
          )}
        </g>
      }
      front={
        <g>
          <Word x={960} y={150} s={fade(t, SCREAM.start, SCREAM.end + 0.3, 0.25)} text="AAAAAH!" size={120} color="#ffd23f" rot={-4} t={t} />
          {DOWNS.map((at, i) => (
            <Word key={i} x={250} y={620 + i * 130} s={fade(t, at, TUNNEL_W + 0.3, 0.3) * (1 - i * 0.1)} text="down!" size={76 - i * 6} color={["#ffffff", "#bff6ff", "#7fe6ff"][i]} rot={-8 + i * 8} t={t} />
          ))}
          <Word x={1640} y={900} s={fade(t, W(72, "water"), SPUN - 0.2)} text="a tunnel of water!" size={54} color="#bff6ff" rot={5} t={t} />
          {bubble(73, "MAX", "Emma!", "#bff0ff")}
          {bubble(74, "EMMA", "Max!", "#ffd0ea")}
          {bubble(75, "MAX", "Where are\nwe going?", "#bff0ff")}
          {bubble(76, "EMMA", "I don't know!", "#ffd0ea")}
        </g>
      }
      overlay={flash > 0 ? <rect x={-10} y={-10} width={vw.w + 20} height={vw.h + 20} fill="#ffffff" opacity={flash} /> : undefined}
    />
  );
};

// ---------------------------------------------------------------- 3. BOOM — white flash, a soft landing
const LandShot: React.FC<SceneProps> = ({ t }) => {
  const vw = useView();
  const cam = drift(camAt(t, [[BOOM, { x: 960, y: 640, z: 1.15 }], [END, { x: 960, y: 650, z: 1.22 }]]), t, 0.6);
  const white = 1 - 0.55 * ease(ramp(t, BOOM + 0.7, LANDED - 0.2));
  const fall = (at: number) => ramp(t, at - 0.45, at);
  const land = (at: number) => bump(t, at, at + 0.45);
  const fM = fall(LANDED + 0.12);
  const fE = fall(LANDED);
  const flop = ease(ramp(t, LANDED + 0.4, LANDED + 0.9));
  const cast = stage(t, [
    ["EMMA", LAGOON.emma[0], LAGOON.emma[1] - (1 - fE * fE) * 900, { s: 0.9, outfit: "pj", open: 0, crouch: 0.15 + land(LANDED) * 0.5 + ramp(t, LANDED + 0.3, LANDED + 0.7) * 0.4, armL: 60, armR: 60, elbowL: -20, elbowR: -20, expr: "flat", auto: false, still: true }],
    ["MAX", LAGOON.max[0] - 100, LAGOON.max[1] - (1 - fM * fM) * 900, { s: 0.9, outfit: "pj", open: 0, crouch: land(LANDED + 0.12) * 0.5, armL: 30 + 120 * flop, armR: 30, expr: "o", mouth: 0.2, auto: false, still: true }],
  ]);
  const [eA, mA] = cast;
  return (
    <Lagoon
      t={t}
      cam={cam}
      children={
        <g>
          <Actors list={[eA]} t={t} />
          <g transform={`rotate(${flop * 90} ${mA.x} ${mA.y})`}>
            <ActorView a={mA} t={t} />
          </g>
          <Burst x={LAGOON.emma[0] + 140} y={LAGOON.emma[1] - 40} t={t} at={LANDED} s={1} color="#bff6ff" />
        </g>
      }
      front={<Word x={960 + 260} y={560} s={fade(t, LANDED, END, 0.3)} text="Boing!" size={80} color="#7ee081" rot={8} t={t} />}
      overlay={
        <g>
          <rect x={-10} y={-10} width={vw.w + 20} height={vw.h + 20} fill="#ffffff" opacity={white} />
          <Word x={vw.w / 2} y={vw.h * 0.42} s={fade(t, BOOM, LANDED - 0.4, 0.3)} text="BOOM!" size={200} color="#ffa53d" rot={-6} t={t} />
        </g>
      }
    />
  );
};

export const S5Door: React.FC<SceneProps> = ({ t }) => {
  if (t < TUN) return <YardShot t={t} />;
  if (t < BOOM) return <TunnelShot t={t} />;
  return <LandShot t={t} />;
};

// ---------------------------------------------------------------- sound
export const S5_CUES: Cue[] = [
  c(NOTICED, "ding", 0.8, 0.6),
  c(GROUND - 0.2, "whoosh-soft", 0.6, 0.4),
  c(TRAIL - 0.2, "heavenly-shimmer2", 1.4, 0.4),
  c(WET, v("drip", 3), 0.7),
  c(HUMAN + 0.4, "buzzer-wrong", 0.7, 0.4),
  c(TINY, "pop-small", 0.4, 0.6),
  c(ROUND, "pop-small", 0.4, 0.6),
  c(DROPS - 0.1, "pop", 0.5, 0.7),
  c(W(62, "drops"), v("drip", 3), 0.7),
  c(FOLLOWED, "footsteps", 1.6, 0.6),
  c(COUNT - 0.1, "notification", 0.8, 0.5),
  ...NUM.map((at) => c(at, "pop", 0.5)),
  ...NUM.map((at) => c(at + 0.05, v("drip", 3), 0.5, 0.5)),
  c(NUM[3] + 0.3, "cheer", 1.6, 0.5),
  c(DISAPPEARED, "whoosh-soft", 0.7, 0.5),
  c(DISAPPEARED + 0.2, "footsteps", 1.0, 0.5),
  c(MOVED, "swipe", 0.7, 0.7),
  c(MOVED + 0.5, "heavenly-shimmer", 1.6, 0.5),
  c(MAXLOOK.start, "gasp", 0.9, 0.6),
  c(LOOK2, "boing", 0.6, 0.6),
  c(BEHIND + 0.1, "whoosh-soft", 0.6, 0.4),
  c(LUNCH, "pop-small", 0.5),
  c(FIVE, "heavenly-shimmer1", 1.8, 0.5),
  c(ONLY.start, "heavenly-shimmer2", 1.8, 0.35),
  c(WEIRD.start, "boing", 0.6, 0.4),
  c(AWESOME.start, "pop", 0.5, 0.7),
  c(OPENED + 0.3, "door-light", 1.2, 0.8),
  c(WHOOSH, "whoosh", 1.0),
  c(WHOOSH + 0.2, "tunnel-wind", 5.5, 0.6),
  c(WIND, "whoosh-soft", 0.8, 0.6),
  c(PULLED, "whoosh", 0.9),
  c(SUCK_E[1] - 0.1, "pop", 0.4, 0.8),
  c(SUCK_M[1] - 0.1, "pop-small", 0.4, 0.8),
  c(TUN, "tunnel-wind", 4.5, 0.6),
  c(TUN + 0.05, "whoosh", 0.8, 0.7),
  ...each(DOWNS, "whoosh-soft", 0.6, 0.5),
  c(TUNNEL_W, "bubbles", 1.5, 0.6),
  c(W(72, "water"), v("splash", 2), 0.8, 0.5),
  c(SPUN, "whoosh", 0.8, 0.6),
  c(LEAVES, "swipe", 0.6, 0.5),
  c(SPUN + 1.6, "tunnel-wind", 4.0, 0.5),
  ...[73, 74, 75, 76].map((id) => c(L(id).start, "pop-small", 0.4, 0.5)),
  c(BOOM - 1.1, "tension-riser", 1.2, 0.5),
  c(BOOM, "boom", 1.5, 0.8),
  c(LANDED, "boing", 0.8, 0.7),
  c(LANDED + 0.12, "boing", 0.8, 0.5),
  c(SOFT, "bubbles", 1.0, 0.4),
];

