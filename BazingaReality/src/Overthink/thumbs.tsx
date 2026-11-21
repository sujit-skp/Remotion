// Story 12 thumbnails + community cards (Story 10 pattern). Long-form: 1920×1080 → --scale=4 → 7680×4320 PNG; cards:
// 1080×1080 → --scale=2 → 2160×2160. Flow images (Gemini mark removed, gemini-dewm.py --flow) are hard-linked from
// media/images/flow/ to public/overthink/thumbs/. Title + thumbnail pairs linted with title.py (plan.md / Package.md).
//   npx remotion bundle src/Overthink/thumbs-entry.tsx --out-dir=<tmp>
//   npx remotion still <tmp> OT-Thumb1 "Stories/12 …/media/images/thumbnails/thumb1-8K.png" --scale=4 --frame=15
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { LoopBrain, Noah, PAL, WhiteBear } from "./lib/cast";
import { BrainSide } from "./lib/kit";

const HEAVY = "'Arial Black', 'Arial Bold', Impact, sans-serif";
const Label: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number; readonly color?: string }> = ({ x, y, t, size, color = "#fff" }) => (
  <div style={{ position: "absolute", left: x, top: y, display: "flex" }}>
    <div style={{ background: "#000", padding: `${size * 0.06}px ${size * 0.22}px ${size * 0.1}px`, lineHeight: 1 }}>
      <span style={{ fontFamily: HEAVY, fontSize: size, color, letterSpacing: -1 }}>{t}</span>
    </div>
  </div>
);
const Photo: React.FC<{ readonly src: string; readonly filter: string; readonly pos?: string }> = ({ src, filter, pos }) => (
  <Img src={staticFile(`overthink/thumbs/${src}`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: pos ?? "50% 50%", filter }} />
);
const LeftShade: React.FC = () => <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,20,60,0.7) 0%, rgba(10,20,60,0.3) 38%, rgba(0,0,0,0) 55%)" }} />;
const T: React.FC<{ readonly src: string; readonly l1: string; readonly l2: string; readonly c2: string; readonly pos?: string; readonly f?: string }> = ({ src, l1, l2, c2, pos, f }) => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Photo src={src} pos={pos} filter={f ?? "brightness(1.3) saturate(1.25) contrast(1.1)"} />
    <LeftShade />
    <Label x={70} y={300} t={l1} size={140} />
    <Label x={70} y={490} t={l2} size={140} color={c2} />
  </AbsoluteFill>
);
// 1 ⭐ "What Overthinking Does to Your Brain at 3 AM" — CAN'T SWITCH OFF
export const Thumb1: React.FC = () => <T src="thumb1-bed-man.jpg" l1="CAN'T" l2="SWITCH OFF" c2="#5fd3ff" />;
// 2 "Why Your Brain Overthinks at 3 AM" — STILL AWAKE
export const Thumb2: React.FC = () => <T src="thumb6-bed-woman.jpg" l1="STILL" l2="AWAKE" c2="#ffd34e" pos="60% 50%" f="brightness(1.45) saturate(1.25) contrast(1.1)" />;
// 3 "4 Words at 11 PM: What Overthinking Does to You" — CAN WE TALK?
export const Thumb3: React.FC = () => <T src="thumb4-phone-question.jpg" l1="CAN WE" l2="TALK?" c2="#ff4b3e" />;
// 4 "6 Ways to Stop Overthinking, Backed by Science" — WHY → HOW
export const Thumb4: React.FC = () => <T src="thumb3-threads.jpg" l1="WHY" l2="→ HOW" c2="#ffd34e" pos="62% 50%" />;
// 5 "Overthinking at 3 AM: What It Does to Your Brain" — ON REPEAT
export const Thumb5: React.FC = () => <T src="thumb7-mirrors.jpg" l1="ON" l2="REPEAT" c2="#5fd3ff" />;

export const THUMBS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "OT-Thumb1", C: Thumb1 },
  { id: "OT-Thumb2", C: Thumb2 },
  { id: "OT-Thumb3", C: Thumb3 },
  { id: "OT-Thumb4", C: Thumb4 },
  { id: "OT-Thumb5", C: Thumb5 },
];

// ---------------------------------------------------------------- community cards (every line is said in the film)
const Frame: React.FC<{ readonly bg: string; readonly n: number; readonly title: string; readonly title2?: string; readonly caption: string; readonly dark?: boolean; readonly children: React.ReactNode }> = ({ bg, n, title, title2, caption, dark = false, children }) => (
  <div style={{ position: "absolute", inset: 0, background: bg }}>
    <svg viewBox="0 0 1080 1080" width={1080} height={1080}>
      <g stroke={PAL.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {children}
        <text x={540} y={150} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={84} fill="#fff" stroke={PAL.ink} strokeWidth={16} paintOrder="stroke">{title}</text>
        {title2 && <text x={540} y={250} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={72} fill={PAL.mustard} stroke={PAL.ink} strokeWidth={16} paintOrder="stroke">{title2}</text>}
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
  <Frame bg="#3b4a86" n={1} title="4 WORDS, 11 PM" title2="“CAN WE TALK TOMORROW?”" caption="You could lose a night to it. Here's what it costs your brain." dark>
    <g transform="translate(330 580)">
      <rect x={-130} y={-240} width={260} height={470} rx={36} fill={PAL.navy} strokeWidth={4} />
      <rect x={-112} y={-210} width={224} height={410} rx={18} fill="#f4f6fb" />
      <rect x={-100} y={-120} width={200} height={110} rx={22} fill="#e2e6f0" />
      <text x={0} y={-74} textAnchor="middle" fontFamily={HAND_FONT} fontSize={30} fill={PAL.ink} stroke="none">Can we talk</text>
      <text x={0} y={-36} textAnchor="middle" fontFamily={HAND_FONT} fontSize={30} fill={PAL.ink} stroke="none">tomorrow?</text>
      <text x={40} y={120} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={120} fill={PAL.coral} stroke={PAL.ink} strokeWidth={3} paintOrder="stroke">?</text>
    </g>
    <Noah x={790} y={870} scale={1.1} outfit="night" tired={0.8} expression="worried" leftArm={16} rightArm={16} />
  </Frame>
);
export const Post2: React.FC = () => (
  <Frame bg="#2f6f66" n={2} title="46.9 %" title2="OF THE TIME: ELSEWHERE" caption="Minds wandered nearly half the time, and people were less happy." dark>
    <BrainSide x={540} y={560} s={1.0} dmn={1} />
    <text x={540} y={862} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={PAL.paper} stroke="none">Killingsworth & Gilbert · Science · 2010</text>
  </Frame>
);
export const Post3: React.FC = () => (
  <Frame bg="#f1e3c6" n={3} title="DON'T THINK OF" title2="A WHITE BEAR" caption="Wegner, 1987: they rang the bell more than once a minute.">
    <WhiteBear x={360} y={860} s={2.1} wave={0.8} />
    <g transform="translate(800 760)">
      <rect x={-130} y={30} width={260} height={24} rx={6} fill="#8d949c" strokeWidth={3} />
      <path d="M -100 30 Q -100 -110 0 -116 Q 100 -110 100 30 Z" fill={PAL.mustard} strokeWidth={4} />
      <rect x={-14} y={-150} width={28} height={36} rx={8} fill="#8d949c" strokeWidth={3} />
    </g>
  </Frame>
);
const TOOLS = ["1  WHY → HOW", "2  WORRY TIME, 30 MIN", "3  WRITE IT DOWN", "4  SWITCH, ON PURPOSE", "5  GO OUTSIDE", "6  NOTICE, DON'T FOLLOW"];
export const Post4: React.FC = () => (
  <Frame bg={PAL.sageLight} n={4} title="6 LOOP BREAKERS" title2="FROM THE RESEARCH" caption="Full video on the channel now ▶">
    {TOOLS.map((t, k) => (
      <g key={t} transform={`translate(420 ${330 + k * 92})`}>
        <rect x={-360} y={-38} width={720} height={76} rx={20} fill={PAL.paper} strokeWidth={3} />
        <text x={-325} y={12} fontFamily={TITLE_FONT} fontSize={34} fill={PAL.navy} stroke="none">{t}</text>
      </g>
    ))}
    <LoopBrain x={935} y={870} scale={0.62} mood="happy" leftArm={40} rightArm={40} />
  </Frame>
);
export const POSTS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "OT-Post1", C: Post1 },
  { id: "OT-Post2", C: Post2 },
  { id: "OT-Post3", C: Post3 },
  { id: "OT-Post4", C: Post4 },
];
