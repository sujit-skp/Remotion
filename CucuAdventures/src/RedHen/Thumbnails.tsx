import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { Sparkle } from "../GaneshRace/shapes";
import { LineCtx } from "./cast";
import { Defs, GoldSeed, Loaf, SeedHeap, Sheaf, Slice, Steam } from "./props";
import { Actors, Opts, stage } from "./stage";
import { FONT, K, OUT } from "./theme";
import { Name } from "./timing";
import { AppleTree, Barn, SPOT } from "./world";

// Four YouTube thumbnails, each in 16:9 (1920×1080) and 9:16 (1080×1920).
// Render at 8K:  npx remotion still Red-Hen-Thumb1-H <out.png> --scale=4 --frame=15
const T = 0.2; // a still moment: nobody is speaking

type Cast = [Name, number, number, Opts][];

// Sunburst background
export const Rays: React.FC<{ readonly w: number; readonly h: number; readonly a: string; readonly b: string; readonly cx: number; readonly cy: number }> = ({ w, h, a, b, cx, cy }) => (
  <g>
    <rect width={w} height={h} fill={a} />
    <g transform={`translate(${cx} ${cy})`}>
      {new Array(18).fill(true).map((_, i) => (
        <path key={i} transform={`rotate(${i * 20})`} d="M0 0 L-300 -3000 L300 -3000Z" fill={b} />
      ))}
    </g>
    <circle cx={cx} cy={cy} r={Math.max(w, h) * 0.75} fill="url(#thumbVignette)" />
  </g>
);

export const Meadow: React.FC<{ readonly w: number; readonly h: number; readonly y: number }> = ({ w, h, y }) => (
  <g>
    <path d={`M-20 ${y + 30} C${w * 0.3} ${y - 30} ${w * 0.7} ${y + 50} ${w + 20} ${y} L${w + 20} ${h + 20} L-20 ${h + 20}Z`} fill="#7fce55" stroke={OUT} strokeWidth={8} />
    <path d={`M-20 ${y + 110} C${w * 0.4} ${y + 70} ${w * 0.6} ${y + 140} ${w + 20} ${y + 100} L${w + 20} ${h + 20} L-20 ${h + 20}Z`} fill="#6cc04a" />
    {new Array(Math.ceil(w / 120)).fill(true).map((_, i) => {
      const x = 40 + i * 120 + (i % 2) * 30;
      const yy = y + 80 + (i % 3) * 40;
      return (
        <g key={i} transform={`translate(${x} ${yy})`}>
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} transform={`rotate(${r}) translate(0 -11)`} rx={8} ry={11} fill={["#ff6f91", "#ffffff", "#ffd23f", "#b388ff"][i % 4]} />
          ))}
          <circle r={7} fill="#ffe14d" />
        </g>
      );
    })}
  </g>
);

// Big outlined title text (SVG), with a drop shadow
export const Title: React.FC<{ readonly x: number; readonly y: number; readonly size: number; readonly text: string; readonly fill?: string; readonly rot?: number; readonly edge?: string }> = ({
  x,
  y,
  size,
  text,
  fill = "#ffffff",
  rot = 0,
  edge = OUT,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} fontFamily={FONT} fontWeight={800} fontSize={size} textAnchor="middle">
    <text y={size * 0.09} fill="rgba(59,36,23,0.55)" stroke="rgba(59,36,23,0.55)" strokeWidth={size * 0.2} strokeLinejoin="round">
      {text}
    </text>
    <text fill={fill} stroke={edge} strokeWidth={size * 0.15} strokeLinejoin="round" paintOrder="stroke">
      {text}
    </text>
  </g>
);

// A round comic speech bubble with a tail pointing down to (tx, ty)
const Shout: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly tx: number; readonly ty: number; readonly text: string; readonly size: number }> = ({ x, y, w, h, tx, ty, text, size }) => (
  <g>
    <path d={`M${x - w * 0.12} ${y + h * 0.35} L${tx} ${ty} L${x + w * 0.1} ${y + h * 0.4}Z`} fill="#fff" stroke={OUT} strokeWidth={12} strokeLinejoin="round" />
    <ellipse cx={x} cy={y} rx={w / 2} ry={h / 2} fill="#fff" stroke={OUT} strokeWidth={14} />
    <path d={`M${x - w * 0.11} ${y + h * 0.34} L${x + w * 0.09} ${y + h * 0.38}`} stroke="#fff" strokeWidth={16} />
    <Title x={x} y={y + size * 0.34} size={size} text={text} fill="#e8304f" rot={-4} />
  </g>
);

export const QMark: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly rot: number }> = ({ x, y, s, rot }) => <Title x={x} y={y} size={160 * s} text="?" fill="#ffd23f" rot={rot} />;

const Puff: React.FC<{ readonly x: number; readonly y: number; readonly r: number }> = ({ x, y, r }) => (
  <g>
    {[
      [0, 0, 1],
      [-0.8, 0.2, 0.75],
      [0.8, 0.15, 0.8],
      [-0.35, -0.55, 0.7],
      [0.4, -0.5, 0.72],
    ].map(([dx, dy, k], i) => (
      <circle key={i} cx={x + dx * r} cy={y + dy * r} r={r * k} fill="#ffffff" stroke="#e9e0d0" strokeWidth={6} />
    ))}
  </g>
);

export const Twinkles: React.FC<{ readonly pts: [number, number, number][] }> = ({ pts }) => (
  <>
    {pts.map(([x, y, s], i) => (
      <Sparkle key={i} x={x} y={y} s={s} rot={i * 25} />
    ))}
  </>
);

// Farm pieces for design 5: the film's own barn and apple tree, moved into the frame
const BarnAt: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) translate(-1900 -770)`}>
    <Barn t={T} />
  </g>
);
const TreeAt: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s / 1.1}) translate(${-SPOT.apple} -790)`}>
    <AppleTree t={T} />
  </g>
);
const FenceRow: React.FC<{ readonly x0: number; readonly x1: number; readonly y: number; readonly s: number }> = ({ x0, x1, y, s }) => {
  const n = Math.floor((x1 - x0) / (70 * s));
  return (
    <g>
      {new Array(n + 1).fill(true).map((_, i) => {
        const x = x0 + i * 70 * s;
        return <path key={i} d={`M${x - 11 * s} ${y} L${x - 11 * s} ${y - 120 * s} L${x} ${y - 136 * s} L${x + 11 * s} ${y - 120 * s} L${x + 11 * s} ${y}Z`} fill={K.wood} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />;
      })}
      {[0.72, 0.32].map((f) => (
        <g key={f}>
          <path d={`M${x0 - 20} ${y - 120 * s * f} L${x1 + 20} ${y - 120 * s * f}`} stroke={OUT} strokeWidth={22 * s} strokeLinecap="round" />
          <path d={`M${x0 - 20} ${y - 120 * s * f} L${x1 + 20} ${y - 120 * s * f}`} stroke={K.wood} strokeWidth={12 * s} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};
const CloudPuff: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#ffffff">
    <circle cx={-70} cy={6} r={40} />
    <circle cx={-20} cy={-18} r={56} />
    <circle cx={42} cy={-6} r={48} />
    <circle cx={88} cy={12} r={32} />
    <rect x={-100} y={0} width={210} height={36} rx={18} />
  </g>
);
// A woven basket overflowing with wheat
const WheatBasket: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-120, -50, 30, 100].map((dx, i) => (
      <g key={dx} transform={`translate(${dx} -40) rotate(${-50 + i * 30})`}>
        <Sheaf s={1.1} />
      </g>
    ))}
    <path d="M-230 -40 L230 -40 L190 120 L-190 120Z" fill="#c98a4b" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    {[0, 1, 2, 3].map((r) => (
      <path key={r} d={`M${-226 + r * 10} ${-4 + r * 32} L${226 - r * 10} ${-4 + r * 32}`} stroke="#a86d36" strokeWidth={8} />
    ))}
    {new Array(9).fill(true).map((_, i) => (
      <path key={i} d={`M${-200 + i * 50} -40 L${-170 + i * 43} 120`} stroke="#a86d36" strokeWidth={6} opacity={0.8} />
    ))}
    <rect x={-245} y={-60} width={490} height={34} rx={16} fill="#b97a45" stroke={OUT} strokeWidth={8} />
  </g>
);

const Tear: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -26 Q18 2 0 18 Q-18 2 0 -26Z" fill="#7fd3ff" stroke={OUT} strokeWidth={4} />
);
// The story's name, the thing parents actually search for — on every CTR-reworked design
const StoryName: React.FC<{ readonly x: number; readonly y: number; readonly size: number; readonly rot?: number; readonly lines?: 1 | 2 }> = ({ x, y, size, rot = -3, lines = 2 }) =>
  lines === 2 ? (
    <>
      <Title x={x} y={y} size={size} text="LITTLE RED" fill="#ffffff" edge="#b3261e" rot={rot} />
      <Title x={x} y={y + size * 1.08} size={size * 1.3} text="HEN" fill="#ff3b30" edge="#6e0f0a" rot={rot} />
    </>
  ) : (
    <Title x={x} y={y} size={size} text="THE LITTLE RED HEN" fill="#ffffff" edge="#b3261e" rot={rot} />
  );

// ---------------------------------------------------------------- the designs
const design = (n: number, w: number, h: number): React.ReactNode => {
  const v = h > w;
  const still: Opts = { open: 1, still: true };
  const cast = (list: Cast) => <Actors list={stage(T, list.map(([nm, x, y, o]) => [nm, x, y, { ...still, ...o }]))} t={T} />;

  // 1 — NOT ME!
  if (n === 1) {
    const shout: Opts = { face: -1, mouth: 0.9, expr: "grin", slant: -0.9, wide: 0.3, armR: 95, armL: -40, lookAt: "cam" };
    return (
      <>
        <Rays w={w} h={h} a="#ff8fb3" b="#ffaecb" cx={v ? 540 : 1300} cy={v ? 700 : 520} />
        <Meadow w={w} h={h} y={v ? 1000 : 880} />
        {v ? (
          <>
            {cast([
              ["MILO", 220, 1060, { ...shout, s: 1.45, face: 1 }],
              ["BENNY", 540, 1050, { ...shout, s: 1.55 }],
              ["DAISY", 870, 1060, { ...shout, s: 1.45 }],
              ["RUBY", 540, 1880, { s: 2.25, face: 1, expr: "sad", slant: 0, brow: 0.9, wide: 0.8, lookAt: [0.2, -1], armR: 70, holdR: <SeedHeap s={1.5} glow={1} /> }],
            ])}
            <Shout x={540} y={330} w={900} h={360} tx={380} ty={590} text="NOT ME!" size={190} />
          </>
        ) : (
          <>
            {cast([
              ["MILO", 1130, 1000, { ...shout, s: 1.95 }],
              ["BENNY", 1440, 990, { ...shout, s: 2.05 }],
              ["DAISY", 1760, 1000, { ...shout, s: 1.9 }],
              ["RUBY", 420, 1080, { s: 2.9, face: 1, expr: "sad", slant: 0, brow: 0.9, wide: 0.8, lookAt: [1, -0.2], armR: 70, holdR: <SeedHeap s={1.5} glow={1} /> }],
            ])}
            <Shout x={1430} y={250} w={900} h={350} tx={1240} ty={480} text="NOT ME!" size={190} />
          </>
        )}
      </>
    );
  }

  // 2 — WHO WILL HELP?
  if (n === 2) {
    const seed = (
      <g transform="translate(30 20)">
        <GoldSeed s={3.4} glow={1} rot={-10} />
      </g>
    );
    return (
      <>
        <Rays w={w} h={h} a="#4fb4f5" b="#7cc9fa" cx={v ? 540 : 1380} cy={v ? 1200 : 560} />
        <Meadow w={w} h={h} y={v ? 1560 : 900} />
        {v ? (
          <>
            {cast([
              ["PIP", 180, 1830, { s: 1.35, face: 1, lookAt: [0.6, -1], wide: 0.6 }],
              ["POPPY", 900, 1830, { s: 1.35, face: -1, lookAt: [0.6, -1], wide: 0.6 }],
              ["RUBY", 540, 1800, { s: 3.0, face: 1, lookAt: "cam", brow: 0.7, expr: "grin", armR: 55, holdR: seed }],
            ])}
            <Title x={540} y={300} size={200} text="WHO WILL" fill="#ffffff" rot={-3} />
            <Title x={540} y={520} size={230} text="HELP?" fill="#ffd23f" rot={-3} />
            <QMark x={140} y={900} s={1.1} rot={-15} />
            <QMark x={950} y={820} s={1.3} rot={14} />
            <Twinkles pts={[[300, 700, 1.2], [820, 1050, 1], [180, 1200, 0.8]]} />
          </>
        ) : (
          <>
            {cast([
              ["PIP", 1000, 1050, { s: 1.4, face: 1, lookAt: [0.8, -1], wide: 0.6 }],
              ["POPPY", 1760, 1050, { s: 1.4, face: -1, lookAt: [0.8, -1], wide: 0.6 }],
              ["RUBY", 1380, 1060, { s: 3.2, face: -1, lookAt: "cam", brow: 0.7, expr: "grin", armR: 55, holdR: seed }],
            ])}
            <Title x={520} y={400} size={210} text="WHO WILL" fill="#ffffff" rot={-4} />
            <Title x={520} y={650} size={260} text="HELP?" fill="#ffd23f" rot={-4} />
            <QMark x={1820} y={300} s={1.2} rot={14} />
            <QMark x={960} y={260} s={0.9} rot={-12} />
            <Twinkles pts={[[1100, 420, 1.3], [1700, 560, 1], [180, 860, 0.9]]} />
          </>
        )}
      </>
    );
  }

  // 3 — AH-CHOO!
  if (n === 3) {
    const shocked = (face: number): Opts => ({ face, flour: 0.9, wide: 1, expr: "o", brow: 1, lookAt: [-face * 0.2, -0.6] });
    return (
      <>
        <Rays w={w} h={h} a="#ffd36b" b="#ffe39a" cx={v ? 540 : 960} cy={v ? 900 : 420} />
        {/* the flour explosion */}
        {(v
          ? [
              [540, 820, 260],
              [230, 980, 170],
              [860, 960, 180],
              [380, 640, 150],
              [720, 620, 160],
            ]
          : [
              [960, 380, 230],
              [600, 470, 170],
              [1330, 460, 180],
              [760, 230, 140],
              [1180, 220, 150],
            ]
        ).map(([x, y, r], i) => (
          <Puff key={i} x={x} y={y} r={r} />
        ))}
        {v ? (
          <>
            {cast([
              ["BENNY", 540, 1620, { s: 2.8, face: 1, lean: 16, tilt: 22, open: 0.1, mouth: 1, expr: "grin", flour: 0.6, armL: -70, armR: 70 }],
              ["RUBY", 210, 1900, { ...shocked(1), s: 2.0 }],
              ["MILO", 880, 1900, { ...shocked(-1), s: 2.0 }],
            ])}
            <Title x={540} y={360} size={220} text="AH-" fill="#7fd3ff" rot={-6} />
            <Title x={560} y={560} size={240} text="CHOO!" fill="#7fd3ff" rot={-6} />
          </>
        ) : (
          <>
            {cast([
              ["BENNY", 960, 1140, { s: 3.0, face: 1, lean: 16, tilt: 22, open: 0.1, mouth: 1, expr: "grin", flour: 0.6, armL: -70, armR: 70 }],
              ["RUBY", 330, 1090, { ...shocked(1), s: 2.5 }],
              ["MILO", 1610, 1090, { ...shocked(-1), s: 2.6 }],
            ])}
            <Title x={960} y={300} size={250} text="AH-CHOO!" fill="#7fd3ff" rot={-5} />
          </>
        )}
      </>
    );
  }

  // 6 — CTR rework: one huge joyful face + the glowing golden bread + the story name, on a warm background
  if (n === 6) {
    const glowLoaf = (x: number, y: number, sc: number) => (
      <g transform={`translate(${x} ${y})`}>
        <Loaf s={sc} glow={1} t={T} steam={0} />
      </g>
    );
    return (
      <>
        <Rays w={w} h={h} a="#ffb703" b="#ffd166" cx={v ? 540 : 1250} cy={v ? 1150 : 560} />
        {v ? (
          <>
            {cast([["RUBY", 600, 2380, { s: 4.4, face: -1, expr: "grin", mouth: 1, wide: 0.6, brow: 0.8, lookAt: "cam" }]])}
            {glowLoaf(470, 1780, 2.1)}
            <Steam x={470} y={1470} t={0.4} s={2.2} />
            <Twinkles pts={[[160, 1420, 1.3], [820, 1500, 1.1], [300, 1820, 0.9], [760, 1800, 1]]} />
            <StoryName x={540} y={290} size={190} />
          </>
        ) : (
          <>
            {cast([["RUBY", 1300, 1560, { s: 4.6, face: -1, expr: "grin", mouth: 1, wide: 0.6, brow: 0.8, lookAt: "cam" }]])}
            {glowLoaf(760, 1010, 2.2)}
            <Steam x={760} y={700} t={0.4} s={2.2} />
            <Twinkles pts={[[420, 690, 1.3], [1100, 640, 1.1], [520, 960, 0.9], [1060, 980, 1]]} />
            <StoryName x={500} y={230} size={170} />
          </>
        )}
      </>
    );
  }

  // 7 — CTR rework: the conflict — sad Ruby with a tear vs Benny and Milo shouting "NOT ME!"
  if (n === 7) {
    const shout: Opts = { face: -1, mouth: 1, expr: "grin", slant: -0.9, wide: 0.3, armR: 95, armL: -40, lookAt: "cam" };
    return (
      <>
        <Rays w={w} h={h} a="#ff7fa8" b="#ffa3c2" cx={v ? 540 : 1150} cy={v ? 1100 : 560} />
        {v ? (
          <>
            {cast([
              ["MILO", 800, 1480, { ...shout, s: 2.0 }],
              ["BENNY", 330, 1500, { ...shout, s: 2.2, face: 1 }],
              ["RUBY", 560, 2250, { s: 3.1, face: 1, expr: "sad", slant: 0, brow: 0.9, wide: 0.7, lookAt: [0.3, -0.6], armR: 60, holdR: <g transform="translate(40 -10)"><Loaf s={0.55} t={T} /></g> }],
            ])}
            <Tear x={560 + 66 * 3.1} y={2250 - 190 * 3.1} s={2.2} />
            <Shout x={560} y={760} w={860} h={330} tx={420} ty={1020} text="NOT ME!" size={170} />
            <StoryName x={540} y={290} size={170} />
          </>
        ) : (
          <>
            {cast([
              ["MILO", 1760, 1170, { ...shout, s: 2.4 }],
              ["BENNY", 1380, 1200, { ...shout, s: 2.75 }],
              ["RUBY", 520, 1500, { s: 3.9, face: 1, expr: "sad", slant: 0, brow: 0.9, wide: 0.7, lookAt: [1, -0.1], armR: 60, holdR: <g transform="translate(40 -10)"><Loaf s={0.55} t={T} /></g> }],
            ])}
            <Tear x={520 + 66 * 3.9} y={1500 - 190 * 3.9} s={2.6} />
            <Shout x={1430} y={190} w={820} h={300} tx={1300} ty={430} text="NOT ME!" size={160} />
            <StoryName x={470} y={175} size={120} lines={1} />
          </>
        )}
      </>
    );
  }

  // 8 — CTR rework: curiosity — shocked Ruby while her friends are holding slices of HER bread
  if (n === 8) {
    const munch = (face: number): Opts => ({ face, happy: true, expr: "grin", armR: 100, holdR: <g transform="translate(0 -10)"><Slice s={1.1} /></g>, lookAt: "cam" });
    return (
      <>
        <Rays w={w} h={h} a="#3cc0a8" b="#6fd6c2" cx={v ? 540 : 1100} cy={v ? 1200 : 560} />
        {v ? (
          <>
            {cast([
              ["BENNY", 250, 1430, { ...munch(1), s: 1.9 }],
              ["DAISY", 560, 1400, { ...munch(1), s: 1.75 }],
              ["MILO", 860, 1430, { ...munch(-1), s: 1.8 }],
              ["RUBY", 560, 2280, { s: 3.2, face: 1, expr: "o", wide: 1, brow: 1, lookAt: [0.2, -1] }],
            ])}
            <QMark x={900} y={1650} s={1.3} rot={14} />
            <Title x={540} y={720} size={150} text="WHO EATS" fill="#ffd23f" rot={-3} />
            <Title x={540} y={880} size={150} text="THE BREAD?" fill="#ffd23f" rot={-3} />
            <StoryName x={540} y={260} size={150} />
          </>
        ) : (
          <>
            {cast([
              ["BENNY", 1090, 1120, { ...munch(-1), s: 2.2 }],
              ["DAISY", 1440, 1110, { ...munch(-1), s: 2.0 }],
              ["MILO", 1770, 1120, { ...munch(-1), s: 2.05 }],
              ["RUBY", 420, 1480, { s: 3.7, face: 1, expr: "o", wide: 1, brow: 1, lookAt: [1, 0] }],
            ])}
            <QMark x={820} y={640} s={1.4} rot={14} />
            <Title x={1400} y={210} size={130} text="WHO EATS THE BREAD?" fill="#ffd23f" rot={-3} />
            <StoryName x={430} y={175} size={110} lines={1} />
          </>
        )}
      </>
    );
  }

  // 5 — WHO WILL HELP? (farm version): cheerful Ruby with her wheat, puzzled Benny and Milo
  if (n === 5) {
    const puzzled = (face: number, chin: number): Opts => ({ face, lookAt: [face * 0.5, -0.9], brow: 0.8, slant: 0.6, expr: "sad", armR: chin, armL: -20 });
    const wheat = (
      <g transform="translate(10 30) rotate(38)">
        <Sheaf s={1.0} />
      </g>
    );
    return (
      <>
        <Rays w={w} h={h} a="#46aef5" b="#74c4fa" cx={v ? 620 : 1150} cy={v ? 1150 : 520} />
        {v ? (
          <>
            <CloudPuff x={860} y={700} s={0.9} />
            <TreeAt x={40} y={1450} s={0.85} />
            <BarnAt x={1010} y={1440} s={0.7} />
            <FenceRow x0={-20} x1={1100} y={1490} s={0.9} />
            <Meadow w={w} h={h} y={1470} />
            {cast([
              ["RUBY", 690, 1750, { s: 2.6, face: -1, expr: "grin", mouth: 1, wide: 0.4, brow: 0.6, lookAt: "cam", armR: 45, holdR: wheat }],
              ["BENNY", 180, 1840, { ...puzzled(1, -110), s: 1.55 }],
              ["MILO", 430, 1870, { ...puzzled(1, -120), s: 1.45 }],
            ])}
            <WheatBasket x={930} y={1820} s={0.75} />
            <QMark x={200} y={1330} s={0.75} rot={-12} />
            <QMark x={440} y={1400} s={0.65} rot={10} />
            <Title x={540} y={300} size={210} text="WHO WILL" fill="#ffd23f" rot={-3} />
            <Title x={540} y={530} size={240} text="HELP?" fill="#ffd23f" rot={-3} />
          </>
        ) : (
          <>
            <CloudPuff x={1500} y={170} s={1.0} />
            <TreeAt x={60} y={800} s={1.0} />
            <BarnAt x={1830} y={800} s={0.95} />
            <FenceRow x0={-20} x1={1500} y={850} s={1} />
            <Meadow w={w} h={h} y={830} />
            {cast([
              ["RUBY", 1260, 1065, { s: 3.0, face: -1, expr: "grin", mouth: 1, wide: 0.4, brow: 0.6, lookAt: "cam", armR: 45, holdR: wheat }],
              ["BENNY", 300, 1060, { ...puzzled(1, -110), s: 1.75 }],
              ["MILO", 700, 1065, { ...puzzled(1, -120), s: 1.65 }],
            ])}
            <WheatBasket x={1700} y={990} s={0.95} />
            <QMark x={320} y={560} s={0.85} rot={-12} />
            <QMark x={720} y={600} s={0.75} rot={10} />
            <Title x={560} y={240} size={200} text="WHO WILL" fill="#ffd23f" rot={-3} />
            <Title x={560} y={460} size={230} text="HELP?" fill="#ffd23f" rot={-3} />
          </>
        )}
      </>
    );
  }

  // 4 — SHARE OR NOT?
  const plead = (face: number): Opts => ({ face, slant: 1, expr: "sad", wide: 0.4, armR: 150, lookAt: [face * 0.4, -0.4], droop: 0.4 });
  const think: Opts = { face: 1, armR: 30, tilt: 10, lookAt: [0.5, -1], brow: 0.6, expr: "flat" };
  const tableY = v ? 1430 : 900;
  return (
    <>
      <Rays w={w} h={h} a="#ff9f43" b="#ffbe6e" cx={v ? 540 : 960} cy={v ? 1200 : 640} />
      {v ? (
        <>
          {cast([
            ["BENNY", 200, 1480, { ...plead(1), s: 1.9 }],
            ["MILO", 880, 1480, { ...plead(-1), s: 1.9 }],
            ["RUBY", 540, 1440, { ...think, s: 2.4 }],
          ])}
        </>
      ) : (
        <>
          {cast([
            ["BENNY", 380, 1000, { ...plead(1), s: 2.4 }],
            ["MILO", 1560, 1000, { ...plead(-1), s: 2.4 }],
            ["RUBY", 960, 950, { ...think, s: 2.5 }],
          ])}
        </>
      )}
      {/* table + checked cloth */}
      <rect x={-20} y={tableY} width={w + 40} height={h - tableY + 20} fill={K.wood} stroke={OUT} strokeWidth={10} />
      <path d={`M${w * 0.12} ${tableY} L${w * 0.88} ${tableY} L${w * 0.95} ${tableY + 170} L${w * 0.05} ${tableY + 170}Z`} fill="#ff6b6b" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      {new Array(9).fill(true).map((_, i) => (
        <path key={i} d={`M${w * (0.14 + i * 0.09)} ${tableY} L${w * (0.07 + i * 0.105)} ${tableY + 170}`} stroke="#fff" strokeWidth={18} opacity={0.6} />
      ))}
      <g transform={`translate(${w / 2} ${tableY + (v ? 120 : 110)})`}>
        <Loaf s={v ? 1.5 : 1.45} glow={1} t={T} steam={0} />
      </g>
      <Steam x={w / 2} y={tableY - (v ? 150 : 130)} t={0.4} s={1.8} />
      <Twinkles pts={v ? [[220, 1300, 1.1], [860, 1330, 1], [540, 1720, 0.8]] : [[640, 820, 1.2], [1280, 840, 1.1], [960, 1060, 0.8]]} />
      <QMark x={v ? 740 : 1300} y={v ? 820 : 480} s={v ? 1.1 : 1.2} rot={12} />
      {v ? (
        <>
          <Title x={540} y={300} size={220} text="SHARE" fill="#ffffff" rot={-4} />
          <Title x={540} y={520} size={210} text="OR NOT?" fill="#ffd23f" rot={-4} />
        </>
      ) : (
        <Title x={960} y={220} size={190} text="SHARE OR NOT?" fill="#ffd23f" rot={-3} />
      )}
    </>
  );
};

export const Thumb: React.FC<{ readonly n: number }> = ({ n }) => {
  const { width: w, height: h } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#ffd23f" }}>
      <LineCtx.Provider value="self">
        <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%">
          <Defs />
          <defs>
            <radialGradient id="thumbVignette">
              <stop offset="0.55" stopColor="#000" stopOpacity="0" />
              <stop offset="1" stopColor="#3b2417" stopOpacity="0.35" />
            </radialGradient>
          </defs>
          {design(n, w, h)}
          <rect x={6} y={6} width={w - 12} height={h - 12} rx={0} fill="none" stroke={OUT} strokeWidth={12} />
        </svg>
      </LineCtx.Provider>
    </AbsoluteFill>
  );
};
export const THUMBS = [1, 2, 3, 4, 5, 6, 7, 8];
