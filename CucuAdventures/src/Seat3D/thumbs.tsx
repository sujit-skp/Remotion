// Story 18, 2.5D film thumbnails (rendered as 4K PNG stills with --scale=2): the film's own puppets and sets + the Cucu
// PopTitle lettering (Luckiest Guy, yellow gradient face, red 3D drop, black shade; same as src/Lion/Thumbs.tsx).
// A · "SEAT SAVED!" — Ada in her red armchair, Mouse on the ribboned stool beside her (Parade Street, day)
// B · "BEST VIEW!" — Ada lying beside Mouse at the Corner at Dusk, the glowing blue elephant lantern above them
// The logo badge is stamped afterwards with tools/brand-thumbs.py (top-left), so the corner stays empty here.
import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont } from "@remotion/google-fonts/LuckiestGuy";
import { Actor, Stage } from "../kit3d/stage";
import { V3 } from "../kit3d/prims";
import { Ada, ADA_H, Mouse, MOUSE_H, pup } from "./cast";
import { ElephantLantern } from "./cast2";
import { CHAIR, SEAT_Y, STOOL, STOOL_Y, Street } from "./sets";
import { Corner, GlowDefs, glowActors } from "./sets2";
import { bow, H, T_BOW, T_DAISY } from "./film";
import { lightsB } from "./film2";
import { ShotCtx } from "../kit3d/shots";

const { fontFamily: POP_FONT } = loadFont();

const PopTitle: React.FC<{ text: string; x: number; y: number; size: number; rot?: number }> = ({ text, x, y, size, rot = 0 }) => {
  const id = text.replace(/\W/g, "");
  const w = text.length * size * 0.62, h = size * 1.15, cy = y - size * 0.36;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff7a8" />
          <stop offset="0.45" stopColor="#ffe03a" />
          <stop offset="1" stopColor="#ff9a1f" />
        </linearGradient>
        <filter id={`s${id}`} x="-30%" y="-80%" width="160%" height="260%">
          <feGaussianBlur stdDeviation={size * 0.32} />
        </filter>
      </defs>
      <ellipse cx={x} cy={cy} rx={w * 0.58} ry={h * 0.62} fill="#000000" opacity={0.5} filter={`url(#s${id})`} />
      <g transform={`rotate(${rot} ${x} ${y})`} fontFamily={POP_FONT} fontSize={size} textAnchor="middle" strokeLinejoin="round" paintOrder="stroke fill">
        <text x={x} y={y + size * 0.1} fill="#d7261e" stroke="#1a0d05" strokeWidth={size * 0.2}>
          {text}
        </text>
        <text x={x} y={y} fill={`url(#g${id})`} stroke="#1a0d05" strokeWidth={size * 0.14}>
          {text}
        </text>
        <text x={x} y={y} fill="none" stroke="#ffffff" strokeWidth={size * 0.025} opacity={0.85}>
          {text}
        </text>
      </g>
    </svg>
  );
};

const ctx = { t: 999, frame: 0 } as unknown as ShotCtx;

export const Seat3DThumbA: React.FC = () => {
  const actors: Actor[] = [
    pup(<Ada frame={40} seed={1} sit mood="excited" look={[0.6, 0.35]} trunk="up" />, [CHAIR[0], SEAT_Y - 0.06, CHAIR[2] + 0.14], H.ada, ADA_H),
    pup(<Mouse frame={40} seed={2} sit mood="excited" look={[-0.7, -0.5]} arms="up" />, [STOOL[0], STOOL_Y, STOOL[2] + 0.02], H.mouse, MOUSE_H),
    bow(ctx, T_BOW, T_DAISY),
  ];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ filter: "saturate(1.2) contrast(1.04)" }}>
        <Stage cam={{ pos: [-0.4, 1.2, 1.05], target: [-0.55, 1.12, -1.65], fov: 46 }} t={4} fps={30} sky="day" range="hills" fog={[40, 200]} world={<Street ribbon />} actors={actors} />
      </AbsoluteFill>
      <PopTitle text="SEAT SAVED!" x={1390} y={210} size={150} rot={-3} />
    </AbsoluteFill>
  );
};

export const Seat3DThumbB: React.FC = () => {
  const front: V3 = [-1.0, 0, -0.45];
  const actors: Actor[] = [
    pup(<Ada frame={40} seed={1} lie headUp={0.8} mood="excited" look={[0.5, -0.9]} />, front, H.ada, ADA_H),
    pup(<Mouse frame={40} seed={2} sit mood="excited" look={[0.3, -1]} arms="up" />, [-0.15, STOOL_Y, -0.3], H.mouse, MOUSE_H),
    {
      at: [2.35, 2.3, -2.0],
      draw: (p) => (
        <g transform={`translate(${p.x} ${p.y}) scale(${(p.ppm / 100) * -1} ${p.ppm / 100})`}>
          <ElephantLantern t={1.2} ears={1} ring={0} />
        </g>
      ),
    },
    ...glowActors(),
  ];
  return (
    <AbsoluteFill>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <GlowDefs />
      </svg>
      <AbsoluteFill style={{ filter: "saturate(1.18) contrast(1.04)" }}>
        <Stage
          cam={{ pos: [1.05, 0.55, 2.75], target: [0.45, 1.5, -1.6], fov: 50 }}
          t={4}
          fps={30}
          sky="dusk"
          range="hills"
          fog={[40, 200]}
          lights={lightsB()}
          world={<Corner stoolAt={[-0.15, 0, -0.32]} />}
          actors={actors}
        />
      </AbsoluteFill>
      <PopTitle text="BEST VIEW!" x={590} y={200} size={148} rot={-4} />
    </AbsoluteFill>
  );
};
