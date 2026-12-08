// Story 15 (Teeth) thumbnails + community cards — drawn from the film's own cast, props, and microbes (ai-content: no).
// Long-form: 1920×1080 → --scale=2 → 4K PNG; cards: 1080×1080 → --scale=2 → 2160×2160.
// Logo top-left via branded() (thumbs-entry.tsx), so titles and faces stay clear of top-left and bottom-right.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Hand, INK, Nina, Owen, PAL, Student } from "./lib/cast";
import { BrainSide, Mark } from "./lib/kit";
import { Gingivalis } from "./lib/microbes";
import { GumPack, Mirror, StinkCloud, Toothbrush, ToothpasteTube } from "./lib/props";
import { useSid } from "./lib/view";

const HEAVY = "'Arial Black', 'Arial Bold', Impact, sans-serif";

const Scene: React.FC<{ readonly bg: string; readonly children: React.ReactNode }> = ({ bg, children }) => (
  <AbsoluteFill style={{ background: bg }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <g stroke={PAL.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {children}
      </g>
    </svg>
  </AbsoluteFill>
);

const Glow: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly c: string; readonly o?: number }> = ({
  x,
  y,
  r,
  c,
  o = 0.6,
}) => {
  const id = `tg${useSid()}`;
  return (
    <g>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={c} stopOpacity={o} />
          <stop offset="1" stopColor={c} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} stroke="none" />
    </g>
  );
};

/** Bold high-contrast thumbnail headline with thick black outline and drop shadow. */
const ThumbLine: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly t: string;
  readonly size: number;
  readonly color?: string;
  readonly anchor?: "start" | "middle" | "end";
}> = ({ x, y, t, size, color = "#ffffff", anchor = "middle" }) => (
  <g>
    <text
      x={x + 8}
      y={y + 10}
      textAnchor={anchor}
      fontFamily={HEAVY}
      fontWeight={900}
      fontSize={size}
      letterSpacing={-2}
      fill="#000000"
      stroke="#000000"
      strokeWidth={26}
      strokeLinejoin="round"
      paintOrder="stroke"
      opacity={0.78}
    >
      {t}
    </text>
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontFamily={HEAVY}
      fontWeight={900}
      fontSize={size}
      letterSpacing={-2}
      fill={color}
      stroke="#000000"
      strokeWidth={24}
      strokeLinejoin="round"
      paintOrder="stroke"
    >
      {t}
    </text>
  </g>
);

// 1. NB-Thumb1 "14 DAYS = STONE": Owen close-up, worried, tartar teeth circled in red, text on the right.
export const Thumb1: React.FC = () => {
  const ox = 520;
  const oy = 1910;
  const s = 4.65;
  return (
    <AbsoluteFill>
      <Scene bg="linear-gradient(135deg, #1b4d5c 0%, #2a9d8f 48%, #f4a261 100%)">
        <Glow x={540} y={470} r={540} c="#fff3cc" o={0.75} />
        <Glow x={1410} y={560} r={560} c="#ffd166" o={0.35} />

        {/* Owen close-up, worried, tartar teeth circled (arms down, out of frame) */}
        <Owen x={ox} y={oy} scale={s} facing={1} expression="worried" teeth="tartar" sweat={3} leftArm={10} rightArm={10} />
        <ellipse cx={ox + 20} cy={oy - 295 * s} rx={125} ry={78} fill="none" stroke="#ff3b30" strokeWidth={12} strokeDasharray="34 18" />
        <ThumbLine x={1400} y={470} t="14 DAYS" size={176} color="#ffffff" />
        <ThumbLine x={1400} y={690} t="= STONE" size={176} color="#ffd34e" />
      </Scene>
    </AbsoluteFill>
  );
};

// 2. NB-Thumb2 "IT REACHED THE BRAIN?": P. gingivalis climbing a red blood vessel toward BrainSide on right; Owen worried left; text top-right.
export const Thumb2: React.FC = () => (
  <AbsoluteFill>
    <Scene bg="linear-gradient(135deg, #1f1738 0%, #521f42 55%, #8f2d4b 100%)">
      <Glow x={1520} y={640} r={460} c="#ffb3d1" o={0.5} />
      <Glow x={960} y={670} r={420} c="#ff758f" o={0.45} />
      <Glow x={280} y={660} r={380} c="#a8e6cf" o={0.45} />

      {/* Ascending red blood vessel highway toward the brain */}
      <path d="M 300 970 Q 820 820 1480 640" fill="none" stroke={INK} strokeWidth={186} />
      <path d="M 300 970 Q 820 820 1480 640" fill="none" stroke="#d95252" strokeWidth={172} />
      <path d="M 340 958 Q 840 814 1440 650" fill="none" stroke="#f49d9d" strokeWidth={10} strokeDasharray="34 24" opacity={0.7} />

      {/* Pink BrainSide on the right */}
      <BrainSide x={1525} y={655} s={1.04} dmn={0.95} sg={0.85} />

      {/* Big P. gingivalis villain climbing the blood vessel */}
      <g transform="translate(950 675) rotate(-14)">
        <Gingivalis x={0} y={0} s={4.2} facing={1} />
      </g>

      {/* Small-ish worried Owen on the left (clear of top-left logo) */}
      <Owen x={285} y={1340} scale={2.45} facing={1} expression="worried" sweat={2} leftArm={14} rightArm={14} />

      {/* Headline top-right */}
      <ThumbLine x={1845} y={205} t="IT REACHED" size={132} color="#ffffff" anchor="end" />
      <ThumbLine x={1845} y={355} t="THE BRAIN?" size={142} color="#ffd34e" anchor="end" />
    </Scene>
  </AbsoluteFill>
);

// 3. NB-Thumb3 "NOBODY TELLS YOU": dinner/social scene — Owen tight closed smile + faint green stink cloud, Nina leaning back holding nose, GumPack held out.
export const Thumb3: React.FC = () => {
  const ox = 420;
  const oy = 1970;
  const nx = 1480;
  const ny = 1980;
  const ns = 4.35;
  const nsw = 2.2 / ns;

  return (
    <AbsoluteFill>
      <Scene bg="linear-gradient(180deg, #fce6d0 0%, #f5cfa6 100%)">
        {/* Warm pendant lamp glow & dinner table hint */}
        <Glow x={960} y={340} r={620} c="#fff7d6" o={0.75} />
        <rect x={-40} y={960} width={2000} height={140} fill="#fdf3dc" strokeWidth={3} />

        {/* Faint green stink cloud drifting from Owen toward Nina */}
        <g opacity={0.55}>
          <StinkCloud x={770} y={620} s={2.15} />
        </g>

        {/* Owen on the left with a tight closed smile */}
        <Owen x={ox} y={oy} scale={4.4} facing={1} expression="happy" closedSmile sweat={1} leftArm={24} rightArm={36} />

        {/* Nina leaning far back on the right: right arm clipped so she can subtly hold her nose; left arm holds out GumPack */}
        <g transform={`rotate(14 ${nx} 1080)`}>
          <defs>
            <clipPath id="nb-t3-nina-clip">
              <path
                clipRule="evenodd"
                d={`M -400 -400 H 2400 V 2400 H -400 Z M ${nx + 38 * ns} ${ny - 285 * ns} H ${nx + 240 * ns} V ${ny - 205 * ns} H ${nx + 38 * ns} Z`}
              />
            </clipPath>
          </defs>
          <g clipPath="url(#nb-t3-nina-clip)">
            <Nina
              x={nx}
              y={ny}
              scale={ns}
              facing={-1}
              expression="worried"
              leftArm={66}
              rightArm={90}
              leftItem={<GumPack x={-12} y={-8} s={0.85} rot={10} />}
            />
          </g>

          {/* Nina's bent right arm delicately touching/holding her nose */}
          <g transform={`translate(${nx} ${ny}) scale(${ns})`} stroke={INK} strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M 26 -252 L 54 -244 L 10 -296" strokeWidth={9 + 2 * nsw} />
            <path d="M 26 -252 L 54 -244 L 10 -296" stroke="#ffffff" strokeWidth={9} />
            <Hand x={10} y={-296} dir={-136} side={1} k={0.85} sw={nsw} />
            <path d="M 14 -266 Q 36 -270 38 -246 Q 34 -236 22 -240 Z" fill={PAL.coral} strokeWidth={nsw} />
          </g>
        </g>

        {/* Headline across top, clear of top-left logo */}
        <ThumbLine x={1055} y={188} t="NOBODY TELLS YOU" size={132} color="#ffffff" />
      </Scene>
    </AbsoluteFill>
  );
};

// 4. NB-Thumb4 "DAY 1 → YEAR 5": five Owen heads left→right (clean → dull → tartar → redgums → gaps), labels, getting more worried; big text above.
const STAGES: readonly {
  readonly label: string;
  readonly teeth: "clean" | "dull" | "tartar" | "redgums" | "gaps";
  readonly expression: "happy" | "neutral" | "worried" | "sad" | "shock";
  readonly sweat: number;
  readonly tagColor: string;
}[] = [
  { label: "DAY 1", teeth: "clean", expression: "happy", sweat: 0, tagColor: PAL.teal },
  { label: "WEEK 2", teeth: "dull", expression: "neutral", sweat: 0, tagColor: PAL.blue },
  { label: "WEEK 3", teeth: "tartar", expression: "worried", sweat: 1, tagColor: PAL.orange },
  { label: "MONTH 6", teeth: "redgums", expression: "sad", sweat: 2, tagColor: PAL.coral },
  { label: "YEAR 5", teeth: "gaps", expression: "shock", sweat: 3, tagColor: "#d94643" },
];

export const Thumb4: React.FC = () => (
  <AbsoluteFill>
    <Scene bg="linear-gradient(90deg, #2a9d8f 0%, #5e9fb8 26%, #e9c46a 52%, #e76f51 78%, #8f1d2c 100%)">
      <Glow x={960} y={590} r={760} c="#ffffff" o={0.28} />

      {STAGES.map((st, i) => {
        const cx = 215 + i * 372.5;
        return (
          <g key={st.label}>
            <Owen
              x={cx}
              y={1750}
              scale={3.65}
              facing={1}
              expression={st.expression}
              teeth={st.teeth}
              sweat={st.sweat}
              leftArm={12}
              rightArm={12}
            />
            <g transform={`translate(${cx} 865)`}>
              <rect x={-148} y={-38} width={296} height={76} rx={18} fill={PAL.paper} strokeWidth={5} />
              <rect x={-148} y={-38} width={296} height={18} rx={10} fill={st.tagColor} stroke="none" />
              <text x={0} y={18} textAnchor="middle" fontFamily={HEAVY} fontWeight={900} fontSize={40} fill={PAL.navy} stroke="none">
                {st.label}
              </text>
            </g>
          </g>
        );
      })}

      {/* Big text above, clear of top-left logo */}
      <ThumbLine x={1050} y={215} t="DAY 1 → YEAR 5" size={146} color="#ffd34e" />
    </Scene>
  </AbsoluteFill>
);

export const THUMBS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "NB-Thumb1", C: Thumb1 },
  { id: "NB-Thumb2", C: Thumb2 },
  { id: "NB-Thumb3", C: Thumb3 },
  { id: "NB-Thumb4", C: Thumb4 },
];

// ------------------------------------------------------------------ community cards (1080×1080, facts from the film only)
const Frame: React.FC<{
  readonly bg: string;
  readonly n: number;
  readonly title: string;
  readonly title2?: string;
  readonly caption: string;
  readonly dark?: boolean;
  readonly children: React.ReactNode;
}> = ({ bg, n, title, title2, caption, dark = false, children }) => {
  const capSize = caption.length > 64 ? 26 : caption.length > 52 ? 30 : 34;
  return (
    <div style={{ position: "absolute", inset: 0, background: bg }}>
      <svg viewBox="0 0 1080 1080" width={1080} height={1080}>
        <g stroke={PAL.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
          {children}
          <text x={540} y={145} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={84} fill="#fff" stroke={PAL.ink} strokeWidth={16} paintOrder="stroke">
            {title}
          </text>
          {title2 && (
            <text
              x={540}
              y={242}
              textAnchor="middle"
              fontFamily={TITLE_FONT}
              fontSize={64}
              fill={PAL.mustard}
              stroke={PAL.ink}
              strokeWidth={16}
              paintOrder="stroke"
            >
              {title2}
            </text>
          )}
          <rect x={60} y={900} width={960} height={86} rx={22} fill={PAL.paper} />
          <text x={540} y={954} textAnchor="middle" fontFamily={HAND_FONT} fontSize={capSize} fill={PAL.navy} stroke="none">
            {caption}
          </text>
          <rect x={60} y={1006} width={330} height={50} rx={14} fill={dark ? PAL.coral : PAL.navy} stroke="none" />
          <text x={225} y={1041} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill="#fff" stroke="none">
            BAZINGA REALITY
          </text>
          <text x={1010} y={1044} textAnchor="end" fontFamily={TITLE_FONT} fontSize={34} fill={dark ? PAL.paper : PAL.navy} stroke="none">
            {n}/4
          </text>
        </g>
      </svg>
    </div>
  );
};

// Post 1: Hook — Owen + tartar tooth
export const Post1: React.FC = () => (
  <Frame bg="#2d3b5e" n={1} title="DAY 14" title2="PLAQUE TURNS TO STONE" caption="Stop brushing tonight. Day 14: your plaque turns to stone." dark>
    {/* Giant tartar-crusted tooth cutaway */}
    <g transform="translate(335 610)" strokeWidth={3}>
      <path d="M -112 110 L -126 -110 Q -126 -165 0 -165 Q 126 -165 126 -110 L 112 110 L 76 235 Q 25 270 0 215 Q -25 270 -76 235 Z" fill="#ffffff" />
      <path d="M -82 95 L -92 -100 Q 0 -116 92 -100 L 82 95 L 54 205 Q 16 230 0 185 Q -16 230 -54 205 Z" fill="#f5dc8a" stroke="#dfbe62" />
      <path d="M -28 90 L -34 -35 Q 0 -62 34 -35 L 28 90 L 14 175 L 0 135 L -14 175 Z" fill="#ea7e8f" stroke="#cc5c6f" />
      {/* Thick yellow-brown tartar crust along the gumline */}
      <path d="M -126 95 Q -62 32 0 72 Q 62 28 126 95 L 132 142 L -132 142 Z" fill="#c78b2a" stroke="#8a5a14" />
      {/* Inflamed gumline */}
      <path d="M -190 120 Q -95 96 0 124 Q 95 96 190 120 L 190 275 L -190 275 Z" fill="#e06b65" />
      <rect x={-110} y={-232} width={220} height={54} rx={14} fill={PAL.paper} />
      <text x={0} y={-194} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={PAL.coral} stroke="none">
        TARTAR CRUST
      </text>
    </g>
    <Owen x={785} y={885} scale={1.42} facing={-1} expression="shock" teeth="tartar" sweat={2} leftArm={78} rightArm={28} />
  </Frame>
);

// Post 2: 1965 Aarhus experiment — Aarhus lab + students
export const Post2: React.FC = () => (
  <Frame
    bg="#dff0ea"
    n={2}
    title="1965 · AARHUS"
    title2="ALL 12 GOT GINGIVITIS"
    caption="In 1965, all 12 volunteers who stopped brushing got gingivitis within 3 weeks."
  >
    {/* Aarhus lab floor + wall chart */}
    <rect x={0} y={780} width={1080} height={300} fill="#cfd6de" stroke="none" />
    <path d="M 0 780 L 1080 780" />
    <g transform="translate(540 368)">
      <rect x={-320} y={-86} width={640} height={172} rx={18} fill={PAL.paper} strokeWidth={3} />
      <text x={0} y={-32} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.navy} stroke="none">
        AARHUS STUDY · 12 VOLUNTEERS
      </text>
      <path d="M -220 26 L 220 26" stroke={PAL.coral} strokeWidth={8} />
      <circle cx={-220} cy={26} r={14} fill={PAL.blue} />
      <circle cx={220} cy={26} r={14} fill={PAL.coral} />
      <text x={-220} y={66} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={26} fill={PAL.blue} stroke="none">
        DAY 1
      </text>
      <text x={220} y={66} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={26} fill={PAL.coral} stroke="none">
        WITHIN 3 WEEKS
      </text>
    </g>
    {/* Three dental-student volunteers */}
    <Student n={0} x={245} y={885} scale={1.15} facing={1} expression="worried" sweat={1} leftArm={20} rightArm={36} />
    <Student n={1} x={540} y={885} scale={1.15} facing={1} expression="sad" sweat={1} leftArm={22} rightArm={22} />
    <Student n={2} x={835} y={885} scale={1.15} facing={-1} expression="shock" sweat={2} leftArm={38} rightArm={22} />
  </Frame>
);

// Post 3: Spit, don't rinse — bathroom + Owen
export const Post3: React.FC = () => (
  <Frame bg="#d6ecea" n={3} title="SPIT, DON'T RINSE" title2="KEEP THE FLUORIDE" caption="Spit, don't rinse — the fluoride needs to stay on your teeth.">
    {/* Bathroom floor + mirror + vanity */}
    <rect x={0} y={780} width={1080} height={300} fill="#bfd2d4" stroke="none" />
    <path d="M 0 780 L 1080 780" />
    <Mirror x={275} y={390} s={1.2} w={210} h={160} />
    <rect x={75} y={640} width={410} height={245} rx={12} fill="#eef1f4" />
    <rect x={60} y={620} width={440} height={28} rx={8} fill="#ffffff" />
    <ToothpasteTube x={375} y={596} s={0.78} label="FLUORIDE" />

    <Owen
      x={235}
      y={885}
      scale={1.36}
      facing={1}
      expression="happy"
      teeth="clean"
      rightArm={88}
      leftArm={24}
      rightItem={<Toothbrush x={0} y={-8} s={0.9} rot={-18} wet paste />}
    />

    {/* Rinse (X) vs Spit (Tick) panels */}
    <g transform="translate(765 445)">
      <rect x={-215} y={-110} width={430} height={195} rx={22} fill="#fdeeee" strokeWidth={3} />
      <path d="M -140 36 L -148 -32 Q -146 -74 -96 -74 Q -46 -74 -44 -32 L -52 36 Z" fill="#ffffff" strokeWidth={2.4} />
      <path d="M -165 -16 Q -96 14 -28 -16" stroke="#4ea8de" strokeWidth={7} fill="none" />
      <text x={55} y={-10} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.coral} stroke="none">
        RINSE
      </text>
      <text x={55} y={32} textAnchor="middle" fontFamily={HAND_FONT} fontSize={30} fill={PAL.navy} stroke="none">
        washes medicine away
      </text>
      <Mark x={182} y={-78} kind="cross" r={26} />
    </g>

    <g transform="translate(765 715)">
      <rect x={-215} y={-110} width={430} height={210} rx={22} fill="#e8f7f3" strokeWidth={3} />
      <path d="M -146 42 L -155 -36 Q -153 -82 -96 -82 Q -39 -82 -37 -36 L -46 42 Z" fill="#4cc9f0" opacity={0.45} stroke="none" />
      <path d="M -140 36 L -148 -32 Q -146 -74 -96 -74 Q -46 -74 -44 -32 L -52 36 Z" fill="#ffffff" strokeWidth={2.4} />
      <path d="M -144 32 L -151 -32 Q -149 -77 -96 -77 Q -43 -77 -41 -32 L -48 32" stroke="#00b4d8" strokeWidth={6} fill="none" />
      <text x={55} y={-10} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.blue} stroke="none">
        SPIT ONLY
      </text>
      <text x={55} y={32} textAnchor="middle" fontFamily={HAND_FONT} fontSize={30} fill={PAL.teal} stroke="none">
        thin trace stays on enamel
      </text>
      <Mark x={182} y={-78} kind="tick" r={26} />
    </g>
  </Frame>
);

// Post 4: Actionable checklist + CTA
export const Post4: React.FC = () => (
  <Frame bg="#e5f7f3" n={4} title="TWO MINUTES" title2="BEFORE BED" caption="Full video on the channel now ▶">
    {/* Card 1: Brush at the gumline, 45° */}
    <g transform="translate(385 435)">
      <rect x={-325} y={-130} width={650} height={260} rx={24} fill={PAL.paper} strokeWidth={3} />
      <g transform="translate(-195 20)">
        <path d="M -46 56 L -54 -40 Q -54 -76 0 -76 Q 54 -76 54 -40 L 46 56 Z" fill="#ffffff" strokeWidth={2.4} />
        <path d="M -98 30 Q -52 12 -46 34 Q 0 50 46 34 Q 52 12 98 30 L 98 84 L -98 84 Z" fill="#f29aa7" strokeWidth={2.4} />
        <path d="M -105 26 L -44 26" stroke={PAL.blue} strokeWidth={3} strokeDasharray="6 4" />
        <text x={-86} y={-8} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill={PAL.coral} stroke="none">
          45°
        </text>
        <g transform="translate(-62 -8) rotate(45)">
          <Toothbrush x={0} y={0} s={0.62} paste />
        </g>
      </g>
      <text x={115} y={-22} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.navy} stroke="none">
        BRUSH AT THE GUMLINE
      </text>
      <text x={115} y={30} textAnchor="middle" fontFamily={HAND_FONT} fontSize={34} fill={PAL.coral} stroke="none">
        45° angle · small gentle strokes
      </text>
      <Mark x={290} y={-95} kind="tick" r={24} />
    </g>

    {/* Card 2: Clean between your teeth before bed */}
    <g transform="translate(385 725)">
      <rect x={-325} y={-130} width={650} height={260} rx={24} fill={PAL.paper} strokeWidth={3} />
      <g transform="translate(-195 6)">
        <rect x={-64} y={-52} width={48} height={90} rx={12} fill="#ffffff" strokeWidth={2.4} />
        <rect x={16} y={-52} width={48} height={90} rx={12} fill="#ffffff" strokeWidth={2.4} />
        <path d="M 0 -78 L 0 56" stroke={PAL.teal} strokeWidth={6} />
      </g>
      <text x={115} y={-22} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.navy} stroke="none">
        CLEAN BETWEEN TEETH
      </text>
      <text x={115} y={30} textAnchor="middle" fontFamily={HAND_FONT} fontSize={34} fill={PAL.teal} stroke="none">
        before bed (when saliva drops)
      </text>
      <Mark x={290} y={-95} kind="tick" r={24} />
    </g>

    {/* Happy Owen on the right */}
    <Owen
      x={895}
      y={885}
      scale={1.25}
      facing={-1}
      expression="happy"
      teeth="clean"
      leftArm={78}
      rightArm={22}
      leftItem={<Toothbrush x={0} y={-8} s={0.9} rot={-20} paste />}
    />
  </Frame>
);

export const POSTS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "NB-Post1", C: Post1 },
  { id: "NB-Post2", C: Post2 },
  { id: "NB-Post3", C: Post3 },
  { id: "NB-Post4", C: Post4 },
];
