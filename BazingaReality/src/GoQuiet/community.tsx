// Story 05 community-post carousel: 4 cards, 1080×1080 → rendered --scale=2 --frame=15 to 2160×2160 PNG.
// Card 1 = hook, 2–3 = takeaways, 4 = takeaway + "full video on the channel".
import React from "react";
import { AbsoluteFill } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Brain, Ethan, Maya, PAL } from "./lib/cast";
import { ScanBrain } from "./lib/places";
import { BrickWall, HeldPhone, IconSwitch, RED } from "./lib/props";

const Frame: React.FC<{ readonly bg: string; readonly n: number; readonly title: string; readonly title2?: string; readonly caption: string; readonly children: React.ReactNode }> = ({ bg, n, title, title2, caption, children }) => (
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
        <text x={1010} y={1044} textAnchor="end" fontFamily={TITLE_FONT} fontSize={34} fill={bg === "#1E2436" ? PAL.paper : PAL.navy} stroke="none">
          {n}/4
        </text>
      </g>
    </svg>
  </AbsoluteFill>
);

export const Post1: React.FC = () => (
  <Frame bg="#1E2436" n={1} title="NOT COLD." title2="FLOODED." caption="Quiet outside. Heart past 100 inside.">
    <Ethan x={360} y={870} scale={1.45} expression="neutral" crossedArms />
    <BrickWall x0={220} x1={500} y0={430} y1={870} build={1} />
    <g transform="translate(780 570)">
      <rect x={-160} y={-120} width={320} height={240} rx={26} fill={PAL.paper} />
      <path transform="translate(0 -40) scale(1.6)" d="M 0 18 C -40 -6 -26 -36 0 -18 C 26 -36 40 -6 0 18 Z" fill={RED} />
      <text x={0} y={80} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={64} fill={RED} stroke="none">
        100+
      </text>
    </g>
  </Frame>
);

export const Post2: React.FC = () => (
  <Frame bg={PAL.lavender} n={2} title="THE WORDS" title2="SWITCH OFF" caption="1996 scans: Broca's speech area went quiet.">
    <g transform="translate(400 590) scale(1.7)">
      <rect x={-170} y={-130} width={340} height={260} rx={20} fill="#161a2b" />
      <ScanBrain x={0} y={0} s={0.9} amygdala={1} broca={0.1} />
    </g>
    <g transform="translate(860 590)">
      <rect x={-90} y={-150} width={180} height={300} rx={20} fill="#8d99ae" />
      <g transform="scale(2.6)">
        <IconSwitch on={false} />
      </g>
      <text x={0} y={-100} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={36} fill={PAL.paper} stroke="none">
        WORDS
      </text>
    </g>
  </Frame>
);

export const Post3: React.FC = () => (
  <Frame bg={PAL.sand} n={3} title="HIDING IT" title2="COSTS MORE" caption="Poker faces raised stress, for both people.">
    <Ethan x={300} y={870} scale={1.35} facing={1} expression="neutral" />
    <Maya x={780} y={870} scale={1.35} facing={-1} expression="worried" />
    {[300, 780].map((x) => (
      <g key={x} transform={`translate(${x === 300 ? 470 : 610} 560)`}>
        <rect x={-30} y={-110} width={60} height={220} rx={14} fill={PAL.paper} />
        <rect x={-20} y={-40} width={40} height={140} rx={8} fill={RED} stroke="none" />
      </g>
    ))}
  </Frame>
);

export const Post4: React.FC = () => (
  <Frame bg={PAL.sageLight} n={4} title="20 MINUTES." title2="THEN TALK." caption="Full video on the channel now ▶">
    <Ethan x={330} y={870} scale={1.35} expression="happy" hold={<HeldPhone />} />
    <g transform="translate(720 520)">
      <rect x={-230} y={-90} width={460} height={180} rx={34} fill={PAL.blue} />
      <text x={-200} y={-30} fontFamily={HAND_FONT} fontSize={34} fill={PAL.paper} stroke="none">
        {"I'm flooded. Not ignoring"}
      </text>
      <text x={-200} y={14} fontFamily={HAND_FONT} fontSize={34} fill={PAL.paper} stroke="none">
        {"you. 20 minutes, then"}
      </text>
      <text x={-200} y={58} fontFamily={HAND_FONT} fontSize={34} fill={PAL.paper} stroke="none">
        {"I'll come back."}
      </text>
    </g>
    <g transform="translate(860 870)">
      <Brain x={0} y={0} scale={0.6} mood="happy" leftArm={130} rightArm={30} />
    </g>
  </Frame>
);

export const POSTS = [
  { id: "GQ-Post1", C: Post1 },
  { id: "GQ-Post2", C: Post2 },
  { id: "GQ-Post3", C: Post3 },
  { id: "GQ-Post4", C: Post4 },
] as const;
