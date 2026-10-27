// Look-sheet stills (t fixed): one camera framing in each valley place (valley.tsx, with its parallax layers),
// one frame in the middle of a place change (the seam tree), and the cottage. The film moves the same camera through these.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Shot, camAt } from "./cam";
import { Barnaby, Bumble, DandelionFluff, Penny, Pip, Puddles, Scooter, Tilly } from "./cast";
import { SneezeGust } from "./props";
import { TITLE_FONT } from "./theme";
import { AT, STRAW_SPOT, ScreenFore, VALLEY_W, type VState, Valley, ValleySky, WOODS_SPOT, feetY } from "./valley";
import { COT, COTTAGE_FLOOR, COTTAGE_H, COTTAGE_W, Cottage, Quilt } from "./world";

const T = 0.5;
const at = (x: number, y: number, el: React.ReactNode) => <g transform={`translate(${x} ${y})`}>{el}</g>;
const on = (x: number, el: React.ReactNode, dy = 0) => at(x, feetY(x) + dy, el);

// A framing [zoom, fx, fy] of the valley, with the characters inside it
const Place: React.FC<{ z: number; fx: number; fy?: number; st?: Omit<VState, "t">; children?: React.ReactNode }> = ({ z, fx, fy = 540, st = {}, children }) => {
  const cam = camAt(0, [[0, z, fx, fy]], VALLEY_W);
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <ValleySky t={T} fx={cam.fx} />
        <Shot cam={cam}>
          <Valley st={{ t: T, ...st }}>{children}</Valley>
        </Shot>
        <ScreenFore t={T} fx={cam.fx} z={cam.z} />
      </svg>
    </AbsoluteFill>
  );
};
const Whole: React.FC<{ w: number; h: number; label: string; children: React.ReactNode }> = ({ w, h, label, children }) => (
  <AbsoluteFill style={{ background: "#d4edff" }}>
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%">
      {children}
      <rect x={30} y={30} width={label.length * 34 + 60} height={96} rx={30} fill="#ffffff" opacity={0.92} />
      <text x={60} y={98} fontFamily={TITLE_FONT} fontWeight={800} fontSize={60} fill="#3a2147">
        {label}
      </text>
    </svg>
  </AbsoluteFill>
);

const C = AT.cross;
const B = AT.bakery;
const S = AT.straw;
const Wd = AT.woods;
const Hl = AT.hill;

// Medium shots (user, 2026-10-26: "the characters look very small"): the cast is ~45–55 % of the frame height.
// 1 · The crossroads meadow (opening, ~0:25–2:50): the piglets at the signpost; Red Clay Hill far away on the horizon
export const Crossroads: React.FC = () => (
  <Place z={1.3} fx={C + 1800} fy={620}>
    {on(C + 1340, <Pip t={T} s={1.15} mood="happy" hold="kazoo" armR={-120} />, 20)}
    {on(C + 2140, <Puddles t={T} s={1.12} mood="laugh" armL={140} />, 24)}
    {on(C + 2360, <Penny t={T} s={1.1} hold="trowel" look={[-0.6, 0]} />, 20)}
  </Place>
);
// 2 · Barnaby's bakery at the forest edge (~2:50–3:38, on the way to the straw field)
export const BakeryPlace: React.FC = () => (
  <Place z={1.3} fx={B + 1450} fy={600}>
    {on(B + 1720, <Barnaby t={T} s={1.0} face="sniffly" holdL="honeyjar" armL={20} look={[-0.6, 0]} />, 20)}
  </Place>
);
// 3 · Sunny Straw Field (~3:38–7:08): Pip's wobbly house, Bumble, the hay bales counted
export const StrawField: React.FC = () => (
  <Place z={1.3} fx={S + 1500} fy={640} st={{ hayNums: true, hayLit: [1, 1, 1, 1, 1], strawWobble: 1 }}>
    {on(S + 1830, <Pip t={T} s={1.15} hold="kazoo" armR={-120} mood="happy" />, 10)}
    {at(S + STRAW_SPOT.bumble + 120, 560, <Bumble t={T} s={1.1} mood="laugh" talk={0.5} />)}
  </Place>
);
// 4 · The first sneeze
export const FirstSneeze: React.FC = () => (
  <Place z={1.2} fx={S + 1230} fy={600} st={{ strawLift: 0.45 }}>
    {on(S + 640, <Barnaby t={T} s={1.0} face="achoo" holdL="teacup" armL={40} armR={-30} />, 10)}
    {at(S + 700, feetY(S + 640) - 360, <SneezeGust p={0.55} t={T} />)}
    {on(S + 1840, <Pip t={T} s={1.12} mood="wow" wig={1} armL={60} armR={-60} />, 14)}
    {at(S + 780, 360, <DandelionFluff s={1.3} t={T} />)}
  </Place>
);
// 5 · A place change in the middle: the seam tree sweeps past as the camera follows Pip into the woods
export const SeamPass: React.FC = () => (
  <Place z={1.3} fx={Wd - 140} fy={620} st={{ strawGone: true, strawLift: 1 }}>
    {on(Wd - 560, <Pip t={T} s={1.15} wig={1} mood="scared" walk={2} hop={10} armL={60} armR={-60} look={[0.9, 0]} />, 10)}
  </Place>
);
// 6 · Whispering Twig Woods (~7:08–10:35): the jam stick house with the three feathers, Scooter, Puddles; Pip arrives
export const TwigWoods: React.FC = () => (
  <Place z={1.25} fx={Wd + 1680} fy={620} st={{ feathers: 3 }}>
    {on(Wd + WOODS_SPOT.scooter - 20, <Scooter t={T} s={1.2} mood="happy" talk={0.4} look={[0.6, 0]} />, 20)}
    {on(Wd + 2090, <Puddles t={T} s={1.12} mood="laugh" armL={140} />, 20)}
    {on(Wd + 2310, <Pip t={T} s={1.1} mood="scared" wig={0.6} look={[-0.6, 0]} />, 24)}
  </Place>
);
// 7 · Red Clay Hill (~10:35–14:05): Penny's brick house, two arch bricks in; the brothers arrive
export const RedClayHill: React.FC = () => (
  <Place z={1.2} fx={Hl + 2330} fy={560} st={{ arch: 2 }}>
    {on(Hl + 2440, <Penny t={T} s={1.12} hold="ruler" armR={-110} mood="happy" />, 6)}
    {on(Hl + 2660, <Pip t={T} s={1.1} mood="happy" wig={0.4} />, 10)}
    {on(Hl + 2870, <Puddles t={T} s={1.1} mood="happy" jam={1} />, 14)}
  </Place>
);
// 8 · The biggest sneeze: Barnaby at the brick house; Tilly and her barrow by the door
export const BiggestSneeze: React.FC = () => (
  <Place z={1.12} fx={Hl + 1900} fy={540} st={{ vane: 60, shake: 1 }}>
    {on(Hl + 1270, <Barnaby t={T} s={1.0} face="achoo" holdL="teacup" armL={30} />, 6)}
    {at(Hl + 1340, feetY(Hl + 1270) - 360, <SneezeGust p={0.55} t={T} gold />)}
    {on(Hl + 2390, <Tilly t={T} s={0.7} barrow bricks={1} glowBricks={1} />, 10)}
  </Place>
);

// 9 · The whole cottage, inside (day)
export const CottageWide: React.FC = () => (
  <Whole w={COTTAGE_W} h={COTTAGE_H} label="INSIDE PENNY'S BRICK HOUSE (3840 × 1080)">
    <Cottage t={T}>
      {at(COT.fire - 250, COTTAGE_FLOOR + 40, <Penny t={T} s={0.9} hold="mug" armR={-60} />)}
      {at(COT.dresser + 300, COTTAGE_FLOOR + 50, <Pip t={T} s={0.85} hold="tissues" armR={-50} />)}
      {at(COT.armchair + 260, COTTAGE_FLOOR + 50, <Puddles t={T} s={0.88} armL={60} />)}
    </Cottage>
  </Whole>
);
const CotShot: React.FC<{ fx: number; z?: number; fy?: number; night?: boolean; bedtime?: boolean; children: React.ReactNode }> = ({ fx, z = 1.2, fy = 600, night, bedtime, children }) => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <g transform={`translate(960 540) scale(${z}) translate(${-fx} ${-fy})`}>
        <Cottage t={T} night={night} bedtime={bedtime}>
          {children}
        </Cottage>
      </g>
    </svg>
  </AbsoluteFill>
);
// 10 · Honey tea by the fire (~14:05–15:14)
export const HoneyTea: React.FC = () => (
  <CotShot fx={1760} z={1.22} fy={610}>
    {at(COT.armchair, COTTAGE_FLOOR - 92, <Barnaby t={T} s={0.82} face="happy" sit blanket hold="mug" armR={-40} cold={0.3} />)}
    {at(COT.armchair + 380, COTTAGE_FLOOR + 60, <Penny t={T} s={1.0} mood="happy" hold="mug" armR={-60} look={[-0.6, 0]} />)}
    {at(COT.armchair + 610, COTTAGE_FLOOR + 66, <Pip t={T} s={1.0} mood="laugh" hold="tissues" armR={-50} />)}
    {at(COT.armchair + 840, COTTAGE_FLOOR + 66, <Puddles t={T} s={1.0} mood="happy" />)}
  </CotShot>
);
// 11 · Bedtime by the fire (~15:14–16:21)
export const Bedtime: React.FC = () => (
  <CotShot fx={1900} z={1.25} fy={640} night bedtime>
    {at(1520, COTTAGE_FLOOR + 60, <Pip t={T} s={0.86} sleep mood="sleep" />)}
    {at(1740, COTTAGE_FLOOR + 60, <Puddles t={T} s={0.88} sleep mood="sleep" />)}
    {at(1960, COTTAGE_FLOOR + 60, <Penny t={T} s={0.9} sleep mood="sleep" />)}
    {at(2230, COTTAGE_FLOOR + 40, <Barnaby t={T} s={0.72} face="happy" sit blanket cold={0} />)}
    {at(2440, COTTAGE_FLOOR + 74, <Tilly t={T} s={0.55} mood="sleep" />)}
    {at(1320, COTTAGE_FLOOR - 20, <Scooter t={T} s={0.72} mood="sleep" hold={null} />)}
    {at(1300, 600, <Bumble t={T} s={0.65} mood="sleep" />)}
    <Quilt x={1520} y={COTTAGE_FLOOR + 66} w={210} h={136} col="#ffcf2e" />
    <Quilt x={1740} y={COTTAGE_FLOOR + 66} w={220} h={144} col="#4fb3ff" />
    <Quilt x={1960} y={COTTAGE_FLOOR + 66} w={230} h={154} col="#7ed957" />
    <Quilt x={2230} y={COTTAGE_FLOOR + 50} w={280} h={170} col="#ff6fae" />
  </CotShot>
);

export const SETS: { name: string; C: React.FC; w: number; h: number }[] = [
  { name: "crossroads", C: Crossroads, w: 1920, h: 1080 },
  { name: "bakery", C: BakeryPlace, w: 1920, h: 1080 },
  { name: "straw-field", C: StrawField, w: 1920, h: 1080 },
  { name: "first-sneeze", C: FirstSneeze, w: 1920, h: 1080 },
  { name: "place-change-into-woods", C: SeamPass, w: 1920, h: 1080 },
  { name: "twig-woods", C: TwigWoods, w: 1920, h: 1080 },
  { name: "red-clay-hill", C: RedClayHill, w: 1920, h: 1080 },
  { name: "biggest-sneeze", C: BiggestSneeze, w: 1920, h: 1080 },
  { name: "cottage-wide", C: CottageWide, w: COTTAGE_W / 2, h: COTTAGE_H / 2 },
  { name: "honey-tea", C: HoneyTea, w: 1920, h: 1080 },
  { name: "bedtime", C: Bedtime, w: 1920, h: 1080 },
];
