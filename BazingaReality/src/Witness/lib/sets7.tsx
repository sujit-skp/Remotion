// Story 17 · Part 7 worlds (Claude, 2026-12-09).
//  TRAIN — inside a train carriage: two windows (MY WINDOW left: drawn hills · YOUR WINDOW right: the lake, Flow s25),
//          a third window between them that opens on our accident (gateway to the depot), host in the aisle.
//  DEPOT — Neil's depot office: Nina (left) and Neil (right) seated at a table (photo of the dent, two statements, half
//          a sandwich), a Flow frame left, NEIL'S ACCOUNT sheet on the wall (green pencil border, the account panels).
import React from "react";
import { INK, O, PAL, PENCIL } from "./cast";
import { T } from "./common";
import { NEO, NeonGroup, NeonProp, rectProp } from "./neon";
import { L } from "./qa";

export const W7 = 1920;
export const FLOOR7 = 905;

// ================================================================== TRAIN
export const WIN_MY = { x: 120, y: 160, w: 600, h: 380 } as const;
export const WIN_YOUR = { x: 1200, y: 160, w: 600, h: 380 } as const;
export const WIN_THIRD = { x: 800, y: 170, w: 320, h: 230 } as const;
export const TRAIN_HOST = { x: 960, y: 905 } as const;

const Hills: React.FC<{ readonly r: { x: number; y: number; w: number; h: number } }> = ({ r }) => (
  <g>
    <rect x={r.x} y={r.y} width={r.w} height={r.h} fill="#bfe3f5" stroke="none" />
    <path d={`M ${r.x} ${r.y + 250} Q ${r.x + 150} ${r.y + 150} ${r.x + 300} ${r.y + 230} T ${r.x + r.w} ${r.y + 210} V ${r.y + r.h} H ${r.x} Z`} fill="#8cc084" stroke="none" />
    <path d={`M ${r.x} ${r.y + 310} Q ${r.x + 250} ${r.y + 260} ${r.x + r.w} ${r.y + 300} V ${r.y + r.h} H ${r.x} Z`} fill="#5fa35a" stroke="none" />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x={r.x + 80 + i * 180} y={r.y + 250} width={10} height={40} fill="#7a5236" stroke="none" />
        <circle cx={r.x + 85 + i * 180} cy={r.y + 240} r={28} fill="#3f8f4f" stroke="none" />
      </g>
    ))}
  </g>
);

export const Train: React.FC<{ readonly your?: React.ReactNode; readonly third?: React.ReactNode; readonly thirdP: number; readonly children?: React.ReactNode }> = ({ your, third, thirdP, children }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={W7 + 200} height={1300} fill="#f1e3c8" stroke="none" />
      <rect x={-100} y={620} width={W7 + 200} height={300} fill="#c9534f" stroke="none" />
      <rect x={-100} y={612} width={W7 + 200} height={14} fill="#9e3b38" stroke="none" />
      <rect x={-100} y={FLOOR7} width={W7 + 200} height={300} fill="#5b5f6b" stroke="none" />
    </L>
    <L kind="props">
      {[WIN_MY, WIN_YOUR].map((r, i) => (
        <g key={i}>
          <rect x={r.x - 22} y={r.y - 22} width={r.w + 44} height={r.h + 44} rx={40} fill="#d6d9de" {...O} strokeWidth={3} />
          <Hills r={r} />
          {i === 1 && <ellipse cx={r.x + r.w * 0.62} cy={r.y + r.h * 0.8} rx={r.w * 0.2} ry={r.h * 0.07} fill="#4fa3d9" stroke={INK} strokeWidth={2} />}
          {i === 1 && your}
          <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={26} fill="none" stroke={INK} strokeWidth={3} />
          <rect x={r.x + r.w / 2 - 110} y={r.y + r.h + 36} width={220} height={52} rx={12} fill="#fffaf0" stroke={INK} strokeWidth={2} />
          <T x={r.x + r.w / 2} y={r.y + r.h + 72} t={i === 0 ? "MY WINDOW" : "YOUR WINDOW"} size={30} c={PAL.navy} />
        </g>
      ))}
      {thirdP > 0.01 && (
        <g opacity={Math.min(1, thirdP * 1.6)} transform={`translate(${WIN_THIRD.x + WIN_THIRD.w / 2} ${WIN_THIRD.y + WIN_THIRD.h / 2}) scale(${Math.min(1.04, thirdP)}) translate(${-(WIN_THIRD.x + WIN_THIRD.w / 2)} ${-(WIN_THIRD.y + WIN_THIRD.h / 2)})`}>
          <rect x={WIN_THIRD.x - 18} y={WIN_THIRD.y - 18} width={WIN_THIRD.w + 36} height={WIN_THIRD.h + 36} rx={30} fill="#d6d9de" {...O} strokeWidth={3} />
          <rect x={WIN_THIRD.x} y={WIN_THIRD.y} width={WIN_THIRD.w} height={WIN_THIRD.h} rx={20} fill="#dfe7ef" stroke="none" />
          {third}
          <rect x={WIN_THIRD.x} y={WIN_THIRD.y} width={WIN_THIRD.w} height={WIN_THIRD.h} rx={20} fill="none" stroke={INK} strokeWidth={3} />
        </g>
      )}
    </L>
    <NeonGroup props={TRAIN_NEON} />
    {children}
  </g>
);
const TRAIN_NEON: readonly NeonProp[] = [
  rectProp("win-my", WIN_MY.x - 32, WIN_MY.y - 32, WIN_MY.w + 64, WIN_MY.h + 64, 46, NEO.cyan, 3.4),
  rectProp("win-your", WIN_YOUR.x - 32, WIN_YOUR.y - 32, WIN_YOUR.w + 64, WIN_YOUR.h + 64, 46, NEO.pink, 3.4),
];

// ================================================================== DEPOT
export const SEAT_S = 1.25;
export const NINA_X = 560;
export const NEIL_X7 = 1360;
export const TABLE = { x: 700, w: 520, top: FLOOR7 - 170 } as const;
export const DFLOW = { x: 330, y: 250, w: 440, h: 248 } as const; // Flow frame (centre)
export const SHEET7 = { x: 640, y: 70, w: 1200, h: 400 } as const; // NEIL'S ACCOUNT (green)
export const PANEL = (i: number) => ({ x: SHEET7.x + 30 + i * 234, y: SHEET7.y + 80, w: 214, h: 230 });

export const Depot: React.FC<{ readonly sheetP: number; readonly flow?: React.ReactNode; readonly table?: React.ReactNode; readonly sheet?: React.ReactNode; readonly children?: React.ReactNode }> = ({ sheetP, flow, table, sheet, children }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={W7 + 200} height={FLOOR7 + 100} fill="#dfe7ef" stroke="none" />
      <rect x={-100} y={FLOOR7} width={W7 + 200} height={300} fill="#9aa5b1" stroke="none" />
      <rect x={-100} y={FLOOR7} width={W7 + 200} height={6} fill="#7d8894" stroke="none" />
    </L>
    <L kind="props">
      {/* the Flow frame (or a plain notice board when empty) */}
      <rect x={DFLOW.x - DFLOW.w / 2 - 16} y={DFLOW.y - DFLOW.h / 2 - 16} width={DFLOW.w + 32} height={DFLOW.h + 32} rx={10} fill="#b07d56" {...O} strokeWidth={3} />
      <rect x={DFLOW.x - DFLOW.w / 2} y={DFLOW.y - DFLOW.h / 2} width={DFLOW.w} height={DFLOW.h} fill="#e6c08c" stroke={INK} strokeWidth={2} />
      {/* the depot's route map, pinned to the board (seen whenever no photo is up) */}
      <g transform={`translate(${DFLOW.x} ${DFLOW.y})`}>
        <rect x={-180} y={-100} width={360} height={200} rx={4} fill="#fbf6e9" stroke={INK} strokeWidth={2} />
        <path d="M -170 -30 L 170 -40 M -60 -95 L -40 95 M 70 -95 L 90 95 M -170 50 L 170 60" stroke="#d6d0c0" strokeWidth={12} fill="none" />
        <path d="M -150 -32 L -45 -35 L -38 55 L 80 58 L 86 -10" stroke="#3b6fd8" strokeWidth={5} strokeDasharray="12 8" fill="none" strokeLinecap="round" />
        <circle cx={-150} cy={-32} r={10} fill="#2f6f3f" stroke={INK} strokeWidth={2} />
        <circle cx={86} cy={-10} r={10} fill="#e0402f" stroke={INK} strokeWidth={2} />
        <circle cx={0} cy={-92} r={7} fill="#e0402f" stroke={INK} strokeWidth={1.6} />
      </g>
      {flow}
      {/* the table */}
      <rect x={TABLE.x} y={TABLE.top} width={TABLE.w} height={22} rx={6} fill="#a0673f" {...O} strokeWidth={3} />
      <rect x={TABLE.x + 30} y={TABLE.top + 22} width={18} height={FLOOR7 - TABLE.top - 22} fill="#7a4e2d" stroke={INK} strokeWidth={2} />
      <rect x={TABLE.x + TABLE.w - 48} y={TABLE.top + 22} width={18} height={FLOOR7 - TABLE.top - 22} fill="#7a4e2d" stroke={INK} strokeWidth={2} />
      {table}
    </L>
    {sheetP > 0.01 && (
      <L kind="props">
        <g opacity={Math.min(1, sheetP * 1.6)}>
          <rect x={SHEET7.x - 14} y={SHEET7.y - 14} width={SHEET7.w + 28} height={SHEET7.h + 28} rx={10} fill={PENCIL.neil} {...O} strokeWidth={3} />
          <rect x={SHEET7.x} y={SHEET7.y} width={SHEET7.w} height={SHEET7.h} rx={6} fill={PENCIL.paper} stroke={INK} strokeWidth={2} />
          <T x={SHEET7.x + SHEET7.w / 2} y={SHEET7.y + 52} t="NEIL'S ACCOUNT" size={36} c={PENCIL.neil} />
          {sheet}
        </g>
      </L>
    )}
    <g opacity={sheetP}>
      <NeonGroup props={DEPOT_NEON} />
    </g>
    {children}
  </g>
);
const DEPOT_NEON: readonly NeonProp[] = [rectProp("sheet-n", SHEET7.x - 24, SHEET7.y - 24, SHEET7.w + 48, SHEET7.h + 48, 12, NEO.green, 3.4)];
