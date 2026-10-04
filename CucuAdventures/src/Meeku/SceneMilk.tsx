import React from "react";
import { Cam, Hearts, camAt, lin, r, walkPhase } from "./kit";
import type { Key } from "./kit";
import { Kitten } from "./Kitten";

// Scene 2 (31.4 - 39.6 s): warm floor at home. A bowl of warm milk is set down, Meeku laps it up and meows.

const CAM: readonly Key[] = [
  { t: 31.4, s: 1.0, x: 960, y: 540 },
  { t: 34.8, s: 1.15, x: 930, y: 560 },
  { t: 37.6, s: 1.38, x: 900, y: 540 },
  { t: 39.6, s: 1.45, x: 900, y: 530 },
];

const BOWL = { x: 700, y: 640 };
const KY = 715;
const KS = 0.9;

const Steam: React.FC<{ readonly t: number }> = ({ t }) => (
  <g filter="url(#steamBlur)" stroke="#ffffff" strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.42}>
    {[-70, 0, 70].map((x, i) => {
      const p = (t * 0.5 + i * 0.33) % 1;
      const y = -100 - p * 160;
      return (
        <path
          key={x}
          opacity={Math.sin(p * Math.PI)}
          d={`M${x},${y} q${20 + i * 4},-40 0,-80 q-20,-40 0,-80`}
          transform={`translate(${Math.sin(t * 2 + i) * 8} 0)`}
        />
      );
    })}
  </g>
);

export const SceneMilk: React.FC<{ readonly t: number }> = ({ t }) => {
  const c = camAt(CAM, t);
  const drop = r(t, 33.4, 34.1, -760, 0);
  const handsUp = r(t, 34.25, 34.9, 0, -760);
  const kx = t < 34.4 ? r(t, 31.6, 33.3, 1950, 1250) : r(t, 34.4, 35.3, 1250, 1000);
  const moving = (t > 31.6 && t < 33.3) || (t > 34.4 && t < 35.3);
  const phase = t < 34.4 ? walkPhase(t, 31.6, 33.3, 10) : walkPhase(t, 34.4, 35.3, 10);
  const drinking = t > 35.4 && t < 37.8;
  const dip = drinking ? r(t, 35.4, 35.7) * (0.82 + 0.18 * Math.sin((t - 35.4) * 14)) : t >= 37.8 ? 1 - r(t, 37.8, 38.1) : 0;
  const meow = t > 38.35 && t < 39.05 ? Math.sin(((t - 38.35) / 0.7) * Math.PI) : 0;
  const mood = t > 38.1 ? "joy" : "happy";

  return (
    <Cam c={c}>
      <defs>
        <filter id="steamBlur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      {/* wall + floor stripes */}
      <rect x={-600} y={-500} width={3200} height={700} fill="#f8dcae" />
      <rect x={-600} y={160} width={3200} height={40} fill="#dca56c" />
      <path d="M-600,200 L2600,200 L2600,1600 L-600,1600 Z" fill="#c2df3f" />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M-600,${300 + i * 260} C200,${270 + i * 260} 1200,${330 + i * 260} 2600,${290 + i * 260} L2600,${420 + i * 260} C1400,${450 + i * 260} 400,${400 + i * 260} -600,${430 + i * 260} Z`}
          fill="#8fad25"
        />
      ))}
      {/* bowl */}
      <g transform={`translate(${BOWL.x} ${BOWL.y + drop})`}>
        <ellipse cx={-40} cy={110} rx={270} ry={46} fill="#5f7a14" opacity={drop > -10 ? 0.45 : 0} />
        <path d="M-212,-60 L212,-60 L160,92 C100,120 -100,120 -160,92 Z" fill="#b5534a" />
        <path d="M-212,-60 L-60,-60 L-40,112 C-80,110 -130,104 -160,92 Z" fill="#c76a5e" />
        <ellipse cx={0} cy={104} rx={100} ry={14} fill="#7a2a24" />
        <ellipse cx={0} cy={-60} rx={226} ry={60} fill="#f6f6f6" />
        <ellipse cx={0} cy={-62} rx={196} ry={46} fill="#d4d8dd" />
        <ellipse cx={0} cy={-56} rx={180} ry={36} fill="#fffaf0" />
        <ellipse cx={-40} cy={-62} rx={90} ry={14} fill="#ffffff" />
        {drinking ? (
          <ellipse cx={150} cy={-56} rx={30 + Math.sin(t * 14) * 8} ry={8} fill="none" stroke="#efe3cc" strokeWidth={4} />
        ) : null}
        <Steam t={t} />
      </g>
      {/* hands setting the bowl down */}
      {t > 33.3 && t < 35 ? (
        <g transform={`translate(${BOWL.x} ${BOWL.y + drop + handsUp})`} strokeLinecap="round">
          {[-1, 1].map((s) => (
            <g key={s}>
              <line x1={s * 330} y1={-760} x2={s * 222} y2={-55} stroke="#43262a" strokeWidth={42} />
              <line x1={s * 330} y1={-760} x2={s * 222} y2={-55} stroke="#f8caa6" strokeWidth={35} />
              <ellipse cx={s * 222} cy={-52} rx={24} ry={26} fill="#f8caa6" stroke="#43262a" strokeWidth={3.5} />
            </g>
          ))}
        </g>
      ) : null}
      {/* Meeku, facing left */}
      <g transform={`translate(${kx} ${KY}) scale(${-KS} ${KS})`}>
        <Kitten
          t={t}
          moving={moving}
          walk={phase}
          dip={dip}
          mood={mood}
          meow={meow}
          milk={t > 37.8}
          perk={r(t, 33.5, 33.9) * (1 - r(t, 34.3, 34.6))}
          lookY={t > 33.4 && t < 34.4 ? -0.4 : 0.3}
          tail={drinking ? 2 : 1}
        />
      </g>
      <Hearts t={t} t0={38.5} x={kx - 120} y={KY - 260} n={5} />
      <rect x={-600} y={-500} width={3200} height={2100} fill="#000" opacity={lin(t, 31.4, 31.7, 0.15, 0)} />
    </Cam>
  );
};
