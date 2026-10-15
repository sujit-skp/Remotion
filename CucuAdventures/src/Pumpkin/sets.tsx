import React from "react";
import { AbsoluteFill } from "remotion";
import { Bella, Flicker, Goldie, Hedgehog, Kid, Mayor, Pumpkin, Roundy, Tickles, Toby } from "./cast";
import { P } from "./theme";
import { AutumnTree, BigBell, Bridge, Clouds, Cobbles, ForestTree, Glow, Ground, Hills, House, LanternString, LeafLitter, Fence, Rope, Sky, Stage, Stream, Vines, VillageBell, Windmill } from "./world";

// One still per set for the look sheet (t fixed). The film's scenes will reuse these sets with a camera.
const T = 0.5;
const at = (x: number, y: number, el: React.ReactNode) => <g transform={`translate(${x} ${y})`}>{el}</g>;

// A row of patch pumpkins; glow 0..1
const PatchRow: React.FC<{ y: number; x0: number; x1: number; s: number; glow: number; seed?: number; mood?: "smile" | "scared" | "happy" }> = ({ y, x0, x1, s, glow, seed = 0, mood = "smile" }) => {
  const n = Math.round((x1 - x0) / (190 * s)) + 1;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const k = i + seed;
        const pear = k % 7 === 3;
        return at(x0 + (i * (x1 - x0)) / (n - 1), y + ((k * 13) % 3) * 6, <Pumpkin t={T + k} s={s * (0.85 + ((k * 37) % 30) / 100)} col={k % 2 ? P.patchA : P.patchB} w={pear ? 0.8 : 0.95 + ((k * 23) % 30) / 100} h={pear ? 1.1 : 1} pear={pear} glow={glow} seed={k + 40} mood={mood} leaves={k % 3 ? "tiny" : "big"} />);
      })}
    </g>
  );
};

const Village: React.FC<{ y: number; lit: number; s?: number }> = ({ y, lit, s = 0.55 }) => (
  <g>
    <House x={200} y={y} s={s} wall={P.wallB} roof={P.roofB} lean={-5} lit={lit} web />
    <House x={420} y={y - 10} s={s * 1.1} wall={P.wallA} roof={P.roofA} lean={6} lit={lit} tall={1.2} />
    <House x={1500} y={y - 8} s={s} wall={P.wallC} roof={P.roofC} lean={-7} lit={lit} web />
    <House x={1720} y={y} s={s * 1.05} wall={P.wallD} roof={P.roofA} lean={5} lit={lit} tall={1.1} />
  </g>
);

// 1 · Hook: the patch at night, every pumpkin glowing except Toby
const PatchNight: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <Sky sky="night" t={T} sunX={1560} sunY={190} />
      <Clouds sky="night" t={T} list={[[300, 150, 0.9], [1000, 110, 0.7]]} />
      <Hills sky="night" horizon={600} />
      <Village y={600} lit={1} s={0.5} />
      <Ground sky="night" y={760} />
      <Vines y={830} />
      <PatchRow y={800} x0={120} x1={1300} s={0.62} glow={1} />
      <Vines y={1000} />
      <PatchRow y={980} x0={80} x1={1260} s={0.78} glow={1} seed={5} mood="happy" />
      {at(1600, 960, <Toby t={T} s={1.15} mood="smile" look={[0.6, -0.6]} />)}
      {at(1640, 650, <Flicker t={T} s={0.8} face={-1} mood="happy" />)}
    </svg>
  </AbsoluteFill>
);

// 2 · The village by day: crooked houses, autumn trees, the patch and the bell
const VillageDay: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <Sky sky="day" t={T} sunX={1650} sunY={170} />
      <Clouds sky="day" t={T} />
      <Hills sky="day" horizon={620} />
      <AutumnTree x={90} y={640} s={0.8} palette={1} />
      <House x={330} y={660} s={0.85} wall={P.wallB} roof={P.roofB} lean={-6} web />
      <House x={680} y={640} s={0.75} wall={P.wallA} roof={P.roofA} lean={7} tall={1.25} />
      <AutumnTree x={930} y={650} s={0.75} palette={2} />
      <House x={1180} y={650} s={0.8} wall={P.wallC} roof={P.roofC} lean={-5} web />
      <VillageBell x={1520} y={700} s={0.8} swing={12} />
      <AutumnTree x={1800} y={660} s={0.9} palette={0} />
      <Ground sky="day" y={740} />
      <Fence x0={-20} x1={1940} y={790} />
      <LeafLitter y0={800} y1={1060} n={22} />
      <Vines y={985} />
      {at(1490, 930, <Mayor t={T} s={0.78} mood="happy" talk={0.6} armR={-140} />)}
      {at(360, 1000, <Bella t={T} s={0.95} mood="happy" glow={0.9} />)}
      {at(720, 990, <Roundy t={T} s={0.82} mood="laugh" />)}
      {at(1010, 990, <Toby t={T} s={0.82} mood="sleep" tongue squash={0.4} wiggle={0.5} />)}
      {at(1130, 800, <Flicker t={T} s={0.6} face={-1} />)}
    </svg>
  </AbsoluteFill>
);

// 3 · Sunset: the lights go out, the blinking light far away on Windmill Hill
const LightsOut: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <Sky sky="dusk" t={T} sunX={300} sunY={300} />
      <Clouds sky="dusk" t={T} list={[[700, 160, 0.8], [1300, 120, 0.7]]} />
      <Hills sky="dusk" horizon={600} />
      <Windmill x={1560} y={470} s={0.32} spin={20} />
      <Glow x={1560} y={460} r={60} />
      <Ground sky="dusk" y={740} />
      <Village y={760} lit={0} s={0.45} />
      <Vines y={960} />
      {at(320, 990, <Bella t={T} s={0.9} mood="scared" />)}
      {at(640, 980, <Roundy t={T} s={0.75} mood="scared" />)}
      {at(1140, 990, <Mayor t={T} s={0.78} mood="scared" hop={30} armL={150} armR={-150} />)}
      {at(1450, 990, <Toby t={T} s={0.8} mood="wow" look={[0.8, -0.8]} />)}
      {at(1330, 790, <Flicker t={T} s={0.55} />)}
    </svg>
  </AbsoluteFill>
);

// 4 · The Forest of Ticklish Trees at dusk
const Forest: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <Sky sky="dusk" t={T} sunX={960} sunY={420} />
      <Hills sky="dusk" horizon={640} />
      {[[100, 740, 0.9, "#ff9a3a"], [380, 720, 0.8, "#ffcb2b"], [1500, 720, 0.85, "#ff6f4a"], [1800, 740, 0.95, "#ffb02e"]].map(([x, y, s, c], i) => (
        <ForestTree key={i} x={x as number} y={y as number} s={s as number} col={c as string} trunk="#9a5a3a" />
      ))}
      <Ground sky="dusk" y={760} />
      <path d="M 700 1100 Q 860 900 980 780 L 1060 780 Q 1100 900 1300 1100 Z" fill={P.path} {...{ stroke: "#d9a86a", strokeWidth: 2.6 }} />
      <LeafLitter y0={790} y1={1060} n={30} seed={4} />
      {at(1180, 1000, <Tickles t={T} s={0.8} talk={0.5} shake={0.2} look={[-0.6, 0.4]} />)}
      {at(640, 1000, <Toby t={T} s={0.9} mood="laugh" />)}
      {at(820, 760, <Flicker t={T} s={0.65} face={1} mood="happy" />)}
    </svg>
  </AbsoluteFill>
);

// 5 · The little wooden bridge, Hiccup stuck between the boards
const BridgeSet: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <Sky sky="night" t={T} sunX={1640} sunY={170} />
      <Hills sky="night" horizon={600} />
      {[[140, 720, 0.75, "#ff9a3a"], [1760, 720, 0.8, "#ffcb2b"], [1500, 700, 0.6, "#ff6f4a"]].map(([x, y, s, c], i) => (
        <ForestTree key={i} x={x as number} y={y as number} s={s as number} col={c as string} trunk="#9a5a3a" />
      ))}
      <Ground sky="night" y={740} />
      <Stream y={850} t={T} />
      <Bridge x={960} y={880} w={620} />
      <LeafLitter y0={760} y1={830} n={10} seed={2} />
      <LeafLitter y0={990} y1={1060} n={10} seed={7} />
      {at(980, 862, <Hedgehog t={T} s={1.15} face={-1} mood="scared" hic={1} />)}
      {at(1330, 1020, <Toby t={T} s={0.85} mood="smile" look={[-0.8, -0.2]} />)}
      {at(1080, 700, <Flicker t={T} s={0.6} face={-1} />)}
      <Glow x={1060} y={720} r={160} o={0.5} col={P.flyBulb} />
    </svg>
  </AbsoluteFill>
);

// 6 · Windmill Hill at night: the upside-down bell, the rope, Goldie dim
const WindmillHill: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <Sky sky="night" t={T} sunX={260} sunY={190} />
      <Clouds sky="night" t={T} list={[[900, 130, 0.8], [1600, 220, 0.6]]} />
      <path d="M -100 1100 L -100 760 Q 500 600 960 640 Q 1500 600 2020 760 L 2020 1100 Z" fill="#3fae8f" stroke="#2c7a64" strokeWidth={2.6} />
      <Windmill x={1340} y={770} s={0.9} spin={18} />
      <Rope x0={1426} y0={653} x1={720} y1={652} slack={50} />
      <BigBell x={720} y={900} s={1.05} light={1} t={T} />
      <LeafLitter y0={930} y1={1060} n={10} seed={9} />
      {at(330, 1010, <Toby t={T} s={0.85} mood="wow" look={[0.8, 0]} />)}
      {at(470, 760, <Flicker t={T} s={0.6} face={1} />)}
      {at(1000, 520, <Goldie t={T} s={0.7} bright={0.15} mood="sad" />)}
    </svg>
  </AbsoluteFill>
);

// 7 · The town square at night, glowing: the stage, lanterns, kids and pumpkins
const TownSquare: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <Sky sky="night" t={T} sunX={960} sunY={140} />
      <Hills sky="night" horizon={560} />
      <House x={170} y={640} s={0.8} wall={P.wallB} roof={P.roofB} lean={-6} lit={1} web />
      <House x={470} y={630} s={0.7} wall={P.wallA} roof={P.roofC} lean={5} lit={1} tall={1.2} />
      <House x={1450} y={630} s={0.7} wall={P.wallC} roof={P.roofA} lean={-5} lit={1} tall={1.2} />
      <House x={1750} y={640} s={0.8} wall={P.wallD} roof={P.roofB} lean={6} lit={1} web />
      <LanternString x0={120} x1={900} y={330} sag={40} />
      <LanternString x0={1020} x1={1800} y={330} sag={40} />
      <Cobbles y={660} />
      <Stage x={960} y={760} w={480} />
      {at(960, 690, <Mayor t={T} s={0.62} mood="happy" armL={150} armR={-150} />)}
      {at(1200, 420, <Goldie t={T} s={0.55} bright={1} mood="happy" />)}
      <PatchRow y={860} x0={140} x1={620} s={0.5} glow={1} seed={2} mood="happy" />
      <PatchRow y={860} x0={1300} x1={1780} s={0.5} glow={1} seed={8} mood="happy" />
      {at(1500, 1050, <Kid t={T} s={0.7} c="witch" basket armR={-150} />)}
      {at(1640, 1050, <Kid t={T} s={0.7} c="hero" seed={2} armL={150} />)}
      {at(1780, 1050, <Kid t={T} s={0.66} c="teddy" seed={3} />)}
      {at(140, 1050, <Kid t={T} s={0.7} c="pirate" seed={4} armL={150} />)}
      {at(280, 1050, <Kid t={T} s={0.66} c="monster" seed={5} />)}
      {at(640, 1050, <Bella t={T} s={0.7} glow={1} mood="happy" />)}
      {at(1260, 1050, <Roundy t={T} s={0.62} glow={1} mood="laugh" />)}
      {at(950, 1050, <Toby t={T} s={0.85} glow={1} mood="happy" />)}
      {at(820, 880, <Flicker t={T} s={0.5} />)}
    </svg>
  </AbsoluteFill>
);

export const SETS: { name: string; C: React.FC }[] = [
  { name: "patch-night", C: PatchNight },
  { name: "village-day", C: VillageDay },
  { name: "lights-out", C: LightsOut },
  { name: "forest", C: Forest },
  { name: "bridge", C: BridgeSet },
  { name: "windmill-hill", C: WindmillHill },
  { name: "town-square", C: TownSquare },
];
