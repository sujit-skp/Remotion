import React from "react";
import { AbsoluteFill } from "remotion";
import { PIN_VIEW, PinFooter, PinMoral } from "../brand/PinFrame";
import { GRADE_FILTER } from "./grade";
import { GoldenEgg, Hearts } from "./props";
import { Actors, ViewCtx, stage } from "./stage";
import { G } from "./theme";
import { BarnInside, HILL_TOP, Hilltop, NEST, SKY } from "./world";

// Pinterest pins for "The Goose with the Golden Eggs" (2:3, 1000×1500): the three morals of the story.
// Render:  npx remotion still src/goose.ts Golden-Goose-Pin1 "Stories/2 The Goose With The Golden Eggs/pinterest-pin/pin1.png" --frame=15
export const PINS = [1, 2, 3] as const;
const T = 0.2;

export const Pin: React.FC<{ readonly n: number }> = ({ n }) => (
  <AbsoluteFill style={{ filter: GRADE_FILTER }}>
    <ViewCtx.Provider value={PIN_VIEW}>
      <PinArt n={n} />
    </ViewCtx.Provider>
    <PinFooter story="The Goose with the Golden Eggs" edge={G.goldDark} />
  </AbsoluteFill>
);

const PinArt: React.FC<{ readonly n: number }> = ({ n }) => {
  if (n === 1) {
    // Be thankful for what you have — Jack and Goldie together on the hill at sunset, one golden egg
    const cast = stage(T, [
      ["JACK", HILL_TOP[0] - 130, HILL_TOP[1] + 40, { s: 1.0, seat: 1, happy: true, lookAt: "GOLDIE", armR: 70, elbowR: 30, auto: false }],
      ["GOLDIE", HILL_TOP[0] + 150, HILL_TOP[1] + 40, { s: 1.05, sit: 1, face: -1, happy: true }],
    ]);
    return (
      <>
        <Hilltop
          t={T}
          cam={{ x: HILL_TOP[0] + 10, y: 440, z: 1.15 }}
          sky={SKY.sunset}
          children={
            <>
              <Actors list={cast} t={T} />
              <Hearts x={HILL_TOP[0] + 20} y={HILL_TOP[1] - 380} t={0.5} on={1} />
              <g transform={`translate(${HILL_TOP[0] + 10} ${HILL_TOP[1] + 60})`}>
                <GoldenEgg s={0.9} glow={0.8} rays={0.6} t={1} />
              </g>
            </>
          }
        />
        <PinMoral big="Be thankful for what you have" sub="Gratitude is the greatest treasure 💛" color="#fff8e6" edge={G.goldDark} size={112} />
      </>
    );
  }
  if (n === 2) {
    // Greed makes us lose what we love — a sad Jack in the empty barn, the empty nest
    const cast = stage(T, [["JACK", NEST.x - 260, 990, { s: 1.05, expr: "sad", slant: 1, droop: 0.6, lookAt: { at: [NEST.x, NEST.y] }, auto: false }]]);
    return (
      <>
        <BarnInside t={T} cam={{ x: NEST.x - 140, y: 463, z: 1.1 }} light={0.55} glow={0} front={<Actors list={cast} t={T} />} />
        <PinMoral big="Greed can make you lose everything" sub="Wanting more and more never makes us happy" color="#ffe7a0" edge="#b8741e" size={104} />
      </>
    );
  }
  // 3: One golden egg is enough — Jack holding one glowing egg, Goldie proud beside him
  const cast = stage(T, [
    ["JACK", NEST.x - 200, 1000, { s: 1.0, happy: true, armR: 150, elbowR: 30, holdR: <g transform="translate(0 30)"><GoldenEgg s={1.4} glow={1} rays={1} t={1} /></g>, lookAt: "cam", auto: false }],
    ["GOLDIE", NEST.x + 120, 1000, { s: 1.0, face: -1, puff: 1, happy: true, neck: 0.6 }],
  ]);
  return (
    <>
      <BarnInside t={T} cam={{ x: NEST.x - 50, y: 540, z: 1.2 }} light={0.85} glow={0.8} front={<Actors list={cast} t={T} />} />
      <PinMoral big="Love what you already have" sub="Share, be patient and be kind 🪿" color="#fff8e6" edge={G.goldDark} size={116} />
    </>
  );
};
