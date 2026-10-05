import React from "react";
import { AbsoluteFill } from "remotion";
import { PIN_VIEW, PinFooter, PinMoral } from "../brand/PinFrame";
import { Lagoon } from "./kingdom";
import { Garden } from "./places";
import { Sparkles, Toothbrush, WateringCan } from "./props";
import { Actors, ViewCtx, stage } from "./stage";
import { P } from "./theme";
import { Bathroom, SINK } from "./town";

// Pinterest pins for "The Last Drop" (2:3, 1000×1500): the three morals of the story.
// Render:  npx remotion still src/lastdrop.ts Last-Drop-Pin1 "Stories/3 save water for kids/pinterest-pin/pin1.png" --frame=15
export const PINS = [1, 2, 3] as const;
const T = 0.5;

export const Pin: React.FC<{ readonly n: number }> = ({ n }) => (
  <AbsoluteFill style={{ filter: "saturate(1.1)" }}>
    <ViewCtx.Provider value={PIN_VIEW}>
      <PinArt n={n} />
    </ViewCtx.Provider>
    <PinFooter story="The Last Drop" edge={P.waterDeep} />
  </AbsoluteFill>
);

const PinArt: React.FC<{ readonly n: number }> = ({ n }) => {
  if (n === 1) {
    // Every drop counts — Wally glowing between Max and Emma
    const cast = stage(T, [
      ["EMMA", 770, 965, { s: 0.95, happy: true, expr: "grin", armL: 40, armR: 150, elbowR: 10, lookAt: "cam", auto: false }],
      ["WALLY", 965, 800, { s: 1.6, glow: 1, happy: true, expr: "grin", armL: 150, armR: 150, elbowL: 10, elbowR: 10, lookAt: "cam", auto: false }],
      ["MAX", 1165, 975, { s: 1.0, face: -1, happy: true, expr: "grin", armL: 40, armR: 150, elbowR: 10, lookAt: "cam", auto: false }],
    ]);
    return (
      <>
        <Lagoon t={T} cam={{ x: 965, y: 470, z: 1.2 }} children={<Actors list={cast} t={T} />} front={<Sparkles x={965} y={600} t={T} s={1.8} n={10} r={260} />} />
        <PinMoral big="Every drop counts!" sub="One drop + one drop + one drop can make a river 💧" color="#ffffff" edge={P.waterDeep} />
      </>
    );
  }
  if (n === 2) {
    // Turn off the tap while you brush — Max brushing, the tap off
    const cast = stage(T, [["MAX", SINK.x - 160, 990, { s: 1.15, foam: 0.6, expr: "grin", armR: 120, elbowR: 70, holdR: <Toothbrush s={1.3} rot={-60} foam={0.8} />, lookAt: "cam", auto: false }]]);
    return (
      <>
        <Bathroom t={T} cam={{ x: SINK.x - 40, y: 520, z: 1.25 }} shine={1} children={<Actors list={cast} t={T} />} />
        <PinMoral big="Turn off the tap!" sub="Little habits save lots of water 🪥" color="#fff6c2" edge="#d97a00" />
      </>
    );
  }
  // 3: Use only what you need — Emma watering the flowers with a small can, a happy flower
  const cast = stage(T, [
    ["EMMA", 860, 990, { s: 1.0, happy: true, expr: "grin", armR: 55, elbowR: -25, holdR: <WateringCan s={0.9} pour={1} t={T} />, lookAt: { at: [1120, 800] }, auto: false }],
    ["FLOWER", 1150, 1000, { s: 1.35, happy: true, expr: "grin", armL: 120, armR: 120, lookAt: "cam", auto: false }],
    ["WALLY", 680, 800, { s: 1.05, happy: true, expr: "grin", armR: 150, elbowR: 10, lookAt: "cam", auto: false }],
  ]);
  return (
    <>
      <Garden t={T} cam={{ x: 930, y: 500, z: 1.2 }} droop={0} children={<Actors list={cast} t={T} />} />
      <PinMoral big="Use only what you need" sub="Water is for people, animals and plants 🌸" color="#eaffd8" edge="#2f9a3e" size={116} />
    </>
  );
};
