// Part 8 (17:30–20:00) = chapter 4 "The Great Amnesia": Middle Persian books → Arabic, the Abbasids, the scholars, New
// Persian, Ferdowsi and the Shahnameh, and the missing Cyrus (b173–b194). Host in about half the shots.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { AncientHall, Chip, Cylinder, Fig, Ledger, Narrator, OpenBook, Stage, Tag, INK, look, osc, popIn, ramp, wf } from "../draw";

// ---------------------------------------------------------------- b173: tax books: Middle Persian → Arabic (c. 700)
const taxBooks = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.03} vig={false} over={<Narrator c={c} mood="smug" />}>
    <rect width={1920} height={1080} fill="#2a2a3a" />
    <rect x={0} y={760} width={1920} height={320} fill="#3a3448" />
    <Ledger x={900} y={230} s={1} era="c. 650 – 700" vals={["THE CALIPHS · ARABS", ramp(c.abs, wf(173, "Arabic") - 0.3) > 0.5 ? "MIDDLE PERSIAN → ARABIC" : "STILL MIDDLE PERSIAN", "IN THE WALL AT BABYLON"]} on={[1, 1, 1]} hi={1} />
  </Stage>
);

// ---------------------------------------------------------------- b176: the scholars — algorithm, medicine, astronomy
const scholars = (c: Ctx) => {
  const names: [string, string, string][] = [
    ["AL-KHWARIZMI", "→ 'ALGORITHM'", "al-Khwarizmi"],
    ["AL-RAZI", "medicine", "al-Razi"],
    ["AL-BIRUNI", "astronomy · geography", "al-Biruni"],
    ["IBN SINA", "medicine · philosophy", "Ibn"],
  ];
  return (
    <Stage c={c} z0={1} z1={1.04} vig={false} over={<>
      {/* lesson (Part 8 re-render, 2026-12-23): a title from the first frame, the four scholars waiting dimmed */}
      <Tag x={960} y={110} text={c.abs < wf(176, "Persian") - 0.3 ? "FOUR SCHOLARS OF THE ISLAMIC GOLDEN AGE" : "WROTE IN ARABIC · CAME FROM THE PERSIAN WORLD"} o={ramp(c.abs, c.from + 0.1)} size={28} />
      <Narrator c={c} mood="happy" />
    </>}>
      <rect width={1920} height={1080} fill="#f3e2b8" />
      {names.map(([n, sub, w], i) => {
        const k = popIn(c.abs, wf(176, w) - 0.1);
        const x = 260 + i * 400;
        return k > 0 ? (
          <g key={n} transform={`translate(${x} 0)`}>
            <g transform={`translate(0 640) scale(${k}) translate(0 -640)`}>
              <Fig x={0} y={860} scale={0.58} {...look(i === 3 ? "rashid" : "scholar")} facing={1} rightArm={osc(c.sec + i, 1.6, 40, 70)} />
            </g>
            <text x={0} y={930} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={34} fill={INK} opacity={Math.min(1, k)}>{n}</text>
            <text x={0} y={975} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={28} fill="#6b5536" opacity={Math.min(1, k)}>{sub}</text>
          </g>
        ) : (
          <g key={n} transform={`translate(${x} 0)`} opacity={0.28}>
            <Fig x={0} y={860} scale={0.58} {...look(i === 3 ? "rashid" : "scholar")} facing={1} rightArm={osc(c.sec + i, 1.6, 40, 70)} />
            <text x={0} y={930} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={34} fill={INK}>?</text>
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b180–b183: Tus, Ferdowsi begins (c. 977)
const ferdowsi = (c: Ctx) => {
  const lines = ramp(c.abs, wf(181, "reed") - 0.3, Math.max(1, c.dur - 4));
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[860, 620]} over={<>
      <Chip text="TUS · c. 977 · ABOLQASEM FERDOWSI" o={ramp(c.abs, wf(180, "Tus") - 0.3)} />
      <Tag x={1350} y={170} text="AFRAID IRANIANS WOULD FORGET WHO THEY HAD BEEN" o={ramp(c.abs, wf(182, "forget") - 0.3)} size={24} />
      <Tag x={1350} y={250} text="30+ YEARS · FINISHED c. 1010" o={ramp(c.abs, wf(183, "thirty") - 0.3)} size={28} />
      <Narrator c={c} mood="smug" />
    </>}>
      <AncientHall dark={0.25} />
      <circle cx={1240} cy={560} r={240} fill="url(#cxLamp)" />
      <OpenBook x={980} y={760} s={0.8} lines={lines} />
      <Fig x={560} y={1010} scale={0.7} {...look("ferdowsi")} facing={1} pose="sit" rightArm={osc(c.sec, 0.9, 60, 85)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b185–b186: "With this Persian, I brought the Persians back to life"
const quote = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} vig={false} over={<Narrator c={c} mood="happy" />}>
    <rect width={1920} height={1080} fill="#3a2a22" />
    <rect x={260} y={250} width={1240} height={520} rx={26} fill="#fbf3dc" stroke={INK} strokeWidth={6} />
    <text x={880} y={410} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontWeight={700} fontSize={52} fill={INK} opacity={ramp(c.abs, wf(185, "suffered") - 0.3)}>
      “I suffered much in these thirty years.
    </text>
    <text x={880} y={520} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontWeight={700} fontSize={52} fill={P.crimson} opacity={ramp(c.abs, wf(186, "With") - 0.3)}>
      With this Persian, I brought
    </text>
    <text x={880} y={600} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontWeight={700} fontSize={52} fill={P.crimson} opacity={ramp(c.abs, wf(186, "Persians") - 0.4)}>
      the Persians back to life.”
    </text>
    <text x={880} y={700} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={32} fill="#6b5536" opacity={ramp(c.abs, c.from + 0.6)}>
      — FERDOWSI, THE SHAHNAMEH
    </text>
  </Stage>
);

// ---------------------------------------------------------------- b187: Rostam, Sohrab, Siavash … the kings down to Yazdegerd
const heroes = (c: Ctx) => {
  const items: [string, string, string][] = [["rostam", "ROSTAM", "Rostam"], ["persianSoldier", "SOHRAB", "Sohrab"], ["ardashir", "SIAVASH", "Siavash"], ["yazdegerd", "… DOWN TO YAZDEGERD", "Yazdegerd's"]];
  return (
    <Stage c={c} z0={1} z1={1.04} vig={false} over={<Tag x={960} y={110} text="1,000 YEARS OF CHILDREN'S STORIES" o={ramp(c.abs, c.from + 0.3)} size={30} />}>
      <rect width={1920} height={1080} fill="#5a2a22" />
      <rect x={0} y={760} width={1920} height={320} fill="#7a3a2a" />
      {items.map(([k, label, w], i) => {
        const o = popIn(c.abs, wf(187, w) - 0.1);
        const x = 300 + i * 440;
        return o > 0 ? (
          <g key={label}>
            <g transform={`translate(${x} 760) scale(${o}) translate(${-x} -760)`}>
              <Fig x={x} y={900} scale={0.62} {...look(k)} facing={1} rightArm={osc(c.sec + i, 1.4, 40, 80)} />
            </g>
            <Tag x={x} y={980} text={label} o={Math.min(1, o)} size={26} />
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b188–b193: search the Shahnameh for Cyrus — not there
const notThere = (c: Ctx) => {
  const gone = ramp(c.abs, wf(189, "isn't") - 0.3);
  const d = ramp(c.abs, wf(192, "Darius") - 0.3);
  const x = ramp(c.abs, wf(193, "Xerxes") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.04} vig={false} over={<>
      <Tag x={1360} y={160} text="SEARCH ALL 50,000 COUPLETS" o={ramp(c.abs, wf(188, "search") - 0.2)} size={28} />
      <Tag x={1360} y={250} text="SOME SCHOLARS HEAR FAINT ECHOES · THE NAME IS GONE" o={ramp(c.abs, wf(190, "echoes") - 0.3)} size={22} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect width={1920} height={1080} fill="#3a2a3a" />
      <OpenBook x={600} y={560} s={1.05} lines={1} />
      {/* magnifying glass sweeping the pages */}
      <g transform={`translate(${600 + Math.sin(c.sec * 1.6) * 200} ${500 + Math.cos(c.sec * 1.1) * 60})`}>
        <circle r={80} fill="#bfe4f2" fillOpacity={0.35} stroke={INK} strokeWidth={8} />
        <line x1={56} y1={56} x2={130} y2={130} stroke={INK} strokeWidth={16} strokeLinecap="round" />
      </g>
      {[["CYRUS", gone], ["DARIUS", d], ["XERXES", x]].map(([n, o], i) => (
        <g key={n as string} opacity={o as number}>
          <rect x={1180} y={380 + i * 140} width={360} height={100} rx={14} fill="#fbf3dc" stroke={INK} strokeWidth={5} />
          <text x={1360} y={447 + i * 140} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={46} fill={INK}>{n as string}</text>
          <line x1={1190} y1={430 + i * 140} x2={1530} y2={430 + i * 140} stroke={P.crimson} strokeWidth={12} />
        </g>
      ))}
      <g opacity={gone * 0.6}><Cylinder x={1360} y={860} s={0.35} /></g>
    </Stage>
  );
};

export const p8: Shot[] = [
  { b: 173, kind: "draw", note: "THE LEDGER · c. 650–700: THE CALIPHS · ARABS / STILL MIDDLE PERSIAN → MIDDLE PERSIAN → ARABIC (highlighted) / IN THE WALL AT BABYLON; host", draw: taxBooks, sfx: [[0.1, "card"], [0.7, "card"]] },
  {
    b: 174,
    kind: "terrain",
    note: "3D map: 747 — the Abbasid revolution starts in Khorasan; then Baghdad rises beside the ruins of Ctesiphon; PERSIAN VIZIERS · SASANIAN CEREMONY; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 58.0, lat: 36.0, dist: 2600, pitch: 57 },
      { at: 1, lon: 46.0, lat: 33.5, dist: 2600, pitch: 58 },
    ],
    date: "747 – 762",
    host: "r",
    mood: "smug",
    layers: [
      { label: [59.0, 36.8], text: "KHORASAN", size: 40, t: wf(174, "Khorasan") - 0.3 },
      { route: [[59.0, 36.3], [55.0, 35.8], [51.0, 35.0], [47.0, 34.0], PL.baghdad], color: "#1f1d22", t: wf(175, "Abbasid") - 0.3, dur: 2.0, w: 8 },
      { city: PL.baghdad, text: "BAGHDAD", capital: true, t: wf(175, "Baghdad") - 0.2 },
      { city: PL.ctesiphon, text: "CTESIPHON (RUINS)", dy: 40, t: wf(175, "ruins") - 0.2 },
      { label: [47.5, 31.5], text: "PERSIAN VIZIERS · SASANIAN CEREMONY", size: 26, color: P.goldLight, t: wf(175, "viziers") - 0.4 },
    ],
  },
  { b: 176, kind: "draw", note: "Four scholars pop in on their names — AL-KHWARIZMI (→ 'algorithm') · AL-RAZI · AL-BIRUNI · IBN SINA; WROTE IN ARABIC · CAME FROM THE PERSIAN WORLD; host", draw: scholars, sfx: [[0.15, "card"], [0.45, "card"], [0.6, "card"], [0.75, "card"]] },
  { b: 177, kind: "card", note: "Host card: vs — ARABIC: scripture · law · science / PERSIAN: almost no literature for ~200 years", title: "THE LATIN OF THE ISLAMIC WORLD", host: "r", mood: "smug", body: { vs: [{ h: "ARABIC", lines: ["SCRIPTURE", "LAW", "SCIENCE"], c: "#2a7a4a" }, { h: "PERSIAN", lines: ["SPOKEN", "ALMOST NO BOOKS", "~200 YEARS"], c: P.crimson }] } },
  {
    b: 179,
    kind: "terrain",
    note: "3D map: the Samanids of Bukhara (9th–10th c.) sponsor NEW PERSIAN — the spoken language of the plateau in the Arabic alphabet; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 58.0, lat: 37.0, dist: 3000, pitch: 56 },
      { at: 1, lon: 61.0, lat: 38.0, dist: 2600, pitch: 58 },
    ],
    date: "9th – 10th c.",
    host: "r",
    mood: "happy",
    layers: [
      { city: PL.bukhara, text: "BUKHARA · THE SAMANIDS", capital: true, t: wf(179, "Samanids") - 0.3 },
      { label: [58.0, 35.5], text: "NEW PERSIAN", size: 48, t: wf(179, "New") - 0.2 },
      { label: [58.0, 34.4], text: "SPOKEN PERSIAN · ARABIC ALPHABET", size: 24, color: P.goldLight, t: wf(179, "alphabet") - 0.4 },
      { city: PL.tus, text: "TUS", t: wf(180, "Tus") - 0.2 },
    ],
  },
  { b: 181, kind: "draw", note: "Lamplight in Tus: Ferdowsi sits writing with a reed pen; the lines of a big open book fill in; chip TUS · c. 977; AFRAID IRANIANS WOULD FORGET WHO THEY HAD BEEN · 30+ YEARS · FINISHED c. 1010; host", draw: ferdowsi },
  { b: 184, kind: "card", note: "Host card: ~50,000 COUPLETS — several times Homer's Iliad + Odyssey · few Arabic words", title: "THE SHAHNAMEH", host: "r", mood: "surprised", body: { num: "~50,000", caption: "couplets · several times Homer's two epics · few Arabic words", still: true } },
  { b: 185, kind: "draw", note: "Quote card: “I suffered much in these thirty years. With this Persian, I brought the Persians back to life.” — FERDOWSI, THE SHAHNAMEH; host", draw: quote },
  { b: 187, kind: "draw", note: "1,000 YEARS OF CHILDREN'S STORIES: Rostam, Sohrab, Siavash and 'down to Yazdegerd' pop in on their names", draw: heroes, sfx: [[0.1, "card"], [0.3, "card"], [0.45, "card"], [0.8, "card"]] },
  { b: 188, kind: "draw", note: "A magnifying glass sweeps an open Shahnameh: SEARCH ALL 50,000 COUPLETS; name cards CYRUS · DARIUS · XERXES appear struck through; SOME SCHOLARS HEAR FAINT ECHOES · THE NAME IS GONE; host", draw: notThere, sfx: [[0.3, "card"], [0.7, "card"], [0.85, "card"]] },
];
