// Story props for "When You Die"
import React from "react";
import { random } from "remotion";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Cloud, HandText, Title } from "../../ExtremeWealth/lib/draw";
import { BLUE, FLOOR_Y, GOLD, INK, RED, TITLE_FONT, WHITE, ramp } from "../../ExtremeWealth/lib/theme";
import { STAGES, StageIcon } from "./icons";

type Pos = { readonly x: number; readonly y?: number; readonly s?: number };
const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

// A single tennis shoe (side view) with a worn-out toe
export const TennisShoe: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rotate?: number; readonly worn?: boolean }> = ({
  x,
  y,
  s = 1,
  rotate = 0,
  worn = true,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
    <path d="M -110 0 L -110 -60 Q -100 -90 -60 -92 L -20 -92 Q 10 -60 60 -50 Q 110 -40 112 -12 L 112 0 Z" fill={WHITE} strokeWidth={6} />
    <rect x={-116} y={-6} width={234} height={22} rx={10} fill="#e9e1d3" strokeWidth={6} />
    <path d="M -66 -60 Q -20 -40 20 -62 M -60 -36 Q -10 -20 40 -40" stroke={BLUE} strokeWidth={7} />
    {[-30, -12, 6].map((lx) => (
      <path key={lx} d={`M ${lx} -86 L ${lx + 18} -62`} strokeWidth={4} />
    ))}
    {worn && <ellipse cx={92} cy={-18} rx={16} ry={11} fill="#b58b62" strokeWidth={3} />}
  </g>
);

// Hospital from outside at dusk, with window ledges. Ledge rows at y = 290, 520, 750 (3rd floor = top).
export const HospitalExterior: React.FC<{ readonly now: number; readonly x?: number }> = ({ now, x = 820 }) => (
  <g>
    <Gradient id="dusk-sky" top="#ff9a6b" bottom="#ffd08a" />
    <circle cx={260} cy={640} r={140} fill="#fff0b3" stroke="none" opacity={0.9} />
    <Cloud x={340 + ((now * 10) % 200)} y={210} scale={0.45} fill="#ffc2a0" stroke="none" />
    <rect x={x} y={120} width={1300} height={FLOOR_Y - 120} fill="#f2e3d0" strokeWidth={7} />
    <rect x={x + 520} y={40} width={260} height={110} rx={10} fill={WHITE} strokeWidth={6} />
    <path d={`M ${x + 650} 62 L ${x + 650} 128 M ${x + 617} 95 L ${x + 683} 95`} stroke={RED} strokeWidth={16} />
    {[0, 1, 2].map((row) =>
      [0, 1, 2, 3].map((col) => {
        const wx = x + 90 + col * 300;
        const wy = 170 + row * 230;
        return (
          <g key={`${row}${col}`}>
            <rect x={wx} y={wy} width={200} height={130} rx={6} fill={(row + col) % 3 === 0 ? "#ffe9a8" : "#9fd3ff"} strokeWidth={5} />
            <path d={`M ${wx + 100} ${wy} L ${wx + 100} ${wy + 130}`} strokeWidth={4} />
            <rect x={wx - 20} y={wy + 130} width={240} height={18} rx={4} fill="#c9b49a" strokeWidth={5} />
          </g>
        );
      }),
    )}
    <HandText x={x + 60} y={180} text="3" size={40} color="#a0886d" />
    <Floor color="#9bc18a" stripe="#86ad76" />
  </g>
);

export const LightSwitch: React.FC<Pos & { readonly on: boolean }> = ({ x, y = 500, s = 1, on }) => (
  <g transform={at(x, y, s)}>
    <rect x={-80} y={-120} width={160} height={240} rx={18} fill="#f4efe6" strokeWidth={7} />
    <rect x={-30} y={-70} width={60} height={140} rx={10} fill="#d9d2c4" strokeWidth={5} />
    <rect x={-26} y={on ? -66 : 4} width={52} height={62} rx={8} fill={WHITE} strokeWidth={5} />
    <HandText x={0} y={-94} text="ON" size={26} color={on ? INK : "#b9b0a0"} />
    <HandText x={0} y={96} text="OFF" size={26} color={on ? "#b9b0a0" : INK} />
  </g>
);

// A pane of dark glass with a label; from `shatterAt` it bursts into flying shards
export const GlassWall: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly text: string;
  readonly now: number;
  readonly shatterAt: number;
}> = ({ x, y, w, h, text, now, shatterAt }) => {
  const t = now - shatterAt;
  if (t < 0) {
    return (
      <g>
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={10} fill="#3a2f5c" fillOpacity={0.85} strokeWidth={8} />
        <path d={`M ${x - w / 2 + 40} ${y - h / 2 + 40} L ${x - w / 2 + 120} ${y - h / 2 + 40}`} stroke={WHITE} strokeWidth={8} opacity={0.4} />
        <Title x={x} y={y} text={text} size={120} color="#c9c1e6" />
      </g>
    );
  }
  const cols = 6;
  const rows = 4;
  return (
    <g>
      {new Array(cols * rows).fill(true).map((_, i) => {
        const cx = x - w / 2 + ((i % cols) + 0.5) * (w / cols);
        const cy = y - h / 2 + (Math.floor(i / cols) + 0.5) * (h / rows);
        const vx = (cx - x) * 2.4 + (random(`gvx${i}`) - 0.5) * 500;
        const vy = (cy - y) * 2 - 300 + (random(`gvy${i}`) - 0.5) * 300;
        const px = cx + vx * t;
        const py = cy + vy * t + 900 * t * t;
        const sz = 40 + random(`gsz${i}`) * 40;
        return (
          <path
            key={i}
            d={`M ${px - sz / 2} ${py - sz / 3} L ${px + sz / 2} ${py - sz / 2} L ${px + sz / 3} ${py + sz / 2} Z`}
            fill="#8f84c4"
            fillOpacity={0.8}
            strokeWidth={4}
            transform={`rotate(${t * (random(`gr${i}`) - 0.5) * 900} ${px} ${py})`}
            opacity={ramp(t, 0.5, 1.1, 1, 0)}
          />
        );
      })}
    </g>
  );
};

// Half-circle gauge; value 0–1.25 (past 1 the needle pins over the top)
export const RealMeter: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly value: number; readonly now: number }> = ({ x, y, s = 1, value, now }) => {
  // Past the top of the scale the needle pins at the end and trembles
  const v = value > 1 ? 0.97 + Math.sin(now * 40) * 0.02 : value;
  const a = Math.PI * (1 - v);
  return (
    <g transform={at(x, y, s)}>
      <path d="M -220 0 A 220 220 0 0 1 220 0 Z" fill={WHITE} strokeWidth={7} />
      <path d="M -190 0 A 190 190 0 0 1 -95 -164" stroke="#b9c0c8" strokeWidth={26} />
      <path d="M -95 -164 A 190 190 0 0 1 95 -164" stroke="#8fd0ff" strokeWidth={26} />
      <path d="M 95 -164 A 190 190 0 0 1 190 0" stroke={GOLD} strokeWidth={26} />
      <path d={`M 0 0 L ${Math.cos(a) * 170} ${-Math.sin(a) * 170}`} stroke={RED} strokeWidth={10} />
      <circle cx={0} cy={0} r={18} fill={INK} />
      <HandText x={0} y={50} text="HOW REAL?" size={40} />
    </g>
  );
};

// A lab placard that says SCIENCE; `crack` 0–1 draws cracks across it
export const SciencePlaque: React.FC<Pos & { readonly crack: number }> = ({ x, y = FLOOR_Y, s = 1, crack }) => (
  <g transform={at(x, y, s)}>
    <path d="M -200 0 L -160 -120 M 200 0 L 160 -120" strokeWidth={12} stroke="#8a5a3c" />
    <rect x={-330} y={-420} width={660} height={320} rx={16} fill={WHITE} strokeWidth={8} />
    <g transform="translate(-200 -260)" strokeWidth={5} stroke={BLUE}>
      <ellipse rx={70} ry={26} />
      <ellipse rx={70} ry={26} transform="rotate(60)" />
      <ellipse rx={70} ry={26} transform="rotate(-60)" />
      <circle r={12} fill={BLUE} />
    </g>
    <text x={60} y={-250} textAnchor="middle" dominantBaseline="middle" fontFamily={TITLE_FONT} fontSize={96} fill={INK} stroke="none">
      SCIENCE
    </text>
    {crack > 0 && (
      <path
        d="M -40 -420 L -10 -340 L -60 -300 L 20 -230 L -20 -170 L 30 -100 M -10 -340 L 80 -360 L 150 -330 M 20 -230 L 140 -210 L 230 -240 M -60 -300 L -180 -330"
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset={1 - crack}
        strokeWidth={7}
      />
    )}
  </g>
);

// Texas: desert road, a pole and a crumpled car. `crash` 0–1 slides the car into the pole.
export const TexasPanel: React.FC<{ readonly crash: number }> = ({ crash }) => {
  const cx = 150 + 420 * crash;
  return (
    <g>
      <Gradient id="tx-sky" top="#ffb86b" bottom="#ffe0a3" />
      <path d="M -80 720 Q 300 640 600 700 T 1040 690 L 1040 1160 L -80 1160 Z" fill="#e8a765" stroke="none" />
      <rect x={-80} y={820} width={1120} height={120} fill="#6b6b73" stroke="none" />
      <path d="M -80 880 L 1040 880" stroke={GOLD} strokeWidth={8} strokeDasharray="50 40" />
      <g transform="translate(160 800)">
        <path d="M 0 0 L 0 -200 M 0 -120 Q -50 -120 -50 -170 M 0 -90 Q 50 -90 50 -150" stroke="#3f8f4a" strokeWidth={34} />
      </g>
      <path d="M 720 830 L 720 380 M 660 420 L 780 420" strokeWidth={14} stroke="#8a5a3c" />
      <g transform={`translate(${cx} 860) rotate(${crash >= 1 ? -6 : 0})`}>
        <path d={`M -150 0 L -150 -60 Q -120 -120 -40 -120 L 40 -120 Q 90 -110 ${120 - 30 * crash} -60 L ${150 - 40 * crash} -50 L ${150 - 40 * crash} 0 Z`} fill={RED} strokeWidth={6} />
        <rect x={-100} y={-108} width={110} height={44} rx={8} fill="#bfe6ff" strokeWidth={5} />
        {[-90, 80].map((wx) => (
          <circle key={wx} cx={wx} cy={0} r={30} fill={INK} />
        ))}
      </g>
    </g>
  );
};

// London: rainy blue-grey sky, a clock tower and a hospital with an H sign
export const LondonPanel: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Gradient id="ldn-sky" top="#7f93b5" bottom="#c3cfe0" />
    <g transform="translate(170 900)">
      <rect x={-50} y={-560} width={100} height={560} fill="#c9b27a" strokeWidth={6} />
      <path d="M -60 -560 L 0 -680 L 60 -560 Z" fill="#6b5a3a" strokeWidth={6} />
      <circle cx={0} cy={-480} r={34} fill={WHITE} strokeWidth={5} />
      <path d="M 0 -480 L 0 -500 M 0 -480 L 14 -474" strokeWidth={4} />
    </g>
    <rect x={330} y={420} width={560} height={480} fill="#e9eef5" strokeWidth={7} />
    <rect x={530} y={340} width={160} height={100} rx={10} fill={WHITE} strokeWidth={6} />
    <text x={610} y={396} textAnchor="middle" dominantBaseline="middle" fontFamily={TITLE_FONT} fontSize={70} fill={BLUE} stroke="none">
      H
    </text>
    {[0, 1].map((row) =>
      [0, 1, 2].map((col) => <rect key={`${row}${col}`} x={380 + col * 170} y={480 + row * 170} width={120} height={100} rx={6} fill="#ffe9a8" strokeWidth={5} />),
    )}
    <rect x={-80} y={900} width={1120} height={260} fill="#6f7a88" stroke="none" />
    <path d="M -80 900 L 1040 900" strokeWidth={6} />
    {new Array(26).fill(true).map((_, i) => {
      const rx = random(`rain${i}`) * 1000;
      const ry = ((random(`rainy${i}`) * 900 + now * 900) % 900) + 20;
      return <path key={i} d={`M ${rx} ${ry} L ${rx - 10} ${ry + 34}`} stroke="#eef3fa" strokeWidth={4} opacity={0.7} />;
    })}
  </g>
);

// An account on a card: a title and the stages it included (false = missing)
export const StoryCard: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s?: number;
  readonly title?: string;
  readonly stages?: readonly boolean[];
  readonly rotate?: number;
  readonly shown?: number;
  readonly glow?: number;
}> = ({ x, y, s = 1, title, stages = [true, true, true, true, true, true], rotate = 0, shown = 6, glow = 0 }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      {glow > 0 && <rect x={-250} y={-110} width={500} height={220} rx={24} fill="#fff1a8" stroke="none" opacity={glow * 0.8} />}
      <rect x={-230} y={-90} width={460} height={180} rx={14} fill="#fffaf0" strokeWidth={6} />
      {title && <HandText x={-210} y={-58} text={title} size={30} anchor="start" color="#7a6a55" />}
      {STAGES.map((st, i) =>
        i < shown && stages[i] ? (
          <StageIcon key={st.key} stage={st.key} x={-175 + i * 70} y={20} s={0.3} />
        ) : (
          <circle key={st.key} cx={-175 + i * 70} cy={20} r={22} fill="none" stroke="#d8cfbf" strokeWidth={4} strokeDasharray="6 6" />
        ),
      )}
    </g>
  );

// A framed postcard showing a slice of a 1040-wide story panel (children are in panel coordinates)
export const Postcard: React.FC<{
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly s?: number;
  readonly rotate?: number;
  readonly opacity?: number;
  readonly children: React.ReactNode;
}> = ({ id, x, y, s = 1, rotate = 0, opacity = 1, children }) =>
  s < 0.01 || opacity <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`} opacity={opacity}>
      <rect x={-280} y={-210} width={560} height={420} rx={16} fill={WHITE} strokeWidth={7} />
      <defs>
        <clipPath id={id}>
          <rect x={-260} y={-190} width={520} height={380} rx={8} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <g transform="translate(-260 -190) scale(0.5) translate(0 -300)">{children}</g>
      </g>
      <rect x={-260} y={-190} width={520} height={380} rx={8} strokeWidth={4} />
    </g>
  );
