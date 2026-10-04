import React from "react";
import { Sparkle, Heart } from "../../GaneshRace/shapes";
import { Blanket, Bubble, Burst as Stars, Gust, Pillow, RollingSheaf, Sheaf, Splash, Zzz } from "../props";
import { Actors, Cam, camAt, drift, stage, walker } from "../stage";
import { FONT, OUT, bump, clamp01, hold, pop, ramp, track, window4 } from "../theme";
import { L, W } from "../timing";
import { OWL_PERCH, SKY, skyMix } from "../world";
import { Farm, NO_FIELD, SceneProps } from "./sets";

// 6. The Big Wind — the gust, bundles everywhere, BONK, Grandpa Owl's advice, the friends finally help
const START = L(61, "NARRATOR").start;
const STACK = [W(61, "stacked"), W(61, "barn")];
const SUDDEN = W(61, "suddenly");
const WHOOSH = L(62, "NARRATOR").start;
const ROLL = W(63, "rolling");
const OHNO = L(64, "RUBY");
const POND_T = W(65, "rolled");
const PAST = W(65, "tumbled");
const BOUNCE = W(65, "bounced");
const BONK = W(65, "Bonk");
const NAP = L(66, "BENNY");
const RAN = L(67, "NARRATOR");
const OWL_CALL = W(67, "Then");
const OWL = L(68, "OWL");
const D_LOOK = [W(69, "Ruby"), W(69, "wheat"), W(69, "flapped")];
const D_GOT = W(70, "Got");
const M_GOT = W(71, "Got");
const B_FINE = L(72, "BENNY");
const B_ROLL = L(73, "NARRATOR");
const THANKS = L(74, "RUBY");
const LIGHTER = L(75, "NARRATOR");

const Y = 975;
const BENNY_X = 2720;
const SIDE = 0.4; // late golden afternoon

// Seven sheaves: [x keys], an optional bounce, and whether it ends up back on the stack
const STACK_X = [2170, 2225, 2280, 2335, 2390, 2445];
const B = [
  // to the pond (splash), carried back at the end
  { keys: [[ROLL, STACK_X[5]], [POND_T + 1.6, 2990], [LIGHTER.start + 0.5, 2990], [LIGHTER.start + 2.5, STACK_X[5]]] as [number, number][] },
  // past the barn
  { keys: [[ROLL + 0.2, STACK_X[0]], [PAST + 1.6, 1460], [LIGHTER.start + 0.8, 1460], [LIGHTER.start + 3, STACK_X[0]]] as [number, number][] },
  // Daisy catches this one
  { keys: [[ROLL + 0.1, STACK_X[2]], [ROLL + 2.2, 2440], [D_GOT - 0.4, 2440], [D_GOT + 0.6, 2440], [LIGHTER.start + 0.2, STACK_X[2]]] as [number, number][] },
  // Milo pounces on this one
  { keys: [[ROLL + 0.3, STACK_X[3]], [ROLL + 2.6, 2600], [M_GOT, 2600], [LIGHTER.start + 0.6, STACK_X[3]]] as [number, number][] },
  { keys: [[ROLL + 0.4, STACK_X[1]], [ROLL + 2.4, 2080], [LIGHTER.start + 1, 2080], [LIGHTER.start + 2.8, STACK_X[1]]] as [number, number][] },
  { keys: [[ROLL + 0.25, STACK_X[4]], [ROLL + 2.5, 2520], [LIGHTER.start + 1.2, 2520], [LIGHTER.start + 3, STACK_X[4]]] as [number, number][] },
];
// The big one bounces at Benny, then Benny rolls it home
const BIG: [number, number][] = [
  [BOUNCE - 0.3, 2500],
  [BONK, BENNY_X - 30],
  [BONK + 0.5, BENNY_X + 60],
  [W(73, "rolled") - 0.1, BENNY_X + 60],
  [W(73, "barn"), 2560],
];

const CAM: [number, Cam][] = [
  [START - 1, { x: 2200, y: 760, z: 1.35 }],
  [SUDDEN, { x: 2240, y: 770, z: 1.45 }],
  [WHOOSH, { x: 2260, y: 780, z: 1.55 }],
  [WHOOSH + 0.8, { x: 2400, y: 720, z: 1.0 }],
  [OHNO.start, { x: 2300, y: 760, z: 1.3 }],
  [OHNO.end + 0.3, { x: 2300, y: 780, z: 1.55 }],
  [POND_T, { x: 2600, y: 760, z: 1.15 }],
  [POND_T + 1.6, { x: 2900, y: 780, z: 1.3 }],
  [PAST, { x: 2600, y: 760, z: 1.0 }],
  [PAST + 1.4, { x: 1800, y: 760, z: 1.15 }],
  [BOUNCE - 0.5, { x: 2200, y: 760, z: 1.05 }],
  [BONK - 0.4, { x: 2650, y: 800, z: 1.55 }],
  [NAP.end + 0.2, { x: 2680, y: 800, z: 1.6 }],
  [RAN.start + 0.3, { x: 2350, y: 730, z: 1.0 }],
  [OWL_CALL - 0.1, { x: 2350, y: 730, z: 1.0 }],
  [OWL_CALL - 0.1, { x: 320, y: 560, z: 1.5 }],
  [OWL.end + 0.1, { x: 320, y: 560, z: 1.6 }],
  [OWL.end + 0.1, { x: 2450, y: 800, z: 1.45 }],
  [L(70).start + 0.4, { x: 2450, y: 800, z: 1.4 }],
  [L(71).start + 0.2, { x: 2580, y: 800, z: 1.4 }],
  [B_FINE.start + 0.2, { x: 2700, y: 800, z: 1.5 }],
  [B_ROLL.start + 0.5, { x: 2560, y: 780, z: 1.25 }],
  [THANKS.start + 0.2, { x: 2400, y: 770, z: 1.3 }],
  [LIGHTER.start + 0.5, { x: 2300, y: 740, z: 1.05 }],
];

export const S6Wind: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CAM), t, t > WHOOSH && t < OHNO.end ? 3 : 1);
  const sky = skyMix(SKY.day, SKY.sunset, SIDE);
  const wind = hold(t, WHOOSH - 0.1, WHOOSH + 0.4, NAP.start, RAN.end);
  const lean = wind * (8 + Math.sin(t * 9) * 3);
  const stacked = Math.round(clamp01(ramp(t, STACK[0], STACK[1] + 0.6)) * 6);

  const ranW = walker(t, [
    [RAN.start, 2300],
    [RAN.start + 0.9, 2000],
    [RAN.start + 1.8, 2500],
    [RAN.start + 2.8, 2150],
    [OWL_CALL - 0.1, 2300],
  ]);
  const daisyW = walker(t, [
    [W(70, "catch") - 0.4, 2560],
    [D_GOT - 0.1, 2470],
    [LIGHTER.start, 2470],
    [LIGHTER.start + 0.8, 2380],
  ]);
  const miloPounce = bump(t, M_GOT - 0.6, M_GOT + 0.1);
  const bennyUp = ramp(t, NAP.start - 0.1, NAP.start + 0.4);
  const bennyW = walker(t, [
    [W(73, "rolled") - 0.2, BENNY_X],
    [W(73, "barn"), 2620],
  ]);
  const together = t > LIGHTER.start;
  const bigX = track(t, BIG);
  const bigBounce = t > BOUNCE - 0.3 && t < BONK ? Math.abs(Math.sin(ramp(t, BOUNCE - 0.3, BONK) * Math.PI * 3)) * 140 : bump(t, BONK, BONK + 0.5) * 60;

  const cast = stage(t, [
    [
      "RUBY",
      t > RAN.start && t < OWL_CALL ? ranW.x : together ? 2120 : 2250,
      Y,
      {
        face: t > RAN.start && t < OWL_CALL ? ranW.face : 1,
        walk: t > RAN.start && t < OWL_CALL ? ranW.walk : 0,
        phase: t * 15,
        lean: -lean * 1.2,
        armL: wind > 0.3 ? 140 + Math.sin(t * 14) * 20 : t > STACK[0] && t < STACK[1] + 0.6 ? 80 : undefined,
        armR: wind > 0.3 ? 150 + Math.sin(t * 13) * 20 : t > THANKS.start && t < THANKS.end + 0.4 ? 150 : undefined,
        wide: t > OHNO.start && t < RAN.end ? 1 : 0,
        expr: t > OHNO.start && t < RAN.end ? "o" : undefined,
        lookAt: t > POND_T && t < POND_T + 1.6 ? [1, 0.3] : t > PAST && t < PAST + 1.6 ? [-1, 0.3] : undefined,
        happy: t > THANKS.start,
      },
    ],
    [
      "BENNY",
      t > W(73, "rolled") - 0.2 ? bennyW.x : BENNY_X,
      Y + 8,
      {
        face: -1,
        lie: 1 - bennyUp,
        open: bennyUp < 0.5 ? 0 : undefined,
        hop: bump(t, NAP.start - 0.1, NAP.start + 0.4) * 80,
        wide: t > NAP.start && t < NAP.end + 0.5 ? 1 : 0,
        expr: t > NAP.start && t < NAP.end ? "o" : t > B_FINE.start && t < B_FINE.start + 1.3 ? "flat" : undefined,
        walk: bennyW.walk,
        phase: t * 9,
        armL: t > W(73, "rolled") - 0.2 && t < W(73, "barn") + 0.3 ? -80 : undefined,
        armR: t > W(73, "rolled") - 0.2 && t < W(73, "barn") + 0.3 ? 80 : undefined,
        lean: t > W(73, "rolled") - 0.2 && t < W(73, "barn") ? 14 : -lean * 0.4,
        shadow: bennyUp > 0.5,
        happy: t > THANKS.start,
      },
    ],
    [
      "DAISY",
      t > W(70, "catch") - 0.4 ? daisyW.x : 2560,
      Y + 20,
      {
        face: -1,
        walk: daisyW.walk,
        phase: t * 14,
        lookAt: t > D_LOOK[0] && t < D_LOOK[1] ? "RUBY" : t > D_LOOK[1] && t < D_LOOK[2] ? { at: [2440, Y] } : undefined,
        armL: t > D_LOOK[2] && t < L(70).start ? 60 + Math.sin(t * 22) * 50 : t > D_GOT - 0.2 ? 100 : undefined,
        armR: t > D_LOOK[2] && t < L(70).start ? 60 + Math.sin(t * 22 + 1) * 50 : t > D_GOT - 0.2 ? 100 : undefined,
        lean: -lean,
        holdR: t > D_GOT - 0.05 && t < LIGHTER.start + 0.2 ? <g transform="translate(-20 60)"><Sheaf s={0.75} /></g> : undefined,
        happy: t > THANKS.start,
      },
    ],
    [
      "MILO",
      2690 - miloPounce * 60,
      Y + 26,
      {
        face: -1,
        hop: miloPounce * 140,
        armL: miloPounce > 0.1 ? -150 : undefined,
        armR: miloPounce > 0.1 ? 150 : undefined,
        lean: -lean,
        happy: t > THANKS.start || (t > M_GOT && t < M_GOT + 1),
      },
    ],
    ["PIP", together ? 2000 : 1990, Y + 30, { face: 1, lean: -lean, hop: together ? Math.abs(Math.sin(t * 6)) * 20 : 0, happy: t > THANKS.start }],
    ["POPPY", together ? 1930 : 2060, Y + 34, { face: 1, lean: -lean, hop: together ? Math.abs(Math.sin(t * 6 + 1)) * 20 : 0, happy: t > THANKS.start }],
    ["OWL", OWL_PERCH.x, OWL_PERCH.y, { s: 1, shadow: false, lookAt: "cam" }],
  ]);
  const benny = cast[1];

  // A loose sheaf: rolling while it moves, standing once it is home on the stack, hidden while Daisy carries it
  const sheafNode = (keys: [number, number][], i: number) => {
    const home = keys[keys.length - 1];
    if (t >= home[0])
      return (
        <g key={i} transform={`translate(${home[1]} ${Y + 10}) scale(0.85)`}>
          <Sheaf />
        </g>
      );
    if (i === 2 && t > D_GOT - 0.05) return null;
    const x = track(t, keys);
    const rot = ((x - keys[0][1]) / 34) * 57;
    return (
      <g key={i} transform={i === 0 && t > POND_T + 1.5 ? "translate(0 30)" : undefined}>
        <RollingSheaf x={x} y={Y + 16} rot={rot} s={0.85} />
      </g>
    );
  };

  return (
    <Farm t={t} cam={cam} sky={sky} field={NO_FIELD} lean={lean} sunX={1600}>
      <g transform={`translate(${BENNY_X + 40} ${Y + 22})`}>
        <Blanket w={300} />
      </g>
      {benny.pose.lie > 0.1 && (
        <g transform={`translate(${BENNY_X - 70} ${Y - 26})`} opacity={benny.pose.lie}>
          <Pillow />
        </g>
      )}
      {/* the stack, then the loose sheaves */}
      {t < ROLL &&
        STACK_X.slice(0, stacked).map((x, i) => (
          <g key={i} transform={`translate(${x} ${Y + 10}) scale(${0.85 * pop(t, STACK[0] + i * 0.35, 0.3)}) rotate(${Math.sin(t * 8 + i) * lean * 0.4})`}>
            <Sheaf />
          </g>
        ))}
      {t >= ROLL && B.map((b, i) => sheafNode(b.keys, i))}
      {/* the big one */}
      {t > BOUNCE - 0.3 && t < W(73, "barn") + 0.01 ? (
        <g transform={`translate(0 ${-bigBounce})`}>
          <RollingSheaf x={bigX} y={Y + 10} rot={((bigX - 2500) / 50) * 57} s={1.3} />
        </g>
      ) : (
        <g transform={`translate(${t > W(73, "barn") ? 2560 : 2520} ${Y + 10}) scale(1.15)`}>
          <Sheaf />
        </g>
      )}
      <Splash x={2990} y={Y - 30} t={t} at={POND_T + 1.5} />
      <Stars x={BENNY_X - 20} y={Y - 140} t={t} at={BONK} s={1.2} color="#ffd23f" />
      <Actors list={cast} t={t} />
      <Zzz x={BENNY_X - 120} y={Y - 110} t={t} on={1 - ramp(t, BONK - 0.2, BONK)} />
      <Gust t={t} at={WHOOSH - 0.1} dur={RAN.end - WHOOSH} y0={cam.y - 360} />
      <Bubble x={BENNY_X - 20} y={Y - 380} s={hold(t, BONK, BONK + 0.2, BONK + 1, BONK + 1.2)} text="BONK!" size={80} ink="#ffd23f" />
      <Bubble x={2470} y={Y - 360} s={hold(t, D_GOT, D_GOT + 0.2, D_GOT + 1.1, D_GOT + 1.3)} text="GOT IT!" size={56} ink="#7d3cff" />
      <Bubble x={2650} y={Y - 360} s={hold(t, M_GOT, M_GOT + 0.2, M_GOT + 1.1, M_GOT + 1.3)} text="GOT ONE!" size={56} ink="#ff9f1a" />
      {/* hearts when she thanks them */}
      {t > THANKS.start &&
        [0, 1, 2, 3, 4].map((i) => {
          const u = ramp(t, THANKS.start + i * 0.25, THANKS.start + 1.6 + i * 0.25);
          if (u <= 0 || u >= 1) return null;
          return <Heart key={i} x={2200 + i * 110 + Math.sin(u * 8 + i) * 20} y={Y - 280 - u * 220} s={pop(u, 0, 0.25)} opacity={1 - ramp(u, 0.7, 1)} />;
        })}
      {together &&
        [0, 1, 2, 3, 4].map((i) => (
          <Sparkle key={`s${i}`} x={2150 + i * 90} y={Y - 260 - (i % 2) * 50} s={window4(t, W(75, "lighter") - 0.3 + i * 0.1, W(75, "lighter") + i * 0.1, LIGHTER.end + 0.6, LIGHTER.end + 1) * 0.7} rot={t * 100} />
        ))}
      {/* WHOOSH! */}
      {hold(t, WHOOSH, WHOOSH + 0.2, WHOOSH + 1.2, WHOOSH + 1.5) > 0.01 && (
        <text
          x={cam.x}
          y={cam.y - 120}
          textAnchor="middle"
          fontFamily={FONT}
          fontWeight={800}
          fontSize={200 / cam.z}
          fill="#e8f6ff"
          stroke={OUT}
          strokeWidth={14 / cam.z}
          paintOrder="stroke"
          transform={`rotate(-6 ${cam.x} ${cam.y - 120})`}
          opacity={hold(t, WHOOSH, WHOOSH + 0.2, WHOOSH + 1.2, WHOOSH + 1.5)}
        >
          WHOOSH!
        </text>
      )}
    </Farm>
  );
};
