// Part 7 (15:00–17:30) = end of chapter 3 (b148) + chapter 4 "The Great Amnesia": the Arab conquest, Yazdegerd's end, and
// why Iran kept Persian (b148–b172). Host in about half the shots.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { AncientHall, Chip, Fig, Ledger, Narrator, Photo, Plain, Sky, Stage, Tag, INK, lerp, look, osc, popIn, ramp, wf } from "../draw";

// ---------------------------------------------------------------- b149: a boy king · b150: Medina
const boyKing = (c: Ctx) => (
  <Stage c={c} z0={1.04} z1={1} focus={[960, 640]} over={<>
    <Chip text="632 · YAZDEGERD III · ABOUT 8 YEARS OLD" o={ramp(c.abs, c.from + 0.2)} />
    <Tag x={1350} y={170} text="THE SAME YEAR · THE PROPHET MUHAMMAD DIES IN MEDINA" o={ramp(c.abs, wf(150, "Prophet") - 0.3)} size={22} />
    <Narrator c={c} mood="grumpy" />
  </>}>
    <AncientHall />
    <Fig x={760} y={1000} scale={0.5} {...look("yazdegerd")} facing={1} mood="worried" />
    {[460, 1060, 1230].map((x, i) => <Fig key={x} x={x} y={1010} scale={0.6} {...look(i ? "satrap" : "mobad")} facing={(x < 760 ? 1 : -1) as 1 | -1} rightArm={osc(c.sec + i, 2, 30, 60)} mood="worried" />)}
  </Stage>
);

// ---------------------------------------------------------------- b154: Ctesiphon's great arch (archive)
const ctesiphonPhoto = (c: Ctx) => (
  <Photo c={c} img="ctesiphon_old.jpg" cap="THE GREAT ARCH OF CTESIPHON · OLD PHOTOGRAPH" sub="American Colony Photo Department · public domain" w={1060} h={760} x={800} focus={[0.6, 0.5]} zoom={1.12} mood="surprised">
    <Tag x={800} y={1050} text="THE SASANIAN CAPITAL FALLS · c. 637" o={ramp(c.abs, c.from + 0.4)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b155: the carpet of Ctesiphon cut up as booty
const carpet = (c: Ctx) => {
  const cut = ramp(c.abs, wf(155, "cut") - 0.3, 1.0);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Chip text="CTESIPHON · THE GREAT HALL" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="A SILK 'SPRING GARDEN' CARPET · GOLD AND JEWELS (THE STORY GOES)" o={ramp(c.abs, wf(155, "carpet") - 0.3)} size={24} />
      <Tag x={960} y={230} text="CUT INTO PIECES AS BOOTY" o={cut} size={28} />
    </>}>
      <AncientHall />
      {Array.from({ length: 4 }).map((_, i) =>
        Array.from({ length: 2 }).map((__, j) => {
          const dx = (i - 1.5) * 40 * cut;
          const dy = (j - 0.5) * 40 * cut;
          return (
            <g key={`${i}${j}`} transform={`translate(${dx} ${dy})`}>
              <rect x={600 + i * 180} y={820 + j * 100} width={180} height={100} fill={["#2a7a4a", "#c8202a", "#2a55b8", "#c9a23a"][(i + j) % 4]} stroke={INK} strokeWidth={4} />
              {[0, 1, 2].map((k) => <circle key={k} cx={630 + i * 180 + k * 55} cy={870 + j * 100} r={12} fill={P.gold} stroke={INK} strokeWidth={2.5} />)}
            </g>
          );
        }),
      )}
      {[300, 1600].map((x, i) => <Fig key={x} x={x} y={1010} scale={0.6} {...look("arab")} facing={(i ? -1 : 1) as 1 | -1} rightArm={osc(c.sec + i, 1.2, 60, 110)} mood="happy" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b159–b161: flight east · the mill at Merv
const mill = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.05} z1={1} focus={[900, 640]} over={<>
      <Chip text="NEAR MERV · 651" o={ramp(c.abs, wf(160, "651") - 0.3)} />
      <Tag x={1300} y={170} text="KILLED BY A MILLER · ACCORDING TO TRADITION" o={ramp(c.abs, wf(160, "miller") - 0.3)} size={26} />
      <Tag x={960} y={1040} text="1,000+ YEARS OF PRE-ISLAMIC IRANIAN EMPIRE · ENDED" o={ramp(c.abs, wf(161, "thousand") - 0.3)} size={26} />
    </>}>
      <Sky id="cxNight" />
      <Plain y={880} c="#6a5a4a" hills="#4a3e34" />
      <g transform="translate(1100 880)">
        <rect x={-200} y={-260} width={400} height={260} fill="#8a7458" stroke={INK} strokeWidth={5} />
        <path d="M -230 -260 L 0 -340 L 230 -260 Z" fill="#5a4a3a" stroke={INK} strokeWidth={5} />
        <g transform={`translate(260 -150) rotate(${s * 40})`}>
          {[0, 45, 90, 135].map((a) => <rect key={a} x={-8} y={-110} width={16} height={220} fill="#6a5238" stroke={INK} strokeWidth={3} transform={`rotate(${a})`} />)}
          <circle r={22} fill="#4a3a2a" stroke={INK} strokeWidth={4} />
        </g>
        <rect x={-50} y={-140} width={100} height={140} fill="#2a1d12" stroke={INK} strokeWidth={4} />
      </g>
      <Fig x={lerp(300, 820, Math.min(1, s / 6))} y={1010} scale={0.6} {...look("yazdegerd")} facing={1} walk={s < 6 ? s * 4 : undefined} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b163–b168: everyone else switched — Iran kept Persian
const switched = (c: Ctx) => {
  const rows: [string, string, string, number][] = [
    ["EGYPT", "COPTIC", "ARABIC", wf(164, "Egypt")],
    ["SYRIA · IRAQ", "ARAMAIC", "ARABIC", wf(165, "Syria")],
    ["NORTH AFRICA", "BERBER", "ARABIC", wf(166, "North")],
    ["IRAN", "PERSIAN", "PERSIAN", wf(168, "never")],
  ];
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<Narrator c={c} mood="surprised" />}>
      <rect width={1920} height={1080} fill="#f3e2b8" />
      <text x={860} y={130} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={46} fill={INK}>CONQUERED BY THE CALIPHS</text>
      {rows.map(([land, before, after, t], i) => {
        const k = popIn(c.abs, t - 0.1);
        const iran = i === 3;
        return k > 0 ? (
          <g key={land} transform={`translate(860 ${260 + i * 180}) scale(${k})`}>
            <rect x={-640} y={-60} width={1280} height={120} rx={18} fill={iran ? "#fff2b0" : "#fbf3dc"} stroke={iran ? P.crimson : INK} strokeWidth={iran ? 8 : 5} />
            <text x={-600} y={14} fontFamily="Cinzel, serif" fontWeight={900} fontSize={38} fill={INK}>{land}</text>
            <text x={-90} y={14} fontFamily="Cinzel, serif" fontWeight={900} fontSize={34} fill="#6a5a4a">{before}</text>
            <text x={190} y={14} fontFamily="Cinzel, serif" fontWeight={900} fontSize={40} fill={INK}>→</text>
            <text x={270} y={14} fontFamily="Cinzel, serif" fontWeight={900} fontSize={38} fill={iran ? "#2a7a4a" : P.crimson}>{after}</text>
          </g>
        ) : null;
      })}
      <Tag x={860} y={1000} text="BECAME MUSLIM SLOWLY · OVER ABOUT 3 CENTURIES" o={ramp(c.abs, wf(167, "Muslim") - 0.3)} size={26} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b172: the new rulers need the old scribes
const dabirs = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="TAXES · IRRIGATION · NEED THE OLD SCRIBES" o={ramp(c.abs, wf(172, "taxes") - 0.3)} size={28} />
      <Tag x={960} y={230} text="THE DABIRS" o={ramp(c.abs, wf(172, "dabirs") - 0.3)} size={32} />
    </>}>
      <AncientHall />
      <rect x={640} y={820} width={640} height={60} fill="#7a4a2a" stroke={INK} strokeWidth={5} />
      {[700, 800, 900, 1000, 1100, 1200].map((x, i) => <rect key={x} x={x} y={790 - (i % 2) * 14} width={70} height={30} rx={6} fill="#f2e2b8" stroke={INK} strokeWidth={3} />)}
      <Fig x={1450} y={1010} scale={0.64} {...look("arab")} facing={-1} rightArm={osc(s, 2, 70, 100)} mood="worried" />
      <Fig x={520} y={1010} scale={0.62} {...look("dabir")} facing={1} rightArm={osc(s, 0.9, 70, 95)} mood="smug" />
    </Stage>
  );
};

export const p7: Shot[] = [
  {
    b: 148,
    kind: "terrain",
    note: "3D map: Rome/Byzantium and the Sasanians both drained; a new force rises from Arabia (arrow north from Medina); host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 42.0, lat: 33.0, dist: 4200, pitch: 55 },
      { at: 1, lon: 41.0, lat: 29.0, dist: 4200, pitch: 55 },
    ],
    date: "c. 630",
    host: "r",
    mood: "surprised",
    layers: [
      { label: [33.5, 39.5], text: "BYZANTIUM · EXHAUSTED", size: 30, at: 0.05 },
      { label: [52.0, 33.0], text: "SASANIANS · EXHAUSTED", size: 30, at: 0.15 },
      { city: PL.medina, text: "MEDINA", t: wf(148, "Arabian") - 0.3 },
      { route: [PL.medina, [42.0, 28.5], [44.0, 31.0]], color: "#2a7a4a", t: wf(148, "rose") - 0.3, dur: 1.4, w: 9 },
    ],
  },
  { b: 149, kind: "draw", note: "In a Sasanian hall a small boy-king (Yazdegerd III) stands among worried nobles and a priest; chip 632 · YAZDEGERD III · ABOUT 8 YEARS OLD; THE SAME YEAR · THE PROPHET MUHAMMAD DIES IN MEDINA; host", draw: boyKing },
  {
    b: 151,
    kind: "terrain",
    note: "3D map: al-Qadisiyyah on the edge of southern Iraq (crossed swords); then Ctesiphon falls; the road into Mesopotamia opens; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 44.0, lat: 31.5, dist: 1700, pitch: 58 },
      { at: 1, lon: 44.6, lat: 32.8, dist: 1500, pitch: 60 },
    ],
    date: "c. 636 – 637",
    host: "r",
    mood: "grumpy",
    layers: [
      { city: PL.qadisiyyah, text: "AL-QADISIYYAH", t: wf(151, "al-Qadisiyyah") - 0.2 },
      { label: [42.6, 29.9], text: "WAR ELEPHANTS · A DUST STORM · DAYS OF FIGHTING", size: 24, color: P.goldLight, t: wf(152, "dust") - 0.4 },
      { label: [42.6, 31.0], text: "ROSTAM FARROKHZAD KILLED", size: 26, color: P.goldLight, t: wf(153, "Rostam") - 0.2 },
      { route: [PL.qadisiyyah, [44.5, 32.4], PL.ctesiphon], color: "#2a7a4a", t: wf(153, "road") - 0.3, dur: 1.4, w: 8 },
      { city: PL.ctesiphon, text: "CTESIPHON", capital: true, t: wf(153, "road") - 0.3 },
    ],
  },
  { b: 154, kind: "draw", note: "Archive: old photograph of the great arch of Ctesiphon (PD), framed; host; THE SASANIAN CAPITAL FALLS · c. 637", draw: ctesiphonPhoto, sfx: [[0.02, "archive"]] },
  { b: 155, kind: "draw", note: "Ctesiphon's great hall: a jewelled silk carpet is cut into pieces that drift apart; Arab warriors share the booty; A SILK 'SPRING GARDEN' CARPET (THE STORY GOES) · CUT INTO PIECES AS BOOTY", draw: carpet },
  {
    b: 156,
    kind: "terrain",
    note: "3D map: Yazdegerd flees up onto the plateau; NAHAVAND 642 — THE VICTORY OF VICTORIES; then his long drift east towards Merv (and envoys to Tang China); host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 47.5, lat: 34.0, dist: 1900, pitch: 58 },
      { at: 1, lon: 56.0, lat: 35.5, dist: 3600, pitch: 56 },
    ],
    date: "642 – 651",
    host: "r",
    mood: "grumpy",
    layers: [
      { pin: PL.nahavand, title: "NAHAVAND · 642", sub: "'the Victory of Victories'", t: wf(157, "Nahavand") - 0.2 },
      { route: [PL.nahavand, [51.4, 35.6], [55.0, 36.4], [58.8, 36.2], PL.merv], color: P.crimson, t: wf(159, "drifted") - 0.4, dur: 3.0, w: 7, dash: true },
      { city: PL.merv, text: "MERV", t: wf(159, "province") },
      { label: [66.5, 40.5], text: "→ ENVOYS TO TANG CHINA", size: 24, color: P.goldLight, t: wf(159, "Tang") - 0.2 },
    ],
  },
  { b: 160, kind: "draw", note: "Night near Merv, 651: a lonely watermill turns; the last king of kings walks to it alone; KILLED BY A MILLER · ACCORDING TO TRADITION; 1,000+ YEARS OF PRE-ISLAMIC IRANIAN EMPIRE · ENDED", draw: mill },
  { b: 162, kind: "close", note: "Host close-up: ONE OF HISTORY'S GREAT PUZZLES", heading: "ONE OF HISTORY'S GREAT PUZZLES", mood: "surprised" },
  { b: 163, kind: "draw", note: "CONQUERED BY THE CALIPHS: rows pop in — EGYPT COPTIC → ARABIC · SYRIA/IRAQ ARAMAIC → ARABIC · NORTH AFRICA → ARABIC · IRAN PERSIAN → PERSIAN (highlighted); BECAME MUSLIM SLOWLY · OVER ABOUT 3 CENTURIES; host", draw: switched, sfx: [[0.15, "card"], [0.35, "card"], [0.55, "card"], [0.8, "card"]] },
  { b: 169, kind: "card", note: "Host card: icons list — GEOGRAPHY · PAPERWORK · DISTANCE", title: "NOT MAGIC. THREE REASONS", host: "r", mood: "smug", body: { list: ["GEOGRAPHY", "PAPERWORK", "DISTANCE"] } },
  {
    b: 171,
    kind: "terrain",
    note: "3D map: the wall of the Zagros between the plateau and the lowlands; the caliphs far away in Damascus; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 42.0, lat: 34.0, dist: 3600, pitch: 54 },
      { at: 1, lon: 46.0, lat: 34.0, dist: 2600, pitch: 60 },
    ],
    date: "after 651",
    host: "r",
    mood: "smug",
    layers: [
      { city: PL.damascus, text: "DAMASCUS · THE CALIPHS", capital: true, t: wf(171, "Damascus") - 0.3 },
      { label: [47.5, 33.5], text: "ZAGROS · A WALL OF MOUNTAINS", size: 32, t: wf(171, "wall") - 0.3 },
      { label: [55.5, 32.0], text: "THE PLATEAU", size: 36, color: P.goldLight, t: wf(171, "plateau") - 0.2 },
    ],
  },
  { b: 172, kind: "draw", note: "A Sasanian scribe (dabir) at a desk of tax rolls; a puzzled Arab governor gestures at him; TAXES · IRRIGATION · NEED THE OLD SCRIBES · THE DABIRS", draw: dabirs },
];

void Ledger;
