// Story 15 v2 (2026-12-01, Claude) — Part 4 world + props.
//  DRIVEWAY (3200 wide): a house + garage, asphalt driveway; the snow layer goes soft snow → melt → ice → concrete.
//  SpeechB: speech bubble SIZED TO ITS TEXT (short quoted lines only). Lens: microscope view circle (screen space).
import React from "react";
import { INK, O, PAL } from "./cast";
import { clamp01 } from "./kit";
import { NEO, NeonGroup, NeonProp, rectProp } from "./neon";
import { FEET, Floor, Wall, Window } from "./places";
import { L } from "./qa";
import { T, textW } from "./home";

type Kids = { readonly children?: React.ReactNode };
const BG: React.FC<Kids> = ({ children }) => <L kind="bg">{children}</L>;

export const DRIVE_W = 3200;
export const DRIVE = { house: 600, garage: 1500, slab: 2050, tool: 2650 } as const;
const DRIVE_NEON: readonly NeonProp[] = [rectProp("garage", DRIVE.garage - 300, 360, 600, 420, 10, NEO.cyan, 3.8)];

/** stage: 0 fresh wet snow · 1 melting (water) · 2 refrozen ice · 3 concrete bonded to the asphalt. */
export const DrivewayWorld: React.FC<Kids & { readonly stage: number; readonly swept: number }> = ({ children, stage, swept }) => {
  const snowO = clamp01(1 - stage) * (1 - clamp01(swept));
  const water = clamp01(stage) * clamp01(2 - stage);
  const ice = clamp01(stage - 1) * clamp01(3 - stage);
  const conc = clamp01(stage - 2);
  return (
    <g>
      <BG>
        <Wall x={-80} w={DRIVE_W + 160} c="#bfe3f7" y={780} />
        <Floor x={-80} w={DRIVE_W + 160} c="#7f8a96" />
        <g {...O}>
          {/* house */}
          <rect x={DRIVE.house - 380} y={330} width={760} height={450} fill="#f2d7b6" />
          <path d={`M ${DRIVE.house - 430} 340 L ${DRIVE.house} 120 L ${DRIVE.house + 430} 340 Z`} fill={PAL.coral} />
          <rect x={DRIVE.house - 70} y={560} width={140} height={220} rx={6} fill={PAL.teal} />
          {/* garage */}
          <rect x={DRIVE.garage - 330} y={330} width={660} height={450} fill="#e9dcc8" />
          <rect x={DRIVE.garage - 300} y={360} width={600} height={420} fill="#cfd6de" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M ${DRIVE.garage - 300} ${440 + i * 70} L ${DRIVE.garage + 300} ${440 + i * 70}`} stroke="#aab4c0" strokeWidth={4} />
          ))}
          {/* driveway lines */}
          <path d={`M -80 960 L ${DRIVE_W + 80} 960`} stroke="#e9e3c4" strokeWidth={10} strokeDasharray="60 50" />
        </g>
        <Window x={DRIVE.house - 300} y={420} w={160} h={140} sky="#d7eef0" />
        <Window x={DRIVE.house + 140} y={420} w={160} h={140} sky="#d7eef0" />
        <NeonGroup props={DRIVE_NEON} />
      </BG>
      {/* the layer on the driveway in front of the slab spot */}
      <L kind="props">
        {snowO > 0.01 && (
          <path
            d={`M ${DRIVE.slab - 420} 800 ${Array.from({ length: 9 }, (_, i) => `Q ${DRIVE.slab - 420 + i * 105 + 52} ${730 - (i % 2) * 22} ${DRIVE.slab - 420 + (i + 1) * 105} 790`).join(" ")} L ${DRIVE.slab + 525} 830 L ${DRIVE.slab - 420} 830 Z`}
            fill="#ffffff"
            stroke={INK}
            strokeWidth={2.4}
            opacity={snowO}
          />
        )}
        {water > 0.01 && <ellipse cx={DRIVE.slab + 50} cy={815} rx={470} ry={26} fill="#8fd3ff" stroke={INK} strokeWidth={2.2} opacity={water} />}
        {ice > 0.01 && <rect x={DRIVE.slab - 420} y={770} width={940} height={60} rx={12} fill="#c8ecff" stroke={INK} strokeWidth={2.4} opacity={ice} />}
        {conc > 0.01 && (
          <g opacity={conc}>
            <rect x={DRIVE.slab - 420} y={750} width={940} height={80} rx={6} fill="#a8a29a" stroke={INK} strokeWidth={2.6} />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <circle key={i} cx={DRIVE.slab - 360 + i * 160} cy={785 + (i % 2) * 14} r={7} fill="#8a847c" stroke="none" />
            ))}
          </g>
        )}
      </L>
      {children}
    </g>
  );
};

/** Speech bubble sized to its lines (tail points to tx, ty). */
const SpeechB0: React.FC<{ readonly x: number; readonly y: number; readonly lines: readonly string[]; readonly tx: number; readonly ty: number; readonly p: number; readonly size?: number }> = ({ x, y, lines, tx, ty, p, size = 38 }) => {
  if (p <= 0.01) return null;
  const w = Math.max(...lines.map((l) => textW(l, size))) + 64;
  const h = lines.length * size * 1.2 + 40;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)}) translate(${-x} ${-y})`} opacity={clamp01(p * 1.6)}>
      <path d={`M ${x - 30} ${y + h / 2 - 6} L ${tx} ${ty} L ${x + 20} ${y + h / 2 - 6} Z`} fill={PAL.paper} stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={26} fill={PAL.paper} stroke={INK} strokeWidth={2.6} />
      <path d={`M ${x - 26} ${y + h / 2 - 1.5} L ${x + 16} ${y + h / 2 - 1.5}`} stroke={PAL.paper} strokeWidth={4} />
      {lines.map((l, i) => (
        <T key={i} x={x} y={y - h / 2 + 20 + size * 0.95 + i * size * 1.2} t={l} size={size} c={PAL.navy} />
      ))}
    </g>
  );
};
export const SpeechB = (props: React.ComponentProps<typeof SpeechB0>) => (
  <L kind="overlay">
    <SpeechB0 {...props} />
  </L>
);

/** Microscope lens (screen space): a round view of jagged tartar coral with pits; tiny microbes move into the pits. */
export const CoralLens: React.FC<{ readonly p: number; readonly now: number; readonly condos: number; readonly cx?: number; readonly cy?: number; readonly r?: number }> = ({ p, now, condos, cx = 1280, cy = 470, r = 330 }) => {
  if (p <= 0.01) return null;
  const k = Math.min(1, p);
  const rr = r * k;
  const pits: readonly (readonly [number, number])[] = [
    [-180, 60], [-90, 20], [0, 70], [90, 10], [180, 60], [-130, 130], [40, 140], [140, 150],
  ];
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <clipPath id="coral-lens">
          <circle cx={cx} cy={cy} r={rr} />
        </clipPath>
      </defs>
      <circle cx={cx} cy={cy} r={rr + 26} fill="#3d405b" stroke={INK} strokeWidth={3} />
      <g clipPath="url(#coral-lens)">
        <rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} fill="#e8f4f7" />
        <path
          d={`M ${cx - r} ${cy + r} L ${cx - r} ${cy + 40} L ${cx - 260} ${cy - 60} L ${cx - 200} ${cy + 10} L ${cx - 140} ${cy - 120} L ${cx - 70} ${cy - 20} L ${cx - 10} ${cy - 140} L ${cx + 60} ${cy - 30} L ${cx + 120} ${cy - 110} L ${cx + 190} ${cy - 10} L ${cx + 260} ${cy - 90} L ${cx + r} ${cy + 20} L ${cx + r} ${cy + r} Z`}
          fill="#d8c9a3"
          stroke={INK}
          strokeWidth={3}
        />
        {pits.map(([dx, dy], i) => (
          <g key={i}>
            <ellipse cx={cx + dx} cy={cy + dy} rx={26} ry={16} fill="#8a7a5a" stroke={INK} strokeWidth={2} />
            {condos > (i + 1) / pits.length && (
              <circle cx={cx + dx} cy={cy + dy - 4 + Math.sin(now * 4 + i) * 2} r={13} fill={["#6fb7e9", "#f4a261", "#81b29a"][i % 3]} stroke={INK} strokeWidth={2} />
            )}
          </g>
        ))}
      </g>
      <circle cx={cx} cy={cy} r={rr} fill="none" stroke={INK} strokeWidth={6} />
      <g opacity={clamp01(p * 1.4)}>
        <rect x={cx - 150} y={cy + rr + 36} width={300} height={56} rx={14} fill={PAL.paper} stroke={INK} strokeWidth={2.6} />
        <T x={cx} y={cy + rr + 75} t="UNDER A MICROSCOPE" size={28} c={PAL.navy} />
      </g>
    </svg>
  );
};
export { FEET };
