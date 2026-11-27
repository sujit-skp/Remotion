// Story 14 look sheets (cast + close-up + one view per set). Stills only, from BazingaReality/:
//   npx remotion bundle src/SelfControl/preview.tsx --out-dir=<tmp>
//   npx remotion still <tmp> SC-Cast "Stories/14 …/media/images/preview/cast-sheet.png" --frame=15
//   SC-Close (Lena close-up: neck, hands, glasses, collar, boots), SC-Sets: one view per 10 frames (frames 5, 15, 25 …).
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Host } from "../core";
import { Counsel, Kid, Lena, Mouse, NameTag, PAL, Person, Scientist } from "./lib/cast";
import { Battery, Coin, Cookies, Dominoes, FieldRings, GiantPhone, Marshmallow, PullLines, Radishes, RailSwitch, Scale, SmallPhone, Timer, Voucher, Wave, WillGauge, BrickTower, Magnifier, Surfboard } from "./lib/props";
import {
  APT, APT_W, Apartment, BEACH_W, BOARD, BRAIN_W, Beach, Brainscape, CASINO, CASINO_W, COR_W, Casino, Corridor, DOORS, FAC_W, Factory, LAB, LAB_TOP, LAB_W, LAWS, Lab, PARK_W, Park,
  SEA_Y, STATIONS, STREET, STREET_W, Street, WORK, WORK_W, Workshop,
} from "./lib/sets";
import { Txt } from "./lib/ui";
import { CamKey, SafeShot } from "./lib/view";

const INK = PAL.ink;

const Card: React.FC<{ readonly x: number; readonly y: number; readonly name: string; readonly role: string; readonly color: string; readonly w?: number; readonly children: React.ReactNode }> = ({ x, y, name, role, color, w = 250, children }) => (
  <g>
    <rect x={x - w / 2} y={y - 420} width={w} height={480} rx={26} fill={color} stroke={INK} strokeWidth={2.2} />
    {children}
    <text x={x} y={y + 2} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill={INK} stroke="none">
      {name}
    </text>
    <text x={x} y={y + 36} textAnchor="middle" fontFamily={HAND_FONT} fontSize={22} fill={INK} stroke="none">
      {role}
    </text>
  </g>
);

const BGG = "linear-gradient(135deg, #e9f1ff 0%, #fff7dc 50%, #f9e1ea 100%)";
const Sheet: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: BGG }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {children}
      </g>
    </svg>
  </AbsoluteFill>
);

/** Lena leaning back against the pull (feet at x, y). */
const Straining: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly lean?: number }> = ({ x, y, s = 1.1, lean = -14 }) => (
  <g transform={`rotate(${lean} ${x} ${y})`}>
    <Lena x={x} y={y} scale={s} expression="shock" leftArm={150} rightArm={150} sweat={2} facing={-1} />
  </g>
);

export const CastSheet: React.FC = () => {
  const frame = useCurrentFrame();
  const now = frame / 30;
  return (
    <Sheet>
      <Txt x={960} y={70} t="STORY 14 · PSYCHOLOGY OF SELF-CONTROL · CAST" size={44} color={PAL.navy} />
      <Card x={190} y={560} name="LENA" role="'you' · steel boots" color="#fbe3ec">
        <Lena x={190} y={500} scale={1.0} expression="neutral" />
      </Card>
      <Card x={460} y={560} name="LENA" role="the pull" color="#e6f4ff">
        <Straining x={480} y={500} s={0.95} />
      </Card>
      <Card x={730} y={560} name="LENA" role="seated · sneakers" color="#fff1d6">
        <g stroke={INK} strokeWidth={2.2}>
          <rect x={620} y={500 - 98} width={150} height={16} rx={5} fill="#4a4e69" />
          <rect x={620} y={500 - 82} width={14} height={82} fill="#4a4e69" />
        </g>
        <Lena x={690} y={500} scale={1.0} sitting expression="happy" boots="sneakers" />
      </Card>
      <Card x={1000} y={560} name="COUNSEL" role="the defense attorney" color="#ece6f8">
        <Counsel x={1000} y={500} scale={1.0} rightArm={60} />
      </Card>
      <Card x={1270} y={560} name="TRUMP" role="host" color="#e3f3ea">
        <Host x={1270} y={500} scale={0.6} pose="free" leftArm={20} rightArm={110} pointer="point" mood="happy" />
      </Card>
      <Card x={1540} y={560} name="KIDS" role="marshmallow studies" color="#fdeedd">
        <Kid x={1490} y={500} s={1.1} shirt={PAL.sky} mood="tempted" reach={0.5} />
        <Kid x={1600} y={500} s={1.1} shirt={PAL.mustard} girl cover={1} />
      </Card>
      <Card x={1790} y={560} name="LAB MOUSE" role="Berridge 2003" color="#eef6ff" w={210}>
        <Mouse x={1790} y={480} s={1.0} happy />
      </Card>
      {/* scientists + crowd row */}
      {(["baumeister", "mischel", "berridge", "milyavskaya", "lally", "brewer", "epictetus"] as const).map((w, i) => (
        <g key={w}>
          <Scientist who={w} x={150 + i * 205} y={1000} scale={0.82} />
          <NameTag x={150 + i * 205} y={1040} name={w[0].toUpperCase() + w.slice(1)} w={196} />
        </g>
      ))}
      <Person n={0} x={1620} y={1010} scale={0.85} />
      <Person n={3} x={1780} y={1010} scale={0.85} />
      <g transform="translate(0 0)">
        <GiantPhone x={1800} y={330} h={200} now={now} badge={1} />
      </g>
    </Sheet>
  );
};

export const CloseSheet: React.FC = () => (
  <Sheet>
    <Txt x={960} y={70} t="CLOSE-UP · neck shows, hands have fingers, glasses, collar, steel boots" size={40} color={PAL.navy} />
    <Lena x={560} y={1050} scale={2.45} expression="happy" leftArm={30} rightArm={70} />
    <Counsel x={1250} y={1050} scale={2.3} rightArm={40} />
    <g stroke={INK} strokeWidth={2.2}>
      <rect x={1600} y={1050 - 98 * 1.3} width={190} height={18} rx={5} fill="#4a4e69" />
      <rect x={1600} y={1050 - 98 * 1.3 + 18} width={16} height={98 * 1.3 - 18} fill="#4a4e69" />
    </g>
    <Lena x={1690} y={1050} scale={1.3} sitting expression="neutral" />
  </Sheet>
);

// ---------------------------------------------------------------- one view per set (with characters + key props)
type View = { readonly name: string; readonly w: number; readonly cam: CamKey; readonly draw: (now: number) => React.ReactNode };
const VIEWS: readonly View[] = [
  {
    name: "1 APARTMENT · 11:42 PM · the magnet",
    w: APT_W,
    cam: [0, 1, 1250, 540],
    draw: (now) => (
      <Apartment>
        <FieldRings x={1500} y={520} r={420} now={now} />
        <GiantPhone x={1500} y={905} h={760} now={now} badge={1} />
        <Straining x={900} y={905} s={1.45} />
      </Apartment>
    ),
  },
  {
    name: "1b APARTMENT · desk + bed",
    w: APT_W,
    cam: [0, 1, 2900, 540],
    draw: () => (
      <Apartment>
        <Lena x={APT.bedSit} y={905} scale={1.5} sitting expression="sad" />
        <SmallPhone x={APT.stand} y={905 - 250} s={1.1} rot={-80} face="up" />
      </Apartment>
    ),
  },
  {
    name: "2 WORKSHOP · Trump's blueprints",
    w: WORK_W,
    cam: [0, 1, 1250, 540],
    draw: () => (
      <Workshop>
        <Txt x={BOARD.x + BOARD.w / 2} y={BOARD.y + 120} t="THE PHYSICS PROBLEM" size={64} color="#fdf6e3" />
        <WillGauge x={BOARD.x + 360} y={BOARD.y + 560} v={0.3} />
        <Host x={WORK.hostL} y={905} scale={0.68} pose="free" leftArm={20} rightArm={115} pointer="point" facing={-1} mood="happy" />
        <Lena x={2000} y={905} scale={1.5} expression="worried" />
      </Workshop>
    ),
  },
  {
    name: "3 LAB · 1998 cookies vs radishes",
    w: LAB_W,
    cam: [0, 1, 960, 540],
    draw: (now) => (
      <Lab>
        <Person n={1} x={LAB.table - 160} y={905} scale={1.4} expression="sad" />
        <Cookies x={LAB.table + 40} y={LAB_TOP} steam={1} now={now} />
        <Radishes x={LAB.table + 230} y={LAB_TOP} />
        <Scientist who="baumeister" x={1560} y={905} scale={1.4} rightArm={60} />
      </Lab>
    ),
  },
  {
    name: "3b LAB · nursery (marshmallow)",
    w: LAB_W,
    cam: [0, 1, 2700, 540],
    draw: () => (
      <Lab>
        <Kid x={LAB.nursery - 120} y={905} s={1.5} shirt={PAL.sky} mood="tempted" sitting />
        <Marshmallow x={LAB.nursery + 60} y={905 - 190} s={1.2} bell />
        <Kid x={LAB.nursery + 330} y={905} s={1.5} shirt={PAL.mustard} girl cover={1} facing={-1} />
      </Lab>
    ),
  },
  {
    name: "3c LAB · 2017 test room (phone on the desk)",
    w: LAB_W,
    cam: [0, 1, 4440, 540],
    draw: () => (
      <Lab>
        <Person n={4} x={LAB.test - 180} y={905} scale={1.45} expression="worried" />
        <SmallPhone x={LAB.test + 120} y={LAB_TOP - 8} s={1.3} rot={90} face="down" />
      </Lab>
    ),
  },
  {
    name: "4 BRAINSCAPE · wanting highway, liking islands",
    w: BRAIN_W,
    cam: [0, 1, 1900, 540],
    draw: (now) => <Brainscape want={1} like={0.6} now={now}>{null}</Brainscape>,
  },
  {
    name: "5 CASINO · savanna → feed casino",
    w: CASINO_W,
    cam: [0, 1, 2400, 540],
    draw: (now) => (
      <Casino now={now}>
        <Person n={2} x={1500} y={905} scale={1.4} expression="happy" />
        <Lena x={2900} y={905} scale={1.45} expression="shock" />
        <GiantPhone x={CASINO.slot} y={905} h={560} screen="slot" now={now} />
      </Casino>
    ),
  },
  {
    name: "6 CORRIDOR · four doors",
    w: COR_W,
    cam: [0, 1, 1700, 540],
    draw: () => (
      <Corridor open={[1, 0, 0, 0]}>
        <Lena x={DOORS[0] + 420} y={905} scale={1.45} expression="angry" sweat={2} />
        <Dominoes x={DOORS[0] + 700} y={905} n={8} chipAt={4} chip={1} />
      </Corridor>
    ),
  },
  {
    name: "7 FACTORY · cue → spike → attorney → action",
    w: FAC_W,
    cam: [0, 1, STATIONS[2] + 160, 540],
    draw: () => (
      <Factory lit={2}>
        <Counsel x={STATIONS[2] + 235} y={905 - 60} scale={1.2} rightArm={70} />
        <Lena x={STATIONS[2] - 300} y={905} scale={1.45} expression="worried" />
      </Factory>
    ),
  },
  {
    name: "8 BEACH · the craving wave",
    w: BEACH_W,
    cam: [0, 1, 1700, 540],
    draw: (now) => (
      <Beach>
        <Wave x0={900} x1={3300} y={SEA_Y} peak={0.8} cx={0.45} now={now} />
        <Surfboard x={1960} y={SEA_Y - 300} rot={-12} />
        <Lena x={1960} y={SEA_Y - 310} scale={1.2} expression="happy" leftArm={70} rightArm={70} boots="sneakers" />
      </Beach>
    ),
  },
  {
    name: "9 PARK · laws 2 (switch) and 3 (waiting bench)",
    w: PARK_W,
    cam: [0, 1.0, 3000, 540],
    draw: () => (
      <Park>
        <RailSwitch x={LAWS[1] - 300} y={760} sw={1} train={0.7} lit={1} />
        <Lena x={LAWS[2] + 150} y={905} scale={1.45} sitting expression="neutral" />
        <Timer x={LAWS[2] + 520} y={520} left={6.5} />
      </Park>
    ),
  },
  {
    name: "9b PARK · laws 4 (audit) and 5 (tower)",
    w: PARK_W,
    cam: [0, 1.0, 5900, 540],
    draw: (now) => (
      <Park>
        <GiantPhone x={LAWS[3] + 180} y={905 - 300} h={260} dull={0.7} now={now} />
        <Magnifier x={LAWS[3] + 40} y={430} s={0.8} rot={-20} />
        <Lena x={LAWS[3] - 230} y={905} scale={1.45} expression="neutral" />
        <BrickTower x={LAWS[4] + 200} y={905} n={11} labels={["", "NO PHONE 20 MIN", "", "25 MIN FOCUS", ""]} />
      </Park>
    ),
  },
  {
    name: "10 STREET · front desk · restaurant · workshop",
    w: STREET_W,
    cam: [0, 1, 2650, 540],
    draw: () => (
      <Street>
        <Person n={0} x={STREET.table - 260} y={905} scale={1.4} expression="angry" />
        <Person n={1} x={STREET.table + 260} y={905} scale={1.4} expression="smug" facing={-1} />
        <Lena x={STREET.table} y={905} scale={1.45} expression="neutral" />
      </Street>
    ),
  },
  {
    name: "props · battery, scale, voucher",
    w: WORK_W,
    cam: [0, 1, 1250, 540],
    draw: () => (
      <Workshop>
        <Battery x={BOARD.x + 380} y={BOARD.y + 300} v={0.15} crack={0.2} label="EGO DEPLETION" />
        <Scale x={2050} y={905 - 330} s={0.9} tilt={0.7} left={<g><Coin icon="dumbbell" dx={-30} /><Coin icon="list" dx={30} /></g>} right={<Voucher />} />
        <PullLines x0={3000} y0={500} x1={2600} y1={700} now={1} />
      </Workshop>
    ),
  },
];

export const SetsSheet: React.FC = () => {
  const frame = useCurrentFrame();
  const v = VIEWS[Math.min(VIEWS.length - 1, Math.floor(frame / 10))];
  const now = frame / 30;
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <SafeShot now={0} keys={[v.cam]} worldW={v.w}>
          {v.draw(now)}
        </SafeShot>
        <rect x={20} y={1020} width={v.name.length * 17 + 40} height={48} rx={12} fill={PAL.paper} stroke={INK} strokeWidth={2} />
        <Txt x={40} y={1054} t={v.name} size={28} anchor="start" color={PAL.navy} />
      </svg>
    </AbsoluteFill>
  );
};
export const N_VIEWS = VIEWS.length;

const Root: React.FC = () => (
  <>
    <Composition id="SC-Cast" component={CastSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="SC-Close" component={CloseSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="SC-Sets" component={SetsSheet} durationInFrames={VIEWS.length * 10} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Root);
