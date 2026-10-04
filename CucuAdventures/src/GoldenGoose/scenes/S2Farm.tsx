import React from "react";
import { Sparkle } from "../../GaneshRace/shapes";
import { Chicken, Goat } from "../cast";
import { Bucket, Burst, Confetti, Drip, Dust, Grain, HayBundle, Hearts, Moth, NameTag, Pocket, RainCloud, WateringCan, Word, Zzz } from "../props";
import { Actors, Cam, Opts, camAt, drift, stage, walker } from "../stage";
import { Pt, bump, clamp01, easeOut, hold, pop, qbez, ramp, track, window4 } from "../theme";
import { L, Name, W } from "../timing";
import { FARM_S, Farm, SKY, SPOT, skyAt } from "../world";
import { SceneProps } from "./S1Hook";

// 2. Jack's Little Farm — the farm wakes up, Jack's chores, he's poor but happy, "Good morning, Goldie!", "Honk! Honk!"
L(4, "NARRATOR");
const JUMP = W(5, "jumped");
const UP = L(6, "JACK");
const FED = W(7, "fed");
const GOATS = W(7, "goats");
const MAA = W(7, "Maa");
const WATER = W(7, "watered");
const TOUR = L(8, "NARRATOR");
const POOR = L(9, "NARRATOR");
const POCKET = W(9, "money");
const ROOF = W(9, "roof");
const BOOTS = W(9, "boots");
const OOPS = L(10, "JACK");
const LOVE = L(11, "NARRATOR");
const WALK = L(12, "NARRATOR");
const GM = L(13, "JACK");
const HONK2 = L(14, "GOLDIE");
const HAHA = L(15, "JACK");
const ASK = L(16, "NARRATOR");
const N_HONK = [W(16, "Honk", 0), W(16, "Honk", 1)];
const GREAT = W(16, "Great");
const SECRET = L(17, "NARRATOR");
const UNTIL = W(17, "Until");

const COOP_X = 2380;
const PEN_X = 2870;
const VEG_X = 930;
const GOLDIE_AT: Pt = [2150, 935];
const GREET_X = 1890;
const HENS: [number, number, string, number][] = [
  [2520, 905, "#c8743a", 0],
  [2640, 950, "#fff6ea", 1],
  [2760, 915, "#e9a85c", 2],
  [2580, 1000, "#fff6ea", 3],
];

// Jack's x through the scene (equal times = a cut)
const JX: [number, number][] = [
  [0, 820],
  [FED - 0.6, 820],
  [FED - 0.6, COOP_X],
  [GOATS - 0.45, COOP_X],
  [GOATS - 0.45, PEN_X],
  [WATER - 0.45, PEN_X],
  [WATER - 0.45, VEG_X],
  [POOR.start - 0.1, VEG_X],
  [POOR.start - 0.1, 860],
  [W(11, "most"), 860],
  [WALK.end + 0.2, GREET_X],
  [W(17, "village"), GREET_X],
  [UNTIL, GREET_X - 520],
];
const JY = (t: number) => (t > GOATS - 0.45 && t < WATER - 0.45 ? 960 : t > WATER - 0.45 && t < POOR.start - 0.1 ? 1010 : 935);

const CAM: [number, Cam][] = [
  [0, { x: 1500, y: 260, z: 0.55 }],
  [W(4, "village"), { x: 1450, y: 470, z: 0.6 }],
  [W(4, "farmer"), { x: 1300, y: 600, z: 0.62 }],
  [W(4, "Jack") + 0.3, { x: 560, y: 560, z: 1.25 }],
  [JUMP - 1.2, { x: 650, y: 600, z: 1.05 }],
  [JUMP + 0.6, { x: 760, y: 700, z: 1.25 }],
  [UP.end, { x: 800, y: 720, z: 1.45 }],
  // chores (hard cuts)
  [FED - 0.6, { x: 2560, y: 760, z: 1.35 }],
  [GOATS - 0.45, { x: 2560, y: 760, z: 1.35 }],
  [GOATS - 0.45, { x: 3080, y: 760, z: 1.35 }],
  [WATER - 0.45, { x: 3080, y: 760, z: 1.35 }],
  [WATER - 0.45, { x: 1150, y: 790, z: 1.35 }],
  [TOUR.start, { x: 1150, y: 790, z: 1.35 }],
  // the tour: house, chickens, goats... and Goldie
  [W(8, "house") - 0.2, { x: 640, y: 560, z: 0.95 }],
  [W(8, "chickens") - 0.2, { x: 2600, y: 760, z: 1.1 }],
  [W(8, "goats") - 0.2, { x: 3150, y: 760, z: 1.1 }],
  [W(8, "goose") - 0.6, { x: 2100, y: 760, z: 1.2 }],
  [W(8, "Goldie"), { x: 2120, y: 800, z: 1.55 }],
  [POOR.start - 0.1, { x: 2120, y: 800, z: 1.55 }],
  // poor but happy
  [POOR.start - 0.1, { x: 860, y: 760, z: 1.5 }],
  [ROOF - 0.4, { x: 760, y: 560, z: 0.95 }],
  [BOOTS - 0.5, { x: 760, y: 600, z: 1 }],
  [BOOTS + 0.2, { x: 880, y: 900, z: 3.1 }],
  [OOPS.start + 1.2, { x: 880, y: 900, z: 3.1 }],
  [OOPS.start + 2, { x: 870, y: 790, z: 1.7 }],
  [LOVE.start, { x: 900, y: 720, z: 1.4 }],
  [W(11, "farm") - 0.3, { x: 1400, y: 600, z: 0.72 }],
  [W(11, "Goldie") - 0.3, { x: 1700, y: 720, z: 1.05 }],
  [WALK.end, { x: 2020, y: 740, z: 1.45 }],
  [ASK.start, { x: 2020, y: 740, z: 1.45 }],
  [N_HONK[0] - 0.3, { x: 2080, y: 780, z: 1.75 }],
  [SECRET.start, { x: 2050, y: 760, z: 1.5 }],
  [W(17, "special"), { x: 2130, y: 780, z: 2.1 }],
  [UNTIL - 0.2, { x: 2080, y: 700, z: 1.4 }],
];

const SKYK = [
  [0, SKY.dawn],
  [UP.end, SKY.day],
  [W(17, "secret"), SKY.day],
  [UNTIL, SKY.sunset],
  [SECRET.end + 0.6, SKY.night],
] as const;

export const S2Farm: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CAM), t, 0.8);
  const sky = skyAt(t, SKYK.map(([a, b]) => [a, b]));
  const j = walker(t, JX, 30);
  const jy = JY(t);
  const out = t > JUMP - 0.1;
  // the jump out of the front door
  const jumpU = easeOut(ramp(t, JUMP - 0.1, JUMP + 0.6));
  const jumpPos = qbez([SPOT.door, 800], [SPOT.door + 60, 640], [820, 935], jumpU);
  const doorOpen = hold(t, JUMP - 0.3, JUMP - 0.1, UP.end, UP.end + 0.5);

  // chores
  const feeding = t > FED - 0.6 && t < GOATS - 0.45;
  const goating = t > GOATS - 0.45 && t < WATER - 0.45;
  const watering = t > WATER - 0.45 && t < POOR.start - 0.1;
  const fling = [FED, W(7, "chickens"), W(7, "Cluck", 0)];
  const throwArm = feeding ? Math.max(...fling.map((a) => bump(t, a - 0.2, a + 0.3))) : 0;
  const tip = watering ? hold(t, WATER - 0.1, WATER + 0.3, POOR.start - 0.5, POOR.start - 0.2) : 0;

  // poor-but-happy beats
  const pockets = hold(t, POCKET - 0.2, POCKET + 0.1, ROOF - 0.5, ROOF - 0.2);
  const rain = hold(t, ROOF - 0.3, ROOF + 0.2, BOOTS - 0.6, BOOTS - 0.3);
  const toes = hold(t, BOOTS - 0.1, BOOTS + 0.3, OOPS.end, OOPS.end + 0.4);
  const hug = hold(t, W(11, "loved", 0) - 0.2, W(11, "loved", 0) + 0.2, W(11, "most") - 0.3, W(11, "most"));
  const greeting = t > GM.start && t < GM.end;
  const asked = t > ASK.start && t < SECRET.start;
  const leaving = t > W(17, "village");

  // Goldie: comes out of the barn on the tour, honks with Jack, goes back in as night falls
  const gOutU = easeOut(ramp(t, W(8, "goose") - 0.4, W(8, "Goldie") + 0.2));
  const gHome = ramp(t, UNTIL + 0.3, SECRET.end + 0.2);
  const gx = gHome > 0 ? track(gHome, [[0, GOLDIE_AT[0]], [1, SPOT.barn]]) : track(gOutU, [[0, SPOT.barn], [1, GOLDIE_AT[0]]]);
  const gy = gHome > 0 ? track(gHome, [[0, GOLDIE_AT[1]], [1, 800]]) : track(gOutU, [[0, 800], [1, GOLDIE_AT[1]]]);
  const gWalk = (gOutU > 0 && gOutU < 1) || (gHome > 0 && gHome < 1);
  const gOpacity = gOutU > 0 ? 1 - ramp(gHome, 0.85, 1) : 0;
  const barnDoor = hold(t, W(8, "goose") - 0.8, W(8, "goose") - 0.4, SECRET.end + 0.1, SECRET.end + 0.6);
  const narrHonk = N_HONK.some((a) => t > a && t < a + 0.35);
  const wink = t > W(17, "secret") - 0.1 && t < W(17, "secret") + 0.5;

  const cast = stage(t, [
    ...(out
      ? ([
          [
            "JACK",
            t < JUMP + 0.6 ? jumpPos[0] : j.x,
            t < JUMP + 0.6 ? jumpPos[1] : jy,
            {
              s: FARM_S.JACK,
              face: leaving ? -1 : feeding || goating || watering ? 1 : t > POOR.start && t < LOVE.start ? 1 : j.face,
              walk: t < JUMP + 0.6 ? 0 : j.walk,
              phase: j.phase,
              hop: bump(t, JUMP - 0.1, JUMP + 0.6) * 40,
              armL: t > UP.start && t < UP.end ? 165 : goating ? -10 : pockets > 0 ? 18 : hug > 0 ? 10 + hug * 110 : asked ? 30 : undefined,
              armR: t > UP.start && t < UP.end ? 165 : feeding ? 20 + throwArm * 110 : goating ? -10 : watering ? 62 : pockets > 0 ? 18 : hug > 0 ? 10 + hug * 110 : greeting ? 150 + Math.sin(t * 12) * 18 : asked ? 30 : undefined,
              elbowL: goating ? -60 : t > UP.start && t < UP.end ? 10 : undefined,
              elbowR: goating ? -60 : watering ? 8 : feeding ? 10 : undefined,
              holdBoth: goating ? <HayBundle s={1.1} /> : undefined,
              holdR: watering ? (
                <g transform="translate(26 0) scale(1.9)">
                  <WateringCan tip={tip} />
                </g>
              ) : undefined,
              toes,
              happy: (t > HAHA.start && t < HAHA.end + 0.3) || (t > OOPS.start + 2.5 && t < OOPS.end) || hug > 0.5,
              lookAt: asked ? "cam" : greeting || t > GM.start ? "GOLDIE" : toes > 0.5 && t < OOPS.start + 1 ? [0.2, 1] : undefined,
              open: undefined,
            },
          ],
        ] satisfies [Name, number, number, Opts][])
      : []),
    ...(gOutU > 0 && gOpacity > 0.05
      ? ([
          [
            "GOLDIE",
            gx,
            gy,
            {
              s: FARM_S.GOLDIE,
              face: gHome > 0 ? -1 : gOutU < 1 ? 1 : -1,
              walk: gWalk ? 1 : 0,
              phase: t * 9,
              lookAt: asked ? "cam" : wink ? "cam" : undefined,
              mouth: narrHonk ? 0.9 : undefined,
              flap: narrHonk ? 0.8 : t > GREAT && t < GREAT + 1 ? 0.6 : undefined,
              happy: t > GREAT && t < SECRET.start ? true : undefined,
              open: wink ? 0.05 : undefined,
            },
          ],
        ] satisfies [Name, number, number, Opts][])
      : []),
  ]);

  const hens = HENS.map(([x, y, c, i]) => {
    const fed = ramp(t, FED + 0.4, FED + 0.6);
    const peck = feeding || t > GOATS ? Math.max(0, Math.sin(t * (5 + i) + i * 2)) * (0.3 + fed * 0.7) : Math.max(0, Math.sin(t * 2 + i)) * 0.4;
    const look = t > W(7, "Cluck", 0) - 0.1 && t < W(7, "cluck", 1) + 0.5 && i % 2 === 0;
    return (
      <g key={i} transform={`translate(${x + Math.sin(t * 0.7 + i) * 20} ${y}) scale(${(i % 2 ? -1 : 1) * 0.85} 0.85)`}>
        <Chicken t={t} body={c} peck={look ? 0 : peck} crow={look ? 0.5 : 0} seed={i} />
      </g>
    );
  });
  const goatsN = [
    [3130, 900, "#f4efe6", "#b88a5a", 0],
    [3310, 930, "#d9c2a0", "#8b5a2b", 1],
  ] as const;

  return (
    <Farm
      t={t}
      cam={cam}
      sky={sky}
      lit={t < JUMP ? 1 : 0}
      houseDoor={doorOpen}
      barnDoor={barnDoor}
      wet={clamp01(ramp(t, WATER, WATER + 3))}
      behind={
        <g>
          {/* Rooster on the roof ridge, crowing at sunrise */}
          <g transform={`translate(${SPOT.house} 214) scale(0.8)`}>
            <Chicken t={t} rooster body="#f2f0ea" crow={hold(t, W(5, "sun") - 0.3, W(5, "sun"), W(5, "sun") + 1.8, W(5, "sun") + 2.2)} />
          </g>
        </g>
      }
      children={
        <>
          {hens}
          {goatsN.map(([x, y, b, sp, i]) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${i ? 0.78 : -0.8} 0.8)`}>
              <Goat t={t} body={b} spot={sp} chew={1} seed={i} bleat={i === 0 ? hold(t, MAA - 0.1, MAA, MAA + 0.6, MAA + 0.8) : 0} />
            </g>
          ))}
          <g transform={`translate(${SPOT.house - 300} 800)`}>
            <Bucket />
          </g>
          <Drip x={SPOT.house - 300} y0={540} y1={760} t={t} on={rain} />
          {fling.map((a, i) => (
            <Grain key={i} from={[COOP_X + 70, 810]} t={t} at={a + 0.05} />
          ))}
          {watering && tip > 0.3 && (
            <g>
              {new Array(6).fill(true).map((_, i) => {
                const u = (t * 2.2 + i / 6) % 1;
                return <circle key={i} cx={VEG_X + 150 + u * 40} cy={850 + u * 80} r={6} fill="#9fdcf5" stroke="#5aa9cf" strokeWidth={1.5} />;
              })}
            </g>
          )}
          <Dust x={820} y={935} t={t} at={JUMP + 0.5} s={0.8} />
          <Actors list={cast} t={t} />
          <Hearts x={1100} y={560} t={t} on={hug} />
          <Hearts x={gx + 30} y={gy - 200} t={t} on={window4(t, W(11, "Goldie") - 0.2, W(11, "Goldie") + 0.2, WALK.start + 0.6, WALK.start + 1)} />
          {/* pockets out + a moth */}
          {pockets > 0.01 && (
            <g transform={`translate(${j.x} ${jy - 80})`}>
              <g transform="translate(-40 0)">
                <Pocket s={pockets * 0.9} />
              </g>
              <g transform="translate(40 0)">
                <Pocket s={pockets * 0.9} />
              </g>
            </g>
          )}
          <Moth x={j.x} y={jy - 90} t={t} at={POCKET + 0.1} />
          <RainCloud x={SPOT.house + 60} y={300} t={t} s={rain} />
          <Zzz x={SPOT.house - 150} y={560} t={t} on={1 - ramp(t, W(5, "sun") - 0.2, W(5, "sun"))} />
          {/* a sparkle on Goldie's tail as the secret is hinted */}
          <Sparkle x={gx - 70} y={gy - 90} s={window4(t, W(17, "secret") - 0.2, W(17, "secret"), W(17, "secret") + 0.8, W(17, "secret") + 1.2) * 1.1} rot={t * 120} />
          <Burst x={gx + 40} y={gy - 140} t={t} at={W(17, "secret")} s={0.6} />
        </>
      }
      front={
        <g>
          <NameTag x={SPOT.house - 150} y={420} s={hold(t, W(4, "Jack") - 0.1, W(4, "Jack") + 0.25, L(5).start + 1.6, L(5).start + 1.9)} text="Jack" />
          <NameTag x={GOLDIE_AT[0] + 10} y={GOLDIE_AT[1] - 220} s={hold(t, W(8, "Goldie") - 0.1, W(8, "Goldie") + 0.25, POOR.start - 0.4, POOR.start - 0.15)} text="Goldie" color="#fff6c0" />
          <Word x={2540} y={700} s={pop(t, W(7, "Cluck", 0), 0.3) * (1 - ramp(t, GOATS - 0.6, GOATS - 0.45))} text="Cluck!" size={70} color="#ffb347" />
          <Word x={3200} y={720} s={pop(t, MAA, 0.3) * (1 - ramp(t, WATER - 0.6, WATER - 0.45))} text="Maa!" size={74} color="#ffffff" />
          <Word x={GOLDIE_AT[0] + 40} y={GOLDIE_AT[1] - 200} s={pop(t, HONK2.start, 0.3) * (1 - ramp(t, HAHA.end, HAHA.end + 0.3))} text="Honk! Honk!" size={52} color="#fff6c0" />
          {N_HONK.map((a, i) => (
            <Word key={i} x={GOLDIE_AT[0] - 20 + i * 110} y={GOLDIE_AT[1] - 240 - i * 40} s={pop(t, a, 0.3) * (1 - ramp(t, GREAT + 0.8, GREAT + 1.1))} text="HONK!" size={60} color={i ? "#7fd3ff" : "#ffd23f"} rot={i ? 8 : -8} />
          ))}
          <Word x={j.x + 10} y={jy - 360} s={pop(t, W(10, "Oops"), 0.3) * (1 - ramp(t, W(10, "Oh") - 0.2, W(10, "Oh")))} text="Oops!" size={46} color="#ff8a3d" />
        </g>
      }
      overlay={<Confetti t={t} at={GREAT} n={40} />}
    />
  );
};
