import React from "react";

// Full-colour flat-vector Mahadev in padmasana. Authored large (~1130 units tall, seat at y=0)
// and scaled down by the caller. Light comes from the halo behind, so the left side is lit.

const SKIN = "#86b9e8";
const SKIN_SH = "#5f92c9";
const SKIN_HI = "#b3d6f5";
const LINE = "#1f2d57";
const HAIR = "#2e2440";
const HAIR_HI = "#4e3f66";
const TIGER = "#e8962f";
const TIGER_DK = "#3a1e0c";
const GOLD = "#f2c14e";
const BEAD = "#8a4b2a";

const ln = { stroke: LINE, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };

const LEGS =
  "M-100,-350 C-180,-340 -290,-290 -300,-220 C-305,-170 -260,-140 -180,-140 L180,-140 C260,-140 305,-170 300,-220 C290,-290 180,-340 100,-350 Z";
const TORSO =
  "M-30,-625 C-80,-622 -140,-615 -158,-580 C-170,-550 -160,-500 -140,-470 C-125,-430 -110,-400 -100,-340 L100,-340 C110,-400 125,-430 140,-470 C160,-500 170,-550 158,-580 C140,-615 80,-622 30,-625 Z";
const FACE =
  "M-55,-800 C-58,-842 -30,-862 0,-862 C30,-862 58,-842 55,-800 C60,-760 52,-716 30,-686 C18,-669 8,-660 0,-660 C-8,-660 -18,-669 -30,-686 C-52,-716 -60,-760 -55,-800 Z";
const ARM_L = "M-146,-578 C-188,-518 -206,-462 -203,-410 C-200,-352 -214,-298 -230,-258";
const ARM_R = "M146,-578 C188,-518 206,-462 203,-410 C200,-352 214,-298 230,-258";

const beads = (n: number, x0: number, y0: number, sag: number) =>
  Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1);
    return { x: -x0 + 2 * x0 * t, y: y0 + sag * Math.sin(Math.PI * t) };
  });

const Arm: React.FC<{ readonly d: string; readonly side: 1 | -1 }> = ({ d, side }) => (
  <g>
    <path d={d} stroke={LINE} strokeWidth={58} fill="none" strokeLinecap="round" />
    <path d={d} stroke={side < 0 ? SKIN : SKIN_SH} strokeWidth={51} fill="none" strokeLinecap="round" />
    <path d={d} stroke={side < 0 ? SKIN_HI : SKIN} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.6} transform={`translate(${side * -12},0)`} />
    {/* gold armlet and rudraksha bracelet */}
    <path d={`M${side * 172},${-512} l${side * 44},${14}`} stroke={GOLD} strokeWidth={12} strokeLinecap="round" />
    {[0, 1, 2, 3, 4].map((i) => (
      <circle key={i} cx={side * (206 + i * 7)} cy={-300 + i * 3} r={6} fill={BEAD} stroke={LINE} strokeWidth={1.5} />
    ))}
    {/* hand resting on the knee in gyan mudra */}
    <ellipse cx={side * 238} cy={-246} rx={28} ry={23} fill={SKIN} stroke={LINE} strokeWidth={3} />
    <circle cx={side * 248} cy={-240} r={8} {...ln} strokeWidth={3} />
    <path d={`M${side * 222},${-236} q${side * 10},10 ${side * 26},6`} {...ln} strokeWidth={2.4} />
  </g>
);

export const MahadevColor: React.FC<{ readonly eye: number; readonly pulse: number; readonly breathe: number }> = ({ eye, pulse, breathe }) => (
  <g transform="translate(0,150)">
    <defs>
      <clipPath id="legsClip">
        <path d={LEGS} />
      </clipPath>
      <clipPath id="asanaClip">
        <ellipse cx={0} cy={-132} rx={350} ry={34} />
      </clipPath>
    </defs>

    {/* tiger-skin asana */}
    <ellipse cx={0} cy={-132} rx={350} ry={34} fill={TIGER} stroke={LINE} strokeWidth={3} />
    <g clipPath="url(#asanaClip)">
      {[-300, -220, -140, -60, 20, 100, 180, 260].map((x) => (
        <path key={x} d={`M${x},-170 q14,30 4,80`} stroke={TIGER_DK} strokeWidth={10} fill="none" strokeLinecap="round" />
      ))}
    </g>

    {/* long jata falling behind the shoulders */}
    {[1, -1].map((m) => (
      <g key={m} transform={`scale(${m},1)`}>
        <path
          d="M-52,-806 C-100,-772 -106,-722 -124,-682 C-146,-630 -126,-592 -164,-538 C-174,-516 -148,-510 -132,-524 C-104,-560 -112,-602 -94,-642 C-84,-682 -68,-732 -42,-770 Z"
          fill={HAIR}
          stroke={LINE}
          strokeWidth={3}
        />
        <path d="M-70,-770 C-96,-730 -100,-690 -114,-652 C-124,-622 -118,-596 -140,-560" stroke={HAIR_HI} strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    ))}

    <g transform={`translate(0,${-340}) scale(1,${1 + breathe * 0.012}) translate(0,340)`}>
      {/* torso */}
      <path d={TORSO} fill={SKIN} stroke={LINE} strokeWidth={3.5} />
      <path d="M60,-620 C120,-612 152,-590 158,-580 C170,-550 160,-500 140,-470 C125,-430 110,-400 100,-340 L60,-340 C78,-420 92,-500 60,-620 Z" fill={SKIN_SH} opacity={0.75} />
      <path d="M-120,-590 C-140,-560 -140,-520 -125,-490" stroke={SKIN_HI} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
      <path d="M-92,-505 Q-48,-468 -6,-496" {...ln} strokeWidth={2.4} opacity={0.45} />
      <path d="M92,-505 Q48,-468 6,-496" {...ln} strokeWidth={2.4} opacity={0.45} />
      <ellipse cx={0} cy={-385} rx={5} ry={7} fill={SKIN_SH} />

      {/* rudraksha malas */}
      {[...beads(19, 62, -606, 128), ...beads(25, 78, -612, 210)].map((b, i) => (
        <circle key={i} cx={b.x} cy={b.y} r={7} fill={BEAD} stroke={LINE} strokeWidth={1.6} />
      ))}

      {/* neck */}
      <path d="M-26,-690 L-28,-618 C-10,-610 10,-610 28,-618 L26,-690 Z" fill={SKIN} stroke={LINE} strokeWidth={3} />
      <path d="M-24,-672 C-8,-660 8,-660 24,-672 L25,-650 C8,-640 -8,-640 -25,-650 Z" fill={SKIN_SH} opacity={0.8} />
      <path d="M-18,-630 Q0,-624 18,-630" stroke="#2d4f8a" strokeWidth={4} fill="none" opacity={0.5} />

      {/* Vasuki coiled at the neck, hood rising by the right shoulder */}
      <path d="M-44,-626 C-20,-596 20,-596 44,-626 C60,-645 70,-668 72,-690" stroke={LINE} strokeWidth={20} fill="none" strokeLinecap="round" />
      <path d="M-44,-626 C-20,-596 20,-596 44,-626 C60,-645 70,-668 72,-690" stroke="#3f9a5e" strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M-40,-622 C-18,-602 18,-602 40,-622" stroke="#bfe39a" strokeWidth={4} fill="none" strokeDasharray="6 8" />
      <path d="M72,-690 C54,-700 52,-730 72,-742 C92,-730 90,-700 72,-690 Z" fill="#3f9a5e" stroke={LINE} strokeWidth={3} />
      <ellipse cx={72} cy={-718} rx={6} ry={10} fill="#bfe39a" />
      <circle cx={67} cy={-732} r={2} fill={LINE} />
      <circle cx={77} cy={-732} r={2} fill={LINE} />

      <Arm d={ARM_L} side={-1} />
      <Arm d={ARM_R} side={1} />
    </g>

    {/* legs in padmasana, wrapped in tiger skin */}
    <path d={LEGS} fill={TIGER} stroke={LINE} strokeWidth={3.5} />
    <g clipPath="url(#legsClip)">
      {[-260, -200, -140, -80, -20, 40, 100, 160, 220, 280].map((x, i) => (
        <path key={x} d={`M${x},-360 q${i % 2 ? 18 : -14},60 ${i % 2 ? 4 : 10},140`} stroke={TIGER_DK} strokeWidth={11} fill="none" strokeLinecap="round" />
      ))}
      <path d="M-300,-150 L300,-150 L300,-130 L-300,-130 Z" fill="#b8661f" opacity={0.5} />
      <path d="M-292,-205 C-200,-246 -80,-262 60,-236 M292,-205 C200,-246 80,-262 -60,-236" {...ln} strokeWidth={3} opacity={0.55} />
    </g>
    <path d="M-100,-350 C-60,-330 60,-330 100,-350" {...ln} strokeWidth={3} />
    {/* soles resting on the thighs */}
    <ellipse cx={-118} cy={-262} rx={46} ry={19} fill={SKIN} stroke={LINE} strokeWidth={3} transform="rotate(-12,-118,-262)" />
    <ellipse cx={118} cy={-262} rx={46} ry={19} fill={SKIN_SH} stroke={LINE} strokeWidth={3} transform="rotate(12,118,-262)" />

    {/* ---------- head ---------- */}
    {/* jata bun with crescent and Ganga */}
    <ellipse cx={0} cy={-900} rx={54} ry={46} fill={HAIR} stroke={LINE} strokeWidth={3} />
    <ellipse cx={0} cy={-956} rx={34} ry={31} fill={HAIR} stroke={LINE} strokeWidth={3} />
    <path d="M-40,-910 Q0,-930 40,-910 M-26,-962 Q0,-976 26,-962" stroke={HAIR_HI} strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M-50,-896 Q0,-880 50,-896" stroke={BEAD} strokeWidth={8} fill="none" strokeDasharray="0.1 14" strokeLinecap="round" />
    <path d="M24,-940 A26,26 0 1,0 62,-896 A20,20 0 1,1 24,-940 Z" fill="#fff5cf" stroke="#c9a24a" strokeWidth={2} />
    <path d="M-6,-986 C-24,-1010 -40,-1000 -46,-980" stroke="#cfeaff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.9} />

    {/* ears and kundal */}
    <ellipse cx={-58} cy={-770} rx={13} ry={23} fill={SKIN} stroke={LINE} strokeWidth={3} />
    <ellipse cx={58} cy={-770} rx={13} ry={23} fill={SKIN_SH} stroke={LINE} strokeWidth={3} />
    <circle cx={-60} cy={-734} r={11} fill="none" stroke={GOLD} strokeWidth={5} />
    <circle cx={60} cy={-734} r={11} fill="none" stroke={GOLD} strokeWidth={5} />

    {/* face */}
    <path d={FACE} fill={SKIN} stroke={LINE} strokeWidth={3.5} />
    <path d="M30,-850 C54,-830 60,-770 50,-730 C44,-708 36,-694 28,-686 C40,-730 44,-790 30,-850 Z" fill={SKIN_SH} opacity={0.55} />
    <ellipse cx={-30} cy={-728} rx={14} ry={9} fill="#f0a6c4" opacity={0.35} />
    <ellipse cx={30} cy={-728} rx={14} ry={9} fill="#f0a6c4" opacity={0.3} />
    <path d="M-40,-850 C-48,-830 -50,-810 -46,-790" stroke={SKIN_HI} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />

    {/* hairline framing the forehead */}
    <path d="M-62,-772 C-72,-834 -42,-876 0,-876 C42,-876 72,-834 62,-772 C56,-812 34,-838 0,-840 C-34,-838 -56,-812 -62,-772 Z" fill={HAIR} stroke={LINE} strokeWidth={3} />

    {/* tripundra and third eye */}
    {[-826, -817, -808].map((y, i) => (
      <path key={y} d={`M-38,${y + 3} Q0,${y - 4} 38,${y + 3}`} stroke="#fbf7ee" strokeWidth={4.2} fill="none" strokeLinecap="round" opacity={0.95 - i * 0.05} />
    ))}
    <ellipse cx={0} cy={-817} rx={4.5} ry={10} fill="#d8322a" stroke="#7a1410" strokeWidth={1.2} />
    <ellipse cx={0} cy={-817} rx={2.6} ry={8 * eye} fill="#ffd36a" filter="url(#goldGlow)" />
    <circle cx={0} cy={-817} r={14 + pulse * 700} fill="none" stroke="#ffd98a" strokeWidth={10 * (1 - pulse)} opacity={(1 - pulse) * eye} />

    {/* brows, serene closed eyes, nose, lips */}
    <path d="M-44,-790 Q-26,-801 -8,-791" {...ln} strokeWidth={5} />
    <path d="M44,-790 Q26,-801 8,-791" {...ln} strokeWidth={5} />
    <path d="M-40,-771 Q-25,-760 -10,-771" {...ln} strokeWidth={4} />
    <path d="M40,-771 Q25,-760 10,-771" {...ln} strokeWidth={4} />
    <path d="M-40,-771 l-5,3 M40,-771 l5,3" {...ln} strokeWidth={3} />
    <path d="M-37,-778 Q-25,-773 -13,-778 M37,-778 Q25,-773 13,-778" {...ln} strokeWidth={1.6} opacity={0.5} />
    <path d="M-3,-772 C-5,-752 -10,-740 -9,-733 Q0,-726 9,-733" {...ln} strokeWidth={2.8} />
    <path d="M-17,-703 Q-8,-709 0,-705 Q8,-709 17,-703" {...ln} strokeWidth={2.6} />
    <path d="M-15,-702 Q0,-690 15,-702 Q0,-697 -15,-702 Z" fill="#4c6fa8" />
    <path d="M-17,-703 q-3,-3 -5,-1 M17,-703 q3,-3 5,-1" {...ln} strokeWidth={2} />
  </g>
);
