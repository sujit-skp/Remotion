// Story 07 look sheets, for the user's approval before the build (from BazingaReality/):
//   npx remotion bundle src/Brainwash/castSheet.tsx --out-dir=<tmp>
//   npx remotion still <tmp> BW-Cast  ".../media/images/preview/cast-sheet.png" --frame=15
//   (BW-Ethan, BW-UI the same; BW-Sets: one set per 15 frames, stills at frames 7, 22, 37, …)
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Baby, Brain, Dog, DrMid, DrOld, DrSuit, DrWoman, Era, Ethan, Experimenter, Guard, Instructor, Keech, NameTag, PAL, Person, Pigeon, Rat, Wallace } from "./lib/cast";
import {
  AdAgency,
  Bedroom,
  CampSnow,
  Cell,
  CiaOffice,
  Classroom,
  Corridor,
  DoorRoom,
  FEET,
  HebbCubicle,
  LivingRoom54,
  MATTRESS,
  MILGRAM,
  MilgramLab,
  MriRoom,
  PavlovLab,
  PLACES,
  Porch,
  PressRoom,
  ShipDeck,
  SkinnerLab,
  SkitSet,
  Stage04,
  STUDY_TABLE,
  StudyHut,
  Ward,
  WatsonLab,
} from "./lib/places";
import { ArchivePhoto, EraBadge, FramedPortrait, LabCard, mapXY } from "./lib/ui";
const INK = PAL.ink;

const Card: React.FC<{ readonly x: number; readonly y: number; readonly name: string; readonly role: string; readonly color: string; readonly w?: number; readonly children: React.ReactNode }> = ({
  x,
  y,
  name,
  role,
  color,
  w = 300,
  children,
}) => (
  <g>
    <rect x={x - w / 2} y={y - 400} width={w} height={460} rx={26} fill={color} stroke={INK} strokeWidth={2.2} />
    {children}
    <text x={x} y={y + 2} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={INK} stroke="none">
      {name}
    </text>
    <text x={x} y={y + 38} textAnchor="middle" fontFamily={HAND_FONT} fontSize={26} fill={INK} stroke="none">
      {role}
    </text>
  </g>
);

const BG = "linear-gradient(135deg, #ffe9d6 0%, #fff7dc 45%, #dff0ff 100%)";

// ---- 1. the cast
export const CastSheet: React.FC = () => {
  const r1 = 470;
  const r2 = 1010;
  const S = 0.78;
  const f = (r: number) => r - 66;
  return (
    <AbsoluteFill style={{ background: BG }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <Card x={190} y={r1} name="ETHAN" role="the lead · new look" color="#ffe2c4">
            <Ethan x={190} y={f(r1)} scale={S} expression="happy" leftArm={20} rightArm={40} />
          </Card>
          <Card x={510} y={r1} name="THE BRAIN" role="lives in Ethan's head" color="#ffd6ea">
            <Brain x={510} y={f(r1) - 20} scale={0.95} mood="worried" leftArm={30} rightArm={50} />
          </Card>
          <Card x={830} y={r1} name="ALBERT" role="baby, 1920" color="#fdf0c8">
            <Baby x={810} y={f(r1) - 40} s={1.5} reach={1} />
            <Rat x={900} y={f(r1) - 40} s={0.8} facing={-1} />
          </Card>
          <Card x={1150} y={r1} name="LAB DOG + PIGEON" role="Pavlov · Skinner" color="#e3f2dc">
            <Dog x={1110} y={f(r1) - 10} s={0.95} drool={1} />
            <Pigeon x={1150} y={f(r1) - 200} s={1} peck={0.3} />
          </Card>
          <Card x={1470} y={r1} name="INSTRUCTOR" role="Korea, 1951" color="#dfe9f2">
            <Instructor x={1470} y={f(r1)} scale={S} expression="happy" leftArm={15} rightArm={50} />
          </Card>
          <Card x={1760} y={r1} w={270} name="EXPERIMENTER" role="Yale, 1961 · grey coat" color="#e6e7ea">
            <Experimenter x={1760} y={f(r1)} scale={S} expression="neutral" leftArm={10} rightArm={30} />
          </Card>

          <Card x={190} y={r2} name="MR WALLACE" role="the learner (an actor)" color="#f3ead3">
            <Wallace x={190} y={f(r2)} scale={S} expression="happy" leftArm={30} rightArm={30} />
          </Card>
          <Card x={510} y={r2} name="GUARD" role="Stanford, 1971" color="#efe4c8">
            <Guard x={510} y={f(r2)} scale={S} expression="neutral" crossedArms />
          </Card>
          <Card x={830} y={r2} name="MRS KEECH" role="Chicago, 1954" color="#dcefe4">
            <Keech x={830} y={f(r2)} scale={S} expression="happy" leftArm={20} rightArm={70} />
          </Card>
          <Card x={1150} y={r2} name="SCIENTISTS" role="real people: name tags only" color="#e5ecfa" w={300}>
            <DrOld x={1080} y={f(r2)} scale={0.62} expression="neutral" />
            <DrWoman x={1220} y={f(r2)} scale={0.62} expression="happy" />
            <NameTag x={1150} y={f(r2) - 300} name="Solomon Asch" sub="Swarthmore · 1951" />
          </Card>
          <Card x={1470} y={r2} name="MORE SCIENTISTS" role="suit · lab coat" color="#eae3f5">
            <DrSuit x={1410} y={f(r2)} scale={0.62} expression="neutral" />
            <DrMid x={1540} y={f(r2)} scale={0.62} expression="neutral" />
          </Card>
          <Card x={1760} y={r2} w={270} name="ORDINARY PEOPLE" role="crowds in every era" color="#f7e2d6">
            <Person x={1700} y={f(r2)} scale={0.55} n={0} />
            <Person x={1770} y={f(r2)} scale={0.55} n={1} />
            <Person x={1840} y={f(r2)} scale={0.55} n={2} />
          </Card>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ---- 2. Ethan in every era + a close-up (hands with fingers, neck visible)
const ERAS: readonly [Era, string, string?][] = [
  ["today", "today"],
  ["subject", "test subject"],
  ["pow", "POW, 1951"],
  ["civilian", "prisoner, 1950s"],
  ["student", "student, 1951"],
  ["teacher", "volunteer, 1961"],
  ["prisoner", "Stanford, 1971", "416"],
  ["guard", "guard, 1971"],
  ["believer", "believer, 1954"],
  ["night", "3:14 a.m."],
];
export const EthanSheet: React.FC = () => (
  <AbsoluteFill style={{ background: BG }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <text x={960} y={70} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={48} fill={INK} stroke="none">
          ETHAN · ONE OUTFIT PER ERA
        </text>
        {ERAS.map(([era, label, num], i) => {
          const x = 120 + (i % 5) * 230;
          const y = i < 5 ? 520 : 1000;
          return (
            <g key={era}>
              <Ethan x={x} y={y - 40} scale={0.68} era={era} number={num} shades={era === "guard"} expression={era === "night" ? "neutral" : "happy"} leftArm={14} rightArm={40} />
              <text x={x} y={y} textAnchor="middle" fontFamily={HAND_FONT} fontSize={26} fill={INK} stroke="none">
                {label}
              </text>
            </g>
          );
        })}
        {/* close-up: hands + neck */}
        <rect x={1240} y={120} width={620} height={900} rx={30} fill="#fff" />
        <defs>
          <clipPath id="closeup">
            <rect x={1240} y={120} width={620} height={900} rx={30} />
          </clipPath>
        </defs>
        <g clipPath="url(#closeup)">
          <Ethan x={1500} y={1180} scale={2.2} expression="happy" leftArm={20} rightArm={140} />
        </g>
        <rect x={1240} y={120} width={620} height={900} rx={30} />
        <text x={1550} y={170} textAnchor="middle" fontFamily={HAND_FONT} fontSize={28} fill={INK} stroke="none">
          close-up: fingers + thumb, neck shows
        </text>
      </g>
    </svg>
  </AbsoluteFill>
);

// ---- 3. the UI pieces: era badge, lab card, portraits, the four doors
export const UiSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#f8f3e6" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <EraBadge text="1920 · JOHNS HOPKINS" />
        <LabCard x={560} y={170} n={1} badge="1920 · WATSON & RAYNER" title="CONDITIONED EMOTIONAL REACTIONS" line="a neutral thing + a loud noise = fear" accent={PAL.orange} w={900} />
        <FramedPortrait x={1260} y={330} name="pavlov" plate="Ivan Pavlov" sub="Nobel Prize · 1904" s={0.8} />
        <FramedPortrait x={1660} y={330} name="milgram" plate="Stanley Milgram" sub="Yale · 1961" s={0.8} />
        <g transform="translate(40 470) scale(0.55)">
          <rect x={0} y={0} width={1920} height={1000} fill="#ffe1ef" />
          <DoorRoom lit={[1, 0.6, 0.2, 0]} open={[0.5, 0, 0, 0]} />
        </g>
        <FramedPortrait x={1460} y={820} name="cameron" plate="Dr D. Ewen Cameron" sub="Montreal · 1957" s={0.62} />
        <FramedPortrait x={1760} y={820} name="zimbardo" plate="Philip Zimbardo" sub="Stanford · 1971" s={0.62} />
      </g>
    </svg>
  </AbsoluteFill>
);

// ---- 4. archive photo treatment (Ken Burns + ring), one per 30 frames
const ARCH = [
  { src: "brainwash/archival/ch5-milgram-ad.png", fit: "contain" as const, ring: { x: 1075, y: 52, r: 58, label: "YALE · 1961" }, credit: "Wikimedia Commons · public domain" },
  { src: "brainwash/archival/hook-night-map-4k.jpg", fit: "cover" as const, ring: { ...mapXY(30.3, 59.9), r: 46, label: "ST PETERSBURG · 1904" }, credit: "NASA Earth Observatory · public domain" },
  { src: "brainwash/archival/ch1-little-albert.jpg", fit: "contain" as const, ring: { x: 330, y: 330, r: 150, label: "SANTA CLAUS MASK" }, credit: "Watson & Rayner film, 1920 · public domain" },
  { src: "brainwash/archival/ch6-spe-arrest-8612.jpg", fit: "cover" as const, credit: "Philip G. Zimbardo · CC BY-SA 4.0" },
];
export const ArchiveSheet: React.FC = () => {
  const f = useCurrentFrame();
  const a = ARCH[Math.min(ARCH.length - 1, Math.floor(f / 30))];
  return <ArchivePhoto src={a.src} p={0.85} fit={a.fit} ring={a.ring} ringAt={0} caption={a.credit} />;
};

// ---- 5. every set with characters in it (one set per 15 frames)
const SET_VIEWS: Record<(typeof PLACES)[number], () => React.ReactNode> = {
  PavlovLab: () => (
    <PavlovLab drool={0.8}>
      <Ethan x={380} y={FEET} era="subject" expression="happy" leftArm={10} rightArm={50} />
      <EraBadge text="1904 · ST PETERSBURG" />
    </PavlovLab>
  ),
  Flood: () => (
    <PavlovLab water={0.45} drool={0}>
      <EraBadge text="1924 · LENINGRAD" />
    </PavlovLab>
  ),
  WatsonLab: () => (
    <WatsonLab ring={0.6}>
      <Baby x={MATTRESS.x - 60} y={MATTRESS.top} s={1.4} reach={1} />
      <DrMid x={420} y={FEET} expression="neutral" leftArm={60} rightArm={20} />
      <NameTag x={420} y={290} name="John B. Watson" />
      <EraBadge text="1920 · JOHNS HOPKINS" />
    </WatsonLab>
  ),
  AdAgency: () => (
    <AdAgency>
      <DrSuit x={700} y={FEET} expression="happy" leftArm={15} rightArm={70} />
      <EraBadge text="1924 · NEW YORK" />
    </AdAgency>
  ),
  PressRoom: () => (
    <PressRoom>
      <DrSuit x={1000} y={FEET} expression="neutral" leftArm={20} rightArm={20} />
      <NameTag x={1000} y={290} name="Edward Hunter" />
      <EraBadge text="1950 · MIAMI" />
    </PressRoom>
  ),
  CampSnow: () => (
    <CampSnow>
      <Ethan x={760} y={FEET} era="pow" expression="worried" leftArm={10} rightArm={10} />
      <Person x={980} y={FEET} men n={0} uniform="#7d8a55" expression="worried" />
      <Person x={1200} y={FEET} men n={2} uniform="#7d8a55" expression="neutral" />
      <EraBadge text="1951 · YALU RIVER" />
    </CampSnow>
  ),
  StudyHut: () => (
    <StudyHut>
      <Ethan x={STUDY_TABLE.x - 330} y={FEET} era="pow" sitting expression="worried" />
      <Instructor x={STUDY_TABLE.x + 330} y={FEET} sitting facing={-1} expression="happy" />
      <EraBadge text="1951 · CAMP STUDY GROUP" />
    </StudyHut>
  ),
  Cell: () => (
    <Cell warm={0}>
      <Ethan x={960} y={FEET} era="civilian" expression="worried" sweat={2} leftArm={10} rightArm={10} />
      <Person x={560} y={FEET} men n={0} uniform="#8fa3b8" leftArm={70} expression="neutral" />
      <Person x={1360} y={FEET} men n={4} uniform="#8fa3b8" facing={-1} rightArm={70} expression="neutral" />
      <EraBadge text="1950s · THOUGHT REFORM" />
    </Cell>
  ),
  ShipDeck: () => (
    <ShipDeck>
      <DrMid x={760} y={FEET} expression="neutral" leftArm={30} rightArm={40} />
      <NameTag x={760} y={290} name="Edgar Schein" />
      <Ethan x={1180} y={FEET} era="pow" facing={-1} expression="neutral" />
      <EraBadge text="1953 · SHIP HOME" />
    </ShipDeck>
  ),
  CiaOffice: () => (
    <CiaOffice>
      <DrSuit x={820} y={FEET} expression="neutral" leftArm={20} rightArm={50} />
      <NameTag x={820} y={290} name="Allen Dulles" sub="CIA Director" />
      <EraBadge text="1953 · WASHINGTON" />
    </CiaOffice>
  ),
  HebbCubicle: () => (
    <HebbCubicle>
      <Ethan x={1080} y={FEET} era="student" sitting expression="neutral" />
      <EraBadge text="1951 · McGILL" />
    </HebbCubicle>
  ),
  Ward: () => (
    <Ward>
      <Ethan x={760} y={FEET} era="subject" sitting helmet expression="worried" />
      <EraBadge text="1957 · ALLAN MEMORIAL" />
    </Ward>
  ),
  Classroom: () => (
    <Classroom hi="C">
      {[0, 1, 2, 3, 4].map((k) => (
        <Person key={k} x={260 + k * 170} y={FEET} n={k} scale={1.15} sitting expression="neutral" />
      ))}
      <Ethan x={1110} y={FEET} era="student" scale={1.15} sitting expression="worried" sweat={1} />
      <EraBadge text="1951 · SWARTHMORE" />
    </Classroom>
  ),
  MriRoom: () => (
    <MriRoom>
      <DrMid x={1600} y={FEET} expression="happy" leftArm={20} rightArm={60} />
      <NameTag x={1600} y={290} name="Gregory Berns" sub="Emory · 2005" />
      <EraBadge text="2005 · EMORY" />
    </MriRoom>
  ),
  MilgramLab: () => (
    <MilgramLab on={20}>
      <Ethan x={MILGRAM.panel - 120} y={FEET} era="teacher" sitting expression="worried" sweat={2} />
      <Experimenter x={MILGRAM.panel + 400} y={FEET} expression="neutral" facing={-1} leftArm={20} rightArm={30} />
      <Wallace x={1600} y={FEET} sitting expression="happy" />
      <EraBadge text="1961 · YALE" />
    </MilgramLab>
  ),
  Corridor: () => (
    <Corridor>
      <Guard x={620} y={FEET} expression="neutral" crossedArms />
      <Ethan x={1100} y={FEET} era="prisoner" number="416" expression="worried" />
      <EraBadge text="1971 · STANFORD" />
    </Corridor>
  ),
  Porch: () => (
    <Porch>
      <Person x={1240} y={FEET} n={1} scale={1} expression="happy" />
      <Person x={1440} y={FEET} n={2} scale={0.95} expression="happy" />
      <EraBadge text="1976 · SEATTLE" />
    </Porch>
  ),
  LivingRoom54: () => (
    <LivingRoom54 clock={0} saucer={0.4}>
      <Keech x={620} y={FEET} expression="happy" leftArm={20} rightArm={70} />
      <Ethan x={1000} y={FEET} era="believer" expression="worried" />
      <EraBadge text="1954 · OAK PARK" />
    </LivingRoom54>
  ),
  SkinnerLab: () => (
    <SkinnerLab peck={0.5} grain={0.5}>
      <DrSuit x={360} y={FEET} expression="neutral" />
      <NameTag x={360} y={290} name="B. F. Skinner" />
      <EraBadge text="1950s · HARVARD" />
    </SkinnerLab>
  ),
  Bedroom: () => (
    <Bedroom>
      <Ethan x={720} y={FEET} era="night" sitting expression="neutral" />
      <EraBadge text="TODAY · YOUR POCKET" />
    </Bedroom>
  ),
  SkitSet: () => (
    <SkitSet>
      <Ethan x={760} y={FEET} expression="neutral" leftArm={10} rightArm={40} />
      <Brain x={1200} y={FEET} scale={1.1} mood="worried" leftArm={30} rightArm={70} />
    </SkitSet>
  ),
  DoorRoom: () => (
    <DoorRoom lit={[1, 1, 0.3, 0]} open={[0, 0, 0, 0]}>
      <Brain x={1640} y={1020} scale={0.8} mood="happy" />
    </DoorRoom>
  ),
};
export const SetsSheet: React.FC = () => {
  const f = useCurrentFrame();
  const name = PLACES[Math.min(PLACES.length - 1, Math.floor(f / 15))];
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <Stage04>{SET_VIEWS[name]()}</Stage04>
    </AbsoluteFill>
  );
};

const Root: React.FC = () => (
  <>
    <Composition id="BW-Cast" component={CastSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="BW-Ethan" component={EthanSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="BW-UI" component={UiSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="BW-Archive" component={ArchiveSheet} durationInFrames={ARCH.length * 30} fps={30} width={1920} height={1080} />
    <Composition id="BW-Sets" component={SetsSheet} durationInFrames={PLACES.length * 15} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Root);
