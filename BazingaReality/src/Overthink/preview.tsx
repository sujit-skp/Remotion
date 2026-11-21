// Story 12 look sheets, for the user's approval (the one approval stop). Stills only, from BazingaReality/:
//   npx remotion bundle src/Overthink/preview.tsx --out-dir=<tmp>
//   npx remotion still <tmp> OT-Cast "Stories/12 …/media/images/preview/cast-sheet.png" --frame=15
//   OT-Close (Noah close-up: hands + neck), OT-Sets: one view per 10 frames (stills at frames 5, 15, 25, …).
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Host } from "../core";
import { Dana, DrMan, DrWoman, Guard, HeartGuy, LoopBrain, LoopGear, NameTag, Noah, PAL, Person, Raichle, SusanNH, Wegner, WhiteBear } from "./lib/cast";
import { BAY, BAYS_W, DanaOffice, FLAT, FLAT_W, Flat, HEAD, HEAD_W, Headroom, LAB, LAB_W, LabBays, MindLab, OFFICE, OFFICE_W, ParkRoad, WALK_W, WHEEL } from "./lib/sets";
import { Txt } from "./lib/ui";
import { CamKey, SafeShot } from "./lib/view";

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

const BG = "linear-gradient(135deg, #e7e2fb 0%, #fff7dc 50%, #dff1e7 100%)";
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
      <Card x={170} y={r1} name="NOAH" role="you · new lead" color="#dce6fa">
        <Noah x={170} y={f(r1)} scale={S} expression="happy" leftArm={20} rightArm={40} />
      </Card>
      <Card x={490} y={r1} name="NOAH, 2 AM" role="night outfit · tired" color="#e7e0f7">
        <Noah x={490} y={f(r1)} scale={S} outfit="night" tired={0.8} expression="worried" leftArm={14} rightArm={24} />
      </Card>
      <Card x={810} y={r1} name="LOOP" role="his brain · runs the wheel" color="#f3e3f7">
        <LoopBrain x={810} y={f(r1) - 30} scale={0.8} mood="worried" leftArm={30} rightArm={50} />
        <LoopGear x={810} y={f(r1) - 30} scale={0.8} kit="hardhat" />
      </Card>
      <Card x={1130} y={r1} name="TRUMP" role="your host" color="#fff1c9">
        <Host x={1130} y={f(r1)} scale={0.56} pose="rest" mood="happy" />
      </Card>
      <Card x={1450} y={r1} name="DANA" role="his boss" color="#fbe0e6">
        <Dana x={1450} y={f(r1)} scale={S} expression="happy" leftArm={14} rightArm={30} />
      </Card>
      <Card x={1760} y={r1} w={280} name="THE GUARD" role="checks for the thought" color="#dfe7f3">
        <Guard x={1760} y={f(r1)} scale={S} expression="neutral" leftArm={14} rightArm={50} />
      </Card>

      <Card x={170} y={r2} name="D. WEGNER" role="white bear studies" color="#efe6da">
        <Wegner x={170} y={f(r2)} scale={S} expression="happy" leftArm={14} rightArm={24} />
      </Card>
      <Card x={490} y={r2} name="S. NOLEN-HOEKSEMA" role="rumination research" w={320} color="#e3f0e6">
        <SusanNH x={490} y={f(r2)} scale={S} expression="happy" leftArm={14} rightArm={24} />
      </Card>
      <Card x={810} y={r2} name="M. RAICHLE" role="default mode network" color="#e6e9f0">
        <Raichle x={810} y={f(r2)} scale={S} expression="neutral" leftArm={14} rightArm={24} />
      </Card>
      <Card x={1130} y={r2} name="SCIENTISTS" role="name tag each" color="#eae3f5">
        <DrMan x={1070} y={f(r2)} scale={0.6} expression="happy" />
        <DrWoman x={1190} y={f(r2)} scale={0.6} expression="neutral" />
      </Card>
      <Card x={1450} y={r2} name="VOLUNTEERS" role="every hair different" color="#fdf0d8">
        {[0, 1, 2, 3].map((n) => (
          <Person key={n} n={n} x={1360 + n * 60} y={f(r2)} scale={0.5} expression="happy" />
        ))}
      </Card>
      <Card x={1760} y={r2} w={280} name="BEAR + HEART" role="the metaphors" color="#e0f1f6">
        <WhiteBear x={1700} y={f(r2)} s={0.8} wave={0.6} />
        <HeartGuy x={1830} y={f(r2) - 10} s={0.62} />
      </Card>
      <text x={960} y={50} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={INK} stroke="none">
        STORY 12 · WHAT OVERTHINKING DOES TO YOUR BRAIN · CAST
      </text>
    </Sheet>
  );
};

// ---- 2. close-up: hands (palm + 4 fingers + thumb) and neck
export const CloseSheet: React.FC = () => (
  <Sheet>
    <Noah x={560} y={1560} scale={3.3} expression="worried" leftArm={70} rightArm={135} tired={0.6} />
    <Dana x={1420} y={1560} scale={3.3} expression="happy" leftArm={120} rightArm={60} />
    <text x={960} y={60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={INK} stroke="none">
      CLOSE-UP CHECK · necks visible · hands with fingers + thumb
    </text>
  </Sheet>
);

// ---- 3. the sets, one view each (with the characters for scale)
type View = { readonly name: string; readonly w: number; readonly fx: number; readonly z?: number; readonly draw: React.FC };
const V = (name: string, w: number, fx: number, draw: React.FC, z = 1): View => ({ name, w, fx, draw, z });
const FlatLiving: React.FC = () => (
  <Flat hour="evening" clock="10:47">
    <Noah x={FLAT.sofa - 80} y={905} scale={1.5} sitting hold={<rect x={-14} y={-24} width={28} height={48} rx={5} fill={PAL.navy} stroke={INK} strokeWidth={1.4} />} expression="worried" />
    <Host x={FLAT.livWin + 200} y={905} scale={0.68} pose="rest" mood="thinking" />
  </Flat>
);
const FlatBed: React.FC = () => (
  <Flat hour="night" clock="1:55">
    <Noah x={FLAT.bed + 60} y={905} scale={1.5} outfit="night" tired={0.7} expression="worried" leftArm={10} rightArm={14} />
  </Flat>
);
const FlatKitchen: React.FC = () => (
  <Flat hour="dawn" clock="5:30">
    <Noah x={FLAT.chairL + 10} y={905} scale={1.5} outfit="night" tired={0.9} sitting expression="neutral" />
    <Host x={FLAT.table + 520} y={905} scale={0.68} pose="rest" mood="happy" />
  </Flat>
);
const HeadA: React.FC = () => (
  <Headroom wheel={18}>
    <LoopBrain x={HEAD.projector + 330} y={905} scale={0.9} mood="worried" leftArm={20} rightArm={70} />
    <Txt x={1250} y={380} t="Can we talk tomorrow?" size={52} color={PAL.navy} />
  </Headroom>
);
const HeadB: React.FC = () => (
  <Headroom wheel={40} drawers={[0.2, 0.8, 0, 0.5]}>
    <LoopBrain x={WHEEL.x} y={WHEEL.y + WHEEL.r - 14} scale={0.75} mood="shock" leftArm={60} rightArm={60} walkPhase={2} />
    <Guard x={HEAD.cabinet + 330} y={905} scale={1.1} expression="neutral" rightArm={60} />
  </Headroom>
);
const LabA: React.FC = () => (
  <MindLab>
    <Host x={LAB.hostL} y={905} scale={0.7} pose="free" leftArm={20} rightArm={120} pointer="point" mood="happy" />
    <Txt x={LAB.board} y={420} t="46.9 %" size={150} color={PAL.mustard} />
    <Txt x={LAB.board} y={520} t="of the time, minds elsewhere" size={46} color={PAL.paper} />
  </MindLab>
);
const LabB: React.FC = () => (
  <MindLab>
    <Host x={LAB.frame - 560} y={905} scale={0.7} pose="rest" mood="thinking" />
    <Person n={4} x={LAB.scanner - 120} y={905} scale={1.4} expression="neutral" />
  </MindLab>
);
const Bays: React.FC = () => (
  <LabBays>
    <Wegner x={BAY(0) - 300} y={905} scale={1.4} expression="happy" />
    <NameTag x={BAY(0) - 300} y={300} name="DANIEL WEGNER" sub="1987" />
    <Person n={1} x={BAY(0) + 250} y={905} scale={1.4} sitting expression="worried" />
    <WhiteBear x={BAY(0) + 560} y={905} s={1.2} wave={0.8} />
  </LabBays>
);
const Office: React.FC = () => (
  <DanaOffice>
    <Dana x={OFFICE.dana} y={905} scale={1.5} sitting expression="happy" rightArm={40} />
    <Noah x={OFFICE.desk - 620} y={905} scale={1.5} expression="shock" hold={<rect x={-16} y={-14} width={32} height={34} rx={6} fill={PAL.paper} stroke={INK} strokeWidth={1.4} />} />
  </DanaOffice>
);
const Walk: React.FC = () => (
  <ParkRoad drive={2}>
    <Person n={5} x={900} y={880} scale={1.3} expression="happy" walkPhase={1} />
    <Person n={6} x={2500} y={905} scale={1.3} expression="worried" walkPhase={2} />
  </ParkRoad>
);
const VIEWS: readonly View[] = [
  V("FLAT · living room, 10:47 PM", FLAT_W, 900, FlatLiving),
  V("FLAT · bedroom, 1:55 AM", FLAT_W, 2700, FlatBed),
  V("FLAT · kitchen, 5:30 AM", FLAT_W, 4500, FlatKitchen),
  V("HEAD ROOM · projector", HEAD_W, 960, HeadA),
  V("HEAD ROOM · wheel + cabinet", HEAD_W, 3300, HeadB, 0.85),
  V("MIND LAB · the board", LAB_W, 960, LabA),
  V("MIND LAB · frame + scanner", LAB_W, 3000, LabB),
  V("LAB BAYS · bay 1 (white bear)", BAYS_W, 900, Bays),
  V("DANA'S OFFICE · 9 AM", OFFICE_W, 2100, Office),
  V("PARK vs ROAD · Bratman 2015", WALK_W, 1800, Walk, 0.6),
];
export const SetsSheet: React.FC = () => {
  const frame = useCurrentFrame();
  const v = VIEWS[Math.min(VIEWS.length - 1, Math.floor(frame / 10))];
  const z = v.z ?? 1;
  const keys: readonly CamKey[] = [[0, z, v.fx, 540]];
  const D = v.draw;
  return (
    <AbsoluteFill style={{ background: "#1b1b1b" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
          {z >= 1 ? (
            <SafeShot now={0} keys={keys} worldW={v.w}>
              <D />
            </SafeShot>
          ) : (
            <g transform={`translate(${960 - v.fx * z} ${540 - 540 * z}) scale(${z})`}>
              <D />
            </g>
          )}
        </g>
        <rect x={20} y={20} width={v.name.length * 19 + 50} height={60} rx={14} fill={PAL.paper} stroke={INK} strokeWidth={2.2} opacity={0.92} />
        <Txt x={45} y={62} t={v.name} size={32} anchor="start" />
      </svg>
    </AbsoluteFill>
  );
};

const Root: React.FC = () => (
  <>
    <Composition id="OT-Cast" component={CastSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="OT-Close" component={CloseSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="OT-Sets" component={SetsSheet} durationInFrames={VIEWS.length * 10} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Root);
