import React from "react";
import { Sparkle } from "../../GaneshRace/shapes";
import { ol } from "../cast";
import { Cue, c, each } from "../cues";
import { Hearts, Twinkles, Word, Zzz } from "../props";
import { Actors, camAt, drift, stage, walker } from "../stage";
import { bump, hold, pop, ramp, window4 } from "../theme";
import { L, S, W } from "../timing";
import { FARM_S, Farm, SKY, SPOT, skyAt } from "../world";
import { SceneProps } from "./S1Hook";

// 5. Thank You, Goldie — evening on the cottage step: Jack (new boots) looks at the stars, thanks Goldie,
// a happy honk from the barn, "Good night, Goldie. Sweet dreams."
const START = S(5).start;
const EVENING = L(49, "NARRATOR");
const SAT = W(49, "sat");
const LOOKED = W(49, "looked");
const STARS = W(49, "stars");
const SMILED = W(49, "smiled");
const THANK = L(50, "JACK");
const LIFE = W(50, "life");
const SOUND = L(51, "NARRATOR");
const HONK = L(52, "GOLDIE");
const NIGHT = L(53, "JACK");
const DREAMS = W(53, "dreams");
const END = S(5).end;

const BENCH_X = 920;
const Y = 935;

// A little wooden step-bench by the cottage door (seat top ~30 above the ground at farm scale)
const StepBench: React.FC = () => (
  <g transform={`translate(${BENCH_X} ${Y})`}>
    <path d="M-62 0 L-54 -26 M62 0 L54 -26" stroke="#7a5236" strokeWidth={9} strokeLinecap="round" />
    <rect x={-80} y={-36} width={160} height={14} rx={6} fill="#a8764a" {...ol("#a8764a", 2)} />
  </g>
);

export const S5ThankYou: React.FC<SceneProps> = ({ t }) => {
  const j = walker(t, [
    [START + 0.2, SPOT.door + 20],
    [SAT - 0.1, BENCH_X],
  ]);
  const seated = t > SAT + 0.1;
  const cam = drift(
    camAt(t, [
      [START, { x: 960, y: 640, z: 1.15 }],
      [SAT, { x: 940, y: 680, z: 1.4 }],
      [LOOKED, { x: 1000, y: 560, z: 1.0 }],
      [STARS + 0.6, { x: 1100, y: 420, z: 0.9 }],
      [SMILED - 0.4, { x: 1080, y: 470, z: 0.95 }],
      [SMILED + 0.3, { x: BENCH_X + 30, y: 800, z: 2.4 }],
      [THANK.start + 0.6, { x: BENCH_X + 40, y: 790, z: 2.3 }],
      [W(50, "Goldie") + 0.2, { x: 1450, y: 700, z: 1.05 }],
      [SOUND.start + 0.2, { x: 1500, y: 690, z: 1.05 }],
      [W(51, "barn") + 0.2, { x: SPOT.barn, y: 640, z: 1.75 }],
      [HONK.end + 0.4, { x: SPOT.barn - 20, y: 640, z: 1.8 }],
      [NIGHT.start + 0.6, { x: 1420, y: 660, z: 1.05 }],
      [DREAMS, { x: 1400, y: 600, z: 1.0 }],
      [END, { x: 1380, y: 540, z: 0.95 }],
    ]),
    t,
    0.7,
  );
  const sky = skyAt(t, [
    [START, SKY.sunset],
    [LOOKED, SKY.night],
  ]);
  const waving = t > W(53, "night") - 0.1 && t < W(53, "Goldie") + 0.9;
  const yawn = hold(t, DREAMS - 0.1, DREAMS + 0.3, END - 0.3, END);
  const toBarn = t > W(50, "Goldie") - 0.4 && t < SOUND.start + 0.5;
  const glow = 0.25 + 0.15 * Math.sin(t * 3) + hold(t, HONK.start - 0.2, HONK.start, HONK.end + 0.3, HONK.end + 0.9) * 0.5 - ramp(t, DREAMS, END) * 0.2;
  const cast = stage(t, [
    [
      "JACK",
      seated ? BENCH_X : j.x,
      Y,
      {
        s: FARM_S.JACK,
        face: 1,
        walk: seated ? 0 : j.walk,
        phase: j.phase,
        seat: seated ? 1 : 0,
        newBoots: true,
        armL: seated ? (yawn > 0.05 ? -20 + yawn * 175 : -20) : undefined,
        elbowL: seated ? (yawn > 0.05 ? -40 + yawn * 50 : -40) : undefined,
        armR: seated ? (waving ? 150 + Math.sin(t * 9) * 20 : yawn > 0.05 ? -20 + yawn * 175 : t > THANK.start && t < THANK.end ? undefined : -20) : undefined,
        elbowR: seated ? (waving ? 10 : yawn > 0.05 ? -40 + yawn * 50 : t > THANK.start && t < THANK.end ? undefined : -40) : undefined,
        lookAt: t > LOOKED - 0.1 && t < SMILED + 0.3 ? [0.4, -1] : toBarn || t > NIGHT.start ? { at: [SPOT.barn, 640] } : undefined,
        happy: (t > SMILED && t < THANK.start + 0.3) || (t > HONK.start && t < NIGHT.start) || (yawn > 0.5) ? true : undefined,
        expr: t > SMILED ? "grin" : undefined,
        open: yawn > 0.5 ? 0.1 : undefined,
      },
    ],
  ]);

  return (
    <Farm
      t={t}
      cam={cam}
      sky={sky}
      fixed={1}
      lit={ramp(t, START + 0.5, SAT)}
      houseDoor={hold(t, START, START + 0.3, SAT, SAT + 0.4)}
      barnDoor={0.18}
      glow={glow}
      children={
        <>
          <StepBench />
          <Actors list={cast} t={t} />
          <Hearts x={BENCH_X + 20} y={740} t={t} on={window4(t, W(50, "changed") - 0.2, W(50, "changed"), NIGHT.start - 0.2, NIGHT.start + 0.2)} />
          <Twinkles x={SPOT.barn} y={680} t={t} r={160} n={5} s={hold(t, HONK.start - 0.3, HONK.start, NIGHT.start + 0.5, NIGHT.start + 1)} />
          <Zzz x={SPOT.barn + 40} y={560} t={t} on={ramp(t, DREAMS - 0.2, DREAMS + 0.4)} />
        </>
      }
      front={
        <g>
          <Word x={SPOT.barn + 20} y={520} s={pop(t, HONK.start, 0.3) * (1 - ramp(t, NIGHT.start + 0.6, NIGHT.start + 0.9))} text="Honk!" size={70} color="#fff6c0" rot={-8} />
          <Word x={BENCH_X + 10} y={640} s={pop(t, W(50, "Thank"), 0.3) * (1 - ramp(t, W(50, "Goldie") + 0.3, W(50, "Goldie") + 0.6))} text="Thank you!" size={34} color="#ffd23f" rot={-6} />
        </g>
      }
      overlay={
        <g>
          {/* bright twinkling stars + a shooting star over the valley */}
          {[
            [320, 140, 0],
            [700, 90, 1.3],
            [1180, 170, 2.1],
            [1560, 110, 0.6],
            [1760, 240, 1.8],
            [520, 260, 2.6],
          ].map(([x, y, ph], i) => (
            <Sparkle key={i} x={x} y={y} s={ramp(t, LOOKED - 0.5, STARS) * (0.35 + 0.25 * Math.sin(t * 3 + ph)) * (1 - ramp(t, SMILED, SMILED + 0.3)) + ramp(t, DREAMS - 0.3, DREAMS + 0.3) * (0.3 + 0.2 * Math.sin(t * 3 + ph))} rot={t * 40 + i * 20} />
          ))}
          {(() => {
            const u = ramp(t, STARS + 0.2, STARS + 1.2);
            if (u <= 0 || u >= 1) return null;
            const x = 1500 - u * 700;
            const y = 120 + u * 220;
            return (
              <g opacity={bump(t, STARS + 0.2, STARS + 1.2)}>
                <path d={`M${x} ${y} L${x + 180} ${y - 56}`} stroke="#fff6d0" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
                <circle cx={x} cy={y} r={7} fill="#ffffff" />
              </g>
            );
          })()}
        </g>
      }
    />
  );
};

export const S5_CUES: Cue[] = [
  c(START + 0.2, "crickets", 6, 0.5),
  c(START + 0.25, "creak", 1, 0.5),
  c(START + 0.4, "footsteps", 1.4, 0.5),
  c(SAT + 0.1, "creak1", 0.8, 0.4),
  c(STARS - 0.2, "heavenly-shimmer", 3, 0.6),
  c(STARS + 0.3, "whoosh-soft", 0.9, 0.5),
  c(SMILED - 0.1, "ding", 1.2, 0.45),
  c(EVENING.end + 0.2, "crickets", 6, 0.45),
  c(W(50, "Goldie"), "pop-small", 0.5, 0.5),
  c(LIFE, "heavenly-shimmer1", 2.5, 0.5),
  ...each([W(50, "changed") + 0.1, LIFE + 0.2], "pop-small", 0.5, 0.4),
  c(SOUND.start, "whoosh-soft", 0.8, 0.5),
  c(W(51, "sound"), "pop-small", 0.5, 0.4),
  c(HONK.start + 0.05, "pop", 0.5, 0.5),
  c(NIGHT.start - 0.1, "whoosh-soft", 0.8, 0.4),
  c(W(53, "Goldie"), "pop-small", 0.5, 0.4),
  c(NIGHT.start + 0.5, "crickets", 4, 0.4),
  c(DREAMS, "heavenly-shimmer2", 2.5, 0.45),
  c(DREAMS + 0.1, "snore-synth", 1.8, 0.4),
];
