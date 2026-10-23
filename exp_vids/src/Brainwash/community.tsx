// Story 07 community-post carousel: 4 cards, 1080×1080 → rendered --scale=2 --frame=15 to 2160×2160 PNG.
// Card 1 = hook (Milgram), 2 = the four backdoors, 3 = the ally, 4 = the three steps + "full video on the channel".
//   npx remotion bundle src/Brainwash/community.tsx --out-dir=<tmp>  →  npx remotion still <tmp> BW-Post1 <out> --scale=2 --frame=15
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Brain, Ethan, PAL, Person } from "./lib/cast";
import { ShockPanel } from "./lib/places";
import { FourDoors } from "./lib/ui";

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
        <text x={540} y={150} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={88} fill="#fff" stroke={PAL.ink} strokeWidth={16} paintOrder="stroke">
          {title}
        </text>
        {title2 && (
          <text x={540} y={250} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={88} fill={PAL.mustard} stroke={PAL.ink} strokeWidth={16} paintOrder="stroke">
            {title2}
          </text>
        )}
        <rect x={60} y={900} width={960} height={86} rx={22} fill={PAL.paper} />
        <text x={540} y={956} textAnchor="middle" fontFamily={HAND_FONT} fontSize={38} fill={PAL.navy} stroke="none">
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
  <Frame bg="#e07a5f" n={1} title="WOULD YOU STOP" title2="BEFORE 450?" caption="In 1961, 26 of 40 ordinary men didn't.">
    <ShockPanel x={540} y={290} s={0.72} on={29} glow={1} />
    <Ethan x={540} y={880} scale={1.0} era="teacher" expression="worried" sweat={2} leftArm={20} rightArm={20} />
    <g transform="translate(870 720)">
      <rect x={-110} y={-60} width={220} height={120} rx={20} fill={PAL.paper} strokeWidth={4} />
      <text x={0} y={22} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={64} fill={PAL.coral} stroke="none">
        65%
      </text>
    </g>
  </Frame>
);

export const Post2: React.FC = () => (
  <Frame bg="#ffe1ef" n={2} title="4 BACKDOORS" title2="IN EVERY BRAIN" caption="The Wire · The Wipe · The Tribe · The Small Yes">
    <g transform="translate(0 -40)">
      <FourDoors x={540} y={860} s={0.68} lit={[1, 1, 1, 1]} />
    </g>
  </Frame>
);

export const Post3: React.FC = () => (
  <Frame bg={PAL.sky} n={3} title="ONE ALLY" title2="BREAKS THE SPELL" caption="Asch, 1951: one honest partner changed everything.">
    {[150, 260, 370].map((x, k) => (
      <Person key={x} x={x} y={860} n={k + 2} men scale={0.85} expression="neutral" />
    ))}
    <Ethan x={620} y={860} scale={1.0} era="student" expression="happy" />
    <Person x={860} y={860} n={5} men scale={1.0} expression="happy" facing={-1} leftArm={60} />
    <g transform="translate(740 400)">
      <circle r={52} fill={PAL.paper} strokeWidth={4} />
      <text x={0} y={22} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={60} fill={PAL.blue} stroke="none">
        C
      </text>
    </g>
  </Frame>
);

export const Post4: React.FC = () => (
  <Frame bg={PAL.sageLight} n={4} title="NAME THE DOOR." title2="FIND ONE ALLY." caption="Full video on the channel now ▶">
    {["1  NAME THE DOOR", "2  SEE THE WHOLE STAIRCASE", "3  KEEP ONE ALLY OUTSIDE"].map((t, k) => (
      <g key={t} transform={`translate(400 ${380 + k * 140})`}>
        <rect x={-300} y={-50} width={600} height={100} rx={22} fill={PAL.paper} strokeWidth={3} />
        <text x={0} y={14} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={36} fill={PAL.navy} stroke="none">
          {t}
        </text>
      </g>
    ))}
    <Brain x={880} y={860} scale={0.8} mood="happy" leftArm={20} rightArm={150} />
  </Frame>
);

export const POSTS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "BW-Post1", C: Post1 },
  { id: "BW-Post2", C: Post2 },
  { id: "BW-Post3", C: Post3 },
  { id: "BW-Post4", C: Post4 },
];

const Posts: React.FC = () => (
  <>
    {POSTS.map(({ id, C }) => (
      <Composition key={id} id={id} component={C} durationInFrames={30} fps={30} width={1080} height={1080} />
    ))}
  </>
);
registerRoot(Posts);
