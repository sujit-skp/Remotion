import React from "react";
import { important } from "./hide";
import { AbsoluteFill } from "remotion";
import { Defs } from "../RedHen/props";
import { ol } from "./cast";
import { Cam, Layer, useView } from "./stage";
import { G, colorMix } from "./theme";

// Indoor sets for "The Goose with the Golden Eggs": the goldsmith's shop, Jack's kitchen, Jack's bedroom.
// Each is a wide room (x ≈ -400 … 2300, floor at y 760); characters stand around y 960–1000 at the default scale (stage DEFAULT_S).
// Layers: behind (between the wall and the furniture), children (actors), front (in front of counters/tables), overlay (screen).

const Room: React.FC<{ readonly bg: string; readonly cam: Cam; readonly dark?: number; readonly children: React.ReactNode; readonly overlay?: React.ReactNode }> = ({ bg, cam, dark = 0, children, overlay }) => {
  const v = useView();
  return (
    <AbsoluteFill style={{ backgroundColor: bg }}>
      <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <Defs />
        <defs>
          <radialGradient id="ggLamp">
            <stop offset="0" stopColor="#ffe6a0" stopOpacity="0.85" />
            <stop offset="1" stopColor="#ffe6a0" stopOpacity="0" />
          </radialGradient>
        </defs>
        <Layer cam={cam} p={1}>
          {children}
        </Layer>
        {dark > 0.01 && <rect x={-10} y={-10} width={v.w + 20} height={v.h + 20} fill="#10183a" opacity={dark * 0.35} style={{ mixBlendMode: "multiply" }} />}
        {overlay}
      </svg>
    </AbsoluteFill>
  );
};

const Planks: React.FC<{ readonly c: string; readonly line: string; readonly y0: number; readonly y1: number }> = ({ c, line, y0, y1 }) => (
  <g>
    <rect x={-1400} y={y0} width={4800} height={y1 - y0} fill={c} />
    {new Array(46).fill(true).map((_, i) => (
      <path key={i} d={`M${-1400 + i * 104} ${y0} L${-1400 + i * 104} ${y1}`} stroke={line} strokeWidth={4} />
    ))}
  </g>
);
const Floor: React.FC<{ readonly c: string; readonly line: string }> = ({ c, line }) => (
  <g>
    <rect x={-1400} y={760} width={4800} height={1400} fill={c} />
    <path d="M-1400 760 L3400 760" stroke={line} strokeWidth={4} />
    {new Array(16).fill(true).map((_, i) => (
      <path key={i} d={`M${-600 + i * 220} 760 L${-1100 + i * 300} 1500`} stroke={line} strokeWidth={3} opacity={0.7} />
    ))}
  </g>
);

// ---------------------------------------------------------------- the goldsmith's shop
export const COUNTER = { x0: 760, x1: 1640, top: 800 }; // the goldsmith stands behind it (x ≈ 1200, y 960); Jack in front (x ≈ 600, y 990)
export const SCALES_AT: [number, number] = [1450, COUNTER.top];
export const Shop: React.FC<{
  readonly t: number;
  readonly cam: Cam;
  readonly bell?: number; // door bell swing 0..1
  readonly behind?: React.ReactNode; // behind the counter (the goldsmith)
  readonly onCounter?: React.ReactNode; // on the counter top
  readonly children?: React.ReactNode; // in front of the counter (Jack)
  readonly overlay?: React.ReactNode;
}> = ({ t, cam, bell = 0, behind, onCounter, children, overlay }) => {
  const wall = "#7e6bc4";
  return (
    <Room bg={wall} cam={cam} overlay={overlay}>
      <rect x={-1400} y={-1400} width={4800} height={2200} fill={wall} />
      {/* wallpaper diamonds */}
      {new Array(20).fill(true).map((_, r) =>
        new Array(30).fill(true).map((__, c) => <path key={`${r}-${c}`} d={`M${-1200 + c * 120 + (r % 2) * 60} ${-600 + r * 70} l14 20 l-14 20 l-14 -20Z`} fill="#8f7dd0" />),
      )}
      <rect x={-1400} y={560} width={4800} height={200} fill="#5f4f9e" />
      <path d="M-1400 560 L3400 560" stroke="#c9a0ff" strokeWidth={6} />
      {/* shelves of shiny things */}
      {[200, 380].map((y, r) => (
        <g key={y}>
          <rect x={700} y={y} width={1000} height={22} rx={6} fill="#b98a5a" {...ol("#b98a5a")} />
          {new Array(8).fill(true).map((_, i) => {
            const x = 760 + i * 120;
            const k = (i + r) % 3;
            return (
              <g key={i} transform={`translate(${x} ${y})`}>
                {k === 0 && <path d="M-24 0 L-30 -50 L30 -50 L24 0Z M-6 -50 L-6 -70 L6 -70 L6 -50" fill={G.gold} {...ol(G.gold)} />}
                {k === 1 && <circle cx={0} cy={-26} r={24} fill="none" stroke={G.goldMid} strokeWidth={8} />}
                {k === 2 && <path d="M-30 -60 Q0 -10 30 -60" stroke="#e6e6f0" strokeWidth={6} fill="none" />}
                {k === 2 && <circle cx={0} cy={-34} r={9} fill="#7fd3ff" {...ol("#7fd3ff", 1.6)} />}
                <path d={`M${-10 + Math.sin(t * 2 + i) * 4} -40 l3 -6 l3 6 l-3 6Z`} fill="#ffffff" opacity={0.5 + 0.5 * Math.sin(t * 3 + i * 2)} />
              </g>
            );
          })}
        </g>
      ))}
      {/* door with a little bell, and a window onto the village street */}
      <g transform="translate(120 760)">
        <rect x={-110} y={-520} width={220} height={520} rx={10} fill="#5a3a22" {...ol("#5a3a22")} />
        <rect x={-90} y={-500} width={180} height={220} rx={8} fill="#cfe9f2" {...ol("#8a7a6a", 2)} />
        <path d="M-90 -420 Q0 -440 90 -420" stroke="#f6c6a0" strokeWidth={30} />
        <circle cx={80} cy={-250} r={9} fill={G.gold} />
        <g transform={`translate(70 -540) rotate(${Math.sin(t * 18) * 30 * bell})`}>
          <path d="M0 0 L0 20" stroke="#8a7a6a" strokeWidth={3} />
          <path d="M-16 44 Q-16 18 0 18 Q16 18 16 44Z" fill={G.gold} {...ol(G.gold)} />
          <circle cy={48} r={5} fill={G.goldDark} />
        </g>
      </g>
      <g transform="translate(2050 330)">
        <rect x={-180} y={-150} width={360} height={300} rx={12} fill="#cfe9f2" {...ol("#8a7a6a", 3)} />
        <path d="M-180 60 L-120 -20 L-60 60Z M-40 60 L20 -40 L80 60Z" fill="#f6c6a0" {...ol("#f6c6a0", 2)} />
        <path d="M0 -150 L0 150 M-180 0 L180 0" stroke="#8a7a6a" strokeWidth={8} />
      </g>
      <Floor c="#c9a27a" line="#a9825a" />
      {behind}
      {/* the counter */}
      <rect x={COUNTER.x0} y={COUNTER.top} width={COUNTER.x1 - COUNTER.x0} height={400} fill="#9a6b4a" {...ol("#9a6b4a")} />
      <rect x={COUNTER.x0 - 20} y={COUNTER.top - 22} width={COUNTER.x1 - COUNTER.x0 + 40} height={30} rx={8} fill="#c08a55" {...ol("#c08a55")} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={COUNTER.x0 + 40 + i * 280} y={COUNTER.top + 40} width={240} height={120} rx={10} fill="#bfe6f0" opacity={0.85} {...ol("#8a7a6a", 2)} />
      ))}
      {onCounter}
      {children}
    </Room>
  );
};

// Balance scales (origin at the base on the counter). tip = -1..1 tilts the beam; left pan holds `left`
const ScalesArt: React.FC<{ readonly tip?: number; readonly left?: React.ReactNode }> = ({ tip = 0, left }) => {
  const a = tip * 12;
  const r = (a * Math.PI) / 180;
  const lx = -90 * Math.cos(r);
  const ly = -170 - 90 * Math.sin(-r);
  const rx = 90 * Math.cos(r);
  const ry = -170 + 90 * Math.sin(-r) * -1;
  return (
    <g>
      <rect x={-40} y={-16} width={80} height={16} rx={6} fill={G.goldMid} {...ol(G.goldMid)} />
      <rect x={-6} y={-170} width={12} height={156} fill={G.goldMid} {...ol(G.goldMid)} />
      <g transform={`rotate(${a} 0 -170)`}>
        <rect x={-100} y={-176} width={200} height={12} rx={6} fill={G.gold} {...ol(G.gold)} />
      </g>
      {[
        [lx, ly, left],
        [rx, ry, null],
      ].map(([x, y, node], i) => (
        <g key={i} transform={`translate(${x as number} ${y as number})`}>
          <path d="M0 0 L-30 70 M0 0 L30 70" stroke="#b08a3a" strokeWidth={3} />
          {node ? <g transform="translate(0 70)">{node as React.ReactNode}</g> : null}
          <path d="M-40 70 Q0 96 40 70Z" fill={G.gold} {...ol(G.gold)} />
        </g>
      ))}
      <circle cy={-176} r={10} fill={G.gold} {...ol(G.gold)} />
    </g>
  );
};

// A big magnifying glass (origin at the handle end, lens up and to the right)
const MagnifierArt: React.FC<{ readonly s?: number; readonly rot?: number; readonly inside?: React.ReactNode }> = ({ s = 1, rot = 0, inside }) => (
  <g transform={`scale(${s}) rotate(${rot})`}>
    <rect x={-8} y={-90} width={16} height={90} rx={8} fill="#8b5a2b" {...ol("#8b5a2b")} />
    <defs>
      <clipPath id="ggLens">
        <circle cx={0} cy={-150} r={58} />
      </clipPath>
    </defs>
    <circle cx={0} cy={-150} r={58} fill="#e8f7ff" opacity={0.6} />
    {inside && <g clipPath="url(#ggLens)">{inside}</g>}
    <circle cx={0} cy={-150} r={58} fill="none" stroke={G.goldMid} strokeWidth={12} />
    <path d="M-30 -176 Q-20 -196 0 -200" stroke="#ffffff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

// ---------------------------------------------------------------- Jack's kitchen (night: a hanging lamp; full shelves when rich)
export const TABLE = { x0: 620, x1: 1300, top: 790 }; // Jack sits behind it at x ≈ 960 (seat=1, y 960) — the table hides his legs
export const Kitchen: React.FC<{
  readonly t: number;
  readonly cam: Cam;
  readonly night?: number;
  readonly rich?: number;
  readonly behind?: React.ReactNode; // between the wall and the table (Jack on his chair)
  readonly onTable?: React.ReactNode; // on the table top (coins, paper)
  readonly front?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam, night = 1, rich = 1, behind, onTable, front, overlay }) => {
  const wall = colorMix("#f2d9a8", "#8a7aa0", night * 0.45);
  return (
    <Room bg={wall} cam={cam} overlay={overlay} dark={night * 0.4}>
      <rect x={-1400} y={-1400} width={4800} height={2200} fill={wall} />
      <Planks c={colorMix("#e2c08a", "#7a6a8a", night * 0.45)} line={colorMix("#c9a46a", "#6a5a7a", night * 0.45)} y0={480} y1={760} />
      {/* window */}
      <g transform="translate(300 300)">
        <rect x={-150} y={-130} width={300} height={260} rx={14} fill={night > 0.5 ? "#1c2a5a" : "#cfe9f2"} {...ol("#8a6a4c", 3)} />
        {night > 0.5 && <circle cx={60} cy={-50} r={30} fill="#fff6c4" />}
        {night > 0.5 &&
          [
            [-80, -80],
            [-30, -20],
            [90, 30],
          ].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill="#fff6c4" opacity={0.5 + 0.5 * Math.sin(t * 3 + i)} />)}
        <path d="M0 -130 L0 130 M-150 0 L150 0" stroke="#8a6a4c" strokeWidth={8} />
        <path d="M-170 -150 Q-150 0 -110 140 L-170 140Z M170 -150 Q150 0 110 140 L170 140Z" fill="#e88a7a" {...ol("#e88a7a")} />
      </g>
      {/* shelves: empty jars when poor, full when rich */}
      {[220, 380].map((y, r) => (
        <g key={y}>
          <rect x={1500} y={y} width={500} height={20} rx={6} fill="#b98a5a" {...ol("#b98a5a")} />
          {new Array(5).fill(true).map((_, i) => {
            const c = ["#ff9f43", "#ffd23f", "#9ad67a", "#ff6f91", "#7fd3ff"][(i + r) % 5];
            const full = rich > (i + r * 5) / 10;
            return (
              <g key={i} transform={`translate(${1550 + i * 100} ${y})`}>
                <rect x={-30} y={-80} width={60} height={80} rx={12} fill="#eaf6fb" opacity={0.85} {...ol("#b9c9d2", 2)} />
                {full && <rect x={-26} y={-56} width={52} height={54} rx={10} fill={c} {...ol(c)} />}
                <rect x={-32} y={-92} width={64} height={16} rx={5} fill="#c08a55" {...ol("#c08a55")} />
              </g>
            );
          })}
        </g>
      ))}
      {/* stove */}
      <g transform="translate(2250 760)">
        <rect x={-120} y={-240} width={240} height={240} rx={14} fill="#6a6a7a" {...ol("#6a6a7a")} />
        <rect x={-80} y={-160} width={160} height={110} rx={10} fill="#3a2a2a" />
        <ellipse cx={0} cy={-80} rx={50} ry={22} fill="#ff9a2e" opacity={0.6 + Math.sin(t * 9) * 0.15} />
        <rect x={-30} y={-520} width={60} height={290} fill="#7a7a8a" {...ol("#7a7a8a")} />
      </g>
      <Floor c={colorMix("#c9a27a", "#6a5a78", night * 0.45)} line={colorMix("#a9825a", "#5a4a68", night * 0.45)} />
      {/* hanging lamp + its warm pool of light */}
      <path d="M960 -400 L960 160" stroke="#5a4a3a" strokeWidth={4} />
      <circle cx={960} cy={300} r={520} fill="url(#ggLamp)" opacity={0.25 + night * 0.65} />
      <path d="M900 160 L1020 160 L1050 220 L870 220Z" fill="#e8b04a" {...ol("#e8b04a")} />
      <circle cx={960} cy={232} r={16} fill="#fff3b0" opacity={0.6 + night * 0.4} />
      {behind}
      {/* table */}
      <rect x={TABLE.x0} y={TABLE.top} width={TABLE.x1 - TABLE.x0} height={34} rx={10} fill="#c08a55" {...ol("#c08a55")} />
      <rect x={TABLE.x0 + 30} y={TABLE.top + 30} width={TABLE.x1 - TABLE.x0 - 60} height={70} fill="#a8743f" {...ol("#a8743f")} />
      {[TABLE.x0 + 50, TABLE.x1 - 70].map((x) => (
        <rect key={x} x={x} y={TABLE.top + 30} width={22} height={240} rx={6} fill="#9a6438" {...ol("#9a6438")} />
      ))}
      {onTable}
      {front}
    </Room>
  );
};

// A sheet of paper with sums on it (origin centre)
export const Paper: React.FC<{ readonly s?: number; readonly lines?: number }> = ({ s = 1, lines = 3 }) => (
  <g transform={`scale(${s}) rotate(-6)`}>
    <rect x={-70} y={-50} width={140} height={100} rx={4} fill="#fffdf5" {...ol("#e6dccb", 2)} />
    {new Array(lines).fill(true).map((_, i) => (
      <path key={i} d={`M-50 ${-30 + i * 22} L${10 + (i % 2) * 30} ${-30 + i * 22}`} stroke="#6a8ab8" strokeWidth={4} strokeLinecap="round" />
    ))}
  </g>
);
export const Pencil: React.FC = () => (
  <g transform="rotate(-40)">
    <rect x={-6} y={-70} width={12} height={60} fill="#ffd23f" {...ol("#ffd23f", 1.6)} />
    <path d="M-6 -10 L6 -10 L0 6Z" fill="#f2c9a0" {...ol("#f2c9a0", 1.4)} />
  </g>
);

// ---------------------------------------------------------------- Jack's bedroom at night
// Pillow end at the left. To show Jack in bed, pass `head`: his actor drawn lying down (rotate -90 about his feet), with noHat,
// placed so his head rests on the pillow at (-250, -150) in bed coordinates; the quilt (drawn after) covers his body.
export const BED = { x: 960, y: 900 };
export const Bedroom: React.FC<{
  readonly t: number;
  readonly cam: Cam;
  readonly toss?: number; // quilt wobble 0..1 (tossing and turning)
  readonly sitUp?: number; // 0 lying → 1 sitting up (the scene draws Jack; the quilt folds down)
  readonly empty?: boolean; // Jack has got out of bed
  readonly head?: React.ReactNode; // Jack's head on the pillow (drawn under the quilt edge)
  readonly children?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam, toss = 0, sitUp = 0, empty = false, head, children, overlay }) => {
  const wall = "#4a4f86";
  const q = Math.sin(t * 5) * 14 * toss;
  return (
    <Room bg={wall} cam={cam} overlay={overlay} dark={0.2}>
      <rect x={-1400} y={-1400} width={4800} height={2200} fill={wall} />
      {new Array(30).fill(true).map((_, i) => (
        <circle key={i} cx={-800 + ((i * 397) % 3600)} cy={-200 + ((i * 211) % 700)} r={4} fill="#6a70a8" />
      ))}
      {/* moonlit window */}
      <g transform="translate(1500 300)">
        <rect x={-170} y={-170} width={340} height={300} rx={16} fill="#1c2a5a" {...ol("#2c2a4a", 3)} />
        <circle cx={60} cy={-70} r={46} fill="#fff6c4" />
        <circle cx={78} cy={-80} r={40} fill="#1c2a5a" />
        <path d="M0 -170 L0 130 M-170 -20 L170 -20" stroke="#2c2a4a" strokeWidth={8} />
      </g>
      <path d="M1420 430 L1640 430 L1500 900 L1100 900Z" fill="#cfd8ff" opacity={0.18} />
      <Floor c="#6a5a7a" line="#584a68" />
      {/* bed */}
      <g transform={`translate(${BED.x} ${BED.y})`}>
        <rect x={-380} y={-300} width={40} height={360} rx={12} fill="#8b5a3a" {...ol("#8b5a3a")} />
        <rect x={340} y={-180} width={40} height={240} rx={12} fill="#8b5a3a" {...ol("#8b5a3a")} />
        <rect x={-360} y={-110} width={720} height={110} rx={16} fill="#a8743f" {...ol("#a8743f")} />
        <ellipse cx={-250} cy={-130} rx={90} ry={40} fill="#f4efe6" {...ol("#f4efe6")} />
        {!empty && head}
        <path
          d={`M${-190 + sitUp * 120} -150 Q${-60 + sitUp * 80} ${-290 - q} 100 ${-270 + q} Q260 ${-250 - q} 360 -200 L360 -60 L${-190 + sitUp * 120} -60Z`}
          fill="#e88a7a"
          {...ol("#e88a7a")}
          opacity={empty ? 0 : 1}
        />
        {empty && <path d="M-60 -120 Q100 -150 350 -130 L350 -90 L-60 -90Z" fill="#e88a7a" {...ol("#e88a7a")} />}
        {[-100, 20, 140, 260].map((x) => (
          <rect key={x} x={x} y={-150} width={50} height={50} rx={8} fill="#f4b3a0" opacity={empty ? 0.6 : 0.8} />
        ))}
      </g>
      {/* bedside candle */}
      <g transform="translate(400 900)">
        <rect x={-60} y={-160} width={120} height={160} rx={10} fill="#9a6b4a" {...ol("#9a6b4a")} />
        <rect x={-12} y={-220} width={24} height={60} rx={6} fill="#fff4e6" {...ol("#fff4e6")} />
        <path d={`M0 -224 Q${-8 + Math.sin(t * 9) * 3} -244 0 -260 Q8 -244 0 -224Z`} fill="#ffcf3f" />
        <circle cx={0} cy={-240} r={60} fill="url(#ggLamp)" opacity={0.6} />
      </g>
      {children}
    </Room>
  );
};

// ---------------------------------------------------------------- daydream props (for thought clouds): a mansion, a mountain of gold, a golden car
const MansionArt: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-160} y={-160} width={320} height={160} fill="#fff1d0" {...ol("#fff1d0")} />
    <path d="M-180 -156 L0 -250 L180 -156Z" fill={G.gold} {...ol(G.gold)} />
    {[-120, -60, 0, 60, 120].map((x) =>
      [-130, -70].map((y) => <rect key={`${x}${y}`} x={x - 14} y={y} width={28} height={36} rx={4} fill="#9fd3f0" {...ol("#9fd3f0", 1.6)} />),
    )}
    <rect x={-22} y={-60} width={44} height={60} rx={10} fill="#c97a3a" {...ol("#c97a3a")} />
    <rect x={-200} y={-230} width={50} height={230} fill="#fff1d0" {...ol("#fff1d0")} />
    <path d="M-210 -228 L-175 -290 L-140 -228Z" fill={G.gold} {...ol(G.gold)} />
    <rect x={150} y={-230} width={50} height={230} fill="#fff1d0" {...ol("#fff1d0")} />
    <path d="M140 -228 L175 -290 L210 -228Z" fill={G.gold} {...ol(G.gold)} />
  </g>
);
const GoldPileArt: React.FC<{ readonly s?: number; readonly t?: number }> = ({ s = 1, t = 0 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-200 0 Q-150 -120 -60 -170 Q0 -230 60 -170 Q150 -120 200 0Z" fill={G.gold} {...ol(G.gold)} />
    {new Array(16).fill(true).map((_, i) => {
      const x = -160 + ((i * 53) % 320);
      const y = -20 - ((i * 37) % 150) * (1 - Math.abs(x) / 220);
      return <ellipse key={i} cx={x} cy={y} rx={22} ry={9} fill={G.goldMid} {...ol(G.goldMid, 1.6)} />;
    })}
    {[0, 1, 2].map((i) => (
      <path key={i} transform={`translate(${-80 + i * 80} ${-140 + (i % 2) * 40}) scale(${0.6 + 0.4 * Math.abs(Math.sin(t * 3 + i))})`} d="M0 -14 Q2 -2 14 0 Q2 2 0 14 Q-2 2 -14 0 Q-2 -2 0 -14Z" fill="#ffffff" />
    ))}
  </g>
);
const GoldenCarArt: React.FC<{ readonly s?: number; readonly t?: number }> = ({ s = 1, t = 0 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-170 -40 L-160 -90 Q-120 -100 -90 -100 L-50 -150 L70 -150 L110 -100 L160 -90 L170 -40Z" fill={G.gold} {...ol(G.gold)} />
    <path d="M-40 -140 L-20 -104 L50 -104 L64 -140Z" fill="#cfe9f2" {...ol("#cfe9f2", 1.6)} />
    {[-100, 100].map((x) => (
      <g key={x} transform={`translate(${x} -36) rotate(${t * 200})`}>
        <circle r={34} fill="#3a3a44" {...ol("#3a3a44")} />
        <circle r={14} fill={G.goldHi} />
        <path d="M-14 0 L14 0" stroke={G.goldDark} strokeWidth={4} />
      </g>
    ))}
  </g>
);

// Hidden in mask mode (caption placement for the Shorts, see hide.tsx)
export const Scales = important(ScalesArt);
export const Magnifier = important(MagnifierArt);
export const Mansion = important(MansionArt);
export const GoldPile = important(GoldPileArt);
export const GoldenCar = important(GoldenCarArt);
