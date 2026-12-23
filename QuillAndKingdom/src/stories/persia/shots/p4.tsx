// Part 4 (7:30–10:00) = chapter 2 end (Persepolis, Greece, b72–b83) + chapter 3 "Fire and Iron" opening (Alexander,
// b84–b96). Host in about half the shots.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { Chip, Cloud, CyrusTomb, Fig, Flames, Narrator, Photo, Plain, Sky, Smoke, Stage, Tag, INK, lerp, look, osc, ramp, wf } from "../draw";

// ---------------------------------------------------------------- b72–b75: the Apadana staircase — processions, not prisoners
const apadana = (c: Ctx) => {
  const s = c.sec;
  const peoples = ["tribute", "satrap", "merchant", "tribute", "courier", "tribute"] as const;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} pan={[-60, 0]} over={<>
      <Chip text="PERSEPOLIS · THE APADANA STAIRS" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1300} y={150} text="NO IMPALED PRISONERS" o={ramp(c.abs, wf(72, "impaled") - 0.2)} size={28} />
      <Tag x={1300} y={230} text="23 SUBJECT PEOPLES · CARRYING GIFTS" o={ramp(c.abs, wf(73, "twenty-three") - 0.2)} size={28} />
      <Tag x={960} y={1040} text="PROPAGANDA · WITH SPEARS BEHIND IT" o={ramp(c.abs, wf(74, "propaganda") - 0.2)} size={26} />
    </>}>
      <rect width={1920} height={1080} fill="#cdb48a" />
      {/* the stair wall as a carved frieze band */}
      <rect x={-60} y={360} width={2040} height={620} fill="#d8c29a" stroke={INK} strokeWidth={5} />
      <line x1={-60} y1={670} x2={1980} y2={670} stroke="#a89068" strokeWidth={6} />
      {peoples.map((k, i) => (
        <Fig key={i} x={180 + i * 300 + Math.min(1, s / 10) * 120} y={660} scale={0.46} {...look(k)} facing={1} walk={s * 3 + i} leftArm={100} rightArm={100} />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <Fig key={i} x={260 + i * 360 + Math.min(1, s / 10) * 120} y={960} scale={0.46} {...look("persianSoldier")} facing={1} walk={s * 3 + i} rightArm={20} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b74: the real frieze (archive)
const apadanaPhoto = (c: Ctx) => (
  <Photo c={c} img="apadana_relief.jpg" cap="DELEGATIONS ON THE APADANA STAIRS · PERSEPOLIS" sub="Photo: Forough Parhoudeh, CC BY-SA 4.0" w={1060} h={700} x={800} focus={[0.5, 0.5]} zoom={1.15} mood="smug">
    <Tag x={800} y={1046} text="ORDER, NOT SLAUGHTER" o={ramp(c.abs, wf(75, "order") - 0.2)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b76–b77: Greece on the far edge · Marathon · Xerxes marches
const greeks = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Chip text="GREECE · THE FAR NORTH-WEST EDGE" o={ramp(c.abs, wf(76, "Greece") - 0.3)} />
      <Tag x={1350} y={170} text="MARATHON · 490 BC" o={ramp(c.abs, wf(77, "Marathon") - 0.2)} size={30} />
      <Tag x={1350} y={250} text="480 BC · XERXES MARCHES WEST" o={ramp(c.abs, wf(77, "Xerxes") - 0.2)} size={28} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={420} y={200} s={0.8} />
      <Plain y={880} c="#d9c890" hills="#9ab06a" />
      {[300, 470, 640].map((x, i) => <Fig key={x} x={x} y={1005} scale={0.58} {...look("greek")} facing={1} rightArm={osc(s + i, 1.3, 20, 60)} />)}
      <Fig x={1240} y={1010} scale={0.66} {...look("xerxes")} facing={-1} rightArm={osc(s, 2, 20, 40)} />
      {[1440, 1590].map((x, i) => <Fig key={x} x={x} y={1000} scale={0.56} {...look("persianSoldier")} facing={-1} rightArm={osc(s + i, 1.6, 15, 30)} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b83–b84: a king from the north crosses into Asia
const alexander = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / Math.max(1, c.dur));
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[900, 640]} over={<>
      <Chip text="334 BC · ALEXANDER OF MACEDON" o={ramp(c.abs, wf(84, "Alexander") - 0.3)} />
      <Tag x={1300} y={170} text="22 YEARS OLD · PERHAPS 40,000 MEN" o={ramp(c.abs, wf(84, "forty") - 0.3)} size={28} />
    </>}>
      <Sky id="cxDay" />
      <Plain y={880} c="#d4c08a" hills="#a8b070" />
      <rect x={-60} y={880} width={700} height={260} fill="#4a8ac0" stroke={INK} strokeWidth={5} />
      <Tag x={290} y={980} text="HELLESPONT" o={1} size={22} dark={false} />
      <Fig x={lerp(520, 1000, k)} y={1010} scale={0.72} {...look("alexander")} facing={1} walk={s * 5} rightArm={osc(s, 1.2, 100, 140)} />
      {[0, 1, 2].map((i) => <Fig key={i} x={lerp(320 - i * 150, 820 - i * 150, k)} y={1000 - (i % 2) * 8} scale={0.56} {...look("greek")} facing={1} walk={s * 5 + i} rightArm={20} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b89–b90: Persepolis burns
const fire = (c: Ctx) => {
  const s = c.sec;
  const f = ramp(c.abs, wf(89, "fire") - 0.6, 1.2);
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[960, 560]} over={<>
      <Chip text="PERSEPOLIS · 330 BC" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1350} y={170} text="IMPULSE · OR REVENGE FOR ATHENS?" o={ramp(c.abs, wf(90, "revenge") - 0.3)} size={28} />
      <Tag x={1350} y={250} text="ARCHAEOLOGISTS STILL DIG THROUGH ITS ASH" o={ramp(c.abs, wf(90, "archaeologists") - 0.3)} size={24} />
    </>}>
      <Sky id={f > 0.3 ? "cxSmoke" : "cxDusk"} />
      <rect x={-60} y={780} width={2040} height={360} fill="#b89a6a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 9 }).map((_, i) => (
        <g key={i}>
          <rect x={300 + i * 150} y={360} width={46} height={420} fill="#e4d5b4" stroke={INK} strokeWidth={4} />
          <rect x={286 + i * 150} y={340} width={74} height={30} fill="#d8c49a" stroke={INK} strokeWidth={4} />
        </g>
      ))}
      <rect x={270} y={300} width={1320} height={50} fill="#8a5a2a" stroke={INK} strokeWidth={5} />
      {f > 0 && [400, 700, 1000, 1300, 1550].map((x, i) => <g key={x} opacity={f}><Flames x={x} y={360 - (i % 2) * 20} s={1.2 + (i % 3) * 0.2} sec={s + i} /><Smoke x={x} y={160} s={1.1} sec={s + i} /></g>)}
      <Fig x={1700} y={1010} scale={0.6} {...look("alexander")} facing={-1} holdR="torch" rightArm={140} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b91–b94: Alexander restores Cyrus's tomb
const restore = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[800, 620]} over={<>
      <Chip text="PASARGADAE · 324 BC" o={ramp(c.abs, wf(93, "324") - 0.3)} />
      <Tag x={760} y={160} text="HE DID NOT SMASH IT" o={ramp(c.abs, wf(92, "smash") - 0.2)} size={30} />
      <Tag x={1350} y={240} text="FOUND ROBBED · ORDERED RESTORED" o={ramp(c.abs, wf(94, "restored") - 0.3)} size={26} />
      <Tag x={1350} y={320} text="THE ROBBER EXECUTED (PLUTARCH)" o={ramp(c.abs, wf(94, "executed") - 0.3)} size={24} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={1300} y={150} s={0.8} />
      <Plain y={860} />
      <CyrusTomb x={620} y={880} s={0.85} />
      <Fig x={1200} y={1010} scale={0.66} {...look("alexander")} facing={-1} holdR="none" rightArm={osc(s, 1.6, 100, 130)} />
      <Fig x={880} y={1005} scale={0.56} {...look("greek")} facing={-1} holdR="hammer" rightArm={osc(s, 0.7, 60, 120)} />
    </Stage>
  );
};

export const p4: Shot[] = [
  { b: 72, kind: "draw", note: "Persepolis, the Apadana stairs as a carved frieze: two rows of tribute bearers and soldiers walk in procession; NO IMPALED PRISONERS · 23 SUBJECT PEOPLES · CARRYING GIFTS · PROPAGANDA · WITH SPEARS BEHIND IT", draw: apadana },
  { b: 74, kind: "draw", note: "Archive: the Apadana delegation reliefs at Persepolis (CC BY-SA), framed; host; ORDER, NOT SLAUGHTER", draw: apadanaPhoto, sfx: [[0.02, "archive"]] },
  { b: 76, kind: "draw", note: "Greek hoplites on one side, Xerxes and Persian soldiers on the other; chip GREECE; MARATHON · 490 BC · 480 BC · XERXES MARCHES WEST; host", draw: greeks },
  { b: 78, kind: "card", note: "Host card: vs — THE WEST'S VERSION: freedom vs tyranny · THE VIEW FROM PERSEPOLIS: a black eye on a distant frontier", title: "TWO WAYS TO SEE IT", host: "r", mood: "smug", body: { vs: [{ h: "THE WEST'S VERSION", lines: ["THERMOPYLAE", "SALAMIS", "FREEDOM vs TYRANNY"], c: "#2a55b8" }, { h: "FROM PERSEPOLIS", lines: ["A DISTANT FRONTIER", "A BLACK EYE", "LIFE GOES ON"], c: P.crimson }] } },
  {
    b: 80,
    kind: "terrain",
    note: "3D map: Athens burned (480 BC), Salamis and Plataea; then the whole empire stays coloured — the Greek corner is tiny next to it; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 24.0, lat: 38.0, dist: 1300, pitch: 58 },
      { at: 1, lon: 36.0, lat: 35.0, dist: 4200, pitch: 55 },
    ],
    date: "480 – 330 BC",
    host: "r",
    mood: "smug",
    layers: [
      { city: PL.athens, text: "ATHENS · BURNED 480 BC", at: 0.02 },
      { pulse: PL.salamis, color: P.crimson, t: wf(80, "Salamis") - 0.2 },
      { label: [21.0, 40.2], text: "SALAMIS · PLATAEA", size: 26, t: wf(80, "Plataea") - 0.2 },
      { region: "ach500", fill: "rgba(150,70,180,0.45)", t: wf(82, "richest") - 0.6 },
      { label: [48.0, 32.0], text: "STILL THE RICHEST POWER ON EARTH", size: 36, t: wf(82, "richest") },
      { label: [24.5, 35.2], text: "SPARTA vs ATHENS · PAID BY PERSIA", size: 24, t: wf(82, "Sparta") - 0.2 },
    ],
  },
  { b: 83, kind: "draw", note: "Alexander, 22, marches across the plain from the Hellespont with Greek-Macedonian soldiers; chip 334 BC · ALEXANDER OF MACEDON; 22 YEARS OLD · PERHAPS 40,000 MEN", draw: alexander },
  {
    b: 85,
    kind: "terrain",
    note: "3D map: Alexander's march: Granicus → Issus → Gaugamela (crossed swords), then Babylon, Susa and Persepolis light up; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 34.0, lat: 37.5, dist: 3000, pitch: 56 },
      { at: 1, lon: 44.0, lat: 33.5, dist: 3400, pitch: 57 },
    ],
    date: "334 – 330 BC",
    host: "r",
    mood: "surprised",
    layers: [
      { route: [PL.granicus, [31.0, 38.5], [34.5, 37.5], PL.issus, [38.5, 36.8], PL.gaugamela, PL.babylon, PL.susa, PL.persepolis], color: P.crimson, t: wf(85, "three") - 0.3, dur: 6.0, w: 7 },
      { city: PL.granicus, text: "GRANICUS", t: wf(85, "Granicus") - 0.2 },
      { city: PL.issus, text: "ISSUS", t: wf(85, "Issus") - 0.2 },
      { city: PL.gaugamela, text: "GAUGAMELA", t: wf(85, "Gaugamela") - 0.2 },
      { city: PL.babylon, text: "BABYLON · GATES OPEN", t: wf(86, "Babylon") - 0.2 },
      { city: PL.susa, text: "SUSA · THE GOLD", dy: 46, t: wf(87, "Susa") - 0.2 },
      { city: PL.persepolis, text: "PERSEPOLIS", capital: true, t: wf(88, "Persepolis") - 0.2 },
    ],
  },
  { b: 89, kind: "draw", note: "Dusk at Persepolis: a row of columns and cedar beams catches fire, smoke rolls up; Alexander with a torch; IMPULSE · OR REVENGE FOR ATHENS? · ARCHAEOLOGISTS STILL DIG THROUGH ITS ASH", draw: fire },
  { b: 91, kind: "draw", note: "Pasargadae, 324 BC: Alexander points at Cyrus's tomb while a soldier repairs it; HE DID NOT SMASH IT · FOUND ROBBED · ORDERED RESTORED · THE ROBBER EXECUTED (PLUTARCH); host", draw: restore },
  { b: 95, kind: "card", note: "Host card: chain XENOPHON → CYRUS THE MODEL KING → ALEXANDER", title: "WHY HE CARED", host: "r", mood: "smug", body: { chain: ["XENOPHON", "CYRUS, THE MODEL KING", "ALEXANDER"] } },
  { b: 96, kind: "close", note: "Host close-up: HE KNEW WHOSE BODY LAY THERE", heading: "HE KNEW WHOSE BODY LAY THERE", mood: "surprised" },
];

void Photo;
