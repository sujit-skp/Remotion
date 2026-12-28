// Part 7 (15:00–17:30) = chapter 5 "The Coal Chain": who owned the coal, the coaling stations, Ballin's colliers, the
// split at Tangier (b153–b181).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL, SUEZ, track } from "../kit";
import { Chip, CoalHeap, Photo, F, Flag, HullSection, INK, Island, Letter, Log, Merchant, Narrator, Sea, SeaFront, SeaSky, Stage, Tag, Tags, Warship, lerp, osc, ramp, wf } from "../draw";
import { PalaceRoom } from "../sets2";
import { BoilerRoom, CanalCut, CoalWagon, Colliery } from "../sets3";

const Quay = ({ y = 890, c = "#b9a98c" }: { y?: number; c?: string }) => <g stroke={INK} strokeWidth={6}><rect x={-60} y={y} width={2040} height={330} fill={c} />{Array.from({ length: 11 }, (_, i) => <line key={i} x1={i * 190} y1={y} x2={i * 190 - 60} y2={1160} strokeWidth={3} />)}</g>;

const quieter = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 750]} over={<><Tag x={760} y={130} text="THE QUIETER WEAPON: COAL" o={ramp(c.abs, wf(154, "controlled") - 0.3)} size={42} /><Narrator c={c} mood="smug" /></>}>
    <SeaSky mood="day" hy={600} />
    <Merchant x={360} y={640} s={0.5} kind="collier" flag="uk" sec={c.sec} />
    <SeaFront mood="day" y0={660} sec={c.sec} rows={4} />
    <Quay />
    <CoalHeap x={980} y={930} w={760} />
    <Flag x={980} y={490} kind="uj" w={150} dir={1} sec={c.sec} /><line x1={980} y1={486} x2={980} y2={690} stroke={INK} strokeWidth={10} />
    <F k="ballin" x={420} y={1050} s={1} hat="none" hair="parted" hairColor="#8a6a3a" mood="smug" holdR="clipboard" rightArm={osc(c.sec, 1.6, 55, 75)} />
  </Stage>
);
const nov = (c: Ctx) => <Log c={c} date="NOVEMBER 1904" mood="grumpy" rows={[["MILES TO GO", "about 16,000", wf(155, "about")], ["SPEED", "the slowest transport's", wf(156, "slowest")], ["COAL", "no British port will sell", wf(157, "British")], ["READINESS", "shaken", wf(158, "shaken")]]} />;

const boiler = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 700]} over={<Tags c={c} t={[[960, 95, "COAL = SEA POWER", wf(160, "fuel"), 40], [960, 180, "FULL BUNKERS: A FEW THOUSAND MILES", wf(161, "few"), 34]]} />}>
    <BoilerRoom sec={c.sec} />
    <CoalHeap x={640} y={1010} w={380} /><CoalHeap x={1290} y={1010} w={380} />
    {[330, 960, 1590].map((x, i) => <F key={x} k="stoker" x={x + 60} y={1040} s={1} holdL="none" leftArm={osc(c.sec + i * 0.4, 1.3, 40, 100)} holdR="shovel" rightArm={osc(c.sec + i * 0.4, 1.3, 40, 100)} lean={osc(c.sec + i * 0.4, 1.3, 12, -8)} facing={-1} />)}
  </Stage>
);
const welsh = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[1100, 795]} over={<><Chip text="SOUTH WALES" o={ramp(c.abs, c.from + 0.1)} /><Tags c={c} t={[[620, 110, "HARD", wf(163, "hard"), 34], [860, 110, "HOT", wf(163, "hot"), 34], [1250, 110, "NEARLY SMOKELESS", wf(163, "smokeless") - 0.3, 34]]} /></>}>
    <Colliery sec={c.sec} />
    {[0, 1, 2].map((i) => <CoalWagon key={i} x={560 + i * 300 + c.sec * 30} y={880} sec={c.sec} />)}
    <F k="worker" x={300} y={1055} s={0.98} coat="#3a3a42" holdR="pickaxe" rightArm={osc(c.sec, 1.2, 50, 120)} />
    <F k="worker" x={1560} y={1055} s={0.98} facing={-1} coat="#4a3a34" hatColor="#26242a" holdR="shovel" rightArm={osc(c.sec, 1, 50, 90)} />
  </Stage>
);
const refused = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 795]} over={<Tags c={c} t={[[960, 130, "NEUTRAL: NO COAL FOR WARSHIPS", wf(168, "neutral"), 38], [960, 215, "OTHERS: A SHORT STAY, IF ANY", wf(169, "other"), 32]]} />}>
    <SeaSky mood="day" hy={600} />
    <Warship x={lerp(1420, 1330, ramp(c.sec, 0.2, 2))} y={760} s={0.8} kind="borodino" facing={-1} sec={c.sec} smoke={0.5} />
    <SeaFront mood="day" y0={775} sec={c.sec} rows={3} />
    <Quay y={900} />
    <CoalHeap x={330} y={930} w={520} />
    <line x1={640} y1={905} x2={640} y2={420} stroke={INK} strokeWidth={12} /><Flag x={640} y={424} kind="uj" w={150} dir={1} sec={c.sec} />
    <F k="kaiser" x={800} y={1055} s={1.05} hat="peaked" hatColor="#1f2a4a" coat="#1f2a4a" mood="stern" rightArm={osc(c.sec, 2, 92, 100)} leftArm={16} />
    <F k="politovsky" x={1240} y={1055} s={1} facing={-1} mood="worried" holdR="papers" rightArm={osc(c.sec, 0.9, 50, 80)} leftArm={60} />
  </Stage>
);
const drift = (c: Ctx) => (
  <Sea c={c} mood="day" hy={560} y0={890} z1={1.05} over={<Tag x={960} y={130} text="NO COAL = 40 SHIPS ADRIFT" o={ramp(c.abs, wf(173, "drift") - 0.4)} size={40} />}>
    {[180, 560, 960, 1370, 1720].map((x, i) => <g key={x} transform={`rotate(${3 * Math.sin(c.sec * 1.2 + i)} ${x} 610)`}><Warship x={x} y={610 + (i % 2) * 24} s={0.3} facing={i % 2 ? -1 : 1} kind={(["borodino", "oldbb", "aurora", "oslyabya", "borodino"] as const)[i]} smoke={0} sec={c.sec} /></g>)}
    <g transform={`rotate(${4 * Math.sin(c.sec * 1.1)} 940 860)`}><Warship x={940 - c.sec * 6} y={860} s={0.95} kind="borodino" smoke={0} sec={c.sec} /></g>
  </Sea>
);
// ---------------------------------------------------------------- b175: Ballin signs, the Kaiser approves
const ballinK = (c: Ctx) => {
  const k = ramp(c.abs, wf(175, "blessing") - 0.8, 1);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 795]} over={<>
      <Chip text="GERMANY · THE HAMBURG-AMERICA LINE" o={ramp(c.abs, wf(175, "Hamburg") - 0.3)} />
      <Tags c={c} t={[[640, 215, "ALBERT BALLIN", wf(175, "Albert"), 32], [1400, 130, "KAISER WILHELM II", wf(175, "Kaiser"), 32]]} />
    </>}>
      <PalaceRoom map />
      <F k="ballin" x={660} y={960} s={1.1} holdR="pen" rightArm={65 + 6 * Math.sin(c.sec * 6)} leftArm={60} nod={5} mood="smug" />
      <path d="M 380 880 L 960 880 L 1000 1100 L 340 1100 Z" fill="#7a4c2a" stroke={INK} strokeWidth={6} /><rect x={360} y={856} width={620} height={34} fill="#a8733f" stroke={INK} strokeWidth={6} />
      <path d="M 700 854 l 20 -30 l 170 0 l -10 30 z" fill="#fbfaf6" stroke={INK} strokeWidth={4} />
      <g transform="translate(470 856)"><Merchant x={0} y={0} s={0.15} kind="collier" flag="de" sec={0} /></g>
      <g transform={`translate(${(1 - k) * 700} 0)`}><F k="kaiser" x={1400} y={1055} s={1.12} facing={-1} mood="happy" rightArm={osc(c.sec, 1.2, 70, 130)} leftArm={20} walk={k > 0 && k < 1 ? c.sec * 6 : undefined} /></g>
    </Stage>
  );
};
const bay = (c: Ctx) => (
  <Sea c={c} mood="tropic" hy={560} y0={900} z1={1.05} behind={<Island x={1480} y={566} s={0.8} sec={c.sec} />} over={<Tag x={960} y={130} text="WELSH COAL · GERMAN SHIPS · RUSSIAN FURNACES" o={ramp(c.abs, wf(177, "Welsh") - 0.2)} size={34} />}>
    <Merchant x={1500 - c.sec * 14} y={640} s={0.36} facing={-1} kind="collier" flag="de" sec={c.sec} />
    <Merchant x={lerp(1580, 1400, c.t)} y={850} s={0.85} facing={-1} kind="collier" flag="de" sec={c.sec + 2} />
    <Warship x={lerp(480, 560, c.t)} y={860} s={0.86} kind="borodino" sec={c.sec} />
  </Sea>
);
// ---------------------------------------------------------------- b179: too deep for the canal?
const canal = (c: Ctx) => {
  const lo = ramp(c.abs, wf(179, "water") - 0.8, 1);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[760, 660]} over={<><Chip text="THE SUEZ CANAL" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1010} y={130} text="TOO DEEP IN THE WATER?" o={ramp(c.abs, wf(179, "much") - 0.2)} size={36} /><Narrator c={c} mood="surprised" /></>}>
      <CanalCut y={560} depth={330} />
      <HullSection x={760} y={590 + 46 * lo} s={0.86} water={false} load={0.2 * lo} sec={c.sec} />
      <g opacity={lo} stroke={P.crimson} strokeWidth={12} strokeLinecap="round" fill="none"><path d={`M 560 ${850 + 6 * Math.sin(c.sec * 5)} l -34 40 M 960 ${850 + 6 * Math.sin(c.sec * 5)} l 34 40 M 760 ${892 + 6 * Math.sin(c.sec * 5)} l 0 40`} /></g>
    </Stage>
  );
};

const ST: [keyof typeof PL, string, number, number, number][] = [
  ["gibraltar", "Gibraltar", -150, -14, wf(165, "Gibraltar")], ["malta", "Malta", 16, -10, wf(165, "Malta")], ["portsaid", "Port Said", 16, -12, wf(165, "Port")], ["aden", "Aden", 18, 26, wf(165, "Aden")],
  ["capetown", "Cape Town", -170, 10, wf(166, "Cape")], ["colombo", "Colombo", -70, 44, wf(166, "Colombo")], ["singapore", "Singapore", -60, 44, wf(166, "Singapore")], ["hongkong", "Hong Kong", 18, 6, wf(166, "Hong")],
];

export const p7: Shot[] = [
  { b: 153, kind: "draw", note: "A harbour: a mountain of coal under a British flag, a clerk counts; THE QUIETER WEAPON: COAL; host", draw: quieter },
  { b: 155, kind: "draw", note: "Logbook, November 1904: about 16,000 miles / the slowest transport's speed / no British port will sell / shaken; host", draw: nov, sfx: [[0.25, "pin"], [0.5, "pin"], [0.75, "pin"], [0.95, "pin"]] },
  { b: 159, kind: "close", note: "Host close-up: THINK ABOUT COAL", heading: "THINK ABOUT COAL", mood: "smug" },
  { b: 160, kind: "draw", note: "Boiler room: stokers shovel into glowing furnaces; COAL = SEA POWER / FULL BUNKERS: A FEW THOUSAND MILES", draw: boiler, sfx: [[0.2, "coal"], [0.6, "coal"]] },
  {
    b: 162, kind: "map", map: "vo", note: "World map: the whole route with a refuelling pulse again and again; HUNDREDS OF THOUSANDS OF TONS",
    c0: [60, 12], z0: 1, c1: [60, 12], z1: 1.05, date: "18,000 miles",
    layers: [
      { route: track("baltic", "north"), color: P.gold, at: 0, dur: 3 },
      ...([PL.vigo, PL.tangier, PL.dakar, PL.gabon, PL.angola, PL.luderitz, PL.nosybe, PL.camranh] as const).map((q, i) => ({ pulse: q, color: P.crimson, t: wf(162, "refuelling") - 0.3 + i * 0.28 })),
      { text: [75, -38], label: "hundreds of thousands of tons of coal", size: 44, t: wf(162, "hundreds") - 0.1 },
    ],
  },
  { b: 163, kind: "draw", note: "A Welsh pit head, its wheel turning, coal wagons roll out; HARD / HOT / NEARLY SMOKELESS", draw: welsh, sfx: [[0.55, "coal"]] },
  {
    b: 164, kind: "map", map: "vo", note: "World map: British coaling stations light up one by one as named, along the route; host",
    c0: [60, 12], z0: 1.02, c1: [60, 12], z1: 1.08, date: "Coaling stations, 1904", host: "l", mood: "smug",
    layers: [
      ...ST.map(([k, label, dx, dy, t]) => ({ city: PL[k], label, dx, dy, t: t - 0.15 })),
      ...ST.map(([k, , , , t]) => ({ pulse: PL[k], color: P.crimson, t: t - 0.15 })),
      { route: track("baltic", "north"), color: P.gold, t: wf(167, "route") - 0.6, dur: 1.6 },
    ],
  },
  { b: 168, kind: "draw", note: "A British harbour officer holds up a hand; the Russian battleship waits outside; NEUTRAL: NO COAL FOR WARSHIPS", draw: refused },
  { b: 170, kind: "card", note: "Host card: VIGO — 400 tons per ship", title: "VIGO: FIRST NO, THEN…", host: "r", mood: "grumpy", body: { num: "400", caption: "tons of coal for each ship" } },
  { b: 171, kind: "draw", note: "“It is positively insulting! Coal, bought by Russia, is in steamers close alongside and is not allowed to be put on board.”", draw: (c: Ctx) => <Letter c={c} mood="angry" size={40} lines={["“It is positively insulting!", "… Coal, bought by Russia,", "is in steamers close alongside", "and is not allowed", "to be put on board.”"]} at={[wf(171, "It"), wf(172, "Coal"), wf(172, "steamers"), wf(172, "not"), wf(172, "put")]} /> },
  { b: 173, kind: "draw", note: "The whole fleet rolls without smoke, adrift; NO COAL = 40 SHIPS ADRIFT", draw: drift },
  { b: 174, kind: "close", note: "Host close-up: THE STRANGEST DEAL OF THE AGE", heading: "A VERY STRANGE DEAL", mood: "surprised" },
  { b: 175, kind: "draw", note: "Albert Ballin signs the coal contract; Kaiser Wilhelm II walks in, delighted", draw: ballinK },
  { b: 176, kind: "draw", note: "Archive: Albert Ballin (public domain); ABOUT 60 COLLIERS; host", draw: (c: Ctx) => <Photo c={c} img="ballin.jpg" cap="ALBERT BALLIN" sub="Library of Congress · public domain" w={640} h={860} x={640} focus={[0.5, 0.3]} zoom={1.06} mood="surprised"><Tag x={1420} y={300} text="ABOUT 60 COLLIERS" o={ramp(c.abs, wf(176, "sixty") - 0.3)} size={38} /></Photo>, sfx: [[0.02, "archive"]] },
  { b: 177, kind: "draw", note: "A remote tropical bay: German colliers meet a Russian battleship; WELSH COAL · GERMAN SHIPS · RUSSIAN FURNACES", draw: bay, sfx: [[0.3, "horn"]] },
  {
    b: 178, kind: "map", map: "vo", note: "Map: Tangier, where the fleet divides",
    c0: [-4, 40], z0: 3.4, c1: [-4, 37], z1: 4, date: "Early November 1904",
    layers: [{ route: track("tangier"), color: P.gold, at: 0.02, dur: 2 }, { pin: PL.tangier, title: "TANGIER", sub: "the fleet splits", t: wf(178, "Tangier") - 0.1 }],
  },
  { b: 179, kind: "draw", note: "Cross-section of the Suez Canal: an overloaded battleship's keel nears the bed; TOO DEEP IN THE WATER?; host", draw: canal },
  {
    b: 180, kind: "map", map: "vo", note: "Map of Africa: Fölkersahm's ships through Suez (blue), Rozhestvensky round the Cape (gold), meeting at Madagascar; host",
    c0: [22, 5], z0: 1.45, c1: [24, 1], z1: 1.52, host: "l", mood: "smug", date: "November 1904",
    layers: [
      { line: SUEZ, color: "#7fc4ff", w: 8, t: wf(180, "Mediterranean") - 0.6, dur: 3.5 },
      { text: [68, -4], label: "Fölkersahm: older, lighter ships", size: 40, color: "#cfe8ff", t: wf(180, "Fölkersahm") - 0.1 },
      { route: track("dakar", "madagascar"), color: P.gold, t: wf(181, "long") - 0.4, dur: 5 },
      { text: [-9, -21], label: "Rozhestvensky: the battleships", size: 38, color: "#ffe9a8", t: wf(181, "Rozhestvensky") - 0.1 },
      { pin: PL.nosybe, title: "MADAGASCAR", sub: "meet again here", dy: 142, t: wf(182, "Madagascar") - 0.4 },
    ],
  },
];
