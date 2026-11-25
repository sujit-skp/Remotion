// Story 13 look sheets (cast + close-up + one view per set). Stills only, from BazingaReality/:
//   npx remotion bundle src/Detach/preview.tsx --out-dir=<tmp>
//   npx remotion still <tmp> ED-Cast "Stories/13 …/media/images/preview/cast-sheet.png" --frame=15
//   ED-Close (Kai close-up: hood, neck, hands), ED-Sets: one view per 10 frames (stills at frames 5, 15, 25, …).
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Host } from "../core";
import { Amy, Gary, Jess, June, Kai, Marco, NameTag, PAL, Pat, Person, Rex, Sam, Scientist } from "./lib/cast";
import { BigRemote, FishHook, Jagged, Remote, Strings } from "./lib/props";
import { Armour, BEAM_Y, BOARD, BrainMap, CAT_Y, CITY, CITY_W, CityStrip, DOJO_W, Dojo, GAL, GAL_W, Gallery, HOME, HOME_W, HOOKS, Home, LAWS, MAP, MAP_W, PIER_W, Pier, PuppetStage, SCREEN, STAGE, STAGE_W, STUDIO, STUDIO_W, Studio, seatTop } from "./lib/sets";
import { Txt } from "./lib/ui";
import { CamKey, SafeShot } from "./lib/view";

const INK = PAL.ink;
const PHONE = <rect x={-14} y={-24} width={28} height={48} rx={5} fill={PAL.navy} stroke={INK} strokeWidth={1.4} />;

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

const BG = "linear-gradient(135deg, #dff4f7 0%, #fff7dc 50%, #f6e0ea 100%)";
const Sheet: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: BG }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {children}
      </g>
    </svg>
  </AbsoluteFill>
);

export const CastSheet: React.FC = () => {
  const r1 = 480;
  const r2 = 1010;
  const S = 0.76;
  const f = (r: number) => r - 70;
  const xs = [150, 420, 690, 960, 1230, 1500, 1770];
  return (
    <Sheet>
      <Card x={xs[0]} y={r1} name="KAI" role="you · new lead" color="#d9eef2">
        <Kai x={xs[0]} y={f(r1)} scale={S} expression="neutral" leftArm={14} rightArm={14} />
      </Card>
      <Card x={xs[1]} y={r1} name="KAI, UNBOTHERED" role="calm field" color="#d6f2f6">
        <Kai x={xs[1]} y={f(r1)} scale={S * 0.92} expression="happy" leftArm={10} rightArm={10} field={1} />
      </Card>
      <Card x={xs[2]} y={r1} name="KAI, HOOKED" role="phone · 2 AM" color="#f6dede">
        <Kai x={xs[2]} y={f(r1)} scale={S} expression="worried" hold={PHONE} sweat={2} />
      </Card>
      <Card x={xs[3]} y={r1} name="AMY" role="amygdala · low road" color="#fde3da">
        <Amy x={xs[3]} y={f(r1) - 20} s={1.1} mood="alarm" light={1} arms={60} />
      </Card>
      <Card x={xs[4]} y={r1} name="PAT" role="prefrontal · high road" color="#dce9f7">
        <Pat x={xs[4]} y={f(r1) - 20} s={1.1} mood="calm" />
      </Card>
      <Card x={xs[5]} y={r1} name="TRUMP" role="your host" color="#fff1c9">
        <Host x={xs[5]} y={f(r1)} scale={0.62} pose="free" leftArm={20} rightArm={110} pointer="point" mood="happy" />
      </Card>
      <Card x={xs[6]} y={r1} name="GARY" role="the boss" color="#e3e6ee">
        <Gary x={xs[6]} y={f(r1)} scale={S} expression="smug" rightArm={40} rightItem={<Remote s={0.5} />} />
      </Card>
      <Card x={xs[0]} y={r2} name="JESS" role="the partner" color="#fbe0d8">
        <Jess x={xs[0]} y={f(r2)} scale={S} expression="angry" crossedArms />
      </Card>
      <Card x={xs[1]} y={r2} name="REX" role="the troll" color="#fbf0cc">
        <Rex x={xs[1]} y={f(r2)} scale={S} expression="grin" hold={PHONE} />
      </Card>
      <Card x={xs[2]} y={r2} name="MARCO" role="the coworker" color="#dcefe4">
        <Marco x={xs[2]} y={f(r2)} scale={S} expression="smug" leftArm={30} />
      </Card>
      <Card x={xs[3]} y={r2} name="JUNE" role="the relative" color="#ece2f3">
        <June x={xs[3]} y={f(r2)} scale={S} expression="sad" rightArm={30} />
      </Card>
      <Card x={xs[4]} y={r2} name="SAM" role="the friend" color="#dceff4">
        <Sam x={xs[4]} y={f(r2)} scale={S} expression="happy" leftArm={40} />
      </Card>
      <Card x={xs[5]} y={r2} name="SCIENTISTS" role="name-tagged" color="#eef0e4">
        <Scientist who="eisenberger" x={xs[5] - 55} y={f(r2)} scale={S * 0.8} expression="happy" />
        <Scientist who="ledoux" x={xs[5] + 55} y={f(r2)} scale={S * 0.8} expression="neutral" />
      </Card>
      <Card x={xs[6]} y={r2} name="EPICTETUS" role="Stoic teacher" color="#f3ead6">
        <Scientist who="epictetus" x={xs[6]} y={f(r2)} scale={S} expression="blissful" />
      </Card>
    </Sheet>
  );
};

export const CloseSheet: React.FC = () => (
  <Sheet>
    <Kai x={560} y={1560} scale={3.3} expression="neutral" leftArm={70} rightArm={135} />
    <Kai x={1380} y={1560} scale={3.3} expression="worried" hold={PHONE} holdSpan={18} />
    <text x={960} y={60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={INK} stroke="none">
      CLOSE-UP CHECK · hood frames the face · neck visible · hands with fingers + thumb
    </text>
  </Sheet>
);

type View = { readonly name: string; readonly w: number; readonly fx: number; readonly z?: number; readonly draw: React.FC };
const V = (name: string, w: number, fx: number, draw: React.FC, z = 1): View => ({ name, w, fx, draw, z });
const HomeBed: React.FC = () => (
  <Home clock="10:42">
    <Kai x={HOME.bedSit} y={905} scale={1.5} sitting hold={PHONE} expression="worried" />
    <Jagged x={HOME.bedSit + 380} y={300} t="Whatever. Do what you want." size={32} rot={-3} />
  </Home>
);
const HomeHall: React.FC = () => (
  <Home clock="10:42">
    <Kai x={HOME.door + 330} y={905} scale={1.5} expression="neutral" />
    <Host x={HOME.desk + 330} y={905} scale={0.68} pose="free" leftArm={20} rightArm={110} pointer="point" mood="happy" />
  </Home>
);
const pressers = [Gary, Jess, Rex, Marco, June, Sam];
const StageAll: React.FC = () => (
  <PuppetStage>
    {pressers.map((P, i) => (
      <P key={i} x={STAGE.cat[i]} y={CAT_Y} scale={0.85} expression="smug" rightArm={50} rightItem={<Remote s={0.45} lit={i % 3 === 0 ? 1 : -1} />} />
    ))}
    <Strings now={0} p={1} from={{ x: STAGE.kai, y: 905 - 380 }} to={STAGE.cat.map((x) => ({ x: x + 40, y: CAT_Y - 150 }))} />
    <Kai x={STAGE.kai} y={905} scale={1.6} expression="worried" leftArm={40} rightArm={50} />
  </PuppetStage>
);
const StudioScreen: React.FC = () => (
  <Studio>
    <Txt x={SCREEN.x + SCREEN.w / 2} y={SCREEN.y + 330} t="CYBERBALL · 2003" size={64} color={PAL.navy} />
    <Host x={STUDIO.hostL} y={905} scale={0.7} pose="free" leftArm={20} rightArm={120} pointer="point" mood="happy" />
  </Studio>
);
const StudioBoard: React.FC = () => (
  <Studio>
    <Txt x={BOARD.x + BOARD.w / 2} y={BOARD.y + 90} t="THE FOUR HOOKS" size={56} color="#fdf6e3" />
    <Host x={STUDIO.hostR} y={905} scale={0.7} pose="rest" mood="thinking" />
    <Kai x={STUDIO.model + 260} y={905} scale={1.5} expression="neutral" />
  </Studio>
);
const MapAll: React.FC = () => (
  <BrainMap low={1} high={0.6}>
    <Amy x={MAP.amyStand} y={905} s={1.1} mood="alarm" light={1} arms={70} />
    <Pat x={MAP.pat + 230} y={MAP.patY + 4} s={0.9} />
  </BrainMap>
);
const GalA: React.FC = () => (
  <Gallery spray={1}>
    <Armour x={GAL.armor} y={905} boil={0.3} />
    <Kai x={GAL.armor + 360} y={905} scale={1.5} expression="neutral" />
  </Gallery>
);
const GalB: React.FC = () => (
  <Gallery rain={0.4}>
    <Kai x={GAL.glass} y={905} scale={1.5} expression="happy" field={0.6} />
    <Host x={GAL.locker - 420} y={905} scale={0.68} pose="free" leftArm={20} rightArm={110} pointer="point" mood="happy" />
  </Gallery>
);
const PierA: React.FC = () => (
  <Pier>
    {HOOKS.map((x, i) => (
      <FishHook key={x} x={x} y={BEAM_Y + 200} line={180} label={["APPROVAL TAX", "LAST WORD", "CONTAGION", "OUTCOME"][i]} n={i + 1} />
    ))}
    <Kai x={HOOKS[0] - 200} y={905} scale={1.5} expression="worried" />
    <Marco x={HOOKS[0] + 400} y={905} scale={1.4} expression="smug" />
  </Pier>
);
const PierB: React.FC = () => (
  <Pier>
    {HOOKS.map((x, i) => (
      <FishHook key={x} x={x} y={BEAM_Y + 200} line={180} label={["APPROVAL TAX", "LAST WORD", "CONTAGION", "OUTCOME"][i]} n={i + 1} />
    ))}
    <Kai x={HOOKS[3] - 360} y={905} scale={1.5} expression="worried" />
    <Txt x={HOOKS[3]} y={560} t="THE PROMOTION" size={34} color={INK} />
  </Pier>
);
const DojoA: React.FC = () => (
  <Dojo lit={2}>
    <Kai x={LAWS[1]} y={905} scale={1.5} expression="neutral" field={0.8} />
    <Host x={LAWS[0] + 300} y={905} scale={0.7} pose="free" leftArm={20} rightArm={120} pointer="point" mood="happy" />
  </Dojo>
);
const DojoB: React.FC = () => (
  <Dojo lit={5}>
    <Kai x={LAWS[3]} y={905} scale={1.5} expression="happy" field={1} />
    <Jagged x={LAWS[3] + 420} y={420} t="You're so lazy!" rot={8} />
  </Dojo>
);
const CityOffice: React.FC = () => (
  <CityStrip>
    <Marco x={CITY.table - 420} y={905} scale={1.5} expression="smug" rightArm={60} />
    <Kai x={CITY.table + 420} y={905} scale={1.5} expression="neutral" field={0.5} />
  </CityStrip>
);
const CityCafe: React.FC = () => (
  <CityStrip>
    <June x={CITY.cafeT1 - 190} y={905} scale={1.45} sitting expression="smug" />
    <Sam x={CITY.cafeT1 + 190} y={905} scale={1.45} sitting facing={-1} expression="worried" />
    <Person n={2} x={CITY.counter - 30} y={905} scale={1.4} expression="happy" />
  </CityStrip>
);
// seats under the café sitters (preview only: the scene files draw their own chairs)
void seatTop;
const VIEWS: readonly View[] = [
  V("KAI'S FLAT · bedroom, 10:42 PM", HOME_W, 900, HomeBed),
  V("KAI'S FLAT · hall + desk", HOME_W, 2700, HomeHall),
  V("PUPPET STAGE · the leash", STAGE_W, 1200, StageAll),
  V("TRUMP'S STUDIO · screen", STUDIO_W, 960, StudioScreen),
  V("TRUMP'S STUDIO · model + board", STUDIO_W, 2650, StudioBoard),
  V("BRAIN MAP · low road / high road", MAP_W, 960, MapAll),
  V("GALLERY · armour + hatch", GAL_W, 1320, GalA, 0.8),
  V("GALLERY · locker room + glass", GAL_W, 3900, GalB, 0.8),
  V("PIER · hooks 1–2", PIER_W, 1800, PierA, 0.53),
  V("PIER · hooks 3–4", PIER_W, 5400, PierB, 0.53),
  V("DOJO · laws 1–2", DOJO_W, 1500, DojoA, 0.75),
  V("DOJO · laws 4–5", DOJO_W, 5700, DojoB, 0.75),
  V("CITY · office", CITY_W, 900, CityOffice),
  V("CITY · café", CITY_W, 4500, CityCafe),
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
export const N_VIEWS = VIEWS.length;
void NameTag;
void BigRemote;

const Root: React.FC = () => (
  <>
    <Composition id="ED-Cast" component={CastSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="ED-Close" component={CloseSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="ED-Sets" component={SetsSheet} durationInFrames={VIEWS.length * 10} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Root);
