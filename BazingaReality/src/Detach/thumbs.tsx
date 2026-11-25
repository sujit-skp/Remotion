// Story 13 thumbnails + community cards — drawn from the film's own cast and props (no AI images → ai-content: no).
// Long-form: 1920×1080 → --scale=4 → 7680×4320 PNG; cards: 1080×1080 → --scale=2 → 2160×2160. Logo top-left via
// branded() (thumbs-entry.tsx), so labels and Kai stay clear of the top-left corner; nothing important bottom-right.
// Title + thumbnail pairs linted with title.py (Package.md).
//   npx remotion bundle src/Detach/thumbs-entry.tsx --out-dir=<tmp>
//   npx remotion still <tmp> ED-Thumb1 "Stories/13 …/media/images/thumbnails/thumb1-8K.png" --scale=4 --frame=15
import React from "react";
import { AbsoluteFill } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Amy, Jess, June, Kai, PAL, Pat, PRESSERS, Rex } from "./lib/cast";
import { Jagged, Remote, Strings } from "./lib/props";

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

// 1 ⭐ "The Psychology of Emotional Detachment" — UNTOUCHABLE: Kai calm in his field, insults bouncing off.
export const Thumb1: React.FC = () => (
  <AbsoluteFill>
    <Scene bg="linear-gradient(135deg, #12324a 0%, #1f6f7a 60%, #2a9d8f 100%)">
      <Glow x={1400} y={560} r={620} c="#3fc7dd" o={0.55} />
      <Kai x={1400} y={1420} scale={2.75} expression="neutral" field={1} />
      <Jagged x={980} y={300} t="PATHETIC!" size={46} rot={-14} />
      <Jagged x={1690} y={250} t="LOSER" size={46} rot={12} />
      <Jagged x={960} y={760} t="WHATEVER." size={42} rot={10} />
      {[
        [1060, 380],
        [1720, 330],
        [1040, 700],
      ].map(([x, y]) => (
        <g key={x} stroke="#bff4ff" strokeWidth={8}>
          <path d={`M ${x + 40} ${y} l 40 -14 M ${x + 40} ${y + 20} l 44 10 M ${x + 30} ${y + 40} l 30 30`} />
        </g>
      ))}
    </Scene>
    <Label x={70} y={430} t="UNTOUCHABLE" size={130} color="#5fe3ff" />
  </AbsoluteFill>
);
// 2 "5 Laws to Stop Letting People Control Your Mood" — TAKE IT BACK: Kai holds the remote, the strings snapped.
export const Thumb2: React.FC = () => (
  <AbsoluteFill>
    <Scene bg="linear-gradient(135deg, #f4a261 0%, #e9c46a 100%)">
      <Glow x={1380} y={560} r={560} c="#fff6d6" o={0.7} />
      <Strings now={0} p={1} snap={0.7} from={{ x: 1380, y: 1420 - 2.7 * 380 }} to={[{ x: 900, y: -40 }, { x: 1150, y: -40 }, { x: 1600, y: -40 }, { x: 1880, y: -40 }]} />
      <Kai x={1380} y={1420} scale={2.7} expression="happy" rightArm={140} rightItem={<Remote s={1.1} lit={1} rot={-10} />} />
    </Scene>
    <Label x={70} y={320} t="TAKE IT" size={150} />
    <Label x={70} y={510} t="BACK" size={150} color="#ffd34e" />
  </AbsoluteFill>
);
// 3 "The 4 Hooks That Make You Easy to Manipulate" — ON A LEASH: the pressers above, strings into a worried Kai.
export const Thumb3: React.FC = () => (
  <AbsoluteFill>
    <Scene bg="linear-gradient(180deg, #d1495b 0%, #f3c98b 100%)">
      {PRESSERS.slice(0, 4).map((P, i) => (
        <P key={i} x={1000 + i * 250} y={330} scale={0.75} expression="smug" rightArm={50} rightItem={<Remote s={0.5} lit={i === 1 ? 1 : -1} />} />
      ))}
      <Strings now={0.4} p={1} from={{ x: 1400, y: 1400 - 2.6 * 380 }} to={[0, 1, 2, 3].map((i) => ({ x: 1040 + i * 250, y: 200 }))} />
      <Kai x={1400} y={1400} scale={2.6} expression="worried" sweat={2} leftArm={60} rightArm={60} />
    </Scene>
    <Label x={70} y={430} t="ON A LEASH" size={140} color="#ffd34e" />
  </AbsoluteFill>
);
// 4 "Why Some People Can't Be Provoked" — NOT MY STORM: lightning and rain on the left, glass, Kai calm.
export const Thumb4: React.FC = () => (
  <AbsoluteFill>
    <Scene bg="linear-gradient(90deg, #1d2433 0%, #3b4a86 55%, #a8dadc 100%)">
      <path d="M 640 180 Q 640 60 800 80 Q 880 -20 1040 40 Q 1180 0 1220 130 Q 1320 140 1300 230 Z" fill="#5c6672" />
      <path d="M 960 230 L 900 400 L 980 400 L 910 590" stroke="#ffd34e" strokeWidth={16} fill="none" />
      {Array.from({ length: 28 }, (_, i) => (
        <path key={i} d={`M ${560 + ((i * 53) % 640)} ${260 + ((i * 97) % 760)} l -16 60`} stroke="#d7eef0" strokeWidth={6} />
      ))}
      <rect x={1190} y={-20} width={40} height={1120} fill="#d7eef0" opacity={0.75} />
      <Glow x={1560} y={560} r={480} c="#ffffff" o={0.5} />
      <Kai x={1560} y={1420} scale={2.75} expression="happy" field={0.8} />
    </Scene>
    <Label x={70} y={330} t="NOT MY" size={150} />
    <Label x={70} y={520} t="STORM" size={150} color="#5fe3ff" />
  </AbsoluteFill>
);
// 5 "How to Become Emotionally Unbothered" — LET THEM KNOCK: a rattling door; Kai calm, eyes closed.
export const Thumb5: React.FC = () => (
  <AbsoluteFill>
    <Scene bg="linear-gradient(135deg, #2a9d8f 0%, #d7eef0 100%)">
      <rect x={760} y={120} width={380} height={1000} rx={8} fill="#e9dcc4" />
      <rect x={790} y={150} width={320} height={970} rx={6} fill="#b5703e" />
      <circle cx={1070} cy={640} r={16} fill={PAL.mustard} />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${740 - i * 30} ${610 + i * 40} q -40 30 0 60`} stroke="#ffd34e" strokeWidth={10} fill="none" />
      ))}
      <Kai x={1520} y={1420} scale={2.75} expression="blissful" field={0.7} />
    </Scene>
    <Label x={70} y={330} t="LET THEM" size={140} />
    <Label x={70} y={510} t="KNOCK" size={140} color="#ffd34e" />
  </AbsoluteFill>
);

export const THUMBS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "ED-Thumb1", C: Thumb1 },
  { id: "ED-Thumb2", C: Thumb2 },
  { id: "ED-Thumb3", C: Thumb3 },
  { id: "ED-Thumb4", C: Thumb4 },
  { id: "ED-Thumb5", C: Thumb5 },
];

// ---------------------------------------------------------------- community cards (every line is said in the film)
const Frame: React.FC<{ readonly bg: string; readonly n: number; readonly title: string; readonly title2?: string; readonly caption: string; readonly dark?: boolean; readonly children: React.ReactNode }> = ({ bg, n, title, title2, caption, dark = false, children }) => (
  <div style={{ position: "absolute", inset: 0, background: bg }}>
    <svg viewBox="0 0 1080 1080" width={1080} height={1080}>
      <g stroke={PAL.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {children}
        <text x={540} y={150} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={84} fill="#fff" stroke={PAL.ink} strokeWidth={16} paintOrder="stroke">{title}</text>
        {title2 && <text x={540} y={250} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={66} fill={PAL.mustard} stroke={PAL.ink} strokeWidth={16} paintOrder="stroke">{title2}</text>}
        <rect x={60} y={900} width={960} height={86} rx={22} fill={PAL.paper} />
        <text x={540} y={956} textAnchor="middle" fontFamily={HAND_FONT} fontSize={34} fill={PAL.navy} stroke="none">{caption}</text>
        <rect x={60} y={1006} width={330} height={50} rx={14} fill={dark ? PAL.coral : PAL.navy} stroke="none" />
        <text x={225} y={1041} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill="#fff" stroke="none">BAZINGA REALITY</text>
        <text x={1010} y={1044} textAnchor="end" fontFamily={TITLE_FONT} fontSize={34} fill={dark ? PAL.paper : PAL.navy} stroke="none">{n}/4</text>
      </g>
    </svg>
  </div>
);
export const Post1: React.FC = () => (
  <Frame bg="#3b4a86" n={1} title="6 WORDS, 10:42 PM" title2="WHO HAS YOUR REMOTE?" caption="Nothing touched you. Within 4 seconds, your chest tightened." dark>
    <g transform="translate(330 590)">
      <rect x={-130} y={-240} width={260} height={470} rx={36} fill={PAL.navy} strokeWidth={4} />
      <rect x={-112} y={-210} width={224} height={410} rx={18} fill="#f4f6fb" />
      <rect x={-100} y={-150} width={200} height={150} rx={22} fill="#e2e6f0" />
      <text x={0} y={-104} textAnchor="middle" fontFamily={HAND_FONT} fontSize={30} fill={PAL.ink} stroke="none">Fine. Do</text>
      <text x={0} y={-68} textAnchor="middle" fontFamily={HAND_FONT} fontSize={30} fill={PAL.ink} stroke="none">whatever you</text>
      <text x={0} y={-32} textAnchor="middle" fontFamily={HAND_FONT} fontSize={30} fill={PAL.ink} stroke="none">want then.</text>
    </g>
    <Kai x={790} y={870} scale={1.1} expression="worried" sweat={2} hold={<rect x={-14} y={-24} width={28} height={48} rx={5} fill={PAL.navy} stroke={PAL.ink} strokeWidth={1.4} />} />
  </Frame>
);
export const Post2: React.FC = () => (
  <Frame bg="#efd3e6" n={2} title="THE LOW ROAD" title2="WINS THE RACE" caption="Your alarm fires in milliseconds. Your reason arrives later.">
    <path d="M 120 760 L 520 760" stroke="#e63c2a" strokeWidth={34} />
    <path d="M 120 720 C 400 640 600 460 900 400" stroke="#3a7bd5" strokeWidth={34} fill="none" />
    <Amy x={600} y={790} s={1.25} mood="alarm" light={1} arms={70} />
    <Pat x={900} y={420} s={0.9} mood="busy" />
    <text x={540} y={862} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={PAL.navy} stroke="none">LeDoux · the low road and the high road</text>
  </Frame>
);
export const Post3: React.FC = () => (
  <Frame bg="#f6e7cf" n={3} title="ACTING COLD" title2="ISN'T DETACHMENT" caption="Butler et al., 2003: hiding it raised the partner's blood pressure.">
    <g transform="translate(330 520)">
      <path d="M -90 -150 Q -100 -250 0 -255 Q 100 -250 90 -150 Q 0 -130 -90 -150 Z" fill="#9aa5b8" />
      <rect x={-60} y={-215} width={120} height={22} rx={8} fill="#ff6b35" />
      <path d="M -110 -120 Q 0 -150 110 -120 L 100 140 Q 0 170 -100 140 Z" fill="#8a94a6" />
      <path d="M -20 -100 L 10 -40 L -10 10 L 20 70" stroke="#ff6b35" strokeWidth={10} fill="none" />
    </g>
    <June x={790} y={870} scale={1.1} expression="worried" sweat={2} />
  </Frame>
);
const LAWS5 = ["1  THE 90-SECOND GAP", "2  NAME THE MECHANISM", "3  FLY ON THE WALL", "4  THE BOUNCE-BACK FRAME", "5  AN INNER THERMOSTAT"];
export const Post4: React.FC = () => (
  <Frame bg={PAL.skyLight} n={4} title="5 LAWS" title2="TO TAKE IT BACK" caption="Full video on the channel now ▶">
    {LAWS5.map((t, k) => (
      <g key={t} transform={`translate(420 ${340 + k * 100})`}>
        <rect x={-360} y={-40} width={720} height={80} rx={20} fill={PAL.paper} strokeWidth={3} />
        <text x={-325} y={13} fontFamily={TITLE_FONT} fontSize={36} fill={PAL.navy} stroke="none">{t}</text>
      </g>
    ))}
    <Kai x={940} y={870} scale={0.9} expression="happy" field={1} />
  </Frame>
);
void Jess;
void Rex;
export const POSTS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "ED-Post1", C: Post1 },
  { id: "ED-Post2", C: Post2 },
  { id: "ED-Post3", C: Post3 },
  { id: "ED-Post4", C: Post4 },
];
