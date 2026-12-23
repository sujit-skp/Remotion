// Part 6 (12:30–15:00) = chapter 3 "Fire and Iron": the Sasanians (Ardashir, Eranshahr), Shapur and Valerian, the lost
// inscriptions, Khosrow II (b121–b147). Host in about half the shots.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { Chip, Cliff, Cylinder, Fig, Horse, Ledger, Narrator, OpenBook, Photo, Plain, Sky, Stage, Tag, INK, look, osc, popIn, ramp, wf } from "../draw";

// ---------------------------------------------------------------- b123–b125: Ardashir turns the ledger — Middle Persian + the fire
const ardashir = (c: Ctx) => {
  const s = c.sec;
  const fire = osc(s, 0.4, 0.9, 1.1);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Chip text="224 · ARDASHIR I · THE SASANIANS" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1350} y={170} text="MIDDLE PERSIAN · THE STATE'S LANGUAGE" o={ramp(c.abs, wf(124, "Middle") - 0.2)} size={26} />
      <Tag x={1350} y={250} text="ZOROASTRIANISM · A STATE CHURCH" o={ramp(c.abs, wf(125, "Zoroastrianism") - 0.2)} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDusk" />
      <Plain y={880} c="#d4b884" hills="#a88a5a" />
      {/* fire temple */}
      <g transform="translate(520 880)">
        <rect x={-170} y={-240} width={340} height={240} fill="#e4d5b4" stroke={INK} strokeWidth={5} />
        <path d="M -170 -240 Q 0 -380 170 -240 Z" fill="#c9a26a" stroke={INK} strokeWidth={5} />
        <rect x={-60} y={-150} width={120} height={150} fill="#3a2a1e" stroke={INK} strokeWidth={4} />
        <path d={`M -30 -40 Q -40 ${-90 * fire} 0 ${-140 * fire} Q 40 ${-90 * fire} 30 -40 Z`} fill="#f7a42f" stroke={INK} strokeWidth={3} />
      </g>
      <Fig x={1020} y={1010} scale={0.72} {...look("ardashir")} facing={-1} rightArm={osc(s, 2, 40, 60)} />
      <Fig x={780} y={1010} scale={0.58} {...look("mobad")} facing={1} rightArm={osc(s, 1.5, 50, 80)} />
      <Fig x={1300} y={1010} scale={0.58} {...look("dabir")} facing={-1} rightArm={osc(s + 1, 0.9, 70, 95)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b126–b129: the name — Eranshahr / Iran vs "Persia"
const theName = (c: Ctx) => {
  const a = popIn(c.abs, wf(126, "Iran") - 0.1);
  const b = popIn(c.abs, wf(127, "Eranshahr") - 0.1);
  const d = popIn(c.abs, wf(128, "Persia") - 0.1);
  const e = popIn(c.abs, wf(129, "Iran") - 0.1);
  const card = (x: number, y: number, k: number, top: string, sub: string, col: string) =>
    k > 0 ? (
      <g transform={`translate(${x} ${y}) scale(${k})`}>
        <rect x={-330} y={-110} width={660} height={220} rx={20} fill="#fbf3dc" stroke={INK} strokeWidth={6} />
        <text x={0} y={-10} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={top.length > 14 ? 40 : 60} fill={col}>{top}</text>
        <text x={0} y={60} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={30} fill={INK}>{sub}</text>
      </g>
    ) : null;
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<Narrator c={c} mood="happy" />}>
      <rect width={1920} height={1080} fill="#f3e2b8" />
      {card(560, 330, a, "KING OF KINGS OF IRAN", "Ardashir's own title", P.crimson)}
      {card(1260, 330, b, "ERANSHAHR", "the land of the Iranians", "#2a55b8")}
      {card(560, 700, d, "“PERSIA”", "outsiders · after the province of Pars", "#6a5a4a")}
      {card(1260, 700, e, "IRAN", "what Iranians call it", "#2a7a4a")}
    </Stage>
  );
};

// ---------------------------------------------------------------- b131–b134: Shapur takes Valerian prisoner
const valerian = (c: Ctx) => {
  const s = c.sec;
  const caught = ramp(c.abs, wf(132, "prisoner") - 0.4);
  return (
    <Stage c={c} z0={1.03} z1={1} focus={[960, 640]} over={<>
      <Chip text="NEAR EDESSA · 260 AD" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1350} y={170} text="VALERIAN CAME OUT TO NEGOTIATE" o={ramp(c.abs, wf(132, "negotiate") - 0.3)} size={26} />
      <Tag x={1350} y={250} text="THE FIRST ROMAN EMPEROR CAPTURED BY A FOREIGN ENEMY" o={ramp(c.abs, wf(133, "first") - 0.3)} size={22} />
    </>}>
      <Sky id="cxDay" />
      <Plain y={880} c="#d8c08a" />
      <Horse x={760} y={1000} s={0.85} c="#f2ecdc" facing={1} />
      <Fig x={750} y={790} scale={0.6} {...look("shapur")} pose="sit" facing={1} rightArm={caught > 0.5 ? 60 : osc(s, 2, 30, 50)} />
      <Fig x={1150} y={1010} scale={0.62} {...look("valerian")} facing={-1} pose={caught > 0.5 ? "kneel" : "stand"} leftArm={caught > 0.5 ? 100 : 40} rightArm={caught > 0.5 ? 100 : 60} />
      {[1420, 1580].map((x, i) => <Fig key={x} x={x} y={1000} scale={0.52} {...look("roman")} facing={-1} mood="worried" leftArm={osc(s + i, 1.6, 30, 60)} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b136–b140: the relief below the old tombs — nobody can read them
const relief = (c: Ctx) => {
  const marks = ramp(c.abs, wf(140, "meaningless") - 0.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 480]} over={<>
      <Chip text="NAQSH-E RUSTAM" o={ramp(c.abs, wf(136, "Naqsh-e") - 0.3)} />
      <Tag x={960} y={1040} text="SHAPUR'S VICTORY · BELOW THE TOMBS OF DARIUS AND XERXES" o={ramp(c.abs, wf(136, "tombs") - 0.3)} size={24} />
      <Tag x={1450} y={160} text="NOBODY COULD READ THE OLD SCRIPT" o={ramp(c.abs, wf(139, "read") - 0.3)} size={26} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <Sky id="cxDay" />
      <Cliff k={1} />
      <Tag x={960} y={600} text="? ? ?" o={marks} size={60} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b137: the royal tombs in the cliff (archive)
const tombsPhoto = (c: Ctx) => (
  <Photo c={c} img="kaaba_zartosht.jpg" cap="NAQSH-E RUSTAM · THE ROYAL TOMBS IN THE CLIFF" sub="Photo: Mohammad Nemat Zadeh, CC0" w={1060} h={700} x={800} focus={[0.3, 0.4]} zoom={1.15} mood="surprised">
    <Tag x={800} y={1046} text="SHAPUR KNEW GREAT KINGS LAY HERE" o={ramp(c.abs, wf(138, "knew") - 0.3)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b141–b142: the Book of Lords — legends, Alexander, Dara… no Cyrus
const bookOfLords = (c: Ctx) => {
  const names: [string, string][] = [["LEGENDARY HEROES", "legendary"], ["ALEXANDER", "Alexander"], ["DARA", "Dara"]];
  const gone = ramp(c.abs, wf(142, "Cyrus") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.04} vig={false} over={<>
      <Chip text="THE BOOK OF LORDS · SASANIAN ROYAL HISTORY" o={ramp(c.abs, c.from + 0.2)} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect width={1920} height={1080} fill="#4a2a2a" />
      <OpenBook x={700} y={580} s={1.1} c="#2a4a6a" lines={0.6} />
      {names.map(([t, w], i) => {
        const k = popIn(c.abs, wf(141, w) - 0.1);
        return k > 0 ? <Tag key={t} x={1400} y={300 + i * 110} text={t} o={Math.min(1, k)} size={34} /> : null;
      })}
      <g opacity={gone}>
        <Tag x={1400} y={680} text="CYRUS: GONE" o={1} size={40} />
        <g transform="translate(1400 840)"><Cylinder x={0} y={0} s={0.35} /></g>
        <line x1={1270} y1={790} x2={1530} y2={890} stroke={P.crimson} strokeWidth={12} />
      </g>
    </Stage>
  );
};

// late real photo (user, 2026-12-23): Shapur I's victory relief at Naqsh-e Rustam
const reliefPhoto = (c: Ctx) => (
  <Photo c={c} img="shapur_valerian.jpg" cap="NAQSH-E RUSTAM · SHAPUR I'S VICTORY RELIEF" sub="Photo: Diego Delso, CC BY-SA 4.0" w={1120} h={640} x={790} focus={[0.5, 0.5]} zoom={1.1} mood="smug">
    <Tag x={790} y={985} text="A ROMAN EMPEROR HUMBLED BEFORE HIS HORSE" o={ramp(c.abs, wf(136, "Roman") - 0.3)} size={26} />
    <Tag x={790} y={1045} text="RIGHT BELOW THE TOMBS OF DARIUS AND XERXES" o={ramp(c.abs, wf(136, "below") - 0.3)} size={24} />
  </Photo>
);

export const p6: Shot[] = [
  {
    b: 121,
    kind: "terrain",
    note: "3D map: Fars lights up — a prince from the homeland of Cyrus and Darius rises in 224; the Sasanian realm (c. 600, approx.) fills the plateau; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 52.5, lat: 30.5, dist: 2000, pitch: 58 },
      { at: 1, lon: 52.0, lat: 33.0, dist: 4000, pitch: 55 },
    ],
    date: "224 AD",
    host: "r",
    mood: "surprised",
    layers: [
      { label: [53.0, 29.0], text: "FARS", size: 44, t: wf(122, "Fars") - 0.2 },
      { city: PL.persepolis, text: "PERSEPOLIS", t: wf(122, "Cyrus") - 0.2 },
      { region: "sas600", fill: "rgba(40,120,90,0.5)", t: wf(122, "Sasanians") - 0.8 },
      { label: [53.0, 34.0], text: "THE SASANIANS (APPROX.)", size: 40, t: wf(122, "Sasanians") - 0.2 },
    ],
  },
  { b: 123, kind: "draw", note: "Dusk: Ardashir in the Sasanian winged crown beside a fire temple; a Zoroastrian priest and a scribe; chip 224 · ARDASHIR I; MIDDLE PERSIAN · THE STATE'S LANGUAGE · ZOROASTRIANISM · A STATE CHURCH; host", draw: ardashir },
  { b: 126, kind: "draw", note: "Four name cards pop in: KING OF KINGS OF IRAN · ERANSHAHR (the land of the Iranians) · 'PERSIA' (outsiders) · IRAN (what Iranians call it); host", draw: theName, sfx: [[0.1, "card"], [0.3, "card"], [0.55, "card"], [0.8, "card"]] },
  { b: 130, kind: "close", note: "Host close-up: ROME'S WORST HUMILIATION", heading: "ROME'S WORST HUMILIATION", mood: "smug" },
  { b: 131, kind: "draw", note: "Near Edessa, 260 AD: Shapur on a white horse; Emperor Valerian comes to negotiate and ends on his knees; Roman soldiers look on; VALERIAN CAME OUT TO NEGOTIATE · THE FIRST ROMAN EMPEROR CAPTURED BY A FOREIGN ENEMY", draw: valerian },
  { b: 135, kind: "card", note: "Host card: SHUSHTAR — tradition: Roman prisoners built the dam-bridge (ruins still stand)", title: "ROMAN PRISONERS AT WORK", host: "r", mood: "smug", body: { quote: "Tradition says Roman prisoners built the great dam-bridge at Shushtar. Its ruins still stand.", who: "SHUSHTAR · SOUTHWESTERN IRAN" } },
  { b: 136, kind: "draw", note: "Archive: Shapur I's victory relief at Naqsh-e Rustam (Diego Delso, CC BY-SA 4.0), framed; ROMAN EMPERORS HUMBLED BEFORE HIS HORSE · BELOW THE TOMBS OF DARIUS AND XERXES; host", draw: reliefPhoto, sfx: [[0.02, "archive"]] },
  { b: 137, kind: "draw", note: "Archive: Naqsh-e Rustam — the Achaemenid royal tombs cut into the cliff, the Ka'ba-ye Zartosht in front (CC0), framed; host; SHAPUR KNEW GREAT KINGS LAY HERE", draw: tombsPhoto, sfx: [[0.02, "archive"]] },
  { b: 139, kind: "draw", note: "The cliff again: the old inscriptions turn to ? ? ? — NOBODY COULD READ THE OLD SCRIPT; host", draw: relief },
  { b: 141, kind: "draw", note: "The Book of Lords: LEGENDARY HEROES · ALEXANDER · DARA pop in beside an open book; then CYRUS: GONE with the clay barrel struck through; host", draw: bookOfLords, sfx: [[0.15, "card"], [0.4, "card"], [0.6, "card"], [0.9, "card"]] },
  {
    b: 143,
    kind: "terrain",
    note: "3D map: Ctesiphon on the Tigris, the Sasanian capital; then 602–628: Persian arrows to Syria, Jerusalem and Egypt, and Heraclius's counter-strike into Iran; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 44.6, lat: 33.0, dist: 2200, pitch: 58 },
      { at: 1, lon: 40.0, lat: 33.0, dist: 4200, pitch: 55 },
    ],
    date: "602 – 628",
    host: "r",
    mood: "grumpy",
    layers: [
      { city: PL.ctesiphon, text: "CTESIPHON", capital: true, at: 0.02 },
      { route: [PL.ctesiphon, [40.0, 35.0], PL.damascus, PL.jerusalem, [31.5, 30.5]], color: "#2a7a4a", t: wf(145, "Syria") - 0.4, dur: 2.2, w: 8 },
      { label: [31.5, 29.5], text: "EGYPT", size: 32, t: wf(145, "Egypt") - 0.2 },
      { route: [[41.0, 41.0], [44.0, 39.5], [46.5, 37.0], [45.0, 34.0]], color: P.crimson, t: wf(145, "Heraclius") - 0.3, dur: 1.8, w: 8 },
      { label: [43.0, 41.8], text: "HERACLIUS", size: 30, t: wf(145, "Heraclius") },
      { label: [44.6, 31.6], text: "~10 RULERS IN 4 YEARS", size: 30, color: P.goldLight, t: wf(147, "ten") - 0.3 },
    ],
  },
];

void Ledger;
