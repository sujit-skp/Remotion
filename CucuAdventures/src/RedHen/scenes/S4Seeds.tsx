import React from "react";
import { AbsoluteFill } from "remotion";
import { Sparkle } from "../../GaneshRace/shapes";
import { BottleCap, Bug, Burst as Stars, Dust, GoldSeed, NameTag, Shovel, WateringCan, Weed } from "../props";
import { Actors, Cam, camAt, drift, stage, useView, walker } from "../stage";
import { FONT, OUT, bump, clamp01, easeOut, hold, mix, pop, ramp, track, window4 } from "../theme";
import { L, W } from "../timing";
import { FIELD, FIRST, FieldState, OWL_PERCH, PLANTS, SKY, Sky, skyMix } from "../world";
import { Farm, SceneProps, ink } from "./sets";

// 4. The Seeds — dig, plop, water; three days of nothing; "It's alive!"; Grandpa Owl; weeks go by → a golden field
const START = L(34, "NARRATOR").start;
const DUG = W(34, "dug");
const PLOP = [W(34, "plop", 0), W(34, "plop", 1), W(34, "plop", 2)];
const CAPS = W(34, "Pip");
const POUR = W(34, "caps");
const GROW = [W(35, "Grow", 0), W(35, "Grow", 1)];
const DAYS = L(36, "NARRATOR");
const DAY = [W(36, "One"), W(36, "Two"), W(36, "Three")];
const NOTHING = [W(36, "Nothing", 0), W(36, "Nothing", 1), W(36, "nothing", 2)];
const PIP_SAD = L(37, "PIP");
const COMFORT = L(38, "RUBY");
const FOURTH = L(39, "NARRATOR").start;
const ALIVE = L(40, "PIP").start;
const GROWING = [W(42, "growing", 0), W(42, "growing", 1)];
const WATER = W(43, "watered");
const WEEDS = W(43, "weeds");
const BUGS = W(43, "shooed");
const UP = W(43, "Up");
const OWL = L(44, "OWL");
const WEEKS = L(45, "NARRATOR").start;
const TALLER = [W(45, "taller", 0), W(45, "taller", 1), W(45, "taller", 2)];
const WHOLE = W(45, "whole");
const GOLDEN = W(45, "golden");

const HOLES_X = FIRST.map((i) => PLANTS[i].x);
const HOLE_Y = PLANTS[FIRST[0]].y;
const RY = 1045;
const PIP_X = 680;
const POPPY_X = 1060;

const CAM: [number, Cam][] = [
  [START - 1, { x: 860, y: 820, z: 1.55 }],
  [CAPS, { x: 870, y: 830, z: 1.5 }],
  [GROW[0] - 0.2, { x: 870, y: 800, z: 1.4 }],
  [DAYS.start + 0.4, { x: 880, y: 760, z: 1.15 }],
  [PIP_SAD.start, { x: 760, y: 860, z: 1.9 }],
  [COMFORT.start + 0.4, { x: 820, y: 850, z: 1.75 }],
  [FOURTH, { x: 840, y: 860, z: 1.8 }],
  [ALIVE, { x: 860, y: 930, z: 2.4 }],
  [ALIVE + 0.25, { x: 860, y: 900, z: 2.0 }],
  [L(43).start, { x: 860, y: 860, z: 1.6 }],
  [UP - 0.1, { x: 860, y: 860, z: 1.6 }],
  [UP + 1.2, { x: 330, y: 560, z: 1.55 }],
  [OWL.end + 0.2, { x: 330, y: 560, z: 1.6 }],
  [WEEKS + 0.8, { x: 820, y: 640, z: 0.92 }],
  [GOLDEN + 2, { x: 860, y: 660, z: 1.0 }],
];

// n quick day–night cycles inside [a, b]
const cycles = (t: number, a: number, b: number, n: number, base: Sky): Sky => {
  if (t < a || t > b) return base;
  const u = ramp(t, a, b);
  return skyMix(base, SKY.night, (1 - Math.cos(u * Math.PI * 2 * n)) / 2);
};

const skyAt = (t: number): Sky => {
  let s: Sky = SKY.day;
  for (const d of DAY) s = cycles(t, d - 0.2, d + 1.4, 1, s);
  if (t > FOURTH - 0.6) s = skyMix(SKY.day, SKY.dawn, hold(t, FOURTH - 0.6, FOURTH, ALIVE + 1, ALIVE + 3));
  if (t > WEEKS) s = cycles(t, WEEKS + 0.2, WHOLE - 0.3, 4, SKY.day);
  return s;
};

export const S4Seeds: React.FC<SceneProps> = ({ t }) => {
  const view = useView();
  const cam = drift(camAt(t, CAM), t);
  const sky = skyAt(t);

  // Field: holes as Ruby passes, plops, sprouts, then the time-lapse
  const rw = walker(t, [
    [DUG - 0.3, HOLES_X[0] - 40],
    [PLOP[0] - 0.3, HOLES_X[4] + 10],
    [PLOP[2] + 0.4, HOLES_X[4] + 10],
    [CAPS + 0.6, 860],
  ]);
  const holes = HOLES_X.filter((x) => rw.x > x - 20 || t > PLOP[0]).length;
  const seeds = t < PLOP[0] ? 0 : t < PLOP[1] ? 2 : t < PLOP[2] ? 3 : 5;
  const sprout = easeOut(ramp(t, ALIVE, ALIVE + 0.35)) * 0.16;
  const grow = t < WEEKS ? sprout : track(t, [
    [WEEKS + 0.5, 0.16],
    [TALLER[0] + 0.3, 0.38],
    [TALLER[1] + 0.3, 0.6],
    [TALLER[2] + 0.3, 0.82],
    [WHOLE, 1],
  ]);
  const field: FieldState = {
    holes,
    seeds,
    grow,
    gold: easeOut(ramp(t, WHOLE - 0.2, GOLDEN + 0.4)),
    spread: ramp(t, WEEKS + 1.6, WHOLE + 0.2),
    cut: 0,
    wind: t > GOLDEN - 1 ? Math.max(0, Math.sin((t - GOLDEN) * 1.6)) * 0.6 : 0,
    faces: t > ALIVE && t < WEEKS + 1 ? 1 : 0,
  };

  const waiting = t > DAY[0] && t < FOURTH;
  const watching = t > WEEKS + 0.6;
  const cheer = t > GOLDEN - 0.4;
  const watering = hold(t, WATER - 0.2, WATER + 0.1, WEEDS - 0.3, WEEDS);
  const bugFlap = window4(t, BUGS - 0.1, BUGS + 0.1, BUGS + 1, BUGS + 1.3);
  const chickIn = (x0: number, x1: number) =>
    walker(t, [
      [CAPS - 0.2, x0],
      [POUR, x1],
    ]);
  const pipW = chickIn(380, PIP_X);
  const poppyW = chickIn(1300, POPPY_X);

  const cast = stage(t, [
    [
      "RUBY",
      rw.x,
      RY,
      {
        face: t < CAPS ? 1 : t < GROW[0] ? -1 : 1,
        walk: rw.walk,
        phase: t * 12,
        lean: t > DUG - 0.2 && t < PLOP[0] - 0.2 ? 20 + Math.sin(t * 16) * 8 : 0,
        holdR: t > DUG - 0.3 && t < PLOP[0] - 0.1 ? <Shovel /> : watering > 0.3 ? <WateringCan tip={watering} /> : undefined,
        armR: t > PLOP[0] - 0.2 && t < PLOP[2] + 0.4 ? 70 : watering > 0 ? 50 + watering * 40 : bugFlap > 0 ? 100 + Math.sin(t * 30) * 40 : undefined,
        armL: GROW.some((g) => t > g - 0.1 && t < g + 0.9) ? 150 : bugFlap > 0 ? 100 + Math.sin(t * 30 + 1) * 40 : t > COMFORT.start && t < COMFORT.end + 0.4 ? 90 : undefined,
        lookAt: waiting && !(t > COMFORT.start && t < COMFORT.end) ? { at: [860, HOLE_Y] } : watching ? (cheer ? [0.2, -0.6] : [0.3, -0.6]) : undefined,
        happy: cheer,
        hop: cheer ? Math.abs(Math.sin((t - GOLDEN) * 5)) * 30 : 0,
      },
    ],
    ...(t > CAPS - 0.2
      ? ([
          [
            "PIP",
            pipW.x,
            RY + 12,
            {
              face: 1,
              walk: pipW.walk,
              phase: t * 14,
              holdR: t < GROW[0] ? <BottleCap water={1 - ramp(t, POUR, POUR + 0.5)} /> : undefined,
              armR: t > POUR - 0.1 && t < GROW[0] ? 70 : undefined,
              expr: t > PIP_SAD.start && t < ALIVE ? "sad" : undefined,
              slant: t > PIP_SAD.start && t < ALIVE ? 1 : 0,
              droop: t > PIP_SAD.start && t < ALIVE ? 1 : 0,
              lookAt: t > PIP_SAD.start && t < COMFORT.end ? (t > COMFORT.start ? "RUBY" : [0.4, 0.8]) : waiting ? { at: [800, HOLE_Y] } : watching ? [0.3, -0.7] : undefined,
              hop: bump(t, ALIVE - 0.05, ALIVE + 0.55) * 90 + (cheer ? Math.abs(Math.sin((t - GOLDEN) * 6)) * 24 : 0),
              wide: t > ALIVE && t < ALIVE + 1.2 ? 1 : 0,
              armL: t > ALIVE && t < ALIVE + 0.8 ? 150 : undefined,
              happy: cheer,
            },
          ],
          [
            "POPPY",
            poppyW.x,
            RY + 16,
            {
              face: t < GROW[0] ? -1 : -1,
              walk: poppyW.walk,
              phase: t * 14 + 1,
              holdR: t < GROW[0] ? <BottleCap water={1 - ramp(t, POUR + 0.2, POUR + 0.7)} /> : undefined,
              armR: t > POUR + 0.1 && t < GROW[0] ? 70 : undefined,
              lookAt: waiting ? { at: [920, HOLE_Y] } : watching ? [0.3, -0.7] : undefined,
              hop: GROWING.reduce((a, g) => a + bump(t, g - 0.1, g + 0.4) * 50, 0) + (cheer ? Math.abs(Math.sin((t - GOLDEN) * 6 + 1)) * 24 : 0),
              happy: cheer || (t > GROWING[0] && t < GROWING[1] + 0.6),
            },
          ],
        ] satisfies Parameters<typeof stage>[1])
      : []),
    ["OWL", OWL_PERCH.x, OWL_PERCH.y, { s: 1, shadow: false, lookAt: { at: [860, 900] }, open: t > UP + 0.6 && t < UP + 0.8 ? 0 : undefined }],
  ]);

  // Day badge
  const dayN = t > FOURTH - 0.2 ? 4 : t > DAY[2] ? 3 : t > DAY[1] ? 2 : t > DAY[0] ? 1 : 0;
  const dayAt = [DAY[0], DAY[1], DAY[2], FOURTH][dayN - 1] ?? 0;
  const badge = dayN > 0 ? pop(t, DAY[0], 0.4) * (1 - ramp(t, ALIVE + 1.5, ALIVE + 1.9)) : 0;

  return (
    <>
      <Farm t={t} cam={cam} sky={sky} field={field}>
        {/* seeds dropping in */}
        {PLOP.map((at, k) =>
          [k === 0 ? [0, 1] : k === 1 ? [2] : [3, 4]].flat().map((h) => {
            const u = ramp(t, at - 0.25, at);
            if (u <= 0 || u >= 1) return null;
            return (
              <g key={`${k}${h}`} transform={`translate(${HOLES_X[h]} ${HOLE_Y - 90 + u * u * 90})`}>
                <GoldSeed s={0.9} />
              </g>
            );
          }),
        )}
        {PLOP.map((at, k) => (
          <Dust key={k} x={HOLES_X[k === 0 ? 0 : k === 1 ? 2 : 4]} y={HOLE_Y} t={t} at={at} s={0.5} color="#c49a6c" />
        ))}
        {/* water drops from the caps */}
        {[pipW.x, poppyW.x].map((x, i) =>
          [0, 1, 2].map((k) => {
            const u = ramp(t, POUR + i * 0.2 + k * 0.12, POUR + i * 0.2 + k * 0.12 + 0.4);
            if (u <= 0 || u >= 1) return null;
            return <path key={`${i}${k}`} d="M0 -10 Q7 0 0 6 Q-7 0 0 -10Z" transform={`translate(${x + (i ? -30 : 30) + k * 6} ${RY - 80 + u * 60})`} fill="#7fd3ff" stroke={OUT} strokeWidth={2.5} />;
          }),
        )}
        {/* watering can drops */}
        {watering > 0.5 &&
          [0, 1, 2, 3].map((k) => {
            const u = (t * 2 + k / 4) % 1;
            return <path key={k} d="M0 -10 Q7 0 0 6 Q-7 0 0 -10Z" transform={`translate(${rw.x + 120 + k * 8} ${RY - 170 + u * 150})`} fill="#7fd3ff" stroke={OUT} strokeWidth={2.5} opacity={1 - u} />;
          })}
        {/* a weed yanked out */}
        {t > WEEDS - 0.6 && t < WEEDS + 1.2 && (
          <g transform={`translate(${mix(960, 1160, easeOut(ramp(t, WEEDS, WEEDS + 1)))} ${HOLE_Y - bump(t, WEEDS, WEEDS + 1.1) * 220}) rotate(${ramp(t, WEEDS, WEEDS + 1) * 300})`}>
            <Weed s={1.4} />
          </g>
        )}
        {/* the hungry bug, shooed off */}
        {t > L(43).start && t < BUGS + 2 && (
          <g transform={`translate(${mix(820, 1500, easeOut(ramp(t, BUGS, BUGS + 1.6))) + Math.sin(t * 6) * 20} ${HOLE_Y - 40 - ramp(t, BUGS, BUGS + 1.6) * 400 + Math.sin(t * 9) * 8})`}>
            <Bug t={t} />
          </g>
        )}
        {/* "It's alive!" pops */}
        {HOLES_X.map((x, i) => (
          <Stars key={i} x={x} y={HOLE_Y - 30} t={t} at={ALIVE + i * 0.05} s={0.5} />
        ))}
        <Actors list={cast} t={t} />
        <NameTag x={OWL_PERCH.x} y={OWL_PERCH.y - 250} s={hold(t, W(43, "Grandpa"), W(43, "Grandpa") + 0.3, OWL.start + 1.6, OWL.start + 1.9)} text="Grandpa Owl" color="#e8cda0" />
        {/* the golden shimmer */}
        {t > WHOLE &&
          new Array(16).fill(true).map((_, i) => {
            const x = FIELD.x0 + 40 + ((i * 53) % 17) * 50;
            const y = FIELD.yTop - 180 + ((i * 37) % 11) * 26;
            return <Sparkle key={i} x={x} y={y} s={easeOut(ramp(t, WHOLE + i * 0.08, WHOLE + 0.4 + i * 0.08)) * Math.max(0, Math.sin(t * 4 + i * 1.7)) * 0.8} rot={t * 90} />;
          })}
        {/* Owl's "special" twinkle */}
        <Sparkle x={OWL_PERCH.x + 70} y={OWL_PERCH.y - 160} s={window4(t, W(44, "special"), W(44, "special") + 0.3, OWL.end + 0.4, OWL.end + 0.8)} rot={t * 120} />
      </Farm>
      {/* Day counter */}
      {badge > 0.01 && (
        <AbsoluteFill>
          <div
            style={{
              position: "absolute",
              top: 46 + view.safeTop,
              right: 56,
              width: 200,
              borderRadius: 30,
              background: "#fffaf0",
              border: `7px solid ${OUT}`,
              overflow: "hidden",
              textAlign: "center",
              transform: `scale(${badge}) rotate(${Math.sin(t * 2) * 2}deg)`,
              transformOrigin: "top right",
              boxShadow: "0 10px 0 rgba(59,36,23,0.35)",
            }}
          >
            <div style={{ background: "#e8304f", color: "#fff", fontFamily: FONT, fontWeight: 800, fontSize: 40, padding: "4px 0" }}>DAY</div>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 110, lineHeight: 1.1, color: OUT, transform: `scale(${pop(t, dayAt, 0.35)})`, ...ink(0) }}>{dayN}</div>
          </div>
        </AbsoluteFill>
      )}
      {/* "Nothing…" */}
      {NOTHING.map((at, i) => {
        const s = hold(t, at - 0.1, at + 0.2, at + 1.1, at + 1.4);
        if (s < 0.01) return null;
        return (
          <AbsoluteFill key={i} style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 120 + view.safeTop }}>
            <div style={{ transform: `scale(${s})`, fontFamily: FONT, fontWeight: 800, fontSize: 96, color: "#c9bfae", ...ink(10), opacity: clamp01(s) }}>…nothing…</div>
          </AbsoluteFill>
        );
      })}
    </>
  );
};
