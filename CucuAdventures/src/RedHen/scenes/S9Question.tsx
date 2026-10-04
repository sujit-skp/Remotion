import React from "react";
import { Heart, Sparkle } from "../../GaneshRace/shapes";
import { Bubble, Loaf, Question, Slice } from "../props";
import { Actors, Cam, Opts, camAt, drift, headOf, stage } from "../stage";
import { OUT, Pt, bump, clamp01, easeOut, hold, mix, pop, qbez, ramp, window4 } from "../theme";
import { L, Name, W } from "../timing";
import { TABLE_Y } from "../world";
import { KitchenSet, SceneProps } from "./sets";

// 9. The Big Question (+ the volunteering at the start of 10) — who will help me eat it? sorry; share seven ways
const START = L(98, "NARRATOR").start;
const ASK = L(99, "RUBY");
const WILL = [L(100, "BENNY"), L(101, "DAISY")];
const ME = [W(102, "Me", 0), W(102, "Me", 1), W(102, "Me", 2)];
const NOT_YET = L(103, "NARRATOR");
const REMEMBER = L(104, "RUBY");
const PLANTING = W(104, "planting");
const CUTTING = W(104, "cutting");
const DOWN = W(105, "down");
const HID = W(105, "hid");
const DROOP = W(105, "drooped");
const SORRY = [L(106, "DAISY"), L(107, "BENNY")];
const KIDS = L(108, "NARRATOR");
const KIND = L(109, "RUBY");
const MATTERS = W(109, "matters");
const CUT = W(110, "cut");
const BITE = W(111, "bite");
const MMM = L(112, "ALL");
const BEST = L(113, "BENNY");
const BETTER = L(114, "DAISY");
const TOMORROW = L(115, "MILO");
const IWILL = L(116, "RUBY");
const HANDS = [L(117, "MILO").start, L(118, "DAISY").start, L(119, "BENNY").start, L(120, "PIP & POPPY").start];

const Y = 832;
const BREAD: Pt = [960, TABLE_Y + 4];
const POS: Record<Name, Pt> = {
  RUBY: [960, Y],
  BENNY: [1210, Y + 4],
  DAISY: [1440, Y + 6],
  MILO: [700, Y + 10],
  PIP: [520, TABLE_Y + 4],
  POPPY: [1330, TABLE_Y + 4],
  OWL: [420, 468],
};
// Who gets a slice, and when (word in line 110)
const SLICES: [Name, number][] = [
  ["BENNY", W(110, "Benny")],
  ["DAISY", W(110, "Daisy")],
  ["MILO", W(110, "Milo")],
  ["PIP", W(110, "Pip")],
  ["POPPY", W(110, "Poppy")],
  ["OWL", W(110, "Owl")],
  ["RUBY", W(110, "herself")],
];
const OWL_IN = W(110, "Grandpa") - 0.6;

const CAM: [number, Cam][] = [
  [START - 1, { x: 960, y: 560, z: 1.0 }],
  [ASK.start, { x: 960, y: 580, z: 1.15 }],
  [WILL[0].start, { x: 1000, y: 560, z: 1.0 }],
  [NOT_YET.start + 0.4, { x: 960, y: 560, z: 1.05 }],
  [NOT_YET.end, { x: 960, y: 600, z: 1.55 }],
  [REMEMBER.start + 1, { x: 960, y: 580, z: 1.45 }],
  [PLANTING - 0.2, { x: 1040, y: 540, z: 1.0 }],
  [DOWN - 0.3, { x: 1150, y: 600, z: 1.55 }],
  [HID - 0.3, { x: 1320, y: 600, z: 1.55 }],
  [DROOP - 0.6, { x: 760, y: 600, z: 1.55 }],
  [SORRY[0].start, { x: 1100, y: 580, z: 1.3 }],
  [KIDS.start, { x: 960, y: 560, z: 1.0 }],
  [KIDS.start + 0.6, { x: 960, y: 600, z: 1.3 }],
  [KIND.start + 0.3, { x: 960, y: 600, z: 1.5 }],
  [CUT - 0.2, { x: 960, y: 560, z: 1.0 }],
  [W(110, "Grandpa") - 0.4, { x: 900, y: 540, z: 0.95 }],
  [MMM.end, { x: 960, y: 560, z: 1.05 }],
  [BEST.start + 0.2, { x: 1150, y: 600, z: 1.5 }],
  [BETTER.start + 0.2, { x: 1330, y: 600, z: 1.5 }],
  [TOMORROW.start, { x: 900, y: 600, z: 1.35 }],
  [IWILL.start, { x: 960, y: 600, z: 1.4 }],
  [HANDS[0] - 0.2, { x: 960, y: 560, z: 1.0 }],
];

export const S9Question: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CAM), t);
  const eager = (at: number, until: number) => (t > at - 0.1 && t < until ? 160 + Math.sin(t * 14) * 10 : undefined);
  const sorry = t > DOWN && t < KIND.start + 1.2;
  const askingKids = t > KIDS.start && t < KIND.start;
  const biting = hold(t, BITE - 0.4, BITE, MMM.end + 0.2, MMM.end + 0.6);
  const yum = t > MMM.start - 0.1 && t < BETTER.end + 0.5;
  const got = (n: Name) => {
    const s = SLICES.find(([m]) => m === n);
    return s ? t > s[1] + 0.55 : false;
  };
  const handsUp = (i: number) => (t > HANDS[i] - 0.1 && t < HANDS[i] + 1.6 ? 155 + Math.sin(t * 12) * 12 : undefined);

  const opts = (n: Name, o: Opts): Opts => ({
    ...o,
    holdR: got(n) && n !== "OWL" ? <g transform="translate(0 -10) rotate(-10)"><Slice s={0.75} /></g> : o.holdR,
    armR: got(n) && n !== "OWL" ? (biting > 0.05 ? mix(60, 140, biting) : (o.armR ?? 60)) : o.armR,
    happy: yum || o.happy,
    lookAt: askingKids ? "cam" : o.lookAt,
  });

  const cast = stage(t, [
    [
      "RUBY",
      ...POS.RUBY,
      opts("RUBY", {
        s: 1,
        armR: t > ASK.start && t < ASK.end + 0.3 ? 120 : t > CUT - 0.3 && t < W(110, "herself") + 0.4 ? 70 + Math.abs(Math.sin(t * 8)) * 40 : undefined,
        armL: t > NOT_YET.start && t < KIND.start ? -30 : undefined,
        lookAt: t > CUT - 0.3 && t < W(110, "herself") ? { at: BREAD } : undefined,
        happy: t > MATTERS - 0.2,
      }),
    ],
    [
      "BENNY",
      ...POS.BENNY,
      opts("BENNY", {
        s: 1,
        face: -1,
        armR: eager(WILL[0].start, NOT_YET.start + 0.5) ?? handsUp(2),
        hop: bump(t, WILL[0].start, WILL[0].start + 0.4) * 34 + bump(t, BEST.start, BEST.start + 0.4) * 30,
        lookAt: sorry && t < SORRY[1].start ? [0.2, 1] : undefined,
        expr: sorry ? "sad" : undefined,
        slant: sorry ? 1 : 0,
        droop: sorry ? 0.6 : 0,
      }),
    ],
    [
      "DAISY",
      ...POS.DAISY,
      opts("DAISY", {
        s: 1,
        face: -1,
        armR: eager(WILL[1].start, NOT_YET.start + 0.5) ?? (t > HID - 0.1 && t < SORRY[0].start ? 175 : handsUp(1)),
        hop: bump(t, WILL[1].start, WILL[1].start + 0.4) * 34,
        expr: sorry ? "sad" : undefined,
        slant: sorry ? 1 : 0,
        lookAt: t > HID && t < SORRY[0].start ? [0.6, 0.6] : undefined,
      }),
    ],
    [
      "MILO",
      ...POS.MILO,
      opts("MILO", {
        s: 1,
        face: 1,
        armR: eager(ME[0], NOT_YET.start + 0.5) ?? handsUp(0),
        armL: t > ME[0] - 0.1 && t < NOT_YET.start + 0.5 ? -160 : undefined,
        hop: ME.reduce((a, at) => a + bump(t, at - 0.05, at + 0.45) * 50, 0) + bump(t, TOMORROW.start, TOMORROW.start + 0.4) * 24,
        expr: sorry ? "sad" : undefined,
        slant: sorry ? 1 : 0,
        droop: t > DROOP - 0.2 && t < KIND.start + 1.2 ? 1 : 0,
      }),
    ],
    ["PIP", ...POS.PIP, opts("PIP", { s: 1, face: 1, z: 2000, armR: handsUp(3), hop: t > HANDS[3] - 0.1 && t < HANDS[3] + 1 ? Math.abs(Math.sin(t * 9)) * 30 : 0 })],
    ["POPPY", ...POS.POPPY, opts("POPPY", { s: 1, face: -1, z: 2001, armR: handsUp(3), hop: t > HANDS[3] - 0.1 && t < HANDS[3] + 1 ? Math.abs(Math.sin(t * 9 + 1)) * 30 : 0 })],
    ...(t > OWL_IN ? ([["OWL", POS.OWL[0], POS.OWL[1] + (1 - easeOut(ramp(t, OWL_IN, OWL_IN + 0.6))) * -300, opts("OWL", { s: 0.9, shadow: false, z: 100 })]] satisfies Parameters<typeof stage>[1]) : []),
  ]);
  const back = cast.filter((a) => a.name !== "PIP" && a.name !== "POPPY" && a.name !== "OWL");
  const front = cast.filter((a) => a.name === "PIP" || a.name === "POPPY");
  const owl = cast.filter((a) => a.name === "OWL");

  // the loaf shrinks a little with every slice
  const cutN = SLICES.filter(([, at]) => t > at).length;
  const mem = (i: number) => hold(t, PLANTING + i * 0.25, PLANTING + i * 0.25 + 0.2, DOWN - 0.4, DOWN) + bump(t, CUTTING + i * 0.15, CUTTING + 0.5 + i * 0.15) * 0.25;

  return (
    <KitchenSet
      t={t}
      cam={cam}
      fire={0.4}
      back={
        <>
          <Actors list={owl} t={t} />
          <Actors list={back} t={t} />
        </>
      }
      onTable={
        <>
          {cutN < 7 && (
            <g transform={`translate(${BREAD[0]} ${BREAD[1]}) scale(${0.75 * (1 - cutN * 0.1)})`}>
              <Loaf glow={0.6} t={t} steam={0.7} />
            </g>
          )}
          {/* the knife */}
          {t > CUT - 0.3 && t < W(110, "herself") + 0.5 && (
            <g transform={`translate(${BREAD[0] + 40} ${BREAD[1] - 130 + Math.abs(Math.sin(t * 8)) * 60}) rotate(30)`}>
              <rect x={-6} y={-60} width={12} height={40} rx={4} fill="#8b5a2b" stroke={OUT} strokeWidth={3} />
              <path d="M-7 -20 L7 -20 L5 50 Q0 60 -7 46Z" fill="#dfe6ee" stroke={OUT} strokeWidth={3.5} />
            </g>
          )}
          {/* slices flying to each friend */}
          {SLICES.map(([n, at]) => {
            const u = ramp(t, at, at + 0.55);
            if (u <= 0 || u >= 1) return null;
            const who = cast.find((a) => a.name === n);
            if (!who) return null;
            const to = headOf(who);
            const p = qbez([BREAD[0], BREAD[1] - 80], [mix(BREAD[0], to[0], 0.5), Math.min(BREAD[1], to[1]) - 220], [to[0], to[1] + 80], easeOut(u));
            return (
              <g key={n} transform={`translate(${p[0]} ${p[1]}) rotate(${u * 360})`}>
                <Slice s={0.75} />
              </g>
            );
          })}
          {/* Grandpa Owl's slice rests on the sill */}
          {t > W(110, "Owl") + 0.55 && (
            <g transform={`translate(${POS.OWL[0] + 80} ${POS.OWL[1] - 20})`}>
              <Slice s={0.6} />
            </g>
          )}
          <Actors list={front} t={t} />
          {/* "Not me!" memories */}
          {(["BENNY", "DAISY", "MILO"] as Name[]).map((n, i) => (
            <Bubble key={n} x={POS[n][0] + 30} y={POS[n][1] - 330} s={mem(i) * 0.75} text="NOT ME!" size={56} color="#f1ece2" ink="#a8998a" />
          ))}
          <Question x={600} y={360} s={hold(t, W(108, "think"), W(108, "think") + 0.3, KIND.start, KIND.start + 0.3)} t={t} />
          <Question x={1340} y={330} s={hold(t, W(108, "share"), W(108, "share") + 0.3, KIND.start, KIND.start + 0.3) * 0.8} t={t + 1} />
          {/* hearts: "that matters", and "Mmmmm!" */}
          {[MATTERS, MMM.start].map((at, j) =>
            [0, 1, 2, 3, 4, 5].map((i) => {
              const u = ramp(t, at + i * 0.2, at + 1.6 + i * 0.2);
              if (u <= 0 || u >= 1) return null;
              return <Heart key={`${j}${i}`} x={(j ? 560 : 840) + i * (j ? 160 : 60) + Math.sin(u * 8 + i) * 20} y={460 - u * 220} s={pop(u, 0, 0.25) * 1.1} opacity={1 - ramp(u, 0.7, 1)} />;
            }),
          )}
          {yum &&
            [0, 1, 2, 3].map((i) => <Sparkle key={i} x={620 + i * 240} y={420 + (i % 2) * 40} s={window4(t, MMM.start, MMM.start + 0.3, BETTER.end, BETTER.end + 0.4) * (0.6 + Math.sin(t * 6 + i) * 0.2)} rot={t * 90} />)}
          <Bubble x={960} y={330} s={hold(t, MMM.start - 0.05, MMM.start + 0.15, MMM.end + 0.8, MMM.end + 1.1)} text="MMMMM!" size={90} ink="#ff6f91" />
          <Bubble x={1060} y={300} s={hold(t, HANDS[0], HANDS[0] + 0.2, HANDS[3] + 1.2, HANDS[3] + 1.5) * clamp01(1)} text="ME TOO!" size={70} ink="#7ed957" />
        </>
      }
    />
  );
};
