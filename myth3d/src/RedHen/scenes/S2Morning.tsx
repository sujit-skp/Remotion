import React from "react";
import { Bubble, Bulb, Burst as Stars, Dust, NameTag, SeedHeap, Thought } from "../props";
import { Sparkle } from "../../GaneshRace/shapes";
import { Actors, Cam, Opts, camAt, drift, stage } from "../stage";
import { OUT, Pt, bump, clamp01, easeOut, hold, mix, pop, qbez, ramp, window4 } from "../theme";
import { L, Name, W } from "../timing";
import { SKY } from "../world";
import { Farm, NO_FIELD, SceneProps } from "./sets";

// 2. Good Morning, Farm — the tour, Ruby and the chicks, scratching, the golden seeds
L(7, "NARRATOR");
const GM = L(8, "RUBY");
const TUMBLE = W(9, "tumbling");
const SCR = [W(12, "scratch", 0), W(12, "scratch", 1), W(12, "scratch", 2)];
const SCR_KIDS = [W(13, "scratch", 1), W(13, "scratch", 2), W(13, "scratch", 3)];
const HARD = W(14, "hard");
const SHINY = W(14, "shiny");
const BURIED = L(15, "NARRATOR").start;
const GOLDEN = W(15, "golden");
const EGGS = W(16, "eggs");
const RUBY17 = L(17, "RUBY");
const IDEA = W(17, "big");

const RX = 2150;
const RY = 930;
const SEEDS: Pt = [2280, 962];
const DOOR: Pt = [1900, 770];
const PIP_AT: Pt = [1960, 955];
const POPPY_AT: Pt = [2040, 975];

const CAM: [number, Cam][] = [
  [0, { x: 2200, y: 380, z: 0.62 }],
  [W(7, "farm"), { x: 2150, y: 560, z: 0.62 }],
  [W(7, "big"), { x: 2150, y: 560, z: 0.66 }],
  [W(7, "barn") + 0.2, { x: 1900, y: 560, z: 1.15 }],
  [W(7, "crooked"), { x: 1930, y: 570, z: 1.15 }],
  [W(7, "fence") + 0.1, { x: 2520, y: 700, z: 1.45 }],
  [W(7, "sparkly") - 0.1, { x: 2560, y: 700, z: 1.45 }],
  [W(7, "pond") + 0.2, { x: 3150, y: 790, z: 1.35 }],
  [W(7, "happiest") - 0.2, { x: 3140, y: 790, z: 1.35 }],
  [W(7, "hen") + 0.1, { x: 2080, y: 740, z: 1.3 }],
  [GM.start, { x: 2080, y: 730, z: 1.3 }],
  [W(8, "sunshine") + 0.3, { x: 2050, y: 640, z: 1.12 }],
  [W(8, "flowers") - 0.2, { x: 2080, y: 720, z: 1.3 }],
  [W(8, "Pip"), { x: 2050, y: 760, z: 1.45 }],
  [TUMBLE + 1.4, { x: 2080, y: 780, z: 1.5 }],
  [L(12).start, { x: 2100, y: 780, z: 1.45 }],
  [L(13).start, { x: 2100, y: 790, z: 1.6 }],
  [L(14).start, { x: 2120, y: 790, z: 1.6 }],
  [HARD, { x: 2200, y: 820, z: 1.9 }],
  [BURIED, { x: 2220, y: 840, z: 2.3 }],
  [GOLDEN + 0.6, { x: 2250, y: 860, z: 2.5 }],
  [L(16).start, { x: 2140, y: 800, z: 1.6 }],
  [RUBY17.start + 1, { x: 2130, y: 790, z: 1.6 }],
  [IDEA, { x: 2150, y: 720, z: 1.7 }],
];

// The chicks roll out of the barn door on a bouncy arc
const tumble = (t: number, to: Pt, delay: number) => {
  const u = ramp(t, TUMBLE + delay, TUMBLE + delay + 1.1);
  const p = qbez(DOOR, [mix(DOOR[0], to[0], 0.5), DOOR[1] - 120], to, easeOut(u));
  const bounce = bump(u, 0.75, 1) * 26;
  return { x: p[0], y: p[1] - bounce, spin: u > 0 && u < 1 ? u * 720 : 0, out: u > 0 };
};

export const S2Morning: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CAM), t);
  const pip = tumble(t, PIP_AT, 0);
  const poppy = tumble(t, POPPY_AT, 0.25);
  const door = hold(t, W(7, "happiest") - 0.6, W(7, "happiest"), TUMBLE + 1.6, TUMBLE + 2.2) + 0;
  const rubyIn = ramp(t, W(7, "happiest"), W(7, "happiest") + 0.9);
  const rubyPos = qbez(DOOR, [2060, 620], [RX, RY], easeOut(rubyIn));

  // Ruby's acting
  const sun = window4(t, W(8, "sunshine") - 0.4, W(8, "sunshine"), W(8, "flowers") - 0.6, W(8, "flowers") - 0.3);
  const flowers = window4(t, W(8, "flowers") - 0.3, W(8, "flowers"), W(8, "Good", 2) - 0.2, W(8, "Good", 2));
  const calling = t > W(8, "Good", 2) - 0.2 && t < L(10).start;
  const scratching = hold(t, SCR[0] - 0.1, SCR[0] + 0.1, HARD - 0.05, HARD) * 1;
  const kidsScratch = hold(t, SCR[0] + 0.3, SCR[0] + 0.5, HARD - 0.2, HARD) * 1;
  const frozen = t > HARD && t < SHINY + 0.4;
  const holding = t > W(17, "sweetheart") + 0.3;
  const facing = calling || (t > L(9).start && t < L(12).start) ? -1 : 1;

  const cast = stage(t, [
    [
      "RUBY",
      rubyIn < 1 ? rubyPos[0] : RX,
      rubyIn < 1 ? rubyPos[1] : RY,
      {
        face: facing,
        hop: rubyIn > 0 && rubyIn < 1 ? 0 : bump(t, W(7, "Ruby"), W(7, "Ruby") + 0.5) * 40,
        armL: mix(12, 150, sun) + (t > W(7, "Ruby") && t < W(7, "Ruby") + 1.2 ? 0 : 0),
        armR: mix(12, 150, sun) + (calling ? 90 : 0) + (t > W(7, "Ruby") && t < W(7, "Ruby") + 1.4 ? 120 + Math.sin(t * 14) * 20 : 0),
        lookAt: sun > 0.3 ? [0.6, -1] : flowers > 0.3 ? [0.7, 1] : frozen || (t > BURIED && t < L(16).start) ? { at: SEEDS } : t > W(13, "Can") && t < L(14).start ? "cam" : undefined,
        lean: flowers * 18 + (t > BURIED && t < L(16).start ? 14 : 0),
        scratch: scratching,
        phase: t * 7,
        wide: frozen ? 1 : t > GOLDEN && t < GOLDEN + 1.5 ? 0.7 : 0,
        expr: frozen ? "o" : undefined,
        holdR: holding ? <SeedHeap s={0.9} glow={0.6} n={5} /> : undefined,
        lie: 0,
      },
    ],
    ...(pip.out
      ? ([
          [
            "PIP",
            pip.x,
            pip.y,
            {
              lean: pip.spin,
              hop: L(10).start < t && t < L(10).end ? bump((t - L(10).start) % 1.4, 0, 0.5) * 34 : 0,
              scratch: kidsScratch,
              phase: t * 8 + 1,
              lookAt: t > W(13, "Can") && t < L(14).start ? "cam" : frozen || (t > BURIED && t < GOLDEN + 1) ? { at: SEEDS } : undefined,
            },
          ],
          [
            "POPPY",
            poppy.x,
            poppy.y,
            {
              lean: poppy.spin,
              hop: L(11).start < t && t < L(11).end ? bump(t, L(11).start, L(11).start + 0.5) * 40 : 0,
              scratch: kidsScratch,
              phase: t * 8 + 2.4,
              lookAt: t > W(13, "Can") && t < L(14).start ? "cam" : frozen || (t > BURIED && t < GOLDEN + 1) ? { at: SEEDS } : undefined,
              brow: t > L(16).start && t < L(16).end + 0.5 ? 1 : 0,
            },
          ],
        ] satisfies [Name, number, number, Opts][])
      : []),
  ]);

  const seedsShown = pop(t, BURIED, 0.5);
  const glint = window4(t, SHINY - 0.1, SHINY + 0.1, SHINY + 0.8, SHINY + 1.2);
  const allScr = [...SCR, ...SCR_KIDS];

  return (
    <Farm
      t={t}
      cam={cam}
      sky={SKY.day}
      field={NO_FIELD}
      door={door}
      sunX={1500}
      overlay={null}
    >
      {/* Sparkles over the pond */}
      {[0, 1, 2, 3, 4].map((i) => (
        <Sparkle key={i} x={2950 + i * 100} y={890 + (i % 2) * 20} s={window4(t, W(7, "sparkly") + i * 0.1, W(7, "sparkly") + 0.3 + i * 0.1, W(7, "happiest"), W(7, "happiest") + 0.3) * (0.7 + Math.sin(t * 8 + i) * 0.3)} rot={t * 90} />
      ))}
      {/* Seeds in the soil */}
      {seedsShown > 0.01 && !holding && (
        <g transform={`translate(${SEEDS[0]} ${SEEDS[1]})`}>
          <ellipse rx={50} ry={14} fill="#8a5a35" stroke={OUT} strokeWidth={4} opacity={seedsShown} />
          <g transform={`scale(${seedsShown})`}>
            <SeedHeap s={1} glow={t > GOLDEN ? 0.9 + Math.sin(t * 4) * 0.1 : 0.3} />
          </g>
        </g>
      )}
      {glint > 0 && <Sparkle x={SEEDS[0]} y={SEEDS[1] - 6} s={glint * 1.4} rot={t * 120} />}
      <Dust x={SEEDS[0]} y={SEEDS[1]} t={t} at={BURIED} s={0.9} color="#c49a6c" />
      {allScr.map((at, i) => (
        <Dust key={i} x={RX - 30} y={RY} t={t} at={at} s={0.6} color="#d9b98a" />
      ))}
      <Stars x={RX - 20} y={RY - 10} t={t} at={HARD} s={0.8} />
      <Actors list={cast} t={t} />
      {/* Name tags */}
      <NameTag x={RX} y={RY - 330} s={hold(t, W(7, "Ruby") - 0.1, W(7, "Ruby") + 0.25, GM.start + 1.2, GM.start + 1.5)} text="Ruby" />
      <NameTag x={PIP_AT[0]} y={PIP_AT[1] - 170} s={hold(t, L(10).start, L(10).start + 0.3, L(10).end + 0.6, L(10).end + 0.9)} text="Pip" color="#7fd3ff" />
      <NameTag x={POPPY_AT[0] + 40} y={POPPY_AT[1] - 170} s={hold(t, L(11).start, L(11).start + 0.3, L(12).start, L(12).start + 0.3)} text="Poppy" color="#ff9ec4" />
      {/* "Golden eggs?" */}
      <Thought x={POPPY_AT[0] + 150} y={POPPY_AT[1] - 260} s={hold(t, EGGS - 0.2, EGGS + 0.2, RUBY17.start + 0.6, RUBY17.start + 1)} w={170} h={140} tx={POPPY_AT[0] + 30} ty={POPPY_AT[1] - 120}>
        <ellipse rx={34} ry={44} fill="#ffd23f" stroke={OUT} strokeWidth={5} />
        <ellipse cx={-10} cy={-16} rx={9} ry={14} fill="#fff6c0" />
      </Thought>
      <Bubble x={PIP_AT[0] - 40} y={PIP_AT[1] - 230} s={hold(t, W(10, "hungry"), W(10, "hungry") + 0.2, L(11).end, L(11).end + 0.3)} text="HUNGRY!" size={48} tail={1} ink="#ff9f1a" />
      <Bulb x={RX + 30} y={RY - 360} t={t} at={IDEA} until={RUBY17.end + 0.6} />
      {/* When she lifts the seeds, a little sparkle ring */}
      {holding &&
        [0, 1, 2].map((i) => {
          const a = t * 2 + (i * Math.PI * 2) / 3;
          return <Sparkle key={i} x={RX + 70 + Math.cos(a) * 50} y={RY - 140 + Math.sin(a) * 30} s={clamp01(ramp(t, W(17, "sweetheart") + 0.3, W(17, "sweetheart") + 0.8)) * 0.5} rot={t * 90} />;
        })}
    </Farm>
  );
};
