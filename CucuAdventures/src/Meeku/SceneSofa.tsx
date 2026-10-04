import React from "react";
import { Cam, Hearts, camAt, r } from "./kit";
import type { Key } from "./kit";
import { Kitten } from "./Kitten";
import { Riya } from "./Riya";

// Scene 4 (48.6 s - end): Riya on the purple sofa by the window, Meeku curled up purring on her lap.

const CAM: readonly Key[] = [
  { t: 48.6, s: 1.0, x: 960, y: 540 },
  { t: 57, s: 1.08, x: 960, y: 520 },
];

export const SceneSofa: React.FC<{ readonly t: number }> = ({ t }) => {
  const c = camAt(CAM, t);
  const face = t > 49.15 && t < 50.8 ? "joy" : "smile";
  return (
    <Cam c={c}>
      <rect x={-600} y={-500} width={3200} height={2100} fill="#c4b0ec" />
      <rect x={-600} y={-500} width={420} height={2100} fill="#b49de2" />
      {/* window with city */}
      <rect x={560} y={60} width={800} height={600} rx={10} fill="#b77d45" />
      <rect x={590} y={90} width={740} height={540} fill="#c4ebee" />
      <rect x={640} y={250} width={120} height={380} fill="#a9c7cc" />
      <rect x={790} y={180} width={150} height={450} fill="#9fbac0" />
      <rect x={980} y={300} width={110} height={330} fill="#b1ccd1" />
      <rect x={1120} y={220} width={160} height={410} fill="#a3bfc5" />
      <rect x={950} y={90} width={20} height={540} fill="#b77d45" />
      <rect x={590} y={350} width={740} height={18} fill="#b77d45" />
      <rect x={540} y={640} width={840} height={30} rx={6} fill="#a86f3a" />
      {/* plant on the sill */}
      <g transform="translate(700 640)">
        {[-34, -18, -4, 10, 26, 40].map((a, i) => (
          <path key={i} d={`M0,-70 Q${a * 0.6},-140 ${a * 1.4},-${170 + (i % 3) * 20}`} stroke={i % 2 ? "#5ea83a" : "#7cc04a"} strokeWidth={12} strokeLinecap="round" fill="none" />
        ))}
        <path d="M-60,0 L60,0 L50,-80 L-50,-80 Z" fill="#f4f1ea" stroke="#d9d3c6" strokeWidth={3} />
      </g>
      {/* curtains */}
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${960 + s * 520} 0) scale(${s} 1)`}>
          <path d={`M-90,-500 L120,-500 L${120 + Math.sin(t * 0.8) * 6},1000 L-90,1000 Z`} fill="#f2d3a2" />
          {[-50, 0, 50, 95].map((x) => (
            <line key={x} x1={x} y1={-500} x2={x + Math.sin(t * 0.8) * 4} y2={1000} stroke="#d9a868" strokeWidth={6} />
          ))}
        </g>
      ))}
      {/* sofa back */}
      <rect x={380} y={560} width={1160} height={330} rx={60} fill="#5d3f92" />
      <rect x={410} y={590} width={1100} height={40} rx={20} fill="#6c4ea3" opacity={0.6} />
      {/* polka cushion */}
      <g transform="translate(560 760) rotate(-10)">
        <rect x={-120} y={-110} width={240} height={220} rx={50} fill="#b79af0" />
        {Array.from({ length: 12 }, (_, i) => (
          <circle key={i} cx={-80 + (i % 4) * 54 + (Math.floor(i / 4) % 2) * 26} cy={-70 + Math.floor(i / 4) * 66} r={13} fill="#f3ecff" />
        ))}
      </g>
      {/* Riya with Meeku on her lap */}
      <g transform="translate(990 1112)">
        <Riya
          t={t}
          pose="sit"
          pet={t * 3.2}
          face={face}
          tilt={-5 + Math.sin(t * 0.9) * 2}
          lookY={face === "smile" ? 0.9 : 0}
          lookX={-0.1}
          lap={
            <g transform="translate(10 62) scale(0.86)">
              <Kitten t={t} pose="lie" mood={t > 55.0 && t < 55.8 ? "happy" : "joy"} tilt={-6 + Math.sin(t * 1.1) * 3} tail={0.6} />
            </g>
          }
        />
      </g>
      {/* sofa seat front + arms */}
      <rect x={400} y={872} width={1120} height={260} rx={30} fill="#4e3380" />
      <rect x={400} y={872} width={1120} height={26} rx={13} fill="#6a4ba3" />
      <rect x={300} y={660} width={170} height={470} rx={60} fill="#553a8a" />
      <rect x={1450} y={660} width={170} height={470} rx={60} fill="#553a8a" />
      <rect x={300} y={660} width={170} height={40} rx={20} fill="#6a4ba3" />
      <rect x={1450} y={660} width={170} height={40} rx={20} fill="#6a4ba3" />
      <Hearts t={t} t0={49.4} x={980} y={640} n={5} />
      <Hearts t={t} t0={52.4} x={980} y={640} n={3} />
      <rect x={-600} y={-500} width={3200} height={2100} fill="#000" opacity={0.12 * (1 - r(t, 48.6, 49.0))} />
    </Cam>
  );
};
