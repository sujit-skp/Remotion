import React from "react";
import { Sparkle } from "../../GaneshRace/shapes";
import { Burst, CoinBag, Coin, Confetti, GoldenEgg, Pointer, Question, Thought, Twinkles, VegBasket, Word } from "../props";
import { Actors, Cam, Opts, camAt, drift, stage, walker } from "../stage";
import { Pt, bump, clamp01, easeOut, hold, lerpPt, pop, ramp, window4 } from "../theme";
import { L, Name, W } from "../timing";
import { BarnInside, FARM_S, Farm, NEST, POST, SKY, SPOT } from "../world";
import { SceneProps } from "./S1Hook";

// 3. Something Shiny — Jack finds the first golden egg, taps it on the post (Clink!), "Did you lay this?", jumping for joy
const WALKIN = L(18, "NARRATOR");
const INSIDE = L(19, "NARRATOR").start;
const STRANGE = W(19, "strange");
const SHINING = W(19, "shining");
const LOOK = L(20, "NARRATOR");
const WHAT = L(21, "JACK");
const CLOSER = [W(22, "closer", 0), W(22, "closer", 1)];
const EYES = W(22, "eyes");
const EGG = L(23, "NARRATOR");
const GOLD = L(24, "JACK");
const TAP = W(25, "tapped");
const CLINK = W(25, "Clink");
const REAL = L(26, "JACK");
const LOOKS = L(27, "NARRATOR");
const LAY = L(28, "JACK");
const HONK = L(29, "GOLDIE");
const PUFF = W(30, "puffed");
const JUMPING = W(30, "jumping");
const WOO = W(31, "Woohoo");
const WORTH = L(32, "NARRATOR");

const FLOOR = 990;
const GOLDIE_AT: Pt = [1520, FLOOR];
const PICK = [EGG.end - 0.1, GOLD.start - 0.15] as const;
const BASKET_DOWN = CLOSER[0] - 0.2;
const BASKET_AT: Pt = [655, FLOOR + 10];

const JX: [number, number][] = [
  [INSIDE, -220],
  [STRANGE - 0.1, 600],
  [CLOSER[0], 600],
  [CLOSER[0] + 0.7, 780],
  [CLOSER[1], 780],
  [CLOSER[1] + 0.7, 960],
  [PICK[0] - 0.4, 960],
  [PICK[0], 1090],
  [L(25).start + 0.2, 1090],
  [W(25, "gently") + 0.3, 790],
  [LAY.start - 0.3, 790],
  [LAY.start + 0.3, 900],
  [WORTH.start + 1.2, 900],
  [WORTH.end + 0.6, -320],
];

const CAM: [number, Cam][] = [
  [INSIDE, { x: 700, y: 620, z: 1.0 }],
  [STRANGE, { x: 860, y: 620, z: 1.0 }],
  [SHINING - 0.3, { x: 960, y: 620, z: 1.0 }],
  [LOOK.start, { x: 1080, y: 700, z: 1.25 }],
  [W(20, "Look") - 0.2, { x: NEST.x, y: 800, z: 1.95 }],
  [WHAT.start - 0.2, { x: NEST.x, y: 800, z: 1.95 }],
  [WHAT.start + 0.3, { x: 900, y: 640, z: 1.05 }],
  [EYES - 0.3, { x: 980, y: 660, z: 1.15 }],
  [EYES + 0.2, { x: 975, y: 600, z: 2.7 }],
  [EGG.start - 0.15, { x: 975, y: 600, z: 2.7 }],
  [EGG.start - 0.15, { x: NEST.x, y: 830, z: 2.2 }],
  [EGG.end - 0.2, { x: NEST.x - 40, y: 820, z: 2.3 }],
  [GOLD.start - 0.2, { x: 1080, y: 650, z: 1.45 }],
  [L(25).start, { x: 1000, y: 640, z: 1.35 }],
  [TAP - 0.3, { x: 700, y: 600, z: 1.6 }],
  [CLINK + 0.4, { x: 680, y: 580, z: 1.75 }],
  [REAL.start + 0.1, { x: 760, y: 610, z: 1.4 }],
  [LOOKS.start, { x: 1120, y: 640, z: 1.05 }],
  [HONK.start, { x: 1200, y: 680, z: 1.2 }],
  [JUMPING, { x: 1100, y: 620, z: 1.0 }],
  [WORTH.start, { x: 960, y: 620, z: 1.0 }],
];

// Outside: Jack walks to the barn with his basket at dawn
const WalkShot: React.FC<SceneProps> = ({ t }) => {
  const j = walker(t, [
    [WALKIN.start - 0.5, 1150],
    [WALKIN.end - 0.4, 1880],
  ]);
  const cam = drift(camAt(t, [[WALKIN.start - 1, { x: 1350, y: 700, z: 1.15 }], [WALKIN.end, { x: 1800, y: 680, z: 1.2 }]]), t);
  const cast = stage(t, [["JACK", j.x, 945, { s: FARM_S.JACK, face: 1, walk: j.walk, phase: j.phase, armL: -10, armR: -10, elbowL: -60, elbowR: -60, holdBoth: <VegBasket s={1.1} />, lookAt: [1, -0.1] }]]);
  return (
    <Farm
      t={t}
      cam={cam}
      sky={SKY.dawn}
      barnDoor={ramp(t, WALKIN.end - 0.9, WALKIN.end - 0.3)}
      glow={1}
      children={
        <>
          <Actors list={cast} t={t} />
          <Twinkles x={SPOT.barn} y={640} t={t} r={160} n={4} s={ramp(t, WALKIN.end - 0.8, WALKIN.end - 0.3)} />
        </>
      }
    />
  );
};

export const S3Shiny: React.FC<SceneProps> = ({ t }) => {
  if (t < INSIDE - 0.1) return <WalkShot t={t} />;
  const cam = drift(camAt(t, CAM), t, 0.7);
  const j = walker(t, JX, 30);
  const tiptoe = t > CLOSER[0] && t < CLOSER[1] + 0.8;
  const pickU = ramp(t, PICK[0], PICK[1]);
  const inNest = t < PICK[0] + 0.3;
  const eggPos = lerpPt([NEST.x, NEST.y + 14], [1090, 870], easeOut(pickU));
  const holdTwo = t >= PICK[0] + 0.3 && t < L(25).start + 0.2;
  const holdOne = t >= L(25).start + 0.2;
  const tapBump = Math.max(bump(t, TAP, TAP + 0.35), bump(t, CLINK - 0.15, CLINK + 0.2));
  const jumping = t > JUMPING && t < L(31).end;
  const jumpHop = jumping ? Math.abs(Math.sin((t - JUMPING) * 7)) * 70 : 0;
  const running = t > WORTH.start + 1.2;
  const facing = t < LOOKS.start ? (t > L(25).start + 0.2 ? -1 : 1) : running ? -1 : 1;
  const glow = clamp01(0.35 + ramp(t, SHINING - 0.3, SHINING + 0.3) * 0.65) * (inNest ? 1 : 0.5);
  const egg = <GoldenEgg s={1.15} glow={0.6} t={t} />;
  const big = hold(t, W(22, "wide") - 0.2, W(22, "plates"), EGG.start - 0.4, EGG.start - 0.1);

  const list: [Name, number, number, Opts][] = [
    [
      "JACK",
      j.x,
      FLOOR,
      {
        face: facing,
        walk: tiptoe ? j.walk * 0.6 : j.walk,
        phase: j.phase,
        hop: tiptoe ? bump((t - CLOSER[0]) % 0.7, 0.1, 0.6) * 14 * j.walk : jumpHop + (t > REAL.start && t < REAL.start + 0.5 ? bump(t, REAL.start, REAL.start + 0.5) * 40 : 0),
        crouch: hold(t, PICK[0] - 0.3, PICK[0], PICK[1] - 0.2, PICK[1]) * 0.8 + (tiptoe ? 0.15 : 0),
        lean: t > WHAT.start && t < CLOSER[1] + 0.8 ? 6 : 0,
        // basket in both arms until he puts it down; then reach, then the egg
        armL: t < BASKET_DOWN ? -10 : pickU > 0 && pickU < 1 ? -14 : holdTwo ? -12 : jumping ? 150 : undefined,
        elbowL: t < BASKET_DOWN ? -60 : pickU > 0 && pickU < 1 ? -50 : holdTwo ? -62 : jumping ? 10 : undefined,
        armR: t < BASKET_DOWN ? -10 : pickU > 0 && pickU < 1 ? -14 : holdTwo ? -12 : holdOne ? (t < REAL.start ? 62 + tapBump * 14 : jumping || t > L(31).start ? 160 : LAY.start < t && t < HONK.end ? 75 : 30) : undefined,
        elbowR: t < BASKET_DOWN ? -60 : pickU > 0 && pickU < 1 ? -50 : holdTwo ? -62 : holdOne ? (t < REAL.start ? 14 - tapBump * 10 : jumping ? 10 : 20) : undefined,
        holdBoth: t < BASKET_DOWN ? <VegBasket s={1.15} /> : holdTwo ? <g transform="translate(0 30)">{egg}</g> : undefined,
        holdR: holdOne ? <g transform="translate(0 30)">{egg}</g> : undefined,
        wide: t > SHINING && t < LOOK.end ? 0.6 : t > CLINK && t < REAL.end ? 0.8 : undefined,
        big,
        expr: big > 0.3 ? "o" : t > CLINK && t < REAL.start ? "o" : undefined,
        lookAt: t > LOOK.start && t < LOOK.end ? "cam" : t < EGG.end && t > INSIDE + 1 ? { at: [NEST.x, NEST.y - 30] } : t > CLINK - 1.2 && t < REAL.start ? { at: [POST.x, 520] } : undefined,
        happy: jumping && Math.sin(t * 7) > 0 ? true : undefined,
      },
    ],
    [
      "GOLDIE",
      GOLDIE_AT[0],
      GOLDIE_AT[1],
      {
        face: -1,
        puff: hold(t, PUFF - 0.1, PUFF + 0.4, L(31).end, L(31).end + 0.5),
        lean: hold(t, PUFF - 0.1, PUFF + 0.4, L(31).end, L(31).end + 0.5) * -6,
        neck: t > PUFF && t < L(31).end ? 0.6 : undefined,
        flap: t > WOO - 0.3 && t < WOO + 1.4 ? 1 : running ? 0.5 : undefined,
        hop: t > WOO - 0.3 && t < WOO + 1.4 ? Math.abs(Math.sin(t * 8)) * 30 : 0,
        lookAt: t < LOOKS.start ? "JACK" : undefined,
        happy: t > PUFF && t < L(31).end && !(t > HONK.start && t < HONK.end) ? true : undefined,
      },
    ],
  ];
  const cast = stage(t, list);

  return (
    <BarnInside
      t={t}
      cam={cam}
      light={0.75}
      glow={glow}
      behind={
        <g>
          {t > BASKET_DOWN && (
            <g transform={`translate(${BASKET_AT[0]} ${BASKET_AT[1] - 120})`}>
              <VegBasket s={1.05} />
            </g>
          )}
        </g>
      }
      children={
        <>
          {inNest && (
            <g transform={`translate(${eggPos[0]} ${eggPos[1]})`}>
              <GoldenEgg s={1.15} glow={glow} rays={window4(t, EGG.start, EGG.start + 0.4, EGG.end - 0.3, EGG.end) + hold(t, SHINING - 0.2, SHINING + 0.2, LOOK.start, LOOK.start + 0.4) * 0.6} t={t} />
            </g>
          )}
          {inNest && <Twinkles x={NEST.x} y={NEST.y - 40} t={t} r={120} n={5} s={ramp(t, SHINING - 0.3, SHINING + 0.3)} />}
        </>
      }
      front={
        <g>
          <Actors list={cast} t={t} />
          <Burst x={POST.x + 10} y={545} t={t} at={CLINK} s={1.2} />
          <Burst x={POST.x + 10} y={545} t={t} at={TAP + 0.15} s={0.6} />
          <Word x={POST.x - 40} y={440} s={pop(t, CLINK, 0.3) * (1 - ramp(t, REAL.end, REAL.end + 0.3))} text="CLINK!" size={90} color="#ffd23f" />
          <Question x={600} y={360} s={hold(t, STRANGE, STRANGE + 0.3, SHINING, SHINING + 0.3)} t={t} />
          <Pointer x={NEST.x} y={NEST.y - 120} t={t} s={hold(t, W(20, "Look") - 0.1, W(20, "Look") + 0.2, WHAT.start - 0.3, WHAT.start)} />
          <Word x={980} y={300} s={pop(t, W(22, "plates"), 0.3) * (1 - ramp(t, EGG.start - 0.3, EGG.start - 0.1))} text="!!" size={120} color="#ff5c5c" rot={6} />
          <Word x={GOLDIE_AT[0] + 10} y={GOLDIE_AT[1] - 300} s={pop(t, HONK.start, 0.3) * (1 - ramp(t, HONK.end + 0.4, HONK.end + 0.7))} text="Honk! Honk!" size={64} color="#fff6c0" />
          {[0, 1, 2].map((i) => (
            <Sparkle key={i} x={GOLDIE_AT[0] - 60 + i * 60} y={GOLDIE_AT[1] - 250 - (i % 2) * 40} s={hold(t, PUFF + i * 0.1, PUFF + 0.3 + i * 0.1, L(31).start, L(31).start + 0.3) * 0.9} rot={t * 100} />
          ))}
          {/* "How much is it worth?" */}
          <Thought x={j.x + 260} y={330} s={hold(t, W(32, "find") - 0.2, W(32, "find") + 0.2, WORTH.end - 0.2, WORTH.end + 0.2)} w={300} h={200} tx={j.x + 60} ty={FLOOR - 470}>
            <g transform="translate(-60 30)">
              <CoinBag s={1} />
            </g>
            <g transform={`translate(60 0)`}>
              <Coin s={1.1} spin={t * 4} />
            </g>
            <text x={70} y={-30} fontSize={70} fontWeight={800} fill="#ff6b6b" stroke="#c94545" strokeWidth={3} paintOrder="stroke" textAnchor="middle">
              ?
            </text>
          </Thought>
        </g>
      }
      overlay={<Confetti t={t} at={WOO} n={70} />}
    />
  );
};
