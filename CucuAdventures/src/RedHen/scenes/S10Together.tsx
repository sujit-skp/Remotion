import React from "react";
import { Sparkle } from "../../GaneshRace/shapes";
import { Bubble, Bucket, Confetti, Dust, GoldSeed, Sheaf, Sickle, Shovel, Weed, Zzz } from "../props";
import { Actors, Cam, camAt, drift, stage, walker } from "../stage";
import { FONT, OUT, bump, easeOut, hold, mix, pop, ramp, window4 } from "../theme";
import { L, W } from "../timing";
import { FIELD, FIRST, OWL_PERCH, PLANTS, SKY, SPOT, Sky, skyMix } from "../world";
import { Farm, SceneProps } from "./sets";

// 10. A New Morning — everyone already working at dawn; Ruby can't believe it; golden again; "Let's do it together!"
export const S10_START = L(121, "NARRATOR").start - 0.5;
L(121, "NARRATOR");
const ASLEEP = W(121, "before");
const DIG = W(121, "digging");
const WATER = W(121, "carrying");
const WEEDS = W(121, "pulling");
const PLANT = W(121, "planting");
const STEP = L(122, "NARRATOR");
const EYES = W(122, "believe");
const OWL = L(123, "OWL");
const GOLDEN = W(124, "golden");
const NOT = W(124, "not");
const INSTEAD = W(124, "Instead");
const TOGETHER = L(125, "ALL");

const Y = 1050;
const SPOTS = { benny: 600, daisy: 820, milo: 1040, pip: 1230, poppy: 1310 };
const HOLES = FIRST.map((i) => PLANTS[i].x);

const CAM: [number, Cam][] = [
  [S10_START, { x: 1900, y: 520, z: 1.25 }],
  [ASLEEP + 1.2, { x: 1900, y: 500, z: 1.3 }],
  [DIG - 0.4, { x: 640, y: 820, z: 1.6 }],
  [WATER - 0.2, { x: 840, y: 820, z: 1.6 }],
  [WEEDS - 0.2, { x: 1040, y: 820, z: 1.6 }],
  [PLANT - 0.2, { x: 1260, y: 830, z: 1.7 }],
  [STEP.start, { x: 1800, y: 760, z: 1.3 }],
  [EYES, { x: 1780, y: 780, z: 1.55 }],
  [EYES + 0.9, { x: 1300, y: 700, z: 0.9 }],
  [OWL.start, { x: 330, y: 560, z: 1.5 }],
  [OWL.end + 0.1, { x: 330, y: 560, z: 1.55 }],
  [OWL.end + 0.6, { x: 1000, y: 680, z: 1.0 }],
  [INSTEAD, { x: 980, y: 700, z: 1.05 }],
  [TOGETHER.start, { x: 960, y: 640, z: 0.92 }],
  [TOGETHER.end + 2, { x: 960, y: 640, z: 0.9 }],
];

const skyAt = (t: number): Sky => {
  let s = skyMix(SKY.dawn, SKY.day, ramp(t, ASLEEP, STEP.start));
  if (t > GOLDEN - 0.6 && t < NOT) s = skyMix(s, SKY.night, (1 - Math.cos(ramp(t, GOLDEN - 0.6, NOT - 0.2) * Math.PI * 4)) / 2);
  return s;
};

export const S10Together: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CAM), t);
  const sky = skyAt(t);
  const golden = t > GOLDEN - 0.6;
  const grow = golden ? easeOut(ramp(t, GOLDEN - 0.6, NOT - 0.2)) : 0;
  const harvest = t > INSTEAD - 0.4;
  const rubyW = walker(t, [
    [STEP.start, 1900],
    [STEP.start + 1.4, 1760],
    [OWL.end + 0.6, 1760],
    [INSTEAD - 0.4, 1350],
  ]);
  const cheer = t > TOGETHER.start - 0.1;
  const job = (at: number) => t > at - 0.6;
  const work = (at: number, ph: number) => (job(at) && !golden ? 60 + Math.abs(Math.sin(t * 6 + ph)) * 60 : undefined);

  const cast = stage(t, [
    [
      "RUBY",
      t > STEP.start ? rubyW.x : 1900,
      mix(880, Y - 70, easeOut(ramp(t, STEP.start, STEP.start + 1.4))),
      {
        face: t > STEP.start + 1.4 ? -1 : 1,
        walk: rubyW.walk,
        phase: t * 12,
        armL: t > STEP.start && t < STEP.start + 1.4 ? 160 : cheer ? 160 : undefined,
        armR: t > STEP.start && t < STEP.start + 1.4 ? 160 : cheer ? 160 : harvest ? 50 + Math.abs(Math.sin(t * 6)) * 80 : undefined,
        wide: t > EYES - 0.2 && t < EYES + 1.6 ? 1 : 0,
        expr: t > EYES - 0.2 && t < EYES + 1.6 ? "o" : undefined,
        open: t > STEP.start && t < STEP.start + 0.8 ? 0.3 : undefined,
        lookAt: t > EYES - 0.2 && t < EYES + 1.6 ? [-1, 0.2] : undefined,
        holdR: harvest && !cheer ? <Sickle /> : undefined,
        happy: t > EYES + 1.6,
        hop: cheer ? Math.abs(Math.sin((t - TOGETHER.start) * 6)) * 50 : 0,
      },
    ],
    [
      "BENNY",
      SPOTS.benny,
      Y,
      { face: 1, holdR: !golden ? <Shovel /> : harvest && !cheer ? <Sickle /> : undefined, armR: work(DIG, 0) ?? (harvest && !cheer ? 60 + Math.abs(Math.sin(t * 6 + 1)) * 70 : cheer ? 160 : undefined), armL: cheer ? -160 : undefined, lean: job(DIG) && !golden ? 12 : 0, happy: true, hop: cheer ? Math.abs(Math.sin((t - TOGETHER.start) * 6 + 1)) * 40 : 0 },
    ],
    [
      "DAISY",
      SPOTS.daisy,
      Y + 4,
      { face: 1, holdR: !golden ? <Bucket /> : harvest && !cheer ? <g transform="translate(-20 60)"><Sheaf s={0.7} /></g> : undefined, armR: job(WATER) && !golden ? 50 : cheer ? 160 : undefined, armL: cheer ? 160 : undefined, happy: true, hop: cheer ? Math.abs(Math.sin((t - TOGETHER.start) * 6 + 2)) * 40 : 0 },
    ],
    [
      "MILO",
      SPOTS.milo,
      Y + 8,
      { face: 1, armR: work(WEEDS, 2) ?? (cheer ? 160 : undefined), armL: cheer ? -160 : undefined, lean: job(WEEDS) && !golden ? 14 : 0, happy: true, hop: cheer ? Math.abs(Math.sin((t - TOGETHER.start) * 6 + 3)) * 40 : 0 },
    ],
    ["PIP", SPOTS.pip, Y + 14, { face: 1, armR: work(PLANT, 3) ?? (cheer ? 160 : undefined), lean: job(PLANT) && !golden ? 16 : 0, happy: true, hop: cheer ? Math.abs(Math.sin((t - TOGETHER.start) * 6 + 4)) * 30 : 0 }],
    ["POPPY", SPOTS.poppy, Y + 18, { face: -1, armR: work(PLANT, 4) ?? (cheer ? 160 : undefined), lean: job(PLANT) && !golden ? 16 : 0, happy: true, hop: cheer ? Math.abs(Math.sin((t - TOGETHER.start) * 6 + 5)) * 30 : 0 }],
    ["OWL", OWL_PERCH.x, OWL_PERCH.y, { s: 1, shadow: false, happy: t > OWL.start && t < OWL.end + 1, lookAt: { at: [900, 950] } }],
  ]);
  const ruby = cast[0];
  const shown = cast.filter((a) => a.name !== "RUBY" || t > STEP.start - 0.2);

  return (
    <Farm
      t={t}
      cam={cam}
      sky={sky}
      field={{ holes: 5, seeds: 5, grow: grow, gold: golden ? ramp(t, GOLDEN, NOT) : 0, spread: golden ? 1 : 0, cut: harvest ? easeOut(ramp(t, INSTEAD, TOGETHER.end + 2)) * 0.6 : 0, wind: 0.1 }}
      door={hold(t, STEP.start - 0.5, STEP.start, STEP.start + 2, STEP.start + 2.6)}
    >
      {/* Ruby is still asleep in the barn */}
      <Zzz x={SPOT.barn + 40} y={400} t={t} on={1 - ramp(t, STEP.start - 0.8, STEP.start - 0.3)} />
      {/* the morning jobs */}
      <Dust x={SPOTS.benny + 70} y={Y - 10} t={t} at={DIG + 0.2} s={0.6} color="#c49a6c" />
      <Dust x={SPOTS.benny + 70} y={Y - 10} t={t} at={DIG + 1} s={0.6} color="#c49a6c" />
      {t > WEEDS - 0.2 && t < WEEDS + 1.4 && (
        <g transform={`translate(${mix(SPOTS.milo + 60, SPOTS.milo + 300, easeOut(ramp(t, WEEDS, WEEDS + 1.2)))} ${Y - 80 - bump(t, WEEDS, WEEDS + 1.3) * 220}) rotate(${ramp(t, WEEDS, WEEDS + 1.2) * 300})`}>
          <Weed s={1.4} />
        </g>
      )}
      {[0, 1, 2].map((k) => {
        const u = ramp(t, PLANT + k * 0.25, PLANT + k * 0.25 + 0.3);
        return u > 0 && u < 1 ? (
          <g key={k} transform={`translate(${HOLES[2 + k]} ${FIELD.yBot - 30 + u * 20})`}>
            <GoldSeed s={0.9} />
          </g>
        ) : null;
      })}
      <Actors list={shown} t={t} />
      {[0, 1, 2].map((i) => (
        <Sparkle key={i} x={ruby.x - 60 + i * 60} y={ruby.y - 320} s={window4(t, EYES + 1.6, EYES + 1.9, OWL.start, OWL.start + 0.3) * 0.6} rot={t * 120} />
      ))}
      {/* "Not me!"… popped */}
      {(() => {
        const s = hold(t, NOT - 0.1, NOT + 0.15, NOT + 0.7, NOT + 0.75);
        const popped = ramp(t, NOT + 0.7, NOT + 1.1);
        return (
          <>
            <Bubble x={cam.x} y={cam.y - 200} s={s} text="NOT ME!" size={80} />
            {popped > 0 && popped < 1 && (
              <g transform={`translate(${cam.x} ${cam.y - 200})`} opacity={1 - popped}>
                {new Array(10).fill(true).map((_, i) => {
                  const a = (i / 10) * Math.PI * 2;
                  return <circle key={i} cx={Math.cos(a) * (60 + popped * 200)} cy={Math.sin(a) * (40 + popped * 140)} r={14} fill="#ffffff" stroke={OUT} strokeWidth={4} />;
                })}
              </g>
            )}
          </>
        );
      })()}
      {/* LET'S DO IT TOGETHER! */}
      {hold(t, TOGETHER.start - 0.05, TOGETHER.start + 0.2, 9999, 10000) > 0.01 && (
        <text
          x={cam.x}
          y={cam.y - 300}
          textAnchor="middle"
          fontFamily={FONT}
          fontWeight={800}
          fontSize={130}
          fill="#ffd23f"
          stroke={OUT}
          strokeWidth={14}
          paintOrder="stroke"
          transform={`translate(${cam.x} ${cam.y - 300}) scale(${pop(t, TOGETHER.start, 0.5)}) rotate(${Math.sin(t * 3) * 3}) translate(${-cam.x} ${-(cam.y - 300)})`}
        >
          Let&apos;s do it together!
        </text>
      )}
      <g transform={`translate(${cam.x - 960 / cam.z} ${cam.y - 540 / cam.z}) scale(${1 / cam.z})`}>
        <Confetti t={t} at={TOGETHER.start} />
      </g>
    </Farm>
  );
};
