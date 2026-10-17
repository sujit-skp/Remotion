// Story 06 community-post carousel: 4 cards, 1080×1080 → rendered --scale=2 --frame=15 to 2160×2160 PNG.
// Card 1 = hook, 2–3 = takeaways, 4 = the fix + "full video on the channel".
//   npx remotion bundle src/BrainFreeze/community.tsx --out-dir=<tmp>  →  npx remotion still <tmp> BF-Post1 <out> --scale=2 --frame=15
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Brain, Ethan, PAL } from "./lib/cast";
import { Crossbar, GOLD, Meteor, SelfMap, Shield, Trophy } from "./lib/places";
import { Stopwatch } from "./lib/props";

const Frame: React.FC<{ readonly bg: string; readonly n: number; readonly title: string; readonly title2?: string; readonly caption: string; readonly dark?: boolean; readonly children: React.ReactNode }> = ({
  bg,
  n,
  title,
  title2,
  caption,
  dark = false,
  children,
}) => (
  <AbsoluteFill style={{ background: bg }}>
    <svg viewBox="0 0 1080 1080" width={1080} height={1080}>
      <g stroke={PAL.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {children}
        <text x={540} y={150} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={92} fill="#fff" stroke={PAL.ink} strokeWidth={16} paintOrder="stroke">
          {title}
        </text>
        {title2 && (
          <text x={540} y={250} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={92} fill={PAL.mustard} stroke={PAL.ink} strokeWidth={16} paintOrder="stroke">
            {title2}
          </text>
        )}
        <rect x={60} y={900} width={960} height={86} rx={22} fill={PAL.paper} />
        <text x={540} y={956} textAnchor="middle" fontFamily={HAND_FONT} fontSize={40} fill={PAL.navy} stroke="none">
          {caption}
        </text>
        <rect x={60} y={1006} width={330} height={50} rx={14} fill={PAL.navy} stroke="none" />
        <text x={225} y={1041} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill="#fff" stroke="none">
          BAZINGA REALITY
        </text>
        <text x={1010} y={1044} textAnchor="end" fontFamily={TITLE_FONT} fontSize={34} fill={dark ? PAL.paper : PAL.navy} stroke="none">
          {n}/4
        </text>
      </g>
    </svg>
  </AbsoluteFill>
);

export const Post1: React.FC = () => (
  <Frame bg="#e07a5f" n={1} title="PRAISE =" title2="PANIC" caption="Someone says “great job”… and you list your mistakes.">
    <Trophy x={250} y={760} s={2.0} label="GREAT JOB!" />
    <Ethan x={700} y={880} scale={1.4} expression="shock" blush={1} sweat={2} facing={-1} leftArm={120} rightArm={120} />
    <circle cx={900} cy={380} r={110} fill={PAL.paper} strokeWidth={4} />
    <Brain x={880} y={460} scale={0.45} mood="scared" leftArm={150} rightArm={20} />
    <g transform="translate(860 460)">
      <Shield s={0.55} text="IT'S A TRAP!" />
    </g>
  </Frame>
);

export const Post2: React.FC = () => (
  <Frame bg={PAL.sky} n={2} title="RIGHT" title2="> FEELING GOOD" caption="Your brain would rather be right about you.">
    <g transform="translate(120 340) scale(1.15)">
      <SelfMap x={0} y={0} value={5} error={1} />
    </g>
    <Meteor x={900} y={620} s={1.0} dir={210} />
    <text x={900} y={810} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={PAL.navy} stroke="none">
      1992 · TEXAS LAB
    </text>
  </Frame>
);

export const Post3: React.FC = () => (
  <Frame bg="#ffe2c2" n={3} title="PRAISE FEELS" title2="LIKE A BILL" caption="“Now the bar is higher. Don't mess up next time.”">
    <g transform="translate(-230 230) scale(0.75)">
      <Crossbar x1={760} x2={1180} level={0.62} text="LEVEL 99" />
    </g>
    <Ethan x={490} y={880} scale={1.25} expression="worried" facing={-1} badge={false} />
    <g transform="translate(850 600)" stroke={PAL.ink} strokeWidth={2.2}>
      <rect x={-120} y={-150} width={240} height={250} rx={8} fill={PAL.paper} />
      <text x={0} y={-100} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill={PAL.navy} stroke="none">
        BILL
      </text>
      <path d="M -80 -60 L 80 -60 M -80 -20 L 80 -20 M -80 20 L 30 20" strokeWidth={3} />
      <text x={0} y={80} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={PAL.bad} stroke="none">
        DUE: NEXT TIME
      </text>
    </g>
  </Frame>
);

export const Post4: React.FC = () => (
  <Frame bg={PAL.sageLight} n={4} title="PAUSE. THANK." title2="SHARE." caption="Full video on the channel now ▶">
    <Stopwatch x={220} y={470} s={1.4} k={1} text="2 s" />
    <g transform="translate(560 420)" stroke={PAL.ink} strokeWidth={2.2}>
      <rect x={-210} y={-60} width={420} height={120} rx={50} fill={PAL.paper} />
      <text x={0} y={-6} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={PAL.navy} stroke="none">
        “THANK YOU, THAT
      </text>
      <text x={0} y={34} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={PAL.navy} stroke="none">
        MEANS A LOT”
      </text>
    </g>
    <Ethan x={540} y={880} scale={1.1} expression="happy" leftArm={20} rightArm={60} />
    <Trophy x={640} y={700} s={0.9} label="" />
    <Brain x={880} y={880} scale={0.75} mood="happy" leftArm={20} rightArm={150} />
    <circle cx={880} cy={880 - 182 * 0.75} r={1} fill={GOLD} />
  </Frame>
);

export const POSTS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "BF-Post1", C: Post1 },
  { id: "BF-Post2", C: Post2 },
  { id: "BF-Post3", C: Post3 },
  { id: "BF-Post4", C: Post4 },
];

const Posts: React.FC = () => (
  <>
    {POSTS.map(({ id, C }) => (
      <Composition key={id} id={id} component={C} durationInFrames={30} fps={30} width={1080} height={1080} />
    ))}
  </>
);
registerRoot(Posts);
