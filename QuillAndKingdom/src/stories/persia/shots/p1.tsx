// Part 1 (0:00–2:30) = chapter 1 "The Nine-Inch Ghost" (b0–b20). Host in about half the shots. Archive photos
// (Commons PD/CC, media/images/archive/credits.tsx) framed, never full screen, the host beside them.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import {
  Chip, Cloud, Coin, Cylinder, CyrusTomb, DigMound, Emblem, Fig, Narrator, OpenBook, Photo, Plain, Quote, Sheep, Sky, Stage, Stamp, Tag, Tent,
  Vitrine, INK, Ledger, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b0: Pasargadae, 12 Oct 1971 — the Shah walks up to the tomb
const shahArrives = (c: Ctx) => {
  const s = c.sec;
  const walk = Math.min(1, s / 6);
  return (
    <Stage c={c} z0={1.0} z1={1.07} focus={[880, 640]} over={<>
      <Chip text="PASARGADAE · 12 OCTOBER 1971" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={200} text="TOMB OF CYRUS · 25 CENTURIES OLD" o={ramp(c.abs, wf(0, "tomb") - 0.2)} size={28} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={1450} y={170} s={1.0} />
      <Cloud x={260} y={230} s={0.7} />
      <Plain y={860} />
      <CyrusTomb x={760} y={880} s={0.95} />
      <Fig x={lerp(1360, 1060, walk)} y={1000} scale={0.62} {...look("shah")} facing={-1} walk={walk < 1 ? s * 5 : undefined} mood="stern" />
      <Fig x={1300} y={990} scale={0.5} {...look("guard1971")} facing={-1} />
      <Fig x={1450} y={995} scale={0.5} {...look("guard1971")} facing={-1} rightArm={25} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b1: the tent city + cameras + guards (archive aerial)
const tentCity = (c: Ctx) => (
  <Photo c={c} img="tents_1971.jpg" cap="THE TENT CITY AT PERSEPOLIS · OCTOBER 1971" sub="Aerial photo, 1971 · public domain" w={860} h={760} x={760} focus={[0.5, 0.4]} zoom={1.12} mood="surprised">
    <Tag x={760} y={1046} text="DELEGATIONS FROM SOME 69 STATES" o={ramp(c.abs, wf(1, "delegations") - 0.2)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b2–b4: the speech to the dead king
const speech = (c: Ctx) => {
  const s = c.sec;
  const q1 = ramp(c.abs, wf(3, "Cyrus") - 0.15, 0.35);
  const q2 = ramp(c.abs, wf(4, "Rest") - 0.15, 0.35);
  return (
    <Stage c={c} z0={1.04} z1={1.0} focus={[900, 620]} over={<>
      <Quote x={1260} y={200} w={760} lines={["“Cyrus, great king,", "king of kings…”"]} o={q1 * (1 - q2)} tail={[-260, 230]} />
      <Quote x={1260} y={200} w={760} lines={["“Rest in peace,", "for we are awake.”"]} o={q2} size={46} tail={[-260, 230]} />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={1600} y={140} s={0.8} />
      <Plain y={860} />
      <CyrusTomb x={520} y={880} s={0.8} />
      <Fig x={1020} y={1010} scale={0.66} {...look("shah")} facing={-1} rightArm={osc(s, 3, 35, 45)} nod={q2 > 0 ? 6 : 0} mood="stern" />
      {/* the camera crew behind him */}
      <Fig x={1420} y={1010} scale={0.54} {...look("cameraman")} facing={-1} />
      <g transform="translate(1310 760)">
        <rect x={-60} y={-40} width={120} height={80} rx={10} fill="#3a3a44" stroke={INK} strokeWidth={5} />
        <circle cx={-70} cy={0} r={26} fill="#1f1d22" stroke={INK} strokeWidth={5} />
        <line x1={0} y1={40} x2={-30} y2={250} stroke={INK} strokeWidth={7} />
        <line x1={0} y1={40} x2={40} y2={250} stroke={INK} strokeWidth={7} />
      </g>
      <Fig x={1680} y={1015} scale={0.52} {...look("guard1971")} facing={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b3/b4 archive: Kayhan, 12 Oct 1971
const kayhan = (c: Ctx) => (
  <Photo c={c} img="celebration_1971.jpg" cap="KAYHAN · TEHRAN · 12 OCTOBER 1971" sub="Front page: the oath at Pasargadae · public domain" w={640} h={900} x={720} focus={[0.5, 0.1]} zoom={1.35} mood="smug">
    <Tag x={1360} y={560} text="“CYRUS, REST EASY…”" o={ramp(c.abs, c.from + 0.6)} size={28} />
  </Photo>
);

// ---------------------------------------------------------------- b5: one image everywhere — stamp, coin, emblem
const everywhere = (c: Ctx) => {
  const a = popIn(c.abs, wf(5, "stamps") - 0.1);
  const b = popIn(c.abs, wf(5, "coins") - 0.1);
  const e = popIn(c.abs, wf(5, "emblem") - 0.1);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={960} y={120} text="ONE IMAGE · EVERYWHERE" o={ramp(c.abs, c.from + 0.2)} size={34} />
      <Narrator c={c} mood="happy" />
    </>}>
      <rect width={1920} height={1080} fill="#f3e2b8" />
      {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={(i * 173) % 1920} cy={200 + ((i * 311) % 800)} r={60} fill="#ead2a0" />)}
      {a > 0 && <g transform={`translate(400 560) scale(${a}) translate(-400 -560)`}><Stamp x={400} y={560} s={1} rot={-6} /></g>}
      {b > 0 && <g transform={`translate(870 600) scale(${b}) translate(-870 -600)`}><Coin x={870} y={600} s={1.1} spin={c.sec * 1.3} /></g>}
      {e > 0 && <g transform={`translate(1330 560) scale(${e}) translate(-1330 -560)`}><Emblem x={1330} y={560} s={1.05} /></g>}
      <Tag x={400} y={850} text="STAMPS" o={a} size={26} />
      <Tag x={870} y={850} text="COINS" o={b} size={26} />
      <Tag x={1330} y={850} text="THE EMBLEM" o={e} size={26} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b6: the real thing (archive)
const cylPhoto = (c: Ctx) => (
  <Photo c={c} img="cyl_front.jpg" cap="THE CYRUS CYLINDER · BRITISH MUSEUM" sub="Photo: Prioryman, CC BY-SA 3.0" w={1100} h={660} x={800} focus={[0.55, 0.45]} zoom={1.18} mood="surprised">
    <Tag x={800} y={1040} text="ABOUT 9 INCHES · BAKED CLAY · CUNEIFORM" o={ramp(c.abs, wf(6, "nine-inch") - 0.2)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b7: the claim — one golden line from Cyrus to the Shah
const goldenLine = (c: Ctx) => {
  const k = ramp(c.abs, wf(7, "running") - 0.3, 1.8);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={960} y={130} text="THE SHAH'S CLAIM: “THE FIRST CHARTER OF HUMAN RIGHTS”" o={ramp(c.abs, wf(7, "charter") - 0.3)} size={28} />
      <Tag x={960} y={210} text="2,500 YEARS OF IRANIAN KINGS · ONE LINE" o={ramp(c.abs, wf(7, "twenty-five") - 0.2)} size={28} />
    </>}>
      <rect width={1920} height={1080} fill="#2a1d3a" />
      <rect x={0} y={760} width={1920} height={320} fill="#3a2a4a" />
      <line x1={420} y1={700} x2={lerp(420, 1500, k)} y2={700} stroke={P.gold} strokeWidth={18} strokeLinecap="round" />
      {[0.2, 0.4, 0.6, 0.8].map((f) => k > f && <circle key={f} cx={lerp(420, 1500, f)} cy={700} r={16} fill={P.goldLight} stroke={INK} strokeWidth={4} />)}
      <Fig x={330} y={1000} scale={0.66} {...look("cyrus")} facing={1} mood="calm" />
      <Cylinder x={330} y={560} s={0.42} glow={0.6} />
      <Fig x={1600} y={1000} scale={0.66} {...look("shah")} facing={-1} mood="smug" rightArm={110} />
      <text x={330} y={1060} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={30} fill="#f7e8c6">539 BC</text>
      <text x={1600} y={1060} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={30} fill="#f7e8c6">1971</text>
    </Stage>
  );
};

// ---------------------------------------------------------------- b10: forgotten — Cyrus fades to a ghost
const forgotten = (c: Ctx) => {
  const f = ramp(c.abs, wf(10, "remember") - 0.4, 1.2);
  return (
    <Stage c={c} z0={1.05} z1={1} focus={[900, 600]} over={<>
      <Tag x={960} y={160} text="FORGOTTEN FOR MOST OF 2,000 YEARS" o={ramp(c.abs, wf(10, "two") - 0.2)} size={34} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <Sky id="cxDusk" />
      <Plain y={880} c="#d9b98a" hills="#b8925a" />
      <g opacity={1 - f * 0.85}>
        <Fig x={900} y={1010} scale={0.9} {...look("cyrus")} facing={1} mood="calm" />
      </g>
      {f > 0 && <g opacity={f * 0.7}><Fig x={900} y={1010} scale={0.9} {...look("cyrus")} ghost="#f7e8c6" /></g>}
    </Stage>
  );
};

// ---------------------------------------------------------------- b11: the Shahnameh — 50,000 couplets
const shahnameh = (c: Ctx) => {
  const lines = ramp(c.abs, c.from + 0.4, Math.max(1, c.dur - 1.5));
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[860, 600]} over={<>
      <Chip text="THE SHAHNAMEH · THE BOOK OF KINGS" o={ramp(c.abs, wf(11, "Shahnameh") - 0.2)} />
      <Tag x={860} y={930} text="ABOUT 50,000 COUPLETS" o={ramp(c.abs, wf(11, "fifty") - 0.2)} size={32} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect width={1920} height={1080} fill="#5a2a22" />
      <rect x={0} y={700} width={1920} height={380} fill="#7a3a2a" />
      <OpenBook x={860} y={560} s={1.25} lines={lines} />
      <Fig x={300} y={1010} scale={0.62} {...look("ferdowsi")} facing={1} rightArm={osc(c.sec, 1.2, 50, 70)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b12–b13: never names Cyrus · the shepherd's "tomb of Solomon's mother"
const shepherds = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[760, 640]} over={<>
      <Tag x={960} y={120} text="THE SHAHNAMEH NEVER NAMES CYRUS" o={ramp(c.abs, c.from + 0.1) * (1 - ramp(c.abs, wf(12, "villagers") - 0.2))} size={32} />
      <Tag x={760} y={160} text="“THE TOMB OF THE MOTHER OF SOLOMON”" o={ramp(c.abs, wf(13, "Tomb") - 0.2)} size={30} />
      <Tag x={760} y={240} text="A PRAYER NICHE CARVED INSIDE" o={ramp(c.abs, wf(13, "prayer") - 0.2)} size={24} />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={1500} y={190} s={0.9} />
      <Plain y={860} c="#d6c08a" />
      <CyrusTomb x={760} y={880} s={0.85} cols={1} />
      <Fig x={1320} y={1010} scale={0.6} {...look("shepherd")} facing={-1} rightArm={osc(s, 2.4, 25, 40)} />
      <Sheep x={1120} y={1030} s={0.62} sec={s} facing={-1} />
      <Sheep x={1520} y={1050} s={0.66} sec={s + 1} facing={-1} />
      <Sheep x={300} y={1040} s={0.6} sec={s + 2} />
      <Sheep x={1700} y={990} s={0.5} sec={s + 3} facing={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b14: Babylon, 1879 — the barrel comes out of the ground
const dig = (c: Ctx) => {
  const lift = ramp(c.abs, wf(14, "pulled") - 0.2, 1.4);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[900, 620]} over={<>
      <Chip text="BABYLON · 1879" o={ramp(c.abs, wf(14, "Babylon") - 0.3)} />
      <Tag x={1320} y={170} text="DUG UP FOR THE BRITISH MUSEUM" o={ramp(c.abs, wf(14, "British") - 0.2)} size={28} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={300} y={160} s={0.8} />
      <DigMound y={880} />
      <Fig x={600} y={880} scale={0.56} {...look("digger")} rightArm={osc(c.sec, 1.1, 90, 150)} />
      <Fig x={1190} y={880} scale={0.6} {...look("rassam")} facing={-1} />
      <Cylinder x={890} y={lerp(840, 640, lift)} s={0.5} glow={0.3 + lift * 0.7} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b17: Tehran 2010 — a queue to see the clay
const queue = (c: Ctx) => {
  const s = c.sec;
  const people: [string, number][] = [["visitorW", 760], ["visitor2010", 960], ["visitorW", 1160], ["visitor2010", 1360], ["visitorW", 1560], ["visitor2010", 1760]];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[700, 600]} over={<>
      <Chip text="TEHRAN · 2010" o={ramp(c.abs, wf(17, "Tehran") - 0.2)} />
      <Tag x={1250} y={180} text="LENT BY THE BRITISH MUSEUM" o={ramp(c.abs, wf(17, "London") - 0.2)} size={28} />
      <Tag x={1250} y={260} text="CROWDS LINED UP TO SEE IT" o={ramp(c.abs, wf(17, "crowds") - 0.2)} size={28} />
    </>}>
      <rect width={1920} height={1080} fill="#e8e2d4" />
      <rect x={0} y={840} width={1920} height={240} fill="#b8a888" stroke={INK} strokeWidth={5} />
      {[200, 760, 1320].map((x) => <rect key={x} x={x} y={120} width={360} height={240} fill="#d8cfbc" stroke={INK} strokeWidth={4} />)}
      <Vitrine x={420} y={960} s={1.0} glow={0.6} />
      {people.map(([k, x], i) => (
        <Fig key={i} x={x - Math.min(1, s / 8) * 40} y={1000 + (i % 2) * 14} scale={0.55} {...look(k as "visitorW")} facing={-1} walk={(s + i) * 1.2} lean={i === 0 ? 6 : 0} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b19–b20: two things on screen — the clay + the ledger
const twoThings = (c: Ctx) => {
  const cl = popIn(c.abs, wf(20, "One") - 0.1);
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
      <Tag x={960} y={110} text="TWO THINGS ON SCREEN" o={ramp(c.abs, c.from + 0.2)} size={34} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect width={1920} height={1080} fill="#2a2a3a" />
      <rect x={0} y={760} width={1920} height={320} fill="#3a3448" />
      {cl > 0 && <g transform={`translate(520 560) scale(${cl}) translate(-520 -560)`}><Cylinder x={520} y={560} s={0.95} glow={0.8} /></g>}
      <text x={520} y={760} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={34} fill="#f7e8c6" opacity={cl ? 1 : 0}>
        buried in Babylon, 539 BC
      </text>
      <Ledger x={1300} y={300} s={0.8} vals={["?", "?", "?"]} on={[0.4, 0.4, 0.4]} o={ramp(c.abs, wf(20, "Babylon"), 0.6)} />
    </Stage>
  );
};

export const p1: Shot[] = [
  { b: 0, kind: "draw", note: "Pasargadae, 12 Oct 1971: the bare stepped tomb on a desert plain; the Shah in uniform walks up, two guards in replica Achaemenid armour behind; chip + TOMB OF CYRUS tag; host", draw: shahArrives },
  { b: 1, kind: "draw", note: "Archive: aerial photo of the 1971 tent city at Persepolis (PD), framed; host; DELEGATIONS FROM SOME 69 STATES", draw: tentCity, sfx: [[0.02, "archive"]] },
  { b: 2, kind: "draw", note: "The Shah faces the tomb and speaks; a TV crew with a camera behind him; quote panels CYRUS, GREAT KING, KING OF KINGS… then REST IN PEACE, FOR WE ARE AWAKE", draw: speech, sfx: [[0.45, "card"], [0.8, "card"]] },
  { b: 5, kind: "draw", note: "ONE IMAGE · EVERYWHERE: a stamp, a spinning gold coin and the celebration's emblem pop in on the words, each showing the clay cylinder; host", draw: everywhere, sfx: [[0.2, "card"], [0.45, "card"], [0.75, "card"]] },
  { b: 6, kind: "draw", note: "Archive: the Cyrus Cylinder (CC BY-SA), framed; host; ABOUT 9 INCHES · BAKED CLAY · CUNEIFORM", draw: cylPhoto, sfx: [[0.02, "archive"]] },
  { b: 7, kind: "draw", note: "A golden line grows from Cyrus (539 BC, glowing cylinder) to the Shah (1971); THE SHAH'S CLAIM: THE FIRST CHARTER OF HUMAN RIGHTS · 2,500 YEARS OF IRANIAN KINGS", draw: goldenLine },
  { b: 8, kind: "draw", note: "Archive: Kayhan's front page, 12 Oct 1971 (PD) — the oath at Pasargadae; host; CYRUS, REST EASY…", draw: kayhan, sfx: [[0.02, "archive"]] },
  { b: 9, kind: "close", note: "Host close-up: A STRANGE IRONY", heading: "A STRANGE IRONY", mood: "smug" },
  { b: 10, kind: "draw", note: "Dusk: Cyrus stands alone on the plain and fades into a pale ghost; FORGOTTEN FOR MOST OF 2,000 YEARS; host", draw: forgotten },
  { b: 11, kind: "draw", note: "Ferdowsi writes beside a huge open Shahnameh whose lines fill in; chip THE SHAHNAMEH · THE BOOK OF KINGS; ABOUT 50,000 COUPLETS; host", draw: shahnameh },
  { b: 12, kind: "draw", note: "THE SHAHNAMEH NEVER NAMES CYRUS; then a shepherd and sheep graze beside the tomb (medieval columns round it); THE TOMB OF THE MOTHER OF SOLOMON · A PRAYER NICHE CARVED INSIDE", draw: shepherds },
  { b: 14, kind: "draw", note: "Babylon 1879: a dig mound with a trench; a workman swings a pickaxe, Rassam watches the clay barrel rise out of the earth glowing; chip; DUG UP FOR THE BRITISH MUSEUM; host", draw: dig },
  { b: 15, kind: "card", note: "Host card: timeline 1971 THE PARTY · 1979 THE MONARCHY ENDS", title: "SEVEN YEARS LATER", host: "r", mood: "surprised", body: { timeline: [["1971", "THE PARTY"], ["1979", "THE MONARCHY ENDS"]] } },
  { b: 16, kind: "close", note: "Host close-up: THE STRANGEST TWIST", heading: "THE STRANGEST TWIST", mood: "surprised" },
  { b: 17, kind: "draw", note: "Tehran 2010: a glass case with the glowing cylinder; a queue of visitors (men, women in scarves) walks up; chip; LENT BY THE BRITISH MUSEUM · CROWDS LINED UP TO SEE IT", draw: queue },
  {
    b: 18,
    kind: "terrain",
    note: "3D map: a slow flight over the Iranian plateau between the Zagros and the Alborz; IRAN; four tags appear on the words: LOST ITS BORDERS · NEW RELIGION · NEW RULERS · FORGOT ITS FOUNDER; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 50.0, lat: 29.0, dist: 2600, pitch: 56 },
      { at: 1, lon: 53.0, lat: 30.5, dist: 2200, pitch: 60 },
    ],
    host: "r",
    mood: "smug",
    layers: [
      { label: [54.0, 32.8], text: "IRAN", size: 64, t: wf(18, "civilisation") },
      { label: [46.5, 35.5], text: "ZAGROS", small: true, t: wf(18, "civilisation") + 0.4 },
      { label: [55.0, 37.1], text: "ALBORZ", small: true, t: wf(18, "civilisation") + 0.7 },
      { label: [55.0, 28.4], text: "LOST ITS BORDERS", size: 34, color: P.goldLight, t: wf(18, "borders") - 0.2 },
      { label: [58.0, 31.0], text: "NEW RELIGION", size: 34, color: P.goldLight, t: wf(18, "religion") - 0.2 },
      { label: [50.5, 31.0], text: "NEW RULERS", size: 34, color: P.goldLight, t: wf(18, "rulers") - 0.2 },
      { label: [54.0, 34.5], text: "FORGOT ITS FOUNDER", size: 34, color: P.goldLight, t: wf(18, "founder") - 0.2 },
      { city: PL.pasargadae, text: "PASARGADAE", t: wf(18, "language") },
      { city: PL.tehran, text: "TEHRAN", capital: true, t: wf(18, "paperwork") },
    ],
  },
  { b: 19, kind: "draw", note: "TWO THINGS ON SCREEN: the clay cylinder pops in glowing (buried in Babylon, 539 BC) and the empty LEDGER card fades in beside it; host", draw: twoThings, sfx: [[0.45, "card"], [0.8, "card"]] },
];

void Tent; void Plain;
