import React from "react";
import { Eye } from "../GaneshRace/shapes";
import { ink } from "../GaneshRaceV2/theme";
import { OUT, Pt } from "../GaneshRace/theme";

// Front-facing cast for the style sample (bold outlines, flat fills, blush, big eyes). Feet at (0,0).
export interface FPose {
  readonly open: number; // eyelids
  readonly look: Pt;
  readonly talk: number; // 0 closed → 1 wide open
  readonly mood: "happy" | "worried" | "grin" | "determined";
  readonly armL: number; // degrees, 0 = hanging, + = raised outward
  readonly armR: number;
  readonly chin?: boolean; // right hand / hoof / paw up at the chin
  readonly hop: number;
  readonly tilt: number;
  readonly squash: number; // breathing / bounce squash
}
export const FBASE: FPose = { open: 1, look: [0, 0], talk: 0, mood: "happy", armL: 10, armR: 10, hop: 0, tilt: 0, squash: 0 };

const C = {
  hen: "#ee3f36",
  henDark: "#c92a24",
  belly: "#ffe3c4",
  scallop: "#f4c49a",
  comb: "#ff3d6e",
  beak: "#ffc928",
  beakDark: "#f0a400",
  mouth: "#c8233f",
  tongue: "#ff6f86",
  leg: "#ffb52e",
  collar: "#2f6fe0",
  gold: "#ffcf3a",
  pig: "#ffadc0",
  pigDark: "#f18aa3",
  snout: "#ff8fa8",
  hoof: "#7a3d2e",
  denim: "#2f6fe0",
  denimDark: "#2457b8",
  cat: "#ff9a3c",
  catDark: "#e6771c",
  catBelly: "#ffe2bd",
  blush: "#ff7d86",
};

// Thin outline in a deeper shade of the fill (instead of a bold dark line)
const thin = (n: number) => Math.max(1.5, Math.round(n * 0.45 * 10) / 10);
const Limb: React.FC<{ readonly pts: Pt[]; readonly w: number; readonly color: string; readonly o?: number }> = ({ pts, w, color, o = 5 }) => {
  const [a, b, c] = pts;
  const d = c ? `M${a[0]} ${a[1]} Q${b[0]} ${b[1]} ${c[0]} ${c[1]}` : `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`;
  return (
    <>
      <path d={d} stroke={ink(color)} strokeWidth={w + thin(o) * 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={d} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  );
};

const rad = (d: number) => (d * Math.PI) / 180;
const hand = (sh: Pt, len: number, a: number, side: number): Pt => [sh[0] + side * Math.sin(rad(a)) * len, sh[1] + Math.cos(rad(a)) * len];

// Worried brows tilt up in the middle; happy ones arch; determined ones angle down in the middle
const Brows: React.FC<{ readonly l: Pt; readonly r: Pt; readonly w: number; readonly mood: FPose["mood"] }> = ({ l, r, w, mood }) => {
  const s = mood === "worried" ? 9 : mood === "determined" ? -8 : 0;
  const arch = mood === "happy" || mood === "grin" ? 7 : 2;
  return (
    <g stroke={OUT} strokeWidth={4.5} strokeLinecap="round" fill="none">
      <path d={`M${l[0] - w} ${l[1] + s} Q${l[0]} ${l[1] - arch - Math.abs(s) * 0.3} ${l[0] + w} ${l[1] - s}`} />
      <path d={`M${r[0] - w} ${r[1] - s} Q${r[0]} ${r[1] - arch - Math.abs(s) * 0.3} ${r[0] + w} ${r[1] + s}`} />
    </g>
  );
};

const Lashes: React.FC<{ readonly x: number; readonly y: number; readonly side: number }> = ({ x, y, side }) => (
  <path d={`M${x + side * 26} ${y - 22} l${side * 12} -10 M${x + side * 30} ${y - 10} l${side * 14} -4`} stroke={OUT} strokeWidth={5} strokeLinecap="round" />
);

// A mouth that frowns, smiles or opens to talk
const Mouth: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly p: FPose }> = ({ x, y, w, p }) => {
  const open = Math.max(p.talk, p.mood === "grin" ? 0.7 : 0);
  if (open > 0.05) {
    const h = w * 0.9 * open;
    return (
      <g>
        <path d={`M${x - w} ${y} Q${x} ${y + 6} ${x + w} ${y} Q${x + w * 0.7} ${y + h + 8} ${x} ${y + h + 8} Q${x - w * 0.7} ${y + h + 8} ${x - w} ${y}Z`} fill={C.mouth} stroke={ink(C.mouth)} strokeWidth={2.2} strokeLinejoin="round" />
        {h > 10 && <ellipse cx={x} cy={y + h * 0.85} rx={w * 0.5} ry={h * 0.3} fill={C.tongue} />}
      </g>
    );
  }
  if (p.mood === "worried") return <path d={`M${x - w * 0.6} ${y + 8} Q${x} ${y - 6} ${x + w * 0.6} ${y + 8}`} stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />;
  return <path d={`M${x - w * 0.75} ${y - 4} Q${x} ${y + w * 0.6} ${x + w * 0.75} ${y - 4}`} stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />;
};

// A golden wheat bundle (stems + many grains), origin at the grip
export const WheatBundle: React.FC<{ readonly s?: number; readonly sway?: number }> = ({ s = 1, sway = 0 }) => (
  <g transform={`scale(${s})`}>
    {[-40, -28, -16, -4, 8, 20, 32, 44].map((a, i) => {
      const ang = a + sway * (1 + (i % 3) * 0.3);
      const len = 190 + (i % 3) * 20;
      return (
        <g key={i} transform={`rotate(${ang})`}>
          <path d={`M0 30 L0 ${-len + 60}`} stroke={ink("#7cb342")} strokeWidth={7.5} strokeLinecap="round" />
          <path d={`M0 30 L0 ${-len + 60}`} stroke="#7cb342" strokeWidth={5} strokeLinecap="round" />
          {new Array(7).fill(true).map((_, k) => {
            const y = -len + 60 - k * 17;
            return (
              <g key={k}>
                <ellipse cx={-9} cy={y} rx={8} ry={14} transform={`rotate(-28 -9 ${y})`} fill="#f7c536" stroke={ink("#f7c536")} strokeWidth={1.6} />
                <ellipse cx={9} cy={y - 8} rx={8} ry={14} transform={`rotate(28 9 ${y - 8})`} fill="#f7c536" stroke={ink("#f7c536")} strokeWidth={1.6} />
              </g>
            );
          })}
          <path d={`M0 ${-len - 60} l0 -26`} stroke={ink("#f7c536")} strokeWidth={2} strokeLinecap="round" />
        </g>
      );
    })}
    <path d="M-22 18 Q0 30 22 18 L18 40 Q0 48 -18 40Z" fill="#7cb342" stroke={ink("#7cb342")} strokeWidth={2.2} strokeLinejoin="round" />
  </g>
);

// ---------------------------------------------------------------- the hen (~560 px tall), front view
export const HenFront: React.FC<{ readonly t: number; readonly p: FPose; readonly holdR?: React.ReactNode }> = ({ t, p, holdR }) => {
  const breathe = 1 + Math.sin(t * 2.4) * 0.012 + p.squash;
  const wingL: Pt = [-150, -250];
  const wingR: Pt = [150, -250];
  const tipR = hand(wingR, 120, p.armR, 1);
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      {/* legs + feet */}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <Limb pts={[[sd * 48, -70], [sd * 58, 0]]} w={18} color={C.leg} o={6} />
          <g transform={`translate(${sd * 60} 0)`} stroke={ink(C.leg)} strokeWidth={11} strokeLinecap="round">
            <path d={`M0 0 L${sd * 44} 6 M0 0 L${sd * 10} 14 M0 0 L${-sd * 30} 8`} />
            <path d={`M0 0 L${sd * 44} 6 M0 0 L${sd * 10} 14 M0 0 L${-sd * 30} 8`} stroke={C.leg} strokeWidth={8} />
          </g>
        </g>
      ))}
      <g transform={`translate(0 -60) scale(${1 / breathe} ${breathe}) translate(0 60)`}>
        {/* left wing (behind) */}
        <g transform={`translate(${wingL[0]} ${wingL[1]}) rotate(${p.armL})`}>
          <path d="M10 -20 C-60 -10 -110 40 -100 110 C-80 100 -60 110 -50 130 C-30 110 -10 115 10 120 C20 70 30 20 10 -20Z" fill={C.hen} stroke={ink(C.hen)} strokeWidth={3.1} strokeLinejoin="round" />
          <path d="M-60 100 Q-55 80 -40 70 M-30 115 Q-25 95 -10 85" stroke={C.henDark} strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
        {/* body */}
        <ellipse cx={0} cy={-200} rx={178} ry={168} fill={C.hen} stroke={ink(C.hen)} strokeWidth={3.6} />
        <ellipse cx={12} cy={-158} rx={118} ry={112} fill={C.belly} />
        {[0, 1, 2].map((r) =>
          [-1, 0, 1].map((c) => <path key={`${r}${c}`} d={`M${12 + c * 46 - 20 + (r % 2) * 22} ${-200 + r * 40} q20 18 40 0`} stroke={C.scallop} strokeWidth={6} fill="none" strokeLinecap="round" />),
        )}
        {/* head */}
        <g transform={`rotate(${p.tilt} 0 -330)`}>
          <g>
            <circle cx={-34} cy={-545} r={30} fill={C.comb} stroke={ink(C.comb)} strokeWidth={3.1} />
            <circle cx={8} cy={-565} r={34} fill={C.comb} stroke={ink(C.comb)} strokeWidth={3.1} />
            <circle cx={50} cy={-540} r={28} fill={C.comb} stroke={ink(C.comb)} strokeWidth={3.1} />
          </g>
          <circle cx={6} cy={-420} r={132} fill={C.hen} stroke={ink(C.hen)} strokeWidth={3.6} />
          <circle cx={-82} cy={-372} r={28} fill={C.blush} opacity={0.75} />
          <circle cx={96} cy={-372} r={28} fill={C.blush} opacity={0.75} />
          <Eye x={-42} y={-432} r={32} open={p.open} look={p.look} />
          <Eye x={56} y={-432} r={32} open={p.open} look={p.look} />
          {p.open > 0.3 && (
            <>
              <Lashes x={-42} y={-432} side={-1} />
              <Lashes x={56} y={-432} side={1} />
            </>
          )}
          <Brows l={[-42, -486]} r={[56, -486]} w={22} mood={p.mood} />
          {/* beak: the lower half opens to talk */}
          <path d={`M-30 -378 Q8 -366 46 -378 Q${36} ${-340 + p.talk * 34} 8 ${-334 + p.talk * 40} Q${-20} ${-340 + p.talk * 34} -30 -378Z`} fill={p.talk > 0.05 || p.mood === "grin" ? C.mouth : C.beakDark} stroke={ink(p.talk > 0.05 || p.mood === "grin" ? C.mouth : C.beakDark)} strokeWidth={2.7} strokeLinejoin="round" />
          {(p.talk > 0.15 || p.mood === "grin") && <ellipse cx={8} cy={-352 + p.talk * 16} rx={18} ry={8 + p.talk * 6} fill={C.tongue} />}
          <path d="M-38 -392 Q8 -420 54 -392 L10 -366Z" fill={C.beak} stroke={ink(C.beak)} strokeWidth={2.7} strokeLinejoin="round" />
          <path d={`M-2 ${-332 + p.talk * 40} q-6 34 12 38 q16 -8 6 -38Z`} fill={C.comb} stroke={ink(C.comb)} strokeWidth={2.7} />
        </g>
        {/* collar */}
        <path d="M-118 -305 Q8 -262 132 -305 L128 -278 Q8 -232 -114 -278Z" fill={C.collar} stroke={ink(C.collar)} strokeWidth={2.7} strokeLinejoin="round" />
        <circle cx={8} cy={-258} r={16} fill={C.gold} stroke={ink(C.gold)} strokeWidth={2.2} />
        {/* right wing (front) */}
        <g transform={`translate(${wingR[0]} ${wingR[1]}) rotate(${-p.armR})`}>
          <path d="M-10 -20 C60 -10 110 40 100 110 C80 100 60 110 50 130 C30 110 10 115 -10 120 C-20 70 -30 20 -10 -20Z" fill={C.hen} stroke={ink(C.hen)} strokeWidth={3.1} strokeLinejoin="round" />
          <path d="M60 100 Q55 80 40 70 M30 115 Q25 95 10 85" stroke={C.henDark} strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
        {holdR && <g transform={`translate(${tipR[0]} ${tipR[1]})`}>{holdR}</g>}
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- the pig (~420 px tall), front view
export const PigFront: React.FC<{ readonly t: number; readonly p: FPose }> = ({ t, p }) => {
  const shL: Pt = [-86, -190];
  const shR: Pt = [86, -190];
  const hL = hand(shL, 92, p.armL, -1);
  const hR: Pt = p.chin ? [40 + Math.sin(t * 7) * 3, -228] : hand(shR, 92, p.armR, 1);
  const elbowR: Pt = p.chin ? [118, -150] : [(shR[0] + hR[0]) / 2 + 14, (shR[1] + hR[1]) / 2 + 8];
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      {/* curly tail */}
      <path d={`M-96 -110 c-30 -6 -36 -36 -14 -40 c18 -2 14 26 -8 ${22 + Math.sin(t * 5) * 3}`} stroke={ink(C.pig)} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M-96 -110 c-30 -6 -36 -36 -14 -40 c18 -2 14 26 -8 ${22 + Math.sin(t * 5) * 3}`} stroke={C.pig} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* legs in overalls + hooves */}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <rect x={sd > 0 ? 8 : -78} y={-80} width={70} height={74} rx={14} fill={C.denim} stroke={ink(C.denim)} strokeWidth={3.1} />
          <ellipse cx={sd * 44} cy={-6} rx={40} ry={18} fill={C.hoof} stroke={ink(C.hoof)} strokeWidth={2.7} />
        </g>
      ))}
      {/* body + overalls */}
      <ellipse cx={0} cy={-150} rx={104} ry={102} fill={C.pig} stroke={ink(C.pig)} strokeWidth={3.6} />
      <path d="M-102 -140 Q-104 -50 -60 -48 L60 -48 Q104 -50 102 -140 Q50 -120 0 -122 Q-50 -120 -102 -140Z" fill={C.denim} stroke={ink(C.denim)} strokeWidth={3.1} strokeLinejoin="round" />
      <path d="M-52 -128 L-52 -200 L52 -200 L52 -128" fill={C.denim} stroke={ink(C.denim)} strokeWidth={3.1} strokeLinejoin="round" />
      <path d="M-50 -196 L-78 -236 M50 -196 L76 -238" stroke={C.denimDark} strokeWidth={14} strokeLinecap="round" />
      <circle cx={-36} cy={-186} r={10} fill={C.gold} stroke={ink(C.gold)} strokeWidth={1.8} />
      <circle cx={36} cy={-186} r={10} fill={C.gold} stroke={ink(C.gold)} strokeWidth={1.8} />
      <rect x={-26} y={-170} width={52} height={36} rx={6} fill={C.denimDark} stroke={ink(C.denimDark)} strokeWidth={1.8} />
      {/* left arm */}
      <Limb pts={[shL, [(shL[0] + hL[0]) / 2 - 14, (shL[1] + hL[1]) / 2 + 8], hL]} w={36} color={C.pig} o={7} />
      <circle cx={hL[0]} cy={hL[1]} r={20} fill={C.hoof} stroke={ink(C.hoof)} strokeWidth={2.7} />
      {/* head */}
      <g transform={`rotate(${p.tilt} 0 -250)`}>
        <path d="M-70 -390 L-128 -440 L-112 -340Z" fill={C.pig} stroke={ink(C.pig)} strokeWidth={3.1} strokeLinejoin="round" />
        <path d="M-82 -384 L-114 -414 L-106 -356Z" fill={C.pigDark} />
        <path d="M70 -390 L128 -440 L112 -340Z" fill={C.pig} stroke={ink(C.pig)} strokeWidth={3.1} strokeLinejoin="round" />
        <path d="M82 -384 L114 -414 L106 -356Z" fill={C.pigDark} />
        <circle cx={0} cy={-320} r={118} fill={C.pig} stroke={ink(C.pig)} strokeWidth={3.6} />
        <circle cx={-76} cy={-290} r={22} fill={C.blush} opacity={0.6} />
        <circle cx={76} cy={-290} r={22} fill={C.blush} opacity={0.6} />
        <Eye x={-42} y={-350} r={26} open={p.open} look={p.look} />
        <Eye x={42} y={-350} r={26} open={p.open} look={p.look} />
        <Brows l={[-42, -398]} r={[42, -398]} w={20} mood={p.mood} />
        <ellipse cx={0} cy={-292} rx={52} ry={38} fill={C.snout} stroke={ink(C.snout)} strokeWidth={3.1} />
        <ellipse cx={-16} cy={-292} rx={8} ry={13} fill="#a8475e" />
        <ellipse cx={16} cy={-292} rx={8} ry={13} fill="#a8475e" />
        <Mouth x={0} y={-238} w={18} p={p} />
      </g>
      {/* right arm (may rest at the chin) */}
      <Limb pts={[shR, elbowR, hR]} w={36} color={C.pig} o={7} />
      <circle cx={hR[0]} cy={hR[1]} r={20} fill={C.hoof} stroke={ink(C.hoof)} strokeWidth={2.7} />
    </g>
  );
};

// ---------------------------------------------------------------- the cat (~410 px tall), front view
export const CatFront: React.FC<{ readonly t: number; readonly p: FPose }> = ({ t, p }) => {
  const shL: Pt = [-66, -180];
  const shR: Pt = [66, -180];
  const hL = hand(shL, 84, p.armL, -1);
  const hR: Pt = p.chin ? [22 + Math.sin(t * 7 + 1) * 3, -224] : hand(shR, 84, p.armR, 1);
  const elbowR: Pt = p.chin ? [96, -140] : [(shR[0] + hR[0]) / 2 + 12, (shR[1] + hR[1]) / 2 + 8];
  const sw = Math.sin(t * 2.6) * 10;
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      {/* tail */}
      <path d={`M70 -60 C150 -40 170 -140 ${130 + sw} -190 C${110 + sw} -215 ${90 + sw} -200 ${96 + sw} -180`} stroke={ink(C.cat)} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d={`M70 -60 C150 -40 170 -140 ${130 + sw} -190 C${110 + sw} -215 ${90 + sw} -200 ${96 + sw} -180`} stroke={C.cat} strokeWidth={18} fill="none" strokeLinecap="round" />
      {/* legs + paws */}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <Limb pts={[[sd * 34, -80], [sd * 40, -10]]} w={40} color={C.cat} o={7} />
          <ellipse cx={sd * 42} cy={-8} rx={34} ry={18} fill={C.catBelly} stroke={ink(C.catBelly)} strokeWidth={2.7} />
        </g>
      ))}
      <ellipse cx={0} cy={-140} rx={84} ry={100} fill={C.cat} stroke={ink(C.cat)} strokeWidth={3.6} />
      <ellipse cx={0} cy={-120} rx={52} ry={70} fill={C.catBelly} />
      <path d="M-80 -170 q22 6 28 -6 M-84 -130 q22 6 30 -6 M80 -170 q-22 6 -28 -6 M84 -130 q-22 6 -30 -6" stroke={C.catDark} strokeWidth={8} fill="none" strokeLinecap="round" />
      <Limb pts={[shL, [(shL[0] + hL[0]) / 2 - 12, (shL[1] + hL[1]) / 2 + 8], hL]} w={32} color={C.cat} o={7} />
      <circle cx={hL[0]} cy={hL[1]} r={18} fill={C.catBelly} stroke={ink(C.catBelly)} strokeWidth={2.7} />
      {/* head */}
      <g transform={`rotate(${p.tilt} 0 -250)`}>
        <path d="M-92 -320 L-96 -430 L-26 -372Z" fill={C.cat} stroke={ink(C.cat)} strokeWidth={3.1} strokeLinejoin="round" />
        <path d="M-80 -336 L-84 -404 L-42 -370Z" fill="#ffb3c1" />
        <path d="M92 -320 L96 -430 L26 -372Z" fill={C.cat} stroke={ink(C.cat)} strokeWidth={3.1} strokeLinejoin="round" />
        <path d="M80 -336 L84 -404 L42 -370Z" fill="#ffb3c1" />
        <ellipse cx={0} cy={-300} rx={118} ry={100} fill={C.cat} stroke={ink(C.cat)} strokeWidth={3.6} />
        <path d="M-18 -398 l3 22 M0 -402 l0 24 M18 -398 l-3 22" stroke={C.catDark} strokeWidth={8} strokeLinecap="round" />
        <circle cx={-74} cy={-262} r={20} fill={C.blush} opacity={0.55} />
        <circle cx={74} cy={-262} r={20} fill={C.blush} opacity={0.55} />
        <Eye x={-40} y={-312} r={27} open={p.open} look={p.look} />
        <Eye x={40} y={-312} r={27} open={p.open} look={p.look} />
        <Brows l={[-40, -362]} r={[40, -362]} w={18} mood={p.mood} />
        <path d="M-12 -272 L12 -272 L0 -258Z" fill="#ff7b9c" stroke={ink("#ff7b9c")} strokeWidth={1.8} strokeLinejoin="round" />
        <path d="M-30 -262 L-104 -276 M-30 -250 L-102 -244 M30 -262 L104 -276 M30 -250 L102 -244" stroke={OUT} strokeWidth={3.5} strokeLinecap="round" />
        <Mouth x={0} y={-238} w={16} p={p} />
      </g>
      <Limb pts={[shR, elbowR, hR]} w={32} color={C.cat} o={7} />
      <circle cx={hR[0]} cy={hR[1]} r={18} fill={C.catBelly} stroke={ink(C.catBelly)} strokeWidth={2.7} />
    </g>
  );
};
