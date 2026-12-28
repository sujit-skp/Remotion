// Part 16 (37:30–40:00) = the end of chapter 9 and chapter 10 "The Arithmetic of the Voyage": the world's lessons, back to
// the lit hospital ship, where the battle was really lost, the four numbers, the two ships that still float (b386–b413).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL, track } from "../kit";
import { Bridge, F, Fog, HarbourHills, HullSection, INK, Log, Merchant, Photo, RadioBench, RadioRoom, Sea, SeaFront, SeaSky, Searchlight, Splash, Stage, Tag, Tags, Trawler, Warship, osc, ramp, wf } from "../draw";
import { PalaceRoom } from "../sets2";
import { FoulHull, UnderSea } from "../sets4";
import { TopShip } from "../sets6";

const photo = (img: string, cap: string, sub: string, w: number, h: number, o: { x?: number; mood?: "grumpy" | "surprised" | "smug" | "happy"; focus?: [number, number]; zoom?: number; tags?: (c: Ctx) => React.ReactNode } = {}) => (c: Ctx) => (
  <Photo c={c} img={img} cap={cap} sub={sub} w={w} h={h} x={o.x ?? 760} focus={o.focus ?? [0.5, 0.5]} zoom={o.zoom ?? 1.06} mood={o.mood ?? "smug"}>{o.tags?.(c)}</Photo>
);

/** naval officers study the battle: a chart table with both lines on it */
const study = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Tags c={c} t={[[640, 110, "SPEED", wf(387, "speed") - 0.1, 42], [1240, 110, "LONG-RANGE GUNFIRE", wf(387, "long") - 0.1, 42], [960, 1020, "FAST SHIPS, ONLY BIG GUNS", wf(388, "carrying") - 0.2, 38]]} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#2f5f8a" /><rect x={-60} y={780} width={2040} height={420} fill="#7a4c2a" stroke={INK} strokeWidth={5} />
    {[250, 700, 1220, 1670].map((x) => <g key={x} stroke={INK} strokeWidth={5}><rect x={x - 130} y={200} width={260} height={250} fill="#c99a5e" /><rect x={x - 112} y={218} width={224} height={214} fill="#a9d6f2" /><path d={`M ${x - 80} 380 L ${x + 80} 380 L ${x + 62} 406 L ${x - 62} 406 Z M ${x - 30} 380 L ${x - 30} 330 L ${x - 8} 330 L ${x - 8} 380 M ${x + 14} 380 L ${x + 14} 330 L ${x + 36} 330 L ${x + 36} 380`} fill="#26262c" /></g>)}
    <F k="kaiser" x={470} y={960} s={1.12} hat="peaked" hatColor="#1f2a4a" hatBand="#141414" coat="#1f2a4a" beard="none" mood="surprised" rightArm={osc(c.sec, 1.6, 40, 70)} />
    <F k="kaiser" x={960} y={940} s={1.12} hat="peaked" hatColor="#1f2a4a" hatBand="#141414" coat="#1f2a4a" beard="captain" beardColor="#8a8078" mood="stern" rightArm={osc(c.sec, 2, 30, 60)} leftArm={osc(c.sec, 2.4, 30, 60)} nod={8} />
    <F k="kaiser" x={1450} y={960} s={1.12} facing={-1} hat="peaked" hatColor="#1f2a4a" hatBand="#141414" coat="#1f2a4a" beard="moustache" beardColor="#6a4a2a" mood="calm" holdR="papers" rightArm={osc(c.sec, 1.8, 50, 70)} />
    <g stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M 330 770 L 1590 770 L 1700 930 L 220 930 Z" fill="#a8733f" /><path d="M 440 786 L 1480 786 L 1556 912 L 364 912 Z" fill="#2a72ae" /><rect x={220} y={930} width={1480} height={40} fill="#7a4c2a" /></g>
    {[0, 1, 2, 3].map((i) => <TopShip key={i} x={620 + i * 190 + c.sec * 5} y={812} a={0} s={0.62} navy="jp" wake={false} />)}{[0, 1, 2].map((i) => <TopShip key={i} x={900 + i * 26} y={850 + i * 22} a={-60} s={0.4} navy="ru" wake={false} />)}
  </Stage>
);
const old = (c: Ctx) => (
  <Sea c={c} mood="day" hy={560} y0={905} z1={1.05} over={<Tag x={960} y={120} text="OUT OF DATE OVERNIGHT" o={ramp(c.abs, wf(389, "looked") - 0.3)} size={42} />}>
    <Warship x={480 + c.sec * 5} y={850} s={0.82} navy="jp" kind="mikasa" sec={c.sec} smoke={0.5} /><Warship x={1430 - c.sec * 5} y={850} s={0.82} kind="borodino" facing={-1} sec={c.sec} smoke={0.5} />
  </Sea>
);
const hospital = (c: Ctx) => (
  <Sea c={c} mood="fog" hy={560} y0={905} z1={1.07} focus={[900, 640]} behind={<><g opacity={0.35}>{[1130, 1400, 1670].map((x, i) => <Warship key={x} x={x + c.sec * 6} y={590} s={0.24} kind={i === 1 ? "oslyabya" : "borodino"} night sec={c.sec + i} />)}</g><Fog k={0.8} sec={c.sec} y={450} /></>} over={<Tag x={960} y={120} text="LIT, BECAUSE THE RULES SAID SO" o={ramp(c.abs, wf(390, "rules") - 0.3)} size={38} />}>
    <Merchant x={820 + c.sec * 10} y={850} s={1.05} kind="hospital" lights sec={c.sec} />
  </Sea>
);
const eyes = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Tags c={c} t={[[620, 120, "EYES", wf(392, "eyes") - 0.1, 42], [940, 120, "FLAGS", wf(392, "flags") - 0.1, 42], [1360, 120, "SEARCHLIGHTS", wf(392, "searchlights") - 0.1, 42]]} />}>
    <SeaSky mood="night" hy={600} /><Warship x={1690} y={640} s={0.28} kind="borodino" night facing={-1} sec={c.sec} /><Searchlight x={1641} y={566} a={osc(c.sec, 5, 196, 214)} len={1300} o={ramp(c.abs, wf(392, "searchlights") - 0.4)} /><SeaFront mood="night" y0={690} sec={c.sec} rows={3} /><Bridge night />
    <F k="rozh" x={560} y={1045} s={1.15} glass="eyes" mood="stern" />
    <F k="ruSailor" x={960} y={1045} s={1.08} holdR="none" mood="worried" rightArm={osc(c.sec, 1.1, 60, 150)} leftArm={osc(c.sec, 1.3, 150, 50)} />
    <F k="gunner" x={1350} y={1045} s={1.05} facing={-1} rightArm={osc(c.sec, 1.4, 90, 120)} leftArm={24} mood="worried" />
  </Stage>
);
const net = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Tags c={c} t={[[560, 120, "RADIO", wf(393, "radio") - 0.1, 42], [860, 120, "GRIDS", wf(393, "grids") - 0.1, 42], [1270, 120, "TIMETABLES", wf(393, "timetables") - 0.1, 42]]} />}>
    <RadioRoom sec={c.sec} /><F k="operator" x={760} y={985} s={1.1} rightArm={58 + 8 * Math.sin(c.sec * 14)} leftArm={40} nod={6} /><F k="kimura" x={1080} y={985} s={1.1} facing={-1} rightArm={osc(c.sec, 1.8, 44, 66)} /><RadioBench sec={c.sec} spark={1} />
  </Stage>
);
const trapped = (c: Ctx) => (
  <Sea c={c} mood="day" hy={560} y0={905} z1={1.04} behind={<HarbourHills y={560} />} over={<Tag x={960} y={110} text="AT PORT ARTHUR" o={ramp(c.abs, c.from + 0.1)} size={42} />}>
    {[430, 1000, 1560].map((x, i) => <g key={x} transform={`rotate(${i === 1 ? 7 : -4} ${x} 800)`}><Warship x={x} y={800 + (i % 2) * 50} s={0.58} kind={i === 1 ? "borodino" : "oldbb"} sec={c.sec} smoke={0} damage={0.25} /></g>)}
    <Splash x={700} y={860} t={(c.sec * 0.9) % 2.4} s={0.8} /><Splash x={1290} y={840} t={(c.sec * 0.9 + 1.1) % 2.4} s={0.7} />
  </Sea>
);
const dogger = (c: Ctx) => (
  <Sea c={c} mood="night" hy={560} y0={880} z1={1.05} over={<Tags c={c} t={[[960, 110, "ON THE DOGGER BANK", c.from + 0.2, 42], [960, 195, "BRITAIN'S PORTS: SHUT", wf(398, "ports") - 0.3, 36]]} />}>
    <Searchlight x={640} y={600} a={10} len={1400} /><Warship x={480} y={820} s={0.78} kind="borodino" night fire={Math.max(0, 1 - (c.sec % 1.3) * 3)} elev={2} sec={c.sec} />
    <Trawler x={1300} y={830} s={0.95} sec={c.sec} num="H" lit facing={-1} /><Splash x={1080} y={860} t={(c.sec * 1.1) % 2.2} s={0.6} /><Splash x={1620} y={860} t={(c.sec * 1.1 + 0.9) % 2.2} s={0.6} />
  </Sea>
);
const heavy = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.03} over={<Tags c={c} t={[[440, 150, "OFF AFRICA: TOO MUCH COAL", c.from + 0.2, 34], [960, 1010, "THE ARMOUR SLIDES UNDER THE SEA", wf(399, "armour") - 0.1, 36]]} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#bfe3f4" /><HullSection x={960} y={600} s={1} load={ramp(c.abs, wf(399, "armour") - 0.8, 1.8)} sec={c.sec} water={false} /><path d={`M -60 ${600 + 4 * Math.sin(c.sec * 2)} ${Array.from({ length: 18 }, (_, i) => `q 30 ${i % 2 ? 10 : -10} 60 0 t 60 0`).join(" ")} L 2100 1200 L -60 1200 Z`} fill="#2a7ab8" opacity={0.55} /><path d={`M -60 ${600 + 4 * Math.sin(c.sec * 2)} ${Array.from({ length: 18 }, (_, i) => `q 30 ${i % 2 ? 10 : -10} 60 0 t 60 0`).join(" ")}`} fill="none" stroke="#fff" strokeWidth={6} />
  </Stage>
);
const hellville = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<Tags c={c} t={[[960, 900, "AT HELL-VILLE: BARNACLES GROW", wf(400, "barnacles") - 0.5, 38], [960, 990, "THE MISSION DIES, THE ORDERS STAY", wf(400, "mission") - 0.1, 38]]} />}>
    <UnderSea y={-70} bed={1120} sec={c.sec} tropic /><FoulHull y={250} k={0.4 + 0.6 * ramp(c.abs, wf(400, "barnacles") - 0.4, 3)} sec={c.sec} />
  </Stage>
);
const capital = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[900, 640]} over={<Tag x={960} y={1025} text="IN A CAPITAL THAT NEEDED A VICTORY" o={ramp(c.abs, wf(401, "needed") - 0.2)} size={38} />}>
    <PalaceRoom sec={c.sec} /><F k="nicholas" x={700} y={930} s={1.25} holdR="none" mood="calm" rightArm={osc(c.sec, 1.8, 70, 110)} /><F k="vitgeft" x={1250} y={930} s={1.1} facing={-1} holdR="papers" mood="worried" rightArm={osc(c.sec, 1.4, 60, 90)} nod={osc(c.sec, 1.1, -8, 8)} />
  </Stage>
);
const last = (c: Ctx) => <Log c={c} date="THE FINAL ENTRY" mood="grumpy" rows={[["MILES", "about 18,000", wf(403, "about")], ["SPEED", "18 on paper, 9 in battle", wf(403, "eighteen", 1)], ["COAL", "borrowed, never owned", wf(404, "always")], ["READINESS", "unpractised, overloaded", wf(405, "crews")]]} />;
const wifeLetters = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[900, 640]} over={<Tag x={690} y={120} text="HIS LETTERS ARRIVE IN JUNE" o={ramp(c.abs, wf(413, "June") - 0.4)} size={40} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#8a5a7a" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-40 + i * 170} y={-60} width={84} height={900} fill="#946484" />)}
    <g stroke={INK} strokeWidth={6}><rect x={1190} y={170} width={430} height={480} fill="#fbfaf6" /><rect x={1214} y={194} width={382} height={432} fill="#a9d6f2" /><path d="M 1214 626 L 1214 540 L 1290 540 L 1290 500 L 1350 460 L 1410 500 L 1410 560 L 1500 560 L 1500 520 L 1596 520 L 1596 626 Z" fill="#c99a66" /><path d="M 1405 194 L 1405 626 M 1214 400 L 1596 400" /><rect x={-60} y={840} width={2040} height={360} fill="#8a5f36" /></g>
    <F k="wife" x={760} y={1040} s={1.3} mood="worried" rightArm={osc(c.sec, 2.6, 58, 70)} nod={osc(c.sec, 2.6, 4, 12)} />
    <g stroke={INK} strokeWidth={5} strokeLinejoin="round"><path d="M 1120 860 L 1560 860 L 1600 920 L 1080 920 Z" fill="#a8733f" /><path d="M 1110 920 L 1110 1060 M 1570 920 L 1570 1060" strokeWidth={16} />{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${1230 + (i % 2) * 18} ${860 - i * 17}) rotate(${i % 2 ? 4 : -4})`}><rect x={0} y={-16} width={190} height={20} fill="#fdf6e2" strokeWidth={4} /></g>)}</g>
  </Stage>
);

export const p16: Shot[] = [
  {
    b: 386, kind: "map", map: "vo", note: "Map: from Tsushima the news runs across Asia; host",
    c0: [104, 26], z0: 1.75, c1: [100, 25], z1: 1.9, host: "l", mood: "surprised", date: "1905",
    layers: [{ pin: PL.tsushima, title: "TSUSHIMA", sub: "May 1905", t: wf(386, "Asian") - 0.3 }, { arrow: [[127, 33], [118, 33], [112, 30]], color: P.crimson, t: wf(386, "nationalists") - 0.3, dur: 1 }, { arrow: [[127, 31], [104, 22], [82, 24]], color: P.crimson, t: wf(386, "nationalists") + 0.1, dur: 1.4 }],
  },
  { b: 386, at: wf(386, "among") - 0.4, kind: "draw", note: "Archive: Jawaharlal Nehru as a schoolboy at Harrow (public domain); host", draw: photo("nehru.png", "JAWAHARLAL NEHRU AT HARROW", "public domain", 632, 820, { focus: [0.5, 0.25], mood: "happy" }), sfx: [[0.02, "archive"]] },
  { b: 387, kind: "draw", note: "Naval officers study the battle on a chart table; SPEED / LONG-RANGE GUNFIRE / FAST SHIPS, ONLY BIG GUNS", draw: study },
  { b: 388, at: wf(388, "and") - 0.3, kind: "draw", note: "Archive: HMS Dreadnought, 1906 (public domain); host", draw: photo("dreadnought.jpg", "HMS DREADNOUGHT", "1906 · public domain", 1120, 843, { mood: "surprised" }), sfx: [[0.02, "archive"]] },
  { b: 389, kind: "draw", note: "Mikasa and a Borodino-class ship; OUT OF DATE OVERNIGHT", draw: old },
  { b: 390, kind: "draw", note: "Back to the lit hospital ship in the fog; LIT, BECAUSE THE RULES SAID SO", draw: hospital, sfx: [[0.05, "sea"]] },
  { b: 390, at: wf(390, "Captain") - 0.4, kind: "draw", note: "Archive: Captain Narukawa and the Shinano Maru (public domain); host", draw: photo("narukawa.jpg", "CAPTAIN NARUKAWA AND THE SHINANO MARU", "public domain", 1120, 651), sfx: [[0.02, "archive"], [0.6, "morse"]] },
  { b: 391, kind: "close", note: "Host close-up: ONE MOMENT, THE WHOLE STORY", heading: "ONE MOMENT, THE WHOLE STORY", mood: "surprised" },
  { b: 392, kind: "draw", note: "A Russian bridge at night: EYES / FLAGS / SEARCHLIGHTS", draw: eyes },
  { b: 393, kind: "draw", note: "A Japanese wireless room: RADIO / GRIDS / TIMETABLES", draw: net, sfx: [[0.1, "morse"]] },
  { b: 394, kind: "close", note: "Host close-up: ONE LIGHT LOST THE BATTLE?", heading: "ONE LIGHT LOST THE BATTLE?", mood: "smug" },
  {
    b: 395, kind: "terrain", map: "bf-strait", note: "3D map: Togo's scouts spread across the strait; host",
    cam: [{ at: 0, lon: 128.7, lat: 33.6, dist: 780, pitch: 62 }, { at: 1, lon: 128.7, lat: 33.7, dist: 700, pitch: 58 }], host: "r", mood: "smug", date: "27 May 1905, morning",
    layers: [{ label: [127.6, 35.5], text: "KOREA", at: 0.03 }, { label: [129.35, 34.55], text: "TSUSHIMA", size: 30, at: 0.03 }, { label: [128.4, 32.2], text: "TOGO'S SCOUTS", size: 40, color: P.goldLight, t: wf(395, "scouts") - 0.2 }, ...([[127.3, 33.6], [127.9, 33.2], [128.5, 32.95], [129.0, 33.4], [128.3, 33.8]] as [number, number][]).map((q, i) => ({ pulse: q, color: P.gold, t: wf(395, "scouts") + i * 0.35 }))],
  },
  { b: 396, kind: "close", note: "Host close-up: LOST LONG BEFORE", heading: "LOST LONG BEFORE", mood: "grumpy" },
  { b: 397, kind: "draw", note: "Port Arthur: the trapped Pacific fleet", draw: trapped, sfx: [[0.4, "splash"]] },
  { b: 398, kind: "draw", note: "The Dogger Bank again: BRITAIN'S PORTS: SHUT", draw: dogger, sfx: [[0.1, "gun"]] },
  { b: 399, kind: "draw", note: "Cut through the hull: too much coal, the armour slides under the sea", draw: heavy, sfx: [[0.1, "coal"]] },
  { b: 400, kind: "draw", note: "Under water at Hell-Ville: the barnacles; THE MISSION DIES, THE ORDERS STAY", draw: hellville },
  { b: 401, kind: "draw", note: "The Tsar waves away an admiral's report; IN A CAPITAL THAT NEEDED A VICTORY", draw: capital },
  { b: 402, kind: "draw", note: "The logbook's final entry: the four numbers; host", draw: last, sfx: [[0.15, "card"]] },
  { b: 406, kind: "draw", note: "Photo: the museum ship Mikasa at Yokosuka (CC BY 4.0, Bellona74); host", draw: photo("mikasa_now.jpg", "MIKASA TODAY, YOKOSUKA", "photo: Bellona74 · CC BY 4.0", 1080, 810, { mood: "happy", zoom: 1.05 }), sfx: [[0.02, "archive"]] },
  { b: 408, kind: "draw", note: "Photo: the museum ship Aurora in St Petersburg (CC BY-SA 4.0, Leo Medvedev); host", draw: photo("aurora_now.jpg", "AURORA TODAY, ST PETERSBURG", "photo: Leo Medvedev · CC BY-SA 4.0", 1180, 578, { mood: "happy", zoom: 1.05 }), sfx: [[0.02, "archive"]] },
  {
    b: 410, kind: "map", map: "vo", note: "Map: the whole voyage, three oceans without one friendly base; host",
    c0: [62, 12], z0: 1.02, c1: [62, 12], z1: 1.08, host: "l", mood: "surprised", date: "Oct 1904 – May 1905",
    layers: [{ route: track("baltic", "north"), color: P.gold, at: 0.03, dur: 5 }, { pin: PL.tsushima, title: "TSUSHIMA", sub: "the destination", t: wf(412, "destination") - 0.3 }],
  },
  { b: 413, kind: "draw", note: "Politovsky's wife reads the letters that came after his death; HIS LETTERS ARRIVE IN JUNE", draw: wifeLetters },
];
