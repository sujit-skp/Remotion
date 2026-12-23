// Story 17.2 (Lab Tests) community-post cards — 1080×1080 → --scale=2 → 2160×2160 PNG. Facts only from the film's script.
//  1 5 LAB TESTS (hook: the Stroop colour words) · 2 E AND 7 (Wason; confirmation bias) ·
//  3 THE BALL: 5¢ (Frederick's bat and ball) · 4 "SLEEP" WAS NEVER SAID (DRM) + "Full video on the channel now ▶".
import React from "react";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Ethan, INK, PAL } from "./lib/cast";

const Frame: React.FC<{ readonly bg: string; readonly n: number; readonly title: string; readonly title2?: string; readonly caption: string; readonly numColor?: string; readonly children: React.ReactNode }> = ({ bg, n, title, title2, caption, numColor = "#fff", children }) => {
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
          <rect x={60} y={900} width={960} height={86} rx={22} fill="#fbf4e2" />
          <text x={540} y={954} textAnchor="middle" fontFamily={HAND_FONT} fontSize={capSize} fill={PAL.navy} stroke="none">
            {caption}
          </text>
          <rect x={60} y={1006} width={330} height={50} rx={14} fill={PAL.navy} stroke="none" />
          <text x={225} y={1041} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill="#fff" stroke="none">
            BAZINGA REALITY
          </text>
          <text x={1010} y={1044} textAnchor="end" fontFamily={TITLE_FONT} fontSize={34} fill={numColor} stroke="none">
            {n}/4
          </text>
        </g>
      </svg>
    </div>
  );
};
const Label: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly c?: string; readonly size?: number; readonly anchor?: "start" | "middle" | "end" }> = ({ x, y, t, c = PAL.navy, size = 34, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={TITLE_FONT} fontSize={size} fill={c} stroke="#fff" strokeWidth={8} paintOrder="stroke">
    {t}
  </text>
);
// ink colours of the film's board words (Part 1: each word drawn in its ink colour)
const INK_RED = "#e5383b";
const INK_BLUE = "#2f6fdc";

// 1 · hook: the Stroop test — say the ink colour, not the word
export const Post1: React.FC = () => (
  <Frame bg="#4a7fc1" n={1} title="5 LAB TESTS" title2="YOUR BRAIN FAILS" caption="Say the ink colour out loud, not the word. Feel that stutter?">
    <rect x={430} y={300} width={590} height={470} rx={24} fill="#ffffff" stroke={INK} strokeWidth={6} />
    <text x={725} y={470} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={150} fill={INK_RED} stroke="none">
      BLUE
    </text>
    <text x={725} y={630} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={130} fill={INK_BLUE} stroke="none">
      RED
    </text>
    <text x={725} y={730} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.navy} stroke="none">
      SAY THE INK COLOUR
    </text>
    <Ethan x={225} y={860} scale={1.25} facing={1} expression="worried" sweat={2} />
  </Frame>
);

// 2 · Wason: the four cards, flip E and 7
const CARDS = [
  { t: "E", flip: true },
  { t: "K", flip: false },
  { t: "4", flip: false },
  { t: "7", flip: true },
] as const;
export const Post2: React.FC = () => (
  <Frame bg="#2f8f5b" n={2} title="E AND 7" title2="NOT E AND 4" caption="We look for proof we're right, not for what proves us wrong.">
    {CARDS.map((c, k) => {
      const x = 105 + k * 225;
      return (
        <g key={c.t} opacity={c.flip ? 1 : 0.45}>
          <rect x={x} y={320} width={195} height={270} rx={20} fill="#ffffff" stroke={c.flip ? "#ffd34e" : INK} strokeWidth={c.flip ? 12 : 5} />
          <text x={x + 97} y={505} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={150} fill={PAL.navy} stroke="none">
            {c.t}
          </text>
          {c.flip && (
            <g>
              <rect x={x + 22} y={612} width={150} height={52} rx={26} fill="#ffd34e" stroke={INK} strokeWidth={4} />
              <text x={x + 97} y={648} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={INK} stroke="none">
                FLIP ✓
              </text>
            </g>
          )}
        </g>
      );
    })}
    <rect x={105} y={710} width={870} height={130} rx={20} fill="#fbf4e2" stroke={INK} strokeWidth={4} />
    <text x={540} y={762} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={PAL.navy} stroke="none">
      RULE: A VOWEL ON ONE SIDE MEANS
    </text>
    <text x={540} y={810} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={PAL.navy} stroke="none">
      AN EVEN NUMBER ON THE OTHER
    </text>
  </Frame>
);

// 3 · Frederick's bat and ball: the ball costs 5¢, not 10¢
export const Post3: React.FC = () => (
  <Frame bg="#bfe3f5" n={3} numColor={PAL.navy} title="THE BALL: 5¢" title2="NOT 10¢" caption="Over half the Harvard, Princeton and MIT students said 10¢.">
    <g transform="rotate(-18 360 640)">
      <path d="M 90 640 Q 90 618 120 616 L 520 600 Q 640 596 640 640 Q 640 684 520 680 L 120 664 Q 90 662 90 640 Z" fill="#c98b4e" stroke={INK} strokeWidth={5} />
      <rect x={70} y={622} width={34} height={36} rx={8} fill="#8a5a2e" stroke={INK} strokeWidth={4} />
    </g>
    <circle cx={640} cy={720} r={62} fill="#ffffff" stroke={INK} strokeWidth={5} />
    <path d="M 600 676 Q 626 720 600 764 M 680 676 Q 654 720 680 764" fill="none" stroke={INK_RED} strokeWidth={4} />
    <rect x={110} y={300} width={470} height={66} rx={18} fill="#fbf4e2" stroke={INK} strokeWidth={4} />
    <text x={345} y={345} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.navy} stroke="none">
      BAT + BALL = $1.10
    </text>
    <rect x={110} y={384} width={470} height={66} rx={18} fill="#fbf4e2" stroke={INK} strokeWidth={4} />
    <text x={345} y={429} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.navy} stroke="none">
      BAT = BALL + $1.00
    </text>
    <Label x={230} y={525} t="10¢ ✗" c={INK_RED} size={52} />
    <Label x={460} y={525} t="5¢ ✓" c="#1f7a4a" size={52} />
    <Ethan x={905} y={860} scale={1.15} facing={-1} expression="shock" sweat={1} />
  </Frame>
);

// 4 · the DRM list: every word orbits "sleep", which was never said
const WEB = ["BED", "REST", "TIRED", "DREAM", "SNOOZE", "DOZE", "NAP", "YAWN"];
export const Post4: React.FC = () => {
  const cx = 400;
  const cy = 575;
  const r = 230;
  return (
    <Frame bg="#7b4fb0" n={4} title="THE WORD SLEEP" title2="WAS NEVER SAID" caption="Full video on the channel now ▶">
      {WEB.map((w, k) => {
        const a = (k / WEB.length) * Math.PI * 2 - Math.PI / 2;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r * 0.82;
        const wdt = 34 + w.length * 21;
        return (
          <g key={w}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke="#ffd34e" strokeWidth={4} />
            <rect x={x - wdt / 2} y={y - 28} width={wdt} height={56} rx={28} fill="#fbf4e2" stroke={INK} strokeWidth={4} />
            <text x={x} y={y + 11} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={PAL.navy} stroke="none">
              {w}
            </text>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={92} fill={INK_RED} stroke={INK} strokeWidth={6} />
      <text x={cx} y={cy + 14} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill="#fff" stroke="none">
        SLEEP
      </text>
      <line x1={cx - 72} y1={cy - 2} x2={cx + 72} y2={cy - 2} stroke="#fff" strokeWidth={7} />
      <Ethan x={905} y={860} scale={1.1} facing={-1} expression="worried" />
    </Frame>
  );
};

export const POSTS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "LT-Post1", C: Post1 },
  { id: "LT-Post2", C: Post2 },
  { id: "LT-Post3", C: Post3 },
  { id: "LT-Post4", C: Post4 },
];
