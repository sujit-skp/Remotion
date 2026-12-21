// 13 Boxer Rebellion — look test: four sample scenes from the film's sets + cast (BX-Scene1–4, stills only).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Bean } from "../../kit/Bean";
import { Host } from "../../branding/HostV4";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";
import { CAST } from "./cast";
import { CxDefs, Cloud, Sky, Paving, Flames, Smoke, PalaceWall, Tree } from "./sets";
import {
  Altar, Cathedral, Chapel, Charm, Cracks, Flag, IngotPile, Legation, MudHouse, OldBetsy, Pennant, Pole, Sandbags, Steamship,
  TartarWall, Track, TsinghuaGate, Well,
} from "./sets1900";

const look = (k: keyof typeof CAST) => {
  const { name: _n, role: _r, scale: _s, ...l } = CAST[k];
  return l;
};
const F: React.FC<{ k: keyof typeof CAST; x: number; y: number; s?: number } & Record<string, unknown>> = ({ k, x, y, s = 0.6, ...rest }) => (
  <g>
    <ellipse cx={x} cy={y} rx={88 * s} ry={14 * s} fill="#000" opacity={0.2} />
    <Bean x={x} y={y} scale={s} {...look(k)} {...rest} />
  </g>
);
const Cap: React.FC<{ text: string }> = ({ text }) => (
  <g>
    <rect x={40} y={34} width={text.length * 21 + 50} height={60} rx={12} fill={P.cream} stroke="#1d1712" strokeWidth={4} />
    <text x={65} y={75} fontFamily={TITLE} fontWeight={900} fontSize={30} fill="#1d1712">{text}</text>
  </g>
);
const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <CxDefs />
      {children}
    </svg>
  </AbsoluteFill>
);

/** 1 · Shandong 1899: drought, a dry well, a mission chapel, the railway + telegraph; a master's altar; boys training */
export const BxScene1: React.FC = () => (
  <Frame>
    <Sky id="cxDusk" />
    <Cloud x={300} y={160} s={0.9} c="#ffe9c8" />
    <Chapel x={1650} y={760} s={0.7} />
    <Pole x={1380} y={760} s={0.8} />
    <Pole x={1880} y={760} s={0.8} />
    <Track y={770} x0={1200} x1={1980} />
    <MudHouse x={230} y={780} s={0.9} />
    <MudHouse x={560} y={770} s={0.7} c="#bf9a6a" />
    <Cracks y={770} />
    <Well x={1240} y={980} s={0.8} />
    <Altar x={760} y={960} s={0.9} />
    <F k="master" x={980} y={990} s={0.62} rightArm={130} />
    <F k="boxer" x={480} y={1000} s={0.6} rightArm={150} lean={8} />
    <F k="boxerYoung" x={300} y={1010} s={0.56} holdR="sword" rightArm={100} />
    <F k="redLantern" x={1480} y={1010} s={0.58} rightArm={70} />
    <F k="farmer" x={110} y={1020} s={0.52} pose="kneel" leftArm={40} />
    <Charm x={1760} y={950} s={0.6} rot={8} />
    <Cap text="SCENE 1 · SHANDONG, WINTER 1899 · THE ALTAR" />
  </Frame>
);

/** 2 · The Legation Quarter: Tartar Wall behind, the British Legation, silk sandbags, Old Betsy firing */
export const BxScene2: React.FC = () => (
  <Frame>
    <Sky id="cxDay" />
    <TartarWall y={640} h={300} />
    <Legation x={1320} y={880} s={0.85} flag={["#2a3a7a", "#c0392b", "#2a3a7a"]} />
    <Paving y={860} c="#d6cbb4" />
    <Sandbags x0={120} x1={880} y={960} rows={3} />
    <OldBetsy x={560} y={1000} s={0.7} kick={0.3} flash={0.9} />
    <F k="mitchell" x={300} y={1020} s={0.6} leftArm={80} />
    <F k="usMarine" x={1000} y={1010} s={0.6} />
    <F k="brSailor" x={1130} y={1020} s={0.6} rightArm={70} />
    <F k="jpSoldier" x={1640} y={1020} s={0.6} />
    <F k="lady" x={1780} y={1030} s={0.56} leftArm={70} />
    <F k="macdonald" x={1460} y={1030} s={0.6} rightArm={80} />
    <Cap text="SCENE 2 · THE LEGATION QUARTER · OLD BETSY" />
    <Host x={1840} y={1075} scale={0.42} mood="smug" point={70} facing={-1} />
  </Frame>
);

/** 3 · Beitang under siege at night: the cathedral, fires, French + Italian sailors, Favier, a nun, refugees */
export const BxScene3: React.FC = () => (
  <Frame>
    <Sky id="cxNight" />
    <Cathedral x={960} y={900} s={0.85} hit={1} />
    <Flames x={1500} y={880} s={0.8} sec={1.3} />
    <Smoke x={1500} y={760} s={0.8} sec={2} />
    <Paving y={880} c="#a8a090" />
    <F k="favier" x={760} y={1010} s={0.62} rightArm={110} />
    <F k="nun" x={600} y={1020} s={0.56} />
    <F k="convertW" x={430} y={1030} s={0.52} />
    <F k="henry" x={1200} y={1010} s={0.6} rightArm={120} />
    <F k="frSailor" x={1360} y={1015} s={0.6} />
    <F k="olivieri" x={260} y={1020} s={0.6} facing={-1} />
    <Cap text="SCENE 3 · BEITANG, AUGUST 1900" />
  </Frame>
);

/** 4 · Spring 1911: the Tsing Hua gate; a steamship; scholars with university pennants; a silver pile */
export const BxScene4: React.FC = () => (
  <Frame>
    <Sky id="cxDay" />
    <Cloud x={1500} y={150} s={1.1} />
    <Tree x={120} y={880} s={1.1} c="#6ab04a" />
    <Tree x={1840} y={880} s={1.0} c="#5aa04a" />
    <TsinghuaGate x={700} y={880} s={0.95} />
    <rect x={-60} y={880} width={2040} height={220} fill="#cfe3a8" stroke="#1d1712" strokeWidth={5} />
    <Steamship x={1500} y={620} s={0.55} sec={1} />
    <rect x={1100} y={620} width={880} height={80} fill="#5fb6d8" stroke="#1d1712" strokeWidth={5} />
    <IngotPile x={1480} y={1000} s={0.7} rows={3} />
    <F k="student" x={500} y={1010} s={0.6} walk={1} />
    <F k="student2" x={880} y={1015} s={0.6} />
    <Pennant x={1040} y={1000} text="M.I.T." c="#8a1f2a" s={0.8} />
    <Pennant x={260} y={1000} text="CORNELL" c="#b8322a" s={0.8} rot={-14} />
    <Cap text="SCENE 4 · SPRING 1911 · TSING HUA" />
  </Frame>
);

void PalaceWall; void Flag;
