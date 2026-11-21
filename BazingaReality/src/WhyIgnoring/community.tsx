// Story 04 community-post carousel: 4 cards, 1080×1080 → rendered --scale=2 --frame=15 to 2160×2160 PNG.
// Card 1 = hook, 2–3 = takeaways, 4 = takeaway + "full video on the channel".
import React from "react";
import { AbsoluteFill } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Brain, Dog, Ethan, Maya, Priya } from "./lib/cast";
import { PAL } from "./lib/palette";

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
        <text x={1010} y={1044} textAnchor="end" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.navy} stroke="none">
          {n}/4
        </text>
      </g>
    </svg>
  </AbsoluteFill>
);

const Phone: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly rot?: number; readonly children?: React.ReactNode }> = ({ x, y, s, rot = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} strokeWidth={3}>
    <rect x={-150} y={-260} width={300} height={520} rx={42} fill={PAL.navy} />
    <rect x={-128} y={-228} width={256} height={456} rx={24} fill={PAL.paper} />
    {children}
  </g>
);
const Hand: React.FC<{ readonly t: string; readonly y: number; readonly size: number; readonly c?: string }> = ({ t, y, size, c = PAL.navy }) => (
  <text x={0} y={y} textAnchor="middle" fontFamily={HAND_FONT} fontSize={size} fill={c} stroke="none">
    {t}
  </text>
);

export const Post1: React.FC = () => (
  <Frame bg={PAL.coral} n={1} title="LEFT ON SEEN?" caption="Your brain reads it like a real injury.">
    <Maya x={320} y={860} scale={1.45} expression="worried" />
    <Phone x={760} y={570} s={0.95} rot={5}>
      <rect x={-110} y={-150} width={200} height={70} rx={26} fill={PAL.blue} />
      <Hand t="can we talk?" y={-104} size={34} c={PAL.paper} />
      <Hand t="Seen" y={40} size={90} />
      <Hand t="3:14 PM" y={110} size={56} c={PAL.bad} />
    </Phone>
  </Frame>
);

export const Post2: React.FC = () => (
  <Frame bg={PAL.skyLight} n={2} title="SAME PAIN" title2="REGION" caption="2003 UCLA scans: being ignored lit up a pain area.">
    <g transform="translate(540 560)">
      <ellipse cx={0} cy={0} rx={250} ry={175} fill="#f2b8c6" />
      <path d="M -150 -50 Q -60 -120 50 -60 M -180 40 Q -60 10 80 50 M 40 -150 Q 60 -40 30 120" fill="none" />
      <circle cx={40} cy={-70} r={90} fill={PAL.orange} opacity={0.35} stroke="none" />
      <ellipse cx={40} cy={-70} rx={55} ry={38} fill={PAL.bad} stroke="none" />
    </g>
    <g transform="translate(180 720)">
      <rect x={-90} y={-60} width={180} height={120} rx={20} fill={PAL.paper} />
      <text x={0} y={14} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.blue} stroke="none">IGNORED</text>
    </g>
    <g transform="translate(900 720)">
      <rect x={-90} y={-60} width={180} height={120} rx={20} fill={PAL.paper} />
      <text x={0} y={14} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.bad} stroke="none">BONE</text>
    </g>
    <path d="M 270 700 Q 400 640 520 520" strokeDasharray="12 10" strokeWidth={4} />
    <path d="M 810 700 Q 680 640 600 520" strokeDasharray="12 10" strokeWidth={4} />
  </Frame>
);

export const Post3: React.FC = () => (
  <Frame bg={PAL.sand} n={3} title="A FIGHT ENDS." title2="SILENCE DOESN'T." caption="Silence hits belonging, esteem, control and meaning.">
    <Maya x={300} y={860} scale={1.3} expression="sad" crossedArms />
    <Ethan x={790} y={860} scale={1.3} facing={1} expression="neutral" crossedArms />
    <path d="M 420 520 L 680 520" strokeDasharray="16 14" strokeWidth={6} stroke={PAL.navy} />
    <g transform="translate(550 440)">
      <circle r={44} fill={PAL.paper} />
      <path d="M -20 -20 L 20 20 M 20 -20 L -20 20" stroke={PAL.bad} strokeWidth={10} />
    </g>
  </Frame>
);

export const Post4: React.FC = () => (
  <Frame bg={PAL.sageLight} n={4} title="GO FIND" title2="YOUR TRIBE" caption="Full video on the channel now ▶">
    <Priya x={250} y={860} scale={1.2} expression="grin" rightArm={130} />
    <Maya x={480} y={860} scale={1.25} expression="happy" leftArm={130} />
    <Dog x={720} y={880} scale={0.95} wag={0.6} />
    <g transform="translate(900 870)">
      <Brain x={0} y={0} scale={0.6} mood="happy" leftArm={130} rightArm={30} />
    </g>
  </Frame>
);

export const POSTS = [
  { id: "WI-Post1", C: Post1 },
  { id: "WI-Post2", C: Post2 },
  { id: "WI-Post3", C: Post3 },
  { id: "WI-Post4", C: Post4 },
] as const;
