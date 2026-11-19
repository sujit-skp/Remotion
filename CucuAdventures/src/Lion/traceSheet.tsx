// Story 10 look sheets for the TRACED characters (user's char1/char2 refs):
//   npx remotion still src/Lion/traceSheet.tsx LM-T-Match "<out.png>" --frame=15
//   ids: LM-T-Match (ref vs ours), LM-T-Leo, LM-T-Milo, LM-T-Scale, LM-T-Walk (motion), LM-T-Dark (seam test), LM-TS1…5 (scenes)
import React from "react";
import { AbsoluteFill, Composition, Img, registerRoot, staticFile, useCurrentFrame } from "remotion";
import { Leo } from "../characters/leo/Leo";
import { Milo } from "../characters/milo/Milo";
import type { ExprName } from "../characters/exprs";
import { RimDefs } from "../characters/rig";
import { P, TITLE_FONT } from "../characters/theme";
import { TRACED_SCENES } from "./tracedScenes";
import { Deer, Monkey } from "./friends";

const INK = P.ink;
const BG = "linear-gradient(135deg, #c9f0ff 0%, #fff4cc 55%, #ffe0bf 100%)";
const at = (x: number, y: number, el: React.ReactNode) => <g transform={`translate(${x} ${y})`}>{el}</g>;
const Label: React.FC<{ x: number; y: number; children: string; size?: number }> = ({ x, y, children, size = 26 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill={INK}>{children}</text>
);
const useT = () => useCurrentFrame() / 30;
const Sheet: React.FC<{ title: string; children: React.ReactNode; under?: React.ReactNode }> = ({ title, children, under }) => (
  <AbsoluteFill style={{ background: BG }}>
    <div style={{ position: "absolute", left: 16, top: 16, right: 16, bottom: 16, background: "#fffaf0", borderRadius: 30, border: "3px solid #ead9b6" }} />
    {under}
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
      <RimDefs />
      <text x={50} y={74} fontFamily={TITLE_FONT} fontWeight={800} fontSize={42} fill={INK}>{title}</text>
      {children}
    </svg>
  </AbsoluteFill>
);

/** The user's reference next to our traced, rigged drawing (neutral pose, eyes open). */
const Match: React.FC = () => (
  <Sheet
    title="Your reference (left of each pair) · our animated vector character (right)"
    under={
      <>
        <Img src={staticFile("lion/ref/char1.png")} style={{ position: "absolute", left: 40, top: 110, width: 520, height: 520, objectFit: "cover" }} />
        <Img src={staticFile("lion/ref/char2.jpg")} style={{ position: "absolute", left: 40, top: 610, width: 470, height: 470, objectFit: "cover" }} />
      </>
    }
  >
    {at(820, 590, <Leo s={0.62} view="front" t={0.5} />)}
    {at(1180, 590, <Leo s={0.62} view="side" t={0.5} />)}
    {at(760, 1010, <Milo s={3.1} view="front" t={0.5} />)}
    {at(1060, 1010, <Milo s={3.1} view="side" t={0.5} />)}
    <Label x={1000} y={640}>Leo · front + side (traced, rigged)</Label>
    <Label x={1560} y={300} size={24}>head · arms · legs · tail move;</Label>
    <Label x={1560} y={334} size={24}>eyes blink and look,</Label>
    <Label x={1560} y={368} size={24}>brows and mouth act</Label>
    <Label x={910} y={1050}>Milo · front + side</Label>
  </Sheet>
);

const LeoSheet: React.FC = () => {
  const t = useT();
  const row1: [ExprName, string, object?][] = [
    ["neutral", "neutral"], ["happy", "talking", { talk: 0.7 }], ["sleep", "sleeping"], ["surprised", "surprised"],
    ["angry", "angry (kid-safe)"], ["laugh", "laughing"], ["worried", "worried"],
  ];
  const row2: [ExprName, string, object?][] = [
    ["scared", "frightened"], ["hopeful", "hopeful"], ["grateful", "grateful"], ["emotional", "emotional smile"],
    ["neutral", "walking (side)", { view: "side", walk: 0.15 }], ["roar", "roaring", { armL: 30, armR: 30 }], ["joy", "waving", { armR: 120 }],
  ];
  return (
    <Sheet title="Leo · expressions and poses (all from the traced drawing)">
      {row1.map(([e, n, extra], i) => (
        <g key={n}>
          {at(150 + i * 270, 545, <Leo s={0.55} expr={e} t={t} {...(extra ?? {})} />)}
          <Label x={150 + i * 270} y={582}>{n}</Label>
        </g>
      ))}
      {row2.map(([e, n, extra], i) => (
        <g key={n}>
          {at(150 + i * 270, 1005, <Leo s={0.55} expr={e} t={t} {...(extra ?? {})} />)}
          <Label x={150 + i * 270} y={1050}>{n}</Label>
        </g>
      ))}
    </Sheet>
  );
};

const MiloSheet: React.FC = () => {
  const t = useT();
  const row1: [ExprName, string, object?][] = [
    ["neutral", "neutral"], ["excited", "excited"], ["happy", "talking", { talk: 0.7 }], ["curious", "curious"],
    ["surprised", "surprised"], ["nervous", "nervous"], ["scared", "scared"],
  ];
  const row2: [ExprName, string, object?][] = [
    ["determined", "determined"], ["tired", "tired"], ["chew", "chewing"], ["proud", "proud"],
    ["laugh", "celebrating", { armL: 110, armR: 110 }], ["neutral", "running (side)", { view: "side", run: 0.07 }], ["happy", "waving", { armR: 115 }],
  ];
  return (
    <Sheet title="Milo · expressions and poses (all from the traced drawing)">
      {row1.map(([e, n, extra], i) => (
        <g key={n}>
          {at(150 + i * 270, 560, <Milo s={3.3} expr={e} t={t} {...(extra ?? {})} />)}
          <Label x={150 + i * 270} y={582}>{n}</Label>
        </g>
      ))}
      {row2.map(([e, n, extra], i) => (
        <g key={n}>
          {at(150 + i * 270, 1010, <Milo s={3.3} expr={e} t={t} {...(extra ?? {})} />)}
          <Label x={150 + i * 270} y={1050}>{n}</Label>
        </g>
      ))}
    </Sheet>
  );
};

const Scale: React.FC = () => {
  const t = useT();
  const G = 990;
  return (
    <Sheet title="Size rule · same scale: Leo ≈ 700 px, Milo 110 px — Milo is genuinely tiny">
      <rect x={30} y={G} width={1860} height={50} fill="#9fd96a" />
      {at(560, G, <Leo s={1.15} t={t} expr="surprised" />)}
      {at(940, G, <Milo s={1.15} t={t} expr="excited" armR={110} />)}
      {at(1450, G, <Leo s={1.15} view="side" t={t} expr="happy" />)}
      {at(1180, G, <Milo s={1.15} view="side" t={t} expr="happy" />)}
    </Sheet>
  );
};

const Walk: React.FC = () => {
  const ph = [0, 0.12, 0.23, 0.35];
  return (
    <Sheet title="Motion check · walk phases (side), arms raised (front)">
      {ph.map((w, i) => at(160 + i * 300, 560, <Leo s={0.62} view="side" walk={w} t={0.5} />))}
      {ph.map((w, i) => at(160 + i * 300, 1020, <Milo s={3.4} view="side" run={w * 0.4} t={0.5} />))}
      {at(1450, 560, <Leo s={0.55} armL={45} armR={95} t={0.5} expr="joy" />)}
      {at(1720, 560, <Leo s={0.55} armL={20} armR={20} walk={0.1} t={0.5} />)}
      {at(1450, 1020, <Milo s={3.2} armL={60} armR={105} t={0.5} expr="laugh" />)}
      {at(1720, 1020, <Milo s={3.2} walk={0.1} t={0.5} />)}
    </Sheet>
  );
};

const Dark: React.FC = () => (
  <AbsoluteFill style={{ background: "#204060" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      {at(330, 1000, <Leo s={1.2} t={0.5} />)}
      {at(960, 1000, <Leo s={1.2} t={0.5} sit />)}
      {at(1590, 1000, <Leo s={1.2} t={0.5} headTilt={7} />)}
    </svg>
  </AbsoluteFill>
);

const Friends: React.FC = () => {
  const t = useT();
  return (
    <Sheet title="Background friends · monkeys and deer (to scale with Leo)">
      {at(330, 900, <Leo s={0.8} t={t} />)}
      {at(780, 600, <Monkey s={1.6} t={t} wave={1} />)}
      {at(1020, 600, <Monkey s={1.6} t={t} seed={2} flip />)}
      {at(1250, 950, <Deer s={1.2} t={t} />)}
      {at(1640, 950, <Deer s={1.2} t={t} bow={1} />)}
      <Label x={900} y={660}>monkeys (waving / sitting)</Label>
      <Label x={1450} y={1010}>deer (standing / bowing)</Label>
    </Sheet>
  );
};

const NewLook: React.FC = () => {
  const t = useT();
  return (
    <Sheet title="New look · Leo lying down + the new drawn Milo (moves without tearing)">
      {at(330, 520, <Leo s={0.62} lie expr="sleep" t={t} />)}
      <Label x={330} y={560}>Leo asleep, lying down</Label>
      {at(960, 520, <Leo s={0.62} lie headUp={1} expr="surprised" t={t} />)}
      <Label x={960} y={560}>awake, head up</Label>
      {at(1560, 520, <Leo s={0.62} lie headUp={0.6} armR={40} expr="laugh" t={t} />)}
      {at(1730, 516, <Milo s={0.62} view="side" flip expr="nervous" look={[-0.5, -1]} t={t} />)}
      <Label x={1560} y={560}>paw down beside Milo</Label>
      {[
        ["neutral", {}],
        ["happy", { talk: 0.7 }],
        ["surprised", {}],
        ["scared", {}],
        ["laugh", { armL: 110, armR: 110 }],
        ["determined", {}],
        ["happy", { armR: 105 }],
      ].map(([e, extra], i) => (
        <g key={i}>{at(150 + i * 200, 1010, <Milo s={2.6} expr={e as ExprName} t={t} {...(extra as object)} />)}</g>
      ))}
      {at(1580, 1010, <Milo s={2.6} view="side" walk={0.07} expr="curious" t={t} />)}
      {at(1790, 1010, <Milo s={2.6} view="side" run={0.04} expr="excited" t={t} />)}
      <Label x={760} y={1052}>Milo · neutral · talking · surprised · scared · celebrating · determined · waving</Label>
      <Label x={1690} y={1052}>walking · running</Label>
    </Sheet>
  );
};

const Root: React.FC = () => (
  <>
    <Composition id="LM-T-Match" component={Match} width={1920} height={1080} fps={30} durationInFrames={90} />
    <Composition id="LM-T-Leo" component={LeoSheet} width={1920} height={1080} fps={30} durationInFrames={90} />
    <Composition id="LM-T-Milo" component={MiloSheet} width={1920} height={1080} fps={30} durationInFrames={90} />
    <Composition id="LM-T-Friends" component={Friends} width={1920} height={1080} fps={30} durationInFrames={90} />
    <Composition id="LM-T-New" component={NewLook} width={1920} height={1080} fps={30} durationInFrames={90} />
    <Composition id="LM-T-Dark" component={Dark} width={1920} height={1080} fps={30} durationInFrames={90} />
    <Composition id="LM-T-Walk" component={Walk} width={1920} height={1080} fps={30} durationInFrames={90} />
    <Composition id="LM-T-Scale" component={Scale} width={1920} height={1080} fps={30} durationInFrames={90} />
    {TRACED_SCENES.map((sc) => (
      <Composition key={sc.id} id={sc.id} component={sc.C} width={1920} height={1080} fps={30} durationInFrames={90} />
    ))}
  </>
);
registerRoot(Root);
