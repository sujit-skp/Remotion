// Story 06 look sheets, for the user's approval before the build (from BazingaReality/):
//   npx remotion bundle src/BrainFreeze/castSheet.tsx --out-dir=<tmp>
//   npx remotion still <tmp> BF-Cast  "Stories/06 WhyBrainFreezes/media/images/preview/cast-sheet.png" --frame=15
//   npx remotion still <tmp> BF-Poses "Stories/06 WhyBrainFreezes/media/images/preview/poses.png" --frame=15
//   scripts/stills.cjs <tmp> BF-Sets <out> 0.5 1.5 … (one per set)
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { HAND_FONT, INK, TITLE_FONT, WHITE } from "../ExtremeWealth/lib/theme";
import { Brain, Hand, DrOld, DrWoman, DrYoung, Ethan, Mike, NameTag, PAL, Parent, Rachel, Pup, Sam, Sarah, toonHand, TribeMan, TribeWoman, YoungEthan } from "./lib/cast";
import {
  BAR,
  Banner,
  Blueprint,
  BrainHelmet,
  BrainShades,
  Cake,
  ChildKitchen,
  Clipboard,
  CONSOLE,
  ControlRoom,
  COUNTER,
  Crossbar,
  Dashboard,

  GiftBox,
  KID_TABLE,
  Kitchen,
  Label,
  LivingRoom,
  MeetingRoom,
  Meteor,
  Office,
  PLACES,
  Racket,
  Savanna,
  SelfMap,
  Shield,
  SOFA,
  SpotCone,
  StudyCard,
  StudyRoom,
  SwannLab,
  SWANN_DESK,
  SwitchPanel,
  Trophy,
} from "./lib/places";
import { Bubble, EyeView } from "./lib/props";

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

const S = 0.8;
export const CastSheet: React.FC = () => {
  const r1 = 470;
  const r2 = 1000;
  const f = (r: number) => r - 66;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg, #cfeee0 0%, #fff1d0 50%, #f9d9cf 100%)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <Card x={240} y={r1} name="ETHAN" role="the lead (Stories 04–05)" color="#d6e4ff">
          <Ethan x={240} y={f(r1)} scale={S} expression="worried" blush={1} sweat={2} leftArm={40} rightArm={40} />
        </Card>
        <Card x={600} y={r1} name="BRAIN" role="Ethan's control room" color="#ffd6f0">
          <Brain x={600} y={f(r1)} scale={0.9} mood="scared" leftArm={20} rightArm={20} />
          <g transform={`translate(${600 - 60} ${f(r1) - 15})`}><Shield s={0.7} text="IT'S A TRAP!" /></g>
        </Card>
        <Card x={960} y={r1} name="RACHEL" role="Ethan's boss" color="#efe3ff">
          <Rachel x={960} y={f(r1)} scale={S} expression="happy" leftArm={15} rightArm={60} />
          {(() => {
            const h = toonHand(960, f(r1), S, 1, 60, true);
            return <Trophy x={h.x + 4} y={h.y + 4} s={0.7} />;
          })()}
        </Card>
        <Card x={1320} y={r1} name="SAM" role="Ethan's friend" color="#d8f5d0">
          <Sam x={1320} y={f(r1)} scale={S} expression="happy" leftArm={20} rightArm={20} />
        </Card>
        <Card x={1680} y={r1} name="SARAH + MIKE" role="coworkers" color="#ffe8c2">
          <Sarah x={1610} y={f(r1)} scale={0.66} expression="happy" />
          <Mike x={1750} y={f(r1)} scale={0.66} expression="happy" />
        </Card>

        <Card x={240} y={r2} name="SCIENTISTS" role="plain figures + name tags" color="#efe3ff">
          <DrOld x={150} y={f(r2)} scale={0.56} expression="happy" />
          <DrWoman x={240} y={f(r2)} scale={0.56} expression="happy" />
          <DrYoung x={330} y={f(r2)} scale={0.56} expression="neutral" />
          <NameTag x={240} y={r2 - 360} name="SWANN" font={HAND_FONT} />
        </Card>
        <Card x={600} y={r2} name="YOUNG ETHAN" role="age 9, flashback" color="#fff3b0">
          <YoungEthan x={600} y={f(r2)} scale={0.95} expression="worried" />
        </Card>
        <Card x={960} y={r2} name="PARENT" role="flashback" color="#fde2c8">
          <Parent x={960} y={f(r2)} scale={S} expression="neutral" leftArm={15} rightArm={40} />
        </Card>
        <Card x={1320} y={r2} name="THE TRIBE" role="ancestors (savanna)" color="#e6f2c8">
          <TribeMan x={1250} y={f(r2)} scale={0.62} tone={0} />
          <TribeWoman x={1390} y={f(r2)} scale={0.62} tone={1} />
        </Card>
        <Card x={1680} y={r2} name="PUP" role="appeasement demo" color="#fff0dc">
          <Pup x={1690} y={f(r2) - 190} scale={0.8} />
          <Pup x={1690} y={f(r2)} scale={0.8} roll={1} />
        </Card>
      </svg>
    </AbsoluteFill>
  );
};

// Ethan's + the Brain's range: the poses this film needs.
export const Poses: React.FC = () => {
  const y = 860;
  const xs = [170, 430, 690, 950, 1190, 1510, 1780];
  const labels = ["praised", "deflecting", "slumped", "shrinking", "calm accept", "brain: shield", "brain: cool"];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg, #d7eef0 0%, #fff1d0 100%)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <text x={960} y={110} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={64} fill={INK}>
          ETHAN + BRAIN — POSES
        </text>
        <Ethan x={xs[0]} y={y} scale={1.35} expression="shock" leftArm={10} rightArm={10} />
        <Ethan x={xs[1]} y={y} scale={1.35} expression="worried" blush={1} sweat={2} leftArm={45} rightArm={55} />
        <g stroke={INK} strokeWidth={2.2}>
          <rect x={xs[2] - 50} y={y - 150} width={170} height={30} rx={10} fill={PAL.wood} />
          <path d={`M ${xs[2] - 36} ${y - 120} L ${xs[2] - 36} ${y} M ${xs[2] + 70} ${y - 120} L ${xs[2] + 70} ${y}`} strokeWidth={7} stroke={PAL.woodDark} />
        </g>
        <Ethan x={xs[2]} y={y} scale={1.35} expression="sad" sitting />
        <Ethan x={xs[3]} y={y} scale={1.35 * 0.85} expression="worried" blush={0.8} leftArm={10} rightArm={25} />
        <Ethan x={xs[4]} y={y} scale={1.35} expression="happy" leftArm={20} rightArm={60} />
        {(() => {
          const h = toonHand(xs[4], y, 1.35, 1, 60);
          return <Trophy x={h.x + 4} y={h.y + 4} s={0.8} label="" />;
        })()}
        <Brain x={xs[5]} y={y} scale={0.8} mood="scared" leftArm={20} rightArm={20} />
        <g transform={`translate(${xs[5] - 50} ${y - 20})`}><Shield s={0.75} text="IT'S A TRAP!" /></g>
        <Brain x={xs[6]} y={y} scale={0.8} mood="happy" leftArm={20} rightArm={150} />
        <g transform={`translate(${xs[6]} ${y}) scale(0.8)`}>
          <BrainShades />
        </g>
        {labels.map((l, i) => (
          <text key={l} x={xs[i]} y={y + 70} textAnchor="middle" fontFamily={HAND_FONT} fontSize={32} fill={INK}>
            {l}
          </text>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

const SCENES: React.ReactNode[] = [
  <Office key="office">
    <Ethan x={1060} y={905} scale={1.45} expression="worried" blush={0.8} sweat={1} leftArm={105} rightArm={65} />
    <Rachel x={1500} y={905} scale={1.45} expression="happy" facing={-1} leftArm={60} rightArm={15} />
    {(() => {
      const h = toonHand(1500, 905, 1.45, -1, 60, true);
      return <Trophy x={h.x - 6} y={h.y + 6} s={1.0} />;
    })()}
    <Bubble x={1500} y={300} text="AMAZING JOB!" tx={1470} ty={380} />
  </Office>,
  <ControlRoom key="cr" view={<EyeView />} alarm={1} pressed={1} map={<SelfMap x={1240} y={420} value={5} />}>
    <Brain x={CONSOLE.x + 560} y={905} scale={1.15} mood="scared" leftArm={150} rightArm={20} />
    <g transform={`translate(${CONSOLE.x + 490} ${905 + 10})`}><Shield s={1.0} text="IT'S A TRAP!" /></g>
  </ControlRoom>,
  <SwannLab key="swann">
    <DrOld x={SWANN_DESK.x + 470} y={905} scale={1.35} expression="neutral" facing={-1} leftArm={50} />
    <Banner x={620} y={170} text="1980s–90s · UT AUSTIN" />
    <StudyCard x={620} y={250} badge="WILLIAM SWANN" title="SELF-VERIFICATION" line="being right > feeling good" w={760} />
  </SwannLab>,
  <Kitchen key="kitchen" bite>
    <Sam x={COUNTER.x + 330} y={905} scale={1.4} expression="happy" facing={1} leftArm={15} rightArm={130} />
    <Crossbar x1={BAR.x1} x2={BAR.x2} level={0.85} text="LEVEL 99: MASTER BAKER" />
    <Ethan x={(BAR.x1 + BAR.x2) / 2} y={905} scale={1.4} expression="worried" facing={-1} badge={false} />
    <Bubble x={COUNTER.x + 330} y={250} text="BEST CAKE EVER!" tx={COUNTER.x + 330} ty={330} />
  </Kitchen>,
  <StudyRoom key="study">
    <Sam x={SOFA.seats[0]} y={905} scale={1.25} sitting expression="happy" facing={1} />
    <Sarah x={SOFA.seats[1]} y={905} scale={1.25} sitting expression="happy" facing={-1} />
    <StudyCard x={960} y={60} badge="2017 · UNIV. OF WATERLOO" title="KILLE, EIBACH, WOOD & HOLMES" w={900} />
    <DrWoman x={1720} y={905} scale={1.25} expression="happy" facing={-1} />
  </StudyRoom>,
  <MeetingRoom key="meet" dim={0.6} spot={<SpotCone x={960} top={-20} w={180} />}>
    <Sarah x={600} y={905} scale={1.35} expression="happy" leftArm={60} rightArm={60} />
    <Ethan x={960} y={905} scale={1.35} expression="worried" blush={1} leftArm={20} rightArm={20} />
    <Mike x={1320} y={905} scale={1.35} expression="happy" leftArm={60} rightArm={60} />
    <Rachel x={1700} y={905} scale={1.35} expression="happy" facing={-1} leftArm={60} rightArm={60} />
  </MeetingRoom>,
  <Savanna key="sav" beam={1} beamX={700}>
    <TribeMan x={300} y={905} scale={1.2} tone={0} facing={1} />
    <TribeWoman x={480} y={905} scale={1.2} tone={1} facing={1} />
    <TribeMan x={700} y={905} scale={1.25} tone={1} facing={1} expression="worried" />
    <TribeMan x={1220} y={905} scale={1.35} tone={2} facing={-1} expression="angry" />
    <TribeWoman x={1420} y={905} scale={1.2} tone={0} facing={-1} />
  </Savanna>,
  <ChildKitchen key="ck">
    <YoungEthan x={KID_TABLE.x - 120} y={905} scale={1.25} expression="worried" rightArm={140} rightItem={<rect x={-40} y={-80} width={80} height={60} rx={4} fill={PAL.paper} stroke={INK} strokeWidth={2} />} />
    <Parent x={KID_TABLE.x + 420} y={905} scale={1.45} expression="neutral" facing={-1} leftArm={40} />
    <Bubble x={KID_TABLE.x + 420} y={260} text="SO SMART..." tx={KID_TABLE.x + 400} ty={340} />
  </ChildKitchen>,
  <LivingRoom key="lr">
    <Ethan x={760} y={905} scale={1.45} expression="neutral" badge={false} leftArm={20} rightArm={20} />
    <Sam x={1300} y={905} scale={1.45} expression="happy" facing={-1} leftArm={50} rightArm={15} />
    <GiftBox x={1128} y={668} s={1} label="I SEE YOUR EFFORT" />
  </LivingRoom>,
  <Blueprint key="bp">
    <Label x={960} y={190} text="THE FOUR SWITCHES" size={60} color={PAL.paper} />
    <SwitchPanel x={960} y={300} states={[0, 0, 0, 0]} />
  </Blueprint>,
  <Dashboard key="dash">
    <Label x={960} y={140} text="SWITCH IT OFF" size={72} color={PAL.navy} />
    {["THE 2-SECOND PAUSE", "THE BRIDGE STATEMENT", "ABSORB, THEN SHARE"].map((t, i) => (
      <g key={t}>
        <rect x={150 + i * 560} y={240} width={500} height={560} rx={30} fill={PAL.paper} stroke={INK} strokeWidth={2.2} />
        <circle cx={400 + i * 560} cy={330} r={46} fill={[PAL.teal, PAL.blue, PAL.orange][i]} stroke={INK} strokeWidth={2.2} />
        <Label x={400 + i * 560} y={348} text={`${i + 1}`} size={50} color={PAL.paper} />
        <Label x={400 + i * 560} y={460} text={t} size={34} color={PAL.navy} />
      </g>
    ))}
  </Dashboard>,
  <Dashboard key="props">
    <Label x={960} y={120} text="PROPS" size={64} color={PAL.navy} />
    <Trophy x={220} y={480} s={1.6} />
    <Cake x={520} y={470} s={1.1} />
    <GiftBox x={800} y={470} s={1.3} label="APPRECIATION" />
    <g transform="translate(1110 470)"><Shield s={1.1} text="IT'S A TRAP!" /></g>
    <g transform="translate(1400 480)"><Racket s={1.2} rot={-15} /></g>
    <g transform="translate(1640 480)"><Clipboard s={1.4} /></g>
    <Meteor x={360} y={800} s={1.1} />
    <SelfMap x={640} y={600} value={5} />
    <g transform="translate(1400 1000) scale(0.9)"><BrainHelmet /></g>
    <Brain x={1400} y={1000} scale={0.9} mood="worried" />
    <g transform="translate(1400 1000) scale(0.9)"><BrainHelmet /></g>
  </Dashboard>,
];
const NAMES = [...PLACES, "PROPS"];

export const SetSheet: React.FC = () => {
  const f = useCurrentFrame();
  const i = Math.min(SCENES.length - 1, Math.floor(f / 30));
  return (
    <AbsoluteFill style={{ background: "#cfeee0" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        {SCENES[i]}
        <rect x={24} y={1010} width={620} height={52} rx={14} fill={WHITE} stroke={INK} strokeWidth={2.2} />
        <text x={334} y={1048} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={INK}>
          {`${i + 1}. ${NAMES[i]}`}
        </text>
      </svg>
    </AbsoluteFill>
  );
};

// Close-up check: hands at big size, and every woman's hair (the neck must show).
export const CloseUps: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(135deg, #d7eef0 0%, #fff1d0 100%)" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <Hand x={200} y={140} dir={0} side={1} k={11} sw={2.2} />
      <Hand x={520} y={140} dir={0} side={-1} k={11} sw={2.2} />
      <Hand x={820} y={180} dir={60} side={1} k={8} sw={2.2} />
      <Sarah x={1120} y={1250} scale={2.4} expression="happy" />
      <TribeWoman x={1420} y={1250} scale={2.4} tone={0} />
      <TribeWoman x={1720} y={1250} scale={2.4} tone={1} />
      <Ethan x={260} y={1700} scale={3.2} expression="happy" leftArm={30} rightArm={30} />
      <Rachel x={720} y={1520} scale={2.6} expression="happy" leftArm={20} rightArm={60} />
    </svg>
  </AbsoluteFill>
);

const Preview: React.FC = () => (
  <>
    <Composition id="BF-Cast" component={CastSheet} width={1920} height={1080} fps={30} durationInFrames={30} />
    <Composition id="BF-Poses" component={Poses} width={1920} height={1080} fps={30} durationInFrames={30} />
    <Composition id="BF-Close" component={CloseUps} width={1920} height={1080} fps={30} durationInFrames={30} />
    <Composition id="BF-Sets" component={SetSheet} width={1920} height={1080} fps={30} durationInFrames={30 * SCENES.length} />
  </>
);

registerRoot(Preview);
