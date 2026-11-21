// Small icons for the six stages of the journey (each fits a ~200 px box around 0,0)
import React from "react";
import { Figure } from "../../ExtremeWealth/lib/Figure";
import { GOLD, INK, RED, WHITE } from "../../ExtremeWealth/lib/theme";

export type Stage = "body" | "tunnel" | "light" | "family" | "review" | "border";

export const STAGES: readonly { readonly key: Stage; readonly label: string; readonly color: string }[] = [
  { key: "body", label: "OUT OF BODY", color: "#6fd3ff" },
  { key: "tunnel", label: "TUNNEL", color: "#7b4bd6" },
  { key: "light", label: "LIGHT", color: GOLD },
  { key: "family", label: "LOVED ONES", color: "#ff8fb1" },
  { key: "review", label: "LIFE REVIEW", color: "#ff8a3d" },
  { key: "border", label: "THE BORDER", color: "#2f9e44" },
];

const HEART = "M 0 12 C -34 -10 -20 -36 0 -20 C 20 -36 34 -10 0 12 Z";

const Body = () => (
  <g>
    <rect x={-90} y={50} width={180} height={22} rx={8} fill="#9aa7b4" />
    <rect x={-84} y={30} width={168} height={24} rx={10} fill={WHITE} strokeWidth={5} />
    <path d="M -20 -10 L -20 -60" strokeWidth={4} strokeDasharray="8 10" stroke="#3aa0d8" />
    <Figure x={0} y={-10} scale={0.3} ghost shirt="#bfefff" face="#f4feff" hat="cap" hatColor="#8cc8ff" expression="happy" leftArm={140} rightArm={140} />
  </g>
);

const TunnelIcon = () => (
  <g>
    {[90, 68, 48, 30].map((r, i) => (
      <ellipse key={r} cx={0} cy={0} rx={r} ry={r * 0.8} fill={["#2a1450", "#3b1d6e", "#50309a", "#7a5cc8"][i]} strokeWidth={5} />
    ))}
    <circle cx={0} cy={0} r={14} fill="#fffbe6" stroke="none" />
  </g>
);

const LightIcon = () => (
  <g>
    {new Array(12).fill(true).map((_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return <path key={i} d={`M ${Math.cos(a) * 58} ${Math.sin(a) * 58} L ${Math.cos(a) * 88} ${Math.sin(a) * 88}`} stroke={GOLD} strokeWidth={9} />;
    })}
    <circle cx={0} cy={0} r={48} fill="#fff3b0" stroke={GOLD} strokeWidth={7} />
  </g>
);

const Family = () => (
  <g>
    <Figure x={-42} y={80} scale={0.3} shirt="#ff8fb1" hair="bun" hairColor="#d9d9d9" expression="happy" rightArm={70} />
    <Figure x={42} y={80} scale={0.3} shirt="#6c8cff" hair="short" hairColor="#d9d9d9" glasses expression="happy" leftArm={70} />
    <path d={HEART} transform="translate(0 -52) scale(1.1)" fill={RED} strokeWidth={4} />
  </g>
);

const Review = () => (
  <g>
    <rect x={-92} y={-60} width={184} height={120} rx={10} fill={INK} />
    {[-72, -36, 0, 36, 72].map((x) => (
      <g key={x}>
        <rect x={x - 8} y={-54} width={16} height={12} rx={2} fill={WHITE} stroke="none" />
        <rect x={x - 8} y={42} width={16} height={12} rx={2} fill={WHITE} stroke="none" />
      </g>
    ))}
    <rect x={-80} y={-34} width={74} height={68} rx={6} fill="#ffd27a" stroke="none" />
    <rect x={6} y={-34} width={74} height={68} rx={6} fill="#ffb3c7" stroke="none" />
    <path d={HEART} transform="translate(-43 2) scale(0.9)" fill={RED} stroke="none" />
    <circle cx={43} cy={-4} r={14} fill={WHITE} stroke="none" />
    <path d="M 29 22 Q 43 10 57 22" stroke={WHITE} strokeWidth={6} />
  </g>
);

const Border = () => (
  <g>
    <path d="M -95 30 Q -60 10 -30 30 T 30 30 T 95 30 L 95 70 L -95 70 Z" fill="#6fc3ff" strokeWidth={5} />
    <path d="M -80 50 Q -60 40 -40 50 M 10 55 Q 30 45 50 55" stroke={WHITE} strokeWidth={4} />
    <path d="M -60 10 L -60 -80 M -60 -80 L 40 -80 L 40 -30 L -60 -30" strokeWidth={6} />
    <path d="M 70 -10 Q 90 -60 50 -70 M 62 -86 L 48 -70 L 66 -56" stroke={RED} strokeWidth={7} />
  </g>
);

const ICONS: Record<Stage, React.FC> = { body: Body, tunnel: TunnelIcon, light: LightIcon, family: Family, review: Review, border: Border };

export const StageIcon: React.FC<{ readonly stage: Stage; readonly x: number; readonly y: number; readonly s?: number; readonly rotate?: number }> = ({
  stage,
  x,
  y,
  s = 1,
  rotate = 0,
}) => {
  if (s < 0.01) {
    return null;
  }
  const C = ICONS[stage];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      <C />
    </g>
  );
};
