// Story 16 (Bed) community-post cards — 1080×1080 → --scale=2 → 2160×2160 PNG. Facts only from the film + research.md.
//  1 NIGHT ONE: HALF YOUR BRAIN STAYS AWAKE (hook) · 2 SOFT FOAM = A HAMMOCK · 3 THE FLOOR TEST: 2,002 ADULTS ·
//  4 MEDIUM-FIRM BEAT ROCK-HARD + "Full video on the channel now ▶".
import React from "react";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { INK, PAL } from "./lib/cast";
import { Mark } from "./lib/kit";
import { POSES, PoseFig } from "./lib/sets10";
import { CROSS, HScale } from "./lib/sets13";
import { CapsuleBody, SoftMattress, bodyPts } from "./lib/sets6";

const Frame: React.FC<{ readonly bg: string; readonly n: number; readonly title: string; readonly title2?: string; readonly caption: string; readonly children: React.ReactNode }> = ({ bg, n, title, title2, caption, children }) => {
  const capSize = caption.length > 64 ? 26 : caption.length > 52 ? 30 : 34;
  return (
    <div style={{ position: "absolute", inset: 0, background: bg }}>
      <svg viewBox="0 0 1080 1080" width={1080} height={1080}>
        <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
          {children}
          <text x={540} y={140} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={80} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">
            {title}
          </text>
          {title2 && (
            <text x={540} y={232} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={60} fill="#ffd34e" stroke={INK} strokeWidth={16} paintOrder="stroke">
              {title2}
            </text>
          )}
          <rect x={60} y={900} width={960} height={86} rx={22} fill={PAL.paper} />
          <text x={540} y={954} textAnchor="middle" fontFamily={HAND_FONT} fontSize={capSize} fill={PAL.navy} stroke="none">
            {caption}
          </text>
          <rect x={60} y={1006} width={330} height={50} rx={14} fill={PAL.navy} stroke="none" />
          <text x={225} y={1041} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill="#fff" stroke="none">
            BAZINGA REALITY
          </text>
          <text x={1010} y={1044} textAnchor="end" fontFamily={TITLE_FONT} fontSize={34} fill="#fff" stroke="none">
            {n}/4
          </text>
        </g>
      </svg>
    </div>
  );
};
const Label: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly c?: string; readonly size?: number }> = ({ x, y, t, c = PAL.navy, size = 34 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={size} fill={c} stroke="#fff" strokeWidth={8} paintOrder="stroke">
    {t}
  </text>
);

// 1 · hook: two brain halves, the left one awake
export const Post1: React.FC = () => (
  <Frame bg="#2d3b7a" n={1} title="NIGHT ONE" title2="HALF YOUR BRAIN STAYS AWAKE" caption="Sleep somewhere new, and your left hemisphere keeps watch.">
    <g transform="translate(540 560)" strokeWidth={4}>
      <path d="M -10 -200 Q -230 -220 -250 -40 Q -260 150 -10 200 Z" fill="#ffc94d" />
      <path d="M 10 -200 Q 230 -220 250 -40 Q 260 150 10 200 Z" fill="#7d8fe8" />
      <ellipse cx={-130} cy={-40} rx={56} ry={38} fill="#fffbe6" />
      <circle cx={-130} cy={-40} r={20} fill={INK} />
      <path d="M 80 -40 q 40 -24 80 0" fill="none" strokeWidth={8} />
      <text x={200} y={-110} fontFamily={TITLE_FONT} fontSize={64} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">
        Z
      </text>
      <Label x={-130} y={280} t="LEFT: ON GUARD" c="#c2560f" />
      <Label x={150} y={280} t="RIGHT: DEEP" c="#3d58c9" />
    </g>
  </Frame>
);

// 2 · soft foam = a hammock
export const Post2: React.FC = () => (
  <Frame bg="#7b3fa0" n={2} title="SOFT FOAM" title2="A HAMMOCK FOR YOUR HIPS" caption="Your heaviest parts sink deepest, and your spine bends with them.">
    <g transform="translate(560 640)">
      <SoftMattress x={0} y={60} w={760} h={160} dip={80} dipX={0} />
      <CapsuleBody x={-40} y={60} s={0.95} pts={bodyPts(80, 0, 0)} spine={1} bad={1} c="#8fa3e8" />
      <Label x={-40} y={-120} t="HIPS PLUNGE" c="#e0301e" />
      <Label x={250} y={-120} t="LEGS FLOAT" c="#1f6fb2" />
    </g>
  </Frame>
);

// 3 · the Sitting-Rising Test
export const Post3: React.FC = () => (
  <Frame bg="#1f7a5a" n={3} title="THE FLOOR TEST" title2="2,002 ADULTS · AGED 51–80" caption="Sit down on the floor and stand back up. Can you do it without hands?">
    <rect x={150} y={790} width={780} height={20} rx={8} fill="#7fc8b6" />
    <PoseFig x={300} y={790} pose={POSES.stand} s={0.7} />
    <PoseFig x={540} y={790} pose={CROSS} s={0.7} />
    <PoseFig x={780} y={790} pose={POSES.stand} s={0.7} />
    <path d="M 380 640 Q 420 600 460 640" fill="none" stroke="#fff" strokeWidth={10} />
    <path d="M 620 640 Q 660 600 700 640" fill="none" stroke="#fff" strokeWidth={10} />
    <rect x={230} y={290} width={620} height={130} rx={24} fill="#fff1d6" />
    <Label x={540} y={345} t="SCORE 0–3 vs 8–10:" size={36} />
    <Label x={540} y={395} t="5× HIGHER RISK OF DEATH" c="#e0301e" size={40} />
  </Frame>
);

// 4 · medium-firm beat rock-hard + CTA
export const Post4: React.FC = () => (
  <Frame bg="#c2560f" n={4} title="ROCK-HARD LOST" title2="MEDIUM-FIRM WON" caption="Full video on the channel now ▶">
    <rect x={70} y={290} width={940} height={330} rx={28} fill="#fffaf2" />
    <g transform="translate(200 470)">
      <HScale w={680} marks={[{ v: 2.3, t: "FIRM 2.3", c: "#b23a2a", o: 1 }, { v: 5.6, t: "MEDIUM-FIRM 5.6", c: "#1f6fb2", o: 1 }]} />
    </g>
    <rect x={150} y={660} width={780} height={150} rx={24} fill="#fff1d6" />
    <Label x={540} y={712} t="313 ADULTS WITH BACK PAIN · 90 DAYS" size={32} />
    <Label x={540} y={770} t="LESS PAIN IN BED + ON RISING" c="#1d6b3a" size={38} />
    <g transform="translate(940 340)">
      <circle r={44} fill="#fff" />
      <Mark x={0} y={0} kind="tick" r={30} />
    </g>
  </Frame>
);

export const POSTS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "BD-Post1", C: Post1 },
  { id: "BD-Post2", C: Post2 },
  { id: "BD-Post3", C: Post3 },
  { id: "BD-Post4", C: Post4 },
];
