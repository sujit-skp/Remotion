// Story 16 (Bed) — Part 8 pieces (Claude, 2026-12-02).
//  SLEEP world (5800): ATTACK station (a mattress glowing hot at 2 AM; the brain's hidden thermometer) · CYCLE board (a
//  90-minute hypnogram: light → N2 → N3 → REM, with an icon per stage) · TEMP station (a core thermometer dropping ~1 °C;
//  a front-view body venting heat through hands, feet and skin). HEAT world (3840): a thick memory-foam bed with plush pads
//  and a heavy comforter (sleeper sealed in) | INSULATION station (a house wall cut open + a picnic cooler).
import React from "react";
import { INK, O } from "./cast";
import { T } from "./common";
import { clamp01, lerp } from "./kit";
import { NEO, NeonGroup, NeonProp, circleProp, rectProp } from "./neon";
import { Floor, Wall } from "./places";
import { L } from "./qa";

type Kids = { readonly children?: React.ReactNode };
const BG: React.FC<Kids> = ({ children }) => <L kind="bg">{children}</L>;
const SKIN = "#ffd9c0";

// ================================================================== SLEEP world
export const SLEEP_W = 5800;
// cycle board 1760 wide (80 px margin at zoom 1.0) and spaced so held shots never show a neighbouring board
export const SLP = { attack: 900, cycle: 2750, temp: 4700 } as const;
const SLEEP_NEON: readonly NeonProp[] = [
  rectProp("attack", SLP.attack - 700, 140, 1400, 700, 24, NEO.orange, 3.6),
  rectProp("cycle", SLP.cycle - 880, 140, 1760, 700, 24, NEO.blue, 3.6),
  circleProp("thermo-bulb", SLP.temp - 560, 700, 62, NEO.pink, 3.6),
];
export const SleepWorld: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={SLEEP_W + 160} c="#e9eefb" />
      <Floor x={-80} w={SLEEP_W + 160} c="#c3cde6" />
      <g {...O} strokeWidth={2.8}>
        <rect x={SLP.attack - 700} y={140} width={1400} height={700} rx={24} fill="#fff4ec" />
        <rect x={SLP.cycle - 880} y={140} width={1760} height={700} rx={24} fill="#1f2a4d" />
        <rect x={SLP.temp - 760} y={140} width={1520} height={700} rx={24} fill="#ffffff" />
      </g>
      <NeonGroup props={SLEEP_NEON} />
    </BG>
    {children}
  </g>
);
/** A mattress block (side view) with heat glow `hot` 0–1 and rising wavy heat lines. */
export const HotMattress: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly hot: number; readonly now: number }> = ({ x, y, w, hot, now }) => (
  <g {...O} strokeWidth={3}>
    <rect x={x - w / 2} y={y} width={w} height={150} rx={30} fill={hot > 0.5 ? "#ffb48a" : "#f7f0ff"} />
    <rect x={x - w / 2} y={y} width={w} height={150} rx={30} fill="#ff6b3d" opacity={0.45 * clamp01(hot)} stroke="none" />
    {hot > 0.01 &&
      [-0.3, 0, 0.3].map((k, i) => (
        <path key={i} d={`M ${x + k * w} ${y - 20} q -20 -40 0 -80 q 20 -40 0 -80`} fill="none" stroke="#ff6b3d" strokeWidth={8} strokeLinecap="round" opacity={clamp01(hot) * (0.6 + 0.4 * Math.sin(now * 4 + i))} />
      ))}
  </g>
);
/** A thermometer: `level` 0–1 of the red column. */
export const Thermo: React.FC<{ readonly x: number; readonly y: number; readonly h: number; readonly level: number; readonly s?: number }> = ({ x, y, h, level, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={3}>
    <rect x={-30} y={-h} width={60} height={h} rx={30} fill="#ffffff" />
    <circle cx={0} cy={20} r={56} fill="#e0301e" />
    <rect x={-14} y={-h + 20 + (h - 40) * (1 - clamp01(level))} width={28} height={(h - 40) * clamp01(level) + 30} rx={14} fill="#e0301e" stroke="none" />
    {[0.2, 0.4, 0.6, 0.8].map((k) => (
      <path key={k} d={`M 30 ${-h + 20 + (h - 40) * k} L 50 ${-h + 20 + (h - 40) * k}`} strokeWidth={4} />
    ))}
  </g>
);

// ---------------------------------------------------------------- hypnogram (the 90-minute cycle)
/** Stage levels (y offsets from the board's top line): awake/light, N2, N3 (deep), REM. */
export const HYP = { x0: SLP.cycle - 660, x1: SLP.cycle + 720, top: 330, step: 110 } as const;
export const STAGE_Y = { light: HYP.top, n2: HYP.top + HYP.step, n3: HYP.top + 2 * HYP.step, rem: HYP.top - 40 } as const;
const HYP_PTS: readonly (readonly [number, number])[] = [
  [0, STAGE_Y.light],
  [0.1, STAGE_Y.light],
  [0.14, STAGE_Y.n2],
  [0.34, STAGE_Y.n2],
  [0.38, STAGE_Y.n3],
  [0.62, STAGE_Y.n3],
  [0.66, STAGE_Y.n2],
  [0.76, STAGE_Y.n2],
  [0.8, STAGE_Y.rem],
  [1, STAGE_Y.rem],
];
/** The stepped line drawn up to `p` 0–1 (x along the board). */
export const Hypnogram: React.FC<{ readonly p: number }> = ({ p }) => {
  const X = (k: number) => lerp(HYP.x0, HYP.x1, k);
  const pts: string[] = [];
  for (let i = 0; i < HYP_PTS.length; i++) {
    const [k, y] = HYP_PTS[i];
    if (k <= p) pts.push(`${X(k)} ${y}`);
    else {
      const [k0, y0] = HYP_PTS[i - 1];
      const f = (p - k0) / (k - k0);
      pts.push(`${X(lerp(k0, k, f))} ${lerp(y0, y, f)}`);
      break;
    }
  }
  return (
    <g>
      {[
        { y: STAGE_Y.rem, t: "REM" },
        { y: STAGE_Y.light, t: "LIGHT" },
        { y: STAGE_Y.n2, t: "N2" },
        { y: STAGE_Y.n3, t: "N3 · DEEP" },
      ].map((r) => (
        <g key={r.t}>
          <path d={`M ${HYP.x0} ${r.y} L ${HYP.x1} ${r.y}`} stroke="#3a4a7a" strokeWidth={2} strokeDasharray="10 10" />
          <T x={HYP.x0 - 24} y={r.y + 10} t={r.t} size={30} c="#c9d6ff" anchor="end" />
        </g>
      ))}
      {pts.length > 1 && <path d={`M ${pts.join(" L ")}`} fill="none" stroke="#ffd23f" strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />}
    </g>
  );
};
/** Hypnogram x (world) at fraction k. */
export const hypX = (k: number) => lerp(HYP.x0, HYP.x1, k);

/** Small stage icons (white on the dark board). */
export const HeartIcon: React.FC<{ readonly x: number; readonly y: number; readonly beat: number }> = ({ x, y, beat }) => (
  <path transform={`translate(${x} ${y}) scale(${1 + 0.08 * beat})`} d="M 0 26 C -46 -6 -34 -40 0 -22 C 34 -40 46 -6 0 26 Z" fill="#ff6b7a" stroke={INK} strokeWidth={2.4} />
);
export const Spindle: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <path d={`M ${x - 70} ${y} ${Array.from({ length: 14 }, (_, i) => `L ${x - 60 + i * 9} ${y + (i % 2 ? -1 : 1) * 26 * Math.sin((Math.PI * (i + 1)) / 15)}`).join(" ")} L ${x + 70} ${y}`} fill="none" stroke="#7fd1ff" strokeWidth={5} strokeLinejoin="round" />
);
export const Shield: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g {...O} strokeWidth={2.4}>
    <path d={`M ${x} ${y - 34} L ${x + 30} ${y - 22} Q ${x + 28} ${y + 18} ${x} ${y + 34} Q ${x - 28} ${y + 18} ${x - 30} ${y - 22} Z`} fill="#7cc68a" />
    <path d={`M ${x - 12} ${y} L ${x - 2} ${y + 10} L ${x + 14} ${y - 10}`} fill="none" stroke="#ffffff" strokeWidth={5} />
  </g>
);
export const Flush: React.FC<{ readonly x: number; readonly y: number; readonly now: number }> = ({ x, y, now }) => (
  <g>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${x - 50} ${y - 16 + i * 16} q 25 -10 50 0 q 25 10 50 0`} fill="none" stroke="#5aa9e6" strokeWidth={5} strokeLinecap="round" />
    ))}
    {[0, 1, 2].map((i) => (
      <circle key={`d${i}`} cx={x - 40 + (((now * 60 + i * 40) % 120) as number)} cy={y + 30} r={7} fill="#c9a27a" stroke={INK} strokeWidth={1.6} />
    ))}
  </g>
);
export const DreamLinks: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g {...O} strokeWidth={2.4}>
    <path d={`M ${x - 60} ${y + 20} Q ${x - 80} ${y - 20} ${x - 40} ${y - 30} Q ${x - 20} ${y - 60} ${x + 20} ${y - 40} Q ${x + 70} ${y - 50} ${x + 64} ${y} Q ${x + 80} ${y + 30} ${x + 30} ${y + 34} Q ${x} ${y + 50} ${x - 30} ${y + 34} Q ${x - 70} ${y + 40} ${x - 60} ${y + 20} Z`} fill="#f3ecff" />
    <path d={`M ${x - 30} ${y} L ${x} ${y - 16} L ${x + 30} ${y + 4}`} fill="none" stroke="#9B4DFF" strokeWidth={4} />
    {[
      [-30, 0],
      [0, -16],
      [30, 4],
    ].map(([dx, dy]) => (
      <circle key={`${dx}`} cx={x + dx} cy={y + dy} r={7} fill="#ffd23f" />
    ))}
  </g>
);

/** A front-view body silhouette venting heat: `vent` 0–1 glows the hands, feet and skin and sends heat arrows out;
 *  `core` = the core colour 0 (cool blue) – 1 (warm orange). */
export const HeatBody: React.FC<{ readonly x: number; readonly y: number; readonly vent: number; readonly core: number; readonly now: number }> = ({ x, y, vent, core, now }) => {
  const warm = "#ff8a3d";
  const cool = "#7fb3ff";
  const coreC = core > 0.5 ? warm : cool;
  return (
    <g transform={`translate(${x} ${y})`} {...O} strokeWidth={3}>
      {/* skin glow */}
      {vent > 0.01 && <path d="M -96 -420 Q 0 -470 96 -420 L 110 -150 L 70 0 L -70 0 L -110 -150 Z" fill="#ffcf9e" opacity={0.35 * vent} stroke="none" transform="scale(1.12)" />}
      <circle cx={0} cy={-500} r={58} fill={SKIN} />
      <path d="M -80 -420 Q 0 -450 80 -420 L 92 -170 L 60 -160 L 50 0 L 10 0 L 0 -150 L -10 0 L -50 0 L -60 -160 L -92 -170 Z" fill={SKIN} />
      <path d="M -80 -410 L -150 -230 M 80 -410 L 150 -230" strokeWidth={34} stroke={INK} strokeLinecap="round" />
      <path d="M -80 -410 L -150 -230 M 80 -410 L 150 -230" strokeWidth={28} stroke={SKIN} strokeLinecap="round" />
      {/* core */}
      <ellipse cx={0} cy={-300} rx={56} ry={90} fill={coreC} opacity={0.85} />
      {/* hands + feet glow */}
      {[
        [-150, -220],
        [150, -220],
        [-32, 6],
        [32, 6],
      ].map(([hx, hy], i) => (
        <g key={i}>
          <circle cx={hx} cy={hy} r={26 + 8 * vent} fill={vent > 0.3 ? "#ff6b3d" : SKIN} opacity={0.6 + 0.4 * vent} />
          {vent > 0.01 && (
            <path d={`M ${hx + Math.sign(hx || 1) * 40} ${hy} q ${Math.sign(hx || 1) * 30} -20 ${Math.sign(hx || 1) * 60} 0 q ${Math.sign(hx || 1) * 30} 20 ${Math.sign(hx || 1) * 60} 0`} fill="none" stroke="#ff6b3d" strokeWidth={6} opacity={vent * (0.5 + 0.5 * Math.sin(now * 5 + i))} />
          )}
        </g>
      ))}
    </g>
  );
};

// ================================================================== HEAT world
export const HEAT_W = 3840;
export const HEAT = { bed: 960, ins: 2880 } as const;
const HEAT_NEON: readonly NeonProp[] = [rectProp("wall-cut", HEAT.ins - 640, 200, 520, 560, 18, NEO.gold, 3.6), rectProp("headboard8", HEAT.bed - 620, 380, 110, 400, 16, NEO.purple, 3.6)];
export const HeatWorld: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={HEAT.bed * 2 + 80} c="#e6e1f5" />
      <Floor x={-80} w={HEAT.bed * 2 + 80} c="#bcae98" />
      <Wall x={HEAT.bed * 2} w={HEAT_W - HEAT.bed * 2 + 80} c="#fff3e0" />
      <Floor x={HEAT.bed * 2} w={HEAT_W - HEAT.bed * 2 + 80} c="#d8c3a2" />
      <g {...O} strokeWidth={2.8}>
        <rect x={HEAT.bed - 620} y={380} width={110} height={400} rx={14} fill="#9a6b4f" />
        <rect x={HEAT.bed - 620} y={700} width={1240} height={80} rx={12} fill="#b07c5a" />
        {/* house wall cut open: studs + insulation */}
        <rect x={HEAT.ins - 640} y={200} width={520} height={560} fill="#f4e7cf" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={HEAT.ins - 640 + i * 230} y={200} width={60} height={560} fill="#c79a6b" />
        ))}
        {[0, 1].map((i) => (
          <rect key={`f${i}`} x={HEAT.ins - 580 + i * 230} y={200} width={170} height={560} fill="#ffe08a" />
        ))}
      </g>
      <rect x={HEAT.bed * 2 - 4} y={-80} width={8} height={1240} fill="#c9bfa8" stroke="none" />
      <NeonGroup props={HEAT_NEON} />
    </BG>
    {children}
  </g>
);
/** The foam stack on the bed frame: memory-foam block + plush pad + comforter (`seal` 0–1 drapes it over the sleeper). */
export const FoamStack: React.FC<{ readonly x: number; readonly top: number; readonly w: number; readonly seal: number; readonly heat: number; readonly now: number }> = ({ x, top, w, seal, heat, now }) => (
  <g {...O} strokeWidth={3}>
    <rect x={x - w / 2} y={top} width={w} height={70} rx={20} fill="#f7f0ff" />
    <rect x={x - w / 2} y={top} width={w} height={70} rx={20} fill="#ff6b3d" opacity={0.4 * clamp01(heat)} stroke="none" />
    <rect x={x - w / 2 + 6} y={top - 34} width={w - 12} height={40} rx={18} fill="#ffe9f6" />
    {/* comforter: from flat at the foot to draped over the body */}
    <path
      d={`M ${x - w / 2 + 300} ${top - 34 - 70 * seal} Q ${x} ${top - 34 - 120 * seal} ${x + w / 2 - 10} ${top - 34 - 70 * seal} L ${x + w / 2} ${top + 30} L ${x - w / 2 + 290} ${top + 30} Z`}
      fill="#8fa8e8"
      opacity={clamp01(seal * 1.4)}
    />
    {heat > 0.01 &&
      [0, 1, 2, 3].map((i) => (
        <circle key={i} cx={x - w / 2 + 340 + i * 180} cy={top - 30 - 40 * seal - ((now * 30 + i * 20) % 40)} r={8} fill="#ff6b3d" opacity={clamp01(heat) * 0.7} stroke="none" />
      ))}
  </g>
);
/** A picnic cooler (insulated box). */
export const Cooler: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={3}>
      <rect x={-170} y={-120} width={340} height={200} rx={20} fill="#e0601f" />
      <rect x={-180} y={-150} width={360} height={50} rx={14} fill="#ffffff" />
      <rect x={-150} y={-110} width={300} height={170} rx={14} fill="#ffe08a" opacity={0.0} />
      <path d="M -60 -150 Q 0 -200 60 -150" fill="none" strokeWidth={10} />
    </g>
  );
