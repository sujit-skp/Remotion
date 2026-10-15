import React from "react";
import { AbsoluteFill } from "remotion";
import { Bella, Flicker, Goldie, Hedgehog, Mayor, Roundy, StarShape, Tickles, Toby } from "./cast";
import { Patch, SoftGlow, Twinkle, at, patchRow } from "./kit";
import { P, TITLE_FONT } from "./theme";
import { BigBell, Clouds, GardenDecor, Ground, Hills, House, Sky, Vines, Windmill } from "./world";

// Main-video thumbnails (16:9, no watermark), from the user's concepts (2026-10-15):
//   1 "WHY CAN'T TOBY GLOW?" (9.5)  ·  4 "TOBY SAVED HALLOWEEN!" (8.9)  ·  3 "RESCUE THE STAR!" (8.4)  ·  2 "THE LIGHTS WENT OUT!" (7.8)
// Render 8K PNG:  npx remotion still src/pumpkin.ts Pumpkin-Thumb1 <out.png> --scale=4 --frame=15
// Characters are scaled up 1.8–2.5×, Toby's eyes +15%, unlit Toby gets a white sticker outline, and the text never touches anyone.

const T = 0.5;
const TOBY_EYE = 1.35 * 1.15;

// White "sticker" outline around a character (only for unlit characters: a glow halo would turn into a white blob)
const StickerDefs: React.FC = () => (
  <defs>
    <filter id="sticker" x="-20%" y="-20%" width="140%" height="140%">
      <feMorphology in="SourceAlpha" operator="dilate" radius={7} result="grown" />
      <feFlood floodColor="#ffffff" />
      <feComposite in2="grown" operator="in" result="outline" />
      <feMerge>
        <feMergeNode in="outline" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
);

// Bold title lettering: yellow (or given) fill, thick dark-purple outline, drop shadow; centred lines
const Title: React.FC<{ lines: string[]; y: number; size: number; fill?: string; shadow?: string; x?: number }> = ({ lines, y, size, fill = "#ffd21f", shadow = "#ff8a1f", x = 960 }) => (
  <g>
    {lines.map((l, i) => (
      <g key={i}>
        <text x={x} y={y + i * size * 1.02 + 10} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill={shadow} stroke="#3a1f5c" strokeWidth={size * 0.2} strokeLinejoin="round" paintOrder="stroke fill">
          {l}
        </text>
        <text x={x} y={y + i * size * 1.02} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill={fill} stroke="#3a1f5c" strokeWidth={size * 0.16} strokeLinejoin="round" paintOrder="stroke fill">
          {l}
        </text>
      </g>
    ))}
  </g>
);

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ backgroundColor: "#2a1a4a" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <StickerDefs />
      {children}
    </svg>
  </AbsoluteFill>
);

// ---------- 1: "WHY CAN'T TOBY GLOW?" — Bella and Roundy shining on the left, plain Toby 2× on the right ----------
const Thumb1: React.FC = () => (
  <Frame>
    <Sky sky="night" t={T} sunX={1780} sunY={150} noOrb />
    <Hills sky="night" horizon={700} />
    <Ground sky="night" y={830} />
    <Vines y={1000} />
    <GardenDecor t={T} fenceY={830} night flowers={[[140, 1070], [1040, 1072], [1800, 1070]]} />
    <SoftGlow id="t1left" x={520} y={880} r={620} o={0.75} col="#ffe25a" />
    {at(330, 1040, <Bella t={T} s={1.35} glow={1} mood="happy" look={[0.7, 0]} />)}
    {at(760, 1045, <Roundy t={T} s={1.05} glow={1} mood="laugh" />)}
    {/* Toby, 2×, plain orange, with a white sticker outline */}
    <g filter="url(#sticker)">{at(1400, 1050, <Toby t={T} s={2.15} eye={TOBY_EYE} mood="sad" look={[-0.7, -0.3]} shadow={false} />)}</g>
    {/* Flicker perched on his leaf with a tiny light */}
    <SoftGlow id="t1fly" x={1440} y={640} r={90} o={0.9} col={P.flyBulb} />
    {at(1470, 655, <Flicker t={T} s={0.85} face={-1} mood="wow" />)}
    {/* the "?" bubble above his stem */}
    <g transform="translate(1240 410)">
      <circle r={88} fill="#ffffff" stroke="#3a1f5c" strokeWidth={8} />
      <text x={0} y={46} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={140} fill="#8f4fe0" stroke="none">
        ?
      </text>
      <circle cx={70} cy={92} r={18} fill="#ffffff" stroke="#3a1f5c" strokeWidth={6} />
      <circle cx={98} cy={128} r={10} fill="#ffffff" stroke="#3a1f5c" strokeWidth={5} />
    </g>
    <Title lines={["WHY CAN'T TOBY GLOW?"]} y={210} size={150} />
  </Frame>
);

// ---------- 4: "TOBY SAVED HALLOWEEN!" — giant glowing Toby with his star, Flicker, Goldie and Hiccup ----------
const Thumb4: React.FC = () => {
  const row = patchRow(880, 60, 1860, 0.42, 3);
  return (
    <Frame>
      <Sky sky="night" t={T} sunX={1760} sunY={150} noOrb />
      <Clouds sky="night" t={T} list={[[220, 150, 0.7]]} />
      <Hills sky="night" horizon={700} />
      {[150, 420, 1500, 1770].map((x, i) => <House key={x} x={x} y={700} s={0.5} wall={[P.wallB, P.wallA, P.wallC, P.wallD][i]} roof={[P.roofB, P.roofC, P.roofA, P.roofB][i]} lit={1} />)}
      <Ground sky="night" y={820} />
      <Patch t={T} spots={row} glow={() => 1} mood={() => "happy"} />
      <SoftGlow id="t4hero" x={960} y={800} r={760} o={0.9} col="#ffe25a" />
      {/* sparkles */}
      {[[560, 470, 30], [1380, 430, 26], [700, 360, 20], [1260, 330, 22], [460, 720, 18], [1480, 760, 18]].map(([x, y, r], i) => <Twinkle key={i} x={x} y={y} r={r} rot={i * 20} col="#fff6b0" />)}
      {[[640, 560], [1300, 540]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><StarShape r={22} fill="#ffd21f" /></g>)}
      {at(960, 1045, <Toby t={T} s={2.45} eye={TOBY_EYE} glow={1} mood="laugh" starLeaf />)}
      {at(600, 700, <Flicker t={T} s={1.15} face={1} mood="laugh" />)}
      {at(1420, 640, <Goldie t={T} s={0.95} bright={1} mood="happy" look={[-0.8, 0.3]} />)}
      {at(1330, 1050, <Hedgehog t={T} s={1.15} face={-1} mood="laugh" seed={31} />)}
      {/* arched title */}
      <defs>
        <path id="t4arc" d="M 150 380 Q 960 40 1770 380" />
      </defs>
      <text fontFamily={TITLE_FONT} fontWeight={800} fontSize={112} fill="#3ec98a" stroke="#3a1f5c" strokeWidth={22} strokeLinejoin="round" paintOrder="stroke fill" transform="translate(0 9)">
        <textPath href="#t4arc" startOffset="50%" textAnchor="middle">
          TOBY SAVED HALLOWEEN!
        </textPath>
      </text>
      <text fontFamily={TITLE_FONT} fontWeight={800} fontSize={112} fill="#ffd21f" stroke="#3a1f5c" strokeWidth={17} strokeLinejoin="round" paintOrder="stroke fill">
        <textPath href="#t4arc" startOffset="50%" textAnchor="middle">
          TOBY SAVED HALLOWEEN!
        </textPath>
      </text>
    </Frame>
  );
};

// ---------- 3: "RESCUE THE STAR!" — Toby pushing the giant bell, Goldie peeking from the glowing gap ----------
const Thumb3: React.FC = () => {
  const bellX = 900;
  const bellY = 1040;
  const bs = 1.6;
  const rim = 130 * bs;
  const tilt = 20; // the left rim lifts (on Toby's side) so the glow leaks out and Goldie shows
  const pivot: [number, number] = [bellX + rim, bellY];
  const a = (tilt * Math.PI) / 180;
  const hx = pivot[0] + -rim * Math.cos(a) - -238 * bs * Math.sin(a);
  const hy = pivot[1] + -rim * Math.sin(a) + -238 * bs * Math.cos(a);
  const wm: [number, number] = [1640, bellY];
  const wheel: [number, number] = [wm[0] + 96 * 0.95, bellY - 130 * 0.95];
  return (
    <Frame>
      <Sky sky="night" t={T} sunX={300} sunY={150} noOrb />
      <Hills sky="night" horizon={720} />
      <path d={`M -100 1100 L -100 ${bellY - 40} Q 900 ${bellY - 110} 2020 ${bellY - 40} L 2020 1100 Z`} fill="#3fae8f" stroke="#2c7a64" strokeWidth={2.6} />
      <Windmill x={wm[0]} y={wm[1]} s={0.95} spin={20} />
      <path d={`M ${hx} ${hy} Q ${(hx + wheel[0]) / 2} ${(hy + wheel[1]) / 2 + 30} ${wheel[0]} ${wheel[1]}`} fill="none" stroke={P.rope} strokeWidth={8} strokeDasharray="14 5" strokeLinecap="round" />
      <SoftGlow id="t3gap" x={bellX - rim + 90} y={bellY - 60} r={320} o={1} col="#ffe25a" />
      <g transform={`translate(${pivot[0]} ${pivot[1]}) rotate(${tilt}) translate(${-pivot[0]} ${-pivot[1]})`}>
        <BigBell x={bellX} y={bellY} s={bs} light={1} t={T} />
      </g>
      {/* Goldie peeking out of the glowing gap under the lifted rim (in front, so she reads) */}
      {at(bellX - rim + 90, bellY - 68, <Goldie t={T} s={0.85} bright={1} mood="wow" look={[-0.8, -0.2]} />)}
      {/* golden stars bursting from the gap */}
      {[[700, 760, 26], [800, 700, 20], [880, 790, 22], [760, 880, 16]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 25})`}><StarShape r={r} fill="#ffd21f" /></g>)}
      {/* Toby leaning into the bell, eyes scrunched, with speed lines behind him */}
      {[0, 1, 2].map((k) => <path key={k} d={`M ${200 - k * 20} ${720 + k * 90} L ${80 - k * 20} ${720 + k * 90}`} stroke="#ffffff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />)}
      <g filter="url(#sticker)" transform="rotate(12 470 1040)">{at(470, 1040, <Toby t={T} s={2.2} eye={TOBY_EYE} mood="sleep" squash={0.2} shadow={false} wiggle={0.5} />)}</g>
      <Title lines={["RESCUE THE STAR!"]} y={215} size={156} />
    </Frame>
  );
};

// ---------- 2: "THE LIGHTS WENT OUT!" — the dark patch on the left, Toby in a spotlight rolling toward the windmill ----------
const Thumb2: React.FC = () => (
  <Frame>
    <Sky sky="deep" t={T} sunX={1750} sunY={150} noOrb />
    <Hills sky="deep" horizon={760} />
    {/* the dark hill and the windmill far away, with its blinking light */}
    <path d="M 1150 830 Q 1500 560 1950 700 L 1950 900 L 1150 900 Z" fill="#3a2f8a" stroke="#2c2370" strokeWidth={2.6} />
    <Windmill x={1640} y={660} s={0.42} spin={0} />
    <SoftGlow id="t2wm" x={1640} y={560} r={130} o={1} />
    <Twinkle x={1640} y={560} r={34} rot={15} col="#fff3a0" />
    <Ground sky="deep" y={880} />
    {/* the patch in the dark: surprised faces */}
    <g style={{ filter: "brightness(0.62) saturate(1.1)" }}>
      {at(280, 1040, <Bella t={T} s={1.15} mood="scared" look={[0.7, -0.2]} />)}
      {at(560, 1045, <Roundy t={T} s={0.9} mood="scared" look={[0.7, 0]} />)}
      {at(790, 1030, <Mayor t={T} s={0.85} mood="scared" armL={150} armR={-150} look={[0.6, 0]} />)}
    </g>
    {/* Toby in a spotlight, rolling off toward the windmill */}
    <SoftGlow id="t2spot" x={1270} y={900} r={360} o={1} col="#ffe9a0" />
    <g filter="url(#sticker)" transform="rotate(14 1270 960)">{at(1270, 1045, <Toby t={T} s={1.65} eye={TOBY_EYE} mood="wow" look={[0.8, -0.6]} shadow={false} />)}</g>
    <SoftGlow id="t2fly" x={1440} y={720} r={110} o={1} col={P.flyBulb} />
    {at(1450, 720, <Flicker t={T} s={1.0} face={1} mood="wow" />)}
    <Title lines={["THE LIGHTS WENT OUT!"]} y={215} size={146} fill="#ffd21f" shadow="#ff5c1f" />
  </Frame>
);

// numbered by the user's concept numbers
export const THUMBS: { n: number; C: React.FC; file: string }[] = [
  { n: 1, C: Thumb1, file: "thumb-1-why-cant-toby-glow" },
  { n: 4, C: Thumb4, file: "thumb-4-toby-saved-halloween" },
  { n: 3, C: Thumb3, file: "thumb-3-rescue-the-star" },
  { n: 2, C: Thumb2, file: "thumb-2-the-lights-went-out" },
];

// ================= Short covers (9:16, one design per Short, same style as the thumbnails) =================
// Render 8K PNG:  npx remotion still src/pumpkin.ts Pumpkin-Short-1-Cover <out.png> --scale=4 --frame=15   (4320×7680)

const VGROUND = 1610; // where characters stand; the story pill sits on the grass below

const VFrame: React.FC<{ children: React.ReactNode; glow?: boolean }> = ({ children, glow = false }) => (
  <AbsoluteFill style={{ backgroundColor: "#2a1a4a" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <StickerDefs />
      <defs>
        <linearGradient id="vsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2a8f" />
          <stop offset="0.55" stopColor="#5b3fb8" />
          <stop offset="1" stopColor="#8a5cd6" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={1920} fill="url(#vsky)" />
      {Array.from({ length: 34 }, (_, i) => <circle key={i} cx={(i * 337) % 1060 + 10} cy={(i * 191) % 1100 + 20} r={i % 5 ? 2.4 : 3.8} fill="#fff7c8" opacity={0.85} />)}
      <path d="M -40 1330 Q 250 1180 560 1290 Q 830 1190 1120 1300 L 1120 1920 L -40 1920 Z" fill="#7d55c8" stroke="#5b3fa0" strokeWidth={2.6} />
      <path d="M -40 1420 Q 540 1340 1120 1420 L 1120 1920 L -40 1920 Z" fill={glow ? "#46b88f" : "#3fae8f"} stroke="#2c7a64" strokeWidth={2.6} />
      {children}
      {/* the story name on the grass */}
      <g transform="translate(540 1790)">
        <rect x={-385} y={-50} width={770} height={100} rx={50} fill="#ffffff" stroke="#ff8a1f" strokeWidth={8} />
        <text x={0} y={18} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={52} fill="#8f4fe0" stroke="none">
          Toby the Little Pumpkin 🎃
        </text>
      </g>
    </svg>
  </AbsoluteFill>
);

const leaf = (x: number, y: number, rot: number, col: string) => (
  <path d="M -22 0 Q 0 -24 22 0 Q 0 24 -22 0 Z" fill={col} stroke="#c45a10" strokeWidth={2} transform={`translate(${x} ${y}) rotate(${rot})`} />
);

// 1 — SAY THE MAGIC WORDS!
const Cover1: React.FC = () => (
  <VFrame glow>
    <SoftGlow id="c1glow" x={540} y={1300} r={700} o={0.95} col="#ffe25a" />
    {[[180, 900, 30], [900, 760, 26], [300, 720, 20], [780, 1180, 22], [150, 1300, 18], [940, 1350, 18]].map(([x, y, r], i) => <Twinkle key={i} x={x} y={y} r={r} rot={i * 25} col="#fff6b0" />)}
    {at(540, VGROUND, <Toby t={T} s={3.0} eye={TOBY_EYE} glow={1} mood="laugh" starLeaf />)}
    {at(170, 960, <Flicker t={T} s={1.25} face={1} mood="laugh" />)}
    {at(900, 920, <Goldie t={T} s={1.0} bright={1} mood="happy" look={[-0.8, 0.3]} />)}
    <Title lines={["SAY THE", "MAGIC WORDS!"]} y={300} size={128} x={540} />
  </VFrame>
);

// 2 — COUNT TO 3 WITH TOBY!
const Cover2: React.FC = () => {
  const back = [...patchRow(1430, 40, 260, 0.36, 2), ...patchRow(1430, 820, 1040, 0.36, 5)];
  return (
    <VFrame>
      <Patch t={T} spots={back} glow={() => 1} mood={() => "happy"} />
      {/* Toby straining with all his might (unlit, sticker outline) */}
      {[-1, 1].map((k) => (
        <path key={k} d={`M ${540 + k * 290} ${VGROUND - 400} l ${k * 44} -26 M ${540 + k * 304} ${VGROUND - 300} l ${k * 52} 0 M ${540 + k * 290} ${VGROUND - 200} l ${k * 44} 26`} stroke="#ffd21f" strokeWidth={10} strokeLinecap="round" />
      ))}
      <g filter="url(#sticker)">{at(540, VGROUND, <Toby t={T} s={3.0} eye={TOBY_EYE} mood="sleep" tongue squash={0.3} wiggle={0.6} shadow={false} />)}</g>
      {(
        [
          ["1", 190, 980, "#ff8a1f"],
          ["2", 540, 860, "#8f4fe0"],
          ["3", 890, 980, "#3ec98a"],
        ] as const
      ).map(([n, x, y, c]) => (
        <g key={n} transform={`translate(${x} ${y})`}>
          <circle r={88} fill="#ffffff" stroke={c} strokeWidth={10} />
          <text x={0} y={46} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={130} fill={c} stroke="none">
            {n}
          </text>
        </g>
      ))}
      <Title lines={["COUNT TO 3", "WITH TOBY!"]} y={300} size={128} x={540} />
    </VFrame>
  );
};

// 3 — DON'T SNEEZE!
const Cover3: React.FC = () => (
  <VFrame>
    {at(690, VGROUND - 40, <Tickles t={T} s={1.2} mood="laugh" shake={0.4} look={[-0.7, 0.4]} />)}
    {[[130, 980], [960, 1080], [520, 1050], [250, 1250], [880, 1350], [600, 1300]].map(([x, y], i) => <g key={i}>{leaf(x, y, i * 50, [P.treeLeafA, P.treeLeafB, P.treeLeafC][i % 3])}</g>)}
    <g filter="url(#sticker)">{at(250, VGROUND + 20, <Toby t={T} s={2.0} eye={TOBY_EYE} mood="sleep" squash={0.3} shadow={false} />)}</g>
    {/* a leaf on his nose and one between his leaves */}
    {leaf(250, VGROUND + 20 - 150, 10, P.treeLeafC)}
    {leaf(262, VGROUND + 20 - 420, 70, P.treeLeafB)}
    <Title lines={["DON'T", "SNEEZE!"]} y={300} size={150} x={540} />
  </VFrame>
);

// 4 — RESCUE THE STAR!
const Cover4: React.FC = () => {
  const bx = 640;
  const by = VGROUND;
  const bs = 1.85;
  const rim = 130 * bs;
  const tilt = 18;
  const pivot: [number, number] = [bx + rim, by];
  const a = (tilt * Math.PI) / 180;
  const hx = pivot[0] + -rim * Math.cos(a) - -238 * bs * Math.sin(a);
  const hy = pivot[1] + -rim * Math.sin(a) + -238 * bs * Math.cos(a);
  return (
    <VFrame>
      <path d={`M ${hx} ${hy} Q ${(hx + 1120) / 2} ${hy - 120} 1120 ${hy - 330}`} fill="none" stroke={P.rope} strokeWidth={9} strokeDasharray="14 5" strokeLinecap="round" />
      <SoftGlow id="c4gap" x={bx - rim + 90} y={by - 60} r={330} o={1} col="#ffe25a" />
      <g transform={`translate(${pivot[0]} ${pivot[1]}) rotate(${tilt}) translate(${-pivot[0]} ${-pivot[1]})`}>
        <BigBell x={bx} y={by} s={bs} light={1} t={T} />
      </g>
      {at(bx - rim + 105, by - 80, <Goldie t={T} s={1.05} bright={1} mood="wow" look={[-0.8, -0.2]} />)}
      {[[560, 1180, 28], [700, 1110, 22], [430, 1260, 20]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 25})`}><StarShape r={r} fill="#ffd21f" /></g>)}
      <g filter="url(#sticker)" transform={`rotate(12 200 ${by})`}>{at(200, by, <Toby t={T} s={1.8} eye={TOBY_EYE} mood="sleep" squash={0.2} shadow={false} />)}</g>
      <Title lines={["RESCUE", "THE STAR!"]} y={300} size={150} x={540} />
    </VFrame>
  );
};

// 5 — 2 MAGIC WORDS!
const Cover5: React.FC = () => {
  const back = [...patchRow(1420, 40, 300, 0.38, 1), ...patchRow(1420, 780, 1040, 0.38, 7)];
  return (
    <VFrame glow>
      <path d="M 0 700 Q 540 820 1080 700" fill="none" stroke="#5a3a6e" strokeWidth={4} />
      {[90, 230, 370, 710, 850, 990].map((x, i) => (
        <g key={x} transform={`translate(${x} ${700 + Math.sin((x / 1080) * Math.PI) * 60 + 30})`}>
          <circle r={44} fill="#ffe25a" opacity={0.35} />
          <ellipse rx={22} ry={24} fill={["#ff7a1c", "#ffcf2e", "#ff5c9a", "#7b5cff"][i % 4]} stroke="#5a3a6e" strokeWidth={2} />
        </g>
      ))}
      <SoftGlow id="c5glow" x={540} y={1350} r={760} o={0.9} col="#ffe25a" />
      <Patch t={T} spots={back} glow={() => 1} mood={() => "laugh"} />
      {at(540, VGROUND, <Toby t={T} s={2.8} eye={TOBY_EYE} glow={1} mood="happy" />)}
      {/* his speech bubble */}
      <g transform="translate(540 880)">
        <rect x={-300} y={-80} width={600} height={160} rx={70} fill="#ffffff" stroke="#ff5c9a" strokeWidth={10} />
        <path d="M -30 76 L 0 140 L 34 76 Z" fill="#ffffff" stroke="#ff5c9a" strokeWidth={10} strokeLinejoin="round" />
        <rect x={-36} y={64} width={74} height={16} fill="#ffffff" />
        <text x={0} y={30} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={92} fill="#ff5c9a" stroke="none">
          THANK YOU!
        </text>
      </g>
      <Title lines={["2 MAGIC", "WORDS!"]} y={300} size={150} x={540} />
    </VFrame>
  );
};

export const SHORT_COVERS: { C: React.FC; file: string }[] = [
  { C: Cover1, file: "Short-1-Magic-Words-cover" },
  { C: Cover2, file: "Short-2-Count-To-3-cover" },
  { C: Cover3, file: "Short-3-Tickle-Sneeze-cover" },
  { C: Cover4, file: "Short-4-Bell-Trick-cover" },
  { C: Cover5, file: "Short-5-Two-Words-cover" },
];
