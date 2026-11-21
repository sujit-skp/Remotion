// Story 09 look sheets, for the user's approval before the build (the one approval stop). Stills only, from BazingaReality/:
//   npx remotion bundle src/Isolation/castSheet.tsx --out-dir=<tmp>
//   npx remotion still <tmp> TI-Cast  "Stories/09 WhatTotalIsolationActuallyDoes/media/images/preview/cast-sheet.png" --frame=15
//   (TI-Ethan the same; TI-Sets: one view per 15 frames, stills at frames 7, 22, 37, … — see SET_VIEWS order)
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Host, HairStyle, Toon } from "../core";
import {
  Barista,
  Brain,
  BrainGear,
  Crew,
  DrGrey,
  DrMan,
  DrWoman,
  Ethan,
  Follini,
  Hebb,
  Inmate,
  Monkey,
  NameTag,
  PAL,
  Parka,
  Person,
  Shadow,
  Siffre,
} from "./lib/cast";
import {
  Bunker,
  BUNKER,
  BUNKER_W,
  Cave,
  CAVE,
  CAVE_H,
  CAVE_W,
  City,
  CITY,
  CITY_W,
  Dome,
  DOME,
  DOME_W,
  FEET,
  FieldPhone,
  HEAD,
  HEAD_W,
  HeadRoom,
  Hut,
  HUT,
  HUT_W,
  Lab50,
  LAB50,
  LAB50_W,
  McGill,
  MCGILL,
  MCGILL_W,
  Nursery,
  NURSERY,
  Phone,
  Prison,
  PRISON,
  PRISON_W,
  Ridge,
  RIDGE_W,
  SCAN,
  ScannerRoom,
  SkitSet,
  Station,
  STATION,
  STATION_W,
} from "./lib/places";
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
          <Card x={170} y={r1} w={300} name="ETHAN" role="you · new look" color="#dcefe3">
            <Ethan x={170} y={f(r1)} scale={S} expression="happy" leftArm={20} rightArm={40} />
          </Card>
          <Card x={490} y={r1} name="THE BRAIN" role="runs the head room" color="#ffd6ea">
            <Brain x={490} y={f(r1) - 20} scale={0.95} mood="worried" leftArm={30} rightArm={50} />
            <BrainGear x={490} y={f(r1) - 20} scale={0.95} kit="miner" />
          </Card>
          <Card x={810} y={r1} name="TRUMP" role="your host" color="#fff1c9">
            <Host x={810} y={f(r1)} scale={0.56} pose="rest" mood="happy" />
          </Card>
          <Card x={1130} y={r1} name="MICHEL SIFFRE" role="cave, 1962" color="#ffe2cc">
            <Siffre x={1130} y={f(r1)} scale={S} expression="happy" leftArm={14} rightArm={30} />
          </Card>
          <Card x={1450} y={r1} name="STEFANIA FOLLINI" role="bunker, 1989" color="#d7efe9">
            <Follini x={1450} y={f(r1)} scale={S} expression="neutral" leftArm={14} rightArm={24} />
          </Card>
          <Card x={1760} y={r1} w={280} name="HEBB + TEAM" role="McGill, 1951" color="#e5ecfa">
            <Hebb x={1700} y={f(r1)} scale={0.6} expression="neutral" />
            <DrMan x={1820} y={f(r1)} scale={0.6} expression="happy" />
          </Card>

          <Card x={170} y={r2} w={300} name="BYRD / SHACKLETON" role="polar parkas" color="#dfe9f2">
            <Parka x={110} y={f(r2)} scale={0.6} coat={PAL.navy} beanie={PAL.coral} expression="worried" />
            <Parka x={235} y={f(r2)} scale={0.6} coat="#a9744f" face="square" beanie={false} hairStyle="swoop" expression="neutral" />
          </Card>
          <Card x={490} y={r2} name="STATION CREW" role="Antarctica, 2019" color="#fde3da">
            <Parka x={430} y={f(r2)} scale={0.6} coat="#d9534f" beanie={PAL.navy} expression="neutral" />
            <Parka x={550} y={f(r2)} scale={0.6} coat="#d9534f" beanie={false} hairStyle="spiky" hairTone="#5a3a22" expression="happy" />
          </Card>
          <Card x={810} y={r2} name="SCIENTISTS" role="photo first, else a name tag" color="#eae3f5">
            <DrWoman x={750} y={f(r2)} scale={0.6} expression="happy" />
            <DrGrey x={870} y={f(r2)} scale={0.6} expression="neutral" />
          </Card>
          <Card x={1130} y={r2} name="BIOSPHERE CREW" role="8 in one dome, 1991" color="#dcefe3">
            <Crew x={1070} y={f(r2)} scale={0.6} n={0} expression="neutral" />
            <Crew x={1190} y={f(r2)} scale={0.6} n={1} expression="worried" />
          </Card>
          <Card x={1450} y={r2} name="VOLUNTEERS" role="1972 study · café" color="#f7e2d6">
            <Inmate x={1390} y={f(r2)} scale={0.6} expression="neutral" />
            <Barista x={1510} y={f(r2)} scale={0.6} expression="happy" />
          </Card>
          <Card x={1760} y={r2} w={280} name="YOUNG MONKEY" role="Harlow, 1960s (gentle)" color="#efe6d2">
            <Monkey x={1760} y={f(r2)} s={1.1} hug />
          </Card>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ---- 2. Ethan's outfits + the close-up (fingers + thumb, neck shows)
const LOOKS: readonly { readonly label: string; readonly el: (x: number, y: number) => React.ReactNode }[] = [
  { label: "everyday", el: (x, y) => <Ethan x={x} y={y} scale={0.68} expression="happy" leftArm={14} rightArm={40} /> },
  { label: "McGill volunteer", el: (x, y) => <Ethan x={x} y={y} scale={0.68} outfit="sweater" expression="happy" leftArm={14} rightArm={60} /> },
  { label: "goggles + cuffs", el: (x, y) => <Ethan x={x} y={y} scale={0.68} outfit="sweater" goggles cuffs headphones expression="neutral" leftArm={16} rightArm={16} /> },
  { label: "Air Force, 1958", el: (x, y) => <Ethan x={x} y={y} scale={0.68} outfit="flight" expression="worried" leftArm={14} rightArm={14} /> },
  { label: "scanner volunteer", el: (x, y) => <Ethan x={x} y={y} scale={0.68} outfit="gown" expression="neutral" leftArm={14} rightArm={14} /> },
  { label: "2 AM", el: (x, y) => <Ethan x={x} y={y} scale={0.68} outfit="pajamas" expression="worried" hold={<Phone x={0} y={0} s={0.9} />} /> },
  { label: "polar skit", el: (x, y) => <Parka x={x} y={y} scale={0.68} coat="#d9534f" beanie={PAL.navy} expression="worried" /> },
  { label: "walk, calm", el: (x, y) => <Ethan x={x} y={y} scale={0.68} expression="blissful" walkPhase={0.8} /> },
  { label: "shock", el: (x, y) => <Ethan x={x} y={y} scale={0.68} expression="shock" leftArm={60} rightArm={60} /> },
  {
    label: "shadow person",
    el: (x, y) => (
      <g>
        <Shadow dx={-70} o={0.4}>
          <Ethan x={x} y={y} scale={0.68} expression="neutral" />
        </Shadow>
        <Ethan x={x} y={y} scale={0.68} expression="worried" leftArm={14} rightArm={14} />
      </g>
    ),
  },
];
export const EthanSheet: React.FC = () => (
  <AbsoluteFill style={{ background: BG }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {LOOKS.map((l, i) => {
          const x = 110 + (i % 5) * 225;
          const y = i < 5 ? 470 : 1000;
          return (
            <g key={l.label}>
              {l.el(x, y - 50)}
              <text x={x} y={y} textAnchor="middle" fontFamily={HAND_FONT} fontSize={26} fill={INK} stroke="none">
                {l.label}
              </text>
            </g>
          );
        })}
        {/* close-up: hands + neck */}
        <rect x={1180} y={40} width={700} height={1000} rx={26} fill={PAL.paper} />
        <Ethan x={1530} y={1330} scale={2.15} expression="happy" leftArm={34} rightArm={34} />
        <text x={1530} y={100} textAnchor="middle" fontFamily={HAND_FONT} fontSize={28} fill={INK} stroke="none">
          close-up: 4 fingers + thumb, neck shows
        </text>
      </g>
    </svg>
  </AbsoluteFill>
);

// ---- 2b. hair options (user, 2026-10-29: the first quiff/afro/hood drafts "look ugly")
const MEN: readonly (readonly [HairStyle | "beanie", string, string])[] = [
  ["short", "#3a2a1e", "short (old)"],
  ["swoop", "#7a3a1e", "swoop"],
  ["messy", "#1f1a17", "messy"],
  ["spiky", "#5a3a22", "spiky"],
  ["curly", "#3a2a1e", "curly"],
  ["bald", "#b3b3b3", "bald"],
  ["beanie", "", "beanie (polar)"],
];
const WOMEN: readonly (readonly [HairStyle, string, string])[] = [
  ["bob", "#24170f", "bob (old)"],
  ["bangs", "#8a5a2b", "bangs"],
  ["curlybob", "#24170f", "curly bob"],
  ["bun", "#6b3e22", "bun"],
  ["lowpony", "#3b2a20", "pony"],
  ["long", "#1f1a17", "long"],
];
export const HairSheet: React.FC = () => (
  <AbsoluteFill style={{ background: BG }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {MEN.map(([h, c, label], i) => {
          const x = 150 + i * 270;
          return (
            <g key={label}>
              {h === "beanie" ? (
                <Parka x={x} y={490} scale={1.0} coat="#d9534f" beanie={PAL.navy} expression="happy" />
              ) : (
                <Toon x={x} y={490} scale={1.0} body="shirt" color={[PAL.blue, ETHAN_SHIRT, PAL.mustard, PAL.sage, PAL.coral, "#8a94a6"][i]} trousers={PAL.navy} hair={h} hairColor={c} headShape={(["round", "oval", "square", "wide", "oval", "wide"] as const)[i]} expression="happy" />
              )}
              <text x={x} y={70} textAnchor="middle" fontFamily={HAND_FONT} fontSize={30} fill={INK} stroke="none">
                {label}
              </text>
            </g>
          );
        })}
        {WOMEN.map(([h, c, label], i) => {
          const x = 230 + i * 300;
          return (
            <g key={label}>
              <Toon x={x} y={1030} scale={1.0} body="dress" color={[PAL.teal, PAL.coral, PAL.lavender, PAL.sky, PAL.orange, PAL.sage][i]} hair={h} hairColor={c} earrings={PAL.mustard} headShape={(["round", "oval", "round", "wide", "oval", "square"] as const)[i]} expression="happy" />
              <text x={x} y={600} textAnchor="middle" fontFamily={HAND_FONT} fontSize={30} fill={INK} stroke="none">
                {label}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  </AbsoluteFill>
);
const ETHAN_SHIRT = "#3f8a5f";

// ---- 3. the sets: each view shows a world window [fx, fy] at zoom z (z < 1 = the whole wide world, fitted)
type View = { readonly name: string; readonly w: number; readonly h?: number; readonly z: number; readonly fx: number; readonly fy: number; readonly el: () => React.ReactNode };
const fit = (w: number, h = 1080) => Math.min(1920 / w, 1080 / h);
const cave = () => (
  <Cave>
    <Person x={CAVE.teamA} y={CAVE.surface} scale={1.0} n={0} sitting expression="neutral" />
    <Person x={CAVE.teamB} y={CAVE.surface} scale={1.0} n={2} expression="happy" leftArm={14} rightArm={40} />
    <Siffre x={CAVE.siffre} y={CAVE.floor} scale={1.5} expression="neutral" leftArm={14} rightArm={50} />
    <NameTag x={CAVE.siffre} y={CAVE.floor - 640} name="Michel Siffre" sub="Scarasson, 1962" />
    <Host x={CAVE.table + 230} y={CAVE.floor} scale={0.68} pose="rest" mood="happy" />
  </Cave>
);
const head = () => (
  <HeadRoom melt={0.35} hours="24.5 h" gain={0.7} alarm={1}>
    <Brain x={HEAD.clock + 330} y={FEET} scale={1.1} mood="worried" leftArm={30} rightArm={110} />
    <BrainGear x={HEAD.clock + 330} y={FEET} scale={1.1} kit="miner" />
    <Host x={HEAD.eyes + 350} y={FEET} scale={0.68} pose="rest" mood="thinking" />
  </HeadRoom>
);
const mcgill = () => (
  <McGill hum={1} eeg={1}>
    <Ethan x={MCGILL.board + 330} y={FEET} outfit="sweater" expression="happy" leftArm={14} rightArm={70} />
    <DrMan x={MCGILL.desk + 160} y={FEET} expression="neutral" leftArm={14} rightArm={40} facing={1} />
    <NameTag x={MCGILL.desk + 160} y={280} name="Woody Heron" sub="McGill, 1951" />
    <g transform={`rotate(-90 ${MCGILL.cot + 300} ${FEET - 205})`}>
      <Ethan x={MCGILL.cot + 300} y={FEET - 205} scale={1.3} outfit="sweater" goggles cuffs headphones expression="neutral" leftArm={8} rightArm={8} />
    </g>
    <Host x={1110} y={FEET} scale={0.68} pose="rest" mood="happy" />
  </McGill>
);
const lab50 = () => (
  <Lab50>
    <NameTag x={LAB50.tank} y={300} name="John C. Lilly" sub="NIMH, 1954 · in the tank" />
    <Ethan x={LAB50.chair} y={FEET} outfit="flight" sitting expression="worried" />
    <Person x={LAB50.tech} y={FEET} n={4} expression="neutral" leftArm={14} rightArm={50} />
    <Host x={LAB50.tank + 650} y={FEET} scale={0.68} pose="rest" mood="happy" />
  </Lab50>
);
const station = () => (
  <Station month="MONTH 9">
    <Parka x={STATION.station - 600} y={FEET} coat="#d9534f" expression="neutral" />
    {[0, 1, 2].map((k) => (
      <Parka key={k} x={STATION.table - 240 + k * 240} y={FEET - 20} coat="#d9534f" beanie={false} hairStyle={(["spiky", "messy", "bald"] as const)[k]} sitting expression={k === 1 ? "worried" : "neutral"} />
    ))}
    <Host x={STATION.cal - 40} y={FEET} scale={0.68} pose="rest" mood="worried" />
  </Station>
);
const hut = () => (
  <Hut fumes={0.5}>
    <Parka x={HUT.table - 200} y={FEET} coat={PAL.navy} expression="worried" leftArm={14} rightArm={40} />
    <NameTag x={HUT.table - 200} y={250} name="Richard Byrd" sub="Ross Ice Shelf, 1934" />
    <Host x={HUT.hutR + 220} y={FEET} scale={0.68} pose="rest" mood="worried" />
  </Hut>
);
const ridge = () => (
  <Ridge>
    {[0, 1, 2].map((k) => (
      <Parka key={k} x={900 + k * 260} y={FEET} coat={["#a9744f", "#8d949c", "#7a5236"][k]} beanie={false} face="wide" hairStyle={(["swoop", "bald", "messy"] as const)[k]} walkPhase={k * 1.3} expression="neutral" />
    ))}
    <g opacity={0.35} strokeDasharray="10 10">
      <Parka x={1700} y={FEET} coat="#dfe6fb" beanie={false} walkPhase={2} expression="neutral" />
    </g>
    <path d={`M 950 ${FEET - 260} Q 1080 ${FEET - 200} 1160 ${FEET - 260} Q 1290 ${FEET - 200} 1420 ${FEET - 260}`} fill="none" stroke={PAL.woodDark} strokeWidth={4} />
    <Host x={2350} y={FEET} scale={0.68} pose="rest" mood="surprised" />
  </Ridge>
);
const bunker = () => (
  <Bunker>
    <Person x={BUNKER.trailer + 260} y={BUNKER.surface} scale={0.9} n={2} expression="neutral" />
    <Follini x={BUNKER.follini} y={FEET} expression="happy" leftArm={14} rightArm={50} />
    <NameTag x={BUNKER.follini - 330} y={420} name="Stefania Follini" sub="New Mexico, 1989" />
    <Host x={BUNKER.module + 120} y={FEET} scale={0.6} pose="rest" mood="happy" />
  </Bunker>
);
const prison = () => (
  <Prison eeg={1}>
    <Person x={PRISON.cart - 230} y={FEET} n={0} expression="neutral" leftArm={14} rightArm={50} />
    <Inmate x={PRISON.cot - 80} y={FEET - 20} sitting expression="neutral" />
    <Host x={PRISON.doors[1]} y={FEET} scale={0.68} pose="rest" mood="thinking" />
  </Prison>
);
const dome = () => (
  <Dome o2={0.35}>
    {[0, 1].map((k) => (
      <Crew key={`a${k}`} x={DOME.tableA - 150 + k * 300} y={FEET - 20} n={k} sitting facing={k ? -1 : 1} expression="neutral" />
    ))}
    {[0, 1].map((k) => (
      <Crew key={`b${k}`} x={DOME.tableB - 150 + k * 300} y={FEET - 20} n={k + 2} sitting facing={k ? -1 : 1} expression="worried" />
    ))}
    <Host x={200} y={800} scale={0.6} pose="rest" mood="happy" />
  </Dome>
);
const city = () => (
  <City time="2:14">
    <Ethan x={CITY.bed + 60} y={FEET - 20} outfit="pajamas" sitting expression="worried" hold={<Phone x={0} y={0} s={0.9} />} />
    <Ethan x={CITY.walk} y={800} expression="blissful" walkPhase={0.8} />
    <Barista x={CITY.barista} y={FEET} expression="happy" facing={-1} leftArm={14} rightArm={40} />
    <Ethan x={CITY.counter - 160} y={FEET} expression="happy" leftArm={14} rightArm={30} />
    <Ethan x={CITY.bench} y={FEET - 20} sitting expression="happy" hold={<Phone x={0} y={0} s={0.9} />} />
    <Host x={CITY.bench + 280} y={FEET} scale={0.68} pose="rest" mood="happy" />
  </City>
);

const SET_VIEWS: readonly View[] = [
  { name: "Cave (whole, tall)", w: CAVE_W, h: CAVE_H, z: fit(CAVE_W, CAVE_H), fx: CAVE_W / 2, fy: CAVE_H / 2, el: cave },
  { name: "Cave · surface", w: CAVE_W, h: CAVE_H, z: 1, fx: 900, fy: 540, el: cave },
  { name: "Cave · camp", w: CAVE_W, h: CAVE_H, z: 1, fx: 1440, fy: CAVE_H - 540, el: cave },
  { name: "Bunker (whole)", w: BUNKER_W, z: fit(BUNKER_W), fx: BUNKER_W / 2, fy: 540, el: bunker },
  { name: "Bunker · module", w: BUNKER_W, z: 1, fx: 1640, fy: 540, el: bunker },
  { name: "Head room (whole)", w: HEAD_W, z: fit(HEAD_W), fx: HEAD_W / 2, fy: 540, el: head },
  { name: "Head · clock", w: HEAD_W, z: 1, fx: 1250, fy: 540, el: head },
  { name: "Head · sense desk", w: HEAD_W, z: 1, fx: 2700, fy: 540, el: head },
  { name: "McGill (whole)", w: MCGILL_W, z: fit(MCGILL_W), fx: MCGILL_W / 2, fy: 540, el: mcgill },
  { name: "McGill · cubicle", w: MCGILL_W, z: 1, fx: 2640, fy: 540, el: mcgill },
  { name: "1950s lab (whole)", w: LAB50_W, z: fit(LAB50_W), fx: LAB50_W / 2, fy: 540, el: lab50 },
  { name: "Lab · tank", w: LAB50_W, z: 1, fx: 960, fy: 540, el: lab50 },
  { name: "Station (whole)", w: STATION_W, z: fit(STATION_W), fx: STATION_W / 2, fy: 540, el: station },
  { name: "Station · mess", w: STATION_W, z: 1, fx: 2640, fy: 540, el: station },
  { name: "Byrd's hut", w: HUT_W, z: fit(HUT_W), fx: HUT_W / 2, fy: 540, el: hut },
  { name: "Ridge 1916", w: RIDGE_W, z: fit(RIDGE_W), fx: RIDGE_W / 2, fy: 540, el: ridge },
  {
    name: "Scanner",
    w: 1920,
    z: 1,
    fx: 960,
    fy: 540,
    el: () => (
      <ScannerRoom screen={<text x={210} y={150} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill={INK} stroke="none">🍕 or 👥</text>}>
        <DrWoman x={SCAN.screen + 360} y={FEET} facing={-1} expression="neutral" leftArm={20} rightArm={40} />
        <NameTag x={SCAN.screen + 330} y={200} name="Livia Tomova" sub="MIT, 2020" />
        <Host x={260} y={FEET} scale={0.68} pose="rest" mood="happy" />
        <EraBadge text="2020 · MIT" />
      </ScannerRoom>
    ),
  },
  { name: "Prison (whole)", w: PRISON_W, z: fit(PRISON_W), fx: PRISON_W / 2, fy: 540, el: prison },
  {
    name: "Nursery lab",
    w: 1920,
    z: 1,
    fx: 960,
    fy: 540,
    el: () => (
      <Nursery>
        <Monkey x={NURSERY.alone} y={FEET} s={1.2} hug />
        <Monkey x={NURSERY.play - 160} y={FEET} s={1.0} />
        <Monkey x={NURSERY.play + 120} y={FEET} s={1.0} facing={-1} />
        <Host x={912} y={FEET} scale={0.62} pose="rest" mood="worried" />
      </Nursery>
    ),
  },
  { name: "Biosphere 2 (whole)", w: DOME_W, z: fit(DOME_W), fx: DOME_W / 2, fy: 540, el: dome },
  { name: "Biosphere · tables", w: DOME_W, z: 1, fx: 2640, fy: 540, el: dome },
  { name: "City (whole)", w: CITY_W, z: fit(CITY_W), fx: CITY_W / 2, fy: 540, el: city },
  { name: "City · bedroom", w: CITY_W, z: 1, fx: 960, fy: 540, el: city },
  { name: "City · café", w: CITY_W, z: 1, fx: 2950, fy: 540, el: city },
  {
    name: "Skit stage",
    w: 1920,
    z: 1,
    fx: 960,
    fy: 540,
    el: () => (
      <SkitSet back="cave">
        <Siffre x={700} y={FEET} expression="neutral" leftArm={10} rightArm={40} />
        <Brain x={1240} y={FEET} scale={1.1} mood="happy" leftArm={30} rightArm={100} />
        <BrainGear x={1240} y={FEET} scale={1.1} kit="miner" />
        <FieldPhone x={480} y={FEET} s={0.9} />
      </SkitSet>
    ),
  },
  {
    name: "UI: era badge + lab card",
    w: 1920,
    z: 1,
    fx: 960,
    fy: 540,
    el: () => (
      <g>
        <rect x={-80} y={-80} width={2080} height={1240} fill="#33416e" stroke="none" />
        <EraBadge text="1962 · SCARASSON, FRANCE" />
        <LabCard x={960} y={560} badge="NEJM · 2019" title="Antarctic crew brains" line="study card: source + one-line finding" />
      </g>
    ),
  },
];
export const SetsSheet: React.FC = () => {
  const f = useCurrentFrame();
  const v = SET_VIEWS[Math.min(SET_VIEWS.length - 1, Math.floor(f / 15))];
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <g transform={`translate(${960 - v.fx * v.z} ${540 - v.fy * v.z}) scale(${v.z})`}>{v.el()}</g>
        </g>
        <rect x={1500} y={1020} width={410} height={50} rx={10} fill="rgba(255,255,255,0.85)" />
        <text x={1705} y={1055} textAnchor="middle" fontFamily={HAND_FONT} fontSize={28} fill={INK}>
          {v.name}
        </text>
      </svg>
    </AbsoluteFill>
  );
};
export const SET_COUNT = SET_VIEWS.length;

const Root: React.FC = () => (
  <>
    <Composition id="TI-Cast" component={CastSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="TI-Hair" component={HairSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="TI-Ethan" component={EthanSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="TI-Sets" component={SetsSheet} durationInFrames={SET_COUNT * 15} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Root);
