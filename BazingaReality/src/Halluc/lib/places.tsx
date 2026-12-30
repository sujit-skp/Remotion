// Story 18.3 (Hallucination) — the film's own sets. Spine = CLIMB: eight coloured steps up to a glowing door; every level has its own
// world in its step's colour. All sets are 1920 wide, floor at FEET.
import React from "react";
import { ARCHIVE } from "../archive";
import { Framed } from "./actui";
import { Bed, FEET, Fl, Now, Room, frNeon } from "./base";
import { CAST_S, INK, O, PAL } from "./cast";
import { Glow, Mug, T } from "./common";
import { NEO, NeonGroup, circleProp, pathProp, rectProp } from "./neon";
import { L } from "./qa";
import { lerp } from "./kit";

export const LV = ["#ff6f61", "#ff9f45", "#ffd23f", "#5fc980", "#35bfd6", "#4d92f0", "#8b7bf0", "#d76fd0"] as const;
const G: React.FC<{ readonly children: React.ReactNode; readonly w?: number }> = ({ children, w = 2.8 }) => <L kind="props"><g {...O} strokeWidth={w}>{children}</g></L>;
/** hand of a standing Toon: side −1 / +1, angle from straight down; `dress` = narrower shoulders */
export const handOf = (x: number, side: 1 | -1, ang: number, s = CAST_S, dress = false, y = FEET) => {
  const a = (ang * Math.PI) / 180;
  return { x: x + side * s * ((dress ? 26 : 34) + Math.sin(a) * 112), y: y - 252 * s + Math.cos(a) * 112 * s };
};
/** Armchair for a seated Toon (hips at x, seat 98 units up); dir = the way the sitter faces. */
export const Armchair: React.FC<{ readonly x: number; readonly c: string; readonly c2: string; readonly dir?: 1 | -1; readonly s?: number }> = ({ x, c, c2, dir = 1, s = CAST_S }) => (
  <L kind="props">
    <g {...O} strokeWidth={2.8} transform={`translate(${x} ${FEET}) scale(${dir} 1)`}>
      {[-128, 76].map((d) => <rect key={d} x={d} y={-26} width={22} height={26} fill="#6b4a35" />)}
      <path d={`M -140 -24 L -166 ${-222 * s} Q -164 ${-250 * s} -110 ${-252 * s} L 34 ${-252 * s} Q 86 ${-250 * s} 88 ${-222 * s} L 76 -24 Z`} fill={c} />
      <rect x={-140} y={-98 * s + 8} width={256} height={98 * s - 32} rx={18} fill={c} />
      <rect x={-96} y={-98 * s + 6} width={216} height={46} rx={20} fill={c2} />
    </g>
  </L>
);
const Table: React.FC<{ readonly x: number; readonly w: number; readonly y?: number; readonly c?: string; readonly leg?: string }> = ({ x, w, y = 690, c = "#d99a5b", leg = "#a86f42" }) => (
  <G><path d={`M ${x - w / 2 + 34} ${y + 28} L ${x - w / 2 + 24} ${FEET - 4} M ${x + w / 2 - 34} ${y + 28} L ${x + w / 2 - 24} ${FEET - 4}`} strokeWidth={24} stroke={INK} /><path d={`M ${x - w / 2 + 34} ${y + 28} L ${x - w / 2 + 24} ${FEET - 6} M ${x + w / 2 - 34} ${y + 28} L ${x + w / 2 - 24} ${FEET - 6}`} strokeWidth={18} stroke={leg} /><rect x={x - w / 2} y={y} width={w} height={30} rx={9} fill={c} /></G>
);

export const Ball: React.FC<{ readonly r: number }> = ({ r }) => <><circle r={r} fill="#ffffff" /><path d={`M ${-r * 0.62} ${-r * 0.28} Q ${-r * 0.36} ${-r * 0.7} ${r * 0.08} ${-r * 0.72}`} fill="none" stroke="#cfd9ec" strokeWidth={r * 0.09} /></>;
/** half a ball lying cup-up (origin = its lowest point) */
export const HalfBall: React.FC<{ readonly r: number }> = ({ r }) => <><path d={`M ${-r} ${-r} A ${r} ${r} 0 0 0 ${r} ${-r} Z`} fill="#ffffff" /><ellipse cx={0} cy={-r} rx={r} ry={r * 0.3} fill="#dfe6f4" /></>;
export const Headphones: React.FC = () => <><path d="M -44 22 Q -52 -46 0 -48 Q 52 -46 44 22" fill="none" strokeWidth={15} /><path d="M -44 22 Q -52 -46 0 -48 Q 52 -46 44 22" fill="none" stroke="#5a6488" strokeWidth={10} />{[-1, 1].map((k) => <rect key={k} x={k * 44 - 13} y={0} width={26} height={50} rx={11} fill="#ff7f6e" />)}</>;

// ================================================================== 1 · LIVING ROOM: the ping-pong experiment
export const ROOM = { ethan: 470, lamp: 862, table: 1190, ball: -128, host: 1770, flow: { x: 1500, y: 268, w: 560, h: 315 } } as const;
const roomNeon = [frNeon("room-flow", ROOM.flow, NEO.pink), rectProp("room-window", 66, 92, 244, 292, 14, NEO.cyan)];
/** cut 0 whole ball … 1 two halves; left/right = halves still on the table; phones = headphones still on it; pic = Flow still (null = no frame) */
export const LivingRoom: React.FC<Now & { readonly red?: number; readonly cut?: number; readonly left?: boolean; readonly right?: boolean; readonly phones?: boolean; readonly pic?: number; readonly picP?: number }> = ({ now, red = 1, cut = 1, left = true, right = true, phones, pic = 2, picP = 1 }) => (
  <g>
    <Room w={1920} wall="#ffdccb" floor="#d6a077" />
    <NeonGroup props={roomNeon} />
    <G>
      <rect x={82} y={108} width={212} height={260} rx={8} fill="#fffaf0" /><rect x={96} y={122} width={184} height={232} fill="#8fd0f5" /><path d="M 188 122 L 188 354 M 96 238 L 280 238" stroke="#fffaf0" strokeWidth={9} />
      <ellipse cx={700} cy={960} rx={560} ry={52} fill="#f7c9a9" />
      <path d={`M ${ROOM.lamp} ${FEET + 6} L ${ROOM.lamp} 330`} strokeWidth={13} /><ellipse cx={ROOM.lamp} cy={FEET + 8} rx={62} ry={14} fill="#5a6488" />
      <path d={`M ${ROOM.lamp - 52} 226 L ${ROOM.lamp + 52} 226 L ${ROOM.lamp + 90} 344 L ${ROOM.lamp - 90} 344 Z`} fill={red > 0.5 ? "#ff4d4d" : "#fffaf0"} />
    </G>
    {red > 0.01 && <Glow x={ROOM.lamp} y={330} r={470 + 10 * Math.sin(now * 2)} o={0.55 * red} c="#ff5a52" />}
    <Fl now={now} n={pic} f={ROOM.flow} p={picP} />
    <Table x={ROOM.table} w={490} />
    <G>
      {cut < 0.02 && <g transform={`translate(${ROOM.table + ROOM.ball} 638)`}><Ball r={52} /></g>}
      {cut >= 0.02 && [left, right].map((on, i) => (on ? <g key={i} transform={`translate(${ROOM.table + ROOM.ball + (i ? 1 : -1) * lerp(52, 56, cut)} ${lerp(638, 690, cut)}) rotate(${(i ? -90 : 90) * (1 - cut)})`}><HalfBall r={50} /></g> : null))}
      {phones && <g transform={`translate(${ROOM.table + 62} 640)`}><Headphones /></g>}
      <g transform={`translate(${ROOM.table + 180} 649)`}><circle r={41} fill="#ffe9a8" /><circle r={21} fill="#d6a077" /></g>
    </G>
  </g>
);

// ================================================================== 2 · BEHIND THE EYELIDS: the brain's own cinema
export const LIDS = { brain: 420, proj: 740, flow: { x: 1450, y: 330, w: 740, h: 416 }, host: 700 } as const;
const lidsNeon = [frNeon("lids-screen", LIDS.flow, NEO.gold), circleProp("lids-reel", LIDS.proj - 46, 452, 74, NEO.cyan)];
export const Lids: React.FC<Now & { readonly pic?: number; readonly beam?: number }> = ({ now, pic = 5, beam = 1 }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={1300} fill="#ff9d8f" />
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={1360} cy={380} rx={1500 - i * 260 + 14 * Math.sin(now * 1.2 + i)} ry={900 - i * 150} fill={["#ff8f82", "#ff8276", "#ff766b", "#ff6b62"][i]} />)}
      <path d={`M -100 -100 L 2020 -100 L 2020 40 Q 960 -70 -100 120 Z`} fill="#ffc9b0" {...O} strokeWidth={3} />
      <rect x={-100} y={FEET - 10} width={2120} height={400} fill="#ffc9b0" {...O} strokeWidth={3} />
    </L>
    {beam > 0.01 && <L kind="bg"><path d={`M ${LIDS.proj + 100} 560 L ${LIDS.flow.x - LIDS.flow.w / 2} ${LIDS.flow.y - LIDS.flow.h / 2} L ${LIDS.flow.x - LIDS.flow.w / 2} ${LIDS.flow.y + LIDS.flow.h / 2} L ${LIDS.proj + 100} 572 Z`} fill="#fff4c4" opacity={(0.62 + 0.08 * Math.sin(now * 11)) * beam} /></L>}
    <NeonGroup props={lidsNeon} />
    <Fl now={now} n={pic} f={LIDS.flow} />
    <G>
      <path d={`M ${LIDS.proj - 60} 640 L ${LIDS.proj - 110} ${FEET - 12} M ${LIDS.proj + 40} 640 L ${LIDS.proj + 90} ${FEET - 12}`} strokeWidth={20} stroke="#4a5377" />
      <rect x={LIDS.proj - 90} y={510} width={160} height={132} rx={14} fill="#5b8def" /><rect x={LIDS.proj + 70} y={536} width={42} height={52} rx={6} fill="#c0c7d4" />
      {[[-46, 452, 56], [44, 470, 42]].map(([dx, y, r]) => <g key={dx} transform={`translate(${LIDS.proj + dx} ${y}) rotate(${now * 80})`}><circle r={r} fill="#ffd23f" />{[0, 120, 240].map((a) => <circle key={a} cx={r * 0.5 * Math.cos((a * Math.PI) / 180)} cy={r * 0.5 * Math.sin((a * Math.PI) / 180)} r={r * 0.23} fill="#fffaf0" />)}</g>)}
    </G>
  </g>
);

// ================================================================== 3 · THE CLIMB: eight levels (spine of the film)
export const CLIMB = { x0: 330, w: 172, h: 66, ethan: 178, host: 1803, flow: { x: 800, y: 220, w: 440, h: 248 } } as const;
export const stepTop = (n: number) => FEET - CLIMB.h * n - 20;
export const stepX = (n: number) => CLIMB.x0 + CLIMB.w * (n - 0.5);
const climbLine = `M ${CLIMB.x0} ${FEET - 8} ` + Array.from({ length: 8 }, (_, i) => `L ${CLIMB.x0 + CLIMB.w * i} ${stepTop(i + 1)} L ${CLIMB.x0 + CLIMB.w * (i + 1)} ${stepTop(i + 1)}`).join(" ");
const climbNeon = [pathProp("climb-door", `M ${stepX(8) - 76} ${stepTop(8) - 8} L ${stepX(8) - 76} ${stepTop(8) - 196} Q ${stepX(8) - 76} ${stepTop(8) - 256} ${stepX(8)} ${stepTop(8) - 256} Q ${stepX(8) + 76} ${stepTop(8) - 256} ${stepX(8) + 76} ${stepTop(8) - 196} L ${stepX(8) + 76} ${stepTop(8) - 8}`, [stepX(8) - 76, stepTop(8) - 256, 152, 256], 600, NEO.gold), pathProp("climb-steps", climbLine, [CLIMB.x0, stepTop(8), CLIMB.w * 8, FEET - stepTop(8)], 1960, NEO.cyan)];
export const Climb: React.FC<Now & { readonly lit?: number; readonly on?: number; readonly pic?: number; readonly cloud?: boolean }> = ({ now, lit = 8, on = 0, pic = 0, cloud = true }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={1300} fill="#cdeeff" /><Glow x={stepX(8)} y={stepTop(8) - 120} r={520} o={0.9} c="#fff4c4" />
      {cloud && [[330, 190, 1]].map(([x, y, s]) => <path key={x} transform={`translate(${x + 14 * Math.sin(now * 0.3 + x)} ${y}) scale(${s})`} d="M -110 34 Q -130 -14 -74 -18 Q -50 -66 6 -46 Q 60 -68 78 -16 Q 128 -12 112 34 Z" fill="#ffffff" {...O} strokeWidth={2.6} />)}
      <rect x={-100} y={FEET - 10} width={2120} height={400} fill="#a5dfae" {...O} strokeWidth={2.6} />
    </L>
    <NeonGroup props={climbNeon} />
    {pic > 0.01 && <Fl now={now} n={9} f={CLIMB.flow} p={pic} />}
    <G>
      {[[62, 240, "#ffffff"], [48, 226, "#ffe27a"]].map(([a, h, c]) => <path key={a} transform={`translate(${stepX(8)} ${stepTop(8)})`} d={`M ${-a} 0 L ${-a} ${60 - Number(h)} Q ${-a} ${-h} 0 ${-h} Q ${a} ${-h} ${a} ${60 - Number(h)} L ${a} 0 Z`} fill={String(c)} />)}
      {LV.map((c, i) => <g key={c} transform={`translate(0 ${on === i + 1 ? -5 - 5 * Math.sin(now * 7) : 0})`}><rect x={CLIMB.x0 + CLIMB.w * i} y={stepTop(i + 1)} width={CLIMB.w} height={FEET - stepTop(i + 1) - 6} fill={i < lit ? c : "#e3e8f2"} /><rect x={CLIMB.x0 + CLIMB.w * i - 6} y={stepTop(i + 1) - 6} width={CLIMB.w + 6} height={20} rx={6} fill="#fffaf0" /><circle cx={stepX(i + 1)} cy={FEET - 38} r={25} fill="#ffffff" /><T x={stepX(i + 1)} y={FEET - 25} t={String(i + 1)} size={36} c={PAL.navy} /></g>)}
    </G>
  </g>
);

// ================================================================== 4 · LEVEL 1, FACE STREET: car, house and cloud all look back
export const STREET = { ethan: 1165, car: 790, flow: { x: 1590, y: 262, w: 480, h: 270 }, host: 1780 } as const;
const streetNeon = [frNeon("street-flow", STREET.flow, NEO.orange), pathProp("street-door", `M 224 ${FEET - 20} L 224 676 Q 224 618 290 618 Q 356 618 356 676 L 356 ${FEET - 20}`, [224, 618, 132, 267], 660, NEO.pink)];
export const Street: React.FC<Now & { readonly pic?: number; readonly picP?: number }> = ({ now, pic = 12, picP = 1 }) => (
  <g>
    <L kind="bg"><rect x={-100} y={-100} width={2120} height={1100} fill="#c9ecff" /><rect x={-100} y={FEET - 14} width={2120} height={400} fill="#b9c2d4" {...O} strokeWidth={2.6} /><path d="M -100 1040 L 2020 1040" stroke="#ffffff" strokeWidth={12} strokeDasharray="90 60" /></L>
    <G>
      {/* cloud with a face in profile */}
      <g transform={`translate(${830 + 12 * Math.sin(now * 0.35)} 210)`}><path d="M -150 70 Q -196 36 -160 4 L -186 -12 Q -190 -26 -164 -34 Q -168 -86 -112 -92 Q -76 -140 -14 -116 Q 44 -150 84 -100 Q 146 -100 144 -46 Q 184 -10 146 28 Q 130 76 70 66 Q 10 96 -42 70 Q -100 92 -150 70 Z" fill="#ffffff" /><path d="M -132 -36 Q -118 -48 -102 -38 M -144 34 Q -130 40 -118 34" fill="none" strokeWidth={6} stroke="#8fb3cc" /></g>
      {/* house: two windows = eyes, door = open mouth */}
      <path d="M 70 330 L 290 150 L 510 330 Z" fill="#e8745a" /><rect x={96} y={330} width={388} height={FEET - 344} fill="#fff0c9" />
    </G>
    <NeonGroup props={streetNeon} />
    <G>
      {[186, 394].map((x) => <g key={x}><path d={`M ${x - 62} ${x < 290 ? 398 : 426} L ${x + 62} ${x < 290 ? 426 : 398}`} strokeWidth={13} stroke="#8a5a35" /><rect x={x - 46} y={446} width={92} height={92} rx={10} fill="#8fd0f5" /><circle cx={x + 8} cy={494} r={17} fill={INK} stroke="none" /></g>)}
      <path d={`M 240 ${FEET - 14} L 240 682 Q 240 634 290 634 Q 340 634 340 682 L 340 ${FEET - 14} Z`} fill="#7a3b2f" />
      {/* angry car, front on */}
      <g transform={`translate(${STREET.car} 0)`}>
        {[-150, 150].map((d) => <rect key={d} x={d - 32} y={FEET - 78} width={64} height={86} rx={14} fill="#3b3f55" />)}
        <path d="M -128 640 Q -112 520 -84 512 L 84 512 Q 112 520 128 640 Z" fill="#8fd0f5" /><path d="M -190 660 Q -186 630 -140 632 L 140 632 Q 186 630 190 660 L 196 840 Q 196 858 170 858 L -170 858 Q -196 858 -196 840 Z" fill="#ff6f61" />
        {[-1, 1].map((s) => <g key={s}><path d={`M ${s * 172} 672 L ${s * 52} 712 L ${s * 62} 756 Q ${s * 112} 772 ${s * 166} 748 Z`} fill="#fff2a8" /><circle cx={s * 98} cy={730} r={13} fill={INK} stroke="none" /></g>)}
        <path d="M -118 836 Q 0 742 118 836 Z" fill="#33415c" /><path d="M -60 836 L -60 796 M 0 836 L 0 788 M 60 836 L 60 796" stroke="#c0c7d4" strokeWidth={6} />
      </g>
    </G>
    <Fl now={now} n={pic} f={STREET.flow} p={picP} />
  </g>
);

// ================================================================== 5 · LEVEL 1, MARS: the face that was a hill
export const MARS = { a: { x: 360, y: 300, w: 440, h: 330 }, b: { x: 1540, y: 300, w: 400, h: 330 }, host: 1500 } as const;
const marsNeon = [rectProp("mars-1976", 122, 116, 476, 372, 18, NEO.cyan), rectProp("mars-later", 1322, 116, 436, 372, 18, NEO.gold)];
export const Mars: React.FC<Now & { readonly later?: number; readonly first?: number; readonly face?: number; readonly beam?: number }> = ({ now, later = 1, first = 1, face = 1, beam = 0 }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={1300} fill="#ffd2ad" /><Glow x={960} y={760} r={760} o={0.7} c="#fff0d2" />
      <path d="M -100 800 Q 200 700 460 790 T 1100 770 T 2020 760 L 2020 1300 L -100 1300 Z" fill="#ef9a72" {...O} strokeWidth={2.6} /><rect x={-100} y={FEET - 10} width={2120} height={400} fill="#dc7752" {...O} strokeWidth={2.6} />
      {[[250, 980, 46], [1240, 1010, 60], [1700, 970, 40]].map(([x, y, r]) => <ellipse key={x} cx={x} cy={y} rx={r} ry={r * 0.32} fill="#c4623f" {...O} strokeWidth={2.2} />)}
    </L>
    <NeonGroup props={marsNeon} />
    <G>
      {/* empty frames until each photo arrives */}
      {[[MARS.a, first], [MARS.b, later]].map(([f, k]) => { const r = f as typeof MARS.a; return Number(k) < 0.9 ? <g key={r.x}><rect x={r.x - r.w / 2 - 14} y={r.y - r.h / 2 - 14} width={r.w + 28} height={r.h + 28} rx={8} fill="#fffaf0" /><T x={r.x} y={r.y + 50} t="?" size={150} c="#e0b48f" /></g> : null; })}
      {beam > 0.01 && <path d="M 950 290 L 770 640 L 1150 640 L 976 290 Z" fill="#ffffff" stroke="none" opacity={0.45 * beam} />}
      {/* the mesa, with the shadows that make a face */}
      <path d="M 640 896 Q 700 690 800 610 Q 960 540 1110 612 Q 1210 690 1280 896 Z" fill="#e88a62" /><path d="M 1040 588 Q 1076 597 1110 612 Q 1210 690 1280 896 L 1110 896 Q 1130 740 1040 588 Z" fill="#b9583a" />
      <g opacity={face}><ellipse cx={890} cy={700} rx={40} ry={20} fill="#8f3f2a" stroke="none" /><ellipse cx={1016} cy={700} rx={36} ry={20} fill="#8f3f2a" stroke="none" /><path d="M 952 716 L 938 774 L 968 778" fill="none" stroke="#8f3f2a" strokeWidth={9} /><path d="M 888 822 Q 954 846 1022 820" fill="none" stroke="#8f3f2a" strokeWidth={12} /></g>
      {face < 0.99 && <g opacity={1 - face} fill="none" stroke="#b9583a" strokeWidth={6}><path d="M 800 720 Q 880 690 950 730" /><path d="M 760 800 Q 850 780 930 810" /><path d="M 900 650 Q 960 640 1010 668" /><path d="M 930 860 Q 1000 838 1050 862" /></g>}
      {/* orbiter */}
      <g transform={`translate(${960 + 26 * Math.sin(now * 0.5)} ${230 + 8 * Math.sin(now)}) rotate(-8)`}>{[-1, 1].map((s) => <g key={s}><rect x={s > 0 ? 52 : -172} y={-28} width={120} height={56} rx={4} fill="#4d92f0" /><path d={`M ${s * 82} -28 L ${s * 82} 28 M ${s * 112} -28 L ${s * 112} 28 M ${s * 142} -28 L ${s * 142} 28`} stroke="#cfe6ff" strokeWidth={3} /></g>)}<path d="M -46 -36 L 46 -36 L 58 0 L 46 36 L -46 36 L -58 0 Z" fill="#fffaf0" /><path d="M -22 36 L 22 36 L 14 66 L -14 66 Z" fill="#c0c7d4" /></g>
    </G>
    <Framed item={ARCHIVE.marsFace1976} {...MARS.a} p={first} t={0} label="VIKING 1, 1976" />
    <Framed item={ARCHIVE.marsFaceLater} {...MARS.b} p={later} t={0} label="A SHARPER LOOK" />
  </g>
);

// ================================================================== 6 · LEVEL 2, THE SLEEP SWITCHYARD
export const YARD = { brain: 1160, lever: 757, flow: { x: 1590, y: 262, w: 480, h: 270 }, host: 1690 } as const;
const yardNeon = [frNeon("yard-flow", YARD.flow, NEO.purple), rectProp("yard-board", 84, 84, 712, 476, 30, NEO.gold)];
export const Yard: React.FC<Now & { readonly flip?: number }> = ({ now, flip = 1 }) => (
  <g>
    <Room w={1920} wall="#e2d6ff" floor="#a9b7e0" />
    <NeonGroup props={yardNeon} />
    <G>
      <rect x={102} y={102} width={676} height={440} rx={22} fill="#fffaf0" />
      <path d="M 150 330 L 380 330" stroke={INK} strokeWidth={30} /><path d="M 150 330 L 380 330" stroke="#8a93ab" strokeWidth={22} />
      {[["M 380 330 C 480 330 490 208 590 208", "#ffb52e"], ["M 380 330 C 480 330 490 450 590 450", "#8b7bf0"]].map(([d, c]) => <g key={c}><path d={d} fill="none" strokeWidth={30} /><path d={d} fill="none" stroke={c} strokeWidth={22} /></g>)}
      <rect x={590} y={166} width={164} height={84} rx={16} fill="#ffe27a" /><T x={672} y={223} t="AWAKE" size={38} c={PAL.navy} /><rect x={590} y={408} width={164} height={84} rx={16} fill="#cfc4ff" /><T x={672} y={465} t="DREAM" size={38} c={PAL.navy} />
      {/* train sitting on both tracks at once */}
      <g transform="translate(300 330)"><rect x={-92} y={-52} width={150} height={74} rx={14} fill="#ff6f61" /><rect x={-74} y={-36} width={42} height={30} rx={5} fill="#cfeaff" /><rect x={-20} y={-36} width={42} height={30} rx={5} fill="#cfeaff" />{[-60, 24].map((x) => <circle key={x} cx={x} cy={26} r={15} fill="#33415c" />)}</g>
      {flip > 0.5 && <g transform={`translate(452 330) scale(${1 + 0.08 * Math.sin(now * 9)})`}><path d="M 0 -54 L 14 -18 L 50 -24 L 24 4 L 42 38 L 6 24 L -18 52 L -20 14 L -54 6 L -20 -12 Z" fill="#ffd23f" /></g>}
      {/* lever */}
      <rect x={YARD.lever - 66} y={FEET - 64} width={132} height={58} rx={12} fill="#5a6488" />
      <g transform={`translate(${YARD.lever} ${FEET - 60}) rotate(${-18 + 55 * flip})`}><path d="M 0 0 L 0 -196" strokeWidth={22} /><path d="M 0 0 L 0 -196" stroke="#c0c7d4" strokeWidth={15} /><circle cy={-206} r={27} fill="#ff6f61" /></g>
    </G>
    <Fl now={now} n={15} f={YARD.flow} />
  </g>
);

// ================================================================== 7 · LEVEL 2, BEDROOM: the figure in the corner
export const BEDR = { bed: 610, shade: 1170, flow: { x: 1590, y: 262, w: 480, h: 270 }, host: 1770 } as const;
const bedNeon = [frNeon("bedr-flow", BEDR.flow, NEO.cyan), rectProp("bedr-window", 652, 76, 264, 304, 16, NEO.gold)];
export const Bedroom: React.FC<Now> = ({ now }) => (
  <g>
    <Room w={1920} wall="#9db4f5" floor="#d9b48c" />
    <NeonGroup props={bedNeon} />
    <G>
      <rect x={670} y={94} width={228} height={268} rx={10} fill="#fffaf0" /><rect x={686} y={110} width={196} height={236} fill="#4c5bb0" /><circle cx={834} cy={170} r={32} fill="#ffe9a8" />{[[716, 150], [734, 236], [850, 262], [822, 312]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r={4 + Math.sin(now * 2 + i)} fill="#ffffff" stroke="none" />)}<path d="M 784 110 L 784 346" stroke="#fffaf0" strokeWidth={9} />
    </G>
    <Fl now={now} n={20} f={BEDR.flow} />
    <Bed x={BEDR.bed} />
  </g>
);

// ================================================================== 8 · LEVEL 3, THE VOID: a blank wall that turns to fog, and the gain knob
export const VOID = { metzger: 170, ethan: 470, radio: 1560, flow: { x: 1590, y: 232, w: 440, h: 248 }, host: 1130 } as const;
const voidNeon = [rectProp("void-wall", 660, 84, 596, 520, 26, NEO.blue), rectProp("void-radio", VOID.radio - 176, 492, 352, 214, 24, NEO.orange)];
export const Void: React.FC<Now & { readonly fog?: number; readonly gain?: number }> = ({ now, fog = 1, gain = 1 }) => (
  <g>
    <Room w={1920} wall="#f3fbd8" floor="#cfe3a4" />
    <NeonGroup props={voidNeon} />
    <G><rect x={678} y={102} width={560} height={484} rx={16} fill="#ffffff" /></G>
    {fog > 0.01 && [[860, 290, "#ff9cc4"], [1050, 280, "#9cc0ff"], [960, 350, "#c9a8ff"], [860, 410, "#8fe0bd"], [1060, 415, "#ffc98a"]].map(([x, y, c], i) => <Glow key={i} x={Number(x) + 14 * Math.sin(now * 0.6 + i)} y={Number(y) + 6 * Math.cos(now * 0.5 + i)} r={162} o={0.7 * fog} c={String(c)} />)}
    <Fl now={now} n={23} f={VOID.flow} />
    <Table x={VOID.radio} w={420} y={692} />
    <G>
      <rect x={VOID.radio - 160} y={508} width={320} height={184} rx={22} fill="#c97b4a" /><rect x={VOID.radio - 136} y={532} width={146} height={136} rx={10} fill="#ffe9c4" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${VOID.radio - 124} ${552 + i * 24} L ${VOID.radio - 4} ${552 + i * 24}`} stroke="#a86f42" strokeWidth={6} />)}
      <T x={VOID.radio + 84} y={560} t="GAIN" size={34} c="#fffaf0" /><circle cx={VOID.radio + 84} cy={622} r={44} fill="#fffaf0" /><path d={`M ${VOID.radio + 84} 622 L ${VOID.radio + 84 + 34 * Math.sin(-2.2 + 4.4 * gain)} ${622 - 34 * Math.cos(-2.2 + 4.4 * gain)}`} strokeWidth={11} stroke="#ff4d4d" />
    </G>
  </g>
);

// ================================================================== 9 · LEVEL 4, THE McGILL CUBICLE
export const CUB = { bed: 610, window: 1130, flow: { x: 1590, y: 262, w: 480, h: 270 }, host: 1780 } as const;
const cubNeon = [frNeon("cub-flow", CUB.flow, NEO.cyan), rectProp("cub-pay", 146, 96, 336, 132, 20, NEO.pink)];
export const Cubicle: React.FC<Now> = ({ now }) => (
  <g>
    <Room w={1920} wall="#ffeeb5" floor="#9fd4c4" />
    <L kind="bg">{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${70 + i * 262} -20 L ${70 + i * 262} ${FEET - 24}`} stroke="#ecd48c" strokeWidth={5} />)}<path d="M -20 470 L 1330 470" stroke="#ecd48c" strokeWidth={5} /></L>
    <NeonGroup props={cubNeon} />
    <G>
      <rect x={162} y={112} width={304} height={100} rx={14} fill="#fffaf0" /><T x={314} y={180} t="$20 A DAY" size={48} c={PAL.navy} />
      {/* hum from the wall unit */}
      <rect x={600} y={100} width={250} height={120} rx={14} fill="#c0c7d4" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M 622 ${126 + i * 22} L 828 ${126 + i * 22}`} strokeWidth={6} stroke="#8a93ab" />)}
      {[0, 1, 2].map((i) => <path key={i} d={`M ${650 + i * 60} ${244 + 4 * Math.sin(now * 8 + i)} q 14 14 0 28 q -14 14 0 28`} fill="none" stroke="#8a93ab" strokeWidth={6} />)}
    </G>
    <Bed x={CUB.bed} narrow c="#7f9bb8" />
    <Fl now={now} n={29} f={CUB.flow} />
  </g>
);

// ================================================================== 10 · LEVEL 5, SOUTH GEORGIA: four, not three
export const RIDGE = { men: [480, 725, 970], fourth: 1215, photo: { x: 230, y: 290, w: 236, h: 320 }, flow: { x: 1590, y: 262, w: 480, h: 270 }, host: 1790 } as const;
const ridgeNeon = [frNeon("ridge-flow", RIDGE.flow, NEO.blue), rectProp("ridge-photo", 94, 112, 272, 360, 18, NEO.gold)];
export const Ridge: React.FC<Now & { readonly pic?: boolean }> = ({ now, pic = true }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={1300} fill="#b5e2f7" />
      <path d="M -100 780 L 200 590 L 420 660 L 700 300 L 960 600 L 1180 400 L 1460 660 L 1720 460 L 2020 700 L 2020 1300 L -100 1300 Z" fill="#8fb8e0" {...O} strokeWidth={2.6} /><path d="M 612 407 L 700 300 L 793 407 L 742 392 L 704 436 L 660 396 Z M 1118 458 L 1180 400 L 1246 462 L 1206 452 L 1176 484 Z" fill="#ffffff" {...O} strokeWidth={2.4} />
      <path d={`M -100 830 Q 400 760 960 830 T 2020 800 L 2020 1300 L -100 1300 Z`} fill="#dff1fb" {...O} strokeWidth={2.6} /><path d={`M -100 ${FEET - 26} Q 960 ${FEET - 50} 2020 ${FEET - 26} L 2020 1300 L -100 1300 Z`} fill="#ffffff" {...O} strokeWidth={2.6} />
      {[430, 530, 675, 775, 920, 1020, 1165, 1265].map((x, i) => <ellipse key={x} cx={x} cy={950 + (i % 2) * 26} rx={20} ry={7} fill={i > 5 ? "#b9c9ff" : "#cfdfee"} />)}
    </L>
    <Snow now={now} />
    <NeonGroup props={ridgeNeon} />
    <Framed item={ARCHIVE.shackleton} {...RIDGE.photo} p={1} t={0} label="SHACKLETON" />
    {pic && <Fl now={now} n={34} f={RIDGE.flow} />}
  </g>
);
/** falling snow: behind people and cards */
export const Snow: React.FC<Now> = ({ now }) => <L kind="bg"><g fill="#ffffff" stroke="none">{Array.from({ length: 46 }, (_, i) => <circle key={i} cx={(((Math.sin(i * 12.9898) * 43758.5 - now * 130 * (1 + (i % 3) * 0.3)) % 1960) + 1960) % 1960} cy={((Math.abs(Math.sin(i * 78.233) * 24634.6) + now * 90 * (1 + (i % 4) * 0.2)) % 1100)} r={3 + (i % 3) * 1.6} opacity={0.85} />)}</g></L>;

// ================================================================== 11 · LEVEL 5, THE ROBOT LAB, Lausanne
export const LAB = { man: 830, ghost: 610, photo: { x: 220, y: 290, w: 230, h: 320 }, flow: { x: 1590, y: 262, w: 480, h: 270 }, host: 1700 } as const;
const labNeon = [frNeon("lab-flow", LAB.flow, NEO.cyan), circleProp("lab-clock", 1150, 218, 104, NEO.pink)];
export const Lab: React.FC<Now> = ({ now }) => (
  <g>
    <Room w={1920} wall="#c9f3ee" floor="#b9c7ea" />
    <NeonGroup props={labNeon} />
    <Framed item={ARCHIVE.blanke} {...LAB.photo} p={1} t={0} label="OLAF BLANKE" />
    <G><rect x={1134} y={106} width={32} height={30} rx={6} fill="#c0c7d4" /><circle cx={1150} cy={218} r={86} fill="#ffffff" /><path d={`M 1150 218 L 1150 156 A 62 62 0 0 1 1150 280 Z`} fill="#ffb0a5" stroke="none" /><T x={1150} y={234} t="0.5 s" size={48} c={PAL.navy} /></G>
    <Fl now={now} n={37} f={LAB.flow} />
  </g>
);
/** front lever + rear poking arm; poke 0–1 */
export const Robots: React.FC<{ readonly poke?: number; readonly swing?: number }> = ({ poke = 1, swing = 0 }) => {
  const tip = LAB.man - 80 - 40 * (1 - poke);
  const lever = handOf(LAB.man, 1, 62 + swing);
  return (
    <G>
      <rect x={350} y={FEET - 50} width={150} height={46} rx={12} fill="#5a6488" />
      {[[`M 425 ${FEET - 46} L 440 600`, 44, 34, "#f4f7ff"], [`M 440 600 L ${tip - 60} 520`, 36, 27, "#ffb52e"]].map(([d, a, b, c]) => <g key={String(d)}><path d={String(d)} strokeWidth={Number(a)} /><path d={String(d)} strokeWidth={Number(b)} stroke={String(c)} /></g>)}
      <circle cx={440} cy={600} r={32} fill="#5b8def" /><path d={`M ${tip - 62} 520 L ${tip - 8} 514`} strokeWidth={18} /><circle cx={tip - 8} cy={514} r={14} fill="#ff7f6e" />
      <rect x={lever.x - 16} y={FEET - 46} width={150} height={42} rx={12} fill="#5a6488" /><path d={`M ${lever.x + 60} ${FEET - 44} L ${lever.x + 60} ${lever.y + 70} L ${lever.x + 4} ${lever.y}`} fill="none" strokeWidth={28} /><path d={`M ${lever.x + 60} ${FEET - 44} L ${lever.x + 60} ${lever.y + 70} L ${lever.x + 4} ${lever.y}`} fill="none" strokeWidth={20} stroke="#f4f7ff" />
    </G>
  );
};

// ================================================================== 12 · LEVEL 6, LULLIN'S SALON, 1760
export const SALON = { man: 370, photo: { x: 1010, y: 280, w: 240, h: 300 }, flow: { x: 1590, y: 262, w: 480, h: 270 }, host: 1780 } as const;
const salonNeon = [frNeon("salon-flow", SALON.flow, NEO.gold), rectProp("salon-photo", 872, 112, 276, 340, 18, NEO.purple)];
export const Salon: React.FC<Now & { readonly photo?: boolean; readonly pic?: number; readonly picP?: number; readonly children?: React.ReactNode }> = ({ now, photo = true, pic = 40, picP = 1, children }) => (
  <g>
    <Room w={1920} wall="#ffd9a0" floor="#b98257" />
    <L kind="bg">{Array.from({ length: 11 }, (_, i) => <rect key={i} x={-40 + i * 190} y={-20} width={84} height={FEET - 4} fill="#ffcb80" opacity={0.75} />)}<rect x={-100} y={FEET - 24} width={2120} height={24} fill="#fffaf0" {...O} strokeWidth={2.2} /><path d="M 120 1060 L 210 916 L 1640 916 L 1730 1060 Z" fill="#d9584f" {...O} strokeWidth={2.6} /><path d="M 190 1034 L 256 936 L 1594 936 L 1660 1034 Z" fill="none" stroke="#ffd98a" strokeWidth={8} /></L>
    {children}
    <NeonGroup props={photo ? salonNeon : [salonNeon[0]]} />
    {photo && <Framed item={ARCHIVE.bonnet} {...SALON.photo} p={1} t={0} label="CHARLES BONNET" />}
    <Fl now={now} n={pic} f={SALON.flow} p={picP} />
  </g>
);
/** the visions: a tiny carriage (origin = ground, middle) */
export const Carriage: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly o?: number }> = ({ x, y, now, o = 1 }) => (
  <L kind="props"><g transform={`translate(${x} ${y})`} {...O} strokeWidth={2.4} opacity={o}>
    <path d="M -70 -44 Q -84 -120 -46 -126 L 46 -126 Q 84 -120 70 -44 Q 0 -20 -70 -44 Z" fill="#ffd23f" /><rect x={-34} y={-110} width={68} height={46} rx={10} fill="#ff8fa8" /><path d="M -46 -126 Q 0 -150 46 -126" fill="#e0a02e" />
    {[-56, 56].map((d) => <g key={d} transform={`translate(${d} -26) rotate(${now * 90})`}><circle r={26} fill="#fffaf0" /><path d="M -26 0 L 26 0 M 0 -26 L 0 26 M -18 -18 L 18 18 M 18 -18 L -18 18" /></g>)}
    {/* horse */}
    <path d="M 82 -52 L 140 -56" strokeWidth={5} /><path d="M 142 -40 Q 140 -78 170 -80 L 208 -80 L 226 -118 L 254 -104 L 250 -92 L 236 -90 L 226 -54 Q 222 -36 206 -38 Z" fill="#ffffff" />{[152, 166, 204, 216].map((d, i) => <path key={d} d={`M ${d} -40 L ${d + 7 * Math.sin(now * 7 + i * 1.6)} 0`} strokeWidth={7} />)}<path d="M 143 -66 q -16 6 -12 30" fill="none" strokeWidth={6} />
  </g></L>
);
export const Bird: React.FC<{ readonly x: number; readonly y: number; readonly c: string; readonly dir?: 1 | -1 }> = ({ x, y, c, dir = 1 }) => <L kind="props"><g transform={`translate(${x} ${y}) scale(${dir} 1)`} {...O} strokeWidth={2.2}><path d="M -6 0 L -6 10 M 6 0 L 6 10" /><path d="M -44 -12 L -20 -22 Q -10 -42 14 -36 Q 34 -34 32 -14 Q 24 4 0 2 Q -18 0 -20 -12 Z" fill={c} /><path d="M 32 -22 L 44 -17 L 31 -13 Z" fill="#ffb52e" /><circle cx={19} cy={-24} r={3} fill={INK} stroke="none" /><path d="M -14 -14 Q 0 -4 10 -16" fill="none" /></g></L>;

// ================================================================== 13 · LEVEL 7, THE COTTAGE: two cups
export const COT = { widow: 430, table: 710, chair: 1110, flow: { x: 1590, y: 262, w: 480, h: 270 }, host: 1790 } as const;
const cotNeon = [frNeon("cot-flow", COT.flow, NEO.orange), rectProp("cot-window", 556, 66, 348, 318, 16, NEO.cyan)];
export const Cottage: React.FC<Now> = ({ now }) => (
  <g>
    <Room w={1920} wall="#d8ebc4" floor="#c08a5e" />
    <NeonGroup props={cotNeon} />
    <G>
      <g transform="translate(60 0)">
      <rect x={554} y={102} width={232} height={240} rx={10} fill="#fffaf0" /><rect x={568} y={116} width={204} height={212} fill="#bfe8ff" /><path d="M 568 292 Q 640 226 700 270 Q 740 238 772 266 L 772 328 L 568 328 Z" fill="#7cc48a" strokeWidth={2} /><path d="M 670 116 L 670 328" stroke="#fffaf0" strokeWidth={9} />
      {[[534, "#ff8fa8"], [806, "#ff8fa8"]].map(([x, c]) => <path key={x} d={`M ${Number(x) - 26} 84 L ${Number(x) + 26} 84 Q ${Number(x) + 10} 230 ${Number(x) + 22} 366 L ${Number(x) - 22} 366 Q ${Number(x) - 8} 230 ${Number(x) - 26} 84 Z`} fill={String(c)} />)}
      </g>
      <ellipse cx={1110} cy={962} rx={270} ry={40} fill="#f1cda0" />
    </G>
    <Fl now={now} n={46} f={COT.flow} />
  </g>
);
export const TeaTable: React.FC = () => (
  <>
    <Table x={COT.table} w={300} y={704} />
    <Mug x={COT.table - 76} y={670} s={1.15} /><Mug x={COT.table + 76} y={670} s={1.15} />
  </>
);

// ================================================================== 14 · LEVEL 8, THE VAULT: a brain that has never seen the sun
export const VAULT = { brain: 640, flow: { x: 1210, y: 330, w: 500, h: 281 }, photo: { x: 1690, y: 290, w: 260, h: 300 }, host: 1500 } as const;
const VW = [["M 214 230 Q 380 250 470 470", "#35bfd6"], ["M 214 480 Q 330 500 446 540", "#ffd23f"], ["M 214 730 Q 340 730 452 620", "#ff8fa8"]] as const;
const vaultNeon = [frNeon("vault-flow", VAULT.flow, NEO.pink), rectProp("vault-seth", 1542, 122, 296, 336, 18, NEO.gold)];
export const Vault: React.FC<Now> = ({ now }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={1300} fill="#f7e3c8" /><path d={`M 60 ${FEET + 40} Q -60 60 700 40 L 1960 40 L 1960 ${FEET + 40} Z`} fill="#b9adf5" {...O} strokeWidth={4} /><Glow x={VAULT.brain} y={560} r={560} o={0.75} c="#ffc4e6" />
      <rect x={-100} y={FEET - 10} width={2120} height={400} fill="#f0d3b0" {...O} strokeWidth={2.8} />
    </L>
    <G>
      {VW.map(([d, c], i) => <g key={c}><path d={d} fill="none" strokeWidth={17} /><path d={d} fill="none" stroke={c} strokeWidth={11} /><path d={d} fill="none" stroke="#ffffff" strokeWidth={6} strokeDasharray="16 46" strokeDashoffset={-now * 130 - i * 20} /></g>)}
      {[230, 480, 730].map((y, i) => <g key={y} transform={`translate(160 ${y})`}><circle r={70} fill="#fffaf0" />{i === 0 ? <><path d="M -44 0 Q 0 -42 44 0 Q 0 42 -44 0 Z" fill="#ffffff" /><circle r={16} fill="#4d92f0" /><circle r={7} fill={INK} /></> : i === 1 ? <path d="M -22 -10 Q -26 -46 6 -46 Q 34 -42 28 -8 Q 24 10 10 20 Q 8 42 -10 42 Q -24 38 -20 24 M -6 -12 Q -4 -28 10 -24 Q 16 -10 2 4" fill="#ffe0cf" strokeWidth={5} /> : <path d="M -28 40 L -34 -2 Q -34 -12 -24 -10 L -18 8 L -20 -34 Q -12 -46 -6 -34 L -2 -4 L 2 -42 Q 10 -52 16 -40 L 14 -2 L 22 -30 Q 32 -36 34 -24 L 28 12 Q 28 34 16 42 Z" fill="#ffe0cf" />}</g>)}
      {/* the best guess, projected outward */}
      <path d={`M ${VAULT.brain + 180} 520 L ${VAULT.flow.x - 250} 190 L ${VAULT.flow.x - 250} 470 Z`} fill="#fff4c4" stroke="none" opacity={0.7 + 0.08 * Math.sin(now * 8)} />
    </G>
    <NeonGroup props={vaultNeon} />
    <Fl now={now} n={51} f={VAULT.flow} />
    <Framed item={ARCHIVE.seth2019} {...VAULT.photo} p={1} t={0} label="ANIL SETH" />
  </g>
);

// ================================================================== 15 · THE MUG: is this real?
export const MUG = { ethan: 400, table: 760, mug: 640, brain: 1010, flow: { x: 1590, y: 262, w: 480, h: 270 }, host: 1770 } as const;
const mugNeon = [frNeon("mug-flow", MUG.flow, NEO.pink), pathProp("mug-lamp", "M 950 50 L 1070 50 L 1150 158 L 870 158 Z", [870, 50, 280, 108], 700, NEO.gold)];
export const MugRoom: React.FC<Now> = ({ now }) => (
  <g>
    <Room w={1920} wall="#ffc9dc" floor="#a8d8e8" />
    <Glow x={1010} y={420} r={520} o={0.6} c="#fff4c4" />
    <NeonGroup props={mugNeon} />
    <G><path d="M 1010 -20 L 1010 66" strokeWidth={8} /><path d="M 958 66 L 1062 66 L 1122 142 L 898 142 Z" fill="#35bfd6" /></G>
    <Fl now={now} n={52} f={MUG.flow} />
  </g>
);
export const MugTable: React.FC = () => <Table x={MUG.table} w={760} y={716} c="#ffb98a" leg="#d9825a" />;
