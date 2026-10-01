import React from "react";
import { random } from "remotion";

// Pure-SVG building blocks for the vector sample. All coordinates are in the 1920x1080 world.

export const draw = (p: number) => ({ pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - p });

const pts = (list: readonly (readonly [number, number])[]) => list.map(([x, y]) => `${x},${y}`).join(" L");

// Jagged mountain ridge from seeded noise, extended past the frame for parallax travel
export const ridgePath = (seed: string, base: number, amp: number, step: number) => {
  const s = random(seed) * 10;
  let d = `M-400,1400 L-400,${base}`;
  for (let x = -400; x <= 2320; x += step) {
    const n = 0.55 * Math.sin(x / 230 + s) + 0.3 * Math.sin(x / 91 + 2 * s) + 0.35 * (random(`${seed}${x}`) - 0.5);
    d += ` L${x},${(base - amp * n).toFixed(1)}`;
  }
  return `${d} L2320,1400 Z`;
};

export const KAILASH = `M${pts([
  [-400, 810], [100, 760], [300, 722], [450, 690], [560, 652], [650, 632], [720, 602], [770, 580], [812, 540],
  [838, 502], [870, 490], [915, 485], [960, 482], [1005, 485], [1050, 490], [1082, 502], [1108, 540], [1150, 572], [1190, 600],
  [1270, 626], [1360, 660], [1480, 690], [1650, 722], [1850, 752], [2320, 800], [2320, 1400], [-400, 1400],
])} Z`;

export const KAILASH_SNOW = `M${pts([
  [960, 482], [1005, 485], [1050, 490], [1082, 502], [1108, 540], [1132, 562], [1108, 580], [1086, 566], [1062, 598],
  [1036, 578], [1010, 612], [986, 586], [962, 616], [938, 588], [912, 610], [888, 580], [862, 598], [836, 572],
  [800, 562], [812, 540], [838, 502], [870, 490], [915, 485],
])} Z`;

export const KAILASH_SHADE = `M${pts([[960, 482], [1050, 490], [1082, 502], [1108, 540], [1190, 600], [1360, 660], [1010, 1400], [960, 1400]])} Z`;

// ---------- Shri Yantra style mandala ----------

const petal = (r1: number, r2: number, w: number) =>
  `M0,${-r1} C${w},${-(r1 + (r2 - r1) * 0.3)} ${w * 0.55},${-(r2 - 8)} 0,${-r2} C${-w * 0.55},${-(r2 - 8)} ${-w},${-(r1 + (r2 - r1) * 0.3)} 0,${-r1} Z`;

const tri = (base: number, apex: number, i: number, R: number) => {
  const w = Math.sqrt(Math.max(0.05, 1 - base * base)) * (1 - 0.06 * i) * R;
  return `M${-w},${base * R} L${w},${base * R} L0,${apex * R} Z`;
};

const UP: readonly [number, number][] = [[0.62, -1.0], [0.38, -0.7], [0.2, -0.5], [0.05, -0.3]];
const DOWN: readonly [number, number][] = [[-0.62, 1.0], [-0.42, 0.78], [-0.25, 0.55], [-0.1, 0.38], [0.02, 0.2]];

const BHUPURA = `M${pts([
  [-300, -300], [-45, -300], [-45, -332], [45, -332], [45, -300], [300, -300], [300, -45], [332, -45], [332, 45], [300, 45],
  [300, 300], [45, 300], [45, 332], [-45, 332], [-45, 300], [-300, 300], [-300, 45], [-332, 45], [-332, -45], [-300, -45],
])} Z`;

const win = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / (b - a)));

export const Mandala: React.FC<{ readonly f: number }> = ({ f }) => {
  const stroke = { fill: "none", stroke: "url(#gold)", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const rot = f * 0.06;
  const tris = [...UP.map(([b, a], i) => tri(b, a, i, 118)), ...DOWN.map(([b, a], i) => tri(b, a, i, 118))];
  return (
    <g filter="url(#goldGlow)">
      {/* nine interlocking triangles + bindu */}
      {tris.map((d, i) => (
        <path key={i} d={d} {...stroke} strokeWidth={2.6} {...draw(win(f, 280 + i * 11, 330 + i * 11))} />
      ))}
      <circle r={6} fill="#ffe7a3" opacity={win(f, 380, 400)} />
      <circle r={128} {...stroke} strokeWidth={3} {...draw(win(f, 270, 320))} />
      <circle r={136} {...stroke} strokeWidth={1.5} {...draw(win(f, 280, 330))} />
      {/* 16-petal lotus, slowly turning */}
      <g transform={`rotate(${rot})`}>
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} d={petal(138, 205, 30)} transform={`rotate(${i * 22.5})`} {...stroke} strokeWidth={2.4} {...draw(win(f, 330 + i * 4, 380 + i * 4))} />
        ))}
      </g>
      <circle r={212} {...stroke} strokeWidth={2} {...draw(win(f, 360, 410))} />
      {/* 24-petal outer lotus, counter-turning */}
      <g transform={`rotate(${-rot * 0.7})`}>
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d={petal(214, 262, 17)} transform={`rotate(${i * 15 + 7.5})`} {...stroke} strokeWidth={1.8} {...draw(win(f, 375 + i * 3, 420 + i * 3))} />
        ))}
      </g>
      <circle r={270} {...stroke} strokeWidth={2.4} {...draw(win(f, 400, 450))} />
      <g transform={`rotate(${rot * 1.4})`}>
        {Array.from({ length: 64 }, (_, i) => {
          const a = (i / 64) * Math.PI * 2;
          const pop = win(f, 430 + i * 0.7, 445 + i * 0.7);
          return <circle key={i} cx={Math.cos(a) * 283} cy={Math.sin(a) * 283} r={3.2 * pop} fill="#ffd77a" />;
        })}
      </g>
      <path d={BHUPURA} {...stroke} strokeWidth={3.2} {...draw(win(f, 420, 500))} />
      <path d={BHUPURA} transform="scale(1.035)" {...stroke} strokeWidth={1.4} {...draw(win(f, 440, 520))} />
    </g>
  );
};

export const Trishul: React.FC<{ readonly p: number; readonly fill: number }> = ({ p, fill }) => {
  const s = { stroke: "url(#gold)", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <g filter="url(#goldGlow)">
      <path d="M0,80 L0,-300" stroke="#e7b94a" strokeLinecap="round" strokeWidth={7} fill="none" {...draw(p)} />
      <path d="M0,-300 C-36,-300 -42,-330 -36,-366" {...s} strokeWidth={6} fill="none" {...draw(p)} />
      <path d="M0,-300 C36,-300 42,-330 36,-366" {...s} strokeWidth={6} fill="none" {...draw(p)} />
      <path d="M0,-392 L10,-350 L0,-298 L-10,-350 Z" {...s} strokeWidth={3} fill="url(#gold)" fillOpacity={fill} {...draw(p)} />
      <path d="M-36,-382 L-29,-356 L-43,-356 Z M36,-382 L43,-356 L29,-356 Z" fill="url(#gold)" opacity={fill} />
      <ellipse cx={0} cy={-300} rx={10} ry={6} fill="url(#gold)" opacity={fill} />
      {/* damru tied below the prongs */}
      <g opacity={fill}>
        <path d="M-16,-272 L16,-272 L4,-256 L16,-240 L-16,-240 L-4,-256 Z" fill="#8a4b2a" stroke="#ffd27a" strokeWidth={1.6} />
        <path d="M-4,-256 C-18,-250 -22,-236 -26,-226 M4,-256 C18,-250 22,-236 26,-226" stroke="#ffd27a" strokeLinecap="round" strokeWidth={1.2} fill="none" />
        <circle cx={-26} cy={-224} r={3} fill="#ffd27a" />
        <circle cx={26} cy={-224} r={3} fill="#ffd27a" />
      </g>
    </g>
  );
};
