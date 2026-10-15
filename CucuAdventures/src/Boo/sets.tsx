import React from "react";
import { AbsoluteFill } from "remotion";
import { Bella, Flicker, Goldie, Hedgehog, Kid, Mayor, Pumpkin, Roundy, Tickles, Toby } from "../Pumpkin/cast";
import { Fence, House, Stage, Vines } from "../Pumpkin/world";
import { AtticGhost, Boo, Cape, CapeShadow, CostumeCart, HatTent, PirateShadow, Spark, TreatKettle, WitchHat } from "./cast";
import { ArchBridge, BGround, BHills, BLanternString, BSky, BigOldTree, CloudBed, GhostWindmill, GlowShrooms, HUB, LeafBed, LightPool, NightBush, NightClouds, NightStream, PuffTree, SAIL } from "./world";
import { B, P, TITLE_FONT, blend, ol } from "./theme";

// One still per set for the look sheet (t fixed). The film's scenes will reuse these sets with a camera.
const T = 0.5;
const at = (x: number, y: number, el: React.ReactNode, s = 1) => <g transform={`translate(${x} ${y})${s !== 1 ? ` scale(${s})` : ""}`}>{el}</g>;
const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: "#163a9e" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      {children}
    </svg>
  </AbsoluteFill>
);

// The village: a far row of small houses up the hillside and a fuller main row in front, in the episode-2 palette
// (mint, pink, cream, lilac, sky walls; teal, pink, blue, orange, purple roofs), all walls straight, windows lit.
// `skip` keeps x ranges clear (a windmill, a character's head, a speech bubble). Deterministic: same layout every frame.
const WALLS = ["#c9f5e6", "#ffe0f0", "#fff0d0", "#e6dcff", "#d6ecff", "#ffe6cc"];
const ROOFS = ["#3ec9b8", "#ff6f9a", "#5a7ae8", "#ff8a3a", "#9b5be0", "#e8475a"];
export const HouseRow: React.FC<{ y: number; s: number; lit: number; x0: number; x1: number; gap: number; seed: number; skip: [number, number][] }> = ({ y, s, lit, x0, x1, gap, seed, skip }) => {
  const n = Math.floor((x1 - x0) / gap) + 1;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const k = i + seed;
        const x = x0 + i * gap + (((k * 53) % 40) - 20) * s;
        if (skip.some(([a, b]) => x > a - 140 * s && x < b + 140 * s)) return null;
        const ks = s * (0.9 + ((k * 37) % 25) / 100);
        return <House key={i} x={x} y={y + ((k * 29) % 3) * 4 * s} s={ks} wall={WALLS[k % WALLS.length]} roof={ROOFS[(k * 5 + 1) % ROOFS.length]} lit={lit} tall={1 + ((k * 7) % 4) * 0.1} web={k % 4 === 1} />;
      })}
    </g>
  );
};
export const Village: React.FC<{ y: number; lit: number; s?: number; x0?: number; x1?: number; skip?: [number, number][] }> = ({ y, lit, s = 0.55, x0 = 90, x1 = 1830, skip = [] }) => (
  <g>
    <HouseRow y={y - 120 * s} s={s * 0.6} lit={lit} x0={x0 - 40} x1={x1 + 40} gap={200 * s} seed={3} skip={skip} />
    <HouseRow y={y} s={s} lit={lit} x0={x0} x1={x1} gap={330 * s} seed={0} skip={skip} />
  </g>
);

export const PatchRow: React.FC<{ y: number; x0: number; x1: number; s: number; glow: number; seed?: number; mood?: "smile" | "happy" | "scared" }> = ({ y, x0, x1, s, glow, seed = 0, mood = "smile" }) => {
  const n = Math.round((x1 - x0) / (190 * s)) + 1;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const k = i + seed;
        return at(x0 + (i * (x1 - x0)) / (n - 1), y + ((k * 13) % 3) * 6, <Pumpkin t={T + k} s={s * (0.85 + ((k * 37) % 30) / 100)} col={k % 2 ? P.patchA : P.patchB} w={0.95 + ((k * 23) % 30) / 100} glow={glow} seed={k + 40} mood={mood} leaves={k % 3 ? "tiny" : "big"} />);
      })}
    </g>
  );
};

export const JoinBubble: React.FC<{ x: number; y: number; text: string; size?: number; col?: string }> = ({ x, y, text, size = 64, col = "#fff6b0" }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-(text.length * size * 0.3) - 34} y={-size * 0.95} width={text.length * size * 0.6 + 68} height={size * 1.4} rx={size * 0.6} fill={col} {...ol(col, 3)} stroke="#ff8a1f" />
    <text x={0} y={size * 0.12} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill="#3a2147">
      {text}
    </text>
  </g>
);

// 1 · Hook: the moonlit patch; Boo hugs glowing Toby like a nightlight; Flicker lands on Boo's head
const HookPatch: React.FC = () => (
  <Frame>
    <BSky sky="moonlit" t={T} moonX={1600} moonY={180} />
    <NightClouds t={T} list={[[340, 160, 0.9], [980, 110, 0.7]]} />
    <BHills sky="moonlit" horizon={600} />
    <Village y={610} lit={1} s={0.5} />
    <BGround sky="moonlit" y={760} />
    <Fence x0={-20} x1={1940} y={800} col="#d8e2ff" />
    <Vines y={850} />
    <PatchRow y={830} x0={110} x1={1150} s={0.6} glow={1} />
    <NightBush x={1840} y={880} s={0.9} />
    <NightBush x={760} y={1080} s={0.8} col="#36c48f" berry="#ff6fae" />
    <GlowShrooms x={1050} y={1050} s={1.1} t={T} />
    <GlowShrooms x={180} y={1060} s={0.9} t={T} col="#7fe8ff" />
    {/* the wiggly shadow under the bush that Boo is scared of */}
    <ellipse cx={1820} cy={960} rx={150} ry={40} fill={B.shadow} opacity={0.55} />
    <LightPool x={1500} y={900} r={300} ground={1010} />
    {at(1560, 1010, <Toby t={T} s={1.15} mood="smile" glow={1} starLeaf look={[-0.4, -0.3]} />)}
    {at(1400, 1000, <Boo t={T} s={0.9} mood="scared" scared={0.7} arms="hug" look={[0.8, 0.3]} />)}
    {at(1405, 790, <Flicker t={T} s={0.6} face={1} mood="happy" />)}
    {at(420, 1030, <Pumpkin t={T} s={0.9} col={P.patchB} glow={1} mood="happy" seed={61} />)}
  </Frame>
);

// 2 · Windmill Hill at twilight: three attic ghosts loop around the sails; Boo peeks from the round attic window
const WindmillTwilight: React.FC = () => (
  <Frame>
    <BSky sky="twilight" t={T} moonX={360} moonY={170} />
    <NightClouds t={T} list={[[1500, 140, 0.8], [800, 90, 0.6]]} col="#c9a8ff" />
    <BHills sky="twilight" horizon={700} />
    <Village y={760} lit={1} s={0.32} skip={[[560, 1360]]} />
    <path d="M -200 1100 Q 300 1000 600 930 Q 960 820 1320 930 Q 1620 1000 2120 1100 Z" fill="#3fc29a" {...ol("#3fc29a")} />
    <PuffTree x={300} y={1060} s={0.55} palette={0} t={T} />
    <PuffTree x={1640} y={1070} s={0.6} palette={2} t={T} />
    <GhostWindmill x={960} y={980} s={0.8} spin={45} t={T} />
    {/* Boo in the round attic window (the window is 540 × 0.8 above the base) */}
    {at(960, 980 - 540 * 0.8 + 20, <Boo t={T} s={0.2} mood="scared" scared={0.5} look={[0.4, 0.8]} wave={0} />)}
    {at(560, 360, <AtticGhost t={T} s={0.55} kind={0} tilt={-18} />)}
    {at(1380, 300, <AtticGhost t={T} s={0.5} kind={1} tilt={22} face={-1} />)}
    {at(1280, 640, <AtticGhost t={T} s={0.48} kind={2} tilt={-10} mood="laugh" />)}
    <NightBush x={600} y={1000} s={0.7} col="#36b88a" />
    <NightBush x={1330} y={1010} s={0.6} col="#36b88a" />
  </Frame>
);

// 3 · Evening practice in the patch: Bella and Roundy glow, Boo tries his boo… meep! (counting bubbles)
const Practice: React.FC = () => (
  <Frame>
    <BSky sky="twilight" t={T} moonX={1650} moonY={150} />
    <BHills sky="twilight" horizon={600} />
    <Village y={620} lit={1} s={0.45} />
    <BGround sky="twilight" y={740} />
    <Fence x0={-20} x1={1940} y={790} col="#e6dcff" />
    <NightBush x={130} y={880} s={0.8} />
    <GlowShrooms x={1800} y={900} s={1} t={T} col="#7fe8ff" />
    {at(380, 1010, <Bella t={T} s={0.95} mood="happy" glow={0.9} />)}
    {at(1560, 1000, <Roundy t={T} s={0.85} mood="laugh" glow={0.8} />)}
    {at(1180, 1000, <Toby t={T} s={0.92} mood="happy" glow={1} starLeaf />)}
    {at(870, 930, <Boo t={T} s={0.85} mood="meep" blush={1} arms="up" />, 1)}
    {at(1010, 640, <Flicker t={T} s={0.55} face={-1} mood="happy" />)}
    <JoinBubble x={560} y={250} text="1…" />
    <JoinBubble x={960} y={200} text="2…" />
    <JoinBubble x={1360} y={250} text="3…" />
    <JoinBubble x={780} y={520} text="MEEP!" size={56} col="#ffd0e6" />
  </Frame>
);

// 4 · Halloween afternoon: the Mayor's prize cart; the little girl who wants to be a witch; Boo beside Toby at sunset
const CostumeSunset: React.FC = () => (
  <Frame>
    <BSky sky="sunset" t={T} moonX={1680} moonY={180} />
    <NightClouds t={T} list={[[300, 140, 0.9], [1100, 100, 0.7]]} col="#ffd0e0" />
    <BHills sky="sunset" horizon={620} />
    <Village y={650} lit={0.3} s={0.48} />
    <BGround sky="sunset" y={760} />
    <NightBush x={1840} y={860} s={0.8} col="#4fc45a" berry="#ff4f6f" />
    <NightBush x={110} y={900} s={0.8} col="#4fc45a" berry="#ffcf2e" />
    {at(820, 990, <CostumeCart t={T} />, 0.78)}
    {at(380, 1020, <Mayor t={T} s={0.8} mood="happy" talk={0.6} armR={-140} />)}
    {at(1180, 1030, <Kid t={T} s={0.78} c="witch" noHat mood="happy" armR={-150} seed={1} />)}
    {at(1330, 1030, <Kid t={T} s={0.72} c="hero" noHat mood="happy" seed={2} />)}
    {at(1720, 1010, <Toby t={T} s={0.9} mood="happy" glow={0.6} starLeaf />)}
    {at(1540, 950, <Boo t={T} s={0.7} mood="happy" arms="down" look={[-0.6, 0]} />)}
  </Frame>
);

// 5 · The Forest of Ticklish Trees: Toby's golden circle; the cape-and-fingers shadow on the trunk; Boo peeking over Toby
const ForestShadow: React.FC = () => (
  <Frame>
    <BSky sky="deep" t={T} moonX={1700} moonY={140} />
    <BHills sky="deep" horizon={640} />
    <PuffTree x={120} y={780} s={0.9} palette={0} />
    <PuffTree x={1820} y={790} s={0.95} palette={2} />
    <PuffTree x={1460} y={760} s={0.75} palette={1} />
    <BGround sky="deep" y={770} />
    <path d="M 500 1100 Q 760 900 900 790 L 1000 790 Q 1080 900 1400 1100 Z" fill="#b8a6ff" opacity={0.75} />
    <GlowShrooms x={300} y={1000} s={1} t={T} />
    <GlowShrooms x={1700} y={1020} s={0.9} t={T} col="#7fe8ff" />
    {/* the big tree the shadow falls on */}
    <PuffTree x={1220} y={800} s={1.25} palette={3} t={T} />
    {at(1220, 790, <CapeShadow t={T} s={0.85} />)}
    <LightPool x={660} y={880} r={330} ground={1000} />
    {at(676, 872, <Boo t={T} s={0.6} mood="scared" scared={1} arms="hug" look={[0.9, 0]} />)}
    {at(700, 1010, <Toby t={T} s={1} mood="smile" glow={1} starLeaf look={[0.8, -0.3]} />)}
    {at(880, 760, <Flicker t={T} s={0.55} face={1} mood="wow" />)}
  </Frame>
);

// 5b · The reveal: Tickles in the red cape; the leaf shower; Boo laughing in the moss with a leaf hat and the first sparkle
const ForestReveal: React.FC = () => (
  <Frame>
    <BSky sky="deep" t={T} moonX={300} moonY={150} />
    <BHills sky="deep" horizon={640} />
    <PuffTree x={1820} y={790} s={0.9} palette={3} />
    <PuffTree x={110} y={780} s={0.85} palette={2} />
    <BGround sky="deep" y={770} />
    <LightPool x={1100} y={760} r={460} ground={1000} />
    {at(1260, 1000, <Tickles t={T} s={0.78} talk={0.4} shake={0.3} look={[-0.6, 0.4]} />)}
    {at(1110, 735, <Cape mode="drape" t={T} />, 0.7)}
    <ellipse cx={560} cy={1010} rx={190} ry={44} fill="#4fd17a" {...ol("#4fd17a")} />
    {at(560, 1000, <Boo t={T} s={0.72} mood="laugh" hat="leaf" sparkle={1} arms="up" />)}
    {at(840, 1010, <Toby t={T} s={0.9} mood="laugh" glow={1} starLeaf />)}
    {at(720, 720, <Flicker t={T} s={0.55} face={-1} mood="wow" />)}
    {Array.from({ length: 10 }, (_, i) => (
      <path key={i} d="M 0 0 Q 12 -14 26 0 Q 12 14 0 0 Z" fill={[P.treeLeafA, P.treeLeafB, P.treeLeafC][i % 3]} {...ol(P.treeLeafA, 1.6)} transform={`translate(${420 + ((i * 97) % 300)} ${560 + ((i * 61) % 260)}) rotate(${i * 37})`} />
    ))}
  </Frame>
);

// 6 · The lantern bridge over the stream: the hopping pirate shadow, then Hiccup under the hat (shown both, left/right halves of the idea)
const BridgeNight: React.FC = () => (
  <Frame>
    <BSky sky="deep" t={T} moonX={1640} moonY={160} />
    <BHills sky="deep" horizon={620} />
    <PuffTree x={120} y={760} s={0.75} palette={1} />
    <PuffTree x={1800} y={760} s={0.8} palette={0} />
    <BGround sky="deep" y={750} />
    <NightStream y={860} t={T} />
    <ArchBridge x={960} y={850} w={820} />
    <GlowShrooms x={250} y={1050} s={1} t={T} />
    <NightBush x={1700} y={1060} s={0.8} />
    {at(960, 836, <HatTent t={T} s={0.62} />)}
    {at(1120, 836, <TreatKettle t={T} s={0.3} />)}
    <LightPool x={1500} y={900} r={300} ground={1040} />
    {at(1520, 1040, <Toby t={T} s={0.9} mood="smile" glow={1} starLeaf look={[-0.8, -0.3]} />)}
    {at(1360, 1000, <Boo t={T} s={0.62} mood="wow" scared={0.4} arms="hold" look={[-0.9, -0.2]} face={-1} />)}
    {at(1220, 690, <Flicker t={T} s={0.5} face={-1} />)}
    {/* the shadow version, small inset at top-left for the sheet */}
    <g transform="translate(960 260)">
      <rect x={-230} y={-200} width={460} height={300} rx={26} fill="#2a4fb0" stroke="#ffffff" strokeWidth={4} />
      {at(0, 60, <PirateShadow t={T} s={0.9} />)}
      <text x={0} y={-150} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={34} fill="#fff6b0">
        before the light
      </text>
    </g>
  </Frame>
);

// 7 · Windmill Hill, the climax: a cloud over the moon, the witch hat on the top sail, Boo bursting into starlight
const WindmillTop: React.FC = () => (
  <Frame>
    <BSky sky="deep" t={T} moonX={1500} moonY={200} cover={0.55} />
    <BHills sky="deep" horizon={760} />
    <path d="M -100 1100 L -100 900 Q 960 760 2020 900 L 2020 1100 Z" fill="#27a08f" {...ol("#27a08f")} />
    <GhostWindmill x={1060} y={1010} s={0.82} spin={45} t={T} attic={0.6} />
    {/* the witch hat snagged on the tip of the top sail */}
    {at(1060 + SAIL * 0.707 * 0.82, 1010 + (HUB - SAIL * 0.707) * 0.82 + 8, <WitchHat glow={1} />, 0.32)}
    {at(1420, 520, <Boo t={T} s={0.62} mood="happy" glow={1} arms="reach" look={[-0.8, -0.4]} />)}
    {at(1500, 120, <Goldie t={T} s={0.55} bright={1} mood="happy" />)}
    <LightPool x={500} y={900} r={300} ground={1040} />
    {at(470, 1040, <Toby t={T} s={0.9} mood="happy" glow={1} starLeaf look={[0.8, -0.8]} />)}
    {at(640, 1040, <Hedgehog t={T} s={1.0} face={1} mood="happy" hic={1} />)}
    {at(580, 760, <Flicker t={T} s={0.55} face={1} mood="happy" />)}
    <JoinBubble x={430} y={200} text="GLOW, BOO, GLOW!" size={54} />
  </Frame>
);

// 8 · The town square: the lanterns light up; Boo glowing above; the little witch gets her hat; Hiccup in the kettle
const TownSquare: React.FC = () => (
  <Frame>
    <BSky sky="moonlit" t={T} moonX={960} moonY={120} />
    <BHills sky="moonlit" horizon={560} />
    <HouseRow y={570} s={0.42} lit={1} x0={40} x1={1880} gap={150} seed={5} skip={[[780, 1330]]} />
    <House x={160} y={640} s={0.8} wall="#c9f5e6" roof="#3ec9b8" lit={1} web />
    <House x={460} y={630} s={0.7} wall="#ffe0f0" roof="#ff6f9a" lit={1} tall={1.2} />
    <House x={1460} y={630} s={0.7} wall="#fff0d0" roof="#5a7ae8" lit={1} tall={1.2} />
    <House x={1760} y={640} s={0.8} wall="#e6dcff" roof="#ff8a3a" lit={1} web />
    <BLanternString x0={120} x1={900} y={300} sag={40} lit={1} />
    <BLanternString x0={1020} x1={1800} y={300} sag={40} lit={0} />
    <rect x={-1400} y={660} width={4720} height={800} fill={B.stone} {...ol(B.stone)} />
    {Array.from({ length: 48 }, (_, i) => {
      const r = Math.floor(i / 12);
      return <ellipse key={i} cx={((i % 12) * 170 + (r % 2) * 85) - 20} cy={690 + r * 52} rx={58 + r * 6} ry={16 + r * 2} fill={blend(B.stone, "#ffffff", 0.14)} stroke="#8a9ae0" strokeWidth={2} />;
    })}
    <Stage x={960} y={760} w={480} />
    {at(960, 690, <Mayor t={T} s={0.6} mood="happy" armL={150} armR={-150} />)}
    {at(1200, 360, <Boo t={T} s={0.62} mood="happy" glow={1} arms="up" />)}
    <PatchRow y={870} x0={140} x1={560} s={0.5} glow={1} seed={2} mood="happy" />
    {at(1500, 1050, <Kid t={T} s={0.72} c="witch" mood="happy" armR={-150} basket />)}
    {at(1660, 1050, <Kid t={T} s={0.7} c="hero" seed={2} armL={150} />)}
    {at(1800, 1050, <Kid t={T} s={0.66} c="pirate" seed={3} />)}
    {at(700, 1050, <Bella t={T} s={0.66} glow={1} mood="happy" />)}
    {at(960, 1050, <Toby t={T} s={0.85} glow={1} mood="happy" starLeaf />)}
    {at(1215, 1000, <Hedgehog t={T} s={0.8} mood="laugh" hic={1} cap />)}
    {at(1200, 1050, <TreatKettle t={T} s={0.55} full={false} />)}
    {at(360, 1050, <Roundy t={T} s={0.6} glow={1} mood="laugh" />)}
    {[[1000, 280], [1100, 230], [1300, 260]].map(([x, y], i) => <Spark key={i} x={x} y={y} r={14} col={B.pearlGlow} />)}
  </Frame>
);

// 9 · Bedtime under the big old tree: Boo on a cloud bed with his star-badge, Toby on autumn leaves, the village below
const Bedtime: React.FC = () => (
  <Frame>
    <BSky sky="bedtime" t={T} moonX={1680} moonY={170} />
    <BHills sky="bedtime" horizon={760} />
    <Village y={820} lit={1} s={0.3} skip={[[480, 1060], [1160, 1700]]} />
    <path d="M -100 1100 L -100 960 Q 600 860 1200 920 Q 1700 960 2020 940 L 2020 1100 Z" fill="#34b8a0" {...ol("#34b8a0")} />
    <BigOldTree x={760} y={980} s={0.95} t={T} />
    {at(1500, 260, <Goldie t={T} s={0.5} bright={1} mood="happy" />)}
    {at(1080, 1010, <LeafBed x={0} y={0} />)}
    {at(1080, 990, <Toby t={T} s={0.85} mood="sleep" glow={0.5} starLeaf />)}
    {at(1140, 840, <Flicker t={T} s={0.45} face={-1} mood="sleep" glow={0.6} />)}
    {at(1400, 880, <CloudBed x={0} y={0} s={1.05} />)}
    {at(1400, 840, <Boo t={T} s={0.65} mood="sleep" glow={0.45} badge arms="hug" wave={0.3} />)}
    <NightBush x={250} y={1060} s={0.8} col="#2fc28a" />
  </Frame>
);

export const SETS: { name: string; C: React.FC }[] = [
  { name: "hook-patch", C: HookPatch },
  { name: "windmill-twilight", C: WindmillTwilight },
  { name: "practice", C: Practice },
  { name: "costume-sunset", C: CostumeSunset },
  { name: "forest-shadow", C: ForestShadow },
  { name: "forest-reveal", C: ForestReveal },
  { name: "bridge", C: BridgeNight },
  { name: "windmill-top", C: WindmillTop },
  { name: "town-square", C: TownSquare },
  { name: "bedtime", C: Bedtime },
];
