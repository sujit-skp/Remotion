import React from "react";
import { Flicker, Toby } from "../../Pumpkin/cast";
import { Fence, Vines } from "../../Pumpkin/world";
import { Patch, patchRow } from "../../Pumpkin/kit";
import { AtticGhost, Boo, Cape, PirateHat, Spark, WitchHat } from "../cast";
import { Cue, c, each } from "../cues";
import { Burst, Shot, TextBubble, Title, Twinkle, at, camAt } from "../kit";
import { Village } from "../sets";
import { B, TITLE_FONT, backOut, bump, clamp01, ease, mix, ramp } from "../theme";
import { L, S, W, talk } from "../timing";
import { BGround, BHills, BSky, GhostWindmill, GlowShrooms, NightBush, NightClouds, PuffTree } from "../world";

// Part 1 (0:00 – ~1:35): the hook, the title, the guessing question (a nightlight!), the attic ghosts on Windmill Hill,
// and Boo in the smallest window, scared of a wiggly shadow.
// Shots: A hook (Boo hugs glowing Toby, 3 costumes fly away) · B Flicker meets Boo · C title · D "guess?" → A NIGHTLIGHT! ·
// E Windmill Hill: the ghosts come out, loop, say their greeting, push in to the smallest window · G Boo in the window ·
// H Boo floats out, sees the wiggly shadow down the hill.

export const T_A = 0;
export const T_B = L(1).start - 0.25;
export const T_C = L(3).start - 0.2;
export const T_D = S(2).start;
export const T_E = L(5).start - 0.15;
export const T_G = L(9).start - 0.15;
export const T_H = L(10).start - 0.15;

// ---------- the moonlit patch (A, B, C) ----------

const ROW1 = patchRow(830, 110, 1150, 0.6);
const ROW2 = patchRow(1010, 60, 980, 0.72, 5);
const TOBY: [number, number] = [1560, 1010];
const BOO: [number, number] = [1400, 1000];

// the wiggly moon-shadow of a bush that Boo is scared of: soft, thick, rounded, starting at the bush's foot and
// stretching away from the moon (dir -1 = to the left), its tip wiggling like fingers
export const WigglyShadow: React.FC<{ x: number; y: number; t: number; len?: number; s?: number; dir?: 1 | -1 }> = ({ x, y, t, len = 300, s = 1, dir = -1 }) => {
  const d = Array.from({ length: 13 }, (_, i) => {
    const u = i / 12;
    return `${i ? "L" : "M"} ${dir * u * len} ${Math.sin(t * 3 + u * 8) * 16 * u}`;
  }).join(" ");
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * 0.55})`} opacity={0.5}>
      <path d={d} fill="none" stroke={B.shadow} strokeWidth={110} strokeLinecap="round" strokeLinejoin="round" opacity={0.55} />
      <path d={d} fill="none" stroke={B.shadow} strokeWidth={60} strokeLinecap="round" strokeLinejoin="round" opacity={0.6} />
    </g>
  );
};

const PatchBg: React.FC<{ t: number; sky?: "moonlit" | "twilight" }> = ({ t, sky = "moonlit" }) => (
  <g>
    <BSky sky={sky} t={t} moonX={1600} moonY={180} />
    <NightClouds t={t} list={[[340, 160, 0.9], [980, 110, 0.7]]} col={sky === "twilight" ? "#c9a8ff" : B.cloudNight} />
    <BHills sky={sky} horizon={600} />
    <Village y={610} lit={1} s={0.5} />
  </g>
);

const PatchGround: React.FC<{ t: number; sky?: "moonlit" | "twilight" }> = ({ t, sky = "moonlit" }) => (
  <g>
    <BGround sky={sky} y={760} />
    <Fence x0={-400} x1={2400} y={800} col={sky === "twilight" ? "#e6dcff" : "#d8e2ff"} />
    <Vines y={850} x0={-400} x1={2300} />
    <NightBush x={1840} y={880} s={0.9} />
    <NightBush x={760} y={1090} s={0.8} col="#36c48f" berry="#ff6fae" />
    <NightBush x={-120} y={900} s={0.8} />
    <GlowShrooms x={1050} y={1060} s={1.1} t={t} />
    <GlowShrooms x={180} y={1070} s={0.9} t={t} col="#7fe8ff" />
    <GlowShrooms x={2100} y={1040} s={1} t={t} col="#ffcf2e" />
  </g>
);

// The three costumes that the wind will blow away (screen space): they pop in, then whoosh off
const LostCostumes: React.FC<{ t: number; at: number; gone: number }> = ({ t, at: a, gone }) => {
  const items = [
    (k: number) => <g transform={`scale(${0.62 * k})`}><WitchHat /></g>,
    (k: number) => <g transform={`translate(0 -120) scale(${0.55 * k})`}><Cape mode="hang" t={t} /></g>,
    (k: number) => <g transform={`translate(0 -20) scale(${0.5 * k})`}><PirateHat /></g>,
  ];
  return (
    <g>
      {items.map((el, i) => {
        const p = ramp(t, a + i * 0.18, a + i * 0.18 + 0.35);
        if (p <= 0) return null;
        const g = ease(ramp(t, gone + i * 0.1, gone + i * 0.1 + 0.9));
        const x = 620 + i * 340 - g * 1300;
        const y = 300 - g * 220 + Math.sin(t * 3 + i) * 8;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${-g * 220 + Math.sin(t * 2 + i) * 6})`} opacity={1 - ramp(t, gone + 0.6 + i * 0.1, gone + 1.0 + i * 0.1)}>
            <circle r={120} fill="#fff6b0" opacity={0.25} />
            {el(backOut(clamp01(p)))}
          </g>
        );
      })}
    </g>
  );
};

// A: "What would you do if every ghost loved the dark except you?" Boo hugs glowing Toby, shivering at the shadow
const ShotA: React.FC<{ t: number }> = ({ t }) => {
  const cam = camAt(t, [
    [0, 960, 560, 1],
    [W(0, "except") - 0.2, 1250, 740, 1.3],
    [W(0, "Boo"), 1440, 830, 1.75],
    [W(0, "costumes") - 0.2, 1440, 820, 1.75],
    [T_B, 1460, 840, 1.85],
  ]);
  const scared = 0.75 - bump(t, W(0, "Boo"), W(0, "did") + 0.4) * 0.3;
  return (
    <Shot
      cam={cam}
      bg={<PatchBg t={t} />}
      world={
        <g>
          <PatchGround t={t} />
          <WigglyShadow x={1790} y={900} t={t} len={300} />
          <Patch t={t} spots={ROW1} glow={() => 1} mood={() => "happy"} />
          <Patch t={t} spots={ROW2} glow={() => 1} mood={() => "smile"} />
          {at(TOBY[0], TOBY[1], <Toby t={t} s={1.15} mood="smile" glow={1} starLeaf look={[-0.5, -0.3]} />)}
          {at(BOO[0], BOO[1], <Boo t={t} s={0.9} mood="scared" scared={scared} arms="hug" look={t < W(0, "Boo") ? [0.9, 0.4] : [-0.3, -0.2]} />)}
        </g>
      }
      screen={<LostCostumes t={t} at={W(0, "costumes")} gone={W(0, "lost")} />}
    />
  );
};

// B: Flicker flies in and lands on Boo's head: "a spooky ghost, or a very cuddly marshmallow?"
const ShotB: React.FC<{ t: number }> = ({ t }) => {
  const land = L(1).start + 0.8;
  const hopOff = L(2).start - 0.1;
  const head: [number, number] = [1402, 792];
  const fly = ease(ramp(t, T_B, land));
  const off = ease(ramp(t, hopOff, hopOff + 0.6));
  const ghostPop = bump(t, W(2, "ghost") - 0.1, W(2, "ghost") + 0.45);
  const fx = mix(mix(1000, head[0], fly), 1500, off);
  const fy = mix(mix(560, head[1], fly) - Math.sin(fly * Math.PI) * 80, 700, off) + (fly < 1 || off > 0 ? Math.sin(t * 6) * 8 : -ghostPop * 30);
  const cam = camAt(t, [
    [T_B, 1440, 860, 2.15],
    [L(2).start, 1450, 860, 2.2],
    [W(2, "Toby") - 0.3, 1480, 870, 2.0],
    [T_C, 1480, 870, 2.0],
  ]);
  const booTalk = talk("BOO", t);
  const snug = t > W(2, "sitting");
  return (
    <Shot
      cam={cam}
      bg={<PatchBg t={t} />}
      world={
        <g>
          <PatchGround t={t} />
          <WigglyShadow x={1790} y={900} t={t} len={300} />
          <Patch t={t} spots={ROW1} glow={() => 1} mood={() => "happy"} />
          <Patch t={t} spots={ROW2} glow={() => 1} mood={() => "smile"} />
          {at(TOBY[0], TOBY[1] - bump(t, W(2, "glows"), W(2, "glows") + 0.5) * 22, <Toby t={t} s={1.15} mood={t > W(2, "Toby") ? "happy" : "smile"} glow={1 + bump(t, W(2, "glows"), W(2, "glows") + 0.8) * 0.4} starLeaf look={[-0.7, -0.4]} />)}
          {at(BOO[0], BOO[1] - ghostPop * 30, <Boo t={t} s={0.9} mood={booTalk > 0 ? "smile" : t < L(2).start ? "wow" : "happy"} talk={booTalk} scared={t < L(2).start ? 0.4 : 0} blush={snug ? 0.4 : 0} arms={t < L(2).start ? "hug" : snug ? "hug" : "up"} look={off < 0.5 ? [0, -1] : [0.7, -0.2]} />)}
          {at(fx, fy, <Flicker t={t} s={0.6} face={fly < 1 ? 1 : off > 0 ? 1 : -1} talk={talk("FLICKER", t)} mood={t > W(1, "marshmallow") ? "laugh" : "smile"} />)}
        </g>
      }
    />
  );
};

// C: the title card over the glowing patch
const ShotC: React.FC<{ t: number }> = ({ t }) => {
  const cam = camAt(t, [
    [T_C, 1300, 760, 1.5],
    [T_C + 1.6, 960, 600, 1.0],
  ]);
  const tp = ramp(t, L(3).start + 0.5, L(3).start + 1.0);
  return (
    <Shot
      cam={cam}
      bg={<PatchBg t={t} />}
      world={
        <g>
          <PatchGround t={t} />
          <Patch t={t} spots={ROW1} glow={() => 1} mood={() => "happy"} />
          <Patch t={t} spots={ROW2} glow={() => 1} mood={() => "happy"} />
          {at(TOBY[0], TOBY[1], <Toby t={t} s={1.15} mood="happy" glow={1} starLeaf look={[-0.4, -0.6]} />)}
          {at(BOO[0], BOO[1], <Boo t={t} s={0.9} mood="happy" arms={t > W(3, "saved") ? "up" : "hug"} look={[0.2, -0.7]} blush={0.3} />)}
          {at(1405, 790 + Math.sin(t * 6) * 6, <Flicker t={t} s={0.6} face={-1} mood="happy" />)}
        </g>
      }
      screen={
        <g>
          <Title x={960} y={60} lines={[["BOO", 160], ["the Little Ghost Who Was", 70], ["Afraid of the Dark", 70]]} pop={tp} />
          <Burst t={t} at={L(3).start + 0.6} x={960} y={190} r={330} n={12} dur={1.6} col="#bff6ff" />
          {tp >= 1 && [[560, 110], [1360, 100], [600, 350], [1320, 360]].map(([x, y], i) => <Twinkle key={i} x={x} y={y} r={14 + Math.sin(t * 4 + i) * 5} o={0.9} rot={t * 40} />)}
        </g>
      }
    />
  );
};

// D: "Can you guess what a little ghost who is afraid of the dark needs every single night?" → A NIGHTLIGHT! → a pumpkin (Toby)
const D_TOBY: [number, number] = [1330, 1000];
const ShotD: React.FC<{ t: number }> = ({ t }) => {
  const q = W(4, "guess");
  const nl = W(4, "nightlight");
  const zip = W(4, "nightlight", 1) - 0.2;
  const go = ease(ramp(t, zip, zip + 0.7));
  const bx = mix(820, 1185, go);
  const by = mix(930, 980, go) - Math.sin(go * Math.PI) * 90;
  const lit = ease(ramp(t, W(4, "Boo's") - 0.2, W(4, "Boo's") + 0.4));
  const cam = camAt(t, [
    [T_D, 840, 760, 1.6],
    [W(4, "night"), 860, 760, 1.6],
    [nl, 960, 720, 1.25],
    [zip, 1060, 740, 1.3],
    [T_E, 1160, 780, 1.45],
  ]);
  return (
    <Shot
      cam={cam}
      bg={<PatchBg t={t} sky="twilight" />}
      world={
        <g>
          <PatchGround t={t} sky="twilight" />
          <WigglyShadow x={700} y={1092} t={t} len={360} />
          {at(D_TOBY[0], D_TOBY[1] - bump(t, W(4, "pumpkin"), W(4, "pumpkin") + 0.5) * 26, <Toby t={t} s={0.95} mood={lit > 0.5 ? "happy" : "smile"} glow={lit} starLeaf look={[-0.8, -0.2]} />)}
          {at(bx, by, <Boo t={t} s={0.82} mood={go > 0.6 ? "happy" : "scared"} scared={1 - go} arms={go > 0.8 ? "hug" : "down"} look={go > 0.5 ? [0.8, 0] : [-0.8, 0.4]} face={1} />)}
          {go > 0 && go < 1 && [0, 1, 2].map((k) => <path key={k} d={`M ${bx - 140 - k * 30} ${by - 80 + k * 30} l -90 0`} stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />)}
          <Burst t={t} at={lit > 0 ? W(4, "Boo's") : 999} x={D_TOBY[0]} y={D_TOBY[1] - 80} r={200} n={10} dur={1.2} />
        </g>
      }
      screen={
        <g>
          {t < nl && <TextBubble x={960} y={190} w={200} h={190} text="?" size={170} pop={ramp(t, q, q + 0.35)} col="#8f4fe0" />}
          {t >= nl && <TextBubble x={960} y={190} w={940} h={170} text="A NIGHTLIGHT!" size={104} pop={ramp(t, nl, nl + 0.35)} col="#ff8a1f" />}
        </g>
      }
    />
  );
};

// ---------- E: Windmill Hill at twilight: the attic ghosts ----------

const MILL = { x: 960, y: 980, s: 0.8 };
const WIN: [number, number] = [MILL.x, MILL.y - 540 * MILL.s];
const millSpin = (t: number) => 45 + (t - 72.2) * 7;

// where each attic ghost is: rise out of the attic, float up, loop the moon / hide in a cloud, gather for the greeting, loop again
const ghostAt = (k: 0 | 1 | 2, t: number): { x: number; y: number; s: number; tilt: number; o: number } => {
  const live = W(5, "lived") + k * 0.3;
  const rise = ease(ramp(t, live, live + 0.8));
  const out = ease(ramp(t, W(6, "float") + k * 0.2, W(6, "float") + 1.6 + k * 0.2));
  const home: [number, number] = [[870, 410], [1050, 400], [960, 360]][k] as [number, number];
  const sky: [number, number] = [[560, 330], [1400, 260], [1280, 560]][k] as [number, number];
  let x = mix(WIN[0], home[0], rise);
  let y = mix(WIN[1] + 20, home[1], rise);
  x = mix(x, sky[0], out);
  y = mix(y, sky[1], out);
  // ghost 0 dances around the moon (360, 170)
  if (k === 0) {
    const d = ramp(t, W(6, "dance"), W(6, "moon") + 1.2);
    if (d > 0 && d < 1) {
      const a = d * Math.PI * 2 + Math.PI * 0.9;
      x = mix(x, 380 + Math.cos(a) * 240, Math.sin(d * Math.PI));
      y = mix(y, 300 + Math.sin(a) * 90, Math.sin(d * Math.PI));
    }
  }
  // ghost 1 hides behind the cloud (1430, 130) and peeks out
  let o = 1;
  let hide = 0;
  if (k === 1) {
    const h = ramp(t, W(6, "hideandseek") - 0.2, W(6, "clouds") + 0.6);
    if (h > 0 && h < 1) {
      x = mix(x, 1430, Math.sin(h * Math.PI));
      y = mix(y, 300 + Math.sin(h * Math.PI * 3) * 20, Math.sin(h * Math.PI));
      hide = Math.sin(h * Math.PI) * (0.5 + 0.5 * Math.cos(h * Math.PI * 6));
    }
  }
  // the greeting: all three in a row above the windmill
  const g = ease(ramp(t, W(6, "practise"), W(6, "greeting") + 0.5)) * (1 - ease(ramp(t, L(8).start, L(8).start + 1.2)));
  const row: [number, number] = [[600, 360], [960, 320], [1320, 360]][k] as [number, number];
  x = mix(x, row[0], g);
  y = mix(y, row[1], g);
  // "every ghost loved the dark night sky": a big loop-de-loop
  const lp = ramp(t, L(8).start + 0.3, L(8).start + 2.4);
  if (lp > 0 && lp < 1) {
    const a = lp * Math.PI * 2 + k * 2.1;
    x += Math.cos(a) * 140 * Math.sin(lp * Math.PI);
    y += Math.sin(a) * 60 * Math.sin(lp * Math.PI);
  }
  // "Well…": they wave and float away over the hills, before the camera pushes in to the smallest window
  const away = ease(ramp(t, W(8, "Well") - 0.3 + k * 0.15, W(8, "Well") + 1.3 + k * 0.15));
  x = mix(x, [-300, 2220, 2300][k], away);
  y = mix(y, [200, 160, 420][k], away);
  const bob = Math.sin(t * 2 + k * 2) * 10;
  const tilt = Math.sin(t * 1.6 + k) * 10 + (lp > 0 && lp < 1 ? Math.sin(lp * Math.PI * 2) * 25 : 0);
  if (rise <= 0) o = 0;
  else if (rise < 1) o = rise;
  o *= 1 - hide * 0.85;
  return { x, y: y + bob, s: 0.18 + rise * 0.3, tilt, o };
};

const ShotE: React.FC<{ t: number }> = ({ t }) => {
  const push = W(8, "almost");
  const cam = camAt(t, [
    [T_E, 960, 560, 1.0],
    [W(5, "attic"), 960, 520, 1.45],
    [W(5, "ghosts"), 960, 480, 1.3],
    [W(6, "float"), 960, 470, 1.15],
    [W(6, "dark") + 0.5, 960, 540, 1.0],
    [push - 0.3, 960, 540, 1.0],
    [T_G, WIN[0], WIN[1] + 6, 3.6],
  ]);
  const words = [W(7, "Woohoo"), W(7, "Happy"), W(7, "Boo")];
  const sayIdx = t >= words[2] ? 2 : t >= words[1] ? 1 : t >= words[0] ? 0 : -1;
  const sayText = ["WOO-HOO!", "HAPPY HALLOWEEN!", "BOO!"];
  const ghosts = ([0, 1, 2] as const).map((k) => ({ k, ...ghostAt(k, t) }));
  const peek = ease(ramp(t, W(8, "Well") - 0.2, W(8, "Well") + 0.6));
  return (
    <Shot
      cam={cam}
      bg={
        <g>
          <BSky sky="twilight" t={t} moonX={360} moonY={170} />
          <NightClouds t={0} list={[[1430, 250, 0.85], [760, 120, 0.6]]} col="#c9a8ff" />
          <BHills sky="twilight" horizon={700} />
          <Village y={760} lit={1} s={0.32} skip={[[560, 1360]]} />
        </g>
      }
      world={
        <g>
          <path d="M -900 1500 Q 300 1000 600 930 Q 960 820 1320 930 Q 1620 1000 2820 1500 Z" fill="#3fc29a" stroke="#2c8a6e" strokeWidth={2.6} />
          <PuffTree x={300} y={1060} s={0.55} palette={0} t={t} />
          <PuffTree x={1640} y={1070} s={0.6} palette={2} t={t} />
          <NightBush x={600} y={1000} s={0.7} col="#36b88a" />
          <NightBush x={1330} y={1010} s={0.6} col="#36b88a" />
          {/* ghosts that are still inside go behind the windmill */}
          {ghosts.filter((g) => g.s < 0.3).map((g) => <g key={g.k} opacity={g.o}>{at(g.x, g.y, <AtticGhost t={t} s={g.s} kind={g.k} tilt={g.tilt} mood="happy" />)}</g>)}
          <GhostWindmill x={MILL.x} y={MILL.y} s={MILL.s} spin={millSpin(t)} t={t} />
          {/* Boo, small, peeking from the round attic window */}
          {peek > 0 && at(WIN[0], WIN[1] + 20 + (1 - peek) * 26, <Boo t={t} s={0.2} mood="scared" scared={0.5} look={[0.4, 0.8]} wave={0} />)}
          {ghosts.filter((g) => g.s >= 0.3).map((g) => <g key={g.k} opacity={g.o}>{at(g.x, g.y, <AtticGhost t={t} s={g.s} kind={g.k} tilt={g.tilt} talk={talk(["GHOST ONE", "GHOST TWO", "GHOST THREE"][g.k], t)} mood={sayIdx >= 0 && t < L(7).end + 0.3 ? "laugh" : "happy"} arms={sayIdx >= 0 ? "up" : "wave"} face={g.k === 1 ? -1 : 1} />)}</g>)}
        </g>
      }
      screen={
        sayIdx >= 0 && t < L(7).end + 0.6 ? (
          <g>
            <TextBubble x={960} y={100} w={sayIdx === 1 ? 940 : 640} h={150} text={sayText[sayIdx]} size={sayIdx === 1 ? 92 : 110} pop={ramp(t, words[sayIdx], words[sayIdx] + 0.3)} col={["#3ec9b8", "#ff6f9a", "#8b4ff0"][sayIdx]} />
          </g>
        ) : null
      }
    />
  );
};

// ---------- G: Boo in the smallest window ----------

const GS = 4.2;
const G_WIN: [number, number] = [960, 520];
const ShotG: React.FC<{ t: number }> = ({ t }) => {
  const peek = ease(ramp(t, W(9, "peeked") - 0.3, W(9, "peeked") + 0.5));
  const cheeks = bump(t, W(9, "rosy"), W(9, "cheeks") + 1.2);
  const eyes = ramp(t, W(9, "biggest"), W(9, "seen"));
  const cam = camAt(t, [
    [T_G, 960, 560, 1.0],
    [W(9, "biggest") - 0.2, 960, 560, 1.0],
    [T_H, 960, 520, 1.25],
  ]);
  const winR = 38 * GS;
  return (
    <Shot
      cam={cam}
      bg={
        <g>
          <BSky sky="twilight" t={t} moonX={300} moonY={160} />
          <NightClouds t={t} list={[[1550, 140, 0.8]]} col="#c9a8ff" />
        </g>
      }
      bgPar={0.15}
      world={
        <g>
          <GhostWindmill x={G_WIN[0]} y={G_WIN[1] + 540 * GS} s={GS} spin={45 + Math.sin(t * 0.4) * 3} t={t} />
          <defs>
            <clipPath id="booWin">
              <circle cx={G_WIN[0]} cy={G_WIN[1]} r={winR - 6} />
            </clipPath>
          </defs>
          {/* the warm room behind the glass, then Boo, then the frame ring */}
          <circle cx={G_WIN[0]} cy={G_WIN[1]} r={winR} fill="#ffd98a" />
          <circle cx={G_WIN[0]} cy={G_WIN[1] - 30} r={winR * 0.7} fill="#fff1c4" opacity={0.7} />
          <g clipPath="url(#booWin)">{at(G_WIN[0], G_WIN[1] + 260 - peek * 130, <Boo t={t} s={0.95} mood={t > W(9, "Boo") ? "smile" : "wow"} blush={cheeks * 0.7} look={[Math.sin(t * 0.9) * 0.5 * eyes, -0.2]} wave={0.4} />)}</g>
          <circle cx={G_WIN[0]} cy={G_WIN[1]} r={winR} fill="none" stroke="#c96a3a" strokeWidth={22} />
          <circle cx={G_WIN[0]} cy={G_WIN[1]} r={winR + 12} fill="none" stroke="#e08a52" strokeWidth={6} />
          {eyes > 0 && [[860, 400], [1070, 390], [960, 330]].map(([x, y], i) => <Spark key={i} x={x} y={y} r={12 * eyes + Math.sin(t * 5 + i) * 3} col="#ffffff" o={eyes} />)}
        </g>
      }
    />
  );
};

// ---------- H: Boo floats out and sees the wiggly shadow down the hill ----------

const H_MILL = { x: 1400, y: 1300, s: 1.25 };
const H_WIN: [number, number] = [H_MILL.x, H_MILL.y - 540 * H_MILL.s];
const H_BUSH: [number, number] = [430, 1500];
const ShotH: React.FC<{ t: number }> = ({ t }) => {
  const outB = ease(ramp(t, T_H + 0.2, T_H + 1.6));
  const bx = mix(H_WIN[0], 1180, outB);
  const by = mix(H_WIN[1] + 60, 760, outB);
  const oh = L(11).start;
  const scared = clamp01(ramp(t, W(10, "tummy") - 0.3, W(10, "tummy") + 0.4) * 0.5 + ramp(t, oh, oh + 0.3) * 0.5);
  const flutter = bump(t, W(10, "flutterflutter"), W(10, "flutterflutter") + 1.2);
  const wobble = ramp(t, W(10, "wobblewobble") - 0.3, W(10, "wobblewobble")) * (1 - ramp(t, oh + 0.5, oh + 1.2));
  const brr = ramp(t, oh + 0.1, oh + 0.4) * (1 - ramp(t, W(11, "That") - 0.1, W(11, "That") + 0.3));
  const cam = camAt(t, [
    [T_H, 1300, 700, 1.6],
    [W(10, "shadows") - 0.3, 1250, 760, 1.4],
    [W(10, "long") + 0.3, 620, 1330, 1.3],
    [W(10, "Little") + 0.2, 620, 1330, 1.3],
    [W(10, "tummy") + 0.3, 1180, 720, 1.85],
    [W(11, "That") - 0.2, 1180, 720, 1.85],
    [W(11, "shadow") + 0.4, 840, 1010, 0.92],
  ]);
  return (
    <Shot
      cam={cam}
      bg={
        <g>
          <BSky sky="deep" t={t} moonX={1650} moonY={150} />
          <BHills sky="deep" horizon={720} />
          <Village y={780} lit={1} s={0.3} />
        </g>
      }
      world={
        <g>
          <path d="M -900 2000 L -900 1450 Q 200 1430 700 1430 Q 1100 1400 1350 1300 Q 1700 1240 2900 1300 L 2900 2000 Z" fill="#27a08f" stroke="#1e7f72" strokeWidth={2.6} />
          <PuffTree x={1900} y={1310} s={0.8} palette={1} t={t} />
          <PuffTree x={-60} y={1460} s={0.8} palette={2} t={t} />
          <GhostWindmill x={H_MILL.x} y={H_MILL.y} s={H_MILL.s} spin={45} t={t} />
          {/* the bush and its long, wiggly moon-shadow down the hill */}
          <WigglyShadow x={H_BUSH[0] - 40} y={H_BUSH[1] + 4} t={t} len={460} s={1.1} />
          <NightBush x={H_BUSH[0]} y={H_BUSH[1]} s={1.1} />
          <GlowShrooms x={900} y={1440} s={1} t={t} />
          {at(bx, by, <Boo t={t} s={0.62} mood={t > oh ? (talk("BOO", t) > 0 ? "scared" : "scared") : scared > 0.2 ? "scared" : "smile"} talk={talk("BOO", t)} scared={scared} wave={1 + wobble * 3} look={t > W(10, "shadows") - 0.4 ? [-0.9, 0.8] : [-0.4, 0.2]} arms={scared > 0.4 ? "hug" : "down"} />)}
          {flutter > 0 && [0, 1, 2].map((k) => <path key={k} d={`M ${bx - 30 + k * 30} ${by - 60} q 8 -14 0 -28 q -8 -14 0 -28`} fill="none" stroke="#ffffff" strokeWidth={4} opacity={flutter * 0.8} transform={`translate(${k === 1 ? 0 : (k - 1) * 50} ${-80 - flutter * 20})`} />)}
        </g>
      }
      screen={
        brr > 0 ? (
          <g transform={`translate(${520 + Math.sin(t * 40) * 4} 200) rotate(-6)`} opacity={brr}>
            <text x={0} y={0} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={110} fill="none" stroke="#2c4fc0" strokeWidth={22} strokeLinejoin="round">
              BRRR-BOOP!
            </text>
            <text x={0} y={0} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={110} fill={B.icy}>
              BRRR-BOOP!
            </text>
          </g>
        ) : null
      }
    />
  );
};

export const PART1_SHOTS: [number, React.FC<{ t: number }>][] = [
  [T_A, ShotA],
  [T_B, ShotB],
  [T_C, ShotC],
  [T_D, ShotD],
  [T_E, ShotE],
  [T_G, ShotG],
  [T_H, ShotH],
];

export const PART1_CUES: Cue[] = [
  // A
  c(0.1, "crickets", 9.5, 0.18),
  c(0.3, "heavenly-shimmer", 3, 0.5),
  c(W(0, "ghost"), "pop-small", 1, 0.6),
  c(W(0, "except"), "pop", 1, 0.8),
  c(W(0, "Boo"), "ding-synth", 1.5, 0.6),
  ...each([0, 0.18, 0.36].map((d) => W(0, "costumes") + d), "pop-synth", 1, 0.7),
  c(W(0, "lost"), "whoosh-synth", 1.2, 0.6),
  c(W(0, "Halloween"), "sparkle-synth", 1.5, 0.4),
  // B
  c(T_B, "whoosh-soft", 1, 0.6),
  c(L(1).start + 0.8, "pop-small", 1, 0.8),
  c(W(1, "marshmallow"), "boing", 0.8, 0.5),
  c(W(2, "ghost"), "pop", 1, 0.8),
  c(W(2, "sitting"), "pop-small-synth", 1, 0.5),
  c(W(2, "glows"), "sparkle-synth", 1.5, 0.6),
  // C
  c(T_C, "whoosh-soft", 1, 0.6),
  c(L(3).start + 0.5, "pop", 1, 0.9),
  c(L(3).start + 0.6, "heavenly-shimmer1", 3, 0.7),
  c(W(3, "friends"), "pop-small", 1, 0.5),
  c(W(3, "night"), "sparkle-synth", 1.5, 0.6),
  // D
  c(T_D, "whoosh-soft", 1, 0.7),
  c(W(4, "guess"), "pop", 1, 0.9),
  c(W(4, "guess") + 0.1, "ding", 1.5, 0.5),
  c(W(4, "nightlight"), "heavenly-shimmer2", 3, 0.7),
  c(W(4, "nightlight") + 0.05, "pop", 1, 0.8),
  c(W(4, "nightlight", 1) - 0.2, "whoosh-soft-synth", 1, 0.6),
  c(W(4, "Boo's") - 0.1, "sparkle-synth", 1.5, 0.6),
  c(W(4, "pumpkin"), "pop-small", 1, 0.7),
  // E
  c(T_E, "swipe-synth", 0.8, 0.5),
  c(L(5).start + 0.3, "crickets", 12, 0.15),
  c(W(5, "attic"), "creak", 1.5, 0.35),
  ...[0, 0.3, 0.6].map((d, i) => c(W(5, "lived") + d, ["pop-small-synth", "pop-small-synth1", "pop-small-synth2"][i], 1, 0.7)),
  c(W(5, "tails"), "boing", 0.8, 0.35),
  c(W(5, "smiles"), "ding-synth1", 1.5, 0.45),
  c(W(6, "float"), "whoosh-soft-synth1", 1.4, 0.6),
  c(W(6, "dance"), "whoosh-soft-synth2", 1.4, 0.5),
  c(W(6, "moon"), "sparkle-synth", 1.5, 0.4),
  c(W(6, "hideandseek"), "pop-small", 1, 0.5),
  c(W(6, "clouds") + 0.4, "pop-small-synth", 1, 0.6),
  c(W(6, "practise"), "whoosh-soft", 1, 0.45),
  c(W(7, "Woohoo"), "pop-synth", 1, 0.7),
  c(W(7, "Happy"), "pop-synth1", 1, 0.7),
  c(W(7, "Boo"), "ding", 1.5, 0.6),
  c(L(8).start + 0.3, "whoosh-soft-synth", 1.4, 0.55),
  c(W(8, "almost") - 0.2, "whoosh-soft", 1.2, 0.6),
  // G
  c(T_G + 0.1, "heavenly-shimmer", 3, 0.35),
  c(W(9, "peeked"), "pop-small-synth1", 1, 0.7),
  c(W(9, "marshmallow"), "boing", 0.8, 0.35),
  c(W(9, "cheeks"), "sparkle-synth", 1.5, 0.45),
  c(W(9, "eyes"), "ding-synth2", 1.5, 0.45),
  // H
  c(T_H, "whoosh-soft-synth2", 1.2, 0.5),
  c(L(10).start + 0.2, "crickets", 11, 0.18),
  c(W(10, "long"), "swipe-synth1", 1, 0.35),
  ...each([0, 0.35], "pop-small-synth2", 0.8, 0.5).map((q) => ({ ...q, at: q.at + W(10, "flutterflutter") })),
  c(W(10, "wobblewobble"), "boing", 0.8, 0.5),
  c(L(11).start, "gasp", 1, 0.45),
  c(L(11).start + 0.25, "squeak", 0.8, 0.45),
  c(W(11, "wiggly"), "whoosh-soft-synth1", 1, 0.35),
];
