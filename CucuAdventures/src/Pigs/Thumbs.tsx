// Thumbnails (16:9), Short covers (9:16) and Pinterest pins (2:3) for "The Three Little Pigs and the Big Sneezy Wolf".
// Each thumbnail is paired with a title in Package.md (title.py: 98–100, the thumbnail never repeats its title's words).
// No watermark; text never covers a character. 8K PNG:  npx remotion still src/pigs.ts PG-Thumb1 <out.png> --scale=4 --frame=0
// Covers: PG-Cover1…3 (--scale=4) · pins, exactly 1000×1500:  npx remotion still src/pigs.ts PG-Pin1 <out.png> --frame=0
import React from "react";
import { AbsoluteFill } from "remotion";
import { PIN_H, PIN_W, PinFooter, PinMoral } from "../brand/PinFrame";
import { Shot, camAt } from "./cam";
import { Barnaby, Penny, Pip, Puddles, Scooter, Tilly } from "./cast";
import { SneezeGust } from "./props";
import { S1, S2, S3, Short1Scene, Short2Scene, Short3Scene } from "./Shorts";
import { TITLE_FONT } from "./theme";
import { AT, ScreenFore, VALLEY_W, type VState, Valley, ValleySky, feetY } from "./valley";
import { COT, COTTAGE_FLOOR, Cottage } from "./world";

const T = 0.5;
const INK = "#2a1a5e";
const at = (x: number, y: number, el: React.ReactNode) => <g transform={`translate(${x} ${y})`}>{el}</g>;
const on = (x: number, el: React.ReactNode, dy = 0) => at(x, feetY(x) + dy, el);
const S = AT.straw;
const Wd = AT.woods;
const Hl = AT.hill;

// a framing of the valley [zoom, fx, fy] with the characters in it
const Place: React.FC<{ z: number; fx: number; fy: number; st?: Omit<VState, "t">; children?: React.ReactNode }> = ({ z, fx, fy, st = {}, children }) => {
  const cam = camAt(0, [[0, z, fx, fy]], VALLEY_W);
  return (
    <g>
      <ValleySky t={T} fx={cam.fx} />
      <Shot cam={cam}>
        <Valley st={{ t: T, seams: false, ...st }}>{children}</Valley>
      </Shot>
      <ScreenFore t={T} fx={cam.fx} z={cam.z} />
    </g>
  );
};
const Inside: React.FC<{ z: number; fx: number; fy: number; children: React.ReactNode }> = ({ z, fx, fy, children }) => (
  <g transform={`translate(960 540) scale(${z}) translate(${-fx} ${-fy})`}>
    <Cottage t={T}>{children}</Cottage>
  </g>
);

// big kids' lettering: thick navy outline, a coloured drop, a slight tilt
const Title: React.FC<{ text: string; x: number; y: number; size: number; fill?: string; rot?: number; anchor?: "start" | "middle" | "end" }> = ({ text, x, y, size, fill = "#ffe14a", rot = -4, anchor = "middle" }) => (
  <g transform={`rotate(${rot} ${x} ${y})`}>
    <text x={x} y={y + size * 0.09} textAnchor={anchor} fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill="#ff4f7a" stroke={INK} strokeWidth={size * 0.2} strokeLinejoin="round" paintOrder="stroke fill">
      {text}
    </text>
    <text x={x} y={y} textAnchor={anchor} fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.13} strokeLinejoin="round" paintOrder="stroke fill">
      {text}
    </text>
  </g>
);
const Frame: React.FC<{ w?: number; h?: number; children: React.ReactNode }> = ({ w = 1920, h = 1080, children }) => (
  <AbsoluteFill style={{ backgroundColor: "#55c2ff" }}>
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h}>
      {children}
    </svg>
  </AbsoluteFill>
);

// ---------- 1 · "BLESS YOU!" (title: 3 Little Pigs Bedtime Story | Huff, Puff and ACHOO!) — the first sneeze, the straw house flies
const Thumb1: React.FC = () => (
  <Frame>
    <Place z={1.3} fx={S + 1280} fy={590} st={{ strawLift: 0.42 }}>
      {on(S + 780, <Barnaby t={T} s={1.12} face="achoo" holdL="teacup" armL={40} armR={-30} tilt={6} />, 10)}
      {at(S + 840, feetY(S + 780) - 370, <SneezeGust p={0.5} s={1.2} t={T} />)}
      {on(S + 1820, <Pip t={T} s={1.2} mood="wow" wig={1} armL={110} armR={-110} look={[-0.8, 0]} />, 14)}
    </Place>
    <Title text="BLESS YOU!" x={1320} y={200} size={190} />
  </Frame>
);
// ---------- 2 · "NOT ONE BRICK!" (title: 3 Little Pigs and the Sneezy Wolf | Bedtime Story for Kids) — the biggest sneeze, the house stands
const Thumb2: React.FC = () => (
  <Frame>
    <Place z={1.06} fx={Hl + 2050} fy={520} st={{ vane: 70, shake: 1, arch: 3 }}>
      {on(Hl + 1380, <Barnaby t={T} s={1.12} face="achoo" holdL="teacup" armL={30} tilt={6} />, 6)}
      {at(Hl + 1440, feetY(Hl + 1380) - 370, <SneezeGust p={0.55} s={1.4} t={T} gold />)}
      {on(Hl + 2420, <Penny t={T} s={1.15} mood="laugh" hold="trowel" armR={-130} look={[-0.8, 0]} />, 6)}
      {on(Hl + 2610, <Pip t={T} s={1.12} mood="happy" look={[-0.8, 0]} />, 10)}
      {on(Hl + 2790, <Puddles t={T} s={1.12} mood="laugh" armL={130} look={[-0.8, 0]} />, 14)}
    </Place>
    <Title text="NOT ONE BRICK!" x={960} y={170} size={160} />
  </Frame>
);
// ---------- 3 · "HONEY TEA?" (title: The Wolf Only Had a Cold! | 3 Little Pigs Story for Kids) — the kind ending by the fire
const Thumb3: React.FC = () => (
  <Frame>
    <Inside z={1.32} fx={1800} fy={640}>
      {at(COT.armchair, COTTAGE_FLOOR - 92, <Barnaby t={T} s={0.86} face="happy" sit blanket hold="mug" armR={-100} cold={0.3} />)}
      {at(COT.armchair + 390, COTTAGE_FLOOR + 60, <Penny t={T} s={1.05} mood="happy" hold="mug" armR={-60} look={[-0.6, 0]} />)}
      {at(COT.armchair + 620, COTTAGE_FLOOR + 66, <Pip t={T} s={1.05} mood="laugh" hold="tissues" armR={-50} look={[-0.6, 0]} />)}
      {at(COT.armchair + 850, COTTAGE_FLOOR + 66, <Puddles t={T} s={1.05} mood="happy" look={[-0.6, 0]} />)}
    </Inside>
    <Title text="HONEY TEA?" x={1380} y={210} size={170} />
  </Frame>
);
// ---------- 4 · "JUST A SNEEZE?" (title: Why Did Barnaby Blow 2 Houses Down? | 3 Little Pigs) — the jam sticks fly, Scooter surfs one
const Thumb4: React.FC = () => (
  <Frame>
    <Place z={1.18} fx={Wd + 1660} fy={620} st={{ stickPop: 0.42, feathers: 0 }}>
      {on(Wd + 1080, <Barnaby t={T} s={1.1} face="achoo" holdL="teacup" armL={30} tilt={6} />, 6)}
      {at(Wd + 1140, feetY(Wd + 1080) - 365, <SneezeGust p={0.5} s={1.3} t={T} gold />)}
      {at(Wd + 1640, 780, (
        <g>
          <rect x={-90} y={-8} width={180} height={18} rx={9} fill="#b07a4a" transform="rotate(-8)" />
          <Scooter t={T} s={1.05} mood="laugh" hold={null} armL={120} armR={-120} tilt={-8} look={[-0.6, 0]} />
        </g>
      ))}
      {on(Wd + 2060, <Pip t={T} s={1.15} mood="wow" jam={1} armL={110} armR={-110} look={[-0.8, 0]} />, 14)}
      {on(Wd + 2270, <Puddles t={T} s={1.15} mood="laugh" jam={1} armL={130} look={[-0.8, 0]} />, 18)}
    </Place>
    <Title text="JUST A SNEEZE?" x={960} y={180} size={150} />
  </Frame>
);
export const THUMBS = [Thumb1, Thumb2, Thumb3, Thumb4];

// ---------- Short covers (9:16): one frame of each Short (no stamp on screen) + its own words.
// Each cover composition is as long as its Short; render the still at COVER_FRAMES[n-1].
const FPS = 30;
export const COVER_FRAMES = [Math.round((S1.achoo + 2.35) * FPS), Math.round((S2.clatter + 1.9) * FPS), Math.round((S3.penny + 1.6) * FPS)];
const Cover: React.FC<{ Scene: React.FC; text: string[]; fill?: string }> = ({ Scene, text, fill }) => (
  <AbsoluteFill>
    <Scene />
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        {text.map((l, i) => <Title key={l} text={l} x={540} y={250 + i * 170} size={150} fill={fill} rot={-5} />)}
      </svg>
    </AbsoluteFill>
  </AbsoluteFill>
);
export const COVERS: React.FC[] = [
  () => <Cover Scene={Short1Scene} text={["WHOOSH!"]} />,
  () => <Cover Scene={Short2Scene} text={["STICKY", "JAM!"]} fill="#d58bff" />,
  () => <Cover Scene={Short3Scene} text={["STRONG", "HOUSE!"]} fill="#7ef0a0" />,
];

// ---------- Pinterest pins (1000×1500): the moral at the top, the story's scene in the lower part
const EDGE = "#c2456c";
const PinScene: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ backgroundColor: "#7fd0ff" }}>
    <svg viewBox={`0 0 ${PIN_W} ${PIN_H}`} width={PIN_W} height={PIN_H}>
      <svg x={-60} y={520} width={1120} height={980} viewBox="400 100 1120 980" preserveAspectRatio="xMidYMid slice">
        {children}
      </svg>
    </svg>
  </AbsoluteFill>
);
const PIN_ART = [
  // take your time: Penny sets a brick with Tilly beside the almost-finished house
  <Place key={1} z={1.3} fx={Hl + 1950} fy={560} st={{ arch: 2 }}>
    {on(Hl + 1640, <Penny t={T} s={1.15} mood="happy" hold="trowel" holdL="brick" armR={-120} look={[0.8, 0]} />, 6)}
    {on(Hl + 2130, <Tilly t={T} s={0.72} mood="happy" />, 10)}
  </Place>,
  // build it together: the three pigs in front of the finished brick house
  <Place key={2} z={1.25} fx={Hl + 1960} fy={560} st={{ arch: 3, sparkle: 1 }}>
    {on(Hl + 1660, <Puddles t={T} s={1.12} mood="laugh" hold="bucket" armL={120} />, 10)}
    {on(Hl + 1960, <Penny t={T} s={1.15} mood="laugh" hold="trowel" armR={-130} />, 8)}
    {on(Hl + 2260, <Pip t={T} s={1.12} mood="happy" hold="ruler" armR={-120} />, 8)}
  </Place>,
  // a little kindness: honey tea for Barnaby by the fire
  <Inside key={3} z={1} fx={1700} fy={700}>
    {at(COT.armchair, COTTAGE_FLOOR - 92, <Barnaby t={T} s={0.86} face="happy" sit blanket hold="mug" armR={-100} cold={0.3} />)}
    {at(COT.armchair + 400, COTTAGE_FLOOR + 60, <Penny t={T} s={1.05} mood="happy" hold="mug" armR={-60} look={[-0.6, 0]} />)}
    {at(COT.armchair + 640, COTTAGE_FLOOR + 66, <Pip t={T} s={1.05} mood="laugh" hold="tissues" armR={-50} look={[-0.6, 0]} />)}
  </Inside>,
];
const MORALS: [string, string][] = [
  ["Take your time and build it right", "One brick at a time 🧱"],
  ["We build stronger together", "Measure it once, measure it twice 📏"],
  ["A little kindness makes the best friends", "Even a sneezy wolf needs a friend 🍯"],
];
export const Pin: React.FC<{ n: number }> = ({ n }) => (
  <AbsoluteFill>
    <PinScene>{PIN_ART[n - 1]}</PinScene>
    <PinMoral big={MORALS[n - 1][0]} sub={MORALS[n - 1][1]} color="#ffe14a" edge={EDGE} size={92} />
    <PinFooter story="The Three Little Pigs" edge={EDGE} />
  </AbsoluteFill>
);
export { PIN_H, PIN_W };
