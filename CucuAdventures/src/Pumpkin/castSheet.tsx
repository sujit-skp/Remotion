// Story 5 look sheets, for the user's approval before the build (run from CucuAdventures/):
//   npx remotion still src/Pumpkin/castSheet.tsx PK-Cast "Stories/5 the Little Pumpkin/preview/cast-sheet.png" --frame=15
//   npx remotion still src/Pumpkin/castSheet.tsx PK-Toby "Stories/5 the Little Pumpkin/preview/toby-poses.png" --frame=15
//   npx remotion still src/Pumpkin/castSheet.tsx PK-Set1 … PK-Set7 "Stories/5 the Little Pumpkin/preview/set-0N-<name>.png" --frame=15
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Bella, Flicker, Goldie, Hedgehog, Kid, Mayor, Pumpkin, Roundy, Tickles, Toby } from "./cast";
import { P, TITLE_FONT, blend } from "./theme";
import { SETS } from "./sets";

const T = 0.5; // a fixed time: eyes open, idle motion at rest
const INK = P.ink;

const Card: React.FC<{ x: number; y: number; name: string; role: string; color: string; children: React.ReactNode }> = ({ x, y, name, role, color, children }) => (
  <g>
    <rect x={x - 142} y={y - 400} width={284} height={470} rx={28} fill={color} stroke={blend(color, "#000000", 0.25)} strokeWidth={2.4} />
    {children}
    <text x={x} y={y + 22} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={32} fill={INK} stroke="none">
      {name}
    </text>
    <text x={x} y={y + 54} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={700} fontSize={21} fill={blend(INK, "#ffffff", 0.2)} stroke="none">
      {role}
    </text>
  </g>
);

const BG = "linear-gradient(135deg, #ffd59e 0%, #ffc4e1 50%, #c9b8ff 100%)";
const xs = [175, 489, 803, 1117, 1431, 1745];

export const CastSheet: React.FC = () => {
  const r1 = 470;
  const r2 = 1000;
  const g = (r: number) => r - 18; // ground line inside a card
  return (
    <AbsoluteFill style={{ background: BG }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <Card x={xs[0]} y={r1} name="TOBY" role="the little pumpkin" color="#fff1c9">
          <g transform={`translate(${xs[0]} ${g(r1)})`}>
            <Toby t={T} s={1.25} mood="happy" />
          </g>
        </Card>
        <Card x={xs[1]} y={r1} name="FLICKER" role="cheeky firefly" color="#e3f7ff">
          <g transform={`translate(${xs[1] + 20} ${r1 - 190})`}>
            <Flicker t={T} s={2} mood="happy" />
          </g>
        </Card>
        <Card x={xs[2]} y={r1} name="BIG BELLA" role="biggest pumpkin" color="#ffe0cc">
          <g transform={`translate(${xs[2]} ${g(r1)})`}>
            <Bella t={T} s={0.88} mood="happy" />
          </g>
        </Card>
        <Card x={xs[3]} y={r1} name="ROUNDY" role="the giggly one" color="#fff6b8">
          <g transform={`translate(${xs[3]} ${g(r1)})`}>
            <Roundy t={T} s={1.1} mood="laugh" />
          </g>
        </Card>
        <Card x={xs[4]} y={r1} name="THE MAYOR" role="squeaky shoes" color="#eadcff">
          <g transform={`translate(${xs[4]} ${g(r1)})`}>
            <Mayor t={T} s={0.82} mood="happy" armR={-150} />
          </g>
        </Card>
        <Card x={xs[5]} y={r1} name="GOLDIE" role="the little star" color="#fff3c4">
          <g transform={`translate(${xs[5]} ${r1 - 200})`}>
            <Goldie t={T} s={1.3} mood="smile" />
          </g>
        </Card>

        <Card x={xs[0]} y={r2} name="TICKLES" role="the ticklish tree" color="#ffe6c9">
          <g transform={`translate(${xs[0] + 6} ${g(r2) - 4})`}>
            <Tickles t={T} s={0.48} />
          </g>
        </Card>
        <Card x={xs[1]} y={r2} name="HICCUP" role="baby hedgehog" color="#e9f8d8">
          <g transform={`translate(${xs[1] - 10} ${g(r2)})`}>
            <Hedgehog t={T} s={1.25} mood="happy" hic={1} />
          </g>
        </Card>
        <Card x={xs[2]} y={r2} name="HEDGEHOGS" role="Hiccup's family" color="#e9f8d8">
          <g transform={`translate(${xs[2] - 60} ${g(r2) - 160})`}>
            <Hedgehog t={T} s={1.0} bow seed={4} />
          </g>
          <g transform={`translate(${xs[2] - 50} ${g(r2)})`}>
            <Hedgehog t={T} s={1.05} cap seed={6} />
          </g>
        </Card>
        <Card x={xs[3]} y={r2} name="VILLAGE KIDS" role="witch · superhero" color="#dcecff">
          <g transform={`translate(${xs[3] - 62} ${g(r2)})`}>
            <Kid t={T} s={0.95} c="witch" basket seed={1} />
          </g>
          <g transform={`translate(${xs[3] + 64} ${g(r2)})`}>
            <Kid t={T} s={0.95} c="hero" seed={2} armR={-150} />
          </g>
        </Card>
        <Card x={xs[4]} y={r2} name="MORE KIDS" role="pirate · teddy · monster" color="#dcecff">
          <g transform={`translate(${xs[4] - 80} ${g(r2)})`}>
            <Kid t={T} s={0.78} c="pirate" seed={3} />
          </g>
          <g transform={`translate(${xs[4]} ${g(r2)})`}>
            <Kid t={T} s={0.78} c="teddy" seed={4} />
          </g>
          <g transform={`translate(${xs[4] + 82} ${g(r2)})`}>
            <Kid t={T} s={0.78} c="monster" seed={5} />
          </g>
        </Card>
        <Card x={xs[5]} y={r2} name="THE PATCH" role="pumpkins (pear one too)" color="#fff1c9">
          <g transform={`translate(${xs[5] - 80} ${g(r2) - 170})`}>
            <Pumpkin t={T} s={0.55} col={P.patchA} seed={21} />
          </g>
          <g transform={`translate(${xs[5] + 70} ${g(r2) - 170})`}>
            <Pumpkin t={T} s={0.6} col={P.pear} pear w={0.8} h={1.1} seed={22} mood="happy" />
          </g>
          <g transform={`translate(${xs[5] - 70} ${g(r2)})`}>
            <Pumpkin t={T} s={0.62} col={P.patchB} w={1.2} seed={23} glow={1} mood="happy" />
          </g>
          <g transform={`translate(${xs[5] + 72} ${g(r2)})`}>
            <Pumpkin t={T} s={0.5} col={P.patchA} w={0.9} seed={24} glow={1} />
          </g>
        </Card>
      </svg>
    </AbsoluteFill>
  );
};

// Toby's range: the faces and states the film needs.
export const TobyPoses: React.FC = () => {
  const y = 820;
  const px = [170, 480, 790, 1100, 1410, 1730];
  const labels = ["cheerful", "trying to glow", "sad", "scared", "laughing", "GLOWING + star"];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg, #a8e6ff 0%, #ffe3a8 55%, #ffc0d8 100%)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <text x={960} y={140} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={72} fill={INK} stroke="none">
          TOBY — FACES
        </text>
        <g transform={`translate(${px[0]} ${y})`}>
          <Toby t={T} s={1.6} mood="smile" />
        </g>
        <g transform={`translate(${px[1]} ${y})`}>
          <Toby t={T} s={1.6} mood="sleep" tongue squash={0.5} wiggle={0.6} />
        </g>
        <g transform={`translate(${px[2]} ${y})`}>
          <Toby t={T} s={1.6} mood="sad" look={[0, 0.8]} />
        </g>
        <g transform={`translate(${px[3]} ${y})`}>
          <Toby t={T} s={1.6} mood="scared" squash={-0.5} />
        </g>
        <g transform={`translate(${px[4]} ${y})`}>
          <Toby t={T} s={1.6} mood="laugh" />
        </g>
        <g transform={`translate(${px[5]} ${y})`}>
          <Toby t={T} s={1.6} mood="happy" glow={1} starLeaf />
        </g>
        {labels.map((l, i) => (
          <text key={l} x={px[i]} y={y + 80} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={700} fontSize={36} fill={INK} stroke="none">
            {l}
          </text>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

const Preview: React.FC = () => (
  <>
    <Composition id="PK-Cast" component={CastSheet} width={1920} height={1080} fps={30} durationInFrames={30} />
    <Composition id="PK-Toby" component={TobyPoses} width={1920} height={1080} fps={30} durationInFrames={30} />
    {SETS.map((S, i) => (
      <Composition key={i} id={`PK-Set${i + 1}`} component={S.C} width={1920} height={1080} fps={30} durationInFrames={30} />
    ))}
  </>
);

registerRoot(Preview);
