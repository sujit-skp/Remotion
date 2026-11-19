// Story 10 scene previews: the user's scene refs (charRef/s1–s4, watermark removed, vectorised to
// media/images/sets/sN.svg → public/lion/sets/) with the traced, rigged Leo and Milo at film scale.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Leo } from "../characters/leo/Leo";
import { Milo } from "../characters/milo/Milo";
import { RimDefs } from "../characters/rig";
import { P, TITLE_FONT } from "../characters/theme";
import { Butterfly, HangingNet } from "./world";

const W = 1920;
const H = 1080;
const useT = () => useCurrentFrame() / 30;
const at = (x: number, y: number, el: React.ReactNode) => <g transform={`translate(${x} ${y})`}>{el}</g>;

const Shot: React.FC<{ set: string; tag: string; zoom?: number; focus?: [number, number]; children: React.ReactNode }> = ({ set, tag, zoom = 1, focus = [960, 540], children }) => (
  <AbsoluteFill style={{ background: "#9fe0ff", overflow: "hidden" }}>
    <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: `${focus[0]}px ${focus[1]}px` }}>
      <Img src={staticFile(`lion/sets/${set}.svg`)} style={{ width: W, height: H, objectFit: "cover" }} />
    </AbsoluteFill>
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute" }}>
      <RimDefs />
      {children}
      <rect x={W - 40 - (tag.length * 15 + 40)} y={30} width={tag.length * 15 + 40} height={50} rx={18} fill="#ffffff" opacity={0.9} />
      <text x={W - 60} y={66} textAnchor="end" fontFamily={TITLE_FONT} fontWeight={800} fontSize={27} fill={P.ink}>{tag}</text>
    </svg>
  </AbsoluteFill>
);
const Zzz: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g fontFamily={TITLE_FONT} fontWeight={800} fill="#ffffff" stroke="#5a7bd8" strokeWidth={4} paintOrder="stroke">
    {[0, 1, 2].map((i) => {
      const u = (t * 0.5 + i / 3) % 1;
      return <text key={i} x={x + u * 80 + i * 10} y={y - u * 130} fontSize={38 + i * 14} opacity={Math.sin(u * Math.PI)}>z</text>;
    })}
  </g>
);

// s1 · Leo's favourite tree: napping against the trunk; Milo wanders in along the path
export const TS1: React.FC = () => {
  const t = useT();
  return (
    <Shot set="s1" tag="s1 · Leo's tree — the afternoon nap">
      {at(690, 812, <Leo s={0.78} sit expr="sleep" headTilt={7} t={t} />)}
      <Zzz x={800} y={330} t={t} />
      {at(1420, 935, <Milo s={0.78} view="side" flip walk={t} expr="curious" t={t} />)}
      <Butterfly x={1300 + Math.sin(t * 1.3) * 40} y={800 + Math.cos(t * 1.7) * 20} s={0.7} t={t} />
    </Shot>
  );
};

// s2 · Berry path: Milo chases the blue butterfly
export const TS2: React.FC = () => {
  const t = useT();
  return (
    <Shot set="s2" tag="s2 · The berry path — “Wait for me, little butterfly!”">
      {at(820, 930, <Milo s={2.2} view="side" run={t} expr="excited" t={t} />)}
      <Butterfly x={1230 + Math.sin(t * 1.5) * 50} y={640 + Math.sin(t * 2.1) * 30} s={1.2} t={t} rot={-10} />
    </Shot>
  );
};

// s3 · The hidden trap: Leo strolls along the path towards the leaf pile under the net tree
export const TS3: React.FC = () => {
  const t = useT();
  return (
    <Shot set="s3" tag="s3 · The trap clearing — Leo's morning walk">
      {at(760, 975, <Leo s={0.86} view="side" flip walk={t} expr="happy" t={t} />)}
    </Shot>
  );
};

// s4 · The rescue tree: Leo in the net, Milo far below
export const TS4: React.FC = () => {
  const t = useT();
  const bag = { cx: 1238, cy: 470, r: 230 };
  return (
    <Shot set="s4-nonet" tag="s4 · The rescue tree — “Leo! Don't worry! I'm here!”">
      <HangingNet hx={1238} hy={110} cx={bag.cx} cy={bag.cy} r={bag.r} layer="back" t={t} />
      {at(bag.cx, bag.cy + bag.r * 0.8, <Leo s={0.6} sit expr="hopeful" armL={18} armR={22} look={[-0.6, 0.9]} t={t} />)}
      <HangingNet hx={1238} hy={110} cx={bag.cx} cy={bag.cy} r={bag.r} layer="front" t={t} />
      {at(1010, 905, <Milo s={0.6} expr="determined" armR={95} look={[0.6, -1]} headTilt={-6} t={t} />)}
    </Shot>
  );
};

// s5 · Close-up: Milo on Leo's nose, Leo surprised (after the user's s5)
export const TS5: React.FC = () => {
  const t = useT();
  const k = 3.2;
  const X0 = 1330;
  const Y0 = 2240;
  const noseTop = Y0 - (1568 - 452) * (700 / 1538) * k;
  return (
    <Shot set="s2" tag="s5 · “Who disturbed my nap?” — Milo on Leo's nose" zoom={1.35} focus={[700, 300]}>
      {at(X0, Y0, <Leo s={k} expr="surprised" look={[-0.7, -0.7]} t={t} />)}
      {at(X0 - 6, noseTop + 4, <Milo s={1.25} view="side" flip expr="nervous" t={t} />)}
      <Butterfly x={1050 + Math.sin(t * 1.4) * 30} y={420 + Math.cos(t * 1.9) * 20} s={1} t={t} />
    </Shot>
  );
};

export const TRACED_SCENES: { id: string; C: React.FC }[] = [
  { id: "LM-TS1", C: TS1 },
  { id: "LM-TS2", C: TS2 },
  { id: "LM-TS3", C: TS3 },
  { id: "LM-TS4", C: TS4 },
  { id: "LM-TS5", C: TS5 },
];
