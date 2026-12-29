// Story 18.2 (IQ levels) — the film's own sets. Spine = CURVE: a bell-shaped hill with four doors (70 amber, 100 green, 130 blue,
// 160 violet); every level has its own worlds in that colour family. All sets are 1920 wide, floor at FEET.
import React from "react";
import { ARCHIVE } from "../archive";
import { Framed } from "./actui";
import { FEET, Fl, Fr, Now, Room, frNeon } from "./base";
import { Brain, CAST_S, INK, O, PAL } from "./cast";
import { Glow, Mug, T } from "./common";
import { NEO, NeonGroup, circleProp, pathProp, rectProp } from "./neon";
import { L } from "./qa";

export const LV = { a: "#ffb52e", b: "#4fc07f", c: "#4d92f0", d: "#a06bf0" } as const;
const G: React.FC<{ readonly children: React.ReactNode; readonly w?: number }> = ({ children, w = 2.8 }) => <L kind="props"><g {...O} strokeWidth={w}>{children}</g></L>;
/** hand of a standing Toon: side −1 / +1, angle from straight down; `dress` = narrower shoulders */
export const handOf = (x: number, side: 1 | -1, ang: number, s = CAST_S, dress = false, y = FEET) => {
  const a = (ang * Math.PI) / 180;
  return { x: x + side * s * ((dress ? 26 : 34) + Math.sin(a) * 112), y: y - 252 * s + Math.cos(a) * 112 * s };
};

// ================================================================== 1 · KITCHEN, 7 PM
export const KIT = { ethan: 500, nora: 1372, host: 1765, flow: { x: 880, y: 262, w: 480, h: 270 }, stove: 1120, washer: 806 } as const;
const kitNeon = [frNeon("kit-flow", KIT.flow, NEO.cyan), rectProp("kit-hall", 58, 178, 254, 716, 14, NEO.purple)];
export const Kitchen: React.FC<Now & { readonly foam?: number; readonly puddle?: number; readonly trip?: number; readonly frame?: number }> = ({ now, foam = 1, puddle = 1, trip = 1, frame = 1 }) => {
  const f = (i: number) => 9 * Math.sin(now * 5 + i * 1.7);
  return (
    <g>
      <Room w={1920} wall="#ffeccb" floor="#dbe7f2" line="#8fa8c455" />
      <G>
        {/* dark hallway with the breaker panel */}
        <rect x={70} y={190} width={230} height={FEET - 190} fill="#ffffff" />
        <rect x={86} y={206} width={198} height={FEET - 206} fill="#3b3a66" />
        <rect x={132} y={360} width={106} height={150} rx={8} fill="#c0c7d4" />
        {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={146 + c * 42} y={376 + r * 42} width={34} height={26} rx={5} fill={r === 1 && c === 1 && trip > 0.5 ? "#ff6b6b" : "#5fd08a"} />))}
        {/* counter: sink, dishwasher, stove */}
        <rect x={640} y={650} width={700} height={FEET - 654} fill="#a8dcb4" />
        <rect x={620} y={626} width={740} height={28} rx={8} fill="#fffaf0" />
        <rect x={KIT.washer - 100} y={672} width={200} height={214} rx={10} fill="#f4f7ff" />
        <path d={`M ${KIT.washer - 70} 700 L ${KIT.washer + 70} 700`} strokeWidth={10} stroke="#8b93a7" />
        <rect x={KIT.washer - 78} y={722} width={156} height={142} rx={10} fill="#cfe6ff" />
        {[-44, 0, 44].map((d) => <g key={d}><ellipse cx={KIT.washer + d} cy={782} rx={15} ry={40} fill="#ffffff" /><ellipse cx={KIT.washer + d} cy={782} rx={7} ry={23} fill="#eaf1ff" strokeWidth={2} /></g>)}
        <path d={`M ${KIT.washer - 66} 830 L ${KIT.washer + 66} 830 M ${KIT.washer - 66} 848 L ${KIT.washer + 66} 848`} stroke="#8b93a7" strokeWidth={6} />
        <rect x={KIT.stove - 120} y={654} width={240} height={232} rx={8} fill="#8ea0bb" />
        <rect x={KIT.stove - 90} y={720} width={180} height={120} rx={8} fill="#3f4a66" />
        {[-70, 0, 70].map((d) => <circle key={d} cx={KIT.stove + d} cy={688} r={13} fill={d === 70 ? "#ff6b6b" : "#ffffff"} />)}
        {/* the pot, boiling over */}
        <rect x={KIT.stove - 86} y={538} width={172} height={88} rx={14} fill="#ff7f6e" />
        <path d={`M ${KIT.stove - 86} 566 L ${KIT.stove - 120} 566 M ${KIT.stove + 86} 566 L ${KIT.stove + 120} 566`} strokeWidth={15} />
        {foam > 0.01 && (
          <g opacity={foam}>
            <path d={`M ${KIT.stove - 96} 548 Q ${KIT.stove - 110} ${500 + f(0)} ${KIT.stove - 56} ${504 + f(1)} Q ${KIT.stove - 20} ${478 + f(2)} ${KIT.stove + 20} ${502 + f(3)} Q ${KIT.stove + 70} ${482 + f(4)} ${KIT.stove + 92} 540 L ${KIT.stove + 100} 616 Q ${KIT.stove + 84} 632 ${KIT.stove + 74} 600 L ${KIT.stove + 60} 556 L ${KIT.stove - 50} 556 L ${KIT.stove - 62} 604 Q ${KIT.stove - 78} 640 ${KIT.stove - 92} 610 Z`} fill="#ffffff" />
            {[78, 118].map((d, i) => <path key={d} d={`M ${KIT.stove + d} ${486 + f(i)} q -16 -26 0 -46 q 16 -22 0 -42`} fill="none" stroke="#b9c6de" strokeWidth={9} />)}
          </g>
        )}
        <g transform={`translate(825 ${FEET + 2}) scale(${puddle} ${0.4 + 0.6 * puddle}) translate(-825 ${-FEET - 2})`}><Puddle now={now} /></g>
      </G>
      <NeonGroup props={kitNeon.slice(1)} />
      {frame > 0.01 && <g opacity={frame}><NeonGroup props={kitNeon.slice(0, 1)} /></g>}
    </g>
  );
};
/** soapy puddle on the tiles; drawn around x = 825 */
export const Puddle: React.FC<Now> = ({ now }) => (
  <g {...O}>
    <path d="M 610 938 Q 640 906 740 912 Q 830 890 930 914 Q 1030 912 1040 944 Q 1010 986 880 974 Q 760 996 680 976 Q 600 974 610 938 Z" fill="#a9defa" strokeWidth={2.4} />
    {[[690, 938, 15], [738, 950, 10], [860, 930, 13], [940, 948, 17], [980, 934, 9]].map(([x, y, r]) => <circle key={x} cx={x} cy={y + 1.8 * Math.sin(now * 5 + x * 1.7)} r={r} fill="#ffffff" strokeWidth={2} />)}
  </g>
);
export const KitchenFlow: React.FC<Now> = ({ now }) => <Fl now={now} n={1} f={KIT.flow} />;
/** dish towel hanging from a hand (origin = the hand) */
export const Towel: React.FC = () => <g {...O} strokeWidth={2.4}><path d="M -26 -8 Q 0 -20 28 -6 L 40 118 Q 8 132 -34 120 Z" fill="#ffffff" /><path d="M -31 78 L 37 76 M -32 98 L 38 96" stroke="#ff7f6e" strokeWidth={7} /></g>;

// ================================================================== 2 · MIND: the Pink Brain's control room, too many tabs open
export const MIND = { brainX: 470, brainS: 1.7, host: 1790, y: FEET - 96 } as const;
const TABS = [["STOVE", "#ff7f6e"], ["WATER", "#5bb8f0"], ["LIGHTS", "#ffd23f"], ["TOWEL", "#8fd6a6"], ["DINNER", "#ff9f45"], ["FRIDGE?", "#b69cf5"]] as const;
const mindNeon = [rectProp("mind-wall", 836, 116, 828, 584, 30, NEO.pink)];
export const Mind: React.FC<Now & { readonly spin?: number; readonly tabs?: number; readonly hot?: number }> = ({ now, spin = 0, tabs = 6, hot = -1 }) => (
  <g>
    <Room w={1920} wall="#ffd9e8" floor="#8fd3cf" />
    <L kind="bg"><path d={`M -100 ${FEET - 24} L -100 330 Q 60 -60 960 -70 Q 1860 -60 2020 330 L 2020 ${FEET - 24} Z`} fill="#fff0f6" stroke="#f3a9c3" strokeWidth={10} /><Glow x={1250} y={410} r={640} o={0.5} c="#d9fbff" /></L>
    <NeonGroup props={mindNeon} />
    <G>
      <rect x={852} y={132} width={796} height={552} rx={24} fill="#f4f7ff" />
      <rect x={870} y={150} width={760} height={516} rx={14} fill="#2b3566" />
      {TABS.slice(0, tabs).map(([t, c], i) => {
        const x = 1002 + (i % 3) * 248 + 4 * Math.sin(now * 3 + i);
        const y = 278 + Math.floor(i / 3) * 252 + 5 * Math.sin(now * 2.3 + i * 2);
        return (
          <g key={t} transform={`translate(${x} ${y})`}>
            <rect x={-112} y={-104} width={224} height={208} rx={12} fill="#ffffff" />
            <path d="M -112 -58 L -112 -92 Q -112 -104 -100 -104 L 100 -104 Q 112 -104 112 -92 L 112 -58 Z" fill={c} />
            <circle cx={-88} cy={-81} r={8} fill="#ffffff" /><circle cx={-62} cy={-81} r={8} fill="#ffffff" />
            <T x={0} y={82} t={t} size={38} c={PAL.navy} />
            <g transform="translate(0 -4)"><TabIcon n={i} c={c} /></g>
            {i === hot && <rect x={-118} y={-110} width={236} height={220} rx={16} fill="none" stroke="#ffd23f" strokeWidth={10 + 3 * Math.sin(now * 12)} />}
          </g>
        );
      })}
      {/* swivel chair */}
      <g transform={`translate(${MIND.brainX} 0)`}>
        <path d={`M 0 ${FEET - 92} L 0 ${FEET - 30} M -92 ${FEET - 6} L 0 ${FEET - 34} L 92 ${FEET - 6}`} fill="none" strokeWidth={17} stroke="#4a5377" />
        {[-92, 0, 92].map((d) => <circle key={d} cx={d} cy={FEET - 4} r={11} fill="#4a5377" />)}
        <ellipse cx={0} cy={FEET - 92} rx={150} ry={26} fill="#ff8a5c" />
      </g>
    </G>
    <g transform={`rotate(${spin} ${MIND.brainX} ${FEET - 260})`}><Brain x={MIND.brainX} y={MIND.y} scale={MIND.brainS} mood="scared" leftArm={128} rightArm={132} /></g>
    <L kind="overlay">{[-1, 1].map((s) => <path key={s} d={`M ${MIND.brainX + s * 220} ${FEET - 60} Q ${MIND.brainX + s * 285} ${FEET - 96} ${MIND.brainX + s * 232} ${FEET - 134}`} fill="none" stroke="#e0719b" strokeWidth={9} strokeLinecap="round" />)}</L>
  </g>
);
const TabIcon: React.FC<{ readonly n: number; readonly c: string }> = ({ n, c }) => {
  if (n === 0) return <><rect x={-42} y={-6} width={84} height={40} rx={8} fill={c} /><path d="M -22 -18 q -10 -12 0 -22 M 6 -18 q -10 -12 0 -22 M 34 -18 q -10 -12 0 -22" fill="none" strokeWidth={5} /></>;
  if (n === 1) return <path d="M 0 -42 Q 38 4 28 22 Q 0 52 -28 22 Q -38 4 0 -42 Z" fill={c} />;
  if (n === 2) return <><circle cy={-10} r={30} fill={c} /><path d="M -13 26 L 13 26 M -10 36 L 10 36" strokeWidth={7} /></>;
  if (n === 3) return <><path d="M -40 -34 L 40 -34 L 34 34 L -34 34 Z" fill={c} /><path d="M -37 8 L 37 8" stroke="#ffffff" strokeWidth={8} /></>;
  if (n === 4) return <><ellipse cy={16} rx={52} ry={16} fill="#ffffff" /><path d="M -34 12 Q -20 -30 0 -4 Q 18 -34 34 12 Z" fill={c} /></>;
  return <><rect x={-26} y={-44} width={52} height={86} rx={8} fill={c} /><path d="M -26 -12 L 26 -12 M 14 -34 L 14 -22 M 14 0 L 14 18" strokeWidth={5} /></>;
};

// ================================================================== 3 · PARIS, 1905: the first practical test
export const PARIS = { flow: { x: 1440, y: 300, w: 500, h: 281 }, tableX: 1250 } as const;
const parisNeon = [frNeon("paris-flow", PARIS.flow, NEO.gold), rectProp("paris-binet", 112, 90, 350, 452, 18, NEO.pink)];
/** binet / simon / test = pop of each photo; objects = how many test objects are on the table (0–6). */
export const Paris: React.FC<Now & { readonly binet?: number; readonly simon?: number; readonly test?: number; readonly objects?: number }> = ({ now, binet = 1, simon = 1, test = 0, objects = 6 }) => (
  <g>
    <Room w={1920} wall="#ffe3b3" floor="#c98f5e" />
    <NeonGroup props={parisNeon} />
    <Framed item={ARCHIVE.binet} x={287} y={300} w={262} h={336} p={binet} t={0} label="ALFRED BINET" />
    <Framed item={ARCHIVE.simon} x={700} y={300} w={262} h={336} p={simon} t={0} label="THÉODORE SIMON" />
    <Framed item={ARCHIVE.binetSimonTest} x={1006} y={300} w={200} h={300} p={test} t={0} label="A TEST CARD" />
    <Fl now={now} n={6} f={PARIS.flow} />
    <G>
      <rect x={900} y={694} width={700} height={28} rx={8} fill="#b87842" />
      <path d={`M 940 722 L 926 ${FEET + 14} M 1560 722 L 1574 ${FEET + 14}`} strokeWidth={24} stroke="#8a5a35" />
      {/* the small test objects: blocks, two weights, a key, a coin */}
      {objects > 0 && <g><rect x={964} y={630} width={64} height={64} fill="#ff8a5c" /><rect x={1028} y={630} width={64} height={64} fill="#5bb8f0" /></g>}{objects > 1 && <rect x={996} y={566} width={64} height={64} fill="#ffd23f" />}
      {[[1180, 74], [1266, 52]].slice(0, Math.max(0, objects - 2)).map(([x, h]) => <g key={x}><rect x={x - 30} y={694 - h} width={60} height={h} rx={6} fill="#e0b04a" /><rect x={x - 12} y={694 - h - 20} width={24} height={22} rx={8} fill="#e0b04a" /></g>)}
      {objects > 4 && <g transform="translate(1400 672) rotate(-8)"><circle r={19} fill="none" strokeWidth={17} /><circle r={19} fill="none" stroke="#c0c7d4" strokeWidth={11} /><path d="M 19 0 L 84 0 M 62 0 L 62 18 M 80 0 L 80 18" strokeWidth={15} /><path d="M 19 0 L 84 0 M 62 0 L 62 18 M 80 0 L 80 18" stroke="#c0c7d4" strokeWidth={9} /></g>}
      {objects > 5 && <ellipse cx={1546} cy={682} rx={34} ry={12} fill="#ffd23f" />}
    </G>
  </g>
);

// ================================================================== 4 · CURVE: the bell-curve hill with four doors
export const cx = (iq: number) => 232 + (iq - 55) * 13.04;
const HILL = 470;
export const cy = (iq: number) => FEET - 26 - HILL * Math.exp(-((iq - 100) ** 2) / 450);
export const DOORS = [{ iq: 70, c: LV.a }, { iq: 100, c: LV.b }, { iq: 130, c: LV.c }, { iq: 160, c: LV.d }] as const;
const DW = 136;
const DH = 226;
const hill = Array.from({ length: 101 }, (_, i) => { const iq = 20 + i * 1.75; return `${i ? "L" : "M"} ${cx(iq).toFixed(1)} ${cy(iq).toFixed(1)}`; }).join(" ");
const curveNeon = [
  ...DOORS.map((d, i) => rectProp(`door${d.iq}`, cx(d.iq) - DW / 2 - 22, cy(d.iq) - DH - 16, DW + 44, DH + 8, 14, [NEO.orange, NEO.cyan, NEO.blue, NEO.purple][i])),
  pathProp("curve-line", hill, [cx(20), cy(100), cx(195) - cx(20), HILL], 2700, NEO.gold),
];
export const doorRect = (i: number): Fr => ({ x: cx(DOORS[i].iq) - DW / 2, y: cy(DOORS[i].iq) - DH, w: DW, h: DH });
/** sky = opacity of the sun and the right cloud (0 when a card hangs there) */
export const Curve: React.FC<Now & { readonly lit?: readonly number[]; readonly sky?: number }> = ({ now, lit = [1, 1, 1, 1], sky = 1 }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={1300} fill="#bfe8ff" />
      <circle cx={1640} cy={170} r={74} fill="#ffe27a" {...O} strokeWidth={2.6} opacity={sky} />
      {[[330, 170, 1], [1240, 130, 0.8]].map(([x, y, s]) => <path key={x} opacity={x > 1000 ? sky : 1} transform={`translate(${x + 14 * Math.sin(now * 0.3 + x)} ${y}) scale(${s})`} d="M -110 34 Q -130 -14 -74 -18 Q -50 -66 6 -46 Q 60 -68 78 -16 Q 128 -12 112 34 Z" fill="#ffffff" {...O} strokeWidth={2.6} />)}
      <path d={`${hill} L ${cx(190)} 1200 L ${cx(40)} 1200 Z`} fill="#8edb9a" {...O} strokeWidth={3} />
      <path d={`${hill} L ${cx(190)} 1200 L ${cx(40)} 1200 Z`} transform="translate(0 74)" fill="#79cc88" />
    </L>
    <NeonGroup props={curveNeon} />
    <G>
      {DOORS.map((d, i) => {
        const x = cx(d.iq);
        const y = cy(d.iq);
        return (
          <g key={d.iq} opacity={0.35 + 0.65 * lit[i]}>
            <rect x={x - DW / 2 - 12} y={y - DH - 12} width={DW + 24} height={DH + 34} rx={10} fill="#fffaf0" />
            <rect x={x - DW / 2} y={y - DH} width={DW} height={DH + 22} rx={6} fill={d.c} />
            <circle cx={x} cy={y - DH + 74} r={55} fill="#ffffff" />
            <T x={x} y={y - DH + 91} t={String(d.iq)} size={d.iq > 99 ? 48 : 56} c={PAL.navy} />
            <circle cx={x + DW / 2 - 20} cy={y - 74} r={9} fill={PAL.mustard} />
          </g>
        );
      })}
    </G>
  </g>
);

// ================================================================== 5 · WORKBENCH: working memory (small bench | the average four)
export const CUBE = ["#ffb52e", "#4d92f0", "#4fc07f", "#a06bf0", "#ff7f6e"] as const;
export const Cube: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly n: number; readonly rot?: number }> = ({ x, y, s = 96, n, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}><rect x={-s / 2} y={-s} width={s} height={s} rx={12} fill={CUBE[n % 5]} /><path d={`M ${-s * 0.3} ${-s * 0.78} L ${s * 0.05} ${-s * 0.78}`} stroke="#ffffff" strokeWidth={9} /></g>
);
export const BenchW: React.FC<{ readonly x: number; readonly w: number; readonly y?: number }> = ({ x, w, y = 640 }) => (
  <G>
    <path d={`M ${x - w / 2 + 34} ${y + 34} L ${x - w / 2 + 34} ${FEET - 4} M ${x + w / 2 - 34} ${y + 34} L ${x + w / 2 - 34} ${FEET - 4}`} strokeWidth={30} />
    <path d={`M ${x - w / 2 + 34} ${y + 34} L ${x - w / 2 + 34} ${FEET - 4} M ${x + w / 2 - 34} ${y + 34} L ${x + w / 2 - 34} ${FEET - 4}`} stroke="#c98b5c" strokeWidth={24} />
    <rect x={x - w / 2} y={y} width={w} height={36} rx={9} fill="#e0a468" />
  </G>
);
export const SHOP = { small: 300, big: 1450, ethan: 800, flow: { x: 1450, y: 262, w: 560, h: 315 } } as const;
const shopNeon = [frNeon("shop-flow", SHOP.flow, NEO.orange), rectProp("shop-board", 116, 116, 368, 252, 22, NEO.cyan)];
export const Workshop: React.FC<Now & { readonly slip?: number }> = ({ now, slip = 1 }) => (
  <g>
    <Room w={1920} wall="#ffe0b8" floor="#a9c8e8" />
    <NeonGroup props={shopNeon} />
    <G>
      <rect x={134} y={134} width={332} height={216} rx={14} fill="#7fc4b8" />
      <g transform="translate(216 238)"><rect x={-10} y={-34} width={20} height={106} rx={7} fill="#c98b5c" /><path d="M -44 -62 L 40 -62 Q 58 -54 40 -30 L -44 -30 Z" fill="#c0c7d4" /></g>
      <g transform="translate(330 240)"><path d="M -24 -66 L 24 -66 L 14 72 L -14 72 Z" fill="#c0c7d4" /><rect x={-20} y={-76} width={40} height={52} rx={10} fill="#ff7f6e" /></g>
      <g transform="translate(410 240)"><circle cy={-40} r={24} fill="none" strokeWidth={17} /><circle cy={-40} r={24} fill="none" stroke="#c0c7d4" strokeWidth={11} /><rect x={-10} y={-18} width={20} height={92} rx={8} fill="#c0c7d4" /></g>
    </G>
    <Fl now={now} n={13} f={SHOP.flow} />
    <BenchW x={SHOP.small} w={270} />
    <BenchW x={SHOP.big} w={560} />
    <G>
      <Cube x={246} y={640} n={0} /><Cube x={352} y={640} n={1} />
      <Cube x={482 + 8 * Math.sin(now * 4)} y={640 + 158 * slip} n={2} rot={24 * slip} />
      {[0, 1, 2, 3].map((i) => <Cube key={i} x={SHOP.big - 186 + i * 124} y={640} n={i} />)}
    </G>
  </g>
);

// ================================================================== 6 · OFFICE: the brick wall between Ethan and one form
export const OFFICE = { ethan: 420, wall: 1010, flow: { x: 1500, y: 262, w: 520, h: 293 } } as const;
const officeNeon = [frNeon("office-flow", OFFICE.flow, NEO.pink), rectProp("office-queue", 44, 96, 232, 146, 20, NEO.orange)];
export const Office: React.FC<Now & { readonly wall?: number }> = ({ now, wall = 1 }) => (
  <g>
    <Room w={1920} wall="#d5ecff" floor="#f0c9a0" />
    <NeonGroup props={officeNeon} />
    <G>
      <rect x={60} y={112} width={200} height={114} rx={14} fill="#2b3566" /><T x={160} y={190} t="B 47" size={62} c="#ffd23f" />
      <rect x={1290} y={640} width={520} height={FEET - 644} rx={8} fill="#7fb7e8" /><rect x={1266} y={612} width={568} height={34} rx={10} fill="#fffaf0" />
      <rect x={1420} y={700} width={260} height={90} rx={12} fill="#ffffff" /><T x={1550} y={760} t="FORMS" size={48} c={PAL.navy} />
    </G>
    <Fl now={now} n={15} f={OFFICE.flow} />
    {wall > 0.01 && (
      <L kind="props">
        <g {...O} strokeWidth={2.6}>
          {Array.from({ length: Math.round(12 * wall) }, (_, r) => Array.from({ length: 3 }, (_, c) => {
            const y = FEET - 58 * (r + 1);
            const off = r % 2 ? 52 : 0;
            return <rect key={`${r}${c}`} x={OFFICE.wall - 160 + c * 106 - (c === 0 ? 0 : 52 - off)} y={y} width={c === 0 ? 54 + off : c === 1 ? 106 : 160 - off + 0} height={58} fill={(r + c) % 3 ? "#e0694f" : "#ef8468"} />;
          }))}
        </g>
      </L>
    )}
  </g>
);
/** a pile of forms (origin = middle of the bottom edge) */
export const Forms: React.FC<{ readonly n?: number }> = ({ n = 5 }) => (
  <g {...O} strokeWidth={2.4}>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${(i % 2 ? 7 : -6)} ${-i * 17})`}><rect x={-74} y={-17} width={148} height={17} rx={3} fill={i % 2 ? "#ffffff" : "#eaf1ff"} /></g>)}</g>
);

// ================================================================== 7 · COFFEE SHOP: a world that fits
export const CAFE = { ethan: 620, barista: 1090, flow: { x: 1570, y: 262, w: 480, h: 270 } } as const;
const cafeNeon = [frNeon("cafe-flow", CAFE.flow, NEO.gold), rectProp("cafe-menu", 96, 96, 372, 366, 24, NEO.cyan)];
export const Cafe: React.FC<Now> = ({ now }) => (
  <g>
    <Room w={1920} wall="#c9efd2" floor="#e6b07c" />
    <NeonGroup props={cafeNeon} />
    <G>
      <rect x={114} y={114} width={336} height={330} rx={16} fill="#2f6b55" /><T x={282} y={174} t="12 DRINKS" size={44} c="#ffe27a" />
      {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`translate(${168 + (i % 4) * 76} ${226 + Math.floor(i / 4) * 76})`}><path d="M -20 -18 L 20 -18 L 15 20 L -15 20 Z" fill={CUBE[i % 5]} /></g>)}
    </G>
    <Fl now={now} n={23} f={CAFE.flow} />
  </g>
);
export const CafeCounter: React.FC = () => (
  <G>
    <rect x={900} y={664} width={860} height={FEET - 668} rx={8} fill="#ffb98a" /><rect x={876} y={636} width={908} height={32} rx={10} fill="#fffaf0" />
    {[1010, 1190, 1370, 1550, 1700].map((x) => <path key={x} d={`M ${x} 690 L ${x} ${FEET - 16}`} stroke="#e08f5e" strokeWidth={6} />)}
    <rect x={1440} y={476} width={210} height={160} rx={14} fill="#c0c7d4" /><rect x={1470} y={506} width={150} height={44} rx={8} fill="#2b3566" /><path d="M 1510 550 L 1510 580 M 1580 550 L 1580 580" strokeWidth={12} />
  </G>
);

// ================================================================== 8 · PATTERN ROOM: one square missing + the dominoes
export const PAT = { ethan: 1130, flow: { x: 1560, y: 262, w: 520, h: 293 }, b: { x: 170, y: 120, s: 172, g: 20 } } as const;
const patNeon = [frNeon("pat-flow", PAT.flow, NEO.blue), rectProp("pat-board", 130, 80, 636, 636, 26, NEO.gold)];
const Cell: React.FC<{ readonly r: number; readonly c: number }> = ({ r, c }) => {
  const fill = [LV.c, "#ff7f6e", "#ffd23f"][r];
  return (
    <g {...O} strokeWidth={3}>
      {Array.from({ length: c + 1 }, (_, i) => {
        const x = (i - c / 2) * 46;
        return r === 0 ? <circle key={i} cx={x} r={20} fill={fill} /> : r === 1 ? <rect key={i} x={x - 19} y={-19} width={38} height={38} fill={fill} /> : <path key={i} d={`M ${x} -23 L ${x + 23} 18 L ${x - 23} 18 Z`} fill={fill} />;
      })}
    </g>
  );
};
export const PatternRoom: React.FC<Now & { readonly solved?: number }> = ({ now, solved = 0 }) => {
  const { x, y, s, g } = PAT.b;
  return (
    <g>
      <Room w={1920} wall="#cfe0ff" floor="#f5c98f" />
      <NeonGroup props={patNeon} />
      <G>
        <rect x={x - 22} y={y - 22} width={3 * s + 2 * g + 44} height={3 * s + 2 * g + 44} rx={20} fill="#fffaf0" />
        {Array.from({ length: 9 }, (_, i) => {
          const r = Math.floor(i / 3);
          const c = i % 3;
          const last = i === 8;
          return (
            <g key={i} transform={`translate(${x + c * (s + g) + s / 2} ${y + r * (s + g) + s / 2})`}>
              <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={12} fill={last ? "#fff2a8" : "#ffffff"} strokeDasharray={last && solved < 0.5 ? "16 12" : undefined} />
              {last && solved < 0.5 ? <T x={0} y={30} t="?" size={92} c={PAL.navy} /> : <Cell r={r} c={c} />}
            </g>
          );
        })}
      </G>
      <Fl now={now} n={29} f={PAT.flow} />
      <G>
        {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${1326 + i * 66} ${FEET - 4}) rotate(${Math.max(0, 40 - i * 12)})`}><rect x={-15} y={-168} width={30} height={168} rx={6} fill="#ffffff" /><circle cy={-126} r={5.5} fill={INK} /><circle cy={-46} r={5.5} fill={INK} /><path d="M -11 -84 L 11 -84" strokeWidth={4} /></g>)}
      </G>
    </g>
  );
};

// ================================================================== 9 · TAP LAB, Stanford 1990
export const TAP = { a: 420, b: 1120, table: 770, flow: { x: 1560, y: 270, w: 500, h: 281 } } as const;
const tapNeon = [frNeon("tap-flow", TAP.flow, NEO.pink), circleProp("tap-clock", 770, 186, 98, NEO.gold)];
export const TapLab: React.FC<Now> = ({ now }) => (
  <g>
    <Room w={1920} wall="#ffd9cc" floor="#a8bdf0" />
    <NeonGroup props={tapNeon} />
    <G><circle cx={770} cy={186} r={80} fill="#ffffff" /><path d={`M 770 186 L 770 134 M 770 186 L ${770 + 38 * Math.cos(now * 0.6)} ${186 + 38 * Math.sin(now * 0.6)}`} strokeWidth={9} /><circle cx={770} cy={186} r={8} fill={INK} /></G>
    <Fl now={now} n={33} f={TAP.flow} />
  </g>
);
export const TapTable: React.FC = () => (
  <G><rect x={556} y={668} width={428} height={30} rx={9} fill="#e0a468" /><path d={`M 600 698 L 600 ${FEET - 4} M 940 698 L 940 ${FEET - 4}`} strokeWidth={22} stroke="#a86f42" /></G>
);
export const Note: React.FC<{ readonly x: number; readonly y: number; readonly c: string; readonly s?: number }> = ({ x, y, c, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.8}><path d="M 16 -4 L 16 -74 L 60 -86 L 60 -18" fill="none" strokeWidth={9} /><ellipse cx={0} cy={0} rx={19} ry={14} fill={c} /><ellipse cx={44} cy={-14} rx={19} ry={14} fill={c} /></g>
);

// ================================================================== 10 · GAME NIGHT
export const GAME = { ethan: 300, table: 1090, flow: { x: 1590, y: 250, w: 460, h: 259 } } as const;
const gameNeon = [frNeon("game-flow", GAME.flow, NEO.cyan), pathProp("game-lamp", "M 984 58 L 1096 58 L 1200 168 L 880 168 Z", [880, 58, 320, 110], 740, NEO.orange)];
export const GameNight: React.FC<Now> = ({ now }) => (
  <g>
    <Room w={1920} wall="#e3d6ff" floor="#f0b48a" />
    <Glow x={1040} y={380} r={520} o={0.55} c="#fff4c4" />
    <NeonGroup props={gameNeon} />
    <G><path d="M 1040 -20 L 1040 76" strokeWidth={8} /><path d="M 992 76 L 1088 76 L 1164 150 L 916 150 Z" fill="#ff8a5c" /></G>
    <Fl now={now} n={35} f={GAME.flow} />
  </g>
);
export const GameTable: React.FC = () => (
  <G>
    <rect x={620} y={742} width={900} height={32} rx={10} fill="#c98b5c" /><path d={`M 700 774 L 700 ${FEET + 40} M 1440 774 L 1440 ${FEET + 40}`} strokeWidth={26} stroke="#8a5a35" />
    <path d="M 860 742 L 910 690 L 1240 690 L 1290 742 Z" fill="#8edb9a" />
    {[940, 1000, 1060, 1120, 1180].map((x, i) => <circle key={x} cx={x + 15} cy={716 + (i % 2 ? 8 : -6)} r={11} fill={CUBE[i]} />)}
    <rect x={1410} y={700} width={42} height={42} rx={8} fill="#ffffff" /><circle cx={1431} cy={721} r={5} fill={INK} /><rect x={1350} y={700} width={42} height={42} rx={8} fill="#ffffff" />{[1362, 1380].map((x) => <circle key={x} cx={x} cy={721} r={4.5} fill={INK} />)}
  </G>
);

// ================================================================== 11 · THE EDGE: IQ 160, where the ruler breaks
export const EDGE = { ethan: 330, flow: { x: 1560, y: 262, w: 520, h: 293 } } as const;
const edgeNeon = [frNeon("edge-flow", EDGE.flow, NEO.purple), rectProp("edge-ruler", 570, 616, 572, 146, 12, NEO.gold)];
export const Edge: React.FC<Now & { readonly crack?: number }> = ({ now, crack = 1 }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={1300} fill="#8f86ea" /><Glow x={700} y={300} r={760} o={0.65} c="#ffd3f2" />
      {Array.from({ length: 34 }, (_, i) => <circle key={i} cx={(i * 397) % 1900} cy={((i * 211) % 560) + 20} r={2.5 + (i % 3) * 1.4} fill="#fff6c9" opacity={0.6 + 0.4 * Math.sin(now * 2 + i)} />)}
      <rect x={-100} y={FEET} width={2120} height={300} fill="#5f54c4" /><rect x={-100} y={FEET - 14} width={2120} height={20} fill="#c9c2ff" {...O} strokeWidth={2.4} />
    </L>
    <NeonGroup props={edgeNeon} />
    <Fl now={now} n={38} f={EDGE.flow} />
    <G>
      <rect x={586} y={632} width={540} height={114} rx={6} fill="#ffd98a" />
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${612 + i * 50} 632 L ${612 + i * 50} ${i % 3 ? 662 : 682}`} strokeWidth={4} />)}
      {[[612, "70"], [762, "100"], [912, "130"], [1062, "160"]].map(([x, t]) => <T key={t} x={Number(x) + (t === "70" ? 14 : 0)} y={728} t={String(t)} size={38} c={PAL.navy} />)}
      {[[1168, 0, 12], [1236, 40, -20], [1306, -20, 34], [1382, 70, 60], [1456, 18, -42]].map(([x, d, r], i) => <g key={x} transform={`translate(${x + crack * i * 9} ${690 + d * crack + 6 * Math.sin(now * 2 + i)}) rotate(${r * crack})`}><path d="M -26 -54 L 22 -48 L 30 46 L -20 56 Z" fill="#ffd98a" /><path d="M -6 -50 L -4 -26" strokeWidth={4} /></g>)}
      <path d={`M 700 ${FEET - 10} L 740 746 M 1050 ${FEET - 10} L 1010 746`} strokeWidth={20} stroke="#4a4094" />
    </G>
  </g>
);

// ================================================================== 12 · VON NEUMANN's study
export const STUDY = { photo: { x: 330, y: 340, w: 330, h: 430 }, pc: { x: 1370, y: 330, w: 300, h: 420 }, desk: 900 } as const;
const studyNeon = [rectProp("study-photo", 138, 92, 384, 534, 20, NEO.gold), rectProp("study-pc", 1194, 88, 352, 524, 20, NEO.cyan)];
export const Study: React.FC<Now> = () => (
  <g>
    <Room w={1920} wall="#d9f0e2" floor="#b88ad0" />
    <NeonGroup props={studyNeon} />
    <Framed item={ARCHIVE.vonNeumann} {...STUDY.photo} p={1} t={0} label="JOHN VON NEUMANN" />
    <Framed item={ARCHIVE.iasMachine} {...STUDY.pc} p={1} t={0} label="JAMES POMERENE" />
    <G>
      <rect x={620} y={690} width={580} height={30} rx={9} fill="#b87842" /><rect x={650} y={720} width={150} height={FEET - 724} fill="#d99a5b" /><rect x={1020} y={720} width={150} height={FEET - 724} fill="#d99a5b" />
      <g transform="translate(920 690) scale(0.78 1)"><path d="M 0 -20 Q -70 -56 -170 -34 L -170 -6 L 170 -6 L 170 -34 Q 70 -56 0 -20 Z" fill="#ffffff" /><path d="M 0 -20 L 0 -6 M -150 -26 L -30 -30 M 30 -30 L 150 -26" strokeWidth={4} /></g>
      <path d="M 1110 690 L 1110 560" strokeWidth={10} /><path d="M 1040 566 Q 1050 500 1110 498 Q 1170 500 1180 566 Z" fill="#3f9d6b" /><rect x={1076} y={678} width={68} height={14} rx={6} fill="#e0b04a" />
    </G>
  </g>
);

// ================================================================== 13 · GALLERY of the three effects
export const GAL = { ross: 330, dunning: 960, flynn: 1590 } as const;
const galNeon = [NEO.orange, NEO.cyan, NEO.purple].map((c, i) => rectProp(`gal-${i}`, 330 + i * 630 - 262, 66, 524, 512, 30, c));
export const Gallery: React.FC<Now> = () => (
  <g>
    <Room w={1920} wall="#fff0d2" floor="#9fc9c4" />
    <L kind="bg">{["#ffd3ba", "#c8e6ff", "#e2d5ff"].map((c, i) => <rect key={c} x={330 + i * 630 - 244} y={84} width={488} height={476} rx={24} fill={c} {...O} strokeWidth={2.8} />)}</L>
    <NeonGroup props={galNeon} />
    <Framed item={ARCHIVE.ross} x={GAL.ross} y={258} w={232} h={290} p={1} t={0} label="LEE ROSS" />
    <Framed item={ARCHIVE.dunning} x={GAL.dunning} y={258} w={232} h={290} p={1} t={0} label="DAVID DUNNING" />
    <Framed item={ARCHIVE.flynn2001} x={GAL.flynn} y={258} w={262} h={290} p={1} t={0} label="JAMES FLYNN" />
    <G>
      {["FALSE CONSENSUS", "DUNNING-KRUGER", "FLYNN EFFECT"].map((t, i) => <g key={t}><rect x={330 + i * 630 - 214} y={466} width={428} height={76} rx={16} fill="#fffaf0" /><T x={330 + i * 630} y={518} t={t} size={40} c={PAL.navy} /></g>)}
    </G>
  </g>
);

// ================================================================== 14 · DESK: the two habits
export const DESK = { ethan: 620, flow: { x: 1500, y: 280, w: 600, h: 338 } } as const;
const deskNeon = [frNeon("desk-flow", DESK.flow, NEO.cyan), rectProp("desk-list", 96, 92, 330, 392, 22, NEO.orange)];
export const Desk: React.FC<Now> = ({ now }) => (
  <g>
    <Room w={1920} wall="#ffe4cf" floor="#8fc7ae" />
    <NeonGroup props={deskNeon} />
    <G>
      <rect x={114} y={110} width={294} height={356} rx={14} fill="#ffffff" /><T x={261} y={172} t="2 HABITS" size={46} c={PAL.navy} />
      {[["1", "#ffb52e"], ["2", "#4d92f0"]].map(([n, c], i) => <g key={n}><circle cx={176} cy={256 + i * 116} r={36} fill={c} /><T x={176} y={272 + i * 116} t={n} size={44} c="#ffffff" /><path d={`M 236 ${242 + i * 116} L 372 ${242 + i * 116} M 236 ${270 + i * 116} L 334 ${270 + i * 116}`} stroke="#b9c2d8" strokeWidth={11} /></g>)}
    </G>
    <Fl now={now} n={51} f={DESK.flow} />
  </g>
);
export const DeskTop: React.FC = () => (
  <>
    <G><rect x={520} y={700} width={760} height={32} rx={10} fill="#c98b5c" /><path d={`M 1230 732 L 1230 ${FEET - 4} M 900 732 L 900 ${FEET - 4}`} strokeWidth={24} stroke="#8a5a35" />
      <path d="M 810 700 L 830 684 L 1010 684 L 1026 700 Z" fill="#ffffff" /></G>
    <Mug x={1150} y={666} s={1.15} />
  </>
);
