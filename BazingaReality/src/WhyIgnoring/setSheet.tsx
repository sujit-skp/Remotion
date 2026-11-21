// Story 04 set look sheet: one second per set, characters placed in it (for the user's approval).
//   npx remotion bundle src/WhyIgnoring/setSheet.tsx --out-dir="$TEMP/wi/sets-bundle"
//   SCALE=1 node scripts/stills.cjs "$TEMP/wi/sets-bundle" WI-Sets <outDir> 0.5 1.5 2.5 … (one per set)
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { INK, TITLE_FONT, WHITE } from "../ExtremeWealth/lib/theme";
import { Brain, Dog, DrLee, Ethan, Maya, Priya, Sam, Toon, TribeMan, TribeWoman, Williams } from "./lib/cast";
import {
  Bedroom,
  Cyberball,
  Hallway,
  Kitchen,
  LivingRoom,
  MindOffice,
  Park,
  PillStudy,
  PLACES,
  PLAYER_SPOTS,
  SAVANNA_W,
  Savanna,
  ScanLab,
  STREET_W,
  Street,
  Void,
} from "./lib/places";

// Phone held in a hand (item origin = the hand).
export const Phone: React.FC<{ readonly glow?: boolean }> = ({ glow = true }) => (
  <g transform="translate(-10 -70)" stroke={INK} strokeWidth={2.2} strokeLinejoin="round">
    <rect x={-24} y={-10} width={50} height={92} rx={10} fill="#2b2f45" />
    <rect x={-17} y={-1} width={36} height={72} rx={5} fill={glow ? "#bfe6ff" : "#13213d"} strokeWidth={2} />
  </g>
);

const Wide: React.FC<{ readonly w: number; readonly children: React.ReactNode }> = ({ w, children }) => {
  const s = 1920 / w;
  return <g transform={`translate(0 ${(1080 - 1080 * s) / 2}) scale(${s})`}>{children}</g>;
};

const SCENES: React.ReactNode[] = [
  <LivingRoom key="lr">
    <Maya x={1000} y={905} scale={1.3} sitting expression="worried" rightArm={150} rightItem={<Phone />} />
  </LivingRoom>,
  <ScanLab key="lab" glow={1}>
    <Maya x={860} y={905} scale={1.25} expression="neutral" leftArm={40} rightArm={20} />
    <DrLee x={1790} y={905} scale={1.25} expression="happy" leftArm={130} facing={-1} />
  </ScanLab>,
  <Cyberball key="cb">
    <Toon x={PLAYER_SPOTS[0].x} y={PLAYER_SPOTS[0].y} scale={0.75} body="shirt" color="#457b9d" hair="short" expression="happy" rightArm={120} />
    <Toon x={PLAYER_SPOTS[1].x} y={PLAYER_SPOTS[1].y} scale={0.75} body="shirt" color="#f4a261" hair="short" hairColor="#7a4a22" expression="happy" leftArm={120} facing={-1} />
    <Maya x={PLAYER_SPOTS[2].x} y={PLAYER_SPOTS[2].y} scale={0.95} expression="worried" leftArm={140} rightArm={140} />
    <circle cx={960} cy={360} r={34} fill="#e07a5f" stroke={INK} strokeWidth={2.2} />
  </Cyberball>,
  <Park key="pk">
    <Williams x={520} y={905} scale={1.2} sitting expression="happy" rightArm={80} />
    <Toon x={1250} y={905} scale={1.1} body="shirt" color="#f4a261" hair="short" expression="grin" leftArm={130} facing={-1} />
    <Toon x={1460} y={905} scale={1.1} body="dress" color="#a8dadc" hair="bob" expression="happy" rightArm={100} />
    <ellipse cx={900} cy={560} rx={56} ry={16} fill="#e07a5f" stroke={INK} strokeWidth={2.2} />
  </Park>,
  <PillStudy key="ps" days={12} meter={0.35}>
    <Maya x={960} y={905} scale={1.25} expression="happy" rightArm={60} />
  </PillStudy>,
  <Wide key="svd" w={SAVANNA_W}>
    <Savanna>
      <TribeMan x={760} y={905} scale={1.3} expression="happy" rightArm={60} />
      <TribeWoman x={1250} y={905} scale={1.3} expression="grin" facing={-1} leftArm={60} />
      <Maya x={1500} y={905} scale={1.3} stoneAge expression="happy" />
    </Savanna>
  </Wide>,
  <g key="svn" transform="translate(-1280 0)">
    <Savanna night={1} eyes={1}>
      <Maya x={2420} y={905} scale={1.35} stoneAge expression="shock" crossedArms />
    </Savanna>
  </g>,
  <Kitchen key="kt">
    <Maya x={700} y={905} scale={1.35} expression="angry" leftArm={60} rightArm={110} />
    <Ethan x={1250} y={905} scale={1.35} expression="angry" facing={-1} leftArm={110} />
  </Kitchen>,
  <Void key="vd">
    <Maya x={960} y={905} scale={1.4} expression="worried" crossedArms />
  </Void>,
  <MindOffice key="mo">
    <Brain x={960} y={905} scale={1.05} mood="shock" leftArm={60} rightArm={120} />
    <Maya x={1180} y={905} scale={1.15} expression="worried" facing={-1} />
  </MindOffice>,
  <Bedroom key="bd" phone={1}>
    <Maya x={900} y={905} scale={1.3} sitting expression="sad" rightArm={150} rightItem={<Phone />} />
  </Bedroom>,
  <Hallway key="hw" door={0.5}>
    <Maya x={820} y={905} scale={1.35} expression="worried" rightArm={100} />
    <Ethan x={1430} y={905} scale={1.35} expression="neutral" walkPhase={0.8} />
  </Hallway>,
  <Wide key="st" w={STREET_W}>
    <Street>
      <Sam x={960} y={905} scale={1.3} expression="happy" leftArm={60} />
      <Maya x={1250} y={905} scale={1.3} expression="happy" walkPhase={1.2} />
      <Priya x={1600} y={905} scale={1.3} expression="grin" leftArm={120} facing={-1} />
      <Dog x={2650} y={905} scale={1.3} />
    </Street>
  </Wide>,
];

export const SetSheet: React.FC = () => {
  const f = useCurrentFrame();
  const i = Math.min(SCENES.length - 1, Math.floor(f / 30));
  return (
    <AbsoluteFill style={{ background: "#48b8ff" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        {SCENES[i]}
        <rect x={24} y={1010} width={420} height={52} rx={14} fill={WHITE} stroke={INK} strokeWidth={2.2} />
        <text x={234} y={1048} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={INK}>
          {`${i + 1}. ${PLACES[i]}`}
        </text>
      </svg>
    </AbsoluteFill>
  );
};

const Preview: React.FC = () => (
  <Composition id="WI-Sets" component={SetSheet} width={1920} height={1080} fps={30} durationInFrames={30 * SCENES.length} />
);

registerRoot(Preview);
