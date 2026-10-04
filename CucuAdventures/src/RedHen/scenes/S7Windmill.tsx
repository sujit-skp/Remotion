import React from "react";
import { AbsoluteFill } from "remotion";
import { Sparkle } from "../../GaneshRace/shapes";
import { Cart, Dust, FlourSack, Question, Sweat } from "../props";
import { Actors, Cam, camAt, drift, stage, useView, walker } from "../stage";
import { FONT, OUT, clamp01, hold, pop, ramp, track, window4 } from "../theme";
import { L, W } from "../timing";
import { SKY, SPOT } from "../world";
import { Farm, NO_FIELD, SceneProps, ink } from "./sets";

// 7. To the Windmill — the heavy cart, everyone pushes on three, the road, the sails, the flour
const START = L(76, "NARRATOR").start;
const PILED = W(76, "piled");
const PULL = [W(76, "pulled", 0), W(76, "pulled", 1)];
const STILL = W(76, "Still");
const PUSH_Q = L(77, "BENNY");
const YES = L(78, "RUBY");
const PUSHED = [W(79, "pushed", 0), W(79, "pushed", 1), W(79, "pulled")];
const COUNT = [W(80, "One"), W(80, "two"), W(80, "three", 1)];
const ROLLED = W(81, "rolled");
const PAST_POND = W(81, "pond");
const PAST_TREE = W(81, "tree");
const MILL = W(81, "windmill");
const ROUND = W(81, "Round");
const FLOUR = [W(81, "soft"), W(81, "white"), W(81, "flour")];
const BAKE = L(83, "DAISY");
const LOOKED = L(84, "NARRATOR").start;
const LEAVE = L(85, "RUBY");

const Y = 1000;
const CART: [number, number][] = [
  [ROLLED, 2380],
  [PAST_POND, 3120],
  [PAST_TREE, 3780],
  [MILL + 0.3, 4640],
];
const cartX = (t: number) => track(t, CART) + (t > PULL[0] && t < ROLLED ? Math.sin(t * 40) * 2 * hold(t, PULL[0], PULL[0] + 0.2, PULL[0] + 1.2, PULL[0] + 1.4) + Math.sin(t * 40) * 3 * hold(t, PULL[1], PULL[1] + 0.2, STILL + 0.6, STILL + 0.8) : 0);

const CAM: [number, Cam][] = [
  [START - 1, { x: 2300, y: 740, z: 1.15 }],
  [PILED, { x: 2450, y: 790, z: 1.45 }],
  [PULL[1], { x: 2560, y: 810, z: 1.7 }],
  [PUSH_Q.start, { x: 2420, y: 780, z: 1.25 }],
  [COUNT[0] - 0.3, { x: 2460, y: 780, z: 1.3 }],
  [COUNT[2], { x: 2470, y: 800, z: 1.45 }],
  [ROLLED + 0.3, { x: 2600, y: 760, z: 1.1 }],
  [PAST_POND, { x: 3220, y: 760, z: 1.05 }],
  [PAST_TREE, { x: 3880, y: 740, z: 1.0 }],
  [MILL + 0.4, { x: 4720, y: 660, z: 0.95 }],
  [ROUND - 0.2, { x: 4800, y: 560, z: 0.9 }],
  [FLOUR[0], { x: 4860, y: 620, z: 0.95 }],
  [FLOUR[2] + 0.8, { x: 4840, y: 760, z: 1.3 }],
  [BAKE.start + 0.3, { x: 4800, y: 780, z: 1.4 }],
  [LOOKED + 0.4, { x: 4890, y: 800, z: 1.7 }],
  [LEAVE.end + 1, { x: 4890, y: 790, z: 1.8 }],
];

export const S7Windmill: React.FC<SceneProps> = ({ t }) => {
  const view = useView();
  const cam = drift(camAt(t, CAM), t);
  const cx = cartX(t);
  const rolling = t > ROLLED && t < MILL + 0.3;
  const wheel = ((cx - 2380) / 36) * 57;
  const spin = t * 25 + Math.max(0, t - ROUND) * 160 * clamp01((t - ROUND) / 1.5);
  const sacks = t > FLOUR[0] ? ramp(t, FLOUR[0], FLOUR[2] + 0.3) : 0;
  const load = t < PILED ? 0 : t > FLOUR[0] ? 1 - sacks : clamp01(ramp(t, PILED, PILED + 1.6));
  const straining = (t > PULL[0] && t < PULL[0] + 1.5) || (t > PULL[1] && t < STILL + 1);
  const bennyIn = walker(t, [
    [PUSH_Q.start - 1, 1900],
    [PUSH_Q.start + 0.4, cx - 240],
  ]);
  const pushing = t > PUSHED[0] - 0.1;
  const atMill = t > MILL + 0.3;
  const lookRuby = t > LOOKED;
  const counting = t > COUNT[0] - 0.2 && t < ROLLED;

  const cast = stage(t, [
    [
      "RUBY",
      cx + 250,
      Y,
      {
        face: rolling || atMill ? 1 : -1,
        walk: rolling ? 1 : 0,
        phase: t * 12,
        lean: straining ? -18 + Math.sin(t * 30) * 2 : rolling ? 8 : 0,
        armR: straining || (counting && !rolling) ? 80 : rolling ? -40 : t > LEAVE.start + 0.2 ? 150 : undefined,
        armL: straining ? -80 : undefined,
        slant: straining ? -1 : 0,
        open: straining ? 0.4 : undefined,
        happy: (t > YES.start && t < YES.end + 0.3) || t > LEAVE.start,
        lookAt: counting ? "cam" : undefined,
      },
    ],
    [
      "DAISY",
      cx + 400,
      Y + 10,
      {
        face: rolling || atMill ? 1 : -1,
        walk: rolling ? 1 : 0,
        phase: t * 12 + 1,
        lean: pushing && !rolling && !atMill ? -14 : rolling ? 8 : 0,
        armR: pushing && !atMill ? (rolling ? -40 : 80) : undefined,
        lookAt: lookRuby ? "RUBY" : undefined,
        brow: t > BAKE.start && t < BAKE.end + 0.4 ? 1 : 0,
      },
    ],
    [
      "BENNY",
      t < PUSH_Q.start + 0.4 ? bennyIn.x : cx - 240,
      Y + 4,
      {
        face: 1,
        walk: t < PUSH_Q.start + 0.4 ? bennyIn.walk : rolling ? 1 : 0,
        phase: t * 10,
        armL: pushing && !atMill ? -82 : undefined,
        armR: pushing && !atMill ? 82 : undefined,
        lean: pushing && !atMill ? 16 : 0,
        lookAt: lookRuby ? "RUBY" : undefined,
        slant: pushing && !rolling && !atMill ? -0.8 : 0,
      },
    ],
    [
      "MILO",
      cx - 360,
      Y + 14,
      {
        face: 1,
        walk: rolling ? 1 : 0,
        phase: t * 13,
        armL: t > PUSHED[1] - 0.1 && !atMill ? -82 : undefined,
        armR: t > PUSHED[1] - 0.1 && !atMill ? 82 : undefined,
        lean: t > PUSHED[1] - 0.1 && !atMill ? 18 : 0,
        lookAt: lookRuby ? "RUBY" : undefined,
      },
    ],
    // the chicks ride on top of the load
    ["PIP", cx - 40, Y - 150 + (atMill && t > FLOUR[0] ? 70 : 0), { s: 0.8, face: 1, shadow: false, hop: rolling ? Math.abs(Math.sin(t * 9)) * 10 : 0, lookAt: lookRuby ? "RUBY" : undefined, armR: rolling ? 140 : undefined, z: Y + 50 }],
    ["POPPY", cx + 50, Y - 150 + (atMill && t > FLOUR[0] ? 70 : 0), { s: 0.8, face: 1, shadow: false, hop: rolling ? Math.abs(Math.sin(t * 9 + 1)) * 10 : 0, lookAt: lookRuby ? "RUBY" : undefined, armR: rolling ? 140 : undefined, z: Y + 51 }],
  ]);
  const ruby = cast[0];

  return (
    <>
      <Farm t={t} cam={cam} sky={SKY.day} field={NO_FIELD} mill={spin} sunX={1700}>
        {/* rope from the cart to Ruby and Daisy */}
        {t > PILED && (
          <path d={`M${cx + 200} ${Y - 36} Q${cx + 320} ${Y - (straining ? 60 : 30)} ${cx + 450} ${Y - 120}`} stroke="#b5651d" strokeWidth={6} fill="none" strokeLinecap="round" />
        )}
        <g transform={`translate(${cx} ${Y + 20})`}>
          <Cart wheel={wheel} load={load} sacks={sacks} />
        </g>
        {rolling && [0, 1, 2].map((i) => <Dust key={i} x={cx - 80 + i * 160} y={Y + 20} t={t} at={ROLLED + ((Math.floor((t - ROLLED) * 3) + i / 3) / 3)} s={0.5} />)}
        {/* flour sacks pop out of the windmill door */}
        {FLOUR.map((at, i) => {
          const s = pop(t, at, 0.4) * (1 - ramp(t, FLOUR[2] + 0.4, FLOUR[2] + 0.8));
          return s > 0.01 ? (
            <g key={i} transform={`translate(${SPOT.mill - 70 + i * 70} ${790}) scale(${s})`}>
              <FlourSack />
            </g>
          ) : null;
        })}
        {FLOUR.map((at, i) => (
          <Dust key={`f${i}`} x={SPOT.mill - 70 + i * 70} y={780} t={t} at={at} color="#ffffff" />
        ))}
        <Actors list={cast} t={t} />
        <Sweat x={ruby.x - 30} y={ruby.y - 260} t={t} on={straining ? 1 : 0} />
        <Question x={cx + 400} y={Y - 300} s={hold(t, W(83, "bake"), W(83, "bake") + 0.3, LOOKED + 0.4, LOOKED + 0.7)} t={t} />
        {[0, 1, 2].map((i) => (
          <Sparkle key={i} x={ruby.x + 90 + i * 40} y={ruby.y - 330 - (i % 2) * 40} s={window4(t, LEAVE.start + 0.3, LEAVE.start + 0.5, LEAVE.end + 0.6, LEAVE.end + 1) * 0.7} rot={t * 120} />
        ))}
      </Farm>
      {/* One… two… THREE! */}
      {counting && (
        <AbsoluteFill style={{ alignItems: "center", paddingTop: 60 + view.safeTop }}>
          <div style={{ display: "flex", gap: 36 }}>
            {COUNT.map((at, i) => {
              const done = t >= at;
              return (
                <div
                  key={i}
                  style={{
                    width: 150,
                    height: 150,
                    borderRadius: 75,
                    border: `8px solid ${OUT}`,
                    background: done ? ["#4fc3f7", "#7ed957", "#ff6f91"][i] : "#f1ece2",
                    color: done ? "#fff" : "#c9bfae",
                    fontFamily: FONT,
                    fontWeight: 800,
                    fontSize: 100,
                    lineHeight: "146px",
                    textAlign: "center",
                    transform: `scale(${done ? pop(t, at, 0.35) * (i === 2 ? 1.25 : 1) : 0.9})`,
                    ...ink(done ? 6 : 0),
                  }}
                >
                  {i + 1}
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}
    </>
  );
};
