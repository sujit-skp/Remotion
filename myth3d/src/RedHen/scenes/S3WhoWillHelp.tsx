import React from "react";
import { Sparkle } from "../../GaneshRace/shapes";
import { Blanket, Bubble, Butterfly, FlourSack, Loaf, NameTag, Pillow, SeedHeap, Sheaf, Steam, Thought, Zzz } from "../props";
import { Actor, ActorView, Actors, Cam, camAt, drift, stage, walker } from "../stage";
import { OUT, Pt, bump, clamp01, hold, mix, pop, ramp, window4 } from "../theme";
import { L, W } from "../timing";
import { SKY } from "../world";
import { Farm, NO_FIELD, SceneProps } from "./sets";

// 3. Who Will Help? — meet Benny, Daisy and Milo; the bread dream; "Not me!" ×3; "Then I'll do it myself."
const START = L(18, "NARRATOR").start;
const BENNY_T = W(18, "Benny");
const DAISY_T = L(20, "NARRATOR").start;
const MILO_T = L(22, "NARRATOR").start;
const POUNCE = W(23, "got");
const GATHER = L(24, "RUBY").start;
const DREAM = L(25, "NARRATOR");
const ASK = L(26, "RUBY").start;
const B_NOT = L(27, "BENNY");
const NAP = L(29, "BENNY").start;
const D_NOT = L(30, "DAISY");
const NEVER = W(30, "Never");
const M_NOT = L(31, "MILO");
const M_RUN = W(31, "This");
const LOOK = L(32, "NARRATOR");
const SMILE = W(32, "smiled");
const MYSELF = L(33, "RUBY");

const DAISY_SOLO: Pt = [3020, 846];
const G = { ruby: 2640, pip: 2520, poppy: 2440, milo: 2830, benny: 3010, daisy: 3190 };
const GY = 965;

const CAM: [number, Cam][] = [
  [START - 1, { x: 2150, y: 760, z: 1.3 }],
  [START + 0.5, { x: 2250, y: 760, z: 1.3 }],
  [BENNY_T - 0.2, { x: 2700, y: 760, z: 1.3 }],
  [BENNY_T - 0.2, { x: 3820, y: 800, z: 1.55 }],
  [DAISY_T - 0.3, { x: 3840, y: 810, z: 1.6 }],
  [DAISY_T - 0.3, { x: 3080, y: 760, z: 1.7 }],
  [MILO_T - 0.3, { x: 3100, y: 770, z: 1.75 }],
  [MILO_T - 0.3, { x: 2520, y: 780, z: 1.45 }],
  [GATHER - 0.15, { x: 2560, y: 760, z: 1.5 }],
  [GATHER - 0.15, { x: 2790, y: 720, z: 1.15 }],
  [W(24, "grow"), { x: 2790, y: 640, z: 1.02 }],
  [DREAM.start + 1, { x: 2800, y: 600, z: 0.95 }],
  [W(25, "Benny") - 0.2, { x: 2820, y: 620, z: 0.97 }],
  [W(25, "Benny") + 0.4, { x: 3000, y: 780, z: 1.8 }],
  [ASK - 0.1, { x: 3000, y: 780, z: 1.8 }],
  [ASK + 0.4, { x: 2640, y: 760, z: 1.5 }],
  [B_NOT.start, { x: 2700, y: 760, z: 1.4 }],
  [B_NOT.start + 0.4, { x: 3000, y: 780, z: 1.6 }],
  [L(28).start, { x: 2830, y: 760, z: 1.25 }],
  [D_NOT.start - 0.2, { x: 2850, y: 760, z: 1.25 }],
  [D_NOT.start + 0.3, { x: 3150, y: 760, z: 1.6 }],
  [M_NOT.start - 0.2, { x: 3100, y: 760, z: 1.55 }],
  [M_NOT.start + 0.3, { x: 2850, y: 760, z: 1.5 }],
  [LOOK.start, { x: 2800, y: 760, z: 1.3 }],
  [LOOK.start + 1.2, { x: 2660, y: 760, z: 2.1 }],
  [MYSELF.end + 1, { x: 2650, y: 740, z: 2.15 }],
];

// The butterfly loops near the fence, then leads Milo away
const fly = (t: number): Pt => {
  if (t < M_RUN) {
    const a = t * 1.7;
    return [2560 + Math.sin(a) * 160, 760 + Math.sin(a * 2.3) * 50 - (t > POUNCE && t < POUNCE + 1 ? (t - POUNCE) * 120 : 0)];
  }
  const u = t - M_RUN;
  return [2860 + u * 300, 800 + Math.sin(u * 5) * 40 - u * 30];
};

export const S3WhoWillHelp: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CAM), t);
  const gathered = t >= GATHER - 0.15;
  const fb = fly(t);
  const dreamS = hold(t, DREAM.start - 0.1, DREAM.start + 0.5, ASK - 0.6, ASK - 0.1);
  const recipe = hold(t, W(24, "plant") - 0.2, W(24, "plant") + 0.2, DREAM.start - 0.3, DREAM.start + 0.1);
  const rubyW = walker(t, [
    [START + 0.2, 2150],
    [START + 2.4, 2720],
  ]);

  // ---------- solo shots (before the gathering)
  let list: Actor[] = [];
  if (!gathered) {
    const miloX = t < POUNCE ? fb[0] - 160 + Math.sin(t * 3) * 20 : fb[0] - 140;
    list = stage(t, [
      ["RUBY", rubyW.x, 940, { face: 1, walk: rubyW.walk, phase: t * 13, holdR: <SeedHeap s={0.8} glow={0.5} />, armR: 50 }],
      ["BENNY", 3800, 975, { lie: 1, open: 0, expr: "o", shadow: false, z: 975 }],
      [
        "DAISY",
        DAISY_SOLO[0],
        DAISY_SOLO[1],
        {
          lookAt: { at: [DAISY_SOLO[0] + 120, DAISY_SOLO[1] + 140] },
          armR: t > L(21).start ? 130 + Math.sin(t * 3) * 8 : 40,
          tilt: Math.sin(t * 1.5) * 6,
          happy: t > W(21, "fabulous") && t < L(21).end + 0.3,
        },
      ],
      [
        "MILO",
        miloX,
        960,
        {
          face: 1,
          lookAt: { at: fb },
          hop: t > POUNCE - 0.1 && t < POUNCE + 0.7 ? bump(t, POUNCE - 0.1, POUNCE + 0.7) * 150 : Math.abs(Math.sin(t * 5)) * 20,
          armL: t > POUNCE - 0.1 && t < POUNCE + 0.7 ? -150 : -40,
          armR: t > POUNCE - 0.1 && t < POUNCE + 0.7 ? 160 : 60,
          walk: 0.5,
          phase: t * 10,
          wide: t > POUNCE + 0.6 && t < L(24).start ? 1 : 0,
        },
      ],
    ]);
  } else {
    // ---------- the gathering
    const bennyLie = ramp(t, NAP - 0.1, NAP + 0.5);
    const daisyAway = t > NEVER - 0.2;
    const miloW = walker(t, [
      [M_RUN, G.milo],
      [M_RUN + 3, G.milo + 1100],
    ]);
    const look = t > LOOK.start && t < MYSELF.start;
    const dreaming = dreamS > 0.3;
    list = stage(t, [
      [
        "RUBY",
        G.ruby,
        GY,
        {
          face: 1,
          holdR: <SeedHeap s={0.9} glow={0.6} />,
          armR: t < W(24, "Look") + 2 ? mix(40, 150, hold(t, W(24, "Look"), W(24, "Look") + 0.3, W(24, "If"), W(24, "If") + 0.4)) : look ? 70 : undefined,
          lookAt: dreaming ? [0.4, -1] : look ? [0.6, 0.6] : undefined,
          happy: dreaming || t > SMILE,
          slant: look && t < SMILE ? 0.8 : t > MYSELF.start ? -0.7 : 0,
          expr: look && t < SMILE ? "sad" : undefined,
          armL: t > MYSELF.start ? mix(12, 120, ramp(t, MYSELF.start, MYSELF.start + 0.3)) : undefined,
          hop: bump(t, W(33, "myself"), W(33, "myself") + 0.4) * 24,
        },
      ],
      ["PIP", G.pip, GY + 20, { face: 1, lookAt: dreaming ? [0.5, -1] : undefined, happy: dreaming }],
      ["POPPY", G.poppy, GY + 26, { face: 1, lookAt: dreaming ? [0.5, -1] : undefined, happy: dreaming }],
      [
        "MILO",
        miloW.x,
        GY - 5,
        {
          face: t > M_RUN ? 1 : -1,
          walk: miloW.walk,
          phase: t * 14,
          lookAt: dreaming ? [-0.3, -1] : t > M_RUN ? { at: fb } : undefined,
          happy: dreaming,
          hop: t > M_RUN ? Math.abs(Math.sin(t * 7)) * 30 : 0,
        },
      ],
      [
        "BENNY",
        G.benny,
        GY + 10,
        {
          face: -1,
          lie: bennyLie,
          open: bennyLie > 0.5 ? 0 : undefined,
          lookAt: dreaming ? [0.2, -1] : undefined,
          happy: dreaming && t < W(25, "Benny"),
          expr: t > W(25, "licked") && t < ASK ? "grin" : undefined,
          shadow: bennyLie < 0.5,
        },
      ],
      [
        "DAISY",
        G.daisy,
        GY,
        {
          face: daisyAway ? 1 : -1,
          lookAt: dreaming ? [-0.2, -1] : daisyAway ? [0.4, -0.8] : undefined,
          happy: dreaming,
          tilt: daisyAway ? -16 : 0,
          armR: t > W(30, "feathers") - 0.3 && t < NEVER ? 140 : undefined,
        },
      ],
    ]);
  }

  const benny = list.find((a) => a.name === "BENNY");
  const daisy = list.find((a) => a.name === "DAISY");
  const tongue = window4(t, W(25, "licked"), W(25, "licked") + 0.15, W(25, "lips") + 0.5, ASK);

  return (
    <Farm t={t} cam={cam} sky={SKY.day} field={NO_FIELD}>
      {/* Benny's blanket + pillow */}
      {!gathered && (
        <g>
          <g transform="translate(3800 990)">
            <Blanket w={300} />
          </g>
          <g transform="translate(3690 948)">
            <Pillow />
          </g>
        </g>
      )}
      {gathered && benny && benny.pose.lie > 0.05 && (
        <g transform={`translate(${G.benny - 110} ${GY - 40})`} opacity={clamp01(benny.pose.lie * 2)}>
          <Pillow />
        </g>
      )}
      {/* Daisy's reflection in the pond */}
      {!gathered && daisy && (
        <g clipPath="url(#pondClip)" opacity={0.45}>
          <g transform={`translate(0 ${DAISY_SOLO[1] * 2 + 4}) scale(1 -1)`}>
            <ActorView a={{ ...daisy, shadow: false }} t={t} />
          </g>
        </g>
      )}
      <Actors list={list} t={t} />
      {!gathered && <Zzz x={3700} y={880} t={t} on={1} />}
      {gathered && benny && <Zzz x={G.benny - 120} y={GY - 120} t={t} on={ramp(t, NAP + 0.4, NAP + 0.8)} />}
      {/* Benny licks his lips */}
      {tongue > 0.01 && benny && (
        <ellipse cx={benny.x + (-20 + Math.sin(t * 12) * 8) * benny.s} cy={benny.y - 152 * benny.s} rx={12 * tongue} ry={8 * tongue} fill="#ff7088" stroke={OUT} strokeWidth={3} />
      )}
      {(gathered ? t < M_RUN + 3 : true) && (
        <g transform={`translate(${fb[0]} ${fb[1]})`}>
          <Butterfly t={t} s={0.9} />
        </g>
      )}
      {/* Daisy's sparkles */}
      {!gathered &&
        [0, 1, 2].map((i) => {
          const a = t * 2 + (i * Math.PI * 2) / 3;
          return <Sparkle key={i} x={DAISY_SOLO[0] + 20 + Math.cos(a) * 90} y={DAISY_SOLO[1] - 180 + Math.sin(a) * 50} s={window4(t, W(21, "fabulous"), W(21, "fabulous") + 0.3, L(21).end + 0.3, L(21).end + 0.8) * 0.7} rot={t * 90} />;
        })}

      {/* Name tags */}
      <NameTag x={3800} y={760} s={hold(t, BENNY_T, BENNY_T + 0.3, L(19).start + 1.5, L(19).start + 1.8)} text="Benny" color="#ffb3c6" />
      <NameTag x={DAISY_SOLO[0]} y={DAISY_SOLO[1] - 300} s={hold(t, W(20, "Daisy"), W(20, "Daisy") + 0.3, L(21).start + 1, L(21).start + 1.3)} text="Daisy" color="#ffffff" />
      <NameTag x={2560} y={680} s={hold(t, W(22, "Milo"), W(22, "Milo") + 0.3, L(23).start, L(23).start + 0.3)} text="Milo" color="#ffb066" />

      {/* Ruby's recipe: seeds → wheat → flour → bread */}
      <Thought x={2780} y={410} s={recipe} w={760} h={210} tx={G.ruby + 30} ty={GY - 300}>
        {[
          { at: W(24, "seeds"), x: -270, node: <SeedHeap s={1.3} /> },
          { at: W(24, "wheat"), x: -90, node: <Sheaf s={0.85} /> },
          { at: W(24, "flour"), x: 90, node: <FlourSack s={0.85} /> },
          { at: W(24, "bread"), x: 270, node: <Loaf s={0.42} /> },
        ].map((it, i) => (
          <g key={i}>
            {i > 0 && <path d={`M${it.x - 120} 0 L${it.x - 66} 0 M${it.x - 82} -12 L${it.x - 66} 0 L${it.x - 82} 12`} stroke={OUT} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={pop(t, it.at - 0.1, 0.3)} />}
            <g transform={`translate(${it.x} ${i === 1 || i === 2 ? 50 : i === 3 ? 30 : 0}) scale(${pop(t, it.at - 0.05, 0.4)})`}>{it.node}</g>
          </g>
        ))}
      </Thought>

      {/* The dream: a giant loaf */}
      <Thought x={2800} y={380} s={dreamS} w={820} h={420} tx={2800} ty={GY - 320}>
        <g transform={`translate(0 120) scale(${0.95 + bump(t, W(25, "Crunchy"), W(25, "Crunchy") + 0.4) * 0.12})`}>
          <Loaf s={1.05} glow={0.8} t={t} steam={ramp(t, W(25, "Steaming") - 0.2, W(25, "Steaming") + 0.3)} />
        </g>
        {t > W(25, "Steaming") && <Steam x={0} y={-60} t={t} s={1.4} opacity={0.8} />}
        {[0, 1, 2, 3, 4].map((i) => {
          const a = t * 1.6 + (i * Math.PI * 2) / 5;
          return <Sparkle key={i} x={Math.cos(a) * 280} y={20 + Math.sin(a) * 110} s={ramp(t, W(25, "Golden"), W(25, "Golden") + 0.4) * (0.7 + Math.sin(t * 6 + i) * 0.3)} rot={t * 90} />;
        })}
        {/* crunchy crumbs */}
        {new Array(8).fill(true).map((_, i) => {
          const u = ramp(t, W(25, "Crunchy"), W(25, "Crunchy") + 0.8);
          if (u <= 0 || u >= 1) return null;
          const a = -Math.PI * (0.15 + (i / 7) * 0.7);
          return <circle key={i} cx={Math.cos(a) * (120 + u * 160)} cy={60 + Math.sin(a) * (80 + u * 120) + u * u * 140} r={9} fill="#e9a03b" stroke={OUT} strokeWidth={3} opacity={1 - u} />;
        })}
      </Thought>

      {/* Not me! */}
      <Bubble x={G.benny + 40} y={GY - 360} s={hold(t, B_NOT.start, B_NOT.start + 0.25, L(28).start, L(28).start + 0.25)} text="NOT ME!" size={60} tail={-1} />
      <Bubble x={G.daisy + 40} y={GY - 360} s={hold(t, D_NOT.start, D_NOT.start + 0.25, W(30, "Dirt"), W(30, "Dirt") + 0.25)} text="NOT ME!" size={60} tail={-1} />
      <Bubble x={G.daisy - 10} y={GY - 380} s={hold(t, NEVER, NEVER + 0.25, M_NOT.start, M_NOT.start + 0.2)} text="NEVER!" size={60} tail={-1} ink="#7d3cff" />
      <Bubble x={G.milo + 30} y={GY - 360} s={hold(t, M_NOT.start, M_NOT.start + 0.25, M_RUN + 0.8, M_RUN + 1.1)} text="NOT ME!" size={60} tail={-1} />
      <Bubble x={G.benny + 60} y={GY - 300} s={hold(t, NAP, NAP + 0.25, D_NOT.start, D_NOT.start + 0.2)} text="NAPPING!" size={50} tail={-1} ink="#4a86e8" />
      {/* "Then I'll do it myself" sparkle */}
      {[0, 1, 2, 3].map((i) => (
        <Sparkle key={i} x={G.ruby - 90 + i * 60} y={GY - 300 - (i % 2) * 40} s={window4(t, W(33, "myself"), W(33, "myself") + 0.3, MYSELF.end + 0.8, MYSELF.end + 1.2) * 0.6} rot={t * 120} />
      ))}
    </Farm>
  );
};
