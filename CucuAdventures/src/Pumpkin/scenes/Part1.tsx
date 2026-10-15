import React from "react";
import { Flicker, Kid, Pumpkin, Toby } from "../cast";
import { Cue, c, each } from "../cues";
import { Burst, FallingLeaves, Patch, Pie, Shot, SoftGlow, TextBubble, Title, Twinkle, Web, at, camAt, patchRow } from "../kit";
import { P, TITLE_FONT, backOut, bump, clamp01, ease, mix, ol, pop, ramp, window4 } from "../theme";
import { L, S, W, WE, talk } from "../timing";
import { AutumnTree, Bubble, Clouds, Fence, GROUND, GardenDecor, Ground, Hills, House, LeafLitter, Sky, Vines, VillageBell } from "../world";

// Part 1 (0:00 – ~1:40): the hook, the title, Pumpkin Patch Village and Toby's one problem.
// Shots: A night patch + lights out · B Flicker meets Toby · C title · D "guess?" GLOW · E the garden · F getting ready ·
// G glowing paths · H the patch, then Toby at the very end.

export const T_A = 0;
export const T_B = L(1).start - 0.25;
export const T_C = L(3).start - 0.2;
export const T_D = S(2).start;
export const T_E = L(5).start - 0.15;
export const T_F = L(6).start - 0.15;
export const T_G = L(7).start - 0.15;
export const T_H = L(8).start - 0.15;

// ---------- the night patch (A, B, C) and the dusk patch (D) ----------

const ROW1 = patchRow(800, 120, 1300, 0.62);
const ROW2 = patchRow(980, 80, 1260, 0.78, 5);
const TOBY_AT: [number, number] = [1600, 960];

const NightBg: React.FC<{ t: number; lit: number; sky?: "night" | "dusk"; moonX?: number }> = ({ t, lit, sky = "night", moonX = 1560 }) => (
  <g>
    <Sky sky={sky} t={t} sunX={moonX} sunY={sky === "dusk" ? 260 : 190} moon={sky === "night"} stars={sky === "night"} />
    <Clouds sky={sky} t={t} list={[[300, 150, 0.9], [1000, 110, 0.7]]} />
    <Hills sky={sky} horizon={600} />
    <House x={200} y={600} s={0.5} wall={P.wallB} roof={P.roofB} lean={-5} lit={lit} web />
    <House x={420} y={590} s={0.55} wall={P.wallA} roof={P.roofA} lean={6} lit={lit} tall={1.2} />
    <House x={1500} y={592} s={0.5} wall={P.wallC} roof={P.roofC} lean={-7} lit={lit} web />
    <House x={1720} y={600} s={0.52} wall={P.wallD} roof={P.roofA} lean={5} lit={lit} tall={1.1} />
  </g>
);

const PatchGround: React.FC<{ sky: "night" | "dusk"; t?: number }> = ({ sky, t = 0 }) => (
  <g>
    <Ground sky={sky} y={760} />
    <GardenDecor t={t} fenceY={760} night bushes={[90, 380, 680, 980, 1290, 1860, 2160]} flowers={[[150, 1066], [480, 1068], [800, 1066], [1120, 1068], [1420, 1066], [1840, 1066], [2060, 1068], [1400, 905, 1], [1800, 880, 1], [2030, 960, 1]]} />
    <Vines y={830} />
    <Vines y={1000} />
    <LeafLitter y0={1030} y1={1070} n={12} seed={3} />
  </g>
);

// A: every pumpkin glows except Toby … then every light goes out
const ShotA: React.FC<{ t: number }> = ({ t }) => {
  const out = W(0, "out");
  const g = (i: number) => 1 - ramp(t, out - 0.05 + i * 0.012, out + 0.2 + i * 0.012);
  const lit = 1 - ramp(t, out, out + 0.3);
  const cam = camAt(t, [
    [0, 960, 560, 1],
    [W(0, "Toby"), 1300, 700, 1.3],
    [T_B, 1420, 760, 1.45],
  ]);
  const dark = ramp(t, out, out + 0.3) * 0.22;
  return (
    <Shot
      cam={cam}
      bg={<NightBg t={t} lit={lit} />}
      world={
        <g>
          <PatchGround sky="night" t={t} />
          <Patch t={t} spots={ROW1} glow={(i) => g(i)} mood={() => (t > out + 0.2 ? "wow" : "smile")} />
          <Patch t={t} spots={ROW2} glow={(i) => g(i + 3)} mood={() => (t > out + 0.2 ? "wow" : "happy")} />
          {at(TOBY_AT[0], TOBY_AT[1] - bump(t, W(0, "except"), W(0, "except") + 0.5) * 30, <Toby t={t} s={1.15} mood={t > out ? "wow" : t > W(0, "Toby") ? "sad" : "smile"} look={t > out ? [0, -0.6] : [-0.7, 0]} />)}
        </g>
      }
      screen={dark > 0 ? <rect x={0} y={0} width={1920} height={1080} fill="#1a1050" opacity={dark} /> : null}
    />
  );
};

// B: Flicker flies in and lands on Toby: "Are you a pumpkin, or a very round rock?"
const ShotB: React.FC<{ t: number }> = ({ t }) => {
  const land = L(1).start + 0.8;
  const hopOff = L(2).start - 0.1;
  const head: [number, number] = [1648, 752];
  const fly = ease(ramp(t, T_B, land));
  const off = ease(ramp(t, hopOff, hopOff + 0.6));
  const fx = mix(mix(1180, head[0], fly), 1760, off);
  const fy = mix(mix(600, head[1], fly) - Math.sin(fly * Math.PI) * 80, 740, off) + (fly < 1 || off > 0 ? Math.sin(t * 6) * 8 : 0);
  const cam = camAt(t, [
    [T_B, 1560, 830, 2.2],
    [T_C, 1600, 840, 2.35],
  ]);
  const tobyTalk = talk("TOBY", t);
  return (
    <Shot
      cam={cam}
      bg={<NightBg t={t} lit={1} />}
      world={
        <g>
          <PatchGround sky="night" t={t} />
          <Patch t={t} spots={ROW1} glow={() => 1} mood={() => "happy"} look={[0.8, 0]} />
          <Patch t={t} spots={ROW2} glow={() => 1} mood={() => "happy"} look={[0.8, 0]} />
          {at(TOBY_AT[0], TOBY_AT[1] - bump(t, W(2, "pumpkin"), W(2, "pumpkin") + 0.45) * 40, <Toby t={t} s={1.15} mood={t < L(2).start ? "wow" : tobyTalk > 0 ? "smile" : "happy"} talk={tobyTalk} look={off > 0.5 ? [0.8, -0.3] : [0.2, -1]} squash={-bump(t, W(2, "pumpkin"), W(2, "pumpkin") + 0.45) * 0.3} />)}
          {at(fx, fy, <Flicker t={t} s={0.62} face={fly < 1 ? 1 : -1} talk={talk("FLICKER", t)} mood={t > W(1, "rock") ? "laugh" : "smile"} />)}
        </g>
      }
    />
  );
};

// C: the title card over the glowing patch
const ShotC: React.FC<{ t: number }> = ({ t }) => {
  const cam = camAt(t, [
    [T_C, 1350, 760, 1.5],
    [T_C + 1.6, 960, 600, 1.0],
  ]);
  const tp = ramp(t, L(3).start + 0.5, L(3).start + 1.0);
  return (
    <Shot
      cam={cam}
      bg={<NightBg t={t} lit={1} moonX={1700} />}
      world={
        <g>
          <PatchGround sky="night" t={t} />
          <Patch t={t} spots={ROW1} glow={() => 1} mood={() => "happy"} />
          <Patch t={t} spots={ROW2} glow={() => 1} mood={() => "happy"} />
          {at(TOBY_AT[0], TOBY_AT[1], <Toby t={t} s={1.15} mood="happy" glow={0} look={[-0.4, -0.6]} />)}
          {at(1648, 752 + Math.sin(t * 6) * 6, <Flicker t={t} s={0.62} face={-1} mood="happy" />)}
        </g>
      }
      screen={
        <g>
          <Title x={960} y={70} lines={[["TOBY", 150], ["the Little Pumpkin", 76], ["Who Saved Halloween", 76]]} pop={tp} />
          <Burst t={t} at={L(3).start + 0.6} x={960} y={200} r={330} n={12} dur={1.6} />
          {tp >= 1 && [[560, 120], [1360, 110], [620, 360], [1310, 380]].map(([x, y], i) => <Twinkle key={i} x={x} y={y} r={14 + Math.sin(t * 4 + i) * 5} o={0.9} rot={t * 40} />)}
        </g>
      }
    />
  );
};

// D: "Can you guess …?" → GLOW! Every pumpkin lights up, except Toby
const ShotD: React.FC<{ t: number }> = ({ t }) => {
  const q = W(4, "guess");
  const gw = W(4, "Glow");
  const glowAt = (p: { x: number }) => ramp(t, gw - 0.05 + (p.x / 1920) * 0.45, gw + 0.25 + (p.x / 1920) * 0.45);
  const cam = camAt(t, [
    [T_D, 900, 690, 1.15],
    [W(4, "except") - 0.1, 900, 690, 1.15],
    [W(4, "Toby") + 0.3, 1480, 830, 1.7],
    [gw - 0.15, 1480, 830, 1.7],
    [gw + 0.7, 960, 640, 1.05],
  ]);
  const sad = t > W(4, "Toby") - 0.2;
  return (
    <Shot
      cam={cam}
      bg={<NightBg t={t} lit={ramp(t, gw, gw + 0.6)} sky="dusk" />}
      world={
        <g>
          <PatchGround sky="dusk" t={t} />
          <Patch t={t} spots={ROW1} glow={(_, p) => glowAt(p)} mood={() => (t > gw ? "happy" : "smile")} hop={() => bump(t, gw + 0.2, gw + 0.7) * 0.4} />
          <Patch t={t} spots={ROW2} glow={(_, p) => glowAt(p)} mood={() => (t > gw ? "happy" : "smile")} hop={() => bump(t, gw + 0.3, gw + 0.8) * 0.4} />
          {at(TOBY_AT[0], TOBY_AT[1], <Toby t={t} s={1.15} mood={sad ? (t > gw + 1.5 ? "think" : "sad") : "smile"} look={sad ? [-0.8, 0.3] : [-0.6, -0.4]} />)}
          <Burst t={t} at={gw + 0.3} x={600} y={760} r={260} n={10} dur={1.4} />
        </g>
      }
      screen={
        <g>
          {t < gw && <TextBubble x={960} y={180} w={200} h={190} text="?" size={170} pop={ramp(t, q, q + 0.35)} col="#8f4fe0" />}
          {t >= gw && <TextBubble x={960} y={180} w={520} h={190} text="GLOW!" size={140} pop={ramp(t, gw, gw + 0.35)} col="#ff8a1f" />}
        </g>
      }
    />
  );
};

// ---------- E: the garden in the village by day ----------

type Spot = { x: number; s: number; w: number; h: number; pear?: boolean; col: string; word?: string; seed: number };
const GARDEN: Spot[] = [
  { x: 130, s: 0.6, w: 1, h: 1, col: P.patchB, seed: 61 },
  { x: 360, s: 1.0, w: 1.55, h: 1.1, col: P.patchA, word: "Big", seed: 62 },
  { x: 620, s: 0.42, w: 0.9, h: 0.95, col: P.patchB, word: "tiny", seed: 63 },
  { x: 780, s: 0.55, w: 1, h: 1, col: P.patchA, seed: 64 },
  { x: 960, s: 0.75, w: 1.2, h: 0.92, col: P.roundy, word: "round", seed: 65 },
  { x: 1150, s: 0.5, w: 0.95, h: 1, col: P.patchB, seed: 66 },
  { x: 1320, s: 0.8, w: 0.8, h: 1.1, pear: true, col: P.pear, word: "pear", seed: 67 },
  { x: 1530, s: 0.58, w: 1.05, h: 1, col: P.patchA, seed: 68 },
  { x: 1760, s: 0.7, w: 1.1, h: 1, col: P.patchB, seed: 69 },
];

const DayVillageBg: React.FC<{ t: number; sky?: "day" | "afternoon" }> = ({ t, sky = "day" }) => (
  <g>
    <Sky sky={sky} t={t} sunX={1650} sunY={170} />
    <Clouds sky={sky} t={t} />
    <Hills sky={sky} horizon={620} />
    <AutumnTree x={90} y={640} s={0.8} palette={1} t={t} />
    <House x={330} y={660} s={0.85} wall={P.wallB} roof={P.roofB} lean={-6} />
    <House x={680} y={640} s={0.75} wall={P.wallA} roof={P.roofA} lean={7} tall={1.25} />
    <AutumnTree x={930} y={650} s={0.75} palette={2} t={t} />
    <House x={1180} y={650} s={0.8} wall={P.wallC} roof={P.roofC} lean={-5} />
    <VillageBell x={1520} y={700} s={0.8} />
    <AutumnTree x={1800} y={660} s={0.9} palette={0} t={t} />
  </g>
);

const ShotE: React.FC<{ t: number }> = ({ t }) => {
  const wordT = (s: Spot) => (s.word ? W(5, s.word) : -1);
  const all = W(5, "bright");
  const cam = camAt(t, [
    [T_E, 960, 640, 1.0],
    [W(5, "Big") - 0.4, 560, 720, 1.25],
    [W(5, "tiny"), 700, 740, 1.3],
    [W(5, "round"), 980, 730, 1.3],
    [W(5, "pear"), 1250, 720, 1.25],
    [T_F, 1100, 660, 1.08],
  ]);
  return (
    <Shot
      cam={cam}
      bg={<DayVillageBg t={t} />}
      world={
        <g>
          <Ground sky="day" y={740} />
          <Fence x0={-20} x1={1940} y={790} />
          <GardenDecor t={t} fenceY={790} bushes={[40, 300, 560, 840, 1120, 1420, 1700, 1950]} />
          <LeafLitter y0={800} y1={1060} n={22} />
          <Vines y={985} />
          <GardenDecor t={t} fenceY={790} flowers={[[240, 1062], [500, 1064], [700, 1062], [870, 1066], [1060, 1062], [1240, 1066], [1430, 1062], [1650, 1066], [1880, 1062]]} />
          {GARDEN.map((s, i) => {
            const w = wordT(s);
            const hop = Math.max(w > 0 ? bump(t, w - 0.05, w + 0.5) : 0, bump(t, all + i * 0.08, all + 0.4 + i * 0.08) * 0.5);
            return (
              <g key={i}>
                {at(s.x, 1010 - hop * 50, <Pumpkin t={t} s={s.s} col={s.col} w={s.w} h={s.h} pear={s.pear} seed={s.seed} mood={w > 0 && t > w ? "happy" : "smile"} squash={-hop * 0.35} leaves={i % 2 ? "tiny" : "big"} />)}
                {w > 0 && <Burst t={t} at={w} x={s.x} y={1010 - s.s * 190} r={90 * s.s + 40} n={6} dur={1} />}
              </g>
            );
          })}
        </g>
      }
    />
  );
};

// ---------- F: the village gets ready for Halloween ----------

const LANTERNS = [420, 520, 620, 720, 820, 920];
const lanternY = (x: number) => 330 + Math.sin(((x - 360) / 620) * Math.PI) * 70;
const FLAGS = "HALLOWEEN".split("");

const ShotF: React.FC<{ t: number }> = ({ t }) => {
  const webT = W(6, "spiderwebs");
  const lanT = W(6, "lanterns");
  const pieT = W(6, "pies");
  const halT = W(6, "Halloween");
  const cam = camAt(t, [
    [T_F, 760, 680, 1.12],
    [T_G, 1060, 680, 1.12],
  ]);
  const walk = ease(ramp(t, pieT - 0.8, T_G));
  const witchX = mix(1180, 940, walk);
  return (
    <Shot
      cam={cam}
      bg={
        <g>
          <Sky sky="afternoon" t={t} sunX={1700} sunY={160} />
          <Clouds sky="afternoon" t={t} />
          <Hills sky="afternoon" horizon={640} />
        </g>
      }
      world={
        <g>
          <Ground sky="afternoon" y={780} />
          <House x={260} y={800} s={0.95} wall={P.wallB} roof={P.roofB} lean={-5} />
          <AutumnTree x={460} y={790} s={0.8} palette={0} t={t} />
          <House x={1180} y={800} s={1.0} wall={P.wallA} roof={P.roofA} lean={5} tall={1.1} />
          <AutumnTree x={1480} y={790} s={0.85} palette={2} t={t} />
          <House x={1800} y={800} s={0.95} wall={P.wallC} roof={P.roofC} lean={-6} />
          {/* spiderwebs pop onto the house corners */}
          {at(260 - 104 * 0.95 + 4, 800 - 200 * 0.95 + 4, <Web g={ramp(t, webT, webT + 0.4)} s={0.9} />)}
          {at(1180 + 104 + 8, 800 - 220 + 4, <Web g={ramp(t, webT + 0.25, webT + 0.65)} s={0.9} flip />)}
          {at(1800 - 104 * 0.95 + 4, 800 - 200 * 0.95 + 4, <Web g={ramp(t, webT + 0.5, webT + 0.9)} s={0.9} />)}
          {/* the lantern string the hero hangs */}
          <path d={`M 360 330 Q 670 470 980 330`} fill="none" stroke="#5a3a6e" strokeWidth={3} />
          {LANTERNS.map((x, i) => {
            const p = pop(t, lanT + i * 0.18, 0.35);
            return p <= 0 ? null : <g key={x} transform={`translate(${x} ${lanternY(x) + 24}) scale(${p})`}><LanternBall col={["#ff7a1c", "#ffcf2e", "#ff5c9a", "#7b5cff"][i % 4]} /></g>;
          })}
          {/* HALLOWEEN bunting */}
          <path d="M 1260 300 Q 1560 360 1860 300" fill="none" stroke="#5a3a6e" strokeWidth={3} />
          {FLAGS.map((ch, i) => {
            const x = 1290 + i * 66;
            const y = 300 + Math.sin(((x - 1260) / 600) * Math.PI) * 30;
            const p = pop(t, halT + i * 0.06, 0.3);
            const col = ["#ff7a1c", "#8f4fe0", "#ffcf2e", "#3ec98a"][i % 4];
            return p <= 0 ? null : (
              <g key={i} transform={`translate(${x} ${y}) scale(${p})`}>
                <path d="M -28 0 L 28 0 L 0 62 Z" fill={col} {...ol(col, 2)} />
                <text x={0} y={34} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={32} fill={i % 4 === 2 ? "#5a2fa8" : "#ffffff"} stroke="none">
                  {ch}
                </text>
              </g>
            );
          })}
          {/* kids */}
          {at(400, 1010, <Kid t={t} s={1.15} c="pirate" seed={4} armR={-140 + Math.sin(t * 8) * 15} />)}
          {at(700, 1010, <Kid t={t} s={1.15} c="hero" seed={2} armR={-165} armL={-150} />)}
          {at(witchX, 1010 + Math.abs(Math.sin(t * 7)) * -6 * (walk > 0 && walk < 1 ? 1 : 0), <KidWithPie t={t} c="witch" s={1.12} pie={t > pieT - 0.8} />)}
          {at(1560, 1010, <KidWithPie t={t} c="teddy" s={1.08} pie={t > pieT - 0.3} />)}
          <FallingLeaves t={t} n={10 + Math.round(ramp(t, W(6, "leaves") - 0.5, W(6, "leaves")) * 10)} y0={-60} y1={1040} />
          <Burst t={t} at={halT} x={1560} y={330} r={200} n={9} dur={1.2} />
        </g>
      }
    />
  );
};

const LanternBall: React.FC<{ col: string }> = ({ col }) => (
  <g>
    <circle r={40} fill={P.glow} opacity={0.3} />
    <rect x={-8} y={-26} width={16} height={8} rx={2} fill="#5a3a6e" />
    <ellipse cx={0} cy={0} rx={20} ry={22} fill={col} {...ol(col, 2)} />
  </g>
);

const KidWithPie: React.FC<{ t: number; c: "witch" | "teddy" | "pirate"; s: number; pie: boolean }> = ({ t, c: costume, s, pie }) => (
  <g>
    <Kid t={t} s={s} c={costume} armL={pie ? -42 : 18} armR={pie ? 42 : -18} seed={costume === "witch" ? 1 : 6} />
    {pie && at(0, -74 * s, <Pie s={0.85 * s} t={t} />)}
  </g>
);

// ---------- G: Halloween night: glowing pumpkins light the paths for the children ----------

const bez = (u: number): [number, number] => {
  const p = [
    [-100, 1060],
    [620, 1060],
    [1150, 690],
    [2060, 760],
  ];
  const m = 1 - u;
  return [
    m * m * m * p[0][0] + 3 * m * m * u * p[1][0] + 3 * m * u * u * p[2][0] + u * u * u * p[3][0],
    m * m * m * p[0][1] + 3 * m * m * u * p[1][1] + 3 * m * u * u * p[2][1] + u * u * u * p[3][1],
  ];
};
const depth = (y: number) => 0.32 + clamp01((y - 700) / 360) * 0.5;
const PATH_PUMPKINS = Array.from({ length: 22 }, (_, i) => {
  const u = (Math.floor(i / 2) + 0.4) / 11;
  const [x, y] = bez(u);
  const side = i % 2 ? 1 : -1;
  const d = depth(y);
  return { x: x + side * 26 * d, y: y + side * 150 * d, s: d * 0.55, seed: 80 + i, col: i % 3 ? P.patchA : P.patchB };
}).sort((a, b) => a.y - b.y);

const ShotG: React.FC<{ t: number }> = ({ t }) => {
  const glowT = W(7, "glowed");
  const g = 0.55 + 0.45 * ramp(t, glowT, glowT + 0.6);
  const cam = camAt(t, [
    [T_G, 820, 800, 1.3],
    [T_H, 1120, 760, 1.3],
  ]);
  const kids: { c: "witch" | "hero" | "pirate" | "teddy" | "monster"; u0: number }[] = [
    { c: "witch", u0: 0.3 },
    { c: "hero", u0: 0.25 },
    { c: "monster", u0: 0.2 },
    { c: "pirate", u0: 0.15 },
  ];
  const ground = GROUND.night;
  const pathD = Array.from({ length: 41 }, (_, i) => bez(i / 40));
  const halfW = (y: number) => 140 * depth(y);
  const top = pathD.map(([x, y]) => `${x} ${y - halfW(y)}`).join(" L ");
  const bot = [...pathD].reverse().map(([x, y]) => `${x} ${y + halfW(y)}`).join(" L ");
  const actors = [
    ...PATH_PUMPKINS.map((p, i) => ({ y: p.y, el: <g key={`p${i}`}>{at(p.x, p.y, <Pumpkin t={t + i} s={p.s} col={p.col} glow={g} seed={p.seed} mood="happy" leaves={i % 2 ? "tiny" : "big"} />)}</g> })),
    ...kids.map((k, i) => {
      const u = k.u0 + (t - T_G) * 0.024;
      const [x, y] = bez(u);
      const s = depth(y) * 1.05;
      const bob = Math.abs(Math.sin(t * 7 + i)) * 8 * s;
      return { y, el: <g key={`k${i}`}>{at(x, y - bob, <Kid t={t} s={s} c={k.c} basket seed={i + 3} armR={-20 + Math.sin(t * 7 + i) * 10} armL={20 - Math.sin(t * 7 + i) * 10} />)}</g> };
    }),
  ].sort((a, b) => a.y - b.y);
  return (
    <Shot
      cam={cam}
      bg={
        <g>
          <Sky sky="night" t={t} sunX={1650} sunY={170} />
          <Clouds sky="night" t={t} list={[[400, 140, 0.8], [1100, 100, 0.6]]} />
          <Hills sky="night" horizon={580} />
          <House x={420} y={580} s={0.45} wall={P.wallA} roof={P.roofA} lean={6} lit={1} />
          <House x={1300} y={575} s={0.45} wall={P.wallB} roof={P.roofB} lean={-6} lit={1} web />
          <House x={1560} y={585} s={0.5} wall={P.wallC} roof={P.roofC} lean={5} lit={1} />
        </g>
      }
      world={
        <g>
          <Ground sky="night" y={700} />
          <path d={`M ${top} L ${bot} Z`} fill={ground.path} stroke="#a37fc8" strokeWidth={2.6} />
          <SoftGlow id="pathglow" x={1000} y={860} r={700} o={0.35 * g} />
          {actors.map((a) => a.el)}
        </g>
      }
    />
  );
};

// ---------- H: every pumpkin dreamed of shining … then Toby, at the very end of the patch ----------

const HROW1 = patchRow(850, 120, 1260, 0.6, 2);
const HROW2 = patchRow(1010, 60, 1220, 0.75, 7);
const H_TOBY: [number, number] = [1690, 1000];
const DREAMS = [2, 5, 8];

const ShotH: React.FC<{ t: number }> = ({ t }) => {
  const dream = W(8, "dreamed");
  const well = W(8, "Well");
  const named = W(9, "Toby");
  const leaves = W(9, "leaves");
  const eyes = W(9, "sparkliest");
  const cheer = W(9, "cheerful");
  const help = W(9, "help");
  const tryT = W(10, "Toby") - 0.1;
  const noT = W(10, "not");
  const cam = camAt(t, [
    [T_H, 760, 680, 1.05],
    [well, 760, 680, 1.05],
    [L(9).start + 1.4, 1660, 850, 2.0],
    [L(9).end, 1680, 860, 2.15],
    [noT, 1690, 870, 2.4],
  ]);
  const trying = t > tryT && t < noT;
  const shake = trying ? Math.sin(t * 40) * 3 : 0;
  const hop = bump(t, named, named + 0.5) + bump(t, help, help + 0.45);
  const mood = t > noT ? "sad" : trying ? "sleep" : t > L(10).start ? "think" : t > cheer ? "laugh" : t > named ? "happy" : "smile";
  const look: [number, number] = t > noT ? [0, 0.9] : t > L(10).start ? [-0.6, 0] : t > named ? [0, 0] : [-0.8, -0.2];
  const squash = trying ? 0.45 : t > noT ? 0.12 : -hop * 0.3;
  const dreamOn = window4(t, dream, dream + 0.3, well - 0.2, well + 0.1);
  return (
    <Shot
      cam={cam}
      bg={<DayVillageBg t={t} sky="afternoon" />}
      world={
        <g>
          <Ground sky="afternoon" y={760} />
          <Fence x0={-20} x1={2420} y={800} />
          <GardenDecor t={t} fenceY={800} bushes={[60, 330, 600, 880, 1160, 1450, 1980, 2250]} />
          <Vines y={870} />
          <Vines y={1030} />
          <GardenDecor t={t} fenceY={800} flowers={[[140, 1066], [420, 1068], [700, 1066], [980, 1068], [1250, 1066], [1480, 1068], [1910, 1066], [2080, 1068]]} />
          <LeafLitter y0={1040} y1={1070} n={10} seed={6} />
          <Patch t={t} spots={HROW1} glow={() => 0} mood={() => "happy"} hop={(i) => bump(t, dream + i * 0.1, dream + 0.5 + i * 0.1) * 0.5} />
          <Patch t={t} spots={HROW2} glow={() => 0} mood={() => "happy"} hop={(i) => bump(t, dream + 0.2 + i * 0.1, dream + 0.7 + i * 0.1) * 0.5} />
          {/* full-colour dream clouds: each pumpkin dreams of glowing */}
          {dreamOn > 0 &&
            DREAMS.map((k, j) => {
              const p = HROW1[k];
              const bx = p.x + 40;
              const by = p.y - 300 * p.s - 130;
              const sc = backOut(clamp01((t - dream - j * 0.15) / 0.35)) * dreamOn;
              return sc <= 0 ? null : (
                <g key={k} transform={`translate(${bx} ${by}) scale(${sc}) translate(${-bx} ${-by})`}>
                  <Bubble x={bx} y={by} w={170} h={150} tail={[p.x, p.y - 200 * p.s]}>
                    <rect x={bx - 85} y={by - 75} width={170} height={150} fill="#5b3fb8" />
                    {at(bx, by + 55, <Pumpkin t={t} s={0.55} col={P.patchA} glow={1} mood="happy" />)}
                    <Twinkle x={bx - 50} y={by - 40} r={10} rot={t * 60} />
                    <Twinkle x={bx + 52} y={by - 30} r={8} rot={t * 60} />
                  </Bubble>
                </g>
              );
            })}
          {/* Toby's quiet corner: a little leaf pile by the fence */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path key={i} d="M -16 0 Q 0 -18 16 0 Q 0 18 -16 0 Z" fill={[P.treeLeafA, P.treeLeafB, P.treeLeafC][i % 3]} {...ol([P.treeLeafA, P.treeLeafB, P.treeLeafC][i % 3], 1.6)} transform={`translate(${1830 + (i % 4) * 22 - 30} ${1010 - Math.floor(i / 4) * 14}) rotate(${i * 50})`} />
          ))}
          {at(H_TOBY[0] + shake, H_TOBY[1] - hop * 40, <Toby t={t} s={1.15} mood={mood} look={look} squash={squash} wiggle={bump(t, named, named + 1.4) + (trying ? 0.6 : 0)} tongue={trying} />)}
          <Burst t={t} at={leaves} x={H_TOBY[0]} y={H_TOBY[1] - 200} r={70} n={6} dur={1.1} col="#c8ffb0" />
          <Burst t={t} at={eyes} x={H_TOBY[0]} y={H_TOBY[1] - 105} r={90} n={7} dur={1.2} />
          {/* the effort: little strain lines while he tries, then nothing */}
          {trying &&
            [-1, 1].map((k) => (
              <path key={k} d={`M ${H_TOBY[0] + k * 92} ${H_TOBY[1] - 120} l ${k * 18} -10 M ${H_TOBY[0] + k * 96} ${H_TOBY[1] - 96} l ${k * 22} 0 M ${H_TOBY[0] + k * 92} ${H_TOBY[1] - 72} l ${k * 18} 10`} stroke="#ff8a1f" strokeWidth={4} strokeLinecap="round" />
            ))}
        </g>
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
  [T_F, ShotF],
  [T_G, ShotG],
  [T_H, ShotH],
];

export const PART1_CUES: Cue[] = [
  // A
  c(0.1, "crickets", 9.5, 0.35),
  c(0.3, "heavenly-shimmer", 3, 0.6),
  c(W(0, "every"), "pop-small", 1, 0.6),
  c(W(0, "except"), "pop", 1, 0.8),
  c(W(0, "Toby"), "ding-synth", 1.5, 0.6),
  c(W(0, "out") - 0.05, "power-down", 1.6, 0.7),
  c(W(0, "parade"), "whoosh-soft", 1, 0.5),
  // B
  c(T_B, "whoosh-soft", 1, 0.6),
  c(L(1).start + 0.8, "pop-small", 1, 0.8),
  c(W(1, "rock"), "boing", 0.8, 0.5),
  c(W(2, "pumpkin"), "pop", 1, 0.8),
  c(W(2, "glow"), "sparkle-synth", 1.5, 0.6),
  // C
  c(T_C, "whoosh-soft", 1, 0.6),
  c(L(3).start + 0.5, "pop", 1, 0.9),
  c(L(3).start + 0.6, "heavenly-shimmer1", 3, 0.7),
  c(W(3, "Halloween"), "sparkle-synth", 1.5, 0.6),
  // D
  c(T_D, "whoosh-soft", 1, 0.7),
  c(W(4, "guess"), "pop", 1, 0.9),
  c(W(4, "guess") + 0.1, "ding", 1.5, 0.6),
  c(W(4, "Toby"), "pop-small", 1, 0.7),
  c(W(4, "Glow"), "heavenly-shimmer2", 3, 0.8),
  c(W(4, "Glow") + 0.05, "pop", 1, 0.8),
  c(W(4, "mattered"), "sparkle-synth", 1.5, 0.5),
  // E
  c(T_E, "swipe-synth", 0.8, 0.6),
  c(L(5).start + 0.5, "tweet", 2.5, 0.4),
  c(W(5, "Big"), "pop-synth", 1, 0.8),
  c(W(5, "tiny"), "pop-small-synth", 1, 0.8),
  c(W(5, "round"), "pop-synth1", 1, 0.8),
  c(W(5, "pear"), "boing", 0.8, 0.6),
  c(WE(5, "pear") + 0.2, "ding-synth1", 1.5, 0.5),
  // F
  c(T_F, "whoosh-soft", 1, 0.6),
  c(W(6, "leaves") - 0.3, "whoosh-soft-synth", 2, 0.5),
  c(W(6, "Halloween"), "ding", 1.5, 0.7),
  ...each([0, 0.18, 0.36].map((d) => W(6, "Halloween") + d), "pop-small", 0.6, 0.6),
  c(W(6, "spiderwebs"), "swipe", 0.6, 0.6),
  ...each(LANTERNS.map((_, i) => W(6, "lanterns") + i * 0.18), "pop-small-synth", 0.6, 0.55),
  c(W(6, "pies"), "pop", 1, 0.8),
  c(W(6, "delicious"), "ding-synth2", 1.5, 0.5),
  // G
  c(T_G, "whoosh-soft", 1, 0.6),
  c(T_G + 0.2, "crickets", 10, 0.3),
  c(W(7, "glowed"), "heavenly-shimmer", 3, 0.7),
  c(W(7, "children"), "footsteps", 3, 0.35),
  // H
  c(T_H, "swipe-synth1", 0.8, 0.6),
  ...each([0, 0.15, 0.3].map((d) => W(8, "dreamed") + d), "pop-small", 0.6, 0.7),
  c(W(8, "brightest"), "sparkle-synth", 1.5, 0.5),
  c(W(8, "Well"), "whoosh-soft", 1.5, 0.6),
  c(W(9, "Toby"), "boing", 0.8, 0.5),
  c(W(9, "leaves"), "pop-small", 0.8, 0.7),
  c(W(9, "sparkliest"), "sparkle-synth", 1.5, 0.6),
  c(W(9, "help"), "pop", 1, 0.7),
  c(W(10, "Toby") - 0.1, "squeak", 1, 0.5),
  c(W(10, "not") + 0.1, "sad-trombone", 1.8, 0.4),
];
