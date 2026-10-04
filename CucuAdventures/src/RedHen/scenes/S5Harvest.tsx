import React from "react";
import { Sparkle } from "../../GaneshRace/shapes";
import { Blanket, Bubble, Bucket, Dust, Grasshopper, Pillow, Question, Sheaf, Sickle, Sweat } from "../props";
import { Actors, Cam, camAt, drift, stage, walker } from "../stage";
import { FONT, OUT, bump, clamp01, easeOut, hold, mix, pop, ramp, window4 } from "../theme";
import { L, W } from "../timing";
import { FIELD, SKY, Sky, skyMix } from "../world";
import { Farm, GOLD_FIELD, SceneProps } from "./sets";

// 5. Harvest Day — the asking gag again, Ruby works alone in the hot sun, the chicks cheer, sunset
const START = L(46, "RUBY").start;
const ASK_B = W(46, "Benny");
const LOOKS = [W(47, "field", 0), W(47, "blanket"), W(47, "field", 1)];
const B_NOT = L(48, "BENNY");
const ASK_D = L(49, "RUBY").start;
const D_NOT = L(50, "DAISY");
const ASK_M = L(51, "RUBY").start;
const M_NOT = L(52, "MILO");
const WORKING = L(53, "RUBY");
const HUP = W(54, "Hup");
const KIDS = L(55, "NARRATOR");
const RIGHT = W(55, "That's");
const MYSELF = L(56, "RUBY");
const WORK = L(57, "NARRATOR");
const ACTS = [W(57, "Snip"), W(57, "Pull"), W(57, "Gather"), W(57, "Tie")];
const ACHED = W(57, "ached");
const SORE = W(57, "sore");
const GIVEUP = W(57, "give");
const CHEER = L(58, "POPPY");
const WATER = L(59, "PIP");
const SUNSET = W(60, "sun");
const LAST = W(60, "last");

const P = { ruby: 1290, benny: 1560, daisy: 1760, milo: 1960, y: 1040 };
const M0 = WORK.start + 1.4;
const M1 = LAST - 0.2;

const CAM: [number, Cam][] = [
  [START - 1, { x: 1100, y: 700, z: 1.0 }],
  [ASK_B - 0.2, { x: 1100, y: 700, z: 1.0 }],
  [ASK_B + 0.4, { x: 1420, y: 820, z: 1.45 }],
  [L(47).start + 0.3, { x: 1540, y: 830, z: 1.8 }],
  [B_NOT.end + 0.2, { x: 1540, y: 830, z: 1.8 }],
  [ASK_D, { x: 1520, y: 800, z: 1.35 }],
  [D_NOT.start + 0.3, { x: 1740, y: 820, z: 1.75 }],
  [ASK_M, { x: 1700, y: 800, z: 1.35 }],
  [M_NOT.start + 0.3, { x: 1930, y: 820, z: 1.7 }],
  [WORKING.start, { x: 1700, y: 800, z: 1.25 }],
  [L(54).start + 0.3, { x: 1960, y: 810, z: 1.6 }],
  [KIDS.start, { x: 1960, y: 800, z: 1.55 }],
  [KIDS.start + 0.5, { x: 1290, y: 820, z: 2.0 }],
  [MYSELF.end + 0.3, { x: 1290, y: 800, z: 2.1 }],
  [WORK.start + 0.6, { x: 900, y: 640, z: 1.05 }],
  [M0, { x: 640, y: 820, z: 1.55 }],
  [ACHED - 0.6, { x: 1000, y: 840, z: 1.6 }],
  [GIVEUP + 0.5, { x: 1080, y: 840, z: 1.7 }],
  [CHEER.start + 0.4, { x: 1100, y: 830, z: 1.45 }],
  [L(60).start + 0.5, { x: 1080, y: 760, z: 1.2 }],
  [LAST + 1, { x: 1060, y: 700, z: 1.05 }],
];

const skyAt = (t: number): Sky => {
  const hot = hold(t, WORK.start, WORK.start + 1.5, CHEER.start, L(60).start);
  let s = skyMix(SKY.day, SKY.noon, hot);
  s = skyMix(s, SKY.sunset, easeOut(ramp(t, SUNSET - 0.5, LAST + 0.5)));
  return s;
};

const SHEAVES = [560, 700, 840, 980, 1120, 1260];

export const S5Harvest: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CAM), t);
  const sky = skyAt(t);
  const hot = hold(t, WORK.start, WORK.start + 1.5, CHEER.start, L(60).start);

  // Ruby's work across the field: stop-start steps
  const rw = walker(t, [
    [WORK.start - 0.4, P.ruby],
    [M0, 520],
    [ACTS[0] + 0.5, 600],
    [ACTS[1] + 0.5, 700],
    [ACTS[2] + 0.5, 800],
    [ACTS[3] + 0.5, 900],
    [ACHED + 0.6, 980],
    [SORE + 0.8, 1060],
    [CHEER.start, 1120],
    [M1, 1260],
  ]);
  const working = t > M0 - 0.3 && t < M1 + 0.4;
  const cut = working || t > M1 ? clamp01((rw.x - FIELD.x0 + 20) / (FIELD.x1 - FIELD.x0)) : 0;
  const swing = ACTS.reduce((a, at) => a + bump(t, at - 0.05, at + 0.35), 0);
  const tired = t > ACHED - 0.2 && t < CHEER.start;

  const bennyLook = t < LOOKS[0] - 0.2 ? undefined : t < LOOKS[1] - 0.1 ? ([-1, 0.2] as [number, number]) : t < LOOKS[2] - 0.1 ? ([0.5, 1] as [number, number]) : t < B_NOT.start ? ([-1, 0.2] as [number, number]) : undefined;
  const bennyLie = ramp(t, W(48, "not") - 0.2, W(48, "not") + 0.4);
  const grassX = 2060 + (t > HUP ? easeOut(ramp(t, HUP, HUP + 0.6)) * 260 : Math.floor(t * 0.7) % 2 ? 20 : 0);
  const grassY = P.y - (t > HUP ? bump(t, HUP, HUP + 0.6) * 160 : Math.abs(Math.sin(t * 1.4)) * 40);
  const pounce = bump(t, HUP - 0.1, HUP + 0.6);

  const cast = stage(t, [
    [
      "RUBY",
      working || t > M1 ? rw.x : P.ruby,
      P.y,
      {
        face: working ? 1 : t > KIDS.start ? -1 : 1,
        walk: rw.walk,
        phase: t * 11,
        holdR: <Sickle />,
        armR: working ? 40 + swing * 110 + (tired ? -10 : 0) : t > START && t < START + 1 ? 140 : t > MYSELF.start && t < MYSELF.end + 0.5 ? 150 : undefined,
        armL: tired && t < SORE ? 100 + Math.sin(t * 4) * 6 : t > W(56, "myself") && t < MYSELF.end + 0.5 ? 120 : undefined,
        lookAt: t > KIDS.start && t < MYSELF.start ? "cam" : working ? [0.6, 0.4] : undefined,
        slant: t > W(56, "Then") ? (tired ? 0.6 : -0.6) : 0,
        open: tired ? 0.65 : undefined,
        lean: working ? 10 + swing * 10 : 0,
        hop: bump(t, START, START + 0.4) * 34 + bump(t, GIVEUP, GIVEUP + 0.4) * 20,
        tilt: t > WORKING.start && t < WORKING.end + 0.4 ? 14 : undefined,
        happy: t > L(60).start + 1.5,
      },
    ],
    [
      "BENNY",
      P.benny,
      P.y + 6,
      { face: -1, lookAt: bennyLook, lie: bennyLie, open: bennyLie > 0.5 ? 0 : undefined, shadow: bennyLie < 0.5 },
    ],
    [
      "DAISY",
      P.daisy,
      P.y,
      { face: -1, armR: t > D_NOT.start && t < D_NOT.end + 0.3 ? 140 : undefined, tilt: t > D_NOT.start && t < D_NOT.end ? -14 : undefined, lookAt: t > D_NOT.start && t < D_NOT.end ? [-0.2, -0.8] : undefined },
    ],
    [
      "MILO",
      P.milo + pounce * 140,
      P.y,
      {
        face: t > M_NOT.start ? 1 : -1,
        hop: pounce * 170,
        armL: pounce > 0.1 ? -150 : undefined,
        armR: pounce > 0.1 ? 160 : undefined,
        lookAt: t > L(54).start ? { at: [grassX, grassY] } : undefined,
      },
    ],
    ...(t > CHEER.start - 0.6
      ? ([
          ["POPPY", mix(760, rw.x - 170, easeOut(ramp(t, CHEER.start - 0.6, CHEER.start + 0.4))), P.y + 18, { face: 1, armR: 150 + Math.sin(t * 12) * 20, armL: 150, hop: Math.abs(Math.sin(t * 7)) * 26 }],
          [
            "PIP",
            mix(640, rw.x - 280, easeOut(ramp(t, CHEER.start - 0.4, CHEER.start + 0.6))),
            P.y + 14,
            { face: 1, holdR: <Bucket />, armR: t > WATER.start ? 80 : 40 },
          ],
        ] satisfies Parameters<typeof stage>[1])
      : []),
  ]);

  const ruby = cast[0];
  return (
    <Farm t={t} cam={cam} sky={sky} field={{ ...GOLD_FIELD, cut, wind: 0.1 }} hot={hot} sunX={1500}>
      <g transform={`translate(${P.benny + 40} ${P.y + 20})`}>
        <Blanket w={300} />
      </g>
      {bennyLie > 0.1 && (
        <g transform={`translate(${P.benny - 70} ${P.y - 30})`} opacity={bennyLie}>
          <Pillow />
        </g>
      )}
      {/* finished sheaves */}
      {SHEAVES.map((x, i) => {
        const s = pop(t, i === SHEAVES.length - 1 ? LAST : M0 + 0.5 + ((x - 560) / 700) * (M1 - M0 - 0.5), 0.4);
        return s > 0.01 ? (
          <g key={x} transform={`translate(${x - 60} ${FIELD.yBot - 20}) scale(${s * 0.9})`}>
            <Sheaf />
          </g>
        ) : null;
      })}
      {ACTS.map((at, i) => (
        <Dust key={i} x={rw.x + 60} y={P.y - 20} t={t} at={at} s={0.7} color="#f5d67a" />
      ))}
      <g transform={`translate(${grassX} ${grassY})`}>
        <Grasshopper t={t} />
      </g>
      <Actors list={cast} t={t} />
      <Sweat x={ruby.x + 30} y={ruby.y - 270} t={t} on={tired ? 1 : 0} />
      <Sweat x={ruby.x - 20} y={ruby.y - 250} t={t + 0.5} on={hot > 0.5 && working ? 1 : 0} />
      {/* Not me! ×3, Working?, the kids' question */}
      <Bubble x={P.benny + 40} y={P.y - 360} s={hold(t, W(48, "not"), W(48, "not") + 0.25, ASK_D, ASK_D + 0.25)} text="NOT ME!" size={60} />
      <Bubble x={P.daisy + 40} y={P.y - 360} s={hold(t, D_NOT.start, D_NOT.start + 0.25, ASK_M, ASK_M + 0.25)} text="NOT ME!" size={60} />
      <Bubble x={P.milo + 30} y={P.y - 360} s={hold(t, M_NOT.start, M_NOT.start + 0.25, WORKING.start, WORKING.start + 0.2)} text="NOT ME!" size={60} />
      <Bubble x={P.milo + 160} y={P.y - 400} s={hold(t, HUP, HUP + 0.2, HUP + 0.9, HUP + 1.1)} text="HUP!" size={64} ink="#ff9f1a" />
      <Question x={P.ruby + 120} y={P.y - 320} s={hold(t, WORKING.start, WORKING.start + 0.2, WORKING.end + 0.4, WORKING.end + 0.7)} t={t} />
      <Question x={P.ruby - 170} y={P.y - 320} s={hold(t, W(55, "What"), W(55, "What") + 0.3, RIGHT, RIGHT + 0.3) * 0.8} t={t} />
      <Question x={P.ruby + 170} y={P.y - 380} s={hold(t, W(55, "think"), W(55, "think") + 0.3, RIGHT, RIGHT + 0.3) * 0.6} t={t + 1} />
      {/* SNIP! PULL! GATHER! TIE! */}
      {["SNIP!", "PULL!", "GATHER!", "TIE!"].map((w, i) => {
        const s = window4(t, ACTS[i] - 0.05, ACTS[i] + 0.15, ACTS[i] + 0.9, ACTS[i] + 1.2);
        if (s < 0.01) return null;
        return (
          <text
            key={w}
            x={rw.x + 120}
            y={P.y - 330 - (i % 2) * 30}
            transform={`rotate(${i % 2 ? 6 : -6} ${rw.x + 120} ${P.y - 330})`}
            textAnchor="middle"
            fontFamily={FONT}
            fontWeight={800}
            fontSize={84 * (0.6 + pop(t, ACTS[i], 0.3) * 0.4)}
            fill={["#ff6f91", "#4fc3f7", "#7ed957", "#ffb02e"][i]}
            stroke={OUT}
            strokeWidth={9}
            paintOrder="stroke"
            opacity={s}
          >
            {w}
          </text>
        );
      })}
      {/* she didn't give up */}
      {[0, 1, 2].map((i) => (
        <Sparkle key={i} x={ruby.x - 60 + i * 60} y={ruby.y - 310 - (i % 2) * 30} s={window4(t, GIVEUP, GIVEUP + 0.3, GIVEUP + 1.2, GIVEUP + 1.6) * 0.6} rot={t * 120} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <Sparkle key={`l${i}`} x={1200 + i * 40} y={FIELD.yBot - 140 - (i % 2) * 30} s={window4(t, LAST, LAST + 0.3, LAST + 1.5, LAST + 2) * 0.7} rot={t * 100} />
      ))}
    </Farm>
  );
};
