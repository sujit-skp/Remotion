// Part 3 (5:00–7:30) = "The Trap at Port Arthur" goes on: Makarov's drills and death, Vitgeft's break-out, the
// arithmetic of autumn 1904, Lake Baikal, and the only fleet left (b50–b74).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL, track } from "../kit";
import { Chip, Deck, Destroyer, F, HarbourHills, INK, Merchant, Narrator, Photo, Rail, Sea, SeaSky, Snow, Splash, Stage, Tag, Warship, lerp, osc, ramp, wf } from "../draw";
import { Blast, CoalGauge, Howitzer, Mine, Snowfield, Train } from "../sets2";

// ---------------------------------------------------------------- b50: Makarov drills the squadron
const drill = (c: Ctx) => {
  const sweep = ramp(c.abs, wf(50, "swept") - 0.3, 1.4);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<>
      <Chip text="PORT ARTHUR · MARCH 1904" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={420} y={190} text="CREWS DRILLED" o={ramp(c.abs, wf(50, "drilled") - 0.2)} size={30} />
      <Tag x={1000} y={190} text="MINES SWEPT" o={ramp(c.abs, wf(50, "swept") - 0.2)} size={30} />
      <Tag x={1540} y={190} text="TOGO CHALLENGED" o={ramp(c.abs, wf(50, "challenge") - 0.2)} size={30} />
    </>}>
      <SeaSky mood="day" hy={600} />
      <HarbourHills y={600} />
      <Destroyer x={lerp(700, 1000, sweep)} y={690} s={0.5} navy="ru" sec={c.sec} wake={0.4} />
      <g opacity={1 - ramp(c.abs, wf(50, "mines") + 0.2, 0.6)}><Mine x={1190} y={716} s={0.6} sec={c.sec} /><Mine x={1330} y={730} s={0.6} sec={c.sec} /></g>
      <Splash x={1260} y={726} t={c.abs - wf(50, "mines") - 0.1} s={0.6} />
      <Rail y={890} />
      <Deck y={890} />
      <F k="makarov" x={960} y={1050} s={1.1} rightArm={osc(c.sec, 1.4, 90, 130)} leftArm={24} />
      {[230, 470].map((x, i) => <F key={x} k="gunner" x={x} y={1050} s={0.86} walk={c.sec * 8 + i} mood="stern" leftArm={osc(c.sec + i, 0.7, 20, 80)} rightArm={osc(c.sec + i, 0.7, 80, 20)} />)}
      {[1370, 1610].map((x, i) => <F key={x} k="gunner" x={x} y={1050} s={0.86} holdR="shell" mood="stern" rightArm={osc(c.sec + i * 0.3, 0.9, 50, 90)} facing={-1} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b51–b52: the mine
const petropavlovsk = (c: Ctx) => {
  const hit = wf(51, "struck") - 0.05, mag = wf(52, "blast");
  const x = lerp(520, 900, Math.min(1, (c.abs - c.from) / (hit - c.from)));
  return (
    <Sea c={c} mood="day" hy={560} y0={910} z1={1.08} focus={[960, 680]} behind={<HarbourHills y={560} />} over={<>
      <Chip text="OFF PORT ARTHUR · 13 APRIL 1904" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={960} y={205} text="PETROPAVLOVSK · MAKAROV'S FLAGSHIP" o={ramp(c.abs, wf(51, "flagship") - 0.2)} size={32} />
      <Tag x={960} y={1030} text="HER OWN MAGAZINES EXPLODE" o={ramp(c.abs, wf(52, "magazines") - 0.3)} size={32} />
    </>}>
      {[150, 1560].map((q, i) => <Warship key={q} x={q + c.sec * 8} y={590} s={0.3} kind={i ? "borodino" : "oldbb"} sec={c.sec + i} />)}
      <g opacity={c.abs < hit ? 1 : 0}><Mine x={1240} y={850} s={0.9} sec={c.sec} /></g>
      <Warship x={x} y={850} s={0.92} kind="oldbb" sec={c.sec} damage={0.75 * ramp(c.abs, mag, 0.8)} roll={7 * ramp(c.abs, hit, 2.5)} sink={60 * ramp(c.abs, hit + 0.5, 3)} />
      <Splash x={1250} y={880} t={c.abs - hit} s={1.1} />
      <Blast x={1210} y={790} s={0.8} t={c.abs - hit} />
      <Blast x={980} y={760} s={1.35} t={c.abs - mag} />
    </Sea>
  );
};
const frenchPaper = (c: Ctx) => (
  <Photo c={c} img="petropavlovsk_end.jpg" cap="THE LOSS OF THE PETROPAVLOVSK" sub="French illustrated newspaper, April 1904 · public domain" w={690} h={860} focus={[0.5, 0.45]} zoom={1.08} mood="surprised">
    <Tag x={1530} y={300} text="ABOUT 2 MINUTES" o={ramp(c.abs, wf(53, "two") - 0.2)} size={34} />
    <Tag x={1530} y={390} text="600+ DEAD" o={ramp(c.abs, wf(53, "six") - 0.2)} size={34} />
  </Photo>
);

// ---------------------------------------------------------------- b55 (from "began hauling"): the howitzers
const hauling = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.07} focus={[960, 700]} over={<Tag x={960} y={130} text="ELEVEN-INCH SIEGE HOWITZERS" o={ramp(c.abs, c.from + 0.2)} size={36} />}>
    <SeaSky mood="day" hy={760} />
    <g stroke={INK} strokeWidth={6}>
      <path d="M -60 900 Q 500 860 900 720 Q 1300 560 1980 470 L 1980 1200 L -60 1200 Z" fill="#b89a6a" />
      <path d="M -60 980 Q 600 960 1000 860 Q 1500 720 1980 700 L 1980 1200 L -60 1200 Z" fill="#9a7a4a" />
    </g>
    <g transform={`translate(${c.sec * 26} ${-c.sec * 9}) rotate(-11 700 900)`}>
      <Howitzer x={640} y={920} s={1.25} />
      {[470, 640, 810].map((x) => <circle key={x} cx={x} cy={940} r={26} fill="#6a4a2a" stroke={INK} strokeWidth={5} />)}
      <path d="M 820 880 L 1540 850" stroke="#6a4a2a" strokeWidth={9} />
      {[980, 1160, 1340, 1520].map((x, i) => <F key={x} k="jpSoldier" x={x} y={950} s={0.78} holdR="none" walk={c.sec * 5 + i} lean={20} rightArm={100} leftArm={95} />)}
    </g>
  </Stage>
);

// ---------------------------------------------------------------- b58: a shell on Tsesarevich's bridge
const bridgeHit = (c: Ctx) => {
  const hit = wf(58, "burst") - 0.05;
  const out = ramp(c.abs, wf(59, "swung") - 0.2, 4);
  return (
    <Sea c={c} mood="battle" hy={560} y0={900} z1={1.06} focus={[960, 640]} over={<>
      <Chip text="THE YELLOW SEA · 10 AUGUST 1904" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={960} y={200} text="VITGEFT KILLED · THE HELM JAMMED" o={ramp(c.abs, wf(58, "killing") - 0.2) * (1 - ramp(c.abs, wf(59, "line") - 0.4))} size={32} />
      <Tag x={960} y={200} text="THE LINE FALLS APART" o={ramp(c.abs, wf(59, "line", 1) - 0.2)} size={36} />
    </>}>
      {[220, 640, 1060].map((x, i) => <Warship key={x} x={x + (i - 1) * 60 * out} y={600 + (i % 2) * 26 * out} s={0.32} facing={out > 0.4 && i % 2 ? -1 : 1} kind={i === 1 ? "oslyabya" : "oldbb"} sec={c.sec + i} />)}
      <g transform={`translate(${-120 * out} ${26 * out}) rotate(${5 * out} 980 850)`}>
        <Warship x={980} y={850} s={0.95} kind="borodino" sec={c.sec} fire={c.abs < hit ? 0.4 + 0.4 * Math.sin(c.sec * 4) : 0} damage={0.4 * ramp(c.abs, hit, 0.6)} roll={-3 * out} />
        <Blast x={1200} y={650} s={0.8} t={c.abs - hit} />
      </g>
      <Splash x={420} y={890} t={(c.sec * 0.9) % 2.4} s={0.7} />
      <Splash x={1640} y={890} t={(c.sec * 0.9 + 1.2) % 2.4} s={0.7} />
    </Sea>
  );
};
const tsingtao = (c: Ctx) => <Photo c={c} img="tsesarevich_damage.jpg" cap="TSESAREVICH AT TSINGTAO · AUGUST 1904" sub="disarmed in a neutral German port · public domain" w={1080} h={800} x={740} focus={[0.5, 0.5]} zoom={1.05} mood="grumpy" />;

// ---------------------------------------------------------------- b63–b64: troopships come and go
const supply = (c: Ctx) => (
  <Sea c={c} mood="day" hy={560} y0={900} z1={1.04} over={<>
    <Tag x={960} y={130} text="SUPPLIED BY SEA · NOBODY STOPS THEM" o={ramp(c.abs, wf(63, "supplied") - 0.2)} size={34} />
    <Narrator c={c} mood="grumpy" />
  </>}>
    {[120, 640, 1160].map((x, i) => <Merchant key={x} x={x + c.sec * 14} y={610} s={0.34} kind="collier" flag="jp" sec={c.sec + i} />)}
    <Merchant x={300 + c.sec * 20} y={730} s={0.55} kind="liner" sec={c.sec} />
    <Merchant x={1150 + c.sec * 20} y={740} s={0.55} kind="collier" flag="jp" sec={c.sec + 3} />
    <Merchant x={560 + c.sec * 26} y={880} s={0.9} kind="liner" sec={c.sec + 1} />
  </Sea>
);

// ---------------------------------------------------------------- b66: rails across Lake Baikal
const baikal = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 700]} over={<>
    <Chip text="LAKE BAIKAL · WINTER 1904" o={ramp(c.abs, c.from + 0.1)} />
    <Tag x={960} y={210} text="RAILS LAID ON THE ICE" o={ramp(c.abs, wf(66, "laid") - 0.2)} size={38} />
  </>}>
    <Snowfield y={620} />
    <rect x={-60} y={640} width={2040} height={560} fill="#cfe6f4" />
    {[[200, 720], [900, 700], [1500, 760], [500, 980], [1300, 1000]].map(([x, y]) => <path key={x} d={`M ${x} ${y} l 90 18 l 60 -10 l 110 26 M ${x + 150} ${y + 8} l 30 40`} fill="none" stroke="#9cc4dc" strokeWidth={5} />)}
    {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-40 + i * 92} y={862} width={52} height={16} fill="#6a4a2a" stroke={INK} strokeWidth={3} />)}
    <rect x={-60} y={852} width={2040} height={12} fill="#8e99a5" stroke={INK} strokeWidth={4} />
    <Train x={lerp(560, 1240, c.t)} y={852} s={0.95} sec={c.sec * 0.7} n={3} />
    <F k="worker" x={1480} y={1000} s={0.8} holdR="hammer" rightArm={osc(c.sec, 0.7, 50, 140)} coat="#5a4a3a" />
    <F k="guard" x={1730} y={1010} s={0.8} facing={-1} holdR="shovel" rightArm={osc(c.sec, 1, 50, 80)} />
    <Snow sec={c.sec} />
  </Stage>
);

// ---------------------------------------------------------------- b73–b74: how far a battleship gets, and no base
const noBases = (c: Ctx) => {
  const k = ramp(c.abs, wf(74, "steam") - 0.3, 4);
  return (
    <Sea c={c} mood="day" hy={560} y0={900} z1={1.04} over={<>
      <Tag x={620} y={130} text="A FEW THOUSAND MILES PER LOAD" o={ramp(c.abs, wf(74, "few") - 0.2)} size={32} />
      <Tag x={620} y={215} text="RUSSIAN COALING BASES ON THE WAY: 0" o={ramp(c.abs, wf(74, "not") - 0.2)} size={32} />
      <CoalGauge x={1590} y={400} k={1 - 0.94 * k} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <Warship x={lerp(520, 900, c.t)} y={860} s={0.95} kind="borodino" sec={c.sec} smoke={1 - 0.8 * k} />
    </Sea>
  );
};

export const p3: Shot[] = [
  { b: 50, kind: "draw", note: "Makarov on deck: crews drill, a mine is swept, ships go out; CREWS DRILLED / MINES SWEPT / TOGO CHALLENGED", draw: drill },
  { b: 51, kind: "draw", note: "Petropavlovsk steams home, strikes a mine, her magazines blow up and she settles", draw: petropavlovsk, sfx: [[0.62, "gun"], [0.86, "gun"]] },
  { b: 53, kind: "draw", note: "Archive: a French newspaper's picture of the sinking, 1904 (public domain); ABOUT 2 MINUTES / 600+ DEAD; host", draw: frenchPaper, sfx: [[0.02, "archive"]] },
  { b: 54, kind: "close", note: "Host close-up: RUSSIA'S INITIATIVE DIED TOO", heading: "THE INITIATIVE DIED WITH HIM", mood: "grumpy" },
  {
    b: 55, kind: "terrain", map: "bf-east", note: "3D map: Japanese landings on the Liaodong Peninsula, the railway north is cut; VITGEFT STAYS IN HARBOUR; host",
    cam: [{ at: 0, lon: 122.4, lat: 39.4, dist: 760, pitch: 60 }, { at: 1, lon: 122.0, lat: 39.2, dist: 560, pitch: 58 }],
    date: "Spring – summer 1904", host: "l", mood: "grumpy",
    layers: [
      { city: PL.portarthur, text: "VITGEFT IN HARBOUR", capital: true, at: 0.02 },
      { route: [[124.6, 38.4], [123.4, 39.0], [122.5, 39.45]], color: P.crimson, dash: false, w: 12, t: wf(55, "landed") - 0.4, dur: 1 },
      { label: [123.9, 38.7], text: "JAPANESE LANDINGS", size: 32, t: wf(55, "landed") },
      { route: [PL.portarthur, [121.7, 39.05], [121.9, 39.5], [122.3, 40.2], [123.2, 41.4]], color: "#fdf6e2", t: c0(), dur: 0.5, w: 7 },
      { label: [121.3, 39.75], text: "RAILWAY CUT", size: 34, color: P.goldLight, t: wf(55, "cut") - 0.1 },
    ],
  },
  { b: 55, at: wf(55, "hauling") - 0.4, kind: "draw", note: "Japanese soldiers haul a giant howitzer uphill on rollers; ELEVEN-INCH SIEGE HOWITZERS", draw: hauling },
  {
    b: 56, kind: "terrain", map: "bf-east", note: "3D map: Vitgeft breaks out of Port Arthur for Vladivostok (dashed), Togo's arrow meets him in the Yellow Sea; host",
    cam: [{ at: 0, lon: 128, lat: 38.6, dist: 1900, pitch: 60 }, { at: 1, lon: 124.4, lat: 37.6, dist: 1000, pitch: 58 }],
    date: "10 August 1904", host: "l", mood: "surprised",
    layers: [
      { city: PL.portarthur, text: "PORT ARTHUR", capital: true, at: 0.02 },
      { city: PL.vladivostok, text: "VLADIVOSTOK", at: 0.02, out: 0.55 },
      { route: [PL.portarthur, [122.3, 37.9], [123.4, 37.0], [125.0, 34.4], [128.6, 34.2], [131.0, 37.5], PL.vladivostok], color: P.gold, t: wf(56, "Vladivostok") - 0.9, dur: 1.4 },
      { route: [[125.6, 36.4], [124.3, 36.8], [123.4, 37.1]], color: P.crimson, dash: false, w: 11, t: wf(57, "Togo") - 0.1, dur: 0.7 },
      { pulse: [123.2, 37.2], color: P.crimson, t: wf(57, "met") },
      { label: [125.7, 36.1], text: "TOGO", size: 40, t: wf(57, "Togo") },
    ],
  },
  { b: 58, kind: "draw", note: "Battle: a shell bursts on Tsesarevich's bridge; she swings out of line and the line falls apart", draw: bridgeHit, sfx: [[0.15, "gun"], [0.34, "gun"]] },
  { b: 60, kind: "draw", note: "Archive: Tsesarevich, damaged, interned at Tsingtao, August 1904 (public domain); host", draw: tsingtao, sfx: [[0.02, "archive"]] },
  { b: 61, kind: "card", note: "Host card: AUTUMN 1904 — Pacific Squadron: TRAPPED; armies in Manchuria: PUSHED BACK", title: "AUTUMN 1904: THE ARITHMETIC", host: "r", mood: "grumpy", body: { vs: [{ h: "BY SEA", lines: ["Pacific Squadron", "trapped"], c: P.crimson }, { h: "BY LAND", lines: ["Japanese armies", "in Manchuria"], c: P.royal }] } },
  { b: 63, kind: "draw", note: "Japanese troopships steam past in an unbroken line; SUPPLIED BY SEA · NOBODY STOPS THEM; host", draw: supply },
  {
    b: 65, kind: "map", map: "vo", note: "World map: the Trans-Siberian railway draws from Moscow to Manchuria, one thin line",
    c0: [80, 52], z0: 1.75, c1: [84, 52], z1: 1.9, date: "Trans-Siberian Railway",
    layers: [
      { city: PL.moscow, label: "Moscow", dx: -40, dy: 44, at: 0.02 },
      { line: [[37.6, 55.75], [49, 53.3], [60.6, 55.0], [73.4, 55.0], [83, 55], [92.9, 56], [104.3, 52.3], [107.6, 51.8], [113.5, 52], [119.8, 49.4], [126.6, 45.8], [123.4, 41.8], [121.3, 38.9]], color: P.goldLight, w: 7, t: wf(65, "single") - 0.4, dur: 2.6 },
      { city: PL.portarthur, label: "Port Arthur", dx: 18, dy: 30, t: wf(65, "Trans") - 0.4 },
    ],
  },
  { b: 66, kind: "draw", note: "Archive: a locomotive on a flat car on the ice of Lake Baikal, 1904 (public domain); host", draw: (c: Ctx) => <Photo c={c} img="baikal.jpg" cap="A LOCOMOTIVE ON THE ICE OF LAKE BAIKAL" sub="photo: Prince Khilkov · BnF · public domain" w={1040} h={800} x={740} focus={[0.5, 0.55]} zoom={1.12} mood="surprised" />, sfx: [[0.02, "archive"]] },
  { b: 66, at: wf(66, "first") - 0.5, kind: "draw", note: "Lake Baikal in winter: a train crawls over rails laid on the ice, men hammer and shovel; RAILS LAID ON THE ICE", draw: baikal },
  { b: 67, kind: "card", note: "Host card: vs — JAPAN: an army by sea, in days / RUSSIA: an army across a continent", title: "MOVING AN ARMY", host: "r", mood: "smug", body: { vs: [{ h: "JAPAN", lines: ["a narrow sea", "days"], c: P.crimson }, { h: "RUSSIA", lines: ["a whole continent", "one railway"], c: P.royal }] } },
  {
    b: 69, kind: "map", map: "vo", note: "Map of Europe: the Black Sea Fleet locked behind the Turkish Straits; the Baltic Fleet at Kronstadt, Reval and Libau lights up; host",
    c0: [30, 49], z0: 3.9, c1: [29, 50.5], z1: 4, host: "r", mood: "smug", date: "1904",
    layers: [
      { city: PL.odessa, label: "Black Sea Fleet", at: 0.04 },
      { pin: [29.05, 41.1], title: "LOCKED IN", sub: "Turkish Straits, by treaty", t: wf(69, "treaty") - 0.3 },
      { city: PL.kronstadt, label: "Kronstadt", dx: 20, dy: -10, t: wf(70, "Kronstadt") - 0.2 },
      { city: PL.reval, label: "Reval", dx: -110, dy: 40, t: wf(70, "Reval") - 0.2 },
      { city: PL.libau, label: "Libau", dx: -120, dy: 12, t: wf(70, "Libau") - 0.2 },
    ],
  },
  { b: 71, kind: "close", note: "Host close-up: THE SECOND PACIFIC SQUADRON", heading: "THE SECOND PACIFIC SQUADRON", mood: "smug" },
  {
    b: 72, kind: "map", map: "vo", note: "World map: the orders — round Europe, Africa, across the Indian Ocean, relieve Port Arthur; host",
    c0: [60, 12], z0: 1, c1: [60, 12], z1: 1.05, date: "The orders", host: "l", mood: "surprised",
    layers: [
      { city: PL.libau, label: "Libau", dx: 20, dy: 8, at: 0.02 },
      { route: [...track("baltic", "north").slice(0, -4), [122.5, 25], [123.5, 31], [123.0, 36.5], [121.4, 38.6]], color: P.gold, t: wf(72, "sail") - 0.2, dur: 5.2 },
      { pin: PL.portarthur, title: "PORT ARTHUR", sub: "relieve it, join up, beat Togo", dy: -40, t: wf(72, "Port") - 0.2 },
    ],
  },
  { b: 73, kind: "draw", note: "A battleship steams along while its coal gauge drops to empty; A FEW THOUSAND MILES PER LOAD / RUSSIAN COALING BASES ON THE WAY: 0; host", draw: noBases, sfx: [[0.75, "card"]] },
];
function c0() { return wf(55, "stayed") - 0.2; }
void TITLE;
