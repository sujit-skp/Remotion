// Story 6 look sheets, for the user's approval before the build (run from CucuAdventures/):
//   npx remotion still src/Boo/castSheet.tsx BOO-Cast "Stories/6 TheLittleGhost/media/images/preview/cast-sheet.png" --frame=15
//   npx remotion still src/Boo/castSheet.tsx BOO-Boo | BOO-Props | BOO-Set1 … BOO-Set10 <out.png> --frame=15
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Bella, Flicker, Goldie, Hedgehog, Kid, Mayor, Roundy, Tickles, Toby } from "../Pumpkin/cast";
import { AtticGhost, Boo, Cape, CostumeCart, HatTent, PirateHat, TreatKettle, WitchHat } from "./cast";
import { SETS } from "./sets";
import { B, P, TITLE_FONT, blend } from "./theme";

const T = 0.5; // a fixed time: eyes open, idle motion at rest
const INK = P.ink;

const Card: React.FC<{ x: number; y: number; name: string; role: string; color: string; children: React.ReactNode }> = ({ x, y, name, role, color, children }) => (
  <g>
    <rect x={x - 142} y={y - 400} width={284} height={470} rx={28} fill={color} stroke={blend(color, "#000000", 0.25)} strokeWidth={2.4} />
    {children}
    <text x={x} y={y + 22} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={32} fill={INK}>
      {name}
    </text>
    <text x={x} y={y + 54} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={700} fontSize={21} fill={blend(INK, "#ffffff", 0.2)}>
      {role}
    </text>
  </g>
);

const BG = "linear-gradient(135deg, #8fd8ff 0%, #c9b8ff 50%, #ffc4e1 100%)";
const xs = [175, 489, 803, 1117, 1431, 1745];
const at = (x: number, y: number, el: React.ReactNode) => <g transform={`translate(${x} ${y})`}>{el}</g>;

export const CastSheet: React.FC = () => {
  const r1 = 470;
  const r2 = 1000;
  const g = (r: number) => r - 18;
  return (
    <AbsoluteFill style={{ background: BG }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <Card x={xs[0]} y={r1} name="LITTLE BOO" role="NEW · the little ghost" color="#e3f2ff">
          {at(xs[0], g(r1) - 20, <Boo t={T} s={0.92} mood="happy" arms="wave" />)}
        </Card>
        <Card x={xs[1]} y={r1} name="TOBY" role="Kindness Pumpkin + star" color="#fff1c9">
          {at(xs[1], g(r1), <Toby t={T} s={1.25} mood="happy" glow={0.8} starLeaf />)}
        </Card>
        <Card x={xs[2]} y={r1} name="FLICKER" role="cheeky firefly" color="#e3f7ff">
          {at(xs[2] + 20, r1 - 190, <Flicker t={T} s={2} mood="happy" />)}
        </Card>
        <Card x={xs[3]} y={r1} name="BELLA & ROUNDY" role="pumpkin friends" color="#ffe0cc">
          {at(xs[3] - 40, g(r1) - 180, <Bella t={T} s={0.5} mood="happy" />)}
          {at(xs[3] + 50, g(r1), <Roundy t={T} s={0.78} mood="laugh" />)}
        </Card>
        <Card x={xs[4]} y={r1} name="THE MAYOR" role="squeaky shoes" color="#eadcff">
          {at(xs[4], g(r1), <Mayor t={T} s={0.82} mood="happy" armR={-150} />)}
        </Card>
        <Card x={xs[5]} y={r1} name="GOLDIE" role="the little star" color="#fff3c4">
          {at(xs[5], r1 - 200, <Goldie t={T} s={1.3} mood="smile" />)}
        </Card>

        <Card x={xs[0]} y={r2} name="TICKLES" role="the ticklish tree" color="#ffe6c9">
          {at(xs[0] + 6, g(r2) - 4, <Tickles t={T} s={0.48} />)}
        </Card>
        <Card x={xs[1]} y={r2} name="HICCUP" role="baby hedgehog" color="#e9f8d8">
          {at(xs[1] - 36, g(r2), <Hedgehog t={T} s={1.15} mood="happy" hic={1} />)}
        </Card>
        <Card x={xs[2]} y={r2} name="ATTIC GHOSTS" role="NEW · the three big ghosts" color="#dfe8ff">
          {at(xs[2] - 52, g(r2) - 200, <AtticGhost t={T} s={0.46} kind={0} tilt={-8} />)}
          {at(xs[2] + 60, g(r2) - 160, <AtticGhost t={T} s={0.44} kind={1} tilt={8} face={-1} />)}
          {at(xs[2], g(r2), <AtticGhost t={T} s={0.5} kind={2} mood="laugh" arms="up" />)}
        </Card>
        <Card x={xs[3]} y={r2} name="THE LITTLE WITCH" role="A CHILD · gets the hat" color="#dcecff">
          {at(xs[3] - 60, g(r2), <Kid t={T} s={0.9} c="witch" noHat mood="sad" seed={1} />)}
          {at(xs[3] + 64, g(r2), <Kid t={T} s={0.9} c="witch" mood="happy" basket armR={-150} seed={1} />)}
        </Card>
        <Card x={xs[4]} y={r2} name="VILLAGE KIDS" role="superhero · pirate" color="#dcecff">
          {at(xs[4] - 60, g(r2), <Kid t={T} s={0.85} c="hero" seed={2} armR={-150} />)}
          {at(xs[4] + 66, g(r2), <Kid t={T} s={0.85} c="pirate" seed={3} />)}
        </Card>
        <Card x={xs[5]} y={r2} name="THE PROPS" role="NEW · hat · cape · kettle" color="#fff1c9">
          {at(xs[5] - 70, g(r2) - 230, <g transform="scale(0.42)"><WitchHat /></g>)}
          {at(xs[5] + 66, g(r2) - 300, <g transform="scale(0.45)"><Cape mode="hang" t={T} /></g>)}
          {at(xs[5] - 60, g(r2) - 20, <g transform="scale(0.36)"><PirateHat /></g>)}
          {at(xs[5] + 70, g(r2) - 20, <TreatKettle t={T} s={0.38} />)}
        </Card>
      </svg>
    </AbsoluteFill>
  );
};

// Boo's range: the faces and states the film needs
export const BooPoses: React.FC = () => {
  const y = 900;
  const px = [170, 480, 790, 1100, 1410, 1730];
  const labels = ["cheerful", "scared (icy + shiver)", "meep! (blush)", "achoo + leaf hat", "first sparkle", "GLOWING + hat + badge"];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg, #2f55d6 0%, #7a6ff0 55%, #ff9ac8 100%)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <text x={960} y={140} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={72} fill="#fff6b0">
          LITTLE BOO — FACES AND STATES
        </text>
        {at(px[0], y, <Boo t={T} s={1.22} mood="happy" arms="wave" shadowAt={30} />)}
        {at(px[1], y, <Boo t={T} s={1.22} mood="scared" scared={1} arms="hug" shadowAt={30} />)}
        {at(px[2], y, <Boo t={T} s={1.22} mood="meep" blush={1} arms="up" shadowAt={30} />)}
        {at(px[3], y, <Boo t={T} s={1.22} mood="laugh" hat="leaf" arms="up" tilt={-12} shadowAt={30} />)}
        {at(px[4], y, <Boo t={T} s={1.22} mood="wow" sparkle={1} arms="down" shadowAt={30} />)}
        {at(px[5], y, <Boo t={T} s={1.22} mood="happy" glow={1} hat="witch" badge arms="up" shadowAt={30} />)}
        {labels.map((l, i) => (
          <text key={i} x={px[i]} y={980} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={30} fill="#ffffff">
            {l}
          </text>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

// The story's props, big, plus the two "monster" shadows and Hiccup under the hat
export const PropsSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(135deg, #ffe3a8 0%, #ffc0d8 55%, #c9b8ff 100%)" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <text x={960} y={110} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={66} fill={INK}>
        THE COSTUMES, THE KETTLE AND THE CART
      </text>
      {at(260, 470, <WitchHat />)}
      {at(600, 200, <Cape mode="hang" t={T} />)}
      {at(960, 470, <PirateHat s={0.9} />)}
      {at(1330, 490, <TreatKettle t={T} s={1} />)}
      {at(1680, 470, <g transform="scale(0.6)"><Cape mode="drape" t={T} /></g>)}
      {at(520, 1010, <g transform="scale(0.72)"><CostumeCart t={T} /></g>)}
      {at(1260, 1000, <HatTent t={T} s={0.8} />)}
      {at(1640, 1000, <Hedgehog t={T} s={1.1} mood="happy" hic={1} />)}
      {[
        [260, 560, "witch hat"],
        [600, 560, "superhero cape"],
        [960, 560, "pirate hat"],
        [1330, 560, "Golden Treat Kettle"],
        [1680, 560, "cape on a branch"],
        [520, 1060, "the Mayor's cart"],
        [1260, 1060, "Hiccup under the hat"],
      ].map(([x, y, l], i) => (
        <text key={i} x={x as number} y={y as number} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={28} fill={INK}>
          {l}
        </text>
      ))}
      <rect x={-10} y={-10} width={1} height={1} fill={B.ghost} />
    </svg>
  </AbsoluteFill>
);

const Root: React.FC = () => (
  <>
    <Composition id="BOO-Cast" component={CastSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="BOO-Boo" component={BooPoses} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="BOO-Props" component={PropsSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    {SETS.map((s, i) => (
      <Composition key={s.name} id={`BOO-Set${i + 1}`} component={s.C} durationInFrames={30} fps={30} width={1920} height={1080} />
    ))}
  </>
);

registerRoot(Root);
