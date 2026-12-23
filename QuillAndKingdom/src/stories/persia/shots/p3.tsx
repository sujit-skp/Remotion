// Part 3 (5:00–7:30) = chapter 2 "The Clay Seal" from Cyrus's bargain (b48) through Darius, the Royal Road, Behistun and
// the paperwork, to Persepolis (b71). Host in about half the shots.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import {
  Chip, Cliff, Cloud, Coin, Cylinder, Desk, Fig, Horse, AncientHall, Ledger, Narrator, Photo, Plain, PostOffice, Sky, Stage, Tag, ThroneP, INK, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b48: keep your gods, pay tribute, send soldiers
const bargain = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 620]} over={<>
      <Tag x={560} y={150} text="KEEP YOUR GODS · KEEP YOUR LEADERS" o={ramp(c.abs, wf(48, "gods") - 0.2)} size={28} />
      <Tag x={1300} y={150} text="PAY TRIBUTE · SEND SOLDIERS" o={ramp(c.abs, wf(48, "tribute") - 0.2)} size={28} />
      <Tag x={960} y={230} text="THE BIGGEST EMPIRE THE WORLD HAD SEEN" o={ramp(c.abs, wf(48, "bigger") - 0.2)} size={30} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={1500} y={300} s={0.8} />
      <Plain y={880} c="#dcc58c" />
      {/* a local temple with its god left standing */}
      <g transform="translate(360 880)">
        <rect x={-150} y={-260} width={300} height={260} fill="#e8dcc0" stroke={INK} strokeWidth={5} />
        <path d="M -180 -260 L 0 -350 L 180 -260 Z" fill="#c9a26a" stroke={INK} strokeWidth={5} />
        <rect x={-40} y={-200} width={80} height={200} fill={P.gold} stroke={INK} strokeWidth={5} />
        <circle cx={0} cy={-220} r={34} fill={P.gold} stroke={INK} strokeWidth={5} />
      </g>
      <Fig x={1180} y={1010} scale={0.64} {...look("satrap")} facing={-1} rightArm={osc(s, 2, 40, 60)} />
      <Fig x={820} y={1010} scale={0.56} {...look("tribute")} facing={1} pose="kneel" leftArm={100} rightArm={100} />
      <Fig x={1500} y={1005} scale={0.56} {...look("persianSoldier")} facing={-1} rightArm={20} />
      <g transform="translate(940 905)"><rect x={-40} y={-50} width={80} height={50} rx={8} fill={P.gold} stroke={INK} strokeWidth={5} /></g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b51: his tomb at Pasargadae (archive)
const tombPhoto = (c: Ctx) => (
  <Photo c={c} img="tomb_cyrus.jpg" cap="THE TOMB OF CYRUS · PASARGADAE" sub="Photo: Mohammad Reza Domiri Ganji, CC BY-SA 4.0" w={640} h={900} x={720} focus={[0.5, 0.7]} zoom={1.12} mood="smug">
    <Tag x={1240} y={420} text="DIED 530 BC" o={ramp(c.abs, c.from + 0.4)} size={28} />
  </Photo>
);

// ---------------------------------------------------------------- b54: 522 BC — Darius seizes the throne
const coup = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.05} z1={1} focus={[960, 620]} over={<>
      <Chip text="522 BC · DARIUS I" o={ramp(c.abs, wf(54, "Darius") - 0.2)} />
      <Tag x={1300} y={170} text="A MURKY PALACE COUP" o={ramp(c.abs, wf(54, "murky") - 0.2)} size={30} />
      <Tag x={1300} y={250} text="A DISTANT RELATIVE OF CYRUS" o={ramp(c.abs, wf(54, "distant") - 0.2)} size={24} />
    </>}>
      <AncientHall />
      <ThroneP x={1300} y={940} s={0.9} />
      <Fig x={lerp(760, 1060, Math.min(1, s / 3))} y={1010} scale={0.7} {...look("darius")} holdR="sword" facing={1} rightArm={osc(s, 1.6, 120, 150)} walk={s < 3 ? s * 5 : undefined} mood="angry" />
      {[380, 540].map((x, i) => <Fig key={x} x={x} y={1005} scale={0.56} {...look("persianSoldier")} facing={1} rightArm={osc(s + i, 1.2, 15, 40)} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b57: twenty satrapies + the King's Eyes and Ears
const satrapies = (c: Ctx) => {
  const n = Math.round(20 * ramp(c.abs, c.from + 0.1, 2.0));
  const eye = ramp(c.abs, wf(57, "Eyes") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.04} vig={false} over={<>
      <Tag x={700} y={120} text="ABOUT 20 PROVINCES · SATRAPIES" o={ramp(c.abs, wf(57, "twenty") - 0.2)} size={30} />
      <Tag x={1500} y={760} text="THE KING'S EYES AND EARS" o={eye} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect width={1920} height={1080} fill="#f3e2b8" />
      {Array.from({ length: 20 }).map((_, i) => {
        const x = 180 + (i % 5) * 210;
        const y = 220 + Math.floor(i / 5) * 190;
        return i < n ? (
          <g key={i}>
            <rect x={x} y={y} width={190} height={170} rx={14} fill={["#e8c88a", "#c9d8a0", "#e0b0a0", "#b8c8e0"][i % 4]} stroke={INK} strokeWidth={4} />
            <circle cx={x + 95} cy={y + 85} r={30} fill={P.gold} stroke={INK} strokeWidth={4} />
            <path d={`M ${x + 70} ${y + 74} l 12 -14 l 13 12 l 13 -12 l 12 14 Z`} fill={P.crimson} stroke={INK} strokeWidth={2.5} />
          </g>
        ) : null;
      })}
      <g opacity={eye}>
        <Fig x={1450} y={1020} scale={0.62} {...look("courier")} facing={-1} rightArm={osc(c.sec, 1.4, 120, 150)} />
        <g transform="translate(1500 560)">
          <ellipse cx={0} cy={0} rx={90} ry={50} fill="#fbfaf6" stroke={INK} strokeWidth={6} />
          <circle cx={0} cy={0} r={30} fill="#2a55b8" stroke={INK} strokeWidth={5} />
          <circle cx={0} cy={0} r={12} fill={INK} />
        </g>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b58: gold coins + fixed taxes
const coins = (c: Ctx) => {
  const a = popIn(c.abs, c.from + 0.15);
  const t = ramp(c.abs, wf(58, "fixed") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.04} vig={false} over={<>
      <Tag x={620} y={160} text="STANDARD GOLD COINS · THE DARIC" o={a > 0 ? 1 : 0} size={28} />
      <Tag x={1320} y={160} text="FIXED TAXES · NOT PLUNDER" o={t} size={28} />
    </>}>
      <rect width={1920} height={1080} fill="#2a2238" />
      {a > 0 && [[460, 520], [700, 600], [580, 760]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${a}) translate(${-x} ${-y})`}><Coin x={x} y={y} s={0.8} spin={c.sec * 1.2 + i} /></g>)}
      <g opacity={t} transform="translate(1320 600)">
        <rect x={-260} y={-230} width={520} height={460} rx={16} fill="#fbf3dc" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 7 }).map((_, r) => (
          <g key={r}>
            <line x1={-220} y1={-170 + r * 56} x2={60} y2={-170 + r * 56} stroke="#6a5a3a" strokeWidth={5} strokeDasharray="16 8" />
            <text x={200} y={-160 + r * 56} textAnchor="end" fontFamily="Cinzel, serif" fontWeight={900} fontSize={30} fill={P.crimson}>{[300, 120, 450, 80, 200, 170, 90][r]}</text>
          </g>
        ))}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b60–b61: relay stations, fresh horses
const relay = (c: Ctx) => {
  const s = c.sec;
  const k = (s * 0.18) % 1;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<>
      <Tag x={560} y={150} text="111 RELAY STATIONS (HERODOTUS)" o={ramp(c.abs, wf(60, "hundred") - 0.2)} size={28} />
      <Tag x={1350} y={150} text="ON FOOT: ~3 MONTHS · COURIER: ~A WEEK" o={ramp(c.abs, wf(61, "week") - 0.4)} size={28} />
      <Narrator c={c} mood="happy" />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={700} y={240} s={0.8} />
      <Plain y={860} c="#dcc58c" />
      <rect x={-60} y={900} width={2040} height={60} fill="#c9b07a" stroke={INK} strokeWidth={4} />
      {[260, 1260].map((x) => (
        <g key={x} transform={`translate(${x} 900)`}>
          <rect x={-120} y={-200} width={240} height={200} fill="#e8dcc0" stroke={INK} strokeWidth={5} />
          <path d="M -150 -200 L 0 -280 L 150 -200 Z" fill="#b8323a" stroke={INK} strokeWidth={5} />
          <rect x={-40} y={-120} width={80} height={120} fill="#6a4a2a" stroke={INK} strokeWidth={4} />
        </g>
      ))}
      <Horse x={1500} y={930} s={0.7} c="#8a5a2a" facing={-1} />
      <g transform={`translate(${lerp(-200, 2100, k)} 0)`}>
        <Horse x={0} y={935} s={0.75} c="#f2ecdc" gait={s * 6} facing={1} />
        <Fig x={-10} y={800} scale={0.5} {...look("courier")} pose="sit" rightArm={110} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b62–b63: the motto on New York's post office
const postOffice = (c: Ctx) => {
  const k = ramp(c.abs, wf(62, "neither") - 0.2, Math.max(1, wf(62, "riders") - wf(62, "neither") + 0.6));
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[960, 520]} over={<>
      <Chip text="NEW YORK · THE MAIN POST OFFICE (1914)" o={ramp(c.abs, wf(63, "New") - 0.3)} />
      <Tag x={960} y={1010} text="HERODOTUS ON THE PERSIAN COURIERS · c. 430 BC" o={ramp(c.abs, c.from + 0.4)} size={26} />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={300} y={150} s={0.7} />
      <rect x={-60} y={860} width={2040} height={280} fill="#9a9a9a" stroke={INK} strokeWidth={5} />
      <PostOffice x={960} y={860} s={1.1} k={k} text="NEITHER SNOW NOR RAIN NOR HEAT NOR GLOOM OF NIGHT…" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b64: the ledger, c. 500 BC
const ledger500 = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.03} vig={false} over={<Narrator c={c} mood="smug" />}>
    <rect width={1920} height={1080} fill="#2a2a3a" />
    <rect x={0} y={760} width={1920} height={320} fill="#3a3448" />
    <Ledger x={900} y={230} s={1} era="c. 500 BC" vals={["DARIUS · THE PERSIANS", "? ? ?", "IN THE WALL AT BABYLON"]} on={[1, ramp(c.abs, wf(64, "habit") - 0.2), 1]} hi={1} />
  </Stage>
);

// ---------------------------------------------------------------- b65: Behistun — Old Persian, carved on a cliff
// late real photos (user, 2026-12-23: re-render with them): the NY post office inscription · the Behistun relief
const postPhoto = (c: Ctx) => (
  <Photo c={c} img="post_office_ny.jpg" cap="NEW YORK'S MAIN POST OFFICE" sub="Photo: Shannon McGee, CC BY-SA 2.0" w={1060} h={800} x={780} focus={[0.6, 0.35]} zoom={1.12} mood="surprised">
    <Tag x={780} y={1045} text="'NEITHER SNOW NOR RAIN NOR HEAT NOR GLOOM OF NIGHT…'" o={ramp(c.abs, wf(63, "carved") - 0.3)} size={24} />
  </Photo>
);
const behistunPhoto = (c: Ctx) => (
  <Photo c={c} img="behistun.jpg" cap="BEHISTUN · THE KING'S STORY ON A CLIFF" sub="Photo: public domain" w={1100} h={680} x={780} focus={[0.5, 0.45]} zoom={1.1} mood="surprised">
    <Tag x={780} y={985} text="OLD PERSIAN · ELAMITE · BABYLONIAN" o={ramp(c.abs, wf(65, "Persian") - 0.3)} size={26} />
    <Tag x={780} y={1045} text="OLD PERSIAN · A SCRIPT FOR ROYAL INSCRIPTIONS?" o={ramp(c.abs, wf(65, "script") - 0.3)} size={24} />
  </Photo>
);

const behistun = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 500]} over={<>
    <Chip text="BEHISTUN · THE KING'S STORY ON A CLIFF" o={ramp(c.abs, wf(65, "Behistun") - 0.3)} />
    <Tag x={960} y={1050} text="OLD PERSIAN · A SCRIPT FOR ROYAL INSCRIPTIONS?" o={ramp(c.abs, wf(65, "script") - 0.3)} size={26} />
    <Narrator c={c} mood="surprised" />
  </>}>
    <Sky id="cxDay" />
    <Cliff k={ramp(c.abs, c.from + 0.3, 2.5)} labels={["OLD PERSIAN", "ELAMITE", "BABYLONIAN"]} />
  </Stage>
);

// ---------------------------------------------------------------- b66–b67: the daily paperwork — Aramaic + Elamite tablets
const paperwork = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={960} y={120} text="TAX RECEIPTS · GRAIN RATIONS · LETTERS FROM EGYPT TO AFGHANISTAN" o={ramp(c.abs, wf(66, "tax") - 0.2)} size={24} />
      <Tag x={520} y={230} text="ARAMAIC · THE BUSINESS LANGUAGE" o={ramp(c.abs, wf(67, "Aramaic") - 0.2)} size={26} />
      <Tag x={1380} y={230} text="ELAMITE · ON CLAY TABLETS" o={ramp(c.abs, wf(67, "Elamite") - 0.2)} size={26} />
    </>}>
      <AncientHall />
      <Desk x={520} y={880} w={460} c="#8a5a2a" />
      <Desk x={1380} y={880} w={460} c="#8a5a2a" />
      {/* Aramaic: ink on leather scrolls */}
      {[420, 520, 620].map((x, i) => <rect key={x} x={x - 30} y={800} width={60} height={70} rx={10} fill="#f2e2b8" stroke={INK} strokeWidth={4} transform={`rotate(${(i - 1) * 8} ${x} 830)`} />)}
      {/* Elamite: stacks of small clay tablets */}
      {[1280, 1360, 1440, 1520].map((x, i) => Array.from({ length: 2 + (i % 2) }).map((_, k) => <rect key={`${x}${k}`} x={x - 32} y={840 - k * 26} width={64} height={24} rx={6} fill="#d9b07a" stroke={INK} strokeWidth={3} />))}
      <Fig x={300} y={1010} scale={0.6} {...look("scribe")} facing={1} rightArm={osc(s, 0.9, 70, 95)} />
      <Fig x={1680} y={1010} scale={0.6} {...look("dabir")} facing={-1} rightArm={osc(s + 0.5, 0.9, 70, 95)} />
    </Stage>
  );
};

export const p3: Shot[] = [
  { b: 48, kind: "draw", note: "A local temple with its golden god left standing; a tribute bearer kneels with a gold chest before a Persian satrap; a soldier stands by; KEEP YOUR GODS · KEEP YOUR LEADERS · PAY TRIBUTE · SEND SOLDIERS · THE BIGGEST EMPIRE THE WORLD HAD SEEN; host", draw: bargain },
  {
    b: 49,
    kind: "terrain",
    note: "3D map: the Achaemenid Empire at its widest (c. 500 BC, approximate) spreads from the Aegean to the Indus; AEGEAN · INDUS; Pasargadae; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 49.0, lat: 32.5, dist: 3600, pitch: 56 },
      { at: 1, lon: 49.5, lat: 31.0, dist: 4800, pitch: 54 },
    ],
    date: "c. 530 – 500 BC",
    host: "r",
    mood: "surprised",
    layers: [
      { region: "ach500", fill: "rgba(150,70,180,0.5)", t: wf(50, "empire") - 0.5 },
      { city: PL.pasargadae, text: "PASARGADAE", capital: true, at: 0.02 },
      { label: [27.0, 38.5], text: "AEGEAN", size: 34, t: wf(50, "Aegean") - 0.2 },
      { label: [68.5, 28.5], text: "INDUS", size: 34, t: wf(50, "India") - 0.2 },
      { label: [62.0, 41.5], text: "CENTRAL ASIA", small: true, t: wf(50, "Central") - 0.2 },
      { label: [52.0, 34.0], text: "THE PERSIAN EMPIRE (APPROX.)", size: 40, t: wf(50, "stretched") },
    ],
  },
  { b: 51, kind: "draw", note: "Archive: the Tomb of Cyrus at Pasargadae under the Milky Way (CC BY-SA), framed; host; DIED 530 BC", draw: tombPhoto, sfx: [[0.02, "archive"]] },
  { b: 52, kind: "close", note: "Host close-up: WHO HOLDS IT TOGETHER?", heading: "WHO HOLDS IT TOGETHER?", mood: "grumpy" },
  { b: 54, kind: "draw", note: "Palace hall, 522 BC: Darius strides to the throne, sword raised, two soldiers behind him; chip 522 BC · DARIUS I; A MURKY PALACE COUP · A DISTANT RELATIVE OF CYRUS", draw: coup },
  { b: 55, kind: "card", note: "Host card: 19 BATTLES in a single year — by his own account", title: "DARIUS'S OWN ACCOUNT", host: "r", mood: "surprised", body: { num: "19 BATTLES", caption: "in a single year, to crush the revolts", still: true } },
  { b: 56, kind: "close", note: "Host close-up: THE MACHINERY OF EMPIRE", heading: "THE MACHINERY OF EMPIRE", mood: "smug" },
  { b: 57, kind: "draw", note: "Twenty province tiles fill a parchment board, each with a governor's seal; ABOUT 20 PROVINCES · SATRAPIES; a travelling inspector with a giant eye: THE KING'S EYES AND EARS; host", draw: satrapies },
  { b: 58, kind: "draw", note: "Spinning gold coins pop in (STANDARD GOLD COINS · THE DARIC) beside a tax ledger with fixed sums (FIXED TAXES · NOT PLUNDER)", draw: coins, sfx: [[0.1, "card"], [0.55, "card"]] },
  {
    b: 59,
    kind: "terrain",
    note: "3D map: THE ROYAL ROAD draws in gold from Susa across Mesopotamia and Anatolia to Sardis; ~2,700 KM; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 43.0, lat: 35.0, dist: 3400, pitch: 56 },
      { at: 1, lon: 38.0, lat: 36.5, dist: 3200, pitch: 58 },
    ],
    date: "c. 500 BC",
    host: "r",
    mood: "smug",
    layers: [
      { city: PL.susa, text: "SUSA", capital: true, t: wf(59, "Susa") - 0.4 },
      { route: [PL.susa, [46.5, 33.8], PL.babylon, [43.5, 35.5], [42.0, 37.0], [39.0, 37.5], [35.0, 38.8], [32.0, 39.0], [29.5, 38.6], PL.sardis], color: P.gold, t: wf(59, "Royal") - 0.2, dur: 4.0, w: 7 },
      { city: PL.sardis, text: "SARDIS", t: wf(59, "Sardis") - 0.3 },
      { label: [37.5, 40.0], text: "THE ROYAL ROAD · ~2,700 KM", size: 40, t: wf(59, "kilometres") - 0.4 },
    ],
  },
  { b: 60, kind: "draw", note: "A relay station on the road: a fresh horse waits while a courier gallops past at full speed; 111 RELAY STATIONS (HERODOTUS) · ON FOOT ~3 MONTHS · COURIER ~A WEEK; host", draw: relay },
  { b: 62, kind: "draw", note: "New York's main post office: its frieze fills letter by letter with NEITHER SNOW NOR RAIN NOR HEAT NOR GLOOM OF NIGHT…; HERODOTUS ON THE PERSIAN COURIERS · c. 430 BC; chip NEW YORK (1914)", draw: postOffice },
  { b: 63, kind: "draw", note: "Archive: New York's main post office with the inscription across its front (Shannon McGee, CC BY-SA 2.0), framed; host", draw: postPhoto, sfx: [[0.02, "archive"]] },
  { b: 64, kind: "draw", note: "THE LEDGER · c. 500 BC: DARIUS · THE PERSIANS / ? ? ? (highlighted) / IN THE WALL AT BABYLON; host", draw: ledger500, sfx: [[0.1, "card"]] },
  { b: 65, kind: "draw", note: "Archive: the Behistun relief and inscriptions of Darius I (public domain), framed; OLD PERSIAN · ELAMITE · BABYLONIAN · OLD PERSIAN · A SCRIPT FOR ROYAL INSCRIPTIONS?; host", draw: behistunPhoto, sfx: [[0.02, "archive"]] },
  { b: 66, kind: "draw", note: "The paperwork: one scribe writes Aramaic on leather scrolls, another stacks Elamite clay tablets; TAX RECEIPTS · GRAIN RATIONS · LETTERS · ARAMAIC · ELAMITE", draw: paperwork },
  { b: 68, kind: "close", note: "Host close-up: SWORD PERSIAN · PAPERWORK WHATEVER WORKED", heading: "THE SWORD: PERSIAN. THE PAPERWORK: WHATEVER WORKED.", mood: "smug" },
  {
    b: 69,
    kind: "terrain",
    note: "3D map: closer in on Fars — Persepolis on its terrace below the mountains, Pasargadae to the north; PARSA · PERSEPOLIS; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 53.5, lat: 29.0, dist: 1500, pitch: 58 },
      { at: 1, lon: 53.0, lat: 29.6, dist: 1050, pitch: 62 },
    ],
    date: "from c. 518 BC",
    host: "r",
    mood: "happy",
    layers: [
      { city: PL.persepolis, text: "PERSEPOLIS", capital: true, t: wf(69, "ceremonial") - 0.2 },
      { label: [51.3, 28.8], text: "PARSA", size: 40, t: wf(70, "Parsa") - 0.2 },
      { label: [51.3, 28.2], text: "= PERSEPOLIS TO THE GREEKS", size: 26, color: P.goldLight, t: wf(71, "Persepolis") - 0.2 },
    ],
  },
];

void Cylinder; void Horse;
void behistun; // replaced on screen by the real photo (behistunPhoto), kept for reference
