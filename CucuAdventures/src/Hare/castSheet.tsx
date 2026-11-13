// Story 9 look sheets (run from CucuAdventures/):
//   npx remotion still src/Hare/castSheet.tsx HR-Dash  "Stories/9 TheTortoiseAndTheHare/media/images/preview/dash-poses.png" --frame=0
//   npx remotion still src/Hare/castSheet.tsx HR-Cast  "Stories/9 TheTortoiseAndTheHare/media/images/preview/cast-sheet.png" --frame=0
import React from "react";
import { AbsoluteFill, Composition, registerRoot, staticFile } from "remotion";
import { Bramble, Ollie, Pebble, Rosie } from "../characters/cast";
import { Dash } from "../characters/Dash";
import { P, TITLE_FONT, blend } from "../characters/theme";
import { HILL, PATH_Y, PLACE, SET_W, SPOT, World, pathY } from "./sets";

const INK = P.ink;
const BG = "linear-gradient(135deg, #bfe9ff 0%, #fff2c2 55%, #ffd6b0 100%)";
const at = (x: number, y: number, el: React.ReactNode) => <g transform={`translate(${x} ${y})`}>{el}</g>;
const Label: React.FC<{ x: number; y: number; children: string; size?: number }> = ({ x, y, children, size = 30 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill={INK}>
    {children}
  </text>
);

/** Dash: the reference beside our drawing, then his story poses. */
export const DashSheet: React.FC = () => (
  <AbsoluteFill style={{ background: BG }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <rect x={20} y={20} width={1880} height={1040} rx={30} fill="#fffaf0" stroke="#e8d8b8" strokeWidth={3} />
      <image href={staticFile("hare/ref/dash-the-hare.png")} x={40} y={110} width={420} height={420} />
      <Label x={250} y={560}>reference</Label>
      {at(250, 1000, <Dash s={0.95} />)}
      <Label x={250} y={1045}>Dash</Label>
      {at(700, 560, <Dash s={1} talk={0.6} armL={40} armR={70} look={[0.6, 0]} />)}
      <Label x={700} y={605}>talking, waving</Label>
      {at(1130, 560, <Dash s={1} stride={1} armL={60} armR={14} look={[1, 0]} />)}
      <Label x={1130} y={605}>running</Label>
      {at(1580, 560, <Dash s={1} shock={1} droop={0} armL={60} armR={60} />)}
      <Label x={1580} y={605}>shocked, ears up</Label>
      {at(700, 1000, <Dash s={0.95} sleep berry={1} droop={1} />)}
      <Label x={700} y={1045}>asleep, berry cheeks</Label>
      {at(1130, 1000, <Dash s={0.95} droop={1} look={[0, 0.6]} />)}
      <Label x={1130} y={1045}>ears drooping</Label>
      {at(1580, 1000, <Dash s={0.95} talk={0.3} t={0.9} armR={95} armL={20} />)}
      <Label x={1580} y={1045}>cheering</Label>
    </svg>
  </AbsoluteFill>
);

type Who = { name: string; role: string; color: string; draw: (s: number) => React.ReactNode; s: number };
const CAST: Who[] = [
  { name: "PEBBLE", role: "the steady little turtle", color: "#e3fbef", draw: (s) => <Pebble s={s} />, s: 0.88 },
  { name: "DASH", role: "the speedy hare (new)", color: "#fff1dc", draw: (s) => <Dash s={s} />, s: 0.95 },
  { name: "QUEEN ROSIE", role: "the honey bee", color: "#fff6cc", draw: (s) => <Rosie s={s} />, s: 0.8 },
  { name: "BRAMBLE", role: "the juggling squirrel", color: "#ffe6d6", draw: (s) => <Bramble s={s} />, s: 0.86 },
  { name: "OLLIE", role: "the race-starter owl", color: "#fde9d6", draw: (s) => <Ollie s={s} />, s: 0.78 },
];
const W = 600;
const H = 510;
const cx = (i: number) => (i < 3 ? 30 + i * (W + 30) : 345 + (i - 3) * (W + 30));
const cy = (i: number) => 30 + Math.floor(i / 3) * (H + 20);

export const CastSheet: React.FC = () => (
  <AbsoluteFill style={{ background: BG }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      {CAST.map((who, i) => (
        <g key={who.name}>
          <rect x={cx(i)} y={cy(i)} width={W} height={H} rx={30} fill={who.color} stroke={blend(who.color, "#000000", 0.22)} strokeWidth={2.4} />
          {at(cx(i) + W / 2, cy(i) + H - 92, who.draw(who.s))}
          <Label x={cx(i) + W / 2} y={cy(i) + H - 46} size={36}>{who.name}</Label>
          <text x={cx(i) + W / 2} y={cy(i) + H - 16} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={700} fontSize={22} fill={blend(INK, "#ffffff", 0.2)}>
            {who.role}
          </text>
        </g>
      ))}
    </svg>
  </AbsoluteFill>
);

// ---- the five places (+ the twilight meadow), each a whole 3200-wide set with the cast at film size
const P1 = { pebble: 0.95, dash: 1.25, ollie: 0.8, rosie: 0.72, bramble: 0.9 };
type SetDef = { id: string; place: keyof typeof PLACE; name: string; extra?: object; cast: React.ReactNode };
const SETS: SetDef[] = [
  {
    id: "HR-Set1", place: "meadow", name: "1 · Sunny Meadow start line",
    cast: (
      <>
        {at(1800, 690, <Rosie s={0.6} />)}
        {at(2060, 700, <Bramble s={0.72} />)}
        {at(SPOT.startLine + 640, PATH_Y + 40, <Ollie s={P1.ollie} />)}
        {at(SPOT.startLine - 110, PATH_Y + 10, <Pebble s={P1.pebble} />)}
        {at(SPOT.startLine - 400, PATH_Y + 30, <Dash s={P1.dash} armR={50} talk={0.4} />)}
      </>
    ),
  },
  {
    id: "HR-Set2", place: "woods", name: "2 · Whispering Twig Woods",
    cast: (
      <>
        {at(SPOT.log - 40, PATH_Y - 90, <g transform="rotate(-82)"><Dash s={0.95} sleep droop={1} /></g>)}
        {at(SPOT.hive - 380, PATH_Y - 300, <Rosie s={P1.rosie} />)}
        {at(SPOT.leaves[2], PATH_Y + 20, <Pebble s={P1.pebble} />)}
      </>
    ),
  },
  {
    id: "HR-Set3", place: "bridge", name: "3 · Muddy Puddle Bridge", extra: { stoneGlow: 2 },
    cast: (
      <>
        {at(SPOT.hazel, PATH_Y - 260, <Bramble s={0.8} />)}
        {at(SPOT.hay + 30, PATH_Y - 70, <g transform="rotate(-80)"><Dash s={0.95} sleep droop={1} /></g>)}
        {at(SPOT.stones[2][0], SPOT.stones[2][1] - 20, <Pebble s={P1.pebble} />)}
      </>
    ),
  },
  {
    id: "HR-Set4", place: "hill", name: "4 · Big Berry Hill",
    cast: (
      <>
        {at(HILL.rock + 150, HILL.topY - 175, <g transform="rotate(-84)"><Dash s={0.95} sleep berry={1} droop={1} /></g>)}
        {at(HILL.post, pathY(HILL.post) - 240, <Ollie s={0.62} />)}
        {at(HILL.post + 250, pathY(HILL.post + 250) + 20, <Pebble s={P1.pebble} />)}
      </>
    ),
  },
  {
    id: "HR-Set5", place: "finish", name: "5 · The Finish Line", extra: { ribbonBroken: 0, cup: true },
    cast: (
      <>
        {at(SPOT.ribbon - 250, PATH_Y + 20, <Pebble s={P1.pebble} />)}
        {at(SPOT.ribbon - 560, PATH_Y + 30, <Dash s={P1.dash} armL={60} armR={60} talk={0.5} />)}
        {at(SPOT.podium + 230, PATH_Y + 40, <Ollie s={P1.ollie} />)}
        {at(SPOT.ribbon - 1180, PATH_Y - 200, <Rosie s={0.62} />)}
        {at(SPOT.ribbon - 900, PATH_Y + 30, <Bramble s={P1.bramble} />)}
      </>
    ),
  },
  {
    id: "HR-Set6", place: "meadow", name: "6 · Goodnight on the meadow (twilight)", extra: { twilight: true },
    cast: (
      <>
        {at(1680, PATH_Y + 20, <Pebble s={P1.pebble} />)}
        {at(2000, PATH_Y + 30, <Dash s={P1.dash} sleep droop={1} />)}
        {at(1380, PATH_Y + 30, <Bramble s={P1.bramble} />)}
        {at(2380, PATH_Y + 40, <Ollie s={P1.ollie} />)}
        {at(1450, PATH_Y - 330, <Rosie s={0.6} />)}
      </>
    ),
  },
];
const SetView: React.FC<{ def: SetDef }> = ({ def }) => {
  const x0 = PLACE[def.place];
  return (
    <AbsoluteFill style={{ background: "#9fe0ff" }}>
      <svg viewBox={`${x0} 0 ${SET_W} 1080`} width={SET_W} height={1080}>
        <World only={def.place} {...def.extra} />
        {def.cast}
        <rect x={x0 + 30} y={30} width={980} height={76} rx={24} fill="#ffffff" opacity={0.85} />
        <text x={x0 + 60} y={84} fontFamily={TITLE_FONT} fontWeight={800} fontSize={44} fill={INK}>{def.name}</text>
      </svg>
    </AbsoluteFill>
  );
};

const SheetRoot: React.FC = () => (
  <>
    {SETS.map((d) => (
      <Composition key={d.id} id={d.id} component={() => <SetView def={d} />} width={SET_W} height={1080} fps={30} durationInFrames={1} />
    ))}
    <Composition id="HR-Dash" component={DashSheet} width={1920} height={1080} fps={30} durationInFrames={1} />
    <Composition id="HR-Cast" component={CastSheet} width={1920} height={1080} fps={30} durationInFrames={1} />
  </>
);
registerRoot(SheetRoot);
