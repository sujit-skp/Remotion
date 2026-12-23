// Part 9 (20:00–22:30) = end of chapter 4 (Takht-e Jamshid, the tomb as the Mother of Solomon, who remembered Cyrus, the
// comment question) + chapter 5 "The Scribes Who Outlived the Swords" opening (Ghaznavids, Seljuks, the saddle
// problem) (b194–b216). Host in about half the shots.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import {
  Chip, Cloud, Cylinder, CyrusTomb, DigMound, Fig, Horse, Ledger, Narrator, OpenBook, Plain, Sheep, Sky, Stage, Tag, INK, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b194: Persepolis renamed — the Throne of Jamshid, lifted by demons
const jamshid = (c: Ctx) => {
  const s = c.sec;
  const lift = ramp(c.abs, wf(194, "lifted") - 0.4, 1.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Chip text="PERSEPOLIS → TAKHT-E JAMSHID" o={ramp(c.abs, wf(194, "Takht-e") - 0.3)} />
      <Tag x={1500} y={170} text="'THE THRONE OF JAMSHID'" o={ramp(c.abs, wf(194, "mythical") - 0.3)} size={26} />
    </>}>
      <Sky id="cxDusk" />
      <rect x={-60} y={780} width={2040} height={360} fill="#c9a876" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 7 }).map((_, i) => (
        <g key={i}>
          <rect x={260 + i * 210} y={420 + (i % 3) * 60} width={46} height={360 - (i % 3) * 60} fill="#e4d5b4" stroke={INK} strokeWidth={4} />
          <rect x={246 + i * 210} y={400 + (i % 3) * 60} width={74} height={28} fill="#d8c49a" stroke={INK} strokeWidth={4} />
        </g>
      ))}
      {/* the legend: a throne carried into the sky by two demons */}
      <g transform={`translate(0 ${-lift * 260})`} opacity={0.25 + lift * 0.75}>
        <g opacity={0.7}>
          <Fig x={820} y={780} scale={0.5} {...look("rostam")} ghost="#c9b8f2" />
          <Fig x={1140} y={780} scale={0.5} {...look("rostam")} ghost="#c9b8f2" />
        </g>
        <rect x={880} y={560} width={200} height={40} rx={8} fill={P.gold} stroke={INK} strokeWidth={5} />
        <rect x={900} y={460} width={30} height={100} fill={P.gold} stroke={INK} strokeWidth={4} />
        <rect x={1030} y={460} width={30} height={100} fill={P.gold} stroke={INK} strokeWidth={4} />
        <Fig x={980} y={600} scale={0.42} {...look("ardashir")} pose="sit" facing={1} rightArm={osc(s, 2, 90, 120)} mood="happy" />
      </g>
      <Tag x={980} y={1040} text="LIFTED INTO THE SKY BY DEMONS (THE POEM)" o={lift} size={26} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b197–b199: the tomb in plain sight — the Mother of Solomon
const shrine = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[760, 640]} over={<>
      <Chip text="PASARGADAE · MEDIEVAL" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1350} y={160} text="COLUMNS FROM HIS OWN PALACES" o={ramp(c.abs, wf(198, "columns") - 0.3)} size={26} />
      <Tag x={1350} y={240} text="A SMALL MOSQUE · 'THE MOTHER OF SOLOMON'" o={ramp(c.abs, wf(198, "mosque") - 0.3)} size={24} />
      <Tag x={760} y={1040} text="A PIOUS MISTAKE THAT PROBABLY SAVED IT" o={ramp(c.abs, wf(199, "mistake") - 0.3)} size={28} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={1500} y={220} s={0.8} />
      <Plain y={860} c="#d6c08a" />
      <CyrusTomb x={700} y={880} s={0.85} cols={ramp(c.abs, wf(198, "columns") - 0.5, 0.8)} />
      <Fig x={1150} y={1010} scale={0.58} {...look("shepherd")} facing={-1} pose="kneel" leftArm={100} rightArm={100} nod={osc(s, 3, 0, 8)} />
      <Sheep x={1350} y={1040} s={0.6} sec={s} facing={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b200: far to the west, the barrel in the dark
const darkBarrel = (c: Ctx) => (
  <Stage c={c} z0={1.06} z1={1} focus={[960, 760]} over={<Chip text="BABYLON · UNDER THE SILT" o={ramp(c.abs, c.from + 0.2)} />}>
    <Sky id="cxNight" />
    <DigMound y={760} />
    <rect x={-60} y={760} width={2040} height={400} fill="#5a4630" opacity={0.85} />
    <Cylinder x={960} y={900} s={0.5} glow={0.35} />
    <Tag x={960} y={1040} text="ITS WORDS UNREAD" o={ramp(c.abs, wf(200, "unread") - 0.3)} size={30} />
  </Stage>
);

// ---------------------------------------------------------------- b201–b203: who remembered Cyrus in 1010? outsiders
const outsiders = (c: Ctx) => {
  const a = popIn(c.abs, wf(202, "Byzantine") - 0.1);
  const b = popIn(c.abs, wf(202, "Jewish") - 0.1);
  const shrink = ramp(c.abs, wf(203, "shrunk") - 0.3, 1.0);
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
      <Tag x={960} y={110} text="WHO REMEMBERED CYRUS IN 1010?" o={ramp(c.abs, c.from + 0.2)} size={32} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect width={1920} height={1080} fill="#f3e2b8" />
      {a > 0 && (
        <g transform={`translate(420 560) scale(${a}) translate(-420 -560)`}>
          <OpenBook x={420} y={560} s={0.6} c="#6a2a7a" />
          <text x={420} y={720} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={30} fill={INK}>BYZANTINE COPIES</text>
          <text x={420} y={760} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={26} fill="#6b5536">Herodotus · Xenophon</text>
        </g>
      )}
      {b > 0 && (
        <g transform={`translate(980 560) scale(${b}) translate(-980 -560)`}>
          <OpenBook x={980} y={560} s={0.6} c="#2a4a6a" />
          <text x={980} y={720} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={30} fill={INK}>THE BIBLE</text>
          <text x={980} y={760} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={26} fill="#6b5536">Ezra · Isaiah</text>
        </g>
      )}
      <g transform={`translate(1500 560) scale(${1 - shrink * 0.8}) translate(-1500 -560)`}>
        <Fig x={1500} y={760} scale={0.6} {...look("cyrus")} facing={-1} />
      </g>
      <text x={1500} y={880} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={28} fill={P.crimson} opacity={shrink}>IN IRAN: ALMOST NOTHING</text>
    </Stage>
  );
};

// ---------------------------------------------------------------- b204–b207: the comment question
const question = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.03} vig={false} over={<Narrator c={c} mood="smug" />}>
    <rect width={1920} height={1080} fill="#1f1a2a" />
    <rect x={220} y={200} width={1340} height={600} rx={26} fill="#fbf3dc" stroke={INK} strokeWidth={6} />
    <text x={890} y={300} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={42} fill={P.crimson}>YOUR TURN</text>
    <text x={890} y={420} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontWeight={700} fontSize={42} fill={INK} opacity={ramp(c.abs, wf(205, "How") - 0.3)}>Iran kept its language and its epic…</text>
    <text x={890} y={490} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontWeight={700} fontSize={42} fill={INK} opacity={ramp(c.abs, wf(205, "losing") - 0.3)}>but lost its most famous king. How?</text>
    <text x={890} y={600} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontWeight={700} fontSize={42} fill="#2a55b8" opacity={ramp(c.abs, wf(206, "losing") - 0.3)}>Did losing Cyrus help Iran reinvent itself?</text>
    <text x={890} y={730} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={34} fill="#6b5536" opacity={ramp(c.abs, wf(207, "comments") - 0.4)}>TELL ME IN THE COMMENTS</text>
  </Stage>
);

// ---------------------------------------------------------------- b210: the ledger, 1010–1501
const ledgerTurks = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.03} vig={false} over={<Narrator c={c} mood="surprised" />}>
    <rect width={1920} height={1080} fill="#2a2a3a" />
    <rect x={0} y={760} width={1920} height={320} fill="#3a3448" />
    <Ledger x={900} y={230} s={1} era="1010 – 1501" vals={[ramp(c.abs, wf(211, "not") - 0.3) > 0.5 ? "NOT PERSIANS" : "? ? ?", "NEW PERSIAN", "STILL FORGOTTEN"]} on={[1, 1, 1]} hi={0} />
  </Stage>
);

// ---------------------------------------------------------------- b214–b216: you can't audit silk duties from the saddle
const saddle = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 620]} over={<>
      <Tag x={560} y={150} text="CONQUER FROM THE SADDLE · YES" o={ramp(c.abs, wf(215, "conquer") - 0.3)} size={28} />
      <Tag x={1360} y={150} text="GRAIN TAXES · WATER CHANNELS · SILK DUTIES · NO" o={ramp(c.abs, wf(216, "grain") - 0.3)} size={24} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <Plain y={880} c="#dcc58c" />
      {/* a city gate behind */}
      <g transform="translate(1300 880)">
        <rect x={-260} y={-300} width={520} height={300} fill="#d8c49a" stroke={INK} strokeWidth={5} />
        <path d="M -80 0 L -80 -170 Q 0 -250 80 -170 L 80 0 Z" fill="#3a2a1e" stroke={INK} strokeWidth={5} />
      </g>
      <Horse x={720} y={1000} s={0.85} c="#8a5a2a" facing={1} gait={osc(s, 2, 0, 1)} />
      <Fig x={710} y={790} scale={0.6} {...look("seljuk")} pose="sit" facing={1} holdR="papers" rightArm={osc(s, 1.6, 70, 110)} mood={ramp(c.abs, wf(216, "cannot") - 0.3) > 0.5 ? "worried" : "smug"} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={lerp(620, 520 + i * 80, ramp(c.abs, wf(216, "audit") - 0.3, 1.2))} y={lerp(700, 980, ramp(c.abs, wf(216, "audit") - 0.3, 1.2))} width={70} height={50} rx={6} fill="#fbf3dc" stroke={INK} strokeWidth={3} transform={`rotate(${i * 25 - 20} ${560 + i * 80} 900)`} />
      ))}
    </Stage>
  );
};

export const p9: Shot[] = [
  { b: 194, kind: "draw", note: "Dusk over the ruined columns of Persepolis; the legend appears: a golden throne with a king lifted into the sky by two ghostly demons; chip PERSEPOLIS → TAKHT-E JAMSHID; 'THE THRONE OF JAMSHID' · A MYTHICAL KING; LIFTED INTO THE SKY BY DEMONS (THE POEM)", draw: jamshid },
  { b: 195, kind: "card", note: "Host card: chain SASANIAN CHRONICLES (already without Cyrus) → THE SHAHNAMEH → CYRUS SEALED OUT", title: "SAVED THE LANGUAGE · LOST THE KING", host: "r", mood: "grumpy", body: { chain: ["SASANIAN CHRONICLES", "THE SHAHNAMEH", "CYRUS SEALED OUT"] } },
  { b: 197, kind: "draw", note: "Pasargadae, medieval: columns from Cyrus's palaces rise around the tomb; a shepherd kneels in prayer before it, a sheep nearby; COLUMNS FROM HIS OWN PALACES · A SMALL MOSQUE · 'THE MOTHER OF SOLOMON' · A PIOUS MISTAKE THAT PROBABLY SAVED IT; host", draw: shrine },
  { b: 200, kind: "draw", note: "Night at Babylon: under the mound and its silt, the clay barrel lies faintly glowing in the dark; chip BABYLON · UNDER THE SILT; ITS WORDS UNREAD", draw: darkBarrel },
  { b: 201, kind: "draw", note: "WHO REMEMBERED CYRUS IN 1010?: BYZANTINE COPIES (Herodotus · Xenophon) and THE BIBLE (Ezra · Isaiah) pop in; a Cyrus figure shrinks — IN IRAN: ALMOST NOTHING; host", draw: outsiders, sfx: [[0.25, "card"], [0.5, "card"]] },
  { b: 204, kind: "draw", note: "YOUR TURN card: Iran kept its language and its epic… but lost its most famous king. How? · Did losing Cyrus help Iran reinvent itself? · TELL ME IN THE COMMENTS; host", draw: question },
  {
    b: 208,
    kind: "terrain",
    note: "3D map: from the steppes of Central Asia, waves of arrows pour onto the Iranian plateau; THE STEPPE; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 60.0, lat: 40.0, dist: 3400, pitch: 56 },
      { at: 1, lon: 55.0, lat: 35.5, dist: 3600, pitch: 56 },
    ],
    date: "after 1010",
    host: "r",
    mood: "grumpy",
    layers: [
      { label: [63.0, 43.5], text: "THE STEPPE", size: 44, t: wf(208, "steppes") - 0.2 },
      { route: [[64.0, 43.0], [60.0, 39.5], [56.0, 36.0]], color: P.crimson, t: wf(208, "wave") - 0.3, dur: 1.4, w: 9 },
      { route: [[68.0, 41.5], [63.0, 37.5], [58.0, 34.5]], color: P.crimson, t: wf(208, "wave") + 0.4, dur: 1.4, w: 9 },
      { route: [[59.0, 44.0], [55.5, 40.0], [52.0, 36.5]], color: P.crimson, t: wf(208, "conquerors") - 0.2, dur: 1.4, w: 9 },
    ],
  },
  { b: 210, kind: "draw", note: "THE LEDGER · 1010–1501: ? ? ? → NOT PERSIANS (highlighted) / NEW PERSIAN / STILL FORGOTTEN; host", draw: ledgerTurks, sfx: [[0.1, "card"], [0.7, "card"]] },
  {
    b: 212,
    kind: "terrain",
    note: "3D map: the Ghaznavids (Mahmud of Ghazni) in the east; then the Seljuks sweep across Iran in the 1040s, take Baghdad and reach Anatolia; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 62.0, lat: 34.0, dist: 3200, pitch: 56 },
      { at: 1, lon: 48.0, lat: 36.0, dist: 4600, pitch: 54 },
    ],
    date: "c. 1000 – 1090",
    host: "r",
    mood: "smug",
    layers: [
      { city: [68.42, 33.55], text: "GHAZNI · MAHMUD", capital: true, t: wf(212, "Ghaznavids") - 0.2 },
      { label: [55.0, 35.6], text: "FERDOWSI PAID LESS THAN PROMISED? (LEGEND)", size: 22, color: P.goldLight, t: wf(212, "legend") - 0.3 },
      { route: [[62.0, 38.0], [58.0, 36.5], [52.0, 35.5], [47.0, 34.5], PL.baghdad], color: "#2a55b8", t: wf(213, "Seljuks") - 0.2, dur: 2.4, w: 8 },
      { city: PL.baghdad, text: "BAGHDAD", t: wf(213, "Baghdad") - 0.2 },
      { route: [[44.0, 37.5], [39.0, 39.0], [33.0, 39.0]], color: "#2a55b8", t: wf(213, "Anatolia") - 0.6, dur: 1.4, w: 8 },
      { label: [34.0, 40.2], text: "ANATOLIA", size: 32, t: wf(213, "Anatolia") - 0.2 },
    ],
  },
  { b: 214, kind: "draw", note: "A Seljuk lord on horseback outside a city gate juggles tax papers that slip to the ground; CONQUER FROM THE SADDLE · YES / GRAIN TAXES · WATER CHANNELS · SILK DUTIES · NO; host", draw: saddle },
];

void Sheep;
