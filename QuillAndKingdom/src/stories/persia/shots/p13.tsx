// Part 13 (30:00–32:30) = end of chapter 6: Russia and the Caucasus, Gulistan and Turkmenchay, the buffer state, Cyrus's
// tomb identified by outsiders (b281–b292) + chapter 7 "The Dig and the Name" opening: Babylon 1879, the cylinder, the
// ledger's timing (b293–b300). Host in about half the shots.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { Chip, Cloud, Cylinder, CyrusTomb, DigMound, Fig, Ledger, Narrator, Photo, Plain, Sky, Smoke, Stage, Tag, INK, lerp, look, osc, popIn, ramp, wf } from "../draw";

// ---------------------------------------------------------------- b281–b283: Russian guns break the Qajar armies
const russianWars = (c: Ctx) => {
  const s = c.sec;
  const boom = (s * 0.8) % 1;
  return (
    <Stage c={c} z0={1.03} z1={1} focus={[960, 620]} over={<>
      <Chip text="THE CAUCASUS · 1804–1813 · 1826–1828" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1300} y={170} text="TWICE, RUSSIAN FIREPOWER BROKE THEM" o={ramp(c.abs, wf(283, "Twice") - 0.3)} size={26} />
    </>}>
      <Sky id="cxSmoke" />
      <Plain y={880} c="#c9c09a" hills="#8a9a7a" />
      {[1380, 1620].map((x, i) => (
        <g key={x}>
          <rect x={x - 90} y={930} width={180} height={36} rx={16} fill="#3a3a3a" stroke={INK} strokeWidth={5} transform={`rotate(-6 ${x} 948)`} />
          <circle cx={x - 30} cy={980} r={28} fill="#5a4a2a" stroke={INK} strokeWidth={5} />
          {boom < 0.25 && <circle cx={x - 120} cy={925} r={36 * (1 - boom * 3)} fill="#fff2b0" stroke="#f7a42f" strokeWidth={6} />}
          <Smoke x={x - 150} y={860} s={0.8} sec={s + i} />
        </g>
      ))}
      <Fig x={1500} y={1010} scale={0.6} {...look("russian")} facing={-1} rightArm={osc(s, 1.6, 40, 70)} />
      {[300, 480, 660].map((x, i) => <Fig key={x} x={x - Math.min(1, s / 6) * 80} y={1005 - (i % 2) * 10} scale={0.56} {...look("qajarSoldier")} facing={1} mood="worried" rightArm={osc(s + i, 1.4, 10, 30)} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b287: caught between Russia and British India — a buffer
const buffer = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} vig={false} over={<>
      <Tag x={960} y={120} text="A WEAK BUFFER · NEVER A COLONY" o={ramp(c.abs, wf(287, "buffer") - 0.3)} size={32} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect width={1920} height={1080} fill="#f3e2b8" />
      <text x={960} y={280} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={46} fill="#2a5a3a" opacity={ramp(c.abs, wf(287, "Russia") - 0.3)}>RUSSIA ▼</text>
      <text x={960} y={960} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={46} fill={P.crimson} opacity={ramp(c.abs, wf(287, "British") - 0.3)}>▲ BRITISH INDIA</text>
      <rect x={740} y={390} width={440} height={430} rx={26} fill="#fbf3dc" stroke={INK} strokeWidth={6} />
      <text x={960} y={465} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={52} fill={INK}>QAJAR IRAN</text>
      <Fig x={960} y={790} scale={0.42} {...look("qajar")} facing={1} mood="worried" leftArm={osc(s, 1.5, 60, 90)} rightArm={osc(s, 1.5, 60, 90, 1)} />
      <Fig x={680} y={360} scale={0.48} {...look("russian")} facing={1} rightArm={osc(s, 2, 100, 130)} />
      <Fig x={1240} y={900} scale={0.48} {...look("briton")} facing={-1} rightArm={osc(s, 2, 100, 130)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b288–b291: outsiders find Cyrus's tomb
const morier = (c: Ctx) => {
  const s = c.sec;
  const found = ramp(c.abs, wf(291, "found") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[760, 640]} over={<>
      <Chip text="PASARGADAE · c. 1812" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1350} y={170} text="JAMES MORIER: NOT SOLOMON'S MOTHER?" o={ramp(c.abs, wf(289, "Morier") - 0.3)} size={26} />
      <Tag x={1350} y={250} text="ROBERT KER PORTER AGREED" o={ramp(c.abs, wf(290, "Porter") - 0.3)} size={26} />
      <Tag x={760} y={1040} text="OUTSIDERS HAD FOUND CYRUS'S TOMB" o={found} size={30} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={520} y={200} s={0.8} />
      <Plain y={860} />
      <CyrusTomb x={620} y={880} s={0.85} cols={1} />
      {found > 0 && <circle cx={620} cy={500} r={260} fill="url(#cxGlow)" opacity={found * 0.6} />}
      <Fig x={1100} y={1010} scale={0.64} {...look("morier")} facing={-1} rightArm={osc(s, 2, 50, 70)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b293–b295: Babylon 1879 — Rassam's workmen bring it up
const dig1879 = (c: Ctx) => {
  const lift = ramp(c.abs, wf(295, "ground") - 0.4, 1.6);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[900, 620]} over={<>
      <Chip text="BABYLON · MARCH 1879 · THE AMRAN IBN ALI MOUND" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1350} y={170} text="HORMUZD RASSAM · FROM MOSUL" o={ramp(c.abs, wf(294, "Rassam") - 0.3)} size={26} />
      <Tag x={1350} y={250} text="~9 INCHES · BROKEN · 45 LINES OF CUNEIFORM" o={ramp(c.abs, wf(295, "forty-five") - 0.3)} size={24} />
      <Narrator c={c} mood="happy" />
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

// ---------------------------------------------------------------- b296–b297: shipped to London, read by scholars
const london = (c: Ctx) => (
  <Photo c={c} img="cyl_side.jpg" cap="BM 90920 · THE CYRUS CYLINDER · BRITISH MUSEUM" sub="Photo: CC BY 2.5" w={1060} h={620} x={800} focus={[0.5, 0.5]} zoom={1.12} mood="surprised">
    <Tag x={800} y={1040} text="SHIPPED TO LONDON · READ: A PROCLAMATION OF CYRUS, 539 BC" o={ramp(c.abs, wf(297, "proclamation") - 0.3)} size={24} />
  </Photo>
);

// ---------------------------------------------------------------- b298–b299: the ledger — the timing
const ledger1879 = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
    <Tag x={900} y={760} text="QAJAR CONCESSIONS: TOBACCO · TELEGRAPHS · BANKS" o={ramp(c.abs, wf(299, "tobacco") - 0.3)} size={26} />
    <Tag x={900} y={840} text="A FORGOTTEN FOUNDER · HANDED BACK" o={ramp(c.abs, wf(299, "founder") - 0.3)} size={28} />
    <Narrator c={c} mood="smug" />
  </>}>
    <rect width={1920} height={1080} fill="#2a2a3a" />
    <Ledger x={900} y={160} s={1} era="1879" vals={["THE QAJARS · WEAK", "PERSIAN", "DUG UP · LONDON"]} on={[1, 1, ramp(c.abs, wf(299, "archaeology") - 0.3)]} hi={2} />
  </Stage>
);

export const p13: Shot[] = [
  { b: 281, kind: "draw", note: "The Caucasus: Russian cannon fire through smoke, a Russian officer directs; Qajar soldiers in tall black hats fall back; chip THE CAUCASUS · 1804–1813 · 1826–1828; TWICE, RUSSIAN FIREPOWER BROKE THEM", draw: russianWars },
  {
    b: 284,
    kind: "terrain",
    note: "3D map: the Caucasus khanates lost to Russia (red, approx.): GULISTAN 1813 (Dagestan, Georgia, much of Azerbaijan, no Caspian navy) then TURKMENCHAY 1828 (Erivan, Nakhchivan); the new border on the ARAS; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 47.0, lat: 38.0, dist: 2600, pitch: 57 },
      { at: 1, lon: 46.5, lat: 39.3, dist: 1800, pitch: 60 },
    ],
    date: "1813 · 1828",
    host: "r",
    mood: "grumpy",
    layers: [
      { region: "lost1828", fill: "rgba(220,59,51,0.5)", t: wf(285, "Gulistan") - 0.5 },
      { label: [47.5, 42.3], text: "GULISTAN 1813", size: 32, t: wf(285, "Gulistan") - 0.2 },
      { label: [50.5, 40.6], text: "NO CASPIAN NAVY", size: 24, color: P.goldLight, t: wf(285, "warships") - 0.3 },
      { label: [44.6, 40.9], text: "TURKMENCHAY 1828", size: 32, t: wf(286, "Turkmenchay") - 0.2 },
      { route: [[44.3, 39.7], [45.4, 39.3], [46.5, 38.9], [47.9, 39.4], [48.6, 39.5]], color: P.gold, t: wf(286, "Aras") - 0.4, dur: 1.2, w: 7 },
      { label: [46.4, 38.4], text: "THE ARAS", size: 26, t: wf(286, "Aras") - 0.2 },
    ],
  },
  { b: 287, kind: "draw", note: "QAJAR IRAN in a box squeezed between a Russian officer above (RUSSIA ▼) and a British oilman below (▲ BRITISH INDIA); A WEAK BUFFER · NEVER A COLONY; host", draw: buffer },
  { b: 288, kind: "draw", note: "Pasargadae c. 1812: a British traveller (James Morier) studies the shrine with its medieval columns; ROBERT KER PORTER AGREED; the tomb glows — OUTSIDERS HAD FOUND CYRUS'S TOMB; host", draw: morier },
  { b: 292, kind: "close", note: "Host close-up: CYRUS GETS HIS VOICE BACK", heading: "CYRUS GETS HIS VOICE BACK", mood: "happy" },
  { b: 293, kind: "draw", note: "Babylon, March 1879: a workman digs in a trench on the mound; Hormuzd Rassam watches the clay barrel rise out of the earth glowing; chip; HORMUZD RASSAM · FROM MOSUL · ~9 INCHES · BROKEN · 45 LINES OF CUNEIFORM; host", draw: dig1879 },
  { b: 296, kind: "draw", note: "Archive: the Cyrus Cylinder (BM 90920) on its stand (CC BY 2.5), framed; host; SHIPPED TO LONDON · READ: A PROCLAMATION OF CYRUS, 539 BC", draw: london, sfx: [[0.02, "archive"]] },
  { b: 298, kind: "draw", note: "THE LEDGER · 1879: THE QAJARS · WEAK / PERSIAN / DUG UP · LONDON (highlighted); QAJAR CONCESSIONS: TOBACCO · TELEGRAPHS · BANKS · A FORGOTTEN FOUNDER · HANDED BACK; host", draw: ledger1879, sfx: [[0.1, "card"], [0.6, "card"]] },
  { b: 300, kind: "card", note: "Host card: chain OIL → A CONSTITUTION → A NATION", title: "THREE FORCES", host: "r", mood: "smug", body: { chain: ["OIL", "A CONSTITUTION", "A NATION"] } },
];

void popIn; void PL;
