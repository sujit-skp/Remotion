// YouTube community-post carousels for the Cucu Adventures kids' films — four 1:1 cards per story (1080×1080).
// Render as stills at frame 15 with --scale=2 for 2160×2160:  npx remotion still <Id> <out.png> --scale=2 --frame=15
// Each story keeps its own look: The Little Red Hen (sunny meadow, Ruby & friends), The Goose with the Golden Eggs (Golden Valley sets).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Sparkle } from "./GaneshRace/shapes";
import { ink } from "./GaneshRaceV2/theme";
import { FONT } from "./GaneshRace/theme";
import { LineCtx } from "./RedHen/cast";
import { Defs as RHDefs, Loaf, SeedHeap, Sheaf } from "./RedHen/props";
import { Actors as RHActors, stage as rhStage } from "./RedHen/stage";
import { GoldPile, Mansion } from "./GoldenGoose/interiors";
import { GoldenEgg, Hearts } from "./GoldenGoose/props";
import { Actors, View, ViewCtx, stage } from "./GoldenGoose/stage";
import { BarnInside, Hilltop, HILL_TOP, NEST, Outdoor, SKY } from "./GoldenGoose/world";
import { GRADE_FILTER } from "./GoldenGoose/grade";

const S = 1080;
const T = 0.2; // a still moment: nobody is speaking
const SQUARE: View = { w: S, h: S, zoom: 1, dy: 0, safeTop: 0 };

// ---------------------------------------------------------------- shared card parts (thin self-coloured outlines)
const Title: React.FC<{ readonly y: number; readonly text: string; readonly size: number; readonly fill?: string; readonly line?: string; readonly rot?: number }> = ({ y, text, size, fill = "#fff8e6", line = "#c98a2a", rot = -3 }) => (
  <g transform={`translate(${S / 2} ${y}) rotate(${rot})`} fontFamily={FONT} fontWeight={800} fontSize={size} textAnchor="middle">
    <text y={size * 0.07} fill="rgba(90,58,34,0.35)">
      {text}
    </text>
    <text fill={fill} stroke={line} strokeWidth={size * 0.06} strokeLinejoin="round" paintOrder="stroke">
      {text}
    </text>
  </g>
);

const Footer: React.FC<{ readonly n: number; readonly text: string; readonly accent: string }> = ({ n, text, accent }) => (
  <g>
    <rect x={50} y={880} width={980} height={120} rx={30} fill="#fffdf6" stroke={ink("#fffdf6")} strokeWidth={4} />
    <text x={540} y={958} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={46} fill="#5a3a22">
      {text}
    </text>
    <rect x={60} y={1018} width={360} height={46} rx={23} fill="#5a3a22" />
    <text x={240} y={1051} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#ffd23f" letterSpacing={1}>
      CUCU ADVENTURES
    </text>
    <rect x={930} y={1018} width={90} height={46} rx={23} fill={accent} stroke={ink(accent)} strokeWidth={3} />
    <text x={975} y={1052} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#ffffff">
      {n}/4
    </text>
  </g>
);

// A screen-space overlay on top of a set (title, footer, extras)
const Overlay: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>
    <svg viewBox={`0 0 ${S} ${S}`} width="100%" height="100%">
      {children}
    </svg>
  </AbsoluteFill>
);

// ---------------------------------------------------------------- The Little Red Hen: soft sunburst + meadow
const Rays: React.FC<{ readonly a: string; readonly b: string; readonly cy?: number }> = ({ a, b, cy = 560 }) => (
  <g>
    <rect width={S} height={S} fill={a} />
    {new Array(20).fill(true).map((_, i) => {
      const a0 = (i / 20) * Math.PI * 2;
      const a1 = ((i + 0.5) / 20) * Math.PI * 2;
      return <path key={i} d={`M540 ${cy} L${540 + Math.cos(a0) * 2000} ${cy + Math.sin(a0) * 2000} L${540 + Math.cos(a1) * 2000} ${cy + Math.sin(a1) * 2000}Z`} fill={b} />;
    })}
  </g>
);
const Meadow: React.FC<{ readonly y: number }> = ({ y }) => (
  <g>
    <path d={`M-20 ${y + 30} C300 ${y - 30} 760 ${y + 50} 1100 ${y} L1100 1100 L-20 1100Z`} fill="#7fce55" stroke={ink("#7fce55")} strokeWidth={4} />
    {new Array(9).fill(true).map((_, i) => {
      const x = 40 + i * 120 + (i % 2) * 30;
      const yy = y + 70 + (i % 3) * 36;
      const c = ["#ff6f91", "#ffffff", "#ffd23f", "#b388ff"][i % 4];
      return (
        <g key={i} transform={`translate(${x} ${yy})`}>
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} transform={`rotate(${r}) translate(0 -10)`} rx={7} ry={10} fill={c} />
          ))}
          <circle r={6} fill="#ffe14d" />
        </g>
      );
    })}
  </g>
);
const RHCard: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>
    <svg viewBox={`0 0 ${S} ${S}`} width="100%" height="100%">
      <RHDefs />
      <LineCtx.Provider value="self">{children}</LineCtx.Provider>
    </svg>
  </AbsoluteFill>
);
const RH_LINE = "#b8432e";

export const RedHenPost1: React.FC = () => {
  const cast = rhStage(T, [["RUBY", 540, 860, { s: 1.75, lookAt: "cam", brow: 0.6, expr: "grin", armR: 70, holdR: <SeedHeap s={1.6} glow={1} /> }]]);
  return (
    <RHCard>
      <Rays a="#ffb347" b="#ffc977" />
      <Meadow y={760} />
      <RHActors list={cast} t={T} />
      <Sparkle x={760} y={420} s={1.4} rot={20} />
      <Sparkle x={330} y={360} s={1} rot={50} />
      <Title y={150} text="WHO WILL HELP?" size={112} line={RH_LINE} />
      <Footer n={1} accent="#e8473c" text="One little hen. A handful of golden seeds." />
    </RHCard>
  );
};

const NotMe: React.FC<{ readonly x: number; readonly y: number; readonly rot: number }> = ({ x, y, rot }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d="M-20 34 L-40 74 L10 34Z" fill="#ffffff" stroke={ink("#ffffff")} strokeWidth={3} />
    <rect x={-110} y={-40} width={220} height={80} rx={40} fill="#ffffff" stroke={ink("#e0d6c8")} strokeWidth={4} />
    <text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={48} fill="#e8473c">
      NOT ME!
    </text>
  </g>
);
export const RedHenPost2: React.FC = () => {
  const cast = rhStage(T, [
    ["BENNY", 220, 860, { s: 1.15, lookAt: "cam", expr: "flat", armL: 30, armR: 30 }],
    ["DAISY", 540, 870, { s: 1.2, lookAt: "cam", tilt: -10, happy: true }],
    ["MILO", 860, 860, { s: 1.15, face: -1, lookAt: "cam", expr: "grin" }],
  ]);
  return (
    <RHCard>
      <Rays a="#7fc6e8" b="#a6dcf5" />
      <Meadow y={760} />
      <RHActors list={cast} t={T} />
      <NotMe x={220} y={430} rot={-6} />
      <NotMe x={540} y={380} rot={4} />
      <NotMe x={860} y={430} rot={-4} />
      <Title y={150} text="…NOT ME!" size={130} line="#3466c4" />
      <Footer n={2} accent="#4a86e8" text="Planting? Watering? Baking? …Not me!" />
    </RHCard>
  );
};

export const RedHenPost3: React.FC = () => {
  const cast = rhStage(T, [
    ["RUBY", 520, 870, { s: 1.6, lookAt: "cam", slant: -0.7, expr: "grin", armR: 40 }],
    ["PIP", 760, 880, { s: 1.4, face: -1, lookAt: "RUBY", happy: true }],
    ["POPPY", 900, 890, { s: 1.4, face: -1, lookAt: "RUBY", happy: true }],
  ]);
  return (
    <RHCard>
      <Rays a="#f5c542" b="#ffd977" />
      <Meadow y={770} />
      <g transform="translate(230 880)">
        <Sheaf s={1.5} rot={-8} />
      </g>
      <RHActors list={cast} t={T} />
      <Title y={130} text="THEN I'LL" size={100} line={RH_LINE} />
      <Title y={250} text="DO IT MYSELF!" size={100} fill="#ffffff" line={RH_LINE} rot={-2} />
      <Footer n={3} accent="#d99a1e" text="Ruby never gave up — not even once." />
    </RHCard>
  );
};

export const RedHenPost4: React.FC = () => {
  const cast = rhStage(T, [
    ["BENNY", 170, 900, { s: 0.95, lookAt: "cam", happy: true }],
    ["DAISY", 330, 900, { s: 0.95, lookAt: "cam", happy: true }],
    ["RUBY", 540, 900, { s: 1.1, lookAt: "cam", expr: "grin" }],
    ["MILO", 760, 900, { s: 0.95, face: -1, lookAt: "cam", happy: true }],
    ["PIP", 900, 905, { s: 1, face: -1, lookAt: "cam", happy: true }],
    ["POPPY", 990, 910, { s: 1, face: -1, lookAt: "cam", happy: true }],
  ]);
  return (
    <RHCard>
      <Rays a="#ff9a8a" b="#ffbcae" />
      <Meadow y={780} />
      <g transform="translate(540 520)">
        <Loaf s={1.5} glow={1} />
      </g>
      <RHActors list={cast} t={T} />
      <Title y={150} text="BETTER TOGETHER" size={104} line={RH_LINE} />
      <Footer n={4} accent="#e8473c" text="Full story on the channel now!" />
    </RHCard>
  );
};

// ---------------------------------------------------------------- The Goose with the Golden Eggs: its own Golden Valley sets
const GOLD_LINE = "#c98a2a";

export const GoosePost1: React.FC = () => {
  const cast = stage(T, [
    ["JACK", 860, 1060, { s: 1.15, big: 1, wide: 1, expr: "o", lookAt: { at: [1060, 540] }, armR: 150, elbowR: 30, holdR: <g transform="translate(0 30)"><GoldenEgg s={1.6} glow={1} rays={1} t={1} /></g>, auto: false }],
    ["GOLDIE", 1400, 1060, { s: 1.15, face: -1, puff: 1, happy: true, neck: 0.6 }],
  ]);
  return (
    <ViewCtx.Provider value={SQUARE}>
      <BarnInside t={T} cam={{ x: 1110, y: 640, z: 1.05 }} light={0.8} glow={0.9} front={<Actors list={cast} t={T} />} />
      <Overlay>
        <Title y={140} text="GOLDEN EGG?!" size={120} line={GOLD_LINE} />
        <Footer n={1} accent="#f5b82e" text="One goose. One golden egg. Every day!" />
      </Overlay>
    </ViewCtx.Provider>
  );
};

export const GoosePost2: React.FC = () => {
  const cast = stage(T, [["JACK", 760, 1060, { s: 1.15, big: 0.5, slant: -0.8, expr: "grin", lookAt: [0.6, -0.6], armL: 120, armR: 120, elbowL: 30, elbowR: 30, auto: false }]]);
  return (
    <ViewCtx.Provider value={SQUARE}>
      <BarnInside
        t={T}
        cam={{ x: 980, y: 640, z: 1.05 }}
        light={0.5}
        glow={1}
        children={
          <g transform={`translate(${NEST.x} ${NEST.y + 30})`}>
            <GoldPile s={1.2} t={1} />
            <g transform="translate(0 -330)">
              <Mansion s={0.7} />
            </g>
          </g>
        }
        front={
          <>
            <Actors list={cast} t={T} />
            {[0, 1, 2, 3].map((i) => (
              <Sparkle key={i} x={1020 + i * 90} y={600 + (i % 2) * 60} s={1.2} rot={i * 30} />
            ))}
          </>
        }
      />
      <Overlay>
        <Title y={140} text="MORE, MORE, MORE!" size={100} fill="#ffe7a0" line={GOLD_LINE} />
        <Footer n={2} accent="#e8634a" text="But Jack wanted ALL the eggs at once…" />
      </Overlay>
    </ViewCtx.Provider>
  );
};

export const GoosePost3: React.FC = () => {
  const cast = stage(T, [
    ["JACK", 760, 990, { s: 0.95, crouch: 0.5, happy: true, lookAt: "GOLDIE", armR: 70, elbowR: 30, auto: false }],
    ["GOLDIE", 1080, 990, { s: 1.05, face: -1, happy: true, neck: 0.3 }],
  ]);
  return (
    <ViewCtx.Provider value={SQUARE}>
      <Outdoor
        t={T}
        cam={{ x: 920, y: 620, z: 1.0 }}
        sky={SKY.day}
        children={
          <>
            <Actors list={cast} t={T} />
            <Hearts x={930} y={560} t={0.4} on={1} />
          </>
        }
      />
      <Overlay>
        <Title y={140} text="BE THANKFUL" size={130} line={GOLD_LINE} />
        <Footer n={3} accent="#5f9e7a" text="Gratitude loves what we already have." />
      </Overlay>
    </ViewCtx.Provider>
  );
};

export const GoosePost4: React.FC = () => {
  const cast = stage(T, [
    ["JACK", HILL_TOP[0] - 140, HILL_TOP[1] + 40, { s: 0.95, seat: 1, happy: true, lookAt: "GOLDIE", armR: 70, elbowR: 30, auto: false }],
    ["GOLDIE", HILL_TOP[0] + 150, HILL_TOP[1] + 40, { s: 1.0, sit: 1, face: -1, happy: true }],
  ]);
  return (
    <ViewCtx.Provider value={SQUARE}>
      <Hilltop
        t={T}
        cam={{ x: 970, y: 600, z: 1.1 }}
        sky={SKY.sunset}
        children={
          <>
            <Actors list={cast} t={T} />
            <Hearts x={HILL_TOP[0] + 10} y={HILL_TOP[1] - 380} t={0.5} on={1} />
          </>
        }
      />
      <Overlay>
        <Title y={120} text="The Greatest" size={110} line={GOLD_LINE} />
        <Title y={235} text="Treasure 💛" size={110} line={GOLD_LINE} rot={-2} />
        <Footer n={4} accent="#6b62b0" text="…isn't gold. Full story on the channel now!" />
      </Overlay>
    </ViewCtx.Provider>
  );
};

export const COMMUNITY = {
  "Red-Hen-Community": [RedHenPost1, RedHenPost2, RedHenPost3, RedHenPost4],
  "Golden-Goose-Community": [GoosePost1, GoosePost2, GoosePost3, GoosePost4].map((P) => {
    const Graded: React.FC = () => (
      <AbsoluteFill style={{ filter: GRADE_FILTER }}>
        <P />
      </AbsoluteFill>
    );
    return Graded;
  }),
} as const;
