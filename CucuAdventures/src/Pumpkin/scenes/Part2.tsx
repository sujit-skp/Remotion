import React from "react";
import { Bella, Flicker, Pumpkin, Roundy, Toby } from "../cast";
import { Cue, c, each } from "../cues";
import { Burst, Patch, Shot, TextBubble, Twinkle, at, camAt, patchRow } from "../kit";
import { P, bump, clamp01, ease, mix, ramp } from "../theme";
import { L, S, W, talk } from "../timing";
import { AutumnTree, Clouds, Fence, GardenDecor, Ground, Hills, House, LeafLitter, Sky, Vines } from "../world";

// Part 2 (~1:40 – 2:55): evening glow practice. Bella's lesson, Roundy's giggle-glow lights the whole garden,
// Toby counts "1, 2, 3… GLOW!" in his corner and nothing happens; Flicker comforts him; night falls.

export const T_I = L(11).start - 0.14;
export const T_J = L(12).start - 0.2;
export const T_K = L(15).start - 0.15;
export const T_L = L(17).start - 0.2;
export const T_M = L(19).start - 0.2;

const BELLA_AT: [number, number] = [700, 1000];
const ROUNDY_AT: [number, number] = [1130, 1012];
const TOBY_AT: [number, number] = [1750, 1012];
// the little pumpkins in Bella's class
const CLASS = [
  { x: 960, y: 1030, s: 0.48, col: P.patchB, seed: 91 },
  { x: 1300, y: 1024, s: 0.5, col: P.patchA, seed: 92 },
  { x: 1440, y: 1030, s: 0.44, col: P.patchB, seed: 93 },
  { x: 430, y: 1030, s: 0.5, col: P.patchA, seed: 94 },
  { x: 300, y: 1020, s: 0.46, col: P.patchB, seed: 95 },
];
const BACK = patchRow(860, 140, 1460, 0.5, 3);

// The evening sky turns to night as `night` goes 0 → 1
const EveningBg: React.FC<{ t: number; night: number }> = ({ t, night }) => (
  <g>
    <Sky sky="dusk" t={t} sunX={1500} sunY={300} />
    {night > 0 && <g opacity={night}><Sky sky="night" t={t} sunX={1550} sunY={170} /></g>}
    <Clouds sky="dusk" t={t} list={[[340, 170, 0.8], [980, 120, 0.7]]} />
    <Hills sky="dusk" horizon={620} />
    <AutumnTree x={120} y={650} s={0.75} palette={0} t={t} />
    <House x={420} y={650} s={0.7} wall={P.wallD} roof={P.roofB} lit={0.6} />
    <House x={1240} y={645} s={0.68} wall={P.wallA} roof={P.roofC} lit={0.6} tall={1.15} />
    <AutumnTree x={1560} y={650} s={0.8} palette={1} t={t} />
  </g>
);

const Garden: React.FC<{ t: number; glowAll: (x: number) => number; classMood: "smile" | "happy" | "laugh" | "wow"; jig: number }> = ({ t, glowAll, classMood, jig }) => (
  <g>
    <Ground sky="dusk" y={760} />
    <Fence x0={-20} x1={2420} y={800} />
    <GardenDecor t={t} fenceY={800} bushes={[60, 330, 620, 900, 1180, 1520, 1990, 2250]} />
    <Vines y={880} />
    <Vines y={1040} />
    <LeafLitter y0={1045} y1={1075} n={10} seed={8} />
    <GardenDecor t={t} fenceY={800} flowers={[[160, 1066], [560, 1068], [860, 1066], [1050, 1068], [1220, 1066], [1370, 1068], [1580, 1066], [1920, 1066], [2100, 1068], [200, 945, 1], [1540, 905, 1], [1960, 880, 1], [2150, 960, 1]]} />
    <Patch t={t} spots={BACK} glow={(_, p) => glowAll(p.x)} mood={() => (classMood === "wow" ? "wow" : classMood === "laugh" ? "laugh" : "happy")} hop={(i) => jig * Math.abs(Math.sin(t * 9 + i))} />
    {CLASS.map((p, i) => (
      <g key={i}>{at(p.x, p.y - jig * Math.abs(Math.sin(t * 9 + i * 1.3)) * 18, <Pumpkin t={t + i} s={p.s} col={p.col} seed={p.seed} mood={classMood} glow={glowAll(p.x)} look={[-0.6, -0.2]} leaves="tiny" />)}</g>
    ))}
  </g>
);

// One continuous evening in the garden, cut into four camera set-ups (I–L) and Flicker's visit (M)
const Practice: React.FC<{ t: number }> = ({ t }) => {
  const puff = W(12, "Puff");
  const wig = W(12, "wiggle");
  const sq = W(12, "squeeze");
  const bellaGlow = L(13).start;
  const wow = L(14).start;
  const rTurn = W(15, "turn");
  const rWig = W(15, "Wiggle");
  const rGlow = W(15, "GLOW");
  const one = W(16, "One");
  const suns = W(16, "suns");
  // whole garden lights up one by one, left to right (Toby's corner stays dark)
  const glowAll = (x: number) => ramp(t, one + (x / 1500) * 2.4, one + 0.4 + (x / 1500) * 2.4);
  const bG = Math.max(ramp(t, bellaGlow, bellaGlow + 0.5), 0);
  const rG = ramp(t, rGlow, rGlow + 0.4);

  // Bella's lesson
  const bMood = t > bellaGlow ? "happy" : t > sq ? "sleep" : talk("BELLA", t) > 0 ? "smile" : "happy";
  const bSquash = t > puff && t < bellaGlow ? 0.25 : -bump(t, bellaGlow, bellaGlow + 0.5) * 0.3;
  // Roundy's turn
  const rHop = bump(t, rTurn - 0.1, rTurn + 0.4);
  const rMood = t > rGlow ? "laugh" : talk("ROUNDY", t) > 0 ? "smile" : "happy";
  const jig = t > W(16, "giggled", 0) && t < suns + 1.2 ? 0.6 : bump(t, wow, wow + 0.6) * 0.8;
  const classMood = t > L(16).start ? "laugh" : t > wow - 0.1 && t < wow + 1.2 ? "wow" : "happy";

  // Toby's try
  const cOne = W(17, "One");
  const cGlow = W(17, "GLOW");
  const squeezed = W(18, "squeezed");
  const tongue = W(18, "tongue");
  const nothing = W(18, "nothing", 0);
  const trying = (t > cOne - 0.2 && t < cGlow + 0.6) || (t > squeezed && t < nothing - 0.3);
  const tMood = t > nothing - 0.3 ? (t > L(19).start + 0.6 && t < L(20).start ? "smile" : "sad") : trying ? "sleep" : t > L(17).start ? "think" : "smile";
  const tShake = trying ? Math.sin(t * 38) * 3 : 0;
  const tWiggle = t > W(18, "wiggled") && t < W(18, "shook") ? 1 : trying ? 0.5 : 0;

  // Flicker comes back and lands on Toby's head
  const land = L(19).start + 0.9;
  const fly = ease(ramp(t, T_M, land));
  const fx = mix(1450, TOBY_AT[0] + 48, fly);
  const fy = mix(700, 812, fly) - Math.sin(fly * Math.PI) * 60 + (fly < 1 ? Math.sin(t * 6) * 8 : 0);

  const night = ramp(t, L(21).start, L(21).end);
  const cam = camAt(t, [
    [T_I, 960, 640, 1.0],
    [T_J, 960, 640, 1.0],
    [T_J + 1.2, 760, 840, 1.55],
    [bellaGlow + 0.2, 760, 840, 1.55],
    [bellaGlow + 1.0, 820, 820, 1.35],
    [T_K, 900, 820, 1.35],
    [T_K + 1.0, 1080, 860, 1.75], // right edge x ≈ 1629: Toby (from x 1644) stays fully out
    [L(16).start, 1080, 860, 1.75],
    [L(16).start + 1.8, 960, 660, 1.02],
    [T_L - 0.4, 960, 660, 1.02],
    [T_L + 1.2, 1700, 880, 1.9],
    [L(18).end, 1720, 890, 2.1],
    [L(20).end, 1730, 890, 2.15],
    [L(21).end, 1500, 700, 1.25],
  ]);
  const flickerOn = t > T_M - 0.1;
  return (
    <Shot
      cam={cam}
      bg={<EveningBg t={t} night={night} />}
      world={
        <g>
          <Garden t={t} glowAll={glowAll} classMood={classMood} jig={jig} />
          {at(BELLA_AT[0], BELLA_AT[1] - bump(t, bellaGlow, bellaGlow + 0.5) * 30, <Bella t={t} s={0.95} mood={bMood} talk={talk("BELLA", t)} glow={Math.max(bG, glowAll(BELLA_AT[0]))} squash={bSquash} wiggle={t > wig && t < sq ? 1 : 0} look={[0.6, 0.2]} />)}
          {at(ROUNDY_AT[0], ROUNDY_AT[1] - rHop * 40 - (t > rGlow && t < L(16).start ? Math.abs(Math.sin(t * 10)) * 10 : 0), <Roundy t={t} s={0.72} mood={rMood} talk={talk("ROUNDY", t)} glow={Math.max(rG, glowAll(ROUNDY_AT[0]))} wiggle={t > rWig && t < rGlow ? 1 : 0} squash={-rHop * 0.3} look={[-0.6, 0]} />)}
          <Burst t={t} at={bellaGlow + 0.1} x={BELLA_AT[0]} y={BELLA_AT[1] - 170} r={190} n={10} dur={1.4} />
          <Burst t={t} at={rGlow + 0.05} x={ROUNDY_AT[0]} y={ROUNDY_AT[1] - 130} r={140} n={8} dur={1.2} />
          <Burst t={t} at={suns - 0.3} x={700} y={860} r={520} n={14} dur={1.6} />
          {/* Toby in his corner */}
          {at(TOBY_AT[0] + tShake, TOBY_AT[1], <Toby t={t} s={1.15} mood={tMood} squash={trying ? 0.42 : t > nothing ? 0.1 : 0} tongue={t > tongue && t < nothing - 0.3} wiggle={tWiggle} look={t < T_L ? [-0.8, -0.1] : flickerOn && t < L(21).start ? [0.3, -0.9] : [0, 0.6]} />)}
          {trying &&
            [-1, 1].map((k) => (
              <path key={k} d={`M ${TOBY_AT[0] + k * 92} ${TOBY_AT[1] - 120} l ${k * 18} -10 M ${TOBY_AT[0] + k * 96} ${TOBY_AT[1] - 96} l ${k * 22} 0 M ${TOBY_AT[0] + k * 92} ${TOBY_AT[1] - 72} l ${k * 18} 10`} stroke="#ff8a1f" strokeWidth={4} strokeLinecap="round" />
            ))}
          {flickerOn && at(fx, fy, <Flicker t={t} s={0.6} face={fly < 1 ? 1 : -1} talk={talk("FLICKER", t)} mood={talk("FLICKER", t) > 0 ? "smile" : "happy"} />)}
          {/* the first star of the night, a hint of tomorrow's adventure */}
          {night > 0.2 && <Twinkle x={1560} y={360} r={22 + Math.sin(t * 5) * 6} o={night} rot={t * 30} col="#ffe25a" />}
        </g>
      }
      screen={
        <g>
          {/* Toby's count: 1 … 2 … 3 … GLOW! */}
          {t > cOne - 0.1 && t < cGlow + 1.4 && (
            <g>
              <TextBubble x={700} y={170} w={150} h={150} text="1" size={120} pop={ramp(t, cOne, cOne + 0.3)} col="#ff8a1f" />
              <TextBubble x={900} y={170} w={150} h={150} text="2" size={120} pop={ramp(t, W(17, "two"), W(17, "two") + 0.3)} col="#8f4fe0" />
              <TextBubble x={1100} y={170} w={150} h={150} text="3" size={120} pop={ramp(t, W(17, "three"), W(17, "three") + 0.3)} col="#3ec98a" />
              <TextBubble x={1360} y={170} w={300} h={150} text="GLOW!" size={96} pop={ramp(t, cGlow, cGlow + 0.3)} col="#ff8a1f" />
            </g>
          )}
          {t > nothing - 0.2 && t < nothing + 2.4 && <TextBubble x={960} y={170} w={240} h={130} text="…" size={110} pop={clamp01((t - nothing + 0.2) / 0.3) * (1 - ramp(t, nothing + 2.0, nothing + 2.4))} col="#8f4fe0" />}
        </g>
      }
    />
  );
};

export const PART2_SHOTS: [number, React.FC<{ t: number }>][] = [[T_I, Practice]];
export const PART2_END = S(3).start;

export const PART2_CUES: Cue[] = [
  c(T_I, "whoosh-soft", 1, 0.6),
  c(T_I + 0.3, "crickets", 6, 0.25),
  c(W(12, "Puff"), "pop-small", 0.6, 0.7),
  c(W(12, "wiggle"), "boing", 0.6, 0.4),
  c(W(12, "squeeze"), "squeak", 0.8, 0.4),
  c(L(13).start, "heavenly-shimmer", 3, 0.8),
  c(L(13).start + 0.05, "pop", 1, 0.8),
  c(L(14).start, "pop-small", 0.6, 0.7),
  c(W(15, "turn"), "boing", 0.7, 0.5),
  c(W(15, "Wiggle"), "pop-small-synth", 0.5, 0.6),
  c(W(15, "giggle"), "pop-small-synth1", 0.5, 0.6),
  c(W(15, "GLOW"), "sparkle-synth", 1.5, 0.7),
  c(W(15, "GLOW") + 0.05, "pop", 1, 0.8),
  ...each([0, 0.6, 1.2, 1.8, 2.4].map((d) => W(16, "One") + d), "pop-small", 0.6, 0.55),
  c(W(16, "suns") - 0.3, "heavenly-shimmer1", 3, 0.7),
  c(W(17, "One"), "pop-synth", 0.8, 0.8),
  c(W(17, "two"), "pop-synth1", 0.8, 0.8),
  c(W(17, "three"), "pop-synth2", 0.8, 0.8),
  c(W(17, "GLOW"), "ding", 1.2, 0.6),
  c(W(18, "squeezed"), "squeak", 0.8, 0.45),
  c(W(18, "wiggled"), "pop-small", 0.5, 0.6),
  c(W(18, "shook"), "boing", 0.6, 0.4),
  c(W(18, "tongue"), "pop-small-synth2", 0.5, 0.6),
  c(W(18, "nothing", 0), "crickets", 3, 0.5),
  c(T_M, "whoosh-soft", 1, 0.5),
  c(L(19).start + 0.9, "pop-small", 0.8, 0.7),
  c(W(19, "special"), "sparkle-synth", 1.5, 0.5),
  c(L(21).start + 0.4, "whoosh-soft-synth", 2, 0.4),
  c(W(21, "adventure"), "heavenly-shimmer2", 3, 0.6),
];
