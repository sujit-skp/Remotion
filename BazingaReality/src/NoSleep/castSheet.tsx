// Story 10 look sheets, for the user's approval before the build (the one approval stop). Stills only, from BazingaReality/:
//   npx remotion bundle src/NoSleep/castSheet.tsx --out-dir=<tmp>
//   npx remotion still <tmp> NS-Cast  "Stories/10 WhatHappensToYourBrainWithoutSleep/media/images/preview/cast-sheet.png" --frame=15
//   (NS-Ethan, NS-Critters the same; NS-Sets: one view per 15 frames, stills at frames 7, 22, 37, …)
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Host } from "../core";
import {
  Astrocyte,
  Brain,
  BrainGear,
  BrainKit,
  Dement,
  Dolphin,
  DrGrey,
  DrMan,
  DrWoman,
  DrWoman2,
  Ethan,
  Fly,
  Frigatebird,
  Gardner,
  Kleitman,
  Microglia,
  PAL,
  Patient,
  Person,
  Rat,
  Ross,
  Tripp,
} from "./lib/cast";
import {
  APT,
  APT_W,
  Apartment,
  Car,
  FloatRing,
  CITY,
  CITY_W,
  CellCity,
  CLINIC,
  CLINIC_W,
  Clinic,
  DEN,
  DEN_W,
  Den,
  HEAD,
  HEAD_W,
  HeadRoom,
  LAB,
  LAB_W,
  Lab,
  NightRoad,
  OCEAN,
  OCEAN_W,
  Ocean,
  OFFICE,
  OFFICE_W,
  Office,
  ROAD,
  ROAD_W,
  SQUARE,
  SQUARE_W,
  TimesSquare,
  WorldMap,
} from "./lib/sets";
import { EraBadge, LabCard } from "./lib/ui";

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
    <text x={x} y={y + 38} textAnchor="middle" fontFamily={HAND_FONT} fontSize={24} fill={INK} stroke="none">
      {role}
    </text>
  </g>
);

const BG = "linear-gradient(135deg, #e3f1ff 0%, #fff7dc 50%, #f6e0ec 100%)";
const Sheet: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: BG }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {children}
      </g>
    </svg>
  </AbsoluteFill>
);

// ---- 1. the cast
export const CastSheet: React.FC = () => {
  const r1 = 470;
  const r2 = 1010;
  const S = 0.78;
  const f = (r: number) => r - 66;
  return (
    <Sheet>
      <Card x={170} y={r1} name="ETHAN" role="you · new look" color="#fde9cf">
        <Ethan x={170} y={f(r1)} scale={S} expression="happy" leftArm={20} rightArm={40} />
      </Card>
      <Card x={490} y={r1} name="THE BRAIN" role="runs the head room" color="#ffd6ea">
        <Brain x={490} y={f(r1) - 30} scale={0.8} mood="happy" leftArm={30} rightArm={50} />
        <BrainGear x={490} y={f(r1) - 30} scale={0.8} kit="hardhat" />
      </Card>
      <Card x={810} y={r1} name="TRUMP" role="your host" color="#fff1c9">
        <Host x={810} y={f(r1)} scale={0.56} pose="rest" mood="happy" />
      </Card>
      <Card x={1130} y={r1} name="PETER TRIPP" role="radio DJ, 1959" color="#ece3d6">
        <Tripp x={1130} y={f(r1)} scale={S} headphones expression="happy" leftArm={14} rightArm={40} />
      </Card>
      <Card x={1450} y={r1} name="RANDY GARDNER" role="17, San Diego, 1964" color="#dbe8f5">
        <Gardner x={1450} y={f(r1)} scale={S} expression="happy" leftArm={14} rightArm={30} />
      </Card>
      <Card x={1760} y={r1} w={280} name="DEMENT + ROSS" role="Stanford · Navy" color="#e5ecfa">
        <Dement x={1700} y={f(r1)} scale={0.6} expression="happy" />
        <Ross x={1820} y={f(r1)} scale={0.6} expression="neutral" />
      </Card>

      <Card x={170} y={r2} w={300} name="KLEITMAN" role="180 hours awake" color="#e6e6ef">
        <Kleitman x={170} y={f(r2)} scale={S} expression="neutral" leftArm={14} rightArm={24} />
      </Card>
      <Card x={490} y={r2} name="SCIENTISTS" role="photo first, else a name tag" color="#eae3f5">
        <DrMan x={430} y={f(r2)} scale={0.6} expression="happy" />
        <DrWoman x={550} y={f(r2)} scale={0.6} expression="neutral" />
      </Card>
      <Card x={810} y={r2} name="SCIENTISTS" role="more lab coats" color="#dcefe3">
        <DrGrey x={750} y={f(r2)} scale={0.6} expression="neutral" />
        <DrWoman2 x={870} y={f(r2)} scale={0.6} expression="happy" />
      </Card>
      <Card x={1130} y={r2} name="PEOPLE" role="coworkers · neighbours" color="#f7e2d6">
        <Person x={1070} y={f(r2)} scale={0.6} n={0} expression="happy" />
        <Person x={1190} y={f(r2)} scale={0.6} n={1} expression="neutral" />
      </Card>
      <Card x={1450} y={r2} name="PEOPLE" role="volunteers · night shift" color="#e3f1ec">
        <Person x={1390} y={f(r2)} scale={0.6} n={4} expression="neutral" />
        <Person x={1510} y={f(r2)} scale={0.6} n={3} expression="happy" />
      </Card>
      <Card x={1760} y={r2} w={280} name="THE PATIENT" role="Ch 7 · drawn gently" color="#e9eef2">
        <Patient x={1760} y={f(r2)} scale={0.6} expression="neutral" opacity={0.85} />
      </Card>
    </Sheet>
  );
};

// ---- 2. Ethan: outfits, the hours on his face, the close-up (fingers + thumb, neck shows)
const LOOKS: readonly { readonly label: string; readonly el: (x: number, y: number) => React.ReactNode }[] = [
  { label: "hour 0", el: (x, y) => <Ethan x={x} y={y} scale={0.68} expression="happy" leftArm={14} rightArm={40} /> },
  { label: "hour 24", el: (x, y) => <Ethan x={x} y={y} scale={0.68} tired={0.4} expression="neutral" leftArm={14} rightArm={14} /> },
  { label: "hour 48", el: (x, y) => <Ethan x={x} y={y} scale={0.68} tired={0.75} expression="worried" leftArm={14} rightArm={14} /> },
  { label: "hour 72", el: (x, y) => <Ethan x={x} y={y} scale={0.68} tired={1} expression="sad" leftArm={10} rightArm={10} /> },
  { label: "pajamas · asleep", el: (x, y) => <Ethan x={x} y={y} scale={0.68} outfit="pajamas" expression="blissful" leftArm={12} rightArm={12} /> },
  { label: "DJ (skit 5)", el: (x, y) => <Ethan x={x} y={y} scale={0.68} outfit="dj" headphones expression="happy" leftArm={14} rightArm={60} /> },
  { label: "1964 (skit 6)", el: (x, y) => <Ethan x={x} y={y} scale={0.68} outfit="sweater" expression="smug" leftArm={14} rightArm={40} /> },
  { label: "angry (hour 36)", el: (x, y) => <Ethan x={x} y={y} scale={0.68} tired={0.6} expression="angry" leftArm={40} rightArm={40} /> },
  { label: "laughing", el: (x, y) => <Ethan x={x} y={y} scale={0.68} tired={0.6} expression="grin" leftArm={60} rightArm={60} /> },
  { label: "shock", el: (x, y) => <Ethan x={x} y={y} scale={0.68} tired={0.8} expression="shock" leftArm={60} rightArm={60} /> },
];
export const EthanSheet: React.FC = () => (
  <Sheet>
    {LOOKS.map((l, i) => {
      const x = 130 + (i % 5) * 230;
      const y = i < 5 ? 470 : 1000;
      return (
        <g key={l.label}>
          {l.el(x, y - 60)}
          <text x={x} y={y - 12} textAnchor="middle" fontFamily={HAND_FONT} fontSize={28} fill={INK} stroke="none">
            {l.label}
          </text>
        </g>
      );
    })}
    {/* close-up: face, eye-bags, neck, hands with four fingers + thumb */}
    <rect x={1210} y={40} width={680} height={1000} rx={30} fill="#fff8ee" />
    <g>
      <Ethan x={1550} y={960} scale={1.9} tired={0.9} expression="worried" leftArm={30} rightArm={52} />
    </g>
    <text x={1550} y={1020} textAnchor="middle" fontFamily={HAND_FONT} fontSize={30} fill={INK} stroke="none">
      close-up: tired eyes · neck · fingers + thumb
    </text>
  </Sheet>
);

// ---- 3. critters + brain cells + Brain costumes
const KITS: readonly BrainKit[] = ["hardhat", "cone", "headset", "army", "beret", "raincoat", "clipboard"];
export const CritterSheet: React.FC = () => (
  <Sheet>
    <Card x={190} y={470} w={340} name="LAB RAT" role="Ch 3 + 4 (cute)" color="#f3ece4">
      <Rat x={215} y={300} s={1.05} reach={0.6} />
    </Card>
    <Card x={560} y={470} w={360} name="DOLPHIN" role="half a brain asleep" color="#d7eef0">
      <Dolphin x={560} y={240} s={0.66} eyeOpen />
    </Card>
    <Card x={950} y={470} w={380} name="FRIGATEBIRD" role="sleeps in flight" color="#e3ecf7">
      <Frigatebird x={950} y={240} s={0.8} flap={0.4} />
    </Card>
    <Card x={1330} y={470} w={340} name="FRUIT FLY" role="Ch 4 · the gut clue" color="#fbeed6">
      <Fly x={1330} y={260} s={1.1} gut={0.8} wing={0.4} />
    </Card>
    <Card x={1700} y={470} w={360} name="CLEAN-UP CREW" role="astrocyte · microglia" color="#ece6f8">
      <Astrocyte x={1625} y={390} s={0.95} munch={0.3} />
      <Microglia x={1790} y={390} s={1.1} alert={1} />
    </Card>
    {KITS.map((k, i) => {
      const x = 150 + i * 270;
      return (
        <g key={k}>
          <rect x={x - 125} y={600} width={250} height={440} rx={24} fill="#ffe6f0" />
          <Brain x={x} y={930} scale={0.62} mood={k === "army" ? "worried" : "happy"} leftArm={30} rightArm={50} />
          <BrainGear x={x} y={930} scale={0.62} kit={k} />
          <text x={x} y={1010} textAnchor="middle" fontFamily={HAND_FONT} fontSize={28} fill={INK} stroke="none">
            {k}
          </text>
        </g>
      );
    })}
  </Sheet>
);

// ---- 4. the sets: an overview of each wide world, then close views with the cast in place
type View = { readonly name: string; readonly z: number; readonly fx: number; readonly fy: number; readonly el: () => React.ReactNode };
const over = (name: string, w: number, el: () => React.ReactNode): View => ({ name: `${name} · whole set`, z: 1920 / w, fx: w / 2, fy: 540, el });
const SET_VIEWS: readonly View[] = [
  {
    name: "turn · world map",
    z: 1,
    fx: 960,
    fy: 540,
    el: () => (
      <WorldMap
        pins={[
          { lon: -91.5, lat: 41.7, label: "IOWA 1896", dx: -40, dy: 150 },
          { lon: -74, lat: 40.76, label: "NEW YORK 1959", dx: 120, dy: 90 },
          { lon: -117.2, lat: 32.7, label: "SAN DIEGO 1964", dx: -300, dy: 160 },
          { lon: 11.3, lat: 44.5, label: "BOLOGNA 1986" },
          { lon: 138.6, lat: -34.9, label: "ADELAIDE 1997" },
          { lon: -122.3, lat: 37.9, label: "BERKELEY 2007", dx: -330, dy: 40 },
          { lon: -89.4, lat: 43.1, label: "MADISON 2011", dx: -160, dy: -90 },
          { lon: -77.6, lat: 43.2, label: "ROCHESTER 2013", dx: 90, dy: -40 },
        ]}
      >
        <Host x={830} y={1030} scale={0.62} pose="rest" mood="happy" />
      </WorldMap>
    ),
  },
  over("Ethan's apartment (bedroom · kitchen · desk)", APT_W, () => <Apartment time="day" />),
  {
    name: "apartment · bedroom, 7 AM Monday",
    z: 1,
    fx: 960,
    fy: 540,
    el: () => (
      <Apartment time="day">
        <Ethan x={APT.bed - 120} y={905} scale={1.45} outfit="pajamas" expression="happy" leftArm={20} rightArm={50} />
        <Host x={APT.bed + 640} y={905} scale={0.68} pose="free" mood="happy" />
      </Apartment>
    ),
  },
  {
    name: "apartment · kitchen, 9 PM",
    z: 1,
    fx: APT.counter + 200,
    fy: 540,
    el: () => (
      <Apartment time="night" clockH={9}>
        <Ethan x={APT.counter - 330} y={905} scale={1.45} tired={0.4} expression="neutral" leftArm={14} rightArm={14} />
        <Host x={APT.fridge - 360} y={905} scale={0.68} pose="rest" mood="thinking" />
      </Apartment>
    ),
  },
  over("office", OFFICE_W, () => <Office board="HOW BAD IS ONE NIGHT?" />),
  {
    name: "office · Ethan + coworker",
    z: 1,
    fx: 1800,
    fy: 540,
    el: () => (
      <Office>
        <Ethan x={OFFICE.desk - 360} y={905} scale={1.45} tired={0.5} expression="smug" leftArm={14} rightArm={60} />
        <Person x={OFFICE.coworker + 260} y={905} scale={1.45} n={1} expression="happy" leftArm={14} rightArm={40} />
        <Host x={OFFICE.win + 60} y={905} scale={0.68} pose="free" mood="worried" />
      </Office>
    ),
  },
  over("head room (furnace · brake · switches)", HEAD_W, () => <HeadRoom tank={0.5} />),
  {
    name: "head room · furnace + adenosine tank",
    z: 1,
    fx: 960,
    fy: 540,
    el: () => (
      <HeadRoom tank={0.55} lamps={0.6}>
        <Brain x={HEAD.furnace + 380} y={905} scale={1.2} mood="worried" leftArm={30} rightArm={60} />
        <BrainGear x={HEAD.furnace + 380} y={905} scale={1.2} kit="hardhat" />
        <Host x={HEAD.tank + 420} y={905} scale={0.68} pose="free" mood="thinking" />
      </HeadRoom>
    ),
  },
  {
    name: "head room · brake desk + amygdala alarm",
    z: 1,
    fx: HEAD.desk + 500,
    fy: 540,
    el: () => (
      <HeadRoom cable={0.2} alarmGlow={0.8}>
        <Brain x={HEAD.desk - 60} y={905 - 330} scale={0.9} mood="scared" leftArm={30} rightArm={60} />
        <BrainGear x={HEAD.desk - 60} y={905 - 330} scale={0.9} kit="headset" />
        <Host x={HEAD.alarm + 380} y={905} scale={0.68} pose="free" mood="worried" />
      </HeadRoom>
    ),
  },
  over("lab (test room · scanner · sleep lab)", LAB_W, () => <Lab />),
  {
    name: "lab · scanner",
    z: 1,
    fx: LAB.scanner - 100,
    fy: 540,
    el: () => (
      <Lab>
        <DrMan x={LAB.scanner + 470} y={905} scale={1.45} expression="happy" leftArm={14} rightArm={50} />
        <Host x={LAB.scanner + 860} y={905} scale={0.68} pose="free" mood="happy" />
        <g transform={`translate(${LAB.scanner - 1060} 0)`}>
          <EraBadge text="2007 · HARVARD & BERKELEY" />
        </g>
        <LabCard x={LAB.scanner - 420} y={220} badge="CURRENT BIOLOGY · 2007" title="Yoo, Walker et al." line="26 people · ≈ 35 hours awake" />
      </Lab>
    ),
  },
  over("brain-cell city", CITY_W, () => <CellCity />),
  {
    name: "cell city · clean-up crew + night wash",
    z: 1,
    fx: 1500,
    fy: 540,
    el: () => (
      <CellCity wash={0.8}>
        <Astrocyte x={CITY.t2 + 330} y={CITY.street} s={1.3} broom />
        <Microglia x={CITY.t3 + 330} y={CITY.street} s={1.3} alert={0.6} />
        <Host x={CITY.t2 - 40} y={CITY.street} scale={0.68} pose="free" mood="happy" />
      </CellCity>
    ),
  },
  over("Times Square, 1959", SQUARE_W, () => <TimesSquare hours="72 / 200 H" />),
  {
    name: "Times Square · the glass booth",
    z: 1,
    fx: SQUARE.booth,
    fy: 540,
    el: () => (
      <TimesSquare hours="120 / 200 H">
        <Tripp x={SQUARE.booth - 200} y={905} scale={1.4} headphones expression="worried" leftArm={14} rightArm={40} />
        <Person x={SQUARE.booth - 700} y={905} scale={1.3} n={2} expression="shock" />
        <Host x={SQUARE.booth + 780} y={905} scale={0.68} pose="free" mood="worried" />
      </TimesSquare>
    ),
  },
  over("San Diego den, 1964", DEN_W, () => <Den />),
  {
    name: "den · pinball with Dement",
    z: 1,
    fx: DEN.pinball - 400,
    fy: 540,
    el: () => (
      <Den score="RANDY 3 · DEMENT 0">
        <Gardner x={DEN.pinball - 300} y={905} scale={1.45} expression="smug" leftArm={50} rightArm={50} />
        <Dement x={DEN.pinball - 760} y={905} scale={1.45} expression="worried" leftArm={14} rightArm={14} />
        <Host x={DEN.win - 520} y={905} scale={0.68} pose="free" mood="happy" />
      </Den>
    ),
  },
  {
    name: "ocean · dolphin + frigatebird",
    z: 1,
    fx: OCEAN.thermal - 700,
    fy: 540,
    el: () => (
      <Ocean>
        <Dolphin x={OCEAN.thermal - 1150} y={790} s={1} eyeOpen />
        <Frigatebird x={OCEAN.thermal} y={300} s={1} flap={0.3} />
        <FloatRing x={OCEAN.thermal - 500} y={OCEAN.sea + 20} s={0.9} />
        <Host x={OCEAN.thermal - 500} y={OCEAN.sea + 10} scale={0.6} pose="free" mood="happy" />
      </Ocean>
    ),
  },
  over("ocean", OCEAN_W, () => <Ocean />),
  {
    name: "night road · microsleep",
    z: 1,
    fx: 1300,
    fy: 540,
    el: () => (
      <NightRoad>
        <Car x={ROAD.car + 300} y={ROAD.road + 110} s={1.2} c={PAL.mustard} />
        <Host x={ROAD.car + 900} y={ROAD.road + 100} scale={0.62} pose="free" mood="worried" />
      </NightRoad>
    ),
  },
  over("night road", ROAD_W, () => <NightRoad />),
  {
    name: "Bologna clinic, 1986 (gentle)",
    z: 1,
    fx: CLINIC.bed + 300,
    fy: 540,
    el: () => (
      <Clinic>
        <Patient x={CLINIC.bed - 500} y={905} scale={1.35} expression="neutral" opacity={0.9} />
        <DrGrey x={CLINIC.mon + 180} y={905} scale={1.4} expression="worried" />
        <Host x={CLINIC.win - 60} y={905} scale={0.66} pose="rest" mood="thinking" />
      </Clinic>
    ),
  },
  over("Bologna clinic", CLINIC_W, () => <Clinic />),
  {
    name: "lab · sleep lab (1960 dream study)",
    z: 1,
    fx: LAB.sleepBed + 100,
    fy: 540,
    el: () => (
      <Lab penWaves={14}>
        <Dement x={LAB.eeg + 260} y={905} scale={1.4} expression="neutral" leftArm={14} rightArm={50} />
        <Kleitman x={LAB.sleepBed - 700} y={905} scale={1.4} expression="happy" />
        <Host x={LAB.sleepBed - 260} y={905} scale={0.66} pose="free" mood="happy" />
      </Lab>
    ),
  },
];
export const SetsSheet: React.FC = () => {
  const f = useCurrentFrame();
  const v = SET_VIEWS[Math.min(SET_VIEWS.length - 1, Math.floor(f / 15))];
  return (
    <AbsoluteFill style={{ background: "#eef0f4" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <g transform={`translate(${960 - v.fx * v.z} ${540 - v.fy * v.z}) scale(${v.z})`}>{v.el()}</g>
        </g>
        <rect x={1180} y={1016} width={730} height={56} rx={10} fill="rgba(255,255,255,0.88)" />
        <text x={1545} y={1054} textAnchor="middle" fontFamily={HAND_FONT} fontSize={28} fill={INK}>
          {v.name}
        </text>
      </svg>
    </AbsoluteFill>
  );
};
export const SET_COUNT = SET_VIEWS.length;

const Root: React.FC = () => (
  <>
    <Composition id="NS-Cast" component={CastSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="NS-Ethan" component={EthanSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="NS-Critters" component={CritterSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="NS-Sets" component={SetsSheet} durationInFrames={SET_COUNT * 15} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Root);
