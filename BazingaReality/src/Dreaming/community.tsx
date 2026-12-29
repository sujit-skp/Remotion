// Story 18.1 (Dreaming) community-post cards — 1080×1080 → --scale=2 → 2160×2160 PNG. Facts only from the film's script.
//  1 7 LEVELS OF DREAMING (the ladder) · 2 8 − 6 = ? ANSWERED IN A DREAM (Konkoly 2021) ·
//  3 90 MIN – 2 HOURS OF DREAMS EVERY NIGHT (Level 1) · 4 30 QUIET SECONDS + "Full video on the channel now ▶".
import React from "react";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { BED_TOP, Bed, Lid, Quilt } from "./lib/base";
import { Brain, Ethan, INK, Lying, PAL, Sleeper } from "./lib/cast";
import { LEVEL_C } from "./lib/places";

const LEVELS = ["The Forgotten Dream", "The Edge of Sleep", "The Believer", "The Night Therapist", "The Problem Solver", "The Lucid Dreamer", "The Waking Dream"] as const;

const Txt: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size?: number; readonly c?: string; readonly anchor?: "start" | "middle" | "end" }> = ({ x, y, t, size = 34, c = PAL.navy, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={TITLE_FONT} fontSize={size} fill={c} stroke="none">
    {t}
  </text>
);
const Frame: React.FC<{ readonly bg: string; readonly n: number; readonly title: string; readonly title2: string; readonly caption: string; readonly children: React.ReactNode }> = ({ bg, n, title, title2, caption, children }) => (
  <div style={{ position: "absolute", inset: 0, background: bg }}>
    <svg viewBox="0 0 1080 1080" width={1080} height={1080}>
      <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        {children}
        <text x={540} y={140} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={80} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">{title}</text>
        <text x={540} y={232} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={60} fill="#ffd34e" stroke={INK} strokeWidth={16} paintOrder="stroke">{title2}</text>
        <rect x={60} y={900} width={960} height={86} rx={22} fill="#fbf4e2" />
        <text x={540} y={954} textAnchor="middle" fontFamily={HAND_FONT} fontSize={caption.length > 60 ? 28 : 34} fill={PAL.navy} stroke="none">{caption}</text>
        <rect x={60} y={1006} width={330} height={50} rx={14} fill={PAL.navy} stroke="none" />
        <Txt x={225} y={1041} t="BAZINGA REALITY" size={28} c="#fff" />
        <Txt x={1010} y={1044} t={`${n}/4`} size={34} c="#fff" anchor="end" />
      </g>
    </svg>
  </div>
);

// 1 · hook: the seven levels as a ladder, bottom = Level 1
export const Post1: React.FC = () => (
  <Frame bg="#4b57c4" n={1} title="7 LEVELS" title2="OF DREAMING" caption="From the dream you forgot to the one you are in now.">
    <rect x={120} y={275} width={16} height={595} fill="#c98b5c" strokeWidth={4} />
    <rect x={220} y={275} width={16} height={595} fill="#c98b5c" strokeWidth={4} />
    {LEVELS.map((t, i) => {
      const y = 826 - i * 84;
      return (
        <g key={t}>
          <rect x={128} y={y - 10} width={100} height={20} rx={5} fill={LEVEL_C[i]} strokeWidth={3} />
          <rect x={266} y={y - 31} width={440} height={62} rx={16} fill="#fbf4e2" strokeWidth={3} />
          <circle cx={300} cy={y} r={20} fill={LEVEL_C[i]} strokeWidth={2.5} />
          <Txt x={300} y={y + 10} t={String(i + 1)} size={27} />
          <Txt x={334} y={y + 11} t={t.toUpperCase()} size={29} anchor="start" />
        </g>
      );
    })}
    <Ethan x={880} y={870} scale={1.3} facing={-1} expression="happy" leftArm={34} />
  </Frame>
);

// 2 · Konkoly (2021): a question goes into a dream, the eyes answer
export const Post2: React.FC = () => (
  <Frame bg="#2f8f8a" n={2} title="8 − 6 = ?" title2="ANSWERED IN A DREAM" caption="Konkoly and colleagues, 2021. Asleep, he answered with his eyes.">
    <g transform="translate(62 172) scale(0.78)">
      <Bed x={640} c="#8a6f5c" />
      <Lying x={640} floor={BED_TOP + 4}>{(p) => <Sleeper {...p} expression="asleep" />}</Lying>
      <Quilt now={0} x={640} c="#ff9f45" c2="#ffcb94" />
    </g>
    <g transform="translate(300 420)" strokeWidth={4}>
      <rect x={-190} y={-105} width={380} height={190} rx={30} fill="#fbf4e2" />
      <Lid x={-82} y={-30} w={56} e={-0.9} /><Lid x={82} y={-30} w={56} e={-0.9} />
      <Txt x={0} y={58} t="LEFT · RIGHT" size={36} />
    </g>
    <g transform="translate(760 420)" strokeWidth={4}>
      <rect x={-190} y={-105} width={380} height={190} rx={30} fill="#ffd34e" />
      <Txt x={0} y={-18} t="TWO SIGNALS" size={46} /><Txt x={0} y={48} t="= 2" size={64} c="#c9343f" />
    </g>
  </Frame>
);

// 3 · Level 1: how much we dream, and where it goes
export const Post3: React.FC = () => (
  <Frame bg="#c9566f" n={3} title="UP TO 2 HOURS" title2="OF DREAMS EVERY NIGHT" caption="Most of it is gone by your morning coffee. That's Level 1.">
    <g transform="translate(300 560)" strokeWidth={5}>
      <circle r={190} fill="#2b2f6b" /><path d="M 0 0 L 0 -190 A 190 190 0 0 1 190 0 Z" fill="#a78bfa" />
      <Txt x={78} y={-66} t="REM" size={50} c="#fff" /><Txt x={-40} y={92} t="THE REST" size={40} c="#cfd6ff" />
    </g>
    <rect x={130} y={776} width={340} height={64} rx={18} fill="#fbf4e2" strokeWidth={4} /><Txt x={300} y={820} t="ONE NIGHT OF SLEEP" size={32} />
    <Brain x={760} y={870} scale={1.25} mood="neutral" rightArm={26} leftArm={26} />
    <g strokeWidth={4}><rect x={610} y={290} width={310} height={104} rx={26} fill="#fbf4e2" /><path d="M 742 392 L 762 424 L 782 392" fill="#fbf4e2" /></g>
    <Txt x={765} y={355} t="FILE NOT SAVED" size={36} c="#c9343f" />
  </Frame>
);

// 4 · the habit: thirty quiet seconds before the phone
export const Post4: React.FC = () => (
  <Frame bg="#3f8f6a" n={4} title="30 QUIET SECONDS" title2="BEFORE YOUR PHONE" caption="Full video on the channel now ▶">
    <g transform="translate(330 560)" strokeWidth={5}>
      <circle r={180} fill="#fbf4e2" /><path d="M 0 0 L 0 -180 A 180 180 0 0 1 0 180 Z" fill="#ffd34e" />
      <circle r={96} fill="#fbf4e2" /><Txt x={0} y={38} t="30" size={110} c="#2f8f5b" />
    </g>
    <rect x={110} y={776} width={440} height={64} rx={18} fill="#fff2a8" strokeWidth={4} /><Txt x={330} y={820} t="WHAT WAS I DREAMING?" size={32} />
    <Ethan x={820} y={870} scale={1.45} facing={-1} expression="happy" />
  </Frame>
);

export const POSTS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "SD-Post1", C: Post1 },
  { id: "SD-Post2", C: Post2 },
  { id: "SD-Post3", C: Post3 },
  { id: "SD-Post4", C: Post4 },
];
