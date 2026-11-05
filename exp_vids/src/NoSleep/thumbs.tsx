// Story 10 thumbnails + community cards (Story 09 pattern). Long-form: 1920×1080 → --scale=4 → 7680×4320 PNG; Shorts:
// 1080×1920 → --scale=4 → 4320×7680; cards: 1080×1080 → --scale=2. Flow images (watermark removed) are hard-linked from
// media/images/flow/*-CLEAN.png to public/nosleep/thumbs/. Labels from plan.md "Package — titles" (linted with title.py).
//   npx remotion bundle src/NoSleep/thumbs-entry.tsx --out-dir=<tmp>
//   npx remotion still <tmp> NS-Thumb1 "Stories/10 …/media/images/thumbnails/thumb1-8K.png" --scale=4 --frame=15
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Brain, Ethan, PAL, Tripp } from "./lib/cast";

const HEAVY = "'Arial Black', 'Arial Bold', Impact, sans-serif";

const Label: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number; readonly center?: boolean; readonly color?: string }> = ({ x, y, t, size, center, color = "#fff" }) => (
  <div style={{ position: "absolute", left: center ? 0 : x, right: center ? 0 : undefined, top: y, display: "flex", justifyContent: center ? "center" : "flex-start" }}>
    <div style={{ background: "#000", padding: `${size * 0.06}px ${size * 0.22}px ${size * 0.1}px`, lineHeight: 1 }}>
      <span style={{ fontFamily: HEAVY, fontSize: size, color, letterSpacing: -1 }}>{t}</span>
    </div>
  </div>
);
const Photo: React.FC<{ readonly src: string; readonly filter: string; readonly pos?: string }> = ({ src, filter, pos }) => (
  <Img src={staticFile(`nosleep/thumbs/${src}`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: pos ?? "50% 50%", filter }} />
);
const LeftShade: React.FC = () => <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,20,60,0.65) 0%, rgba(10,20,60,0.25) 38%, rgba(0,0,0,0) 55%)" }} />;

// 1 — AWAKE 11 DAYS (title 1 / 3): sleep-lab eyes, electrodes; the dark left holds the label.
export const Thumb1: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Photo src="thumb1-lab-eyes.png" filter="brightness(1.3) saturate(1.3) contrast(1.1)" />
    <LeftShade />
    <Label x={70} y={290} t="AWAKE" size={150} />
    <Label x={70} y={490} t="11 DAYS" size={150} color="#ff4b3e" />
  </AbsoluteFill>
);
// 2 — SEEING THINGS (title 2): the DJ at the booth glass.
export const Thumb2: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Photo src="thumb2-booth-dj.png" filter="brightness(1.25) saturate(1.3) contrast(1.1)" />
    <LeftShade />
    <Label x={70} y={290} t="SEEING" size={150} />
    <Label x={70} y={490} t="THINGS" size={150} color="#ffd34e" />
  </AbsoluteFill>
);
// 3 — EYES OPEN, ASLEEP (title 4): the driver nodding off.
export const Thumb3: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Photo src="thumb3-tired-driver.png" filter="brightness(1.35) saturate(1.3) contrast(1.1)" />
    <LeftShade />
    <Label x={70} y={290} t="EYES OPEN," size={130} />
    <Label x={70} y={470} t="ASLEEP" size={150} color="#5fd3ff" />
  </AbsoluteFill>
);
// 4 — NEVER SLEPT AGAIN (title 5): the 1980s clinic.
export const Thumb4: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Photo src="thumb4-clinic.png" filter="brightness(1.35) saturate(1.3) contrast(1.1)" />
    <LeftShade />
    <Label x={70} y={250} t="NEVER" size={140} />
    <Label x={70} y={440} t="SLEPT" size={140} />
    <Label x={70} y={630} t="AGAIN" size={140} color="#ff4b3e" />
  </AbsoluteFill>
);

// Shorts covers: the label in the calm top band, under the logo.
export const Short1Thumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Photo src="short1-booth-cover.png" filter="brightness(1.25) saturate(1.3) contrast(1.1)" />
    <Label x={0} y={260} t="201 HOURS" size={140} center />
    <Label x={0} y={455} t="AWAKE" size={150} center color="#ffd34e" />
  </AbsoluteFill>
);
export const Short2Thumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Photo src="short2-eye-cover.png" filter="brightness(1.2) saturate(1.3) contrast(1.1)" />
    <Label x={0} y={260} t="EYES OPEN" size={140} center />
    <Label x={0} y={455} t="BRAIN ASLEEP" size={120} center color="#5fd3ff" />
  </AbsoluteFill>
);
export const Short3Thumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Photo src="short3-nightwash-cover.png" filter="brightness(1.3) saturate(1.3) contrast(1.1)" />
    <Label x={0} y={260} t="YOUR BRAIN" size={130} center />
    <Label x={0} y={445} t="WASHES ITSELF" size={110} center color="#5fd3ff" />
  </AbsoluteFill>
);

export const THUMBS: readonly { readonly id: string; readonly C: React.FC; readonly vertical?: boolean }[] = [
  { id: "NS-Thumb1", C: Thumb1 },
  { id: "NS-Thumb2", C: Thumb2 },
  { id: "NS-Thumb3", C: Thumb3 },
  { id: "NS-Thumb4", C: Thumb4 },
  { id: "NS-ShortThumb1", C: Short1Thumb, vertical: true },
  { id: "NS-ShortThumb2", C: Short2Thumb, vertical: true },
  { id: "NS-ShortThumb3", C: Short3Thumb, vertical: true },
];

// ---------------------------------------------------------------- community cards (every line is said in the film)
const Frame: React.FC<{ readonly bg: string; readonly n: number; readonly title: string; readonly title2?: string; readonly caption: string; readonly dark?: boolean; readonly children: React.ReactNode }> = ({ bg, n, title, title2, caption, dark = false, children }) => (
  <div style={{ position: "absolute", inset: 0, background: bg }}>
    <svg viewBox="0 0 1080 1080" width={1080} height={1080}>
      <g stroke={PAL.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {children}
        <text x={540} y={150} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={84} fill="#fff" stroke={PAL.ink} strokeWidth={16} paintOrder="stroke">{title}</text>
        {title2 && <text x={540} y={250} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={76} fill={PAL.mustard} stroke={PAL.ink} strokeWidth={16} paintOrder="stroke">{title2}</text>}
        <rect x={60} y={900} width={960} height={86} rx={22} fill={PAL.paper} />
        <text x={540} y={956} textAnchor="middle" fontFamily={HAND_FONT} fontSize={36} fill={PAL.navy} stroke="none">{caption}</text>
        <rect x={60} y={1006} width={330} height={50} rx={14} fill={dark ? PAL.coral : PAL.navy} stroke="none" />
        <text x={225} y={1041} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill="#fff" stroke="none">BAZINGA REALITY</text>
        <text x={1010} y={1044} textAnchor="end" fontFamily={TITLE_FONT} fontSize={34} fill={dark ? PAL.paper : PAL.navy} stroke="none">{n}/4</text>
      </g>
    </svg>
  </div>
);

export const Post1: React.FC = () => (
  <Frame bg="#2f3b57" n={1} title="24 HOURS AWAKE" title2="= 0.10 % BAC" caption="Dawson & Reid, Nature, 1997. And you'd feel fine." dark>
    <g transform="translate(330 560)">
      <circle r={190} fill={PAL.paper} strokeWidth={6} />
      {Array.from({ length: 24 }, (_, k) => {
        const a = (k / 24) * 2 * Math.PI;
        return <path key={k} d={`M ${Math.sin(a) * 160} ${-Math.cos(a) * 160} L ${Math.sin(a) * 182} ${-Math.cos(a) * 182}`} stroke={PAL.ink} strokeWidth={k % 6 ? 3 : 7} />;
      })}
      <text x={0} y={80} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={70} fill={PAL.coral} stroke="none">24</text>
      <path d="M 0 0 L 0 -120" stroke={PAL.ink} strokeWidth={10} />
    </g>
    <text x={600} y={590} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={110} fill="#fff" stroke="none">≈</text>
    <g transform="translate(830 560)">
      <path d="M -90 -150 L 90 -150 L 60 150 L -60 150 Z" fill="#e8f3fa" strokeWidth={6} />
      <path d="M -80 -40 L 80 -40 L 60 150 L -60 150 Z" fill={PAL.mustard} stroke="none" opacity={0.9} />
    </g>
  </Frame>
);

const STAGES = ["24 H · TESTS LIKE DRUNK", "36 H · BRAKE GOES SLACK", "48 H · PATCHES SWITCH OFF", "72 H · CLEAN-UP CREW", "201 H · SEEING THINGS", "264 H · ONE THOUGHT IS HARD"];
export const Post2: React.FC = () => (
  <Frame bg={PAL.sky} n={2} title="HOUR BY HOUR" title2="WITHOUT SLEEP" caption="One skill at a time. Sleep gives most of it back.">
    {STAGES.map((t, k) => (
      <g key={t} transform={`translate(420 ${330 + k * 95})`}>
        <rect x={-330} y={-38} width={660} height={76} rx={20} fill={PAL.paper} strokeWidth={3} />
        <circle cx={-290} cy={0} r={24} fill={k < 3 ? PAL.blue : PAL.coral} stroke="none" />
        <text x={-250} y={11} fontFamily={TITLE_FONT} fontSize={30} fill={PAL.navy} stroke="none">{t}</text>
      </g>
    ))}
    <Ethan x={930} y={870} scale={1.0} tired={1} expression="worried" leftArm={16} rightArm={16} />
  </Frame>
);

export const Post3: React.FC = () => (
  <Frame bg="#f1e3c6" n={3} title="201 HOURS" title2="IN A GLASS BOOTH" caption="Peter Tripp, Times Square, 1959. He saw cobwebs in his shoes.">
    <rect x={150} y={330} width={520} height={520} fill="#dff3fb" strokeWidth={6} opacity={0.9} />
    <rect x={130} y={300} width={560} height={50} rx={12} fill={PAL.coral} strokeWidth={4} />
    <Tripp x={330} y={850} scale={1.05} headphones expression="worried" leftArm={14} rightArm={30} />
    <g transform="translate(860 560)">
      <rect x={-140} y={-80} width={280} height={160} rx={18} fill={PAL.navy} strokeWidth={4} />
      <text x={0} y={22} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={72} fill="#ffe58a" stroke="none">201 H</text>
    </g>
  </Frame>
);

const HABITS = ["1  NO CAFFEINE 6 H BEFORE BED", "2  WARM SHOWER 1–2 H BEFORE", "3  NAPS: ABOUT 10 MINUTES", "4  SAME WAKE TIME + DAYLIGHT"];
export const Post4: React.FC = () => (
  <Frame bg={PAL.sageLight} n={4} title="4 HABITS" title2="FOR TONIGHT" caption="Full video on the channel now ▶">
    {HABITS.map((t, k) => (
      <g key={t} transform={`translate(430 ${360 + k * 125})`}>
        <rect x={-370} y={-48} width={740} height={96} rx={24} fill={PAL.paper} strokeWidth={3} />
        <text x={-330} y={13} fontFamily={TITLE_FONT} fontSize={36} fill={PAL.navy} stroke="none">{t}</text>
      </g>
    ))}
    <Brain x={930} y={860} scale={0.75} mood="happy" leftArm={40} rightArm={40} />
  </Frame>
);

export const POSTS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "NS-Post1", C: Post1 },
  { id: "NS-Post2", C: Post2 },
  { id: "NS-Post3", C: Post3 },
  { id: "NS-Post4", C: Post4 },
];
