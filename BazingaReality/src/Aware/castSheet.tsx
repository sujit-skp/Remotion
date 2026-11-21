// Story 08 look sheets, for the user's approval before the build. NOT rendered yet (user, 2026-10-24: "I will tell you
// when to render"). When asked, from BazingaReality/:
//   npx remotion bundle src/Aware/castSheet.tsx --out-dir=<tmp>
//   npx remotion still <tmp> AW-Cast  "Stories/08 WhyBeingToAwareHurts/media/images/preview/cast-sheet.png" --frame=15
//   (AW-Ethan, AW-UI the same; AW-Sets: one set per 15 frames, stills at frames 7, 22, 37, …)
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Brain, BrainGear, DrGrey, DrMan, DrWoman, DrWoman2, Ethan, Guest, Kevin, Lena, Macaque, Mark, Maya, NameTag, Nora, PAL, Sarah, YoungEthan } from "./lib/cast";
import { InsidePanel, RadarDial, RadarSweep, TargetRing, FourDoors } from "./lib/panels";
import {
  Bedroom,
  BEDROOM,
  ChildHouse,
  EegCap,
  FEET,
  Headphones,
  HeadHQ,
  HOME,
  HomeKitchen,
  HOUSE,
  HQ,
  HQ_W,
  LAB,
  Lab,
  Office,
  OFFICE,
  OFFICE_W,
  Park,
  Party,
  PARTY,
  PARTY_W,
  Phone,
  PLACES,
  REST,
  REST_W,
  Restaurant,
  SCAN,
  ScannerRoom,
  SkitSet,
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
          <Card x={190} y={r1} name="ETHAN" role="the lead · new look" color="#efe2f5">
            <Ethan x={190} y={f(r1)} scale={S} expression="happy" leftArm={20} rightArm={40} />
          </Card>
          <Card x={510} y={r1} name="THE BRAIN" role="runs the radar room" color="#ffd6ea">
            <Brain x={510} y={f(r1) - 20} scale={0.95} mood="worried" leftArm={30} rightArm={50} />
            <BrainGear x={510} y={f(r1) - 20} scale={0.95} kit="headset" />
          </Card>
          <Card x={830} y={r1} name="SARAH" role="quiet guest on the couch" color="#d7efe9">
            <Sarah x={830} y={f(r1)} scale={S} expression="worried" hold={<Phone x={0} y={0} s={0.9} />} />
          </Card>
          <Card x={1150} y={r1} name="MARK" role="sees only the guacamole" color="#e3f2dc">
            <Mark x={1150} y={f(r1)} scale={S} expression="happy" leftArm={20} rightArm={60} />
          </Card>
          <Card x={1470} y={r1} name="KEVIN" role="the host" color="#dfe9f2">
            <Kevin x={1470} y={f(r1)} scale={S} expression="happy" leftArm={15} rightArm={50} />
          </Card>
          <Card x={1760} y={r1} w={270} name="NORA" role="Ethan's partner" color="#fbefd2">
            <Nora x={1760} y={f(r1)} scale={S} expression="neutral" crossedArms />
          </Card>

          <Card x={190} y={r2} name="YOUNG ETHAN" role="age 7 · Ch 3" color="#e5ecfa">
            <YoungEthan x={190} y={f(r2) - 20} s={1.3} floor freeze={0} />
          </Card>
          <Card x={510} y={r2} name="LENA" role="the restaurant date" color="#efe6f7">
            <Lena x={510} y={f(r2)} scale={S} expression="happy" leftArm={20} rightArm={70} />
          </Card>
          <Card x={830} y={r2} name="MAYA" role="Story 04 cameo · Seen 3:14" color="#fde3da">
            <Maya x={830} y={f(r2)} scale={S} expression="worried" hold={<Phone x={0} y={0} s={0.9} />} />
          </Card>
          <Card x={1150} y={r2} name="SCIENTISTS" role="real people: photo or name tag" color="#e5ecfa">
            <DrWoman x={1080} y={f(r2)} scale={0.62} expression="happy" />
            <DrGrey x={1220} y={f(r2)} scale={0.62} expression="neutral" />
            <NameTag x={1150} y={f(r2) - 300} name="Shelley Carson" sub="Harvard · 2003" />
          </Card>
          <Card x={1470} y={r2} name="MORE SCIENTISTS" role="lab coats" color="#eae3f5">
            <DrMan x={1410} y={f(r2)} scale={0.62} expression="neutral" />
            <DrWoman2 x={1540} y={f(r2)} scale={0.62} expression="neutral" />
          </Card>
          <Card x={1760} y={r2} w={270} name="GUESTS + MACAQUE" role="party · Parma, 1992" color="#f7e2d6">
            <Guest x={1700} y={f(r2)} scale={0.5} n={0} />
            <Guest x={1770} y={f(r2)} scale={0.5} n={1} />
            <Macaque x={1840} y={f(r2)} s={0.75} reach={0.6} facing={-1} />
          </Card>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ---- 2. Ethan's outfits + expressions, and the close-up (fingers + thumb, neck shows)
const LOOKS: readonly { readonly label: string; readonly el: (x: number, y: number) => React.ReactNode }[] = [
  { label: "party", el: (x, y) => <Ethan x={x} y={y} scale={0.68} expression="happy" leftArm={14} rightArm={40} /> },
  { label: "doorway, coat", el: (x, y) => <Ethan x={x} y={y} scale={0.68} coat expression="neutral" leftArm={14} rightArm={14} /> },
  { label: "chest tight", el: (x, y) => <Ethan x={x} y={y} scale={0.68} expression="worried" sweat={2} leftArm={14} rightArm={14} /> },
  { label: "on the couch", el: (x, y) => <Ethan x={x} y={y} scale={0.68} sitting expression="worried" /> },
  { label: "night, in bed", el: (x, y) => <Ethan x={x} y={y} scale={0.68} pajamas expression="neutral" leftArm={14} rightArm={14} /> },
  { label: "calm (Ch 8)", el: (x, y) => <Ethan x={x} y={y} scale={0.68} expression="blissful" leftArm={20} rightArm={20} /> },
  { label: "phone", el: (x, y) => <Ethan x={x} y={y} scale={0.68} expression="neutral" hold={<Phone x={0} y={0} s={0.9} />} /> },
  { label: "arms crossed", el: (x, y) => <Ethan x={x} y={y} scale={0.68} expression="smug" crossedArms /> },
  { label: "shock", el: (x, y) => <Ethan x={x} y={y} scale={0.68} expression="shock" leftArm={60} rightArm={60} /> },
  { label: "age 7", el: (x, y) => <YoungEthan x={x} y={y} s={1.1} freeze={1} /> },
];
export const EthanSheet: React.FC = () => (
  <AbsoluteFill style={{ background: BG }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <text x={620} y={70} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={48} fill={INK} stroke="none">
          ETHAN · STORY 08 LOOK
        </text>
        {LOOKS.map((l, i) => {
          const x = 120 + (i % 5) * 230;
          const y = i < 5 ? 520 : 1000;
          return (
            <g key={l.label}>
              {l.el(x, y - 40)}
              <text x={x} y={y} textAnchor="middle" fontFamily={HAND_FONT} fontSize={26} fill={INK} stroke="none">
                {l.label}
              </text>
            </g>
          );
        })}
        <rect x={1240} y={120} width={620} height={900} rx={30} fill="#fff" />
        <defs>
          <clipPath id="aw-closeup">
            <rect x={1240} y={120} width={620} height={900} rx={30} />
          </clipPath>
        </defs>
        <g clipPath="url(#aw-closeup)">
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

// ---- 3. on-screen pieces: era badge, lab card, INSIDE panel, RADAR dial, sweep, target ring, the four doors
export const UiSheet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#f8f3e6" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <EraBadge text="2003 · HARVARD" />
          <LabCard x={640} y={160} n={1} badge="HARVARD 2003 · CARSON, PETERSON & HIGGINS" title="LOW LATENT INHIBITION" line="eminent achievers: ≈ 7× more likely low LI" accent={PAL.teal} w={1000} />
          <InsidePanel x={1420} y={60} outside="CALM" inside={0.78} beat={0.5} />
          <RadarDial x={260} y={600} v={1} lock={1} s={0.9} />
          <g>
            <circle cx={640} cy={600} r={150} fill="#163a2e" stroke={INK} strokeWidth={2.2} />
            <RadarSweep x={640} y={600} r={140} p={(f % 30) / 30} color="#7fe0b0" />
          </g>
          <g>
            <rect x={860} y={460} width={420} height={280} rx={20} fill="#f2a37a" stroke={INK} strokeWidth={2.2} />
            <TargetRing x={1070} y={580} r={90} p={1} spin={f * 0.6} label="MOUTH ONLY" />
          </g>
          <g transform="translate(1340 420) scale(0.62)">
            <rect x={0} y={0} width={900} height={560} rx={30} fill="#ffe1ef" stroke={INK} strokeWidth={3} />
            <FourDoors x={450} y={530} lit={[1, 1, 0.3, 0]} open={[0.5, 0, 0, 0]} s={0.6} />
          </g>
          <text x={260} y={820} textAnchor="middle" fontFamily={HAND_FONT} fontSize={26} fill={INK} stroke="none">
            RADAR dial · padlock (Ch 1)
          </text>
          <text x={640} y={820} textAnchor="middle" fontFamily={HAND_FONT} fontSize={26} fill={INK} stroke="none">
            radar sweep
          </text>
          <text x={1070} y={820} textAnchor="middle" fontFamily={HAND_FONT} fontSize={26} fill={INK} stroke="none">
            target ring on a photo
          </text>
          <text x={1620} y={820} textAnchor="middle" fontFamily={HAND_FONT} fontSize={26} fill={INK} stroke="none">
            the four doors (spine)
          </text>
          <text x={960} y={950} textAnchor="middle" fontFamily={HAND_FONT} fontSize={30} fill={PAL.navy} stroke="none">
            INSIDE panel: a needle from calm to alarm, never heart-rate numbers
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ---- 4. every set with its characters (one set per 15 frames). Wide sets are shown whole, scaled to fit the width.
const Wide: React.FC<{ readonly w: number; readonly label: string; readonly children: React.ReactNode }> = ({ w, label, children }) => {
  const k = 1920 / w;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#2d2f45" stroke="none" />
      <g transform={`translate(0 ${(1080 - 1080 * k) / 2}) scale(${k})`}>
        <svg x={0} y={0} width={w} height={1080} viewBox={`0 0 ${w} 1080`} overflow="hidden">
          {children}
        </svg>
      </g>
      <text x={960} y={(1080 - 1080 * k) / 2 - 24} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={PAL.paper} stroke="none">
        {label}
      </text>
    </g>
  );
};
const SET_VIEWS: Record<(typeof PLACES)[number], () => React.ReactNode> = {
  Party: () => (
    <Wide w={PARTY_W} label={`DINNER PARTY · wide set ${PARTY_W} px · hallway · couch · living room · kitchen`}>
      <Party steam={0.8}>
        <Ethan x={PARTY.door + 200} y={FEET} coat expression="neutral" leftArm={14} rightArm={30} />
        <Mark x={PARTY.door - 60} y={FEET} expression="happy" />
        <Sarah x={PARTY.couch - 140} y={FEET} sitting expression="worried" hold={<Phone x={0} y={0} s={0.9} />} />
        <Guest x={PARTY.window - 120} y={FEET} n={4} expression="neutral" />
        <Guest x={PARTY.window + 160} y={FEET} n={3} facing={-1} expression="neutral" />
        <Guest x={PARTY.snacks - 330} y={FEET} n={0} expression="happy" />
        <Guest x={PARTY.snacks + 330} y={FEET} n={1} facing={-1} expression="worried" />
        <Kevin x={PARTY.kitchen - 200} y={FEET} expression="happy" leftArm={15} rightArm={60} />
        <Guest x={PARTY.kitchen + 160} y={FEET} n={2} facing={-1} expression="happy" />
        <Guest x={PARTY.kitchen + 480} y={FEET} n={5} expression="neutral" />
      </Party>
    </Wide>
  ),
  HeadHQ: () => (
    <Wide w={HQ_W} label={`INSIDE ETHAN'S HEAD · wide set ${HQ_W} px · mail room · radar · four doors`}>
      <HeadHQ sweep={0.15} dots={[[30, 0.5], [80, 0.8], [140, 0.4], [210, 0.7], [300, 0.6]]} dial={1} lock={1} shred={0.2} lit={[1, 0.3, 0, 0]}>
        <Brain x={HQ.desk} y={HQ.upstairsFloor} scale={0.9} mood="worried" leftArm={40} rightArm={70} />
        <Brain x={HQ.radar.x + 420} y={FEET} scale={1} mood="scared" leftArm={20} rightArm={110} />
        <BrainGear x={HQ.radar.x + 420} y={FEET} scale={1} kit="headset" />
      </HeadHQ>
    </Wide>
  ),
  Office: () => (
    <Wide w={OFFICE_W} label={`OPEN-PLAN OFFICE · wide set ${OFFICE_W} px`}>
      <Office lines={1} clock="12:00">
        <Ethan x={OFFICE.ethan - 120} y={FEET} sitting expression="worried" />
        <Guest x={OFFICE.coworker - 120} y={FEET} n={3} sitting expression="angry" />
        <Guest x={OFFICE.corridor} y={FEET} n={1} expression="neutral" walkPhase={0.6} />
        <Guest x={OFFICE.boss + 60} y={FEET} n={5} sitting expression="neutral" />
      </Office>
    </Wide>
  ),
  Restaurant: () => (
    <Wide w={REST_W} label={`RESTAURANT · wide set ${REST_W} px · the crouton is six tables away`}>
      <Restaurant steam={0.8}>
        <Ethan x={REST.date - 200} y={FEET} sitting expression="worried" />
        <Lena x={REST.date + 200} y={FEET} sitting facing={-1} expression="happy" />
        <Guest x={1220 - 190} y={FEET} n={2} sitting expression="happy" />
        <Guest x={REST.crouton + 190} y={FEET} n={3} sitting facing={-1} expression="neutral" />
      </Restaurant>
    </Wide>
  ),
  HomeKitchen: () => (
    <HomeKitchen>
      <Nora x={HOME.toaster - 420} y={FEET} expression="angry" crossedArms />
      <Ethan x={600} y={FEET} expression="worried" leftArm={14} rightArm={50} />
      <EraBadge text="HOME · SATURDAY" />
    </HomeKitchen>
  ),
  ChildHouse: () => (
    <ChildHouse keyTurn={0.6} rings={0.4}>
      <YoungEthan x={HOUSE.kidX} y={HOUSE.upFloor} s={1.15} floor freeze={1} />
      <EraBadge text="AGE 7" />
    </ChildHouse>
  ),
  LabListen: () => (
    <Lab mode="listen">
      <Guest x={LAB.left - 120} y={FEET} n={4} sitting expression="neutral" />
      <Headphones hx={LAB.left - 120 + 1.5 * 0} hy={FEET + 70 * 1.5 - 318 * 1.5} r={44 * 1.5} />
      <Ethan x={LAB.right - 120} y={FEET} sitting expression="happy" />
      <Headphones hx={LAB.right - 120} hy={FEET + 70 * 1.5 - 318 * 1.5} r={44 * 1.5} c={PAL.coral} />
      <EraBadge text="2003 · HARVARD LAB" />
    </Lab>
  ),
  LabMonkey: () => (
    <Lab mode="monkey" spike={1}>
      <Macaque x={LAB.chair} y={FEET - 330} s={1.1} reach={0.7} />
      <DrMan x={LAB.chair + 330} y={FEET} facing={-1} expression="happy" leftArm={20} rightArm={60} />
      <NameTag x={LAB.chair + 330} y={300} name="Giacomo Rizzolatti" sub="Parma · 1992" />
      <EraBadge text="1992 · PARMA, ITALY" />
    </Lab>
  ),
  LabEeg: () => (
    <Lab mode="ice" second={0.8}>
      <Guest x={LAB.chair + 10} y={FEET} n={1} sitting expression="worried" />
      <EegCap hx={LAB.chair + 10} hy={FEET + 70 * 1.5 - 318 * 1.5} r={44 * 1.5} />
      <EraBadge text="1993 · COLORADO" />
    </Lab>
  ),
  ScannerRoom: () => (
    <ScannerRoom
      screen={
        <g stroke={INK} strokeWidth={2.2}>
          <circle cx={210} cy={120} r={70} fill={PAL.sand} />
          <circle cx={186} cy={110} r={6} fill={INK} stroke="none" />
          <circle cx={234} cy={110} r={6} fill={INK} stroke="none" />
          <path d="M 180 156 Q 210 140 240 156" fill="none" />
          <path d="M 176 92 L 198 100 M 244 92 L 222 100" />
        </g>
      }
    >
      <DrWoman x={SCAN.screen + 330} y={FEET} facing={-1} expression="neutral" leftArm={20} rightArm={40} />
      <NameTag x={SCAN.screen + 330} y={300} name="Bianca Acevedo" sub="Stony Brook · 2014" />
      <EraBadge text="2014 · STONY BROOK" />
    </ScannerRoom>
  ),
  Bedroom: () => (
    <Bedroom time="10:30">
      <Ethan x={BEDROOM.bed + 120} y={FEET - 20} pajamas sitting expression="worried" />
      <EraBadge text="10:30 PM" />
    </Bedroom>
  ),
  Park: () => (
    <Park dusk>
      <Ethan x={1180} y={FEET} expression="blissful" walkPhase={0.8} />
      <EraBadge text="2008 · ANN ARBOR" />
    </Park>
  ),
  SkitSet: () => (
    <SkitSet>
      <Ethan x={700} y={FEET} expression="neutral" leftArm={10} rightArm={40} />
      <Brain x={1240} y={FEET} scale={1.1} mood="worried" leftArm={30} rightArm={100} />
      <BrainGear x={1240} y={FEET} scale={1.1} kit="headset" />
    </SkitSet>
  ),
};
export const SetsSheet: React.FC = () => {
  const f = useCurrentFrame();
  const name = PLACES[Math.min(PLACES.length - 1, Math.floor(f / 15))];
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
          {SET_VIEWS[name]()}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const Root: React.FC = () => (
  <>
    <Composition id="AW-Cast" component={CastSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="AW-Ethan" component={EthanSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="AW-UI" component={UiSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="AW-Sets" component={SetsSheet} durationInFrames={PLACES.length * 15} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Root);
