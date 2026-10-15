import React from "react";
import { Bella, Flicker, Roundy, Toby } from "../../Pumpkin/cast";
import { Fence, Vines } from "../../Pumpkin/world";
import { Boo } from "../cast";
import { Cue, c, each } from "../cues";
import { Shot, TextBubble, at, camAt } from "../kit";
import { JoinBubble, Village } from "../sets";
import { B, bump, clamp01, ease, mix, ramp } from "../theme";
import { L, S, W, talk } from "../timing";
import { BGround, BHills, BSky, GhostWindmill, GlowShrooms, LightPool, NightBush, NightClouds, PuffTree } from "../world";

// Part 2 (~1:35 – 3:16): Boo floats down the hill to Toby, his evening nightlight; the Halloween-voice practice with
// Bella and Roundy; "1, 2, 3…" → "Meep!"; the owl; Flicker's comfort, Boo's worry, Toby's promise, and the open loop.
// Shots: I down the hill · J hello, Toby · K the practice · L count → meep · M the owl · N comfort + the loop

export const T_I = L(12).start - 0.2;
export const T_J = L(13).start - 0.15;
export const T_K = L(15).start - 0.15;
export const T_L = L(18).start - 0.15;
export const T_M = L(21).start - 0.15;
export const T_N = L(22).start - 0.15;

// ---------- I: Boo floats down Windmill Hill to the brightest spot in the village ----------

const I_MILL = { x: 330, y: 760, s: 0.5 };
const I_TOBY: [number, number] = [1700, 1010];
const ShotI: React.FC<{ t: number }> = ({ t }) => {
  const go = ease(ramp(t, W(12, "floated") - 0.2, W(12, "beside")));
  // he starts floating in the sky beside the windmill (never perched on it)
  const start: [number, number] = [I_MILL.x + 230, I_MILL.y - 330];
  const end: [number, number] = [I_TOBY[0] - 150, 990];
  const bx = mix(start[0], end[0], go);
  const by = mix(start[1], end[1], go) - Math.sin(go * Math.PI) * 140;
  const purple = ease(ramp(t, W(12, "sky") - 0.3, W(12, "purple") + 0.4));
  const toby = W(12, "Toby");
  const cam = camAt(t, [
    [T_I, 640, 520, 1.25],
    [W(12, "floated") - 0.2, 640, 520, 1.25],
    [W(12, "village") - 0.2, 1200, 760, 1.15],
    [W(12, "beside"), 1500, 860, 1.45],
    [T_J, 1560, 880, 1.6],
  ]);
  return (
    <Shot
      cam={cam}
      bg={
        <g>
          <BSky sky="moonlit" t={t} moonX={1640} moonY={170} />
          <g opacity={purple}>
            <BSky sky="twilight" t={t} moonX={1640} moonY={170} />
          </g>
          <BHills sky="twilight" horizon={640} />
          <Village y={690} lit={1} s={0.42} skip={[[200, 460]]} />
        </g>
      }
      world={
        <g>
          {/* the hill comes down from the windmill on the left to the patch on the right */}
          <path d="M -900 1500 L -900 760 Q 200 700 520 800 Q 900 900 1300 880 Q 2000 860 2900 880 L 2900 1500 Z" fill="#3fc29a" stroke="#2c8a6e" strokeWidth={2.6} />
          <GhostWindmill x={I_MILL.x} y={I_MILL.y} s={I_MILL.s} spin={45 + t * 4} t={t} />
          <PuffTree x={880} y={900} s={0.6} palette={0} t={t} />
          <NightBush x={1160} y={900} s={0.7} />
          <Fence x0={1250} x1={2400} y={900} col="#e6dcff" />
          <Vines y={960} x0={1250} x1={2400} />
          <GlowShrooms x={1350} y={1060} s={1} t={t} />
          <NightBush x={2050} y={990} s={0.8} col="#36c48f" berry="#ff6fae" />
          {at(I_TOBY[0], I_TOBY[1] - bump(t, toby, toby + 0.5) * 26, <Toby t={t} s={1} mood={t > toby ? "happy" : "smile"} glow={1} starLeaf look={[-0.7, -0.3]} />)}
          {go > 0 && go < 1 && [0, 1, 2].map((k) => <path key={k} d={`M ${bx - 90 - k * 26} ${by - 50 + k * 24} l -80 -${30 - k * 10}`} stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.55} />)}
          {at(bx, by, <Boo t={t} s={0.6} mood={go > 0.85 ? "happy" : "smile"} tilt={go > 0 && go < 1 ? 14 : 0} arms={go > 0 && go < 0.9 ? "up" : "down"} look={[0.8, 0.2]} />)}
        </g>
      }
    />
  );
};

// ---------- the evening patch (J–N) ----------

const PATCH_TOBY: [number, number] = [1120, 1000];
const PATCH_BOO: [number, number] = [930, 980];
const BELLA_AT: [number, number] = [430, 1010];
const ROUNDY_AT: [number, number] = [1560, 1000];

const EveningBg: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <BSky sky="twilight" t={t} moonX={1650} moonY={150} />
    <NightClouds t={t} list={[[360, 140, 0.8], [1100, 100, 0.6]]} col="#c9a8ff" />
    <BHills sky="twilight" horizon={600} />
    <Village y={620} lit={1} s={0.45} />
  </g>
);

const EveningGround: React.FC<{ t: number; owlTree?: boolean }> = ({ t, owlTree = false }) => (
  <g>
    <BGround sky="twilight" y={740} />
    <Fence x0={-400} x1={2400} y={790} col="#e6dcff" />
    <Vines y={840} x0={-400} x1={2300} />
    <NightBush x={120} y={880} s={0.8} />
    <NightBush x={-280} y={1000} s={0.9} col="#36c48f" berry="#ff6fae" />
    <NightBush x={2160} y={900} s={0.9} />
    <GlowShrooms x={1840} y={900} s={1} t={t} col="#7fe8ff" />
    <GlowShrooms x={720} y={1080} s={0.9} t={t} />
    <GlowShrooms x={-40} y={1080} s={0.9} t={t} col="#ffcf2e" />
    {owlTree && <PuffTree x={1880} y={760} s={0.55} palette={2} t={t} />}
  </g>
);

// J: "Hello, Boo! Ready for your evening nightlight?" — "Oh, yes please, Toby! Your golden glow makes the shadows go away."
const ShotJ: React.FC<{ t: number }> = ({ t }) => {
  const hug = ease(ramp(t, W(14, "please") - 0.3, W(14, "please") + 0.3));
    const cam = camAt(t, [
    [T_J, 1030, 860, 1.9],
    [W(14, "glow") - 0.2, 1040, 860, 1.9],
    [T_K, 1000, 760, 1.45],
  ]);
  return (
    <Shot
      cam={cam}
      bg={<EveningBg t={t} />}
      world={
        <g>
          <EveningGround t={t} />
          <LightPool x={PATCH_TOBY[0]} y={PATCH_TOBY[1] - 80} r={260 + bump(t, W(14, "glow"), W(14, "away") + 0.6) * 90} ground={PATCH_TOBY[1]} />
          {at(PATCH_TOBY[0], PATCH_TOBY[1] - bump(t, W(13, "Boo"), W(13, "Boo") + 0.45) * 24, <Toby t={t} s={1} mood={talk("TOBY", t) > 0 ? "smile" : "happy"} talk={talk("TOBY", t)} glow={1 + bump(t, W(14, "glow"), W(14, "away") + 0.6) * 0.5} starLeaf look={[-0.8, -0.2]} />)}
          {at(mix(PATCH_BOO[0] - 40, PATCH_BOO[0] + 55, hug), PATCH_BOO[1], <Boo t={t} s={0.66} mood={talk("BOO", t) > 0 ? "smile" : "happy"} talk={talk("BOO", t)} blush={hug * 0.5} arms={hug > 0.5 ? "hug" : "wave"} look={[0.8, -0.1]} />)}
        </g>
      }
    />
  );
};

// K: the Halloween-voice practice: Bella shows how ("wave your little ghost arms"), Roundy shows off ("Wiggle, giggle… boo!")
const ShotK: React.FC<{ t: number }> = ({ t }) => {
  const bellaT = talk("BELLA", t);
  const roundyT = talk("ROUNDY", t);
  const roundyBoo = W(17, "boo");
  const wave = bump(t, W(16, "wave") - 0.1, W(16, "arms") + 0.8);
  const cam = camAt(t, [
    [T_K, 980, 780, 1.3],
    [W(15, "voice"), 1000, 790, 1.35],
    [L(16).start - 0.1, 700, 800, 1.4],
    [L(16).end, 700, 800, 1.4],
    [L(17).start + 0.2, 1270, 800, 1.4],
    [T_L, 1270, 800, 1.4],
  ]);
  return (
    <Shot
      cam={cam}
      bg={<EveningBg t={t} />}
      world={
        <g>
          <EveningGround t={t} />
          {at(BELLA_AT[0], BELLA_AT[1] - bump(t, W(16, "boo"), W(16, "boo") + 0.5) * 30, <Bella t={t} s={0.95} mood={bellaT > 0 ? "smile" : "happy"} talk={bellaT} glow={0.9} wiggle={wave} look={[0.8, -0.1]} />)}
          {at(PATCH_TOBY[0], PATCH_TOBY[1], <Toby t={t} s={0.92} mood="happy" glow={1} starLeaf look={t > L(17).start ? [0.8, -0.2] : [-0.8, -0.2]} />)}
          {at(PATCH_BOO[0], PATCH_BOO[1] - wave * 20, <Boo t={t} s={0.66} mood="happy" arms={wave > 0.3 ? (Math.sin(t * 9) > 0 ? "up" : "wave") : "down"} look={t > L(17).start ? [0.8, 0] : [-0.8, 0]} />)}
          {at(ROUNDY_AT[0], ROUNDY_AT[1] - Math.abs(Math.sin(t * 7)) * 30 * ramp(t, W(17, "Wiggle"), W(17, "Wiggle") + 0.2) * (1 - ramp(t, roundyBoo + 0.3, roundyBoo + 0.6)) - bump(t, roundyBoo, roundyBoo + 0.5) * 50, <Roundy t={t} s={0.85} mood={t > W(17, "Heeheehee") - 0.2 || roundyT > 0 ? "laugh" : "happy"} talk={roundyT} glow={0.8} wiggle={ramp(t, W(17, "Wiggle"), W(17, "giggle"))} look={[-0.8, -0.1]} />)}
          {at(mix(1000, 1180, ramp(t, L(17).start, L(17).start + 1)), 640 + Math.sin(t * 5) * 10, <Flicker t={t} s={0.55} face={t > L(17).start ? 1 : -1} mood="happy" />)}
        </g>
      }
      screen={<TextBubble x={1260} y={210} w={360} h={160} text="BOO!" size={110} pop={ramp(t, roundyBoo, roundyBoo + 0.3) * (1 - ramp(t, roundyBoo + 1.3, roundyBoo + 1.5))} col="#ff8a1f" />}
    />
  );
};

// L: "Okay, Boo. You can be brave. Count with me! One… two… three…" → puffed cheeks → "Meep!"
const ShotL: React.FC<{ t: number }> = ({ t }) => {
  const counts = [W(18, "One"), W(18, "two"), W(18, "three")];
  const up = ease(ramp(t, W(18, "brave") - 0.2, W(18, "brave") + 0.6));
  const puff = ramp(t, W(19, "puffed"), W(19, "cheeks") + 0.3);
  const wide = ramp(t, W(19, "mouth"), W(19, "wide") + 0.2);
  const meep = L(20).start;
  const blush = ramp(t, meep, meep + 0.3);
  const bx = PATCH_BOO[0];
  const by = PATCH_BOO[1] - up * 90;
  const cam = camAt(t, [
    [T_L, 960, 760, 1.3],
    [W(18, "Count") - 0.2, 960, 720, 1.2],
    [W(19, "puffed") - 0.2, 960, 720, 1.2],
    [meep - 0.1, 990, 820, 2.4],
    [T_M, 990, 820, 2.4],
  ]);
  const squeeze = t > W(18, "Okay") && t < W(19, "puffed") && !(t > counts[0] - 0.1 && t < meep);
  return (
    <Shot
      cam={cam}
      bg={<EveningBg t={t} />}
      world={
        <g>
          <EveningGround t={t} />
          {at(BELLA_AT[0], BELLA_AT[1], <Bella t={t} s={0.95} mood={t > meep + 0.2 ? "laugh" : "happy"} glow={0.9} look={[0.8, -0.3]} />)}
          {at(ROUNDY_AT[0], ROUNDY_AT[1], <Roundy t={t} s={0.85} mood={t > meep + 0.2 ? "laugh" : "happy"} glow={0.8} look={[-0.8, -0.3]} />)}
          {at(PATCH_TOBY[0] + 30, PATCH_TOBY[1], <Toby t={t} s={0.92} mood="happy" glow={1} starLeaf look={[-0.8, -0.4]} />)}
          <g transform={`translate(${bx} ${by}) scale(${1 + puff * 0.08 * (1 - blush)} ${1 - puff * 0.03 * (1 - blush)}) translate(${-bx} ${-by})`}>
            {at(bx, by, <Boo t={t} s={0.66} mood={t >= meep ? "meep" : wide > 0 ? "wow" : squeeze ? "sleep" : "smile"} talk={talk("BOO", t)} blush={Math.max(blush, puff * 0.4)} arms={t > W(19, "puffed") ? "up" : "down"} look={[0, -0.2]} />)}
          </g>
          {at(1180, 700 + Math.sin(t * 5) * 10, <Flicker t={t} s={0.55} face={-1} mood="happy" />)}
        </g>
      }
      screen={
        <g>
          {counts.map((ct, i) => (t >= ct && t < meep + 0.4 ? <g key={i} transform={`translate(${[600, 960, 1320][i]} 180) scale(${clamp01(ramp(t, ct, ct + 0.25)) * 1.0})`}><JoinBubble x={0} y={0} text={`${i + 1}…`} size={90} /></g> : null))}
          {t >= meep && <TextBubble x={1280} y={420} w={360} h={140} text="meep!" size={90} pop={ramp(t, meep, meep + 0.25)} col="#ff4f98" fill="#ffe6f2" />}
        </g>
      }
    />
  );
};

// M: "…just a tiny, squeaky little meep! And when an owl hooted far away, Boo jumped right behind Toby's leaves!"
const ShotM: React.FC<{ t: number }> = ({ t }) => {
  const owl = W(21, "owl");
  const jump = ease(ramp(t, W(21, "jumped") - 0.1, W(21, "jumped") + 0.4));
  const bx = mix(PATCH_BOO[0], PATCH_TOBY[0] - 20, jump);
  const by = mix(PATCH_BOO[1] - 40, PATCH_TOBY[1] - 95, jump) - Math.sin(jump * Math.PI) * 60;
  const hooT = bump(t, owl, owl + 1.6);
  const cam = camAt(t, [
    [T_M, 990, 820, 2.4],
    [W(21, "meep") + 0.3, 1000, 780, 1.25],
    [owl - 0.2, 1000, 760, 1.2],
    [W(21, "jumped") + 0.3, 1000, 790, 1.28],
    [T_N, 1000, 790, 1.28],
  ]);
  const behind = jump > 0.5;
  const booEl = at(bx, by, <Boo t={t} s={0.66} mood={t > owl ? "scared" : "meep"} scared={t > owl ? 0.9 : 0} blush={t > owl ? 0.3 : 0.9} arms={behind ? "hug" : "down"} look={t > owl ? [0.9, -0.5] : [0, 0.4]} />);
  return (
    <Shot
      cam={cam}
      bg={<EveningBg t={t} />}
      world={
        <g>
          <EveningGround t={t} owlTree />
          {/* the owl's hoot drifts out of the far tree */}
          {hooT > 0 && <text x={1830} y={330 - hooT * 30} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={44} fill="#fff6b0" opacity={hooT}>hoo-hoo!</text>}
          {at(BELLA_AT[0], BELLA_AT[1], <Bella t={t} s={0.95} mood={t > owl ? "happy" : "laugh"} glow={0.9} look={[0.8, -0.3]} />)}
          {at(ROUNDY_AT[0], ROUNDY_AT[1] - (t < owl ? Math.abs(Math.sin(t * 8)) * 12 : 0), <Roundy t={t} s={0.85} mood={t > owl ? "happy" : "laugh"} glow={0.8} look={[-0.8, -0.3]} />)}
          {behind && booEl}
          {at(PATCH_TOBY[0] + 30, PATCH_TOBY[1], <Toby t={t} s={0.92} mood="smile" glow={1} starLeaf look={[-0.4, -0.6]} wiggle={bump(t, W(21, "jumped"), W(21, "leaves") + 0.5)} />)}
          {!behind && booEl}
        </g>
      }
    />
  );
};

// N: Flicker's comfort; "Not me… I can't even say boo?"; Toby's promise; "…he would have to fly where no pumpkin could roll."
const ShotN: React.FC<{ t: number }> = ({ t }) => {
  const out = ease(ramp(t, L(22).start - 0.1, L(22).start + 0.6));
  const sad = L(23).start;
  const smile = W(25, "smiled");
  const loop = W(25, "fly") - 0.4;
  const thought = ramp(t, loop, loop + 0.4);
  const cam = camAt(t, [
    [T_N, 1000, 790, 1.28],
    [L(22).start + 0.8, 1020, 830, 2.35],
    [sad - 0.2, 1020, 830, 2.35],
    [L(24).start - 0.2, 1030, 840, 2.3],
    [L(25).start, 1030, 840, 2.3],
    [loop, 1000, 690, 1.15],
    [S(3).start, 1000, 685, 1.14],
  ]);
  const bx = mix(PATCH_TOBY[0] - 20, PATCH_BOO[0] + 20, out);
  const by = mix(PATCH_TOBY[1] - 95, PATCH_BOO[1] - 20, out);
  const fT = talk("FLICKER", t);
  return (
    <Shot
      cam={cam}
      bg={<EveningBg t={t} />}
      world={
        <g>
          <EveningGround t={t} />
          {at(BELLA_AT[0], BELLA_AT[1], <Bella t={t} s={0.95} mood="happy" glow={0.9} look={[0.8, -0.3]} />)}
          {at(ROUNDY_AT[0], ROUNDY_AT[1], <Roundy t={t} s={0.85} mood="smile" glow={0.8} look={[-0.8, -0.3]} />)}
          {at(PATCH_TOBY[0] + 30, PATCH_TOBY[1], <Toby t={t} s={0.92} mood={talk("TOBY", t) > 0 ? "smile" : "happy"} talk={talk("TOBY", t)} glow={1 + bump(t, W(24, "glow"), W(24, "way") + 0.4) * 0.5} starLeaf look={[-0.9, -0.3]} />)}
          {at(bx, by, <Boo t={t} s={0.66} mood={t > smile ? "smile" : t > sad ? "sad" : "think"} talk={talk("BOO", t)} arms={t > smile ? "hug" : "down"} blush={t > smile ? 0.4 : 0} look={t > L(24).start ? [0.8, -0.1] : [0.2, -0.6]} />)}
          {at(mix(1000, 960, out), 700 + Math.sin(t * 5) * 8, <Flicker t={t} s={0.55} face={1} talk={fT} mood={fT > 0 ? "smile" : "happy"} />)}
        </g>
      }
      screen={
        thought > 0 ? (
          // a full-colour thought cloud: Boo flying up into the dark top of the windmill (the open loop)
          <g transform={`translate(1440 300) scale(${thought})`}>
            {[[-250, 190, 14], [-215, 158, 20]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#ffffff" stroke="#c9b8ff" strokeWidth={3} />)}
            <ellipse cx={0} cy={0} rx={230} ry={160} fill="#ffffff" stroke="#c9b8ff" strokeWidth={4} />
            <clipPath id="booThought">
              <ellipse cx={0} cy={0} rx={212} ry={144} />
            </clipPath>
            <g clipPath="url(#booThought)">
              <rect x={-240} y={-170} width={480} height={340} fill="#1f4fb0" />
              <circle cx={140} cy={-90} r={30} fill={B.moon} />
              <g transform="translate(-60 260) scale(0.42)">
                <GhostWindmill x={0} y={0} s={1} spin={45} t={t} attic={0.3} />
              </g>
              <g transform={`translate(${60} ${40 - Math.sin(t * 2) * 10})`}>
                <Boo t={t} s={0.32} mood="scared" scared={0.6} arms="up" look={[-0.6, -0.8]} />
              </g>
            </g>
          </g>
        ) : null
      }
    />
  );
};

export const PART2_SHOTS: [number, React.FC<{ t: number }>][] = [
  [T_I, ShotI],
  [T_J, ShotJ],
  [T_K, ShotK],
  [T_L, ShotL],
  [T_M, ShotM],
  [T_N, ShotN],
];

export const PART2_CUES: Cue[] = [
  // I
  c(T_I + 0.1, "crickets", 10, 0.15),
  c(W(12, "purple"), "sparkle-synth", 1.5, 0.35),
  c(W(12, "floated"), "whoosh-soft-synth", 1.6, 0.6),
  c(W(12, "hill"), "whoosh-soft-synth1", 1.4, 0.5),
  c(W(12, "beside") - 0.1, "pop-small", 1, 0.6),
  c(W(12, "Toby"), "ding-synth", 1.5, 0.5),
  // J
  c(W(13, "Boo"), "pop-small-synth", 1, 0.55),
  c(W(13, "nightlight"), "sparkle-synth", 1.5, 0.45),
  c(W(14, "please"), "pop-small", 1, 0.5),
  c(W(14, "glow"), "heavenly-shimmer", 2.5, 0.45),
  c(W(14, "away"), "whoosh-soft-synth2", 1, 0.4),
  // K
  c(T_K, "swipe-synth", 0.8, 0.4),
  c(L(15).start + 0.4, "crickets", 9, 0.12),
  c(W(15, "Flicker"), "pop-small-synth1", 1, 0.45),
  c(W(16, "wave"), "whoosh-soft", 1, 0.35),
  c(W(16, "boo"), "boing", 0.8, 0.5),
  c(W(17, "Wiggle"), "boing", 0.8, 0.45),
  c(W(17, "giggle"), "pop-small", 1, 0.5),
  c(W(17, "boo"), "pop", 1, 0.7),
  c(W(17, "Heeheehee"), "pop-small-synth2", 1, 0.45),
  // L
  c(W(18, "brave"), "sparkle-synth", 1.5, 0.4),
  ...[W(18, "One"), W(18, "two"), W(18, "three")].map((x, i) => c(x, ["pop-synth", "pop-synth1", "pop-synth2"][i], 1, 0.75)),
  c(W(19, "puffed"), "whoosh-soft", 1, 0.35),
  c(L(20).start, "squeak", 0.8, 0.7),
  c(L(20).start + 0.05, "pop-small", 1, 0.6),
  // M
  c(W(21, "meep"), "pop-small-synth", 1, 0.45),
  c(W(21, "owl") - 0.1, "owl-synth", 2.6, 0.7),
  c(W(21, "jumped"), "whoosh-soft-synth1", 1, 0.55),
  c(W(21, "leaves"), "pop-small", 1, 0.55),
  // N
  c(L(22).start, "pop-small-synth1", 1, 0.45),
  c(W(22, "heroes"), "sparkle-synth", 1.5, 0.35),
  c(W(23, "boo"), "pop-small-synth2", 0.8, 0.3),
  c(W(24, "glow"), "heavenly-shimmer", 2.5, 0.4),
  c(W(25, "smiled"), "ding-synth1", 1.5, 0.35),
  c(L(25).start, "crickets", 9, 0.12),
  ...each([W(25, "fly") - 0.4], "whoosh-soft-synth2", 1.2, 0.45),
  c(W(25, "roll") + 0.2, "ding-synth2", 1.5, 0.4),
];
