// Part 8 (17:30–20:00) = Hurrem's blame, Suleiman dies (1566), the sea: Barbarossa, Preveza, the Indian Ocean, Aceh,
// Piri Reis, Malta 1565, Cyprus, Lepanto 1571, Sokollu's beard (chapter 9 "Masters of the sea" opens at 17:56).
// Archive: Barbarossa's bust, Piri Reis's 1513 map, Lafreri's 1565 Malta engraving, Vicentino's Lepanto.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL, WO, zLat } from "../kit";
import { Chip, Fig, Hills, Narrator, Photo, RoundFort, Ship, Sky, Stage, Tag, Tent, INK, lerp, look, osc, ramp, wf } from "../draw";

// ---------------------------------------------------------------- b204: 1566 — the old sultan dies in his tent in Hungary
const suleimanDies = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<>
    <Chip text="HUNGARY · 1566" o={ramp(c.abs, c.from + 0.2)} />
    <Tag x={960} y={150} text="SULEIMAN DIES IN HIS TENT · DURING A SIEGE" o={ramp(c.abs, wf(204, "died") - 0.3)} size={28} />
  </>}>
    <Sky id="cxNight" />
    <Hills y={900} c="#3a4a3a" c2="#2f3f2f" />
    <Tent x={960} y={900} s={1.1} glow={0.5} c="#2a6a4a" />
    <g opacity={0.6}><Tent x={360} y={880} s={0.5} /><Tent x={1560} y={880} s={0.55} /></g>
    <Fig x={1300} y={1012} scale={0.5} {...look("janissary")} facing={-1} rightArm={15} />
  </Stage>
);

// ---------------------------------------------------------------- b205: his death hidden from the army for weeks
const hidden = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="HIS DEATH HIDDEN FOR WEEKS" o={ramp(c.abs, wf(205, "hid") - 0.3)} size={32} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDusk" />
      <Hills y={900} c="#8a9a6a" c2="#7a8a5a" />
      <Tent x={500} y={900} s={0.9} c="#2a6a4a" />
      <Fig x={850} y={1012} scale={0.56} {...look("sokollu")} facing={-1} rightArm={150} leftArm={20} mood="sly" />
      {[0, 1, 2].map((i) => <Fig key={i} x={lerp(2000 + i * 180, 1150 + i * 180, Math.min(1, s / 4))} y={1012} scale={0.46} {...look("janissary")} facing={-1} walk={s * 5} rightArm={15} mood="calm" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b208: Barbarossa (modern bust)
const barbarossa = (c: Ctx) => (
  <Photo c={c} img="barbarossa.jpg" cap="HAYREDDIN 'BARBAROSSA' · A MODERN BUST" sub="Photo: Bernard Gagnon, CC BY-SA 3.0" w={640} h={880} x={780} focus={[0.5, 0.3]} zoom={1.2} mood="smug" />
);

// ---------------------------------------------------------------- b217: Piri Reis's map (whole) → b218: South America (zoom)
const piriWhole = (c: Ctx) => (
  <Photo c={c} img="piri_reis.jpg" cap="PIRI REIS'S WORLD MAP · 1513" sub="The surviving fragment · Topkapi Palace · public domain" w={680} h={880} x={780} focus={[0.5, 0.5]} zoom={1.08} mood="surprised">
    <Tag x={780} y={1050} text="'INCLUDING A MAP MADE BY COLUMBUS', HE WROTE" o={ramp(c.abs, wf(217, "Columbus") - 0.4)} size={24} />
  </Photo>
);
const piriZoom = (c: Ctx) => (
  <Photo c={c} img="piri_reis.jpg" cap="PIRI REIS'S WORLD MAP · 1513" sub="The surviving fragment · Topkapi Palace · public domain" w={680} h={880} x={780} focus={[0.3, 0.75]} zoom={1.6} mood="surprised">
    <Tag x={780} y={1050} text="THE COAST OF SOUTH AMERICA" o={ramp(c.abs, c.from + 0.3)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b221–b222: Malta 1565 (Lafreri engraving)
const maltaPrint = (c: Ctx) => (
  <Photo c={c} img="malta_siege.jpg" cap="THE SIEGE OF MALTA, 1565" sub="Engraving published by Antonio Lafreri · public domain" w={1100} h={680} x={800} focus={[0.5, 0.5]} zoom={1.15} mood="grumpy">
    <Tag x={800} y={1046} text="ALMOST FOUR MONTHS" o={ramp(c.abs, wf(222, "four") - 0.3)} size={28} />
  </Photo>
);
// ---------------------------------------------------------------- b223: the knights held on; the Ottomans sailed away
const maltaHeld = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={1240} y={160} text="THE KNIGHTS HELD ON" o={ramp(c.abs, c.from + 0.3)} size={32} />}>
      <Sky id="cxDay" />
      <RoundFort x={480} y={760} s={0.75} c="#e0d0a8" />
      <rect x={-60} y={760} width={2040} height={380} fill="#3f7fc0" stroke={INK} strokeWidth={4} />
      {[0, 1].map((i) => <Fig key={i} x={230 + i * 105} y={630 - i * 17} scale={0.3} {...look("hospitaller")} leftArm={osc(s + i, 0.6, 130, 170)} rightArm={osc(s + i, 0.6, 130, 170, 1)} mood="happy" />)}
      {[0, 1, 2].map((i) => <Ship key={i} x={lerp(1100 + i * 220, 2100 + i * 220, Math.min(1, s / 3.5))} y={880 + (i % 2) * 60} s={0.36} sec={s + i} flag={P.crimson} oars />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b226: Lepanto (Vicentino)
const lepanto = (c: Ctx) => (
  <Photo c={c} img="lepanto.jpg" cap="THE BATTLE OF LEPANTO, 7 OCTOBER 1571" sub="Andrea Vicentino · Correr Museum, Venice · public domain" w={1120} h={620} x={800} focus={[0.5, 0.5]} zoom={1.15} mood="surprised">
    <Tag x={800} y={1040} text="THE LARGEST GALLEY BATTLE IN HISTORY" o={ramp(c.abs, wf(226, "largest") - 0.3)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b228: Sokollu to the Venetian envoy — "we cut off your arm"
const sokollu = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<>
      <Tag x={960} y={130} text="SOKOLLU MEHMED PASHA · BORN IN BOSNIA" o={ramp(c.abs, wf(228, "Sokollu") - 0.3)} size={28} />
      <Tag x={960} y={200} text="ACCORDING TO VENETIAN REPORTS" o={ramp(c.abs, c.from + 0.3)} size={22} dark={false} />
      <Tag x={1100} y={420} text="'TAKING CYPRUS, WE CUT OFF YOUR ARM'" o={ramp(c.abs, wf(228, "arm") - 0.9)} size={26} dark={false} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#d8c6a0" />
      <rect x={-60} y={880} width={2040} height={300} fill="#b08860" stroke={INK} strokeWidth={5} />
      <path d="M 700 880 L 700 420 Q 960 300 1220 420 L 1220 880" fill="#c8a878" stroke={INK} strokeWidth={5} />
      <Fig x={720} y={1010} scale={0.64} {...look("sokollu")} rightArm={osc(s, 1.6, 70, 110)} mood="smug" />
      <Fig x={1220} y={1012} scale={0.6} {...look("venetian")} facing={-1} rightArm={30} nod={8} mood="worried" />
    </Stage>
  );
};

export const p8: Shot[] = [
  { b: 202, kind: "card", note: "Host card vs: MANY AT COURT — Hurrem's influence | HISTORIANS — still arguing", title: "WHO WAS TO BLAME?", host: "r", mood: "grumpy", body: { vs: [{ h: "MANY AT COURT", lines: ["blamed Hurrem's influence"] }, { h: "HISTORIANS", lines: ["still argue how much", "of that is true"] }] } },
  { b: 204, kind: "draw", note: "Night camp in Hungary: Suleiman's green tent glows among others; a guard stands outside; HUNGARY · 1566 / SULEIMAN DIES IN HIS TENT · DURING A SIEGE", draw: suleimanDies },
  { b: 205, kind: "draw", note: "Dusk: the grand vizier (Sokollu) by the tent, finger to his lips, as Janissaries march past unaware; HIS DEATH HIDDEN FOR WEEKS; host", draw: hidden },
  { b: 206, kind: "close", note: "Host close-up: THE BATTLES MOVE TO THE WATER", heading: "THE BATTLES MOVE TO THE WATER", mood: "surprised" },
  { b: 207, kind: "card", note: "Host card: icons CORSAIRS → ADMIRALS", title: "A SECRET WEAPON", host: "r", mood: "smug", body: { icons: [["ship", "CORSAIRS"], ["crown", "WHO BECAME ADMIRALS"]] } },
  { b: 208, kind: "draw", note: "Archive: a modern bust of Hayreddin Barbarossa (CC BY-SA), framed; host", draw: barbarossa, sfx: [[0.02, "archive"]] },
  {
    b: 209,
    kind: "terrain",
    note: "3D map: corsair raids along the North African coast; Algiers offered to the sultan; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 9.0, lat: 36.0, dist: 1800, pitch: 58 },
      { at: 1, lon: 6.0, lat: 36.8, dist: 1600, pitch: 60 },
    ],
    date: "1510s",
    host: "r",
    mood: "smug",
    layers: [
      { route: [[14.0, 35.6], [10.5, 37.6], [6.5, 37.4], [3.2, 36.9]], color: P.gold, at: 0.05, dur: 1.6 },
      { pin: PL.algiers, title: "ALGIERS", sub: "offered to the sultan", t: wf(209, "Algiers") - 0.2 },
      { label: [8.0, 33.0], text: "NORTH AFRICA", size: 40, at: 0.2 },
    ],
  },
  { b: 210, kind: "close", note: "Host close-up: GRAND ADMIRAL", heading: "SULEIMAN MADE HIM GRAND ADMIRAL", mood: "happy" },
  {
    b: 211,
    kind: "terrain",
    note: "3D map: Preveza off western Greece pinned; a blue allied fleet arrow meets a red Ottoman one; PREVEZA · 1538; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 21.5, lat: 38.0, dist: 1100, pitch: 58 },
      { at: 1, lon: 21.0, lat: 38.8, dist: 950, pitch: 62 },
    ],
    date: "1538",
    host: "r",
    mood: "happy",
    layers: [
      { route: [[16.5, 40.2], [18.6, 39.6], [20.4, 39.0]], color: "#4a8ae0", dash: false, w: 10, at: 0.05, dur: 1.4 },
      { route: [[23.0, 37.2], [21.6, 38.2], [20.9, 38.85]], color: P.crimson, dash: false, w: 10, at: 0.15, dur: 1.4 },
      { pin: PL.preveza, title: "PREVEZA", sub: "the pope, Venice and the Habsburgs defeated · 1538", t: wf(211, "Preveza") - 0.2 },
    ],
  },
  {
    b: 212,
    kind: "terrain",
    note: "3D map of the eastern Mediterranean with the Ottoman coasts all around; AN OTTOMAN LAKE; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 27.0, lat: 34.5, dist: 2600, pitch: 58 },
      { at: 1, lon: 28.0, lat: 35.0, dist: 2400, pitch: 60 },
    ],
    date: "1540s",
    host: "r",
    mood: "smug",
    layers: [
      { region: "e1520", fill: "rgba(220,59,51,0.42)", at: 0 },
      { label: [27.5, 34.0], text: "AN OTTOMAN LAKE", size: 50, t: wf(212, "lake") - 0.4 },
    ],
  },
  { b: 213, kind: "close", note: "Host close-up: MUCH FURTHER", heading: "AND MUCH FURTHER…", mood: "surprised" },
  {
    b: 214,
    kind: "map",
    map: "wo",
    note: "Flat satellite map: the Red Sea and the Indian Ocean; red Ottoman and blue Portuguese arrows meet; THE SPICE TRADE; host",
    c0: [55.0, 18.0],
    z0: zLat(WO, 40),
    c1: [60.0, 15.0],
    z1: zLat(WO, 36),
    date: "1500s",
    host: "r",
    mood: "surprised",
    layers: [
      { arrow: [[34.0, 27.0], [40.0, 18.0], [44.0, 12.5], [52.0, 13.0]], color: P.crimson, at: 0.1, dur: 0.4, w: 10 },
      { arrow: [[20.0, -34.0], [40.0, -20.0], [55.0, 0.0], [62.0, 12.0]], color: "#4a8ae0", at: 0.25, dur: 0.4, w: 10 },
      { text: [65.0, 5.0], label: "PORTUGUESE", size: 36, t: wf(214, "Portuguese") - 0.2 },
      { text: [75.0, 18.0], label: "THE SPICE TRADE", size: 40, t: wf(214, "spice") - 0.2 },
    ],
  },
  {
    b: 215,
    kind: "map",
    map: "wo",
    note: "Flat satellite map: a gold route from the Red Sea across the Indian Ocean to Aceh on Sumatra; pin ACEH · 1560s; host",
    c0: [70.0, 12.0],
    z0: zLat(WO, 44),
    c1: [80.0, 8.0],
    z1: zLat(WO, 40),
    date: "1560s",
    host: "l",
    mood: "surprised",
    layers: [
      { route: [[39.0, 21.0], [43.5, 12.5], [60.0, 10.0], [80.0, 6.0], [95.3, 5.6]], color: P.gold, at: 0.1, dur: 0.5 },
      { pin: [95.3, 5.55], title: "ACEH, SUMATRA", sub: "Ottoman gunners and cannon founders · 1560s", t: wf(215, "Aceh") - 0.3 },
    ],
  },
  { b: 216, kind: "close", note: "Host close-up: THEY STUDIED THE WIDER WORLD", heading: "THEY STUDIED THE WIDER WORLD", mood: "smug" },
  { b: 217, kind: "draw", note: "Archive: Piri Reis's world map of 1513, the surviving fragment (PD), framed; host; 'INCLUDING A MAP MADE BY COLUMBUS', HE WROTE", draw: piriWhole, sfx: [[0.02, "archive"]] },
  { b: 218, kind: "draw", note: "Archive: the same map, pushed in on the coast of South America; host; THE COAST OF SOUTH AMERICA", draw: piriZoom },
  { b: 219, kind: "card", note: "Host card: TOPKAPI PALACE — where the map is kept", title: "STILL IN ISTANBUL", host: "r", mood: "happy", body: { num: "TOPKAPI", caption: "the map is kept in the palace today", still: true } },
  { b: 220, kind: "close", note: "Host close-up: THE FIRST FAMOUS FAILURES", heading: "THE FIRST FAMOUS FAILURES", mood: "grumpy" },
  { b: 221, kind: "draw", note: "Archive: Lafreri's 1565 engraving of the siege of Malta (PD), framed; host; ALMOST FOUR MONTHS", draw: maltaPrint, sfx: [[0.02, "archive"]] },
  { b: 223, kind: "draw", note: "Malta: knights cheer on the round-towered fort as Ottoman galleys row away; THE KNIGHTS HELD ON", draw: maltaHeld },
  {
    b: 224,
    kind: "terrain",
    note: "3D map: a red arrow from Anatolia to Venetian Cyprus; CYPRUS · 1570; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 33.5, lat: 36.0, dist: 900, pitch: 58 },
      { at: 1, lon: 33.4, lat: 35.4, dist: 800, pitch: 62 },
    ],
    date: "1570",
    host: "r",
    mood: "grumpy",
    layers: [
      { route: [[34.6, 36.8], [34.0, 35.9], [33.4, 35.2]], color: P.crimson, dash: false, w: 11, at: 0.1, dur: 1.2 },
      { pin: PL.nicosia, title: "VENETIAN CYPRUS", sub: "invaded · 1570", t: wf(224, "Cyprus") - 0.2 },
    ],
  },
  {
    b: 225,
    kind: "terrain",
    note: "3D map: the Holy League fleet (Spain, Venice, the pope) sails east from Italy toward Greece; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 17.0, lat: 38.5, dist: 1700, pitch: 58 },
      { at: 1, lon: 19.0, lat: 38.5, dist: 1500, pitch: 60 },
    ],
    date: "1571",
    host: "r",
    mood: "surprised",
    layers: [
      { route: [[15.6, 38.2], [17.5, 38.6], [19.8, 38.6], [21.5, 38.3]], color: "#4a8ae0", dash: false, w: 11, at: 0.1, dur: 1.6 },
      { label: [13.5, 40.6], text: "SPAIN · VENICE · THE POPE", size: 36, t: wf(225, "Spain") - 0.2 },
      { city: PL.lepanto, text: "LEPANTO", at: 0.5 },
    ],
  },
  { b: 226, kind: "draw", note: "Archive: Andrea Vicentino's Battle of Lepanto (PD), framed; host; THE LARGEST GALLEY BATTLE IN HISTORY", draw: lepanto, sfx: [[0.02, "archive"]] },
  { b: 227, kind: "close", note: "Host close-up: EUROPE CELEBRATED", heading: "EUROPE CELEBRATED", mood: "surprised" },
  { b: 228, kind: "draw", note: "Sokollu Mehmed Pasha speaks to the Venetian envoy in an arched hall; SOKOLLU MEHMED PASHA · BORN IN BOSNIA / ACCORDING TO VENETIAN REPORTS / 'TAKING CYPRUS, WE CUT OFF YOUR ARM'", draw: sokollu },
  { b: 229, kind: "close", note: "Host close-up (wry): 'YOU ONLY SHAVED OUR BEARD'", heading: "'…YOU ONLY SHAVED OUR BEARD'", mood: "smug" },
];

void Narrator;
