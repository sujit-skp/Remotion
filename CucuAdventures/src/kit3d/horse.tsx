// kit3d — flat side-view steppe horse (stocky Mongol pony) with stand / walk / gallop cycles and an optional rider.
// Same units as the puppet (290 units ≈ 1.75 m); hooves at y = 0, facing +x. Flip with `flip`.
import React from "react";
import { Act, Look, Toon, shade } from "./toon";

export type Gait = "stand" | "walk" | "gallop";
export type HorseLook = { coat: string; mane: string; socks?: string; blaze?: boolean; saddle?: string; cloth?: string };

export const HORSES: Record<string, HorseLook> = {
  dun: { coat: "#c99a5b", mane: "#3b2a1e", socks: "#3b2a1e", saddle: "#7a2f28", cloth: "#2f5fa8" },
  bay: { coat: "#8a4f2a", mane: "#2a1c14", socks: "#2a1c14", saddle: "#c99a2e", cloth: "#c8302c" },
  white: { coat: "#ece6da", mane: "#cfc6b6", blaze: false, saddle: "#7a2f28", cloth: "#2f7d4f" },
  black: { coat: "#3a3330", mane: "#1d1a19", saddle: "#c99a2e", cloth: "#7a2f28" },
  grey: { coat: "#a9a9a6", mane: "#5f5f5c", saddle: "#5b3a24", cloth: "#c99a2e" },
};

const Leg: React.FC<{ x: number; a1: number; a2: number; c: string; sock?: string }> = ({ x, a1, a2, c, sock }) => (
  <g transform={`translate(${x} -150) rotate(${a1})`}>
    <path d="M -15 -6 L 15 -6 L 11 78 L -10 78 Z" fill={c} />
    <g transform={`translate(0 74) rotate(${a2})`}>
      <path d="M -9 0 L 9 0 L 7 64 L -7 64 Z" fill={c} />
      {sock && <rect x={-8} y={40} width={16} height={24} fill={sock} />}
      <path d="M -10 62 L 10 62 L 12 76 L -12 76 Z" fill="#2b211b" />
    </g>
  </g>
);

export const Horse: React.FC<{ look: HorseLook; gait?: Gait; phase: number; flip?: boolean; rider?: { l: Look; a: Act; seed?: number }; frame: number; headDown?: number }> = ({
  look,
  gait = "stand",
  phase,
  flip,
  rider,
  frame,
  headDown = 0,
}) => {
  const c = look.coat;
  const far = shade(c, 0.78);
  const amp = gait === "gallop" ? 34 : gait === "walk" ? 16 : 0;
  const s = (k: number) => Math.sin(phase + k);
  const bob = gait === "gallop" ? -Math.abs(Math.sin(phase)) * 16 : gait === "walk" ? -Math.abs(Math.sin(phase)) * 4 : Math.sin(frame / 20) * 1.2;
  const pitch = gait === "gallop" ? Math.sin(phase) * 3 : 0;
  const legs = (k: number) => [amp * s(k), Math.max(0, -amp * 1.2 * s(k + 0.9))] as const;
  const [fA1, fA2] = legs(0);
  const [fB1, fB2] = legs(gait === "gallop" ? 0.5 : Math.PI);
  const [bA1, bA2] = legs(gait === "gallop" ? Math.PI : Math.PI / 2);
  const [bB1, bB2] = legs(gait === "gallop" ? Math.PI + 0.5 : Math.PI * 1.5);
  const tailSw = Math.sin(frame / 12) * 6 + (gait === "gallop" ? -20 : 0);
  const maneSw = gait === "gallop" ? Math.sin(phase * 2) * 6 : Math.sin(frame / 15) * 2;
  return (
    <g transform={flip ? "scale(-1 1)" : undefined} filter="url(#k3-paper)">
      <g transform={`translate(0 ${bob}) rotate(${pitch} 0 -160)`}>
        {/* far legs */}
        <Leg x={62} a1={-fB1} a2={-fB2} c={far} sock={look.socks && shade(look.socks, 0.85)} />
        <Leg x={-66} a1={bB1} a2={bB2} c={far} sock={look.socks && shade(look.socks, 0.85)} />
        {/* tail */}
        <path d={`M -100 -190 Q ${-150 + tailSw} -150 ${-130 + tailSw * 1.5} -70 Q -112 -110 -96 -170 Z`} fill={look.mane} />
        {/* body */}
        <ellipse cx={0} cy={-168} rx={106} ry={50} fill={c} />
        <path d="M -70 -136 Q 0 -112 70 -136" stroke={shade(c, 0.86)} strokeWidth={6} fill="none" opacity={0.6} />
        {/* neck + head */}
        <g transform={`rotate(${headDown} 80 -180)`}>
          <path d="M 56 -200 Q 92 -264 134 -282 L 160 -248 Q 120 -214 104 -150 Z" fill={c} />
          <path d={`M 64 -214 Q 92 ${-276 + maneSw} 132 -290 L 128 -270 Q 96 -250 74 -198 Z`} fill={look.mane} />
          <path d="M 126 -290 Q 148 -300 196 -252 Q 206 -238 196 -228 Q 180 -222 164 -234 Q 150 -246 128 -250 Z" fill={c} />
          <path d="M 138 -296 l 6 -26 l 10 24 z" fill={c} />
          <circle cx={162} cy={-266} r={5} fill="#2b211b" />
          <circle cx={194} cy={-238} r={3} fill={shade(c, 0.6)} />
          {look.blaze && <path d="M 150 -284 Q 176 -264 190 -244" stroke="#f4f1ea" strokeWidth={7} fill="none" />}
          <path d="M 140 -262 Q 170 -246 196 -236 M 140 -262 L 120 -230" stroke="#4a3426" strokeWidth={3.5} fill="none" />
        </g>
        {/* saddle cloth + saddle */}
        {look.cloth && <path d="M -46 -214 L 40 -214 L 46 -150 L -50 -150 Z" fill={look.cloth} />}
        {look.saddle && <path d="M -40 -222 Q -46 -244 -30 -242 L 26 -238 Q 40 -246 38 -222 Z" fill={look.saddle} />}
        {rider && (
          <g transform="translate(-4 -168)">
            <Toon l={rider.l} a={{ ...rider.a, seated: true }} frame={frame} seed={rider.seed} />
          </g>
        )}
        {/* near legs */}
        <Leg x={72} a1={-fA1} a2={-fA2} c={c} sock={look.socks} />
        <Leg x={-56} a1={bA1} a2={bA2} c={c} sock={look.socks} />
      </g>
    </g>
  );
};
