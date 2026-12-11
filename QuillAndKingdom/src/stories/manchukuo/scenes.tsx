// 11 Manchukuo — sample scenes in the Bean style (look test, user 2026-12-10: "draw previews characters and few scenes").
// Every figure does something (user rule from 10 Taiping): no one just stands.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Bean } from "../../kit/Bean";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";
import { CAST } from "./cast";
import { AsiaExpress, SteamTrain, Cloud, Desk, INK, LeagueHall, MkDefs, Ministry, Plane, Rails, Rain, RifleDown, Sorghum, Terminal, Tree, VoteBoard } from "./sets";

const C = (k: keyof typeof CAST) => {
  const { name: _n, role: _r, ...look } = CAST[k];
  return look;
};

const Caption: React.FC<{ text: string; dark?: boolean }> = ({ text, dark = false }) => (
  <g>
    <rect x={60} y={50} width={text.length * 18.6 + 70} height={60} rx={12} fill={dark ? "#1d2238" : P.cream} stroke={dark ? "#f2c41f" : INK} strokeWidth={4} />
    <text x={90} y={92} fontFamily={TITLE} fontWeight={900} fontSize={30} fill={dark ? "#f6e7b8" : INK}>
      {text}
    </text>
  </g>
);

const Shadow: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <ellipse cx={x} cy={y} rx={88 * s} ry={14 * s} fill="#000" opacity={0.2} />;

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <MkDefs />
      {children}
      <rect x={0} y={0} width={1920} height={1080} fill="url(#mkVig)" />
    </svg>
  </AbsoluteFill>
);

// 1 · cold open: Shenyang airfield, 19 August 1945 — Puyi with his suitcases, the Soviet transport lands, the guard disarms
export const MkScene1: React.FC = () => (
  <Frame>
    <rect x={0} y={0} width={1920} height={1080} fill="url(#mkStorm)" />
    <Cloud x={300} y={160} s={1.5} c="#c9d2da" />
    <Cloud x={1500} y={120} s={1.8} c="#bcc6cf" />
    <rect x={0} y={700} width={1920} height={380} fill="#7fa266" />
    <rect x={0} y={770} width={1920} height={150} fill="#8a8f94" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={40 + i * 200} y={838} width={110} height={12} fill="#f1ede2" />)}
    <Terminal x={330} y={770} s={0.95} />
    <Plane x={1440} y={640} s={0.62} facing={-1} mark="jp" body="#c2c6ba" />
    <Plane x={760} y={260} s={0.42} facing={1} mark="su" body="#8f9a72" tilt={8} gear={false} sec={0.4} />
    <Shadow x={640} y={880} s={1.2} />
    <Bean x={640} y={880} scale={0.9} {...C("puyiCoat")} look={1} nod={-8} leftArm={30} />
    <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <rect x={480} y={820} width={110} height={62} rx={8} fill="#7a3a1c" />
      <rect x={500} y={772} width={90} height={50} rx={8} fill="#9a5a2a" />
      <rect x={740} y={830} width={100} height={52} rx={8} fill="#6a4a2a" />
    </g>
    <Shadow x={1000} y={900} />
    <Bean x={1000} y={900} scale={0.78} {...C("jpSoldier")} pose="kneel" lean={12} holdR="none" rightArm={30} facing={1} mood="worried" />
    <RifleDown x={1120} y={896} s={0.7} />
    <Shadow x={1420} y={930} />
    <Bean x={1420} y={930} scale={0.86} {...C("sovietPara")} facing={-1} walk={0.9} />
    <Shadow x={1660} y={950} />
    <Bean x={1660} y={950} scale={0.86} {...C("sovietPara")} facing={-1} walk={2.6} mood="angry" />
    <Rain sec={0.3} />
    <Caption text="SHENYANG AIRFIELD · 19 AUGUST 1945" />
  </Frame>
);

// 2 · Liutiaohu, 18 September 1931, about 10:20 pm — the charge on the rail, the express coming
export const MkScene2: React.FC = () => (
  <Frame>
    <rect x={0} y={0} width={1920} height={1080} fill="url(#mkNight)" />
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 211) % 1920} cy={(i * 97) % 420} r={i % 3 ? 2 : 3.5} fill="#fff" opacity={0.8} />)}
    <circle cx={1640} cy={170} r={56} fill="#f6f0d0" stroke={INK} strokeWidth={4} />
    <circle cx={1660} cy={160} r={56} fill="url(#mkNight)" opacity={0.0} />
    <rect x={0} y={640} width={1920} height={440} fill="#24302a" />
    <Sorghum y={740} night n={38} h={190} />
    <rect x={0} y={740} width={1920} height={340} fill="#2c3628" />
    <SteamTrain x={260} y={830} s={0.34} coaches={3} light />
    <Rails y={830} night gap={{ x: 960, w: 0 }} />
    <circle cx={980} cy={826} r={70} fill="url(#mkGlow)" />
    <Shadow x={900} y={900} />
    <Bean x={900} y={900} scale={0.92} {...C("kawamoto")} pose="kneel" lean={30} rightArm={70} facing={1} />
    <Shadow x={1240} y={920} />
    <Bean x={1240} y={920} scale={0.86} {...C("jpSoldier")} holdR="lantern" rightArm={60} facing={-1} lean={10} look={-1} mood="worried" walk={1.2} />
    <g stroke="#2a1d12" strokeWidth={4} fill="none" strokeDasharray="10 8">
      <path d="M 1010 828 Q 1100 900 1500 880 Q 1700 870 1800 900" stroke="#c8a06a" />
    </g>
    <Caption text="LIUTIAOHU · 18 SEPTEMBER 1931 · ABOUT 10:20 PM" dark />
  </Frame>
);

// 3 · Geneva, February 1933 — the vote board lights 42 to 1; Matsuoka leads the Japanese out
export const MkScene3: React.FC = () => (
  <Frame>
    <LeagueHall />
    <VoteBoard x={1360} y={250} />
    <Desk x={420} y={800} w={560} />
    <Bean x={300} y={790} scale={0.62} {...C("lytton")} pose="sit" holdR="papers" rightArm={110} facing={1} />
    <Bean x={470} y={790} scale={0.62} outfit="suit" coat="#4a3a5a" trim="#c8323a" hair="western" hairColor="#5a4030" mood="happy" pose="sit" leftArm={150} rightArm={150} facing={1} />
    <Bean x={630} y={790} scale={0.62} outfit="suit" coat="#2f4a3a" trim="#e8c040" hair="curly" hairColor="#3a2a20" beard="moustache" mood="calm" pose="sit" rightArm={150} facing={1} />
    <Shadow x={1180} y={960} s={1.1} />
    <Bean x={1180} y={960} scale={0.92} {...C("matsuoka")} walk={1.4} look={1} />
    <Shadow x={940} y={950} />
    <Bean x={940} y={950} scale={0.78} outfit="suit" coat="#2e2c33" trim="#5a5a64" hair="parted" mood="worried" walk={3.0} holdR="suitcase" rightArm={10} />
    <Shadow x={760} y={960} />
    <Bean x={760} y={960} scale={0.78} outfit="suit" coat="#33313a" trim="#7a2a2a" hair="parted" glasses mood="stern" walk={0.2} holdR="papers" rightArm={30} />
    <path d="M 1300 930 L 1460 930" stroke={INK} strokeWidth={8} markerEnd="" strokeLinecap="round" />
    <path d="M 1440 905 L 1480 930 L 1440 955" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <Caption text="GENEVA · 24 FEBRUARY 1933" />
  </Frame>
);

// 4 · Xinjing, 1934 — the showroom: a pagoda-roofed ministry, the Asia Express, the emperor and his minder
export const MkScene4: React.FC = () => (
  <Frame>
    <rect x={0} y={0} width={1920} height={1080} fill="url(#mkDay)" />
    <Cloud x={380} y={150} s={1.1} />
    <Cloud x={1560} y={110} s={1.3} />
    <rect x={0} y={560} width={1920} height={520} fill="#9ccf7a" />
    <Ministry x={1260} y={600} s={0.78} />
    <Tree x={260} y={610} s={0.9} />
    <Tree x={560} y={604} s={0.8} c="#5aa84e" />
    <rect x={0} y={630} width={1920} height={60} fill="#cfc2a8" stroke={INK} strokeWidth={4} />
    <AsiaExpress x={1500} y={700} s={0.42} coaches={2} sec={0.3} />
    <Rails y={700} />
    <rect x={0} y={760} width={1920} height={320} fill="#d8cdb6" stroke={INK} strokeWidth={4} />
    <Shadow x={800} y={960} s={1.2} />
    <Bean x={780} y={960} scale={0.95} {...C("puyiKangde")} holdR="none" leftArm={20} rightArm={20} walk={0.7} look={1} />
    <Shadow x={1070} y={960} />
    <Bean x={1070} y={960} scale={0.86} {...C("yoshioka")} facing={-1} lean={14} nod={-10} rightArm={80} holdR="clipboard" walk={2.3} />
    <Shadow x={300} y={980} s={0.9} />
    <Bean x={300} y={980} scale={0.74} {...C("farmerCN")} hat="none" hair="western" holdR="flagMK" rightArm={150} mood="worried" holdL="none" />
    <Shadow x={480} y={990} s={0.8} />
    <Bean x={480} y={990} scale={0.66} {...C("settlerWoman")} holdR="flagMK" rightArm={155} mood="happy" />
    <Shadow x={1600} y={980} />
    <Bean x={1600} y={980} scale={0.8} {...C("jpSoldier")} facing={-1} lean={6} nod={6} leftArm={150} rightArm={12} />
    <Caption text="XINJING · 1934 · THE SHOWROOM" />
  </Frame>
);
