// Story 05 look sheets, for the user's approval before the build:
//   npx remotion still src/GoQuiet/castSheet.tsx GQ-Cast "Stories/05 WhySomePeopleGoQuite/preview/cast-sheet.png" --frame=15
//   npx remotion still src/GoQuiet/castSheet.tsx GQ-Ethan "Stories/05 WhySomePeopleGoQuite/preview/ethan-poses.png" --frame=15
//   npx remotion bundle src/GoQuiet/castSheet.tsx --out-dir=<tmp>  →  scripts/stills.cjs <tmp> GQ-Sets <out> 0.5 1.5 … (one per set)
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { HAND_FONT, INK, TITLE_FONT, WHITE } from "../ExtremeWealth/lib/theme";
import { Baby, Brain, Dog, DrOld, DrWoman, DrYoung, Ethan, Fox, Maya, NameTag, Opossum, PAL, Shadow, Tarantula, VolunteerA, VolunteerB, YoungEthan } from "./lib/cast";
import {
  APT_W,
  Apartment,
  BED_EDGE,
  Banner,
  Bathroom,
  BREAKER,
  CarRide,
  CHAIRS,
  ChildhoodKitchen,
  Clock,
  COUCH,
  DuskForest,
  EthanBedroom,
  FaceIcon,
  FilmLab,
  FloodTank,
  LoveLab,
  Nursery,
  PARK_W,
  ParkPath,
  PetRoom,
  PLACES,
  ScanBrain,
  SEATS,
  TABLE,
  Trace,
  UclaLab,
  WordFactory,
} from "./lib/places";

const Card: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly name: string;
  readonly role: string;
  readonly color: string;
  readonly children: React.ReactNode;
}> = ({ x, y, name, role, color, children }) => (
  <g>
    <rect x={x - 160} y={y - 400} width={320} height={460} rx={28} fill={color} stroke={INK} strokeWidth={2.2} />
    {children}
    <text x={x} y={y + 2} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={INK}>
      {name}
    </text>
    <text x={x} y={y + 38} textAnchor="middle" fontFamily={HAND_FONT} fontSize={24} fill={INK}>
      {role}
    </text>
  </g>
);

const Phone: React.FC<{ readonly glow?: boolean }> = ({ glow = true }) => (
  <g stroke={PAL.ink} strokeWidth={1.6} strokeLinejoin="round">
    <rect x={-17} y={-38} width={34} height={56} rx={7} fill={PAL.navy} />
    <rect x={-12} y={-32} width={24} height={42} rx={3} fill={glow ? PAL.skyLight : "#13213d"} />
  </g>
);

// Young Ethan's torn crayon drawing (a house + sun), held up above the hand (origin = the hand).
const Drawing: React.FC = () => (
  <g stroke={PAL.ink} strokeWidth={2} strokeLinejoin="round" transform="translate(0 -36)">
    <path d="M -38 -30 L 38 -30 L 38 30 L 6 30 L -2 18 L -10 30 L -38 30 Z" fill={PAL.paper} />
    <path d="M -24 20 L -24 0 L -12 -12 L 0 0 L 0 20 Z" fill={PAL.coral} strokeWidth={1.6} />
    <circle cx={22} cy={-14} r={9} fill={PAL.mustard} strokeWidth={1.6} />
  </g>
);

const S = 0.8;
export const CastSheet: React.FC = () => {
  const r1 = 470;
  const r2 = 1000;
  const f = (r: number) => r - 66;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg, #a8dadc 0%, #fdffb6 50%, #ffd6a5 100%)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <Card x={240} y={r1} name="ETHAN" role="the lead (goes quiet)" color="#d6e4ff">
          <Ethan x={240} y={f(r1)} scale={S} expression="neutral" crossedArms />
        </Card>
        <Card x={600} y={r1} name="MAYA" role="partner (the talker)" color="#ffe1d6">
          <Maya x={600} y={f(r1)} scale={S} expression="worried" leftArm={40} rightArm={40} />
        </Card>
        <Card x={960} y={r1} name="BRAIN" role="Ethan's control room" color="#ffd6f0">
          <Brain x={960} y={f(r1)} scale={0.9} mood="worried" leftArm={60} rightArm={60} />
        </Card>
        <Card x={1320} y={r1} name="YOUNG ETHAN" role="age 8, flashback" color="#fff3b0">
          <YoungEthan x={1320} y={f(r1)} scale={0.95} expression="sad" rightArm={150} leftArm={15} rightItem={<Drawing />} />
        </Card>
        <Card x={1680} y={r1} name="BISCUIT" role="Ethan's dog" color="#fff0dc">
          <Dog x={1700} y={f(r1)} scale={1.0} />
        </Card>

        <Card x={240} y={r2} name="SCIENTISTS" role="plain figures + name tags" color="#efe3ff">
          <DrOld x={150} y={f(r2)} scale={0.56} expression="happy" />
          <DrYoung x={240} y={f(r2)} scale={0.56} expression="neutral" />
          <DrWoman x={330} y={f(r2)} scale={0.56} expression="happy" />
          <NameTag x={240} y={r2 - 360} name="GOTTMAN" font={HAND_FONT} />
        </Card>
        <Card x={600} y={r2} name="VOLUNTEERS" role="lab studies" color="#d8f5d0">
          <VolunteerA x={540} y={f(r2)} scale={0.66} expression="worried" />
          <VolunteerB x={665} y={f(r2)} scale={0.66} expression="neutral" />
        </Card>
        <Card x={960} y={r2} name="BABIES" role="1977 study" color="#fde2c8">
          <Baby x={880} y={f(r2)} scale={0.95} crying />
          <Baby x={1045} y={f(r2)} scale={0.95} color={PAL.sageLight} look={1} />
        </Card>
        <Card x={1320} y={r2} name="GROWN-UPS" role="childhood flashback" color="#e6e2ee">
          <Shadow x={1260} y={f(r2)} scale={0.66} leftArm={40} />
          <Shadow x={1390} y={f(r2)} scale={0.66} woman facing={-1} crossedArms />
        </Card>
        <Card x={1680} y={r2} name="ANIMALS" role="freeze + spider study" color="#ffe8c2">
          <Fox x={1640} y={f(r2) - 170} scale={0.62} />
          <Opossum x={1630} y={f(r2)} scale={0.8} dead={1} />
          <Tarantula x={1750} y={f(r2) - 40} scale={0.7} />
        </Card>
      </svg>
    </AbsoluteFill>
  );
};

// Ethan's range: the poses this film needs.
export const EthanPoses: React.FC = () => {
  const y = 860;
  const xs = [210, 510, 810, 1110, 1410, 1690];
  const labels = ["stonewall", "on the phone", "flooded", "walking", "sitting", "back online"];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg, #cfe0ea 0%, #e2f4ec 50%, #fbe7c6 100%)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <text x={960} y={110} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={64} fill={INK}>
          ETHAN — POSES
        </text>
        <Ethan x={xs[0]} y={y} scale={1.5} expression="neutral" crossedArms />
        <Ethan x={xs[1]} y={y} scale={1.5} expression="neutral" hold={<Phone />} />
        <Ethan x={xs[2]} y={y} scale={1.5} expression="worried" leftArm={8} rightArm={8} />
        <Ethan x={xs[3]} y={y} scale={1.5} expression="neutral" walkPhase={1.1} facing={1} />
        <g stroke={INK} strokeWidth={2.2}>
          <rect x={xs[4] - 50} y={y - 150} width={170} height={30} rx={10} fill={PAL.wood} />
          <path d={`M ${xs[4] - 36} ${y - 120} L ${xs[4] - 36} ${y} M ${xs[4] + 70} ${y - 120} L ${xs[4] + 70} ${y}`} strokeWidth={7} stroke={PAL.woodDark} />
        </g>
        <Ethan x={xs[4]} y={y} scale={1.5} expression="sad" sitting />
        <Ethan x={xs[5]} y={y} scale={1.5} expression="happy" leftArm={30} rightArm={120} />
        {labels.map((l, i) => (
          <text key={l} x={xs[i]} y={y + 70} textAnchor="middle" fontFamily={HAND_FONT} fontSize={36} fill={INK}>
            {l}
          </text>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

const Wide: React.FC<{ readonly w: number; readonly children: React.ReactNode }> = ({ w, children }) => {
  const s = 1920 / w;
  return <g transform={`translate(0 ${(1080 - 1080 * s) / 2}) scale(${s})`}>{children}</g>;
};

const SCENES: React.ReactNode[] = [
  <EthanBedroom key="bed">
    <Ethan x={BED_EDGE.x} y={BED_EDGE.y} scale={1.35} sitting expression="neutral" hold={<Phone />} />
  </EthanBedroom>,
  <Wide key="apt" w={APT_W}>
    <Apartment lamp={1}>
      <Maya x={COUCH.x - 200} y={905} scale={1.35} expression="worried" leftArm={60} rightArm={120} />
      <Ethan x={COUCH.x + 260} y={905} scale={1.35} expression="neutral" crossedArms facing={-1} />
      <Maya x={TABLE.x - 420} y={905} scale={1.35} sitting expression="worried" />
      <Ethan x={TABLE.x + 420} y={905} scale={1.35} sitting expression="neutral" facing={-1} />
    </Apartment>
  </Wide>,
  <LoveLab key="lab" traces={<><Trace y={70} amp={20} color={PAL.sky} /><Trace y={170} amp={50} color={PAL.bad} speed={1.8} /></>}>
    <Maya x={CHAIRS[0].x + 30} y={905} scale={1.25} sitting expression="worried" leftArm={70} rightArm={70} />
    <Ethan x={CHAIRS[1].x - 30} y={905} scale={1.25} sitting expression="neutral" crossedArms facing={-1} />
    <DrOld x={1840} y={905} scale={1.1} expression="neutral" facing={-1} />
    <Banner x={760} y={150} text="1980s · GOTTMAN & LEVENSON" />
  </LoveLab>,
  <FloodTank key="tank" water={0.55} gauge={0.9}>
    <Brain x={760} y={880} scale={1.2} mood="scared" leftArm={150} rightArm={150} />
  </FloodTank>,
  <PetRoom key="pet" amygdala={1} broca={0.1}>
    <DrYoung x={1000} y={905} scale={1.2} expression="neutral" leftArm={20} rightArm={130} />
    <DrOld x={1700} y={905} scale={1.2} expression="worried" facing={-1} />
    <Banner x={760} y={110} text="1996 · HARVARD / MGH" />
  </PetRoom>,
  <WordFactory key="wf" power={0.2} bridge={1}>
    <Brain x={BREAKER.x + 220} y={905} scale={1.05} mood="worried" leftArm={140} rightArm={20} />
  </WordFactory>,
  <FilmLab
    key="fl"
    tv={<FaceIcon x={0} y={0} r={70} mood="ick" />}
  >
    <VolunteerA x={SEATS[0].x} y={905} scale={1.2} sitting facing={-1} expression="worried" />
    <VolunteerB x={SEATS[1].x} y={905} scale={1.2} sitting facing={-1} expression="neutral" />
    <Banner x={960} y={150} text="1993 · GROSS & LEVENSON" />
  </FilmLab>,
  <DuskForest key="df">
    <Fox x={720} y={905} scale={1.3} sniff={0.5} />
    <Opossum x={450} y={905} scale={1.3} dead={1} />
  </DuskForest>,
  <Nursery key="nu" door={0.6}>
    <Baby x={600} y={900} scale={1.2} crying />
    <Baby x={1000} y={900} scale={1.2} color={PAL.sageLight} look={1} />
    <Banner x={760} y={150} text="1977 · SROUFE & WATERS" />
  </Nursery>,
  <ChildhoodKitchen key="ck">
    <YoungEthan x={820} y={905} scale={1.2} expression="sad" leftArm={15} rightArm={150} rightItem={<Drawing />} />
    <Shadow x={1260} y={905} scale={1.4} facing={-1} leftArm={60} />
  </ChildhoodKitchen>,
  <UclaLab key="ucla" screen={<ScanBrain x={0} y={0} s={0.85} amygdala={0.3} rvlpfc={1} />} faces={<FaceIcon x={0} y={0} r={80} mood="angry" />}>
    <DrYoung x={1000} y={905} scale={1.2} expression="happy" leftArm={20} rightArm={120} />
    <Banner x={640} y={150} text="2007 · LIEBERMAN · UCLA" />
  </UclaLab>,
  <Wide key="park" w={PARK_W}>
    <ParkPath>
      <Maya x={1300} y={905} scale={1.35} expression="happy" walkPhase={1.2} />
      <Ethan x={1560} y={905} scale={1.35} expression="happy" walkPhase={2.4} />
      <Dog x={1900} y={905} scale={1.2} facing={1} />
    </ParkPath>
  </Wide>,
  <Bathroom key="bath">
    <Ethan x={1060} y={905} scale={1.35} expression="neutral" hold={<g />} facing={1} />
  </Bathroom>,
  <CarRide key="car">
    <g>
      <Maya x={650} y={730} scale={1.0} sitting expression="happy" facing={1} />
      <Ethan x={1250} y={730} scale={1.0} sitting expression="happy" facing={1} />
    </g>
  </CarRide>,
];

export const SetSheet: React.FC = () => {
  const f = useCurrentFrame();
  const i = Math.min(SCENES.length - 1, Math.floor(f / 30));
  return (
    <AbsoluteFill style={{ background: "#48b8ff" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        {SCENES[i]}
        <rect x={24} y={1010} width={460} height={52} rx={14} fill={WHITE} stroke={INK} strokeWidth={2.2} />
        <text x={254} y={1048} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={INK}>
          {`${i + 1}. ${PLACES[i]}`}
        </text>
      </svg>
    </AbsoluteFill>
  );
};

void Clock;

const Preview: React.FC = () => (
  <>
    <Composition id="GQ-Cast" component={CastSheet} width={1920} height={1080} fps={30} durationInFrames={30} />
    <Composition id="GQ-Ethan" component={EthanPoses} width={1920} height={1080} fps={30} durationInFrames={30} />
    <Composition id="GQ-Sets" component={SetSheet} width={1920} height={1080} fps={30} durationInFrames={30 * SCENES.length} />
  </>
);

registerRoot(Preview);
