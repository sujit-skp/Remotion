import React from "react";
import { AbsoluteFill } from "remotion";

// Still illustration: Mahadev in dhyana on a snowy rock, pale blue-grey line-art style.
// The figure is authored ~1130 units tall with the seat at y=0, then scaled into a 1080 square.

const SKIN = "#91a4ba";
const SKIN_SH = "#72859d";
const SKIN_HI = "#b8c6d6";
const LINE = "#2b3445";
const HAIR = "#3f4859";
const HAIR_HI = "#6b768b";
const TIGER = "#e9edf2";
const TIGER_DK = "#56606f";
const GOLD = "#e2a93b";
const BEAD = "#323845";

const ln = { stroke: LINE, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };

const LEGS =
  "M-100,-350 C-190,-340 -300,-290 -312,-220 C-318,-168 -268,-138 -180,-138 L180,-138 C268,-138 318,-168 312,-220 C300,-290 190,-340 100,-350 Z";
const TORSO =
  "M-30,-625 C-80,-622 -140,-615 -160,-580 C-172,-550 -162,-500 -142,-470 C-126,-430 -112,-400 -104,-336 L104,-336 C112,-400 126,-430 142,-470 C162,-500 172,-550 160,-580 C140,-615 80,-622 30,-625 Z";
const FACE =
  "M-55,-800 C-58,-842 -30,-862 0,-862 C30,-862 58,-842 55,-800 C60,-760 54,-714 32,-684 C19,-667 8,-659 0,-659 C-8,-659 -19,-667 -32,-684 C-54,-714 -60,-760 -55,-800 Z";

const beads = (n: number, x0: number, y0: number, sag: number) =>
  Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1);
    return { x: -x0 + 2 * x0 * t, y: y0 + sag * Math.sin(Math.PI * t) };
  });

// Outlined limb: dark stroke under a slightly thinner skin stroke
const Limb: React.FC<{ readonly d: string; readonly w: number; readonly fill?: string }> = ({ d, w, fill = SKIN }) => (
  <>
    <path d={d} stroke={LINE} strokeWidth={w + 7} fill="none" strokeLinecap="round" />
    <path d={d} stroke={fill} strokeWidth={w} fill="none" strokeLinecap="round" />
  </>
);

// Hand resting on the knee in gyan mudra: three relaxed fingers, thumb and index joined
const Hand: React.FC<{ readonly x: number; readonly y: number; readonly side: 1 | -1 }> = ({ x, y, side }) => (
  <g transform={`translate(${x},${y}) scale(${side},1)`}>
    <Limb d="M-12,10 q-6,26 -4,44" w={11} />
    <Limb d="M0,14 q-1,28 2,48" w={11} />
    <Limb d="M12,12 q5,24 10,40" w={10} />
    <ellipse cx={0} cy={0} rx={28} ry={24} fill={SKIN} stroke={LINE} strokeWidth={3.5} />
    <circle cx={-26} cy={6} r={10} {...ln} strokeWidth={3.5} fill={SKIN} />
    <path d="M-8,-6 q10,6 22,2" {...ln} strokeWidth={2} opacity={0.6} />
  </g>
);

const Stripes: React.FC<{ readonly id: string; readonly d: string; readonly xs: readonly number[]; readonly y0: number; readonly y1: number }> = ({
  id,
  d,
  xs,
  y0,
  y1,
}) => (
  <>
    <defs>
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
    </defs>
    <path d={d} fill={TIGER} stroke={LINE} strokeWidth={3.5} />
    <g clipPath={`url(#${id})`}>
      {xs.map((x, i) => (
        <path
          key={x}
          d={`M${x},${y0} q${i % 2 ? 14 : -10},${(y1 - y0) * 0.45} ${i % 2 ? -4 : 8},${y1 - y0}`}
          stroke={TIGER_DK}
          strokeWidth={6}
          fill="none"
          strokeLinecap="round"
        />
      ))}
    </g>
  </>
);

const Mahadev: React.FC = () => (
  <g>
    {/* long jata behind the shoulders */}
    {[1, -1].map((m) => (
      <g key={m} transform={`scale(${m},1)`}>
        <path
          d="M-50,-808 C-108,-780 -112,-716 -130,-670 C-150,-616 -132,-560 -172,-470 C-180,-446 -150,-440 -138,-456 C-104,-520 -116,-590 -98,-640 C-86,-684 -70,-734 -40,-772 Z"
          fill={HAIR}
          stroke={LINE}
          strokeWidth={3.5}
        />
        {["M-72,-772 C-98,-730 -104,-690 -118,-650 C-130,-610 -118,-560 -150,-490", "M-58,-760 C-82,-716 -88,-680 -104,-640 C-114,-600 -108,-560 -126,-520"].map((d) => (
          <path key={d} d={d} stroke={HAIR_HI} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        ))}
      </g>
    ))}

    {/* torso */}
    <path d={TORSO} fill={SKIN} stroke={LINE} strokeWidth={4} />
    <path d="M62,-620 C122,-612 154,-590 160,-580 C172,-550 162,-500 142,-470 C126,-430 112,-400 104,-336 L62,-336 C80,-420 94,-500 62,-620 Z" fill={SKIN_SH} opacity={0.7} />
    <path d="M-122,-592 C-142,-560 -142,-520 -126,-490" stroke={SKIN_HI} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} />
    <path d="M-96,-508 Q-50,-470 -6,-498 M96,-508 Q50,-470 6,-498" {...ln} strokeWidth={3} opacity={0.55} />
    <path d="M-40,-440 q10,6 20,0 M20,-440 q10,6 20,0 M-36,-400 q16,6 32,0" {...ln} strokeWidth={2.4} opacity={0.35} />
    <ellipse cx={0} cy={-372} rx={5} ry={7} fill={SKIN_SH} />

    {/* tiger-skin sash across the chest */}
    <path d="M-158,-590 L-110,-620 L146,-376 L100,-344 Z" fill={TIGER} stroke={LINE} strokeWidth={3.5} strokeLinejoin="round" />
    {Array.from({ length: 9 }, (_, i) => {
      const t = 0.06 + i * 0.11;
      const x = -134 + 257 * t;
      const y = -605 + 245 * t;
      return <path key={i} d={`M${x - 16},${y + 14} q${i % 2 ? 10 : 4},-10 ${i % 2 ? 20 : 26},-28`} stroke={TIGER_DK} strokeWidth={7} fill="none" strokeLinecap="round" />;
    })}

    {/* rudraksha malas and choker */}
    {[...beads(19, 60, -614, 120), ...beads(27, 84, -618, 232)].map((b, i) => (
      <circle key={i} cx={b.x} cy={b.y} r={6} fill={BEAD} stroke={LINE} strokeWidth={1.5} />
    ))}

    {/* neck */}
    <path d="M-26,-690 L-28,-618 C-10,-610 10,-610 28,-618 L26,-690 Z" fill={SKIN} stroke={LINE} strokeWidth={3.5} />
    <path d="M-24,-672 C-8,-660 8,-660 24,-672 L25,-650 C8,-640 -8,-640 -25,-650 Z" fill={SKIN_SH} opacity={0.8} />
    <path d="M-30,-630 C-10,-618 10,-618 30,-630" stroke={BEAD} strokeWidth={12} fill="none" strokeLinecap="round" />

    {/* arms */}
    <Limb d="M-148,-578 C-192,-518 -214,-462 -214,-410 C-214,-352 -236,-300 -254,-262" w={52} />
    <Limb d="M148,-578 C192,-518 214,-462 214,-410 C214,-352 236,-300 254,-262" w={52} fill={SKIN_SH} />
    <path d="M-160,-560 C-186,-520 -196,-480 -198,-440" stroke={SKIN_HI} strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.7} />
    <path d="M-200,-412 q-12,4 -22,-2 M200,-412 q12,4 22,-2" {...ln} strokeWidth={2.4} opacity={0.6} />
    {[-1, 1].map((s) => (
      <g key={s}>
        <path d={`M${s * 174},${-520} l${s * 46},${16}`} stroke={LINE} strokeWidth={17} strokeLinecap="round" />
        <path d={`M${s * 174},${-520} l${s * 46},${16}`} stroke={BEAD} strokeWidth={11} strokeLinecap="round" strokeDasharray="0.1 13" />
        <path d={`M${s * 226},${-306} l${s * 38},${14}`} stroke={LINE} strokeWidth={16} strokeLinecap="round" />
        <path d={`M${s * 226},${-306} l${s * 38},${14}`} stroke={BEAD} strokeWidth={10} strokeLinecap="round" strokeDasharray="0.1 12" />
      </g>
    ))}

    {/* Vasuki rising over the left shoulder */}
    <path d="M-40,-626 C-80,-630 -118,-640 -126,-700" stroke={LINE} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M-40,-626 C-80,-630 -118,-640 -126,-700" stroke="#7d8a9c" strokeWidth={15} fill="none" strokeLinecap="round" />
    <path d="M-126,-696 C-158,-704 -158,-752 -126,-764 C-94,-752 -94,-704 -126,-696 Z" fill="#7d8a9c" stroke={LINE} strokeWidth={3.5} />
    <ellipse cx={-126} cy={-728} rx={8} ry={15} fill="#cfd8e2" />
    <circle cx={-133} cy={-752} r={2.4} fill={LINE} />
    <circle cx={-119} cy={-752} r={2.4} fill={LINE} />

    {/* legs in padmasana with tiger-skin wrap */}
    <path d={LEGS} fill={SKIN} stroke={LINE} strokeWidth={4} />
    <path d="M40,-300 C160,-300 280,-270 300,-210 C300,-170 260,-150 180,-146 C200,-200 150,-260 40,-300 Z" fill={SKIN_SH} opacity={0.6} />
    <path d="M-300,-206 C-200,-248 -80,-262 60,-238 M300,-206 C200,-248 80,-262 -60,-238" {...ln} strokeWidth={3} opacity={0.6} />
    <ellipse cx={-120} cy={-266} rx={48} ry={20} fill={SKIN_HI} stroke={LINE} strokeWidth={3.5} transform="rotate(-12,-120,-266)" />
    <ellipse cx={120} cy={-266} rx={48} ry={20} fill={SKIN} stroke={LINE} strokeWidth={3.5} transform="rotate(12,120,-266)" />
    {[-1, 1].map((s) => (
      <path key={s} d={`M${s * 150},${-276} q${s * 6},-6 ${s * 12},-2 M${s * 152},${-266} q${s * 6},-6 ${s * 12},-2`} {...ln} strokeWidth={2} />
    ))}
    <Stripes id="wrap" d="M-112,-352 C-150,-330 -170,-300 -150,-278 L150,-278 C170,-300 150,-330 112,-352 Z" xs={[-140, -112, -84, -56, -28, 0, 28, 56, 84, 112, 140]} y0={-360} y1={-270} />
    <Stripes id="flap" d="M-62,-282 L62,-282 L44,-198 C20,-190 -20,-190 -44,-198 Z" xs={[-44, -22, 0, 22, 44]} y0={-290} y1={-190} />

    <Hand x={-262} y={-246} side={-1} />
    <Hand x={262} y={-246} side={1} />

    {/* jata bun with crescent */}
    <ellipse cx={0} cy={-902} rx={56} ry={48} fill={HAIR} stroke={LINE} strokeWidth={3.5} />
    <ellipse cx={0} cy={-960} rx={36} ry={32} fill={HAIR} stroke={LINE} strokeWidth={3.5} />
    <path d="M-42,-914 Q0,-934 42,-914 M-26,-966 Q0,-980 26,-966 M-34,-890 Q-10,-900 10,-892" stroke={HAIR_HI} strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M-52,-896 Q0,-878 52,-896" stroke={BEAD} strokeWidth={9} fill="none" strokeDasharray="0.1 15" strokeLinecap="round" />
    <defs>
      <mask id="crescent">
        <circle cx={62} cy={-930} r={34} fill="#fff" />
        <circle cx={76} cy={-944} r={29} fill="#000" />
      </mask>
    </defs>
    <g mask="url(#crescent)">
      <circle cx={62} cy={-930} r={34} fill={LINE} />
      <circle cx={62} cy={-930} r={30.5} fill={GOLD} />
    </g>

    {/* ears and kundal */}
    <ellipse cx={-58} cy={-770} rx={13} ry={23} fill={SKIN} stroke={LINE} strokeWidth={3.5} />
    <ellipse cx={58} cy={-770} rx={13} ry={23} fill={SKIN_SH} stroke={LINE} strokeWidth={3.5} />
    <circle cx={-60} cy={-732} r={12} fill="none" stroke={LINE} strokeWidth={8} />
    <circle cx={-60} cy={-732} r={12} fill="none" stroke={GOLD} strokeWidth={5} />
    <circle cx={60} cy={-732} r={12} fill="none" stroke={LINE} strokeWidth={8} />
    <circle cx={60} cy={-732} r={12} fill="none" stroke={GOLD} strokeWidth={5} />

    {/* face */}
    <path d={FACE} fill={SKIN} stroke={LINE} strokeWidth={4} />
    <path d="M30,-850 C54,-830 60,-770 50,-730 C44,-708 36,-694 28,-686 C40,-730 44,-790 30,-850 Z" fill={SKIN_SH} opacity={0.6} />
    <path d="M-42,-852 C-50,-830 -52,-808 -48,-788" stroke={SKIN_HI} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
    <path d="M-62,-772 C-72,-834 -42,-878 0,-878 C42,-878 72,-834 62,-772 C56,-812 34,-840 0,-842 C-34,-840 -56,-812 -62,-772 Z" fill={HAIR} stroke={LINE} strokeWidth={3.5} />
    {[-828, -819, -810].map((y) => (
      <path key={y} d={`M-38,${y + 3} Q0,${y - 4} 38,${y + 3}`} stroke="#f7f9fb" strokeWidth={4.4} fill="none" strokeLinecap="round" />
    ))}
    <path d="M0,-832 C6,-824 6,-812 0,-804 C-6,-812 -6,-824 0,-832 Z" fill={LINE} />
    <path d="M-44,-790 Q-26,-801 -8,-791 M44,-790 Q26,-801 8,-791" {...ln} strokeWidth={5} />
    <path d="M-40,-771 Q-25,-760 -10,-771 M40,-771 Q25,-760 10,-771" {...ln} strokeWidth={4} />
    <path d="M-40,-771 l-5,3 M40,-771 l5,3" {...ln} strokeWidth={3} />
    <path d="M-37,-778 Q-25,-773 -13,-778 M37,-778 Q25,-773 13,-778" {...ln} strokeWidth={1.6} opacity={0.5} />
    <path d="M-3,-772 C-5,-752 -10,-740 -9,-733 Q0,-726 9,-733" {...ln} strokeWidth={3} />
    <path d="M-17,-703 Q-8,-709 0,-705 Q8,-709 17,-703 M-17,-703 q-3,-3 -5,-1 M17,-703 q3,-3 5,-1" {...ln} strokeWidth={2.8} />
    <path d="M-14,-701 Q0,-690 14,-701 Q0,-697 -14,-701 Z" fill={SKIN_SH} />
  </g>
);

const Trishul: React.FC = () => (
  <g>
    <path d="M0,0 L0,-640" stroke={LINE} strokeWidth={15} strokeLinecap="round" />
    <path d="M0,0 L0,-640" stroke="#8793a3" strokeWidth={9} strokeLinecap="round" />
    <path d="M0,-640 C-50,-640 -62,-690 -52,-748 L-40,-738 C-44,-700 -36,-668 0,-664 Z" fill="#8793a3" stroke={LINE} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M0,-640 C50,-640 62,-690 52,-748 L40,-738 C44,-700 36,-668 0,-664 Z" fill="#8793a3" stroke={LINE} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M0,-800 L14,-730 L0,-650 L-14,-730 Z" fill="#a9b3c0" stroke={LINE} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M0,-790 L0,-660" stroke={LINE} strokeWidth={1.6} opacity={0.6} />
    <rect x={-16} y={-652} width={32} height={12} rx={4} fill={GOLD} stroke={LINE} strokeWidth={3} />
    {/* damru */}
    <path d="M-44,-560 C-44,-590 -30,-594 0,-574 C30,-594 44,-590 44,-560 C44,-530 30,-526 0,-546 C-30,-526 -44,-530 -44,-560 Z" fill="#6f7a89" stroke={LINE} strokeWidth={3.5} />
    <ellipse cx={-44} cy={-560} rx={9} ry={30} fill="#a9b3c0" stroke={LINE} strokeWidth={3} />
    <ellipse cx={44} cy={-560} rx={9} ry={30} fill="#a9b3c0" stroke={LINE} strokeWidth={3} />
    <path d="M-6,-560 L6,-560" stroke={GOLD} strokeWidth={10} />
    {beads(12, 14, -540, 0).map((_, i) => (
      <circle key={i} cx={Math.sin(i * 0.5) * 6} cy={-534 + i * 16} r={5.5} fill={BEAD} stroke={LINE} strokeWidth={1.4} />
    ))}
  </g>
);

const Rock: React.FC = () => {
  const faces: [string, string][] = [
    ["M-420,-10 L-300,-70 L300,-74 L430,-16 L380,20 L-380,24 Z", "#f3f6f9"],
    ["M-420,-10 L-380,24 L-400,90 L-460,70 Z", "#8b95a2"],
    ["M-380,24 L-160,28 L-190,110 L-400,90 Z", "#a6afba"],
    ["M-160,28 L60,26 L30,120 L-190,110 Z", "#7d8795"],
    ["M60,26 L260,24 L280,110 L30,120 Z", "#99a3af"],
    ["M260,24 L380,20 L470,80 L280,110 Z", "#6f7987"],
    ["M380,20 L430,-16 L500,40 L470,80 Z", "#b4bcc6"],
  ];
  return (
    <g>
      <ellipse cx={0} cy={125} rx={520} ry={16} fill="#c7d3de" opacity={0.6} />
      {faces.map(([d, c], i) => (
        <path key={i} d={d} fill={c} stroke={LINE} strokeWidth={3.5} strokeLinejoin="round" />
      ))}
      <path d="M-300,-40 L-200,-50 M80,-52 L220,-44 M-80,-6 L40,-8" stroke="#c9d2dc" strokeWidth={3} strokeLinecap="round" />
    </g>
  );
};

const Mountains: React.FC = () => (
  <g stroke="#aebbc8" strokeWidth={2.5} strokeLinejoin="round">
    <path d="M300,700 L540,300 L800,700" fill="none" />
    <path d="M110,760 L260,500 L330,560 L420,420 L560,760 Z" fill="#e3ebf2" />
    <path d="M260,500 L300,600 L330,560 M420,420 L440,540 L470,600" fill="none" />
    <path d="M620,760 L760,540 L820,600 L880,500 L1000,760 Z" fill="#e3ebf2" />
    <path d="M760,540 L790,640 M880,500 L900,620" fill="none" />
    <rect x={60} y={740} width={960} height={30} fill="url(#fog)" stroke="none" />
  </g>
);

export const ShivaLineart: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#edf6fa" }}>
    <svg viewBox="0 0 1080 1080" width="100%" height="100%">
      <defs>
        <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#edf6fa" stopOpacity="0" />
          <stop offset="1" stopColor="#edf6fa" />
        </linearGradient>
        <linearGradient id="ganga" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6fb8ec" />
          <stop offset="1" stopColor="#a8dcf7" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <Mountains />
      {/* Ganga springing from the jata and falling behind */}
      <path d="M540,252 C552,170 640,146 664,218 C688,300 652,420 710,560 C738,630 730,740 738,850" stroke="#2b3445" strokeWidth={50} fill="none" opacity={0.12} />
      <path d="M540,252 C552,170 640,146 664,218 C688,300 652,420 710,560 C738,630 730,740 738,850" stroke="url(#ganga)" strokeWidth={42} fill="none" strokeLinecap="round" />
      <path d="M552,236 C566,178 630,166 650,220 C670,300 636,420 694,560" stroke="#e6f6ff" strokeWidth={5} fill="none" strokeDasharray="30 22" strokeLinecap="round" />
      <g transform="translate(880,900) scale(0.92)">
        <Trishul />
      </g>
      <g transform="translate(540,900) scale(0.78)">
        <Rock />
      </g>
      <g transform="translate(540,866) scale(0.72) translate(0,138)">
        <Mahadev />
      </g>
    </svg>
  </AbsoluteFill>
);
