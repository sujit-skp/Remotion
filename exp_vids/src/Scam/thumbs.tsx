// Story 11 thumbnails + community cards (Story 10 pattern). Long-form: 1920×1080 → --scale=4 → 7680×4320 PNG; cards:
// 1080×1080 → --scale=2. Flow thumbnail images are hard-linked from media/images/flow/thumb*.jpg to public/scam/thumbs/.
// Labels = the title/thumbnail pairs in Package.md (linted with title.py: no shared words, ≤ 3 words).
//   npx remotion bundle src/Scam/thumbs-entry.tsx --out-dir=<tmp>
//   npx remotion still <tmp> SC-Thumb1 "Stories/11 …/media/images/thumbnails/thumb1-8K.png" --scale=4 --frame=15
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Ethan, PAL } from "./lib/cast";
import { PinkBrain } from "./lib/PinkBrain";

const HEAVY = "'Arial Black', 'Arial Bold', Impact, sans-serif";

const Label: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number; readonly color?: string }> = ({ x, y, t, size, color = "#fff" }) => (
  <div style={{ position: "absolute", left: x, top: y, display: "flex" }}>
    <div style={{ background: "#000", padding: `${size * 0.06}px ${size * 0.22}px ${size * 0.1}px`, lineHeight: 1 }}>
      <span style={{ fontFamily: HEAVY, fontSize: size, color, letterSpacing: -1 }}>{t}</span>
    </div>
  </div>
);
const Photo: React.FC<{ readonly src: string; readonly filter: string; readonly pos?: string }> = ({ src, filter, pos }) => (
  <Img src={staticFile(`scam/thumbs/${src}`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: pos ?? "50% 50%", filter }} />
);
const LeftShade: React.FC = () => <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(5,10,30,0.7) 0%, rgba(5,10,30,0.3) 38%, rgba(0,0,0,0) 55%)" }} />;

// 1 — JUST ONE CALL (title 1 ⭐ "How Scammers Steal $50,000 in 5 Hours"): the shocked man on the phone.
export const Thumb1: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Photo src="thumb1-shock-man.jpg" filter="brightness(1.25) saturate(1.25) contrast(1.1)" pos="70% 50%" />
    <LeftShade />
    <Label x={70} y={290} t="JUST" size={150} />
    <Label x={70} y={490} t="ONE CALL" size={150} color="#ff4b3e" />
  </AbsoluteFill>
);
// 2 — IT LOOKED REAL (title 2 "A Bank CEO Wired $47 Million to Scammers"): the banker with the glowing chart.
export const Thumb2: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Photo src="thumb5-banker.jpg" filter="brightness(1.3) saturate(1.25) contrast(1.1)" pos="70% 50%" />
    <LeftShade />
    <Label x={70} y={250} t="IT" size={140} />
    <Label x={70} y={440} t="LOOKED" size={140} />
    <Label x={70} y={630} t="REAL" size={140} color="#5fe08a" />
  </AbsoluteFill>
);
// 3 — NOT REAL (title 3 "One Video Call Cost a Company $25 Million"): the woman and the deepfake call.
export const Thumb3: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Photo src="thumb4-deepfake-woman.jpg" filter="brightness(1.3) saturate(1.25) contrast(1.1)" pos="60% 50%" />
    <LeftShade />
    <Label x={70} y={170} t="NOT" size={150} />
    <Label x={70} y={370} t="REAL" size={150} color="#5fd3ff" />
  </AbsoluteFill>
);
// 4 — IN 5 HOURS (title 4 "She Handed $50,000 to a Stranger in a Shoe Box"): the hand-over at the car window.
export const Thumb4: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Photo src="thumb2-shoebox-handover.jpg" filter="brightness(1.3) saturate(1.25) contrast(1.1)" pos="65% 50%" />
    <LeftShade />
    <Label x={70} y={290} t="IN 5" size={160} />
    <Label x={70} y={500} t="HOURS" size={160} color="#ffd34e" />
  </AbsoluteFill>
);
// 5 — NOT YOUR BANK (title 5 "3 Rules That Shut Down Most Scams"): the incoming call, a finger about to answer.
export const Thumb5: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Photo src="thumb3-incoming-call.jpg" filter="brightness(1.25) saturate(1.25) contrast(1.1)" pos="70% 50%" />
    <LeftShade />
    <Label x={70} y={250} t="NOT" size={140} />
    <Label x={70} y={440} t="YOUR" size={140} />
    <Label x={70} y={630} t="BANK" size={140} color="#ff4b3e" />
  </AbsoluteFill>
);

export const THUMBS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "SC-Thumb1", C: Thumb1 },
  { id: "SC-Thumb2", C: Thumb2 },
  { id: "SC-Thumb3", C: Thumb3 },
  { id: "SC-Thumb4", C: Thumb4 },
  { id: "SC-Thumb5", C: Thumb5 },
];

// ---------------------------------------------------------------- community cards (every line is said in the film)
const TITLE = "'Arial Black', 'Arial Bold', Impact, sans-serif";
const Card: React.FC<{ readonly bg: string; readonly n: number; readonly title: string; readonly title2?: string; readonly caption: string; readonly accent: string; readonly size?: number; readonly children: React.ReactNode }> = ({ bg, n, title, title2, caption, accent, size = 86, children }) => (
  <AbsoluteFill style={{ background: bg }}>
    <div style={{ position: "absolute", top: 70, left: 0, right: 0, textAlign: "center", fontFamily: TITLE, fontSize: size, lineHeight: 1.05, color: PAL.navy }}>
      {title}
      {title2 && <div style={{ color: accent }}>{title2}</div>}
    </div>
    <svg viewBox="0 0 1080 1080" width={1080} height={1080} style={{ position: "absolute", inset: 0 }}>
      {children}
    </svg>
    <div style={{ position: "absolute", left: 60, right: 60, bottom: 120, background: "#fffaf0", border: `4px solid ${PAL.navy}`, borderRadius: 26, padding: "18px 26px", textAlign: "center", fontFamily: TITLE, fontSize: 36, color: PAL.navy }}>{caption}</div>
    <div style={{ position: "absolute", left: 60, bottom: 46, fontFamily: TITLE, fontSize: 28, color: PAL.navy, letterSpacing: 2 }}>BAZINGA REALITY</div>
    <div style={{ position: "absolute", right: 60, bottom: 46, fontFamily: TITLE, fontSize: 28, color: PAL.navy }}>{n}/4</div>
  </AbsoluteFill>
);
export const Post1: React.FC = () => (
  <Card bg="#ffe6a8" n={1} title="HOW DO SCAMMERS" title2="STEAL YOUR MONEY?" caption="They don't start with your bank account. They start with you." accent={PAL.coral} size={74}>
    <PinkBrain x={330} y={830} scale={0.95} mood="worried" leftArm={30} rightArm={30} sweat />
    <Ethan x={720} y={850} scale={1.25} expression="worried" leftArm={14} rightArm={14} />
  </Card>
);
export const Post2: React.FC = () => (
  <Card bg="#e9f2ec" n={2} title="RULE 1" title2="HANG UP. CALL BACK." caption="Call back on a number you already trust — never the one they gave you." accent={PAL.blue}>
    <g transform="translate(540 600)">
      <rect x={-110} y={-200} width={220} height={400} rx={40} fill="#2b2f38" stroke={PAL.ink} strokeWidth={4} />
      <rect x={-90} y={-170} width={180} height={320} rx={24} fill="#dce8f5" stroke="none" />
      <circle cx={0} cy={180} r={12} fill={PAL.coral} stroke="none" />
    </g>
  </Card>
);
export const Post3: React.FC = () => (
  <Card bg="#fde8ea" n={3} title="SECRET + HURRY +" title2="STRANGE PAYMENT = STOP" caption="No real bank asks you to lie to your teller or buy gift cards." accent={PAL.coral} size={64}>
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(${210 + i * 220} 600)`}>
        <rect x={-90} y={-90} width={180} height={180} rx={20} fill="#fffaf0" stroke={PAL.ink} strokeWidth={3} />
        {i === 0 && <rect x={-60} y={-38} width={120} height={76} rx={10} fill={PAL.coral} stroke={PAL.ink} strokeWidth={2} />}
        {i === 1 && <circle r={50} fill="#e9b949" stroke={PAL.ink} strokeWidth={2} />}
        {i === 2 && <path d="M -60 30 L -40 -30 L 40 -30 L 60 30 Z" fill="#e9c46a" stroke={PAL.ink} strokeWidth={2} />}
        {i === 3 && <rect x={-60} y={-36} width={120} height={72} rx={8} fill="#c9a77a" stroke={PAL.ink} strokeWidth={2} />}
        <circle cx={70} cy={-70} r={30} fill={PAL.coral} stroke={PAL.ink} strokeWidth={2} />
        <path d="M 58 -82 L 82 -58 M 82 -82 L 58 -58" stroke="#ffffff" strokeWidth={7} strokeLinecap="round" />
      </g>
    ))}
  </Card>
);
export const Post4: React.FC = () => (
  <Card bg="#eef3e6" n={4} title="A FAMILY" title2="SAFE WORD" caption="A cloned voice won't know it. Full video on the channel now ▶" accent={PAL.teal}>
    <Ethan x={330} y={880} scale={1.2} expression="happy" leftArm={14} rightArm={14} />
    <PinkBrain x={760} y={860} scale={0.85} mood="happy" leftArm={120} rightArm={30} />
    <g transform="translate(560 330)">
      <rect x={-250} y={-50} width={500} height={100} rx={50} fill="#fffaf0" stroke={PAL.ink} strokeWidth={3} />
      <text x={0} y={16} textAnchor="middle" fontFamily={TITLE} fontSize={44} fill={PAL.teal} stroke="none">
        “PURPLE PANCAKE”
      </text>
    </g>
  </Card>
);
export const POSTS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "SC-Post1", C: Post1 },
  { id: "SC-Post2", C: Post2 },
  { id: "SC-Post3", C: Post3 },
  { id: "SC-Post4", C: Post4 },
];
