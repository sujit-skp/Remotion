// Story 14 thumbnails + community cards — drawn from the film's own cast and props (no AI images → ai-content: no).
// Long-form: 1920×1080 → --scale=4 → 7680×4320 PNG; cards: 1080×1080 → --scale=2 → 2160×2160. Logo top-left via
// branded() (thumbs-entry.tsx), so labels and Lena stay clear of the top-left corner; nothing important bottom-right.
//   npx remotion bundle src/SelfControl/thumbs-entry.tsx --out-dir=<tmp>
//   npx remotion still <tmp> SF-Thumb1 "Stories/14 …/media/images/thumbnails/thumb1-8K.png" --scale=4 --frame=15
import React from "react";
import { AbsoluteFill } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Counsel, Lena, PAL } from "./lib/cast";
import { BigMagnet, Boots, FieldRings, GiantPhone, PullLines, SmallPhone } from "./lib/props";

const HEAVY = "'Arial Black', 'Arial Bold', Impact, sans-serif";
const Label: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number; readonly color?: string }> = ({ x, y, t, size, color = "#fff" }) => (
  <div style={{ position: "absolute", left: x, top: y, display: "flex" }}>
    <div style={{ background: "#000", padding: `${size * 0.06}px ${size * 0.22}px ${size * 0.1}px`, lineHeight: 1 }}>
      <span style={{ fontFamily: HEAVY, fontSize: size, color, letterSpacing: -1 }}>{t}</span>
    </div>
  </div>
);
const Scene: React.FC<{ readonly bg: string; readonly children: React.ReactNode }> = ({ bg, children }) => (
  <AbsoluteFill style={{ background: bg }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <g stroke={PAL.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {children}
      </g>
    </svg>
  </AbsoluteFill>
);
const Glow: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly c: string; readonly o?: number }> = ({ x, y, r, c, o = 0.6 }) => (
  <g>
    <defs>
      <radialGradient id={`g${x}${y}`}>
        <stop offset="0" stopColor={c} stopOpacity={o} />
        <stop offset="1" stopColor={c} stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={x} cy={y} r={r} fill={`url(#g${x}${y})`} stroke="none" />
  </g>
);
/** Lena leaning back against the pull, arms flung up (the film's magnet pose). */
const Pulled: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly lean?: number; readonly facing?: 1 | -1 }> = ({ x, y, s, lean = -12, facing = -1 }) => (
  <g transform={`rotate(${lean * facing * -1} ${x} ${y})`}>
    <Lena x={x} y={y} scale={s} facing={facing} expression="shock" leftArm={135} rightArm={135} sweat={2} />
  </g>
);

// 1 ⭐ "The Psychology of Self-Control" — NOT WEAK: Lena dragged toward the giant glowing phone.
export const Thumb1: React.FC = () => (
  <AbsoluteFill>
    <Scene bg="linear-gradient(135deg, #2d1b4e 0%, #6a3d9a 55%, #c8517f 100%)">
      <Glow x={1560} y={540} r={640} c="#6fd3ff" o={0.55} />
      <FieldRings x={1560} y={560} r={560} now={0.6} o={0.9} sharp={1} />
      <GiantPhone x={1560} y={1010} h={900} now={0.4} badge={1} />
      <PullLines x0={1360} y0={560} x1={1000} y1={640} now={0.5} p={1} n={4} spread={160} />
      <Pulled x={900} y={1360} s={2.6} lean={-14} facing={1} />
    </Scene>
    <Label x={70} y={300} t="NOT" size={150} />
    <Label x={70} y={490} t="WEAK" size={150} color="#ffd34e" />
  </AbsoluteFill>
);
// 2 "Why Your Willpower Keeps Failing" — STEEL BOOTS: the five-ton magnet and Lena's riveted boots sliding in.
export const Thumb2: React.FC = () => (
  <AbsoluteFill>
    <Scene bg="linear-gradient(135deg, #f4a261 0%, #e9c46a 100%)">
      <Glow x={1600} y={560} r={600} c="#6fd3ff" o={0.5} />
      <FieldRings x={1330} y={600} r={420} now={0.3} o={0.9} sharp={1} />
      <BigMagnet x={1780} y={1200} h={960} hum={1} />
      <Pulled x={1020} y={1350} s={2.55} lean={-16} facing={1} />
    </Scene>
    <Label x={70} y={300} t="STEEL" size={150} />
    <Label x={70} y={490} t="BOOTS" size={150} color="#5fe3ff" />
  </AbsoluteFill>
);
// 3 "The 4 Traps That Wreck Your Self-Control" — WHICH DOOR?: four doors, the smooth lawyer, Lena worried.
export const Thumb3: React.FC = () => (
  <AbsoluteFill>
    <Scene bg="linear-gradient(180deg, #1d2433 0%, #3b4a86 100%)">
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${880 + i * 260} 200)`}>
          <rect x={-100} y={0} width={200} height={360} rx={8} fill="#f2e8d8" strokeWidth={3} />
          <rect x={-84} y={16} width={168} height={344} fill={[PAL.blue, PAL.plum, PAL.teal, PAL.orange][i]} strokeWidth={2.6} />
          <circle cx={0} cy={-40} r={44} fill={PAL.paper} strokeWidth={3} />
          <text x={0} y={-24} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={48} fill={PAL.navy} stroke="none">
            {i + 1}
          </text>
        </g>
      ))}
      <Counsel x={1720} y={1420} scale={2.2} facing={-1} expression="smug" leftArm={70} rightArm={20} />
      <Lena x={1100} y={1440} scale={2.6} expression="worried" sweat={2} hold={<SmallPhone x={0} y={-6} s={0.9} rot={-10} />} />
    </Scene>
    <Label x={70} y={300} t="WHICH" size={150} />
    <Label x={70} y={490} t="DOOR?" size={150} color="#ffd34e" />
  </AbsoluteFill>
);
// 4 "5 Laws of Effortless Self-Control" — FIGHT LESS: Lena calm, sneakers on, the steel boots left behind, the phone dim.
export const Thumb4: React.FC = () => (
  <AbsoluteFill>
    <Scene bg="linear-gradient(135deg, #2a9d8f 0%, #d7eef0 100%)">
      <GiantPhone x={1700} y={1080} h={760} now={0.2} glow={0.3} dull={0.55} />
      <Glow x={1120} y={560} r={520} c="#ffffff" o={0.6} />
      <Lena x={1120} y={1400} scale={2.6} expression="happy" boots="sneakers" leftArm={25} rightArm={25} />
      <Boots x={1440} y={1060} s={2.2} />
    </Scene>
    <Label x={70} y={320} t="FIGHT" size={150} />
    <Label x={70} y={510} t="LESS" size={150} color="#ffd34e" />
  </AbsoluteFill>
);
// 5 "Why You Can't Put Your Phone Down" — NOT EVEN FUN: the glowing phone, Lena hooked and miserable.
export const Thumb5: React.FC = () => (
  <AbsoluteFill>
    <Scene bg="linear-gradient(135deg, #3d0f2b 0%, #c44d6e 60%, #ffb347 100%)">
      <Glow x={1250} y={520} r={520} c="#ffcf6b" o={0.6} />
      <Lena x={1250} y={1430} scale={2.75} expression="sad" sweat={1} hold={<SmallPhone x={0} y={-6} s={1} rot={-10} />} />
    </Scene>
    <Label x={70} y={300} t="NOT EVEN" size={150} />
    <Label x={70} y={490} t="FUN" size={150} color="#ffd34e" />
  </AbsoluteFill>
);

export const THUMBS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "SF-Thumb1", C: Thumb1 },
  { id: "SF-Thumb2", C: Thumb2 },
  { id: "SF-Thumb3", C: Thumb3 },
  { id: "SF-Thumb4", C: Thumb4 },
  { id: "SF-Thumb5", C: Thumb5 },
];

// ---------------------------------------------------------------- community cards (every line is said in the film)
const Frame: React.FC<{ readonly bg: string; readonly n: number; readonly title: string; readonly title2?: string; readonly caption: string; readonly dark?: boolean; readonly children: React.ReactNode }> = ({ bg, n, title, title2, caption, dark = false, children }) => (
  <div style={{ position: "absolute", inset: 0, background: bg }}>
    <svg viewBox="0 0 1080 1080" width={1080} height={1080}>
      <g stroke={PAL.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {children}
        <text x={540} y={150} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={84} fill="#fff" stroke={PAL.ink} strokeWidth={16} paintOrder="stroke">
          {title}
        </text>
        {title2 && (
          <text x={540} y={250} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={66} fill={PAL.mustard} stroke={PAL.ink} strokeWidth={16} paintOrder="stroke">
            {title2}
          </text>
        )}
        <rect x={60} y={900} width={960} height={86} rx={22} fill={PAL.paper} />
        <text x={540} y={956} textAnchor="middle" fontFamily={HAND_FONT} fontSize={34} fill={PAL.navy} stroke="none">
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
export const Post1: React.FC = () => (
  <Frame bg="#3b4a86" n={1} title="11:42 PM" title2="45 MINUTES LOST" caption="Your hand moved before you decided anything." dark>
    <GiantPhone x={330} y={860} h={560} now={0.3} badge={1} />
    <Lena x={760} y={880} scale={1.25} expression="shock" sweat={1} hold={<SmallPhone x={0} y={-6} s={0.9} rot={-10} />} />
  </Frame>
);
export const Post2: React.FC = () => (
  <Frame bg="#f6d8e4" n={2} title="WANTING" title2="IS NOT LIKING" caption="Dopamine promises it's worth chasing, not that it's fun.">
    <path d="M 60 820 C 300 800 420 600 620 520 S 900 380 1040 360" stroke={PAL.ink} strokeWidth={70} fill="none" />
    <path d="M 60 820 C 300 800 420 600 620 520 S 900 380 1040 360" stroke="#ffb347" strokeWidth={62} fill="none" />
    {[300, 520, 740].map((x) => (
      <g key={x}>
        <ellipse cx={x} cy={850} rx={80} ry={24} fill="#7ab8e0" />
        <ellipse cx={x} cy={836} rx={64} ry={18} fill="#a8d4f0" />
      </g>
    ))}
    <text x={810} y={470} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.navy} stroke="none">
      WANTING
    </text>
    <text x={520} y={790} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.blue} stroke="none">
      liking
    </text>
    <text x={540} y={330} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={PAL.navy} stroke="none">
      Kent Berridge · University of Michigan
    </text>
  </Frame>
);
export const Post3: React.FC = () => (
  <Frame bg="#f6e7cf" n={3} title="FEWER FIGHTS" title2="NOT MORE GRIT" caption="Fewer temptations predicted goals. More willpower didn't.">
    <g transform="translate(300 600)">
      <rect x={-200} y={-200} width={400} height={300} rx={22} fill={PAL.paper} strokeWidth={3} />
      <text x={0} y={-130} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill={PAL.navy} stroke="none">
        50 FIGHTS
      </text>
      <text x={0} y={-70} textAnchor="middle" fontFamily={HAND_FONT} fontSize={36} fill={PAL.ink} stroke="none">
        superheroes
      </text>
      <circle cx={0} cy={20} r={44} fill={PAL.bad} />
      <path d="M -18 2 L 18 38 M 18 2 L -18 38" stroke={PAL.paper} strokeWidth={9} />
    </g>
    <g transform="translate(780 600)">
      <rect x={-200} y={-200} width={400} height={300} rx={22} fill={PAL.paper} strokeWidth={3} />
      <text x={0} y={-130} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill={PAL.navy} stroke="none">
        2 FIGHTS
      </text>
      <text x={0} y={-70} textAnchor="middle" fontFamily={HAND_FONT} fontSize={36} fill={PAL.ink} stroke="none">
        architects
      </text>
      <circle cx={0} cy={20} r={44} fill={PAL.good} />
      <path d="M -20 20 L -4 36 L 22 4" stroke={PAL.paper} strokeWidth={9} fill="none" />
    </g>
    <text x={540} y={862} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill={PAL.navy} stroke="none">
      Milyavskaya &amp; Inzlicht, 2017
    </text>
  </Frame>
);
const LAWS5 = ["1  SHRINK THE RADIUS", "2  DECIDE THE FORK EARLY", "3  DELAY, NEVER DENY", "4  THE DISENCHANTMENT AUDIT", "5  REBUILD SELF-TRUST"];
export const Post4: React.FC = () => (
  <Frame bg={PAL.skyLight} n={4} title="5 LAWS" title2="OF EASY SELF-CONTROL" caption="Full video on the channel now ▶">
    {LAWS5.map((t, k) => (
      <g key={t} transform={`translate(420 ${340 + k * 100})`}>
        <rect x={-360} y={-40} width={720} height={80} rx={20} fill={PAL.paper} strokeWidth={3} />
        <text x={-325} y={13} fontFamily={TITLE_FONT} fontSize={36} fill={PAL.navy} stroke="none">
          {t}
        </text>
      </g>
    ))}
    <Lena x={950} y={870} scale={0.95} expression="happy" boots="sneakers" />
  </Frame>
);
export const POSTS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "SF-Post1", C: Post1 },
  { id: "SF-Post2", C: Post2 },
  { id: "SF-Post3", C: Post3 },
  { id: "SF-Post4", C: Post4 },
];
