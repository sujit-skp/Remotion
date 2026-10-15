import React from "react";
import { AbsoluteFill } from "remotion";
import { PIN_H, PIN_W, PinFooter, PinMoral } from "../brand/PinFrame";
import { Bella, Flicker, Goldie, Hedgehog, Toby } from "./cast";
import { SoftGlow, Twinkle, at } from "./kit";
import { ol } from "./theme";

// Pinterest pins for "Toby the Little Pumpkin Who Saved Halloween" (2:3, exactly 1000×1500 PNG, no watermark):
// the three morals of the story, each with the story's own characters in the lower two thirds.
// Render:  npx remotion still src/pumpkin.ts Pumpkin-Pin1 "Stories/5 the Little Pumpkin/media/images/pinterest/pin1.png" --frame=15
export const PINS = [1, 2, 3] as const;
const T = 0.5;
const EDGE = "#5b2fa8";
const GROUND = 1330; // where the characters stand; the footer pill sits below

// Night patch backdrop for a pin
const Backdrop: React.FC<{ children: React.ReactNode; glow?: string }> = ({ children, glow }) => (
  <AbsoluteFill>
    <svg viewBox={`0 0 ${PIN_W} ${PIN_H}`} width={PIN_W} height={PIN_H}>
      <defs>
        <linearGradient id="pinsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2a8f" />
          <stop offset="0.6" stopColor="#5b3fb8" />
          <stop offset="1" stopColor="#8a5cd6" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={PIN_W} height={PIN_H} fill="url(#pinsky)" />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 331) % 980 + 10} cy={(i * 173) % 900 + 20} r={i % 5 ? 2.2 : 3.4} fill="#fff7c8" opacity={0.8} />)}
      <path d="M -40 1080 Q 260 960 520 1050 Q 780 960 1040 1060 L 1040 1500 L -40 1500 Z" fill="#7d55c8" stroke="#5b3fa0" strokeWidth={2.6} />
      <path d="M -40 1170 Q 500 1100 1040 1170 L 1040 1500 L -40 1500 Z" fill="#3fae8f" stroke="#2c7a64" strokeWidth={2.6} />
      {glow && <SoftGlow id="pinglow" x={500} y={1150} r={620} o={0.85} col={glow} />}
      {children}
    </svg>
  </AbsoluteFill>
);

const Heart: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path d="M 0 10 C -20 -6 -12 -24 0 -12 C 12 -24 20 -6 0 10 Z" fill="#ff5c9a" {...ol("#ff5c9a", 1.6)} transform={`translate(${x} ${y}) scale(${s})`} />
);

export const Pin: React.FC<{ n: number }> = ({ n }) => (
  <AbsoluteFill style={{ backgroundColor: "#2a1a4a" }}>
    <PinArt n={n} />
    <PinFooter story="Toby the Little Pumpkin" edge={EDGE} />
  </AbsoluteFill>
);

const PinArt: React.FC<{ n: number }> = ({ n }) => {
  if (n === 1)
    // Kindness is a light — glowing Toby with Goldie's little star on his leaf, Goldie and Flicker
    return (
      <>
        <Backdrop glow="#ffe25a">
          {[[150, 760, 22], [860, 720, 20], [120, 1080, 16], [900, 1100, 16]].map(([x, y, r], i) => <Twinkle key={i} x={x} y={y} r={r} rot={i * 25} col="#fff6b0" />)}
          {at(500, GROUND, <Toby t={T} s={2.3} eye={1.55} glow={1} mood="laugh" starLeaf />)}
          {at(170, 900, <Flicker t={T} s={1.0} face={1} mood="laugh" />)}
          {at(830, 880, <Goldie t={T} s={0.8} bright={1} mood="happy" look={[-0.8, 0.3]} />)}
        </Backdrop>
        <PinMoral big="Kindness is a light" sub="It grows every time you share it 💛" color="#ffd21f" edge={EDGE} size={124} />
      </>
    );
  if (n === 2)
    // You don't have to be the biggest to be special — little Toby beside Big Bella
    return (
      <>
        <Backdrop glow="#ffcf6a">
          {at(320, GROUND, <Bella t={T} s={1.45} glow={0.8} mood="happy" look={[0.8, 0.3]} />)}
          {at(770, GROUND + 4, <Toby t={T} s={1.35} eye={1.55} glow={0.6} mood="happy" starLeaf look={[-0.7, -0.4]} />)}
          {[[560, 1000], [620, 940]].map(([x, y], i) => <Heart key={i} x={x} y={y} s={1.3 - i * 0.3} />)}
        </Backdrop>
        <PinMoral big="You don't have to be the biggest to be special" sub="Everyone is special inside 🎃" color="#ffd21f" edge={EDGE} size={92} />
      </>
    );
  // 3: Friends come first — Toby with Hiccup's whole hedgehog family
  return (
    <>
      <Backdrop glow="#ffe25a">
        {at(250, GROUND, <Toby t={T} s={1.6} eye={1.55} glow={0.7} mood="laugh" />)}
        {at(640, GROUND, <Hedgehog t={T} s={1.15} face={-1} bow mood="laugh" seed={32} />)}
        {at(845, GROUND, <Hedgehog t={T} s={1.2} face={-1} cap mood="laugh" seed={33} />)}
        {at(455, GROUND + 4, <Hedgehog t={T} s={0.95} face={-1} mood="laugh" seed={31} />)}
        {[[380, 900], [530, 860], [690, 920], [840, 880]].map(([x, y], i) => <Heart key={i} x={x} y={y} s={1.2 - (i % 2) * 0.3} />)}
      </Backdrop>
      <PinMoral big="Friends come first" sub="Helping others makes us shine ✨" color="#ffd21f" edge={EDGE} size={124} />
    </>
  );
};

export { PIN_H, PIN_W };
