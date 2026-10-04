import React from "react";
import type { Sky } from "../../RedHen/world";
import { ol } from "../cast";
import { Cue, c, v } from "../cues";
import { GoldPile } from "../interiors";
import { Burst, Coin, Dust, GoldenEgg, Hearts, NameTag, Thought, Twinkles, Word } from "../props";
import { Actors, Cam, camAt, drift, stage, walker } from "../stage";
import { FONT, clamp01, easeOut, hold, pop, qbez, ramp, window4 } from "../theme";
import { L, W } from "../timing";
import { AppleTree, Bench, HenryCottage, Outdoor, SKY, skyAt } from "../world";
import { SceneProps } from "./S1Hook";
import { XrayGoldie } from "./S8More";

// 9. Under the Apple Tree — Jack visits old Henry, tells him about Goldie and his plan; Henry's gentle warning;
// Jack leaves sure of himself, and Henry's words follow him home.
const VISIT = L(98, "NARRATOR");
const HENRY_W = W(98, "Henry", 0);
const FOUND = L(99, "NARRATOR");
const GM = L(100, "JACK");
const HGM = L(101, "HENRY");
const SEAT = W(101, "seat");
const APPLE = W(101, "apple");
const THANKS = L(102, "JACK");
const COURSE = L(103, "HENRY");
const TOLD = L(104, "NARRATOR");
const SMILED = W(104, "smiled");
const WONDER = L(105, "HENRY");
const BOTHER = L(106, "JACK");
const ONE = W(106, "one");
const YES = L(107, "HENRY");
const PLAN = L(108, "JACK");
const ONCE = W(108, "all");
const MONEY = W(108, "money");
const STOP = L(109, "NARRATOR");
const ADVICE = L(110, "HENRY");
const LUCKY = W(110, "lucky");
const LOSE_L = L(111, "HENRY");
const EVERY1 = W(111, "everything", 0);
const LOSE = W(111, "lose");
const QUIET = L(112, "NARRATOR");
const STOOD = W(112, "stood");
const KNOW = L(113, "JACK");
const HOPE = L(114, "HENRY");
const HOME = L(115, "NARRATOR");

const S0 = VISIT.start - 0.5;
const WALK_HOME = HOME.start - 0.15;
const Y = 994; // sitters' feet on the bench
const HX = 1030; // Henry's seat
const JS = 1300; // Jack's seat
const GREY: Sky = { top: "#8fa3bb", mid: "#d0d8d6", bot: "#ece3cb", sun: 0.45, night: 0.06, warm: 0 };

// A red apple (origin at its centre)
const Apple: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M0 -18 C14 -30 34 -20 32 2 C30 24 14 32 0 26 C-14 32 -30 24 -32 2 C-34 -20 -14 -30 0 -18Z" fill="#ef5a4a" {...ol("#ef5a4a", 2)} />
    <path d="M0 -18 Q2 -30 8 -36" stroke="#6b4a32" strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M6 -30 q14 -10 22 0 q-12 8 -22 0Z" fill="#6cb878" {...ol("#6cb878", 1.4)} />
    <ellipse cx={-14} cy={-6} rx={5} ry={9} fill="#ffffff" opacity={0.6} transform="rotate(20 -14 -6)" />
  </g>
);

// A speech balloon with wrapped lines (origin at the tail tip; the balloon sits above)
const Balloon: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly lines: string[]; readonly o?: number }> = ({ x, y, s, lines, o = 1 }) => {
  if (s <= 0.01 || o <= 0.01) return null;
  const w = Math.max(...lines.map((l) => l.length)) * 23 + 70;
  const h = lines.length * 54 + 40;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <path d={`M0 0 L-30 -70 L30 -70Z`} fill="#ffffff" {...ol("#ffffff", 3)} />
      <rect x={-w / 2} y={-70 - h} width={w} height={h} rx={34} fill="#ffffff" {...ol("#ffffff", 3)} />
      <path d="M-30 -72 L30 -72" stroke="#ffffff" strokeWidth={8} />
      {lines.map((l, i) => (
        <text key={i} x={0} y={-70 - h + 62 + i * 54} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={42} fill="#5a6a8a">
          {l}
        </text>
      ))}
    </g>
  );
};

// Soft clouds that drift over the sun while Henry speaks (screen space)
const DimClouds: React.FC<{ readonly t: number; readonly on: number }> = ({ t, on }) =>
  on <= 0.01 ? null : (
    <g opacity={on * 0.85}>
      {[
        [0, 60, 1],
        [1, 20, 0.8],
        [2, 90, 0.65],
      ].map(([i, y, s]) => {
        const x = -400 + on * (900 + i * 380) + Math.sin(t * 0.3 + i) * 20;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            {[
              [-120, 10, 80],
              [-30, -30, 110],
              [90, 0, 90],
              [180, 20, 60],
            ].map(([cx, cy, r], k) => (
              <circle key={k} cx={cx} cy={cy} r={r} fill="#e6eaf0" {...ol("#e6eaf0", 2.4)} />
            ))}
            <rect x={-200} y={10} width={440} height={80} rx={40} fill="#e6eaf0" />
          </g>
        );
      })}
    </g>
  );

// ---------------------------------------------------------------- under the apple tree
const JX: [number, number][] = [
  [S0, 2950],
  [FOUND.end - 0.2, 1560],
  [SEAT - 0.3, 1560],
  [SEAT + 0.5, JS],
  [STOOD + 0.4, JS],
  [KNOW.end - 0.3, JS + 60],
  [HOME.start, 2700],
];
const CAM: [number, Cam][] = [
  [S0, { x: 2560, y: 620, z: 1.0 }],
  [HENRY_W - 0.6, { x: 2250, y: 620, z: 1.0 }],
  [HENRY_W + 0.4, { x: 1060, y: 640, z: 1.45 }],
  [FOUND.start - 0.2, { x: 1060, y: 650, z: 1.55 }],
  [FOUND.start + 0.8, { x: 1300, y: 580, z: 0.92 }],
  [GM.start, { x: 1330, y: 610, z: 1.05 }],
  [SEAT, { x: 1180, y: 630, z: 1.15 }],
  [THANKS.start + 1, { x: 1180, y: 640, z: 1.2 }],
  [W(102, "Henry") - 0.2, { x: 1290, y: 650, z: 1.6 }],
  [COURSE.start + 0.2, { x: 1290, y: 650, z: 1.6 }],
  [COURSE.start + 0.8, { x: 1050, y: 650, z: 1.6 }],
  [TOLD.start + 0.2, { x: 1050, y: 650, z: 1.6 }],
  [TOLD.start + 1.0, { x: 1165, y: 560, z: 1.1 }],
  [WONDER.start + 0.2, { x: 1165, y: 590, z: 1.15 }],
  [WONDER.start + 1.0, { x: 1060, y: 640, z: 1.5 }],
  [BOTHER.start + 0.2, { x: 1060, y: 640, z: 1.5 }],
  [BOTHER.start + 1.0, { x: 1280, y: 650, z: 1.55 }],
  [YES.start, { x: 1280, y: 650, z: 1.55 }],
  [YES.start + 0.6, { x: 1165, y: 620, z: 1.25 }],
  [PLAN.start + 0.4, { x: 1240, y: 560, z: 1.15 }],
  [STOP.start, { x: 1240, y: 580, z: 1.15 }],
  [STOP.start + 0.9, { x: 1050, y: 650, z: 1.75 }],
  [W(110, "Don't", 1) - 0.4, { x: 1060, y: 650, z: 1.7 }],
  [W(110, "Don't", 1) + 0.3, { x: 1290, y: 650, z: 1.6 }],
  [LUCKY - 1, { x: 1290, y: 650, z: 1.6 }],
  [LUCKY - 0.3, { x: 1120, y: 560, z: 1.2 }],
  [LOSE_L.start + 0.3, { x: 1100, y: 580, z: 1.25 }],
  [LOSE_L.end, { x: 1060, y: 630, z: 1.65 }],
  [QUIET.start + 0.4, { x: 1280, y: 650, z: 1.55 }],
  [STOOD - 0.4, { x: 1280, y: 650, z: 1.55 }],
  [STOOD + 0.5, { x: 1250, y: 600, z: 1.15 }],
  [KNOW.end, { x: 1350, y: 600, z: 1.05 }],
  [HOPE.start + 0.3, { x: 1150, y: 640, z: 1.3 }],
  [HOME.start, { x: 1100, y: 650, z: 1.45 }],
];

const TreeShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CAM), t, 0.8);
  const dim = hold(t, STOP.start + 0.4, ADVICE.start + 1.5, QUIET.start + 0.5, KNOW.end);
  const sky = skyAt(t, [
    [S0, SKY.dawn],
    [FOUND.start, SKY.day],
    [STOP.start + 0.4, SKY.day],
    [ADVICE.start + 1.5, GREY],
    [QUIET.start + 0.5, GREY],
    [KNOW.end, SKY.day],
  ]);
  const j = walker(t, JX, 34);
  const seat = hold(t, SEAT + 0.4, SEAT + 0.8, STOOD - 0.1, STOOD + 0.3);
  const leaving = t > KNOW.end - 0.4;
  // the apple: pops into Henry's hand, tossed, caught, eaten a bit, left on the bench
  const appleIn = pop(t, APPLE - 0.3, 0.3);
  const tossU = ramp(t, APPLE + 0.3, APPLE + 0.85);
  const henryHolds = t > APPLE - 0.3 && tossU <= 0;
  const flying = tossU > 0 && tossU < 1;
  const jackHolds = tossU >= 1 && t < STOOD;
  const applePos = qbez([HX + 120, 800], [(HX + JS) / 2, 600], [JS - 110, 820], easeOut(tossU));

  const henryWave = t > HGM.start && t < W(101, "Have", 0);
  const henryOffer = hold(t, SEAT - 0.3, SEAT, SEAT + 0.7, SEAT + 1);
  const finger = hold(t, W(110, "make") - 0.3, W(110, "make"), W(110, "mistake") + 0.6, W(110, "mistake") + 1);
  const henrySmile = t < STOP.start + 0.3;
  const jackWave = t > GM.start && t < GM.end + 0.3;
  const oneUp = hold(t, ONE - 0.3, ONE, YES.end, YES.end + 0.3);
  const wide = hold(t, ONCE - 0.3, ONCE, PLAN.end, PLAN.end + 0.4);
  const telling = t > TOLD.start && t < SMILED;

  const cast = stage(t, [
    [
      "HENRY",
      HX,
      Y,
      {
        seat: 1,
        face: 1,
        armR: henryWave ? 150 + Math.sin(t * 10) * 16 : henryOffer > 0 ? 20 + henryOffer * 50 : henryHolds ? 60 : flying ? 75 : finger > 0 ? 30 + finger * 100 : undefined,
        elbowR: henryWave ? 10 : henryHolds ? 50 : finger > 0 ? 40 + finger * 30 : undefined,
        holdR: henryHolds ? <Apple s={1.1 * appleIn} /> : undefined,
        happy: (t > SMILED && t < WONDER.end) || (t > HGM.start && t < HGM.start + 0.8) ? true : undefined,
        expr: t > STOP.start + 0.3 ? (t > HOPE.start ? "sad" : "flat") : henrySmile ? "smile" : undefined,
        slant: t > W(109, "stopped") ? 0.55 + (t > HOPE.start ? 0.3 : 0) : undefined,
        lean: t > HOPE.start + 0.5 ? -4 * ramp(t, HOPE.start + 0.5, HOPE.start + 1.2) : undefined,
        tilt: t > YES.start && t < YES.end + 0.4 ? -10 : undefined,
        lookAt: leaving ? { at: [j.x, 560] } : t < FOUND.start ? "cam" : "JACK",
      },
    ],
    [
      "JACK",
      j.x,
      Y,
      {
        seat,
        newBoots: true,
        face: leaving && t > KNOW.end - 0.3 ? 1 : -1,
        walk: j.walk,
        phase: j.phase,
        armR: jackWave ? 150 + Math.sin(t * 10) * 16 : flying ? 70 : jackHolds ? -12 : undefined,
        elbowR: jackWave ? 10 : jackHolds ? -55 : undefined,
        holdR: jackHolds ? <Apple s={1.1} /> : undefined,
        armL: oneUp > 0 ? 20 + oneUp * 120 : wide > 0 ? 20 + wide * 130 : telling ? 40 + Math.sin(t * 5) * 20 : undefined,
        elbowL: oneUp > 0 ? 10 + oneUp * 40 : wide > 0 ? 10 : telling ? 30 : undefined,
        happy: t > HGM.start && t < THANKS.end ? true : undefined,
        wide: t > PLAN.start && t < PLAN.end ? 0.5 : undefined,
        expr: t > QUIET.start && t < STOOD ? "flat" : t > ADVICE.start && t < QUIET.start ? "flat" : undefined,
        slant: t > ADVICE.start && t < STOOD ? 0.35 : t > KNOW.start && t < KNOW.end ? -0.45 : undefined,
        lookAt: t > QUIET.start && t < STOOD ? [-0.3, 0.9] : leaving ? [1, -0.1] : t < FOUND.end - 0.3 ? [1, 0] : undefined,
      },
    ],
  ]);

  return (
    <Outdoor
      t={t}
      cam={cam}
      sky={sky}
      behind={
        <>
          <HenryCottage x={1950} />
          <AppleTree x={900} y={880} t={t} s={1.3} />
          <Bench x={1165} y={990} w={560} />
          {/* the apple, left on the bench when Jack stands */}
          {t >= STOOD && (
            <g transform="translate(1210 905)">
              <Apple s={0.9} />
            </g>
          )}
        </>
      }
      children={
        <>
          <Actors list={cast} t={t} />
          {flying && (
            <g transform={`translate(${applePos[0]} ${applePos[1]}) rotate(${tossU * 540})`}>
              <Apple s={1} />
            </g>
          )}
        </>
      }
      front={
        <g>
          <NameTag x={HX} y={480} s={hold(t, HENRY_W - 0.1, HENRY_W + 0.25, FOUND.start - 0.3, FOUND.start)} text="Henry" color="#cfe3f2" />
          <Twinkles x={HX + 60} y={600} t={t} r={90} n={3} s={hold(t, W(98, "good") - 0.2, W(98, "advice"), FOUND.start - 0.2, FOUND.start + 0.2)} />
          <Twinkles x={900} y={420} t={t} r={220} n={5} s={hold(t, W(99, "apple") - 0.3, W(99, "apple"), GM.start, GM.start + 0.4)} />
          <Burst x={JS - 110} y={820} t={t} at={APPLE + 0.85} s={0.5} />
          <Word x={HX - 60} y={540} s={pop(t, W(98, "advice"), 0.3) * (1 - ramp(t, FOUND.start - 0.3, FOUND.start))} text="wise!" size={46} color="#7fd3a8" rot={-8} />
          {/* telling about Goldie */}
          <Thought x={1165} y={330} s={hold(t, W(104, "Goldie") - 0.3, W(104, "Goldie"), WONDER.start, WONDER.start + 0.3)} w={420} h={300} tx={JS - 20} ty={620}>
            <g transform="translate(-60 110) scale(0.62)">
              <Actors list={stage(t, [["GOLDIE", 0, 0, { s: 1, face: 1, shadow: false, happy: true }]])} t={t} />
            </g>
            <g transform={`translate(110 90) scale(${pop(t, W(104, "golden"), 0.3)})`}>
              <GoldenEgg s={1.1} glow={0.5} t={t} rays={0.6} />
            </g>
          </Thought>
          <Hearts x={HX + 30} y={560} t={t} on={hold(t, W(105, "grateful") - 0.3, W(105, "grateful"), BOTHER.start, BOTHER.start + 0.3)} />
          {/* "only one golden egg each day" */}
          <Thought x={JS + 210} y={360} s={hold(t, ONE - 0.2, ONE + 0.1, YES.end, YES.end + 0.3)} w={300} h={240} tx={JS + 30} ty={600}>
            <g transform="translate(-50 60)">
              <GoldenEgg s={1.1} glow={0.4} t={t} />
            </g>
            <text x={60} y={20} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill="#8b5a2b">
              1/day
            </text>
          </Thought>
          {/* the big plan: Goldie full of eggs */}
          <Thought x={JS + 220} y={300} s={pop(t, W(108, "hundreds") - 0.3, 0.45) * (1 - ramp(t, STOP.start - 0.2, STOP.start + 0.1))} w={520} h={400} tx={JS + 30} ty={600}>
            <g transform="translate(-10 140)">
              <XrayGoldie t={t} s={1.15} jiggle={t > ONCE ? 1 : 0.3} n={ramp(t, W(108, "hundreds") - 0.1, W(108, "already"))} />
            </g>
          </Thought>
          {t > MONEY - 0.1 &&
            t < STOP.start + 0.5 &&
            new Array(8).fill(true).map((_, i) => {
              const u = clamp01((t - MONEY) * 1.3);
              const a = -Math.PI / 2 + (i - 3.5) * 0.35;
              return (
                <g key={i} transform={`translate(${JS + Math.cos(a) * 320 * u} ${640 + Math.sin(a) * 260 * u + u * u * 160})`} opacity={1 - ramp(t, STOP.start, STOP.start + 0.5)}>
                  <Coin s={1} spin={t * 7 + i} />
                </g>
              );
            })}
          <Word x={JS + 330} y={600} s={pop(t, MONEY, 0.3) * (1 - ramp(t, STOP.start, STOP.start + 0.3))} text="Never worry again!" size={50} color="#ffd23f" rot={-6} />
          {/* "how lucky you already are": the farm, Goldie and a heart */}
          <Thought x={HX - 120} y={400} s={hold(t, LUCKY - 0.3, LUCKY, LOSE_L.start - 0.2, LOSE_L.start + 0.1)} w={420} h={300} tx={HX + 10} ty={590}>
            <g transform="translate(-70 110) scale(0.6)">
              <Actors list={stage(t, [["GOLDIE", 0, 0, { s: 1, face: 1, shadow: false, happy: true }]])} t={t} />
            </g>
            <path transform={`translate(100 0) scale(${2.2 + Math.sin(t * 5) * 0.15})`} d="M0 10 C-26 -8 -18 -30 0 -18 C18 -30 26 -8 0 10Z" fill="#ff5c8a" {...ol("#ff5c8a", 1.8)} />
          </Thought>
          {/* "wanting everything at once can make you lose everything" */}
          <Thought x={HX - 120} y={400} s={hold(t, EVERY1 - 0.3, EVERY1, QUIET.start, QUIET.start + 0.3)} w={420} h={300} tx={HX + 10} ty={590}>
            <g transform={`translate(0 90) scale(${0.55 * (1 - easeOut(ramp(t, LOSE, LOSE + 0.4)))})`}>
              <GoldPile t={t} />
            </g>
            <Burst x={0} y={30} t={t} at={LOSE} s={0.8} />
            <Dust x={0} y={90} t={t} at={LOSE} s={1} />
            <text x={0} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={58} fill="#9aa6b8" opacity={pop(t, LOSE + 0.3, 0.3)}>
              poof!
            </text>
          </Thought>
          <Word x={j.x + 60} y={400} s={pop(t, KNOW.start, 0.3) * (1 - ramp(t, KNOW.end, KNOW.end + 0.3))} text="I know!" size={50} color="#ffb347" rot={6} />
        </g>
      }
      overlay={
        <g>
          <DimClouds t={t} on={dim} />
          <rect x={0} y={0} width={1920} height={1080} fill="#3a4a6a" opacity={dim * 0.14} style={{ mixBlendMode: "multiply" }} />
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- the walk home, Henry's words following him
const HomeShot: React.FC<SceneProps> = ({ t }) => {
  const j = walker(t, [
    [WALK_HOME, 3200],
    [HOME.end + 1, 4300],
  ]);
  const cam = drift({ x: j.x + 80, y: 640, z: 1.2 }, t, 0.6);
  const words = window4(t, W(115, "words") - 0.6, W(115, "words") - 0.2, HOME.end + 0.2, HOME.end + 0.7);
  const cast = stage(t, [
    [
      "JACK",
      j.x,
      990,
      {
        newBoots: true,
        face: 1,
        walk: j.walk,
        phase: j.phase,
        lookAt: t > W(115, "words") ? [-0.6, -0.6] : [1, 0],
        slant: t > W(115, "words") ? 0.3 : undefined,
        expr: t > W(115, "words") ? "flat" : undefined,
      },
    ],
  ]);
  return (
    <Outdoor
      t={t}
      cam={cam}
      sky={SKY.day}
      behind={
        <>
          <AppleTree x={2700} y={860} t={t} s={0.9} />
          <AppleTree x={3900} y={850} t={t} s={0.8} />
        </>
      }
      children={<Actors list={cast} t={t} />}
      front={
        <g>
          <Balloon
            x={j.x - 120 + Math.sin(t * 1.6) * 10}
            y={500 + Math.sin(t * 2.2) * 8}
            s={0.75 + words * 0.2}
            o={words * (0.55 + 0.45 * (1 - ramp(t, W(115, "mind"), HOME.end + 0.4)))}
            lines={["Sometimes, wanting everything", "at once can make you", "lose everything."]}
          />
          {[0, 1].map((i) => (
            <Balloon
              key={i}
              x={j.x - 300 - i * 200}
              y={480 - i * 30}
              s={0.55 - i * 0.1}
              o={words * (0.3 - i * 0.12) * (0.6 + 0.4 * Math.sin(t * 3 + i))}
              lines={i ? ["…lose everything."] : ["…wanting everything…"]}
            />
          ))}
        </g>
      }
    />
  );
};

export const S9AppleTree: React.FC<SceneProps> = ({ t }) => (t < WALK_HOME ? <TreeShot t={t} /> : <HomeShot t={t} />);

export const S9_CUES: Cue[] = [
  c(VISIT.start, v("rooster", 2), 2, 0.45),
  c(VISIT.start + 0.2, "footsteps", 2.8, 0.5),
  c(HENRY_W - 0.5, "whoosh-soft", 0.9, 0.5),
  c(HENRY_W + 0.1, "pop"),
  c(W(98, "advice"), "ding", 1.2, 0.5),
  c(FOUND.start + 0.2, "whoosh-soft", 0.8, 0.4),
  c(FOUND.start + 0.6, "footsteps", 2.4, 0.5),
  c(W(99, "apple"), "heavenly-shimmer", 2.2, 0.45),
  c(GM.start + 0.1, "pop-small"),
  c(HGM.start + 0.1, "pop-small"),
  c(SEAT - 0.2, "footsteps", 1, 0.4),
  c(SEAT + 0.6, "creak", 1, 0.6),
  c(APPLE - 0.3, "pop"),
  c(APPLE + 0.3, "whoosh-soft", 0.6, 0.6),
  c(APPLE + 0.85, "pop"),
  c(W(102, "advice"), "pop-small", 0.5, 0.5),
  c(COURSE.start + 0.6, "whoosh-soft", 0.6, 0.35),
  c(W(104, "Goldie") - 0.2, "pop"),
  c(W(104, "golden"), "heavenly-shimmer1", 2.2, 0.6),
  c(SMILED, "ding", 1.2, 0.4),
  c(W(105, "wonderful"), "pop-small"),
  c(W(105, "grateful"), "heavenly-shimmer2", 2, 0.45),
  c(W(106, "bothering"), "pop-small", 0.5, 0.5),
  c(ONE - 0.1, "pop"),
  c(YES.start, "whoosh-soft", 0.6, 0.3),
  c(W(108, "hundreds") - 0.3, "pop"),
  c(W(108, "hundreds"), "tension-riser", 2.8, 0.4),
  c(ONCE, "boing", 0.7, 0.5),
  c(MONEY, "coins", 1.6, 0.7),
  c(MONEY + 0.1, "jackpot", 1.5, 0.35),
  c(W(109, "stopped"), "record-scratch", 1, 0.45),
  c(ADVICE.start, "whoosh-soft", 2, 0.35),
  c(W(110, "mistake"), "heartbeat", 1.6, 0.35),
  c(W(110, "Don't", 1) + 0.2, "whoosh-soft", 0.6, 0.35),
  c(LUCKY - 0.2, "pop"),
  c(LUCKY, "heavenly-shimmer", 2, 0.45),
  c(EVERY1 - 0.2, "pop"),
  c(EVERY1, "coins", 1.2, 0.5),
  c(LOSE, "whoosh", 0.8, 0.5),
  c(LOSE + 0.1, "pop"),
  c(QUIET.start + 0.4, "crickets", 1.8, 0.4),
  c(STOOD, "creak", 0.9, 0.6),
  c(KNOW.start + 0.2, "pop-small"),
  c(KNOW.end - 0.3, "footsteps", 3, 0.5),
  c(W(114, "really"), "sad-trombone", 1.6, 0.18),
  c(HOME.start, "footsteps", 4.2, 0.5),
  c(W(115, "words") - 0.5, "whoosh-soft", 1.2, 0.5),
  c(W(115, "mind"), "heartbeat", 1.6, 0.35),
];
