// Story 8 look sheets, for the user's approval before the voiceover/build (run from CucuAdventures/):
//   npx remotion still src/Ants/castSheet.tsx AN-Cast    "Stories/8 TheAntAndTheGrasshopper/media/images/preview/cast-sheet.png" --frame=0
//   npx remotion still src/Ants/castSheet.tsx AN-Compare "Stories/8 TheAntAndTheGrasshopper/media/images/preview/cast-vs-refs.png" --frame=0
import React from "react";
import { AbsoluteFill, Composition, registerRoot, staticFile } from "remotion";
import { AntPopDefs, Bramble, Milo, Ollie, Pebble, Rosie, Sunny } from "./cast";
import { BROOK2, BrookSide, ForegroundBush, BAKERY, BROOK, Bakery, BerryTree, Brook, MEADOW, Meadow, NightHill, ShiverHill, Wagon, shiverY } from "./sets";
import { P, TITLE_FONT, blend } from "./theme";

const INK = P.ink;
const BG = "linear-gradient(135deg, #bfe9ff 0%, #fff2c2 55%, #ffd6b0 100%)";

type Who = { name: string; role: string; color: string; ref: number; draw: (s: number) => React.ReactNode; s: number };
const CAST: Who[] = [
  { name: "MILO", role: "the busy little ant", color: "#fff1dc", ref: 2, draw: (s) => <Milo s={s} />, s: 0.92 },
  { name: "SUNNY", role: "the musical grasshopper", color: "#f1fbd8", ref: 1, draw: (s) => <Sunny s={s} />, s: 0.92 },
  { name: "PEBBLE", role: "the baby turtle", color: "#e3fbef", ref: 5, draw: (s) => <Pebble s={s} />, s: 0.88 },
  { name: "QUEEN ROSIE", role: "the honey baker bee", color: "#fff6cc", ref: 3, draw: (s) => <Rosie s={s} />, s: 0.8 },
  { name: "OLLIE", role: "the sleepy owl", color: "#fde9d6", ref: 6, draw: (s) => <Ollie s={s} />, s: 0.78 },
  { name: "BRAMBLE", role: "the squirrel with glasses", color: "#ffe6d6", ref: 4, draw: (s) => <Bramble s={s} />, s: 0.86 },
];

const Card: React.FC<{ x: number; y: number; w: number; h: number; who: Who; children: React.ReactNode }> = ({ x, y, w, h, who, children }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={30} fill={who.color} stroke={blend(who.color, "#000000", 0.22)} strokeWidth={2.4} />
    {children}
    <text x={x + w / 2} y={y + h - 46} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={36} fill={INK}>
      {who.name}
    </text>
    <text x={x + w / 2} y={y + h - 16} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={700} fontSize={22} fill={blend(INK, "#ffffff", 0.2)}>
      {who.role}
    </text>
  </g>
);

const W = 600;
const H = 510;
const cx = (i: number) => 30 + (i % 3) * (W + 30);
const cy = (i: number) => 30 + Math.floor(i / 3) * (H + 20);

export const CastSheet: React.FC = () => (
  <AbsoluteFill style={{ background: BG }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      {CAST.map((who, i) => (
        <Card key={who.name} x={cx(i)} y={cy(i)} w={W} h={H} who={who}>
          <g transform={`translate(${cx(i) + W / 2} ${cy(i) + H - 92})`}>{who.draw(who.s)}</g>
        </Card>
      ))}
    </svg>
  </AbsoluteFill>
);

/** Each reference image (left, small) beside our drawing (right). */
export const Compare: React.FC = () => (
  <AbsoluteFill style={{ background: BG }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      {CAST.map((who, i) => (
        <Card key={who.name} x={cx(i)} y={cy(i)} w={W} h={H} who={who}>
          <image href={staticFile(`ants/ref/${who.ref}.png`)} x={cx(i) + 14} y={cy(i) + 50} width={250} height={250} preserveAspectRatio="xMidYMid meet" />
          <text x={cx(i) + 139} y={cy(i) + 330} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={700} fontSize={20} fill={blend(INK, "#ffffff", 0.3)}>
            reference
          </text>
          <g transform={`translate(${cx(i) + 440} ${cy(i) + H - 92})`}>{who.draw(who.s * 0.84)}</g>
        </Card>
      ))}
    </svg>
  </AbsoluteFill>
);

// ---- the places, each with its characters at film size (wide shot)
const at = (x: number, y: number, el: React.ReactNode) => <g transform={`translate(${x} ${y})`}>{el}</g>;
const SETS: { id: string; name: string; el: React.ReactNode }[] = [
  {
    id: "AN-Set1",
    name: "1 · Whispering Meadow + Cozy Hill + Sunny's stump",
    el: (
      <>
        <Meadow t={0.5} />
        {at(720, 930, <Rosie s={0.8} />)}
        {at(950, 990, <Pebble s={0.72} />)}
        {at(1140, 985, <Milo s={1.1} />)}
        {at(MEADOW.stump, MEADOW.groundY - 150, <Sunny s={1.3} />)}
      </>
    ),
  },
  {
    id: "AN-Set2",
    name: "2 · Giggle Brook: Ollie asleep on the log bridge",
    el: (
      <>
        <Brook t={0.5} />
        {at(960, BROOK.logY - 26, <Ollie s={1.15} sleepy />)}
        {at(335, 1010, <Milo s={1.0} />)}
        {at(118, 1030, <Pebble s={0.65} />)}
        {at(1730, 1010, <Sunny s={1.25} />)}
      </>
    ),
  },
  {
    id: "AN-Set3",
    name: "3 · The Giant Honey-Berry Tree (autumn)",
    el: (
      <>
        <BerryTree t={0.5} />
        {at(800, 600, <Bramble s={0.5} />)}
        {at(385, 1000, <Milo s={1.05} />)}
        {at(150, 1010, <Pebble s={0.68} />)}
        {at(1330, 1000, <Sunny s={1.2} />)}
        {at(700, 1060, <Wagon x={0} y={0} s={0.8} berries={7} />)}
      </>
    ),
  },
  {
    id: "AN-Set4",
    name: "3b · The same tree, first snow at twilight",
    el: (
      <>
        <BerryTree t={0.5} snow={1} />
        {at(400, 975, <Sunny s={1.2} />)}
        {at(1250, 990, <Milo s={1.05} />)}
        {at(1480, 1005, <Pebble s={0.68} />)}
        {at(720, 1050, <Wagon x={0} y={0} s={0.8} berries={9} />)}
      </>
    ),
  },
  {
    id: "AN-Set5",
    name: "4 · Shiver Hill, up to Cozy Hill's door",
    el: (
      <>
        <ShiverHill t={0.5} />
        {at(560, shiverY(560) + 6, <Wagon x={0} y={0} s={0.85} berries={10} rot={-18} />)}
        {at(760, shiverY(760) + 8, <Milo s={0.95} />)}
        {at(380, shiverY(380) + 8, <Pebble s={0.62} />)}
        {at(1065, shiverY(1040) - 56, <Sunny s={1.05} />)}
      </>
    ),
  },
  {
    id: "AN-Set6",
    name: "5 · Inside Cozy Hill: bakery + pantry",
    el: (
      <>
        <Bakery t={0.5} />
        {at(BAKERY.chair - 20, BAKERY.floorY + 30, <Sunny s={1.2} />)}
        {at(995, BAKERY.floorY + 50, <Milo s={1.05} />)}
        {at(1170, BAKERY.floorY + 60, <Pebble s={0.66} />)}
        {at(1455, BAKERY.floorY + 40, <Rosie s={0.78} />)}
      </>
    ),
  },
  { id: "AN-Set7", name: "6 · Snowy night over Cozy Hill (ending)", el: <NightHill t={0.5} /> },
  {
    id: "AN-Set8",
    name: "2 (side view) · Giggle Brook: the log bridge at path height",
    el: (
      <g transform="translate(-5160 0)">
        <BrookSide t={0.5} />
        {at(BROOK2.ollie, BROOK2.logTop + 4, <Ollie s={1.15} sleepy />)}
        {at(5300, 995, <Wagon x={0} y={0} s={0.8} berries={5} />)}
        {at(6150, BROOK2.logTop + 2, <Milo s={1.1} />)}
        {at(5780, 995, <Sunny s={1.3} />)}
        {at(7600, 995, <Pebble s={0.72} />)}
      </g>
    ),
  },
  {
    id: "AN-Set9",
    name: "the foreground plant wipe between places (camera passing)",
    el: (
      <g transform="translate(-4100 0)">
        <Meadow t={0.5} />
        <BrookSide t={0.5} />
        {at(4500, 990, <Milo s={1.1} />)}
        <ForegroundBush x={4820} />
      </g>
    ),
  },
];
const SetStill: React.FC<{ i: number }> = ({ i }) => (
  <AbsoluteFill style={{ background: "#ffffff" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <AntPopDefs />
      {SETS[i].el}
      <rect x={24} y={1010} width={SETS[i].name.length * 17 + 40} height={50} rx={16} fill="#ffffff" opacity={0.85} />
      <text x={44} y={1045} fontFamily={TITLE_FONT} fontWeight={800} fontSize={30} fill={INK}>
        {SETS[i].name}
      </text>
    </svg>
  </AbsoluteFill>
);

const AntsSheets: React.FC = () => (
  <>
    {SETS.map((s, i) => (
      <Composition key={s.id} id={s.id} component={SetStill} defaultProps={{ i }} width={1920} height={1080} fps={30} durationInFrames={1} />
    ))}
    <Composition id="AN-Cast" component={CastSheet} width={1920} height={1080} fps={30} durationInFrames={1} />
    <Composition id="AN-Compare" component={Compare} width={1920} height={1080} fps={30} durationInFrames={1} />
  </>
);
registerRoot(AntsSheets);
