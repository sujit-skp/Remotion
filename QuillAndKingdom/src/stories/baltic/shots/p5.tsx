// Part 5 (10:00–12:30) = the crews, Novikov-Priboy, the rumours, Libau, then chapter 4 "The Night of the Trawlers":
// Kamchatka's false alarm and the bridge before one in the morning (b101–b124).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL, track } from "../kit";
import { Bridge, Chip, Deck, F, Flare, Fog, INK, Letter, Merchant, Photo, Rail, Sea, SeaFront, SeaSky, Splash, Stage, Tag, Tags, Trawler, Warship, lerp, osc, ramp, wf } from "../draw";
import { BigGun } from "../sets3";

const neverFired = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[900, 700]} over={<Tag x={960} y={130} text="NEVER FIRED IN EARNEST" o={ramp(c.abs, wf(101, "never") - 0.2)} size={38} />}>
    <SeaSky mood="north" hy={600} /><SeaFront mood="north" y0={640} sec={c.sec} rows={3} />
    <Deck y={890} />
    <BigGun x={820} y={905} s={1.2} up={27 + 4 * Math.sin(c.sec * 2)} />
    <F k="gunner" x={330} y={1040} s={0.95} rightArm={osc(c.sec, 0.8, 60, 120)} leftArm={150} />
    <F k="gunner" x={1290} y={1045} s={0.95} holdR="shell" rightArm={osc(c.sec, 1, 50, 80)} mood="worried" />
    <F k="ruSailor" x={1660} y={1045} s={0.95} facing={-1} holdR="book" rightArm={osc(c.sec, 1.4, 55, 75)} mood="surprised" nod={8} />
  </Stage>
);

const priboy = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[900, 700]} over={<>
    <Chip text="ABOARD ORYOL · 1904" o={ramp(c.abs, c.from + 0.1)} />
    <Tag x={960} y={210} text="ALEXEI NOVIKOV-PRIBOY · STEWARD" o={ramp(c.abs, wf(102, "Alexei") - 0.2)} size={34} />
  </>}>
    <SeaSky mood="north" hy={560} />
    <Warship x={1440 + c.sec * 8} y={600} s={0.34} kind="oslyabya" sec={c.sec} />
    <SeaFront mood="north" y0={614} sec={c.sec} rows={3} />
    <Rail y={880} /><Deck y={880} />
    <F k="priboy" x={lerp(600, 960, Math.min(1, c.t * 1.2))} y={1040} s={1.1} walk={c.t < 0.83 ? c.sec * 5 : undefined} holdR="papers" rightArm={62} mood="happy" />
    <F k="rozh" x={1500} y={1040} s={0.98} facing={-1} mood="angry" rightArm={osc(c.sec, 1.2, 40, 90)} />
  </Stage>
);
const hisBook = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[1000, 600]} over={<Tag x={960} y={120} text="DECADES LATER" o={ramp(c.abs, wf(103, "decades") - 0.3)} size={36} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#a8794e" />
    {Array.from({ length: 10 }, (_, i) => <line key={i} x1={i * 210} y1={-60} x2={i * 210} y2={820} stroke="#936742" strokeWidth={5} />)}
    <F k="priboy" x={560} y={940} s={1.15} hat="none" hair="parted" hairColor="#8a8278" beardColor="#8a8278" outfit="suit" coat="#3a4a5a" trim="#fbfaf6" holdR="pen" rightArm={65 + 5 * Math.sin(c.sec * 6)} leftArm={60} nod={6} />
    <rect x={-60} y={860} width={2040} height={340} fill="#6e4a2a" stroke={INK} strokeWidth={6} />
    <path d="M 560 906 L 590 870 L 790 870 L 780 906 Z" fill="#fbfaf6" stroke={INK} strokeWidth={4} />
    <g transform={`translate(1320 520) rotate(4) scale(${0.7 + 0.3 * ramp(c.abs, wf(103, "book") - 0.3)})`} opacity={ramp(c.abs, wf(103, "book") - 0.3)}>
      <rect x={-206} y={-290} width={430} height={590} rx={10} fill="#e9dcb8" stroke={INK} strokeWidth={6} />
      <rect x={-220} y={-300} width={430} height={590} rx={10} fill="#1f3a5f" stroke={INK} strokeWidth={6} />
      <rect x={-196} y={-276} width={382} height={542} fill="none" stroke={P.gold} strokeWidth={5} />
      <text x={-5} y={-150} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={54} fill={P.goldLight}>TSUSHIMA</text>
      <text x={-5} y={-92} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={P.cream}>A. NOVIKOV-PRIBOY</text>
      <g transform="translate(-5 150)"><Warship x={0} y={0} s={0.36} kind="borodino" sec={c.sec} /></g>
      <path d="M -190 162 Q -100 150 -5 162 T 180 162" fill="none" stroke="#9fd0f2" strokeWidth={7} />
    </g>
  </Stage>
);

const orders = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 962]} over={<>
    <Tags c={c} t={[[430, 150, "GUNS LOADED", wf(108, "loaded"), 34], [960, 150, "LOOKOUTS DOUBLED", wf(108, "lookouts"), 34], [1510, 150, "FIRE ON STRANGERS", wf(108, "unknown"), 34]]} />
  </>}>
    <SeaSky mood="night" hy={640} sec={c.sec} />
    <Warship x={1500} y={664} s={0.34} kind="borodino" sec={c.sec} night />
    <SeaFront mood="night" y0={680} sec={c.sec} rows={3} />
    <Bridge night />
    <F k="rozh" x={900} y={1055} s={1.05} mood="angry" rightArm={osc(c.sec, 1.1, 80, 130)} leftArm={20} />
    <F k="ruSailor" x={300} y={1060} s={0.92} holdR="none" glass="eyes" mood="worried" nod={osc(c.sec, 2, -5, 5)} />
    <F k="ruSailor" x={1700} y={1060} s={0.92} facing={-1} holdR="none" glass="eyes" mood="worried" nod={osc(c.sec, 2.4, 5, -5)} />
    <F k="gunner" x={1190} y={1062} s={0.9} holdR="shell" rightArm={osc(c.sec, 0.9, 45, 80)} facing={-1} mood="surprised" />
  </Stage>
);

const tsar = (c: Ctx) => (
  <Photo c={c} img="tsar_rozh.jpg" cap="NICHOLAS II AND ROZHESTVENSKY" sub="public domain" w={1080} h={800} x={740} focus={[0.5, 0.4]} zoom={1.08} mood="smug">
    <Tag x={1640} y={250} text="15 OCTOBER 1904" o={ramp(c.abs, wf(109, "October") - 0.2)} size={30} />
  </Photo>
);
const kamPhoto = (c: Ctx) => <Photo c={c} img="kamchatka.jpg" cap="KAMCHATKA · THE REPAIR SHIP" sub="a floating workshop · public domain" w={1120} h={780} x={760} focus={[0.5, 0.55]} zoom={1.1} mood="smug" />;

// ---------------------------------------------------------------- b114–b115: Kamchatka sees ships, and fires
const swede = (c: Ctx) => (
  <Sea c={c} mood="night" hy={560} y0={880} z1={1.05} over={<>
    <Chip text="THE NORTH SEA · ABOUT 9 P.M." o={ramp(c.abs, c.from + 0.1)} />
    <Tag x={1420} y={330} text="NEUTRAL MERCHANT SHIPS" o={ramp(c.abs, wf(114, "neutral") - 0.2)} size={30} />
  </>}>
    <Merchant x={1500 - c.sec * 14} y={640} s={0.42} facing={-1} kind="collier" flag="none" lights night sec={c.sec} />
    <Merchant x={1130 - c.sec * 12} y={606} s={0.28} facing={-1} kind="collier" flag="none" lights night sec={c.sec + 2} />
    <Fog k={0.4} sec={c.sec} y={520} c="#8a9ab8" />
    <Warship x={560 + c.sec * 8} y={860} s={0.95} kind="repair" night sec={c.sec} />
  </Sea>
);
const kamFires = (c: Ctx) => {
  const f = Math.max(0, Math.sin(c.sec * 5));
  return (
    <Sea c={c} mood="night" hy={560} y0={880} z1={1.07} focus={[800, 680]} over={<>
      <Tag x={960} y={130} text="ABOUT 300 SHELLS, BY ONE ACCOUNT" o={ramp(c.abs, wf(115, "three") - 0.2)} size={34} />
      <Tag x={960} y={1030} text="TO THE FLAGSHIP: UNDER ATTACK" o={ramp(c.abs, wf(115, "radioed") - 0.2)} size={32} />
    </>}>
      <Merchant x={1500 - c.sec * 16} y={630} s={0.36} facing={-1} kind="collier" flag="none" lights night sec={c.sec} />
      <Warship x={620} y={860} s={1} kind="repair" night sec={c.sec} fire={f} />
      {[0, 0.8, 1.6].map((o, i) => <Splash key={i} x={1240 + i * 210} y={700 + (i % 2) * 90} t={(c.sec + o) % 2.4} s={0.6} />)}
    </Sea>
  );
};
const eight = (c: Ctx) => <Letter c={c} night chip="KNYAZ SUVOROV · 21 OCTOBER 1904" size={52} lines={["“attacked on all sides", "by eight torpedo-boats.”"]} at={[wf(116, "attacked"), wf(116, "eight")]} />;

// ---------------------------------------------------------------- b117–b120: you, on the bridge
const youBridge = (c: Ctx) => (
  <Stage c={c} z0={1.01} z1={1.08} focus={[960, 990]} over={<>
    <Chip text="YOU ARE HERE · 22 OCTOBER, JUST BEFORE 1 A.M." o={ramp(c.abs, wf(117, "bridge") - 0.4)} />
    <Tag x={960} y={210} text="DARK · COLD · FOGGY" o={ramp(c.abs, wf(118, "dark") - 0.2)} size={36} />
  </>}>
    <SeaSky mood="night" hy={680} sec={c.sec} />
    <Warship x={1290} y={704} s={0.26} kind="borodino" night sec={c.sec} />
    <Fog k={0.7} sec={c.sec} y={500} c="#7a8aa8" />
    <Bridge night />
    <F k="rozh" x={960} y={1058} s={1.05} glass="eyes" mood="stern" nod={osc(c.sec, 3, -4, 5)} />
    <F k="ruSailor" x={250} y={1062} s={0.9} holdR="lantern" rightArm={osc(c.sec, 2, 60, 80)} mood="worried" />
    <F k="politovsky" x={1670} y={1062} s={0.95} facing={-1} mood="worried" rightArm={osc(c.sec, 1.2, 100, 130)} leftArm={20} />
  </Stage>
);
const tired = (c: Ctx) => (
  <Stage c={c} z0={1.05} z1={1.12} focus={[960, 1012]} over={<Tags c={c} t={[[560, 140, "BARELY SLEPT", wf(119, "barely"), 36], [1300, 140, "TOLD: TORPEDO BOATS ARE HUNTING US", wf(120, "torpedo"), 30]]} />}>
    <SeaSky mood="night" hy={680} sec={c.sec} />
    <Fog k={0.6} sec={c.sec} y={500} c="#7a8aa8" />
    <Bridge night />
    <F k="politovsky" x={330} y={1058} s={1} beard="none" mood="worried" nod={osc(c.sec, 2.2, 0, 16)} lean={osc(c.sec, 2.2, 0, 9)} rightArm={12} />
    <F k="ruSailor" x={880} y={1062} s={1} holdR="none" mood="worried" nod={osc(c.sec, 1.9, 4, 18)} lean={-6} />
    <F k="ruSailor" x={1230} y={1062} s={0.95} holdR="papers" mood="surprised" facing={1} rightArm={osc(c.sec, 0.7, 70, 110)} />
    <F k="rozh" x={1640} y={1058} s={1.05} facing={-1} mood="angry" rightArm={osc(c.sec, 0.8, 60, 100)} />
  </Stage>
);

// ---------------------------------------------------------------- b122–b124: rockets, and what they really were
const rockets = (c: Ctx) => (
  <Sea c={c} mood="night" hy={560} y0={880} z1={1.08} focus={[960, 560]} over={<Tag x={960} y={130} text="SMALL DARK VESSELS AHEAD" o={ramp(c.abs, wf(122, "small") - 0.2)} size={32} />} front={<g><path d="M 480 1200 L 890 880 Q 960 846 1030 880 L 1440 1200 Z" fill="#23232c" stroke={INK} strokeWidth={8} /><line x1={960} y1={862} x2={960} y2={700} stroke={INK} strokeWidth={12} /></g>}>
    <Flare x={620} y={600} t={c.abs - wf(122, "green") + 0.2} />
    <Flare x={1240} y={600} t={c.abs - wf(122, "white") + 0.1} c="#fbfaf6" />
    <Flare x={480} y={600} t={c.abs - wf(122, "small")} />
    <Flare x={1450} y={600} t={c.abs - wf(122, "small") - 0.6} c="#fbfaf6" />
    {[[420, 640, 0.42], [860, 610, 0.34], [1300, 650, 0.45], [1640, 615, 0.34]].map(([x, y, s], i) => <Trawler key={x} x={x - c.sec * 14} y={y} s={s} facing={-1} sec={c.sec + i} />)}
    <Fog k={0.55} sec={c.sec} y={480} c="#8a9ab8" />
  </Sea>
);
const gamecock = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 750]} over={<>
    <Chip text="THE GAMECOCK FLEET OF HULL" o={ramp(c.abs, wf(123, "Gamecock") - 0.3)} />
    <Tags c={c} t={[[700, 215, "30–40 FISHING BOATS · UNARMED", wf(123, "thirty"), 32], [1250, 300, "ROCKET = WHICH WAY TO HAUL", wf(124, "rockets"), 30]]} />
  </>}>
    <SeaSky mood="night" hy={600} sec={c.sec} />
    <Flare x={1650} y={620} t={(c.abs - wf(124, "rockets") + 0.2)} />
    {[[260, 0.3], [700, 0.36], [1180, 0.32]].map(([x, s], i) => <Trawler key={x} x={x + c.sec * 5} y={624 + i * 8} s={s} lit sec={c.sec + i} />)}
    <SeaFront mood="night" y0={650} sec={c.sec} rows={3} />
    <rect x={-60} y={900} width={2040} height={300} fill="#8a5a34" stroke={INK} strokeWidth={6} />
    <rect x={-60} y={850} width={2040} height={56} fill="#3a4a5a" stroke={INK} strokeWidth={6} />
    <path d={`M 780 960 Q 960 ${870 + 14 * Math.sin(c.sec * 3)} 1150 960 L 1230 1120 L 700 1120 Z`} fill="#e9dcb8" fillOpacity={0.6} stroke={INK} strokeWidth={5} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${790 + i * 80} 960 L ${730 + i * 110} 1120 M ${740 + i * 12} ${985 + i * 30} L ${1190 + i * 10} ${985 + i * 30}`} stroke="#8a7a54" strokeWidth={4} />)}
    <F k="fisher" x={600} y={1050} s={1.05} rightArm={osc(c.sec, 1, 60, 95)} leftArm={osc(c.sec, 1, 95, 60)} lean={osc(c.sec, 1, -8, 6)} />
    <F k="fisher2" x={1340} y={1050} s={1.05} facing={-1} holdR="fish" rightArm={osc(c.sec, 1.2, 60, 100)} mood="happy" />
  </Stage>
);

export const p5: Shot[] = [
  { b: 101, kind: "draw", note: "Gunners puzzle over a big gun, one reads the manual; NEVER FIRED IN EARNEST", draw: neverFired },
  { b: 102, kind: "draw", note: "Aboard Oryol: young steward Novikov-Priboy carries papers past a cross officer", draw: priboy },
  { b: 103, at: wf(103, "decades") - 0.3, kind: "draw", note: "Decades later he writes; the book TSUSHIMA appears", draw: hisBook, sfx: [[0.4, "archive"]] },
  { b: 104, kind: "close", note: "Host close-up: THIRD: AFRAID BEFORE IT SAILED", heading: "THIRD: AFRAID BEFORE IT SAILED", mood: "smug" },
  {
    b: 105, kind: "map", map: "vo", note: "Map of Denmark and Scandinavia: reports of torpedo boats pulse in the straits, then NONE OF IT WAS TRUE; host",
    c0: [14, 58], z0: 5, c1: [12.5, 57.5], z1: 5.4, host: "r", mood: "surprised", date: "Autumn 1904",
    layers: [
      { city: PL.libau, label: "Libau", dx: 20, dy: 8, at: 0.02 },
      { city: [12.57, 55.68], label: "Copenhagen", dx: 18, dy: 34, t: wf(105, "Denmark") - 0.3 },
      { pulse: [10.8, 57.6], color: P.crimson, t: wf(105, "Japanese") }, { pulse: [7.0, 57.6], color: P.crimson, t: wf(105, "torpedo") }, { pulse: [11.0, 55.4], color: P.crimson, t: wf(105, "hiding") },
      { text: [7.6, 59.4], label: "REPORTED: TORPEDO BOATS HIDING", size: 40, color: "#ffd7d0", t: wf(105, "hiding") },
      { pin: [8.6, 54.2], title: "NOT TRUE", sub: "not one report was right", t: wf(106, "none") - 0.2 },
    ],
  },
  { b: 107, kind: "draw", note: "Rozhestvensky on the night bridge orders guns loaded, lookouts doubled, strangers fired on", draw: orders, sfx: [[0.55, "pin"], [0.7, "pin"], [0.85, "pin"]] },
  { b: 109, kind: "draw", note: "Archive: Nicholas II and Rozhestvensky (public domain); 15 OCTOBER 1904; host", draw: tsar, sfx: [[0.02, "archive"]] },
  {
    b: 110, kind: "map", map: "vo", note: "Map: the fleet's track from Libau round Denmark; RAN AGROUND / STEERING FAILED / FIRED AT SMALL BOATS",
    c0: [15, 57], z0: 5.4, c1: [12.5, 57], z1: 5.6, date: "October 1904",
    layers: [
      { city: PL.libau, label: "Libau", dx: 20, dy: 8, at: 0.02 },
      { route: track("baltic"), color: P.gold, at: 0.04, dur: 5 },
      { text: [18.2, 54.4], label: "ships run aground", size: 38, t: wf(110, "ran") }, { text: [14.0, 59.6], label: "steering gear fails", size: 38, t: wf(110, "steering") },
      { text: [7.0, 55.8], label: "shots at small boats", size: 38, color: "#ffd7d0", t: wf(110, "fired") },
    ],
  },
  { b: 111, kind: "draw", note: "Politovsky writes: “a state of nervous tension and panic.”", draw: (c: Ctx) => <Letter c={c} size={52} lines={["“a state of nervous", "tension and panic.”"]} at={[wf(111, "state"), wf(111, "tension")]} /> },
  { b: 112, kind: "draw", note: "Archive: the repair ship Kamchatka (public domain); host", draw: kamPhoto, sfx: [[0.02, "archive"]] },
  {
    b: 113, kind: "terrain", map: "northsea", note: "3D map: the North Sea; the battleships' track runs south-west, Kamchatka drops far behind; host",
    cam: [{ at: 0, lon: 4.0, lat: 55.5, dist: 700, pitch: 66 }, { at: 1, lon: 4.2, lat: 55.7, dist: 620, pitch: 66 }],
    date: "21 October 1904", host: "r", mood: "surprised",
    layers: [
      { route: [[7.6, 57.5], [6.0, 56.9], [4.2, 55.9], [3.0, 55.1]], color: P.gold, t: wf(113, "Kamchatka") - 0.6, dur: 2 },
      { label: [2.6, 55.3], text: "THE BATTLESHIPS", size: 32, t: wf(113, "battleships") - 1.2 },
      { pulse: [6.6, 57.15], color: P.crimson, t: wf(113, "fell") },
      { label: [6.4, 57.6], text: "KAMCHATKA", size: 34, color: P.goldLight, t: wf(113, "engine") - 0.2 },
    ],
  },
  { b: 114, kind: "draw", note: "Night: Kamchatka sees lit merchant ships in the mist; NEUTRAL MERCHANT SHIPS", draw: swede },
  { b: 115, kind: "draw", note: "Kamchatka blazes away into the night; ABOUT 300 SHELLS, BY ONE ACCOUNT / UNDER ATTACK", draw: kamFires, sfx: [[0.1, "gun"], [0.4, "gun"], [0.75, "morse"]] },
  { b: 116, kind: "draw", note: "Politovsky writes down the signal: “attacked on all sides by eight torpedo-boats.”", draw: eight, sfx: [[0.35, "morse"]] },
  { b: 117, kind: "draw", note: "You on Suvorov's bridge, fog; DARK · COLD · FOGGY", draw: youBridge },
  { b: 119, kind: "draw", note: "Exhausted officers nod off while a messenger waves the signal; BARELY SLEPT", draw: tired },
  {
    b: 121, kind: "terrain", map: "northsea", note: "3D map: the Dogger Bank, a pin in the middle of the North Sea; HULL; host",
    cam: [{ at: 0, lon: 2.4, lat: 54.6, dist: 800, pitch: 62 }, { at: 1, lon: 2.2, lat: 54.7, dist: 700, pitch: 56 }],
    date: "22 October 1904", host: "r", mood: "surprised",
    layers: [
      { city: PL.hull, text: "HULL", at: 0.04 },
      { pulse: [2.6, 54.9], color: P.crimson, t: wf(121, "Dogger") - 0.1 },
      { label: [2.6, 55.25], text: "DOGGER BANK", size: 46, color: P.goldLight, t: wf(121, "Dogger") - 0.1 },
    ],
  },
  { b: 122, kind: "draw", note: "Over the bow: a green and a white rocket, small dark boats cross ahead", draw: rockets, sfx: [[0.15, "splash"]] },
  { b: 123, kind: "draw", note: "On a Gamecock trawler: two fishermen haul the net; 30–40 FISHING BOATS · UNARMED / ROCKET = WHICH WAY TO HAUL", draw: gamecock },
];
