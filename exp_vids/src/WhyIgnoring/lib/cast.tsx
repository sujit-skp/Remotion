// Cast for "Why Ignoring Works" (Story 04): adult characters in the story's Toon style (lib/Toon.tsx).
// Look sheet: Stories/04 WhyIgnoringWorks/preview/cast-sheet.png (src/WhyIgnoring/castSheet.tsx).
import React from "react";
import { BrainMood, MindBrain } from "./MindBrain";
import { INK } from "../../ExtremeWealth/lib/theme";
import { PAL } from "./palette";
import { Toon, ToonProps } from "./Toon";

// The story's own Brain mascot (thin outline, Toon style).
export const Brain = MindBrain;
export { Toon };
export type { BrainMood, ToonProps };

type Look = Omit<ToonProps, "body" | "hair" | "hairColor">;

// Lead: the woman who gets ignored. Coral dress, long dark hair, mustard hair clip, gold studs.
export const Maya: React.FC<Look & { readonly stoneAge?: boolean }> = ({ stoneAge = false, ...p }) => (
  <Toon
    body={stoneAge ? "tunic" : "dress"}
    color={stoneAge ? "#c98a4b" : PAL.coral}
    hair="long"
    hairColor="#3b2a20"
    clip={stoneAge ? undefined : PAL.mustard}
    earrings={stoneAge ? undefined : PAL.mustard}
    {...p}
  />
);

// Her partner, who goes silent: blue shirt, navy trousers, short brown hair.
export const Ethan: React.FC<Look> = (p) => (
  <Toon body="shirt" color={PAL.blue} trousers={PAL.navy} hair="short" hairColor="#5a4030" {...p} />
);

// Best friend (the phone call): mustard dress, dark bob.
export const Priya: React.FC<Look> = (p) => (
  <Toon body="dress" color={PAL.mustard} hair="bob" hairColor="#24170f" earrings={PAL.teal} {...p} />
);

// Scanner scientist: lab coat over a plum dress, bun, glasses.
export const DrLee: React.FC<Look> = (p) => (
  <Toon body="dress" labcoat color={PAL.plum} hair="bun" hairColor="#3a2416" glasses {...p} />
);

// Kipling Williams (real person): plain older man, sage shirt, grey hair + beard; scenes add a name tag.
export const Williams: React.FC<Look> = (p) => (
  <Toon body="shirt" color={PAL.sage} trousers="#5c6672" hair="short" hairColor="#a7a7a7" beard {...p} />
);

// Barista: teal shirt, cream apron, navy cap.
export const Sam: React.FC<Look> = (p) => (
  <Toon body="shirt" color={PAL.teal} trousers={PAL.navy} apron={PAL.cream} hair="short" hairColor="#3b2a20" cap={PAL.navy} {...p} />
);

// Stone Age clan.
export const TribeMan: React.FC<Look> = (p) => (
  <Toon body="hide" color="#b5835a" trousers="#7a5236" shoes="#5a3b26" hair="short" hairColor="#2b1d14" beard {...p} />
);
// A second, younger tribesman (no beard, lighter hide).
export const TribeMan2: React.FC<Look> = (p) => (
  <Toon body="hide" color="#c99a68" trousers="#8a5f3d" shoes="#5a3b26" hair="short" hairColor="#4a3020" {...p} />
);
export const TribeWoman: React.FC<Look> = (p) => (
  <Toon body="tunic" color="#d4a373" shoes="#6b4a33" hair="bun" hairColor="#7a4a2a" {...p} />
);

// Biscuit, the friendly dog. Feet at (x, y); faces left by default.
export const Dog: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
  readonly facing?: 1 | -1;
  readonly wag?: number;
}> = ({ x, y, scale = 1, facing = -1, wag = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale * -facing} ${scale})`} stroke={INK} strokeWidth={2.2 / scale} strokeLinejoin="round" strokeLinecap="round">
    <path d={`M 60 -70 q ${40 + wag * 14} -30 ${30 + wag * 20} -70`} fill="none" strokeWidth={6} stroke="#e9a75f" />
    {[-45, -20, 25, 50].map((lx) => (
      <rect key={lx} x={lx - 8} y={-40} width={16} height={42} rx={8} fill="#e9a75f" />
    ))}
    <ellipse cx={0} cy={-60} rx={70} ry={32} fill="#e9a75f" />
    <circle cx={-72} cy={-98} r={32} fill="#e9a75f" />
    <path d="M -96 -118 q -20 10 -13 44 q 13 -6 20 -23 z" fill="#b97a3d" />
    <path d="M -50 -122 q 20 8 15 42 q -13 -6 -19 -21 z" fill="#b97a3d" />
    <circle cx={-82} cy={-102} r={3.5} fill={INK} stroke="none" />
    <circle cx={-62} cy={-102} r={3.5} fill={INK} stroke="none" />
    <ellipse cx={-72} cy={-89} rx={7} ry={5} fill={INK} stroke="none" />
    <path d="M -82 -80 q 10 8 20 0" fill="none" />
  </g>
);

// v1 names, kept for compatibility.
export const Partner = Ethan;
export const ScientistFigure = DrLee;
