// Part 5 (10:00–12:30) = chapter 3 "Fire and Iron": Seleucids and Greek, the Parthians, Carrhae (b97–b120).
// Host in about half the shots.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { Chip, Fig, Horse, Ledger, Narrator, Photo, Plain, Sky, Stage, Tag, INK, lerp, look, ramp, wf } from "../draw";

// ---------------------------------------------------------------- b100: the ledger — Greek
const ledgerGreek = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.03} vig={false} over={<Narrator c={c} mood="surprised" />}>
    <rect width={1920} height={1080} fill="#2a2a3a" />
    <rect x={0} y={760} width={1920} height={320} fill="#3a3448" />
    <Ledger x={900} y={230} s={1} era="c. 300 BC" vals={["THE SELEUCIDS · MACEDONIANS", "GREEK", "IN THE WALL AT BABYLON"]} on={[1, ramp(c.abs, wf(100, "Greek") - 0.3), 1]} hi={1} />
  </Stage>
);

// ---------------------------------------------------------------- b101: a Seleucid coin (archive)
const coinPhoto = (c: Ctx) => (
  <Photo c={c} img="seleucid_coin.jpg" cap="A SILVER COIN OF SELEUCUS I" sub="The Metropolitan Museum of Art · CC0" w={760} h={820} x={760} focus={[0.5, 0.5]} zoom={1.12} mood="smug">
    <Tag x={760} y={1046} text="GREEK KINGS · GREEK LETTERS" o={ramp(c.abs, c.from + 0.4)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b109–b114: Carrhae — horse archers circle the Roman square
const carrhae = (c: Ctx) => {
  const s = c.sec;
  const shot = ramp(c.abs, wf(113, "Parthian") - 0.4);
  const lance = ramp(c.abs, wf(114, "lancers") - 0.4, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="CARRHAE · 53 BC" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1300} y={150} text="NO CLOSE FIGHT FOR THE LEGIONS" o={ramp(c.abs, wf(111, "refused") - 0.2)} size={28} />
      <Tag x={1300} y={230} text="THE PARTHIAN SHOT" o={shot} size={32} />
      <Tag x={1300} y={310} text="THEN THE ARMOURED LANCERS" o={lance} size={28} />
    </>}>
      <Sky id="cxDay" />
      <Plain y={820} c="#e0c88e" hills="#c9a86a" />
      {/* the Roman square */}
      {Array.from({ length: 4 }).map((_, r) =>
        Array.from({ length: 5 }).map((__, k) => (
          <g key={`${r}${k}`}>
            <Fig x={760 + k * 90 + (r % 2) * 40} y={880 + r * 55} scale={0.36} {...look("roman")} facing={k < 2 ? -1 : 1} />
            <rect x={760 + k * 90 + (r % 2) * 40 - 26} y={880 + r * 55 - 110} width={34} height={60} rx={6} fill="#b8323a" stroke={INK} strokeWidth={3} />
          </g>
        )),
      )}
      {/* circling riders */}
      {[0, 1, 2, 3].map((i) => {
        const a = s * 0.55 + (i * Math.PI) / 2;
        const x = 960 + Math.cos(a) * 640;
        const y = 960 + Math.sin(a) * 90;
        const fwd = -Math.sin(a) > 0 ? 1 : -1;
        return (
          <g key={i}>
            <Horse x={x} y={y + 20} s={0.5} c={["#8a5a2a", "#f2ecdc", "#4a3a2a", "#c9a26a"][i]} gait={s * 7 + i} facing={fwd as 1 | -1} />
            <Fig x={x - 6 * fwd} y={y - 70} scale={0.36} {...look("parthian")} pose="sit" facing={(shot > 0.5 ? -fwd : fwd) as 1 | -1} rightArm={90} />
          </g>
        );
      })}
      {lance > 0 && (
        <g transform={`translate(${lerp(1900, 1350, lance)} 0)`}>
          <Horse x={0} y={1000} s={0.62} c="#7a7a8a" facing={-1} gait={s * 7} />
          <Fig x={10} y={840} scale={0.42} {...look("surena")} pose="sit" facing={-1} holdR="spear" rightArm={95} />
        </g>
      )}
    </Stage>
  );
};

// late real photos (user, 2026-12-23): the bust traditionally called Crassus · a Parthian noble in bronze
const crassusPhoto = (c: Ctx) => (
  <Photo c={c} img="crassus.jpg" cap="MARCUS CRASSUS?" sub="A bust traditionally identified as Crassus · Ny Carlsberg Glyptotek · CC0" w={600} h={740} x={720} focus={[0.5, 0.3]} zoom={1.08} mood="smug">
    <Tag x={1350} y={420} text="THE RICHEST MAN IN ROME" o={ramp(c.abs, wf(107, "richest") - 0.3)} size={28} />
    <Tag x={1350} y={500} text="PARTNER OF CAESAR AND POMPEY" o={ramp(c.abs, wf(107, "partner") - 0.3)} size={26} />
  </Photo>
);
const parthianPhoto = (c: Ctx) => (
  <Photo c={c} img="parthian_prince.jpg" cap="A PARTHIAN NOBLE" sub="Bronze from Shami, c. 50 BC–AD 150 · National Museum of Iran · photo: Ninara, CC BY 2.0" w={480} h={860} x={700} focus={[0.5, 0.3]} zoom={1.06} mood="surprised">
    <Tag x={1320} y={420} text="SURENA · ~10,000 HORSEMEN" o={ramp(c.abs, wf(108, "Surena") - 0.3)} size={28} />
  </Photo>
);

export const p5: Shot[] = [
  { b: 97, kind: "close", note: "Host close-up: ONE OF THE LAST WHO KNEW", heading: "ONE OF THE LAST WHO KNEW", mood: "grumpy" },
  {
    b: 98,
    kind: "terrain",
    note: "3D map: Alexander dies in Babylon (323 BC); his empire splits; Iran goes to Seleucus — SELEUCID KINGDOM label over the plateau; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 44.5, lat: 33.0, dist: 2200, pitch: 58 },
      { at: 1, lon: 49.0, lat: 33.5, dist: 3600, pitch: 56 },
    ],
    date: "323 – c. 250 BC",
    host: "r",
    mood: "smug",
    layers: [
      { pin: PL.babylon, title: "BABYLON", sub: "Alexander dies · 323 BC · aged 32", at: 0.02 },
      { label: [50.0, 33.0], text: "SELEUCUS & HIS HEIRS", size: 40, t: wf(99, "Seleucus") - 0.2 },
      { label: [50.0, 31.4], text: "MACEDONIAN RULE · 100+ YEARS", size: 26, color: P.goldLight, t: wf(99, "century") - 0.4 },
    ],
  },
  { b: 100, kind: "draw", note: "THE LEDGER · c. 300 BC: THE SELEUCIDS · MACEDONIANS / GREEK (highlighted) / IN THE WALL AT BABYLON; host", draw: ledgerGreek, sfx: [[0.1, "card"]] },
  { b: 101, kind: "draw", note: "Archive: silver tetradrachm of Seleucus I (MET, CC0), framed; host; GREEK KINGS · GREEK LETTERS", draw: coinPhoto, sfx: [[0.02, "archive"]] },
  {
    b: 102,
    kind: "terrain",
    note: "3D map: from near the Caspian, the Parthians push south over the plateau (arrows), c. 247 BC; PARTHIA; ALMOST 500 YEARS; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 56.0, lat: 37.0, dist: 2600, pitch: 57 },
      { at: 1, lon: 52.0, lat: 34.5, dist: 3200, pitch: 57 },
    ],
    date: "c. 247 BC →",
    host: "r",
    mood: "surprised",
    layers: [
      { label: [57.5, 38.6], text: "PARTHIA", size: 44, t: wf(102, "Parthians") - 0.2 },
      { route: [[58.0, 38.2], [55.0, 36.0], [52.0, 34.0]], color: P.gold, t: wf(102, "pushing") - 0.4, dur: 1.6, w: 8 },
      { route: [[57.0, 37.0], [52.0, 35.8], [47.0, 34.5], [45.0, 33.5]], color: P.gold, t: wf(102, "pushing") - 0.1, dur: 2.0, w: 8 },
      { label: [51.0, 31.8], text: "ALMOST 500 YEARS", size: 36, color: P.goldLight, t: wf(103, "five") - 0.3 },
    ],
  },
  { b: 104, kind: "close", note: "Host close-up: THE PARTHIANS STOPPED ROME", heading: "THEY STOPPED ROME", mood: "surprised" },
  { b: 107, kind: "draw", note: "Archive: a Late Republican bust traditionally identified as Crassus (Ny Carlsberg Glyptotek, CC0), framed; MARCUS CRASSUS · RICHEST MAN IN ROME; host", draw: crassusPhoto, sfx: [[0.02, "archive"]] },
  {
    b: 107,
    w: 17,
    kind: "terrain",
    note: "3D map: Crassus crosses the Euphrates with seven legions (red arrow) towards Carrhae; Surena's horsemen wait; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 38.5, lat: 36.5, dist: 1400, pitch: 58 },
      { at: 1, lon: 39.2, lat: 36.9, dist: 1050, pitch: 62 },
    ],
    date: "53 BC",
    host: "r",
    mood: "smug",
    layers: [
      { label: [38.1, 35.6], text: "EUPHRATES", small: true, at: 0.02 },
      { route: [[37.6, 36.5], [38.3, 36.7], [38.8, 36.8]], color: P.crimson, t: wf(107, "crossed") - 0.3, dur: 1.6, w: 8 },
      { label: [37.4, 37.4], text: "CRASSUS · 7 LEGIONS", size: 30, t: wf(107, "legions") - 0.3 },
      { pin: PL.carrhae, title: "CARRHAE", sub: "Surena · ~10,000 horsemen", t: wf(108, "Carrhae") - 0.2 },
    ],
  },
  { b: 108, w: 11, kind: "draw", note: "Archive: a Parthian noble, bronze from Shami, c. 50 BC–AD 150, National Museum of Iran (Ninara, CC BY 2.0), framed; SURENA · ~10,000 HORSEMEN; host", draw: parthianPhoto, sfx: [[0.02, "archive"]] },
  { b: 109, kind: "card", note: "Host card: icons — LANCERS · HORSE ARCHERS · 1,000 CAMELS OF ARROWS (Plutarch)", title: "NO INFANTRY AT ALL", host: "r", mood: "smug", body: { list: ["ARMOURED LANCERS", "HORSE ARCHERS", "1,000 CAMELS OF SPARE ARROWS (PLUTARCH)"] } },
  { b: 110, kind: "draw", note: "Carrhae: a tight Roman square of legionaries with red shields; Parthian horse archers circle it at a gallop, then turn in the saddle (THE PARTHIAN SHOT); armoured lancers charge in from the right", draw: carrhae },
  { b: 115, kind: "card", note: "Host card: 20,000 DEAD · 10,000 PRISONERS (Plutarch)", title: "PLUTARCH'S COUNT", host: "r", mood: "grumpy", body: { vs: [{ h: "DEAD", lines: ["20,000"], c: P.crimson }, { h: "MARCHED EAST", lines: ["10,000"], c: "#2a55b8" }] } },
  { b: 116, kind: "close", note: "Host close-up: GREEK ON PARTHIAN COINS", heading: "A GREEK PLAY · GREEK COINS", mood: "surprised" },
  {
    b: 118,
    kind: "terrain",
    note: "3D map: a red line drawn along the Euphrates — ROME | PARTHIA; NEVER HOLD IRAN; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 40.0, lat: 35.0, dist: 3600, pitch: 55 },
      { at: 1, lon: 42.0, lat: 34.5, dist: 3300, pitch: 57 },
    ],
    date: "after 53 BC",
    host: "r",
    mood: "smug",
    layers: [
      { route: [[38.0, 39.0], [38.5, 37.0], [40.0, 35.5], [41.5, 34.5], [43.5, 33.0], [46.0, 31.0], [48.0, 30.0]], color: P.crimson, t: wf(118, "line") - 0.3, dur: 2.0, w: 9 },
      { label: [34.5, 36.0], text: "ROME", size: 48, t: wf(119, "Rome") - 0.2 },
      { label: [50.0, 33.0], text: "PARTHIA", size: 48, t: wf(120, "never") - 0.6 },
      { label: [50.0, 31.6], text: "NEVER HELD BY ROME", size: 28, color: P.goldLight, t: wf(120, "Iran") - 0.2 },
    ],
  },
];

void Chip;
