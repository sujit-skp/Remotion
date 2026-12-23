// Part 7 (15:00–17:30) = Selim's inheritance, Suleiman: Belgrade, Rhodes, Mohacs, Hungary split, Vienna 1529, the range
// limit, the poet, the laws, Sinan, Hurrem, Ibrahim, Mustafa (chapter 8 "The Lawgiver" opens at 15:13).
// Archive: Nakkas Osman's Suleiman, a Mohacs battle map, Suleiman's tughra, Sinan's tomb, the Suleymaniye.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import {
  Cannon, Chip, CityWall, Cloud, Fig, Hills, Lake, Narrator, Ox, Paving, Photo, RoundFort, Ship, Sky, Stage, Tag, Tent, INK,
  lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b179: Suleiman (Nakkas Osman portrait)
const suleimanMini = (c: Ctx) => (
  <Photo c={c} img="suleiman_mini.jpg" cap="SULEIMAN I" sub="Nakkas Osman, 1500s · Topkapi Palace Museum · public domain" w={640} h={880} x={780} focus={[0.5, 0.4]} zoom={1.12} mood="happy">
    <Tag x={780} y={1050} text="IN EUROPE: 'THE MAGNIFICENT'" o={ramp(c.abs, wf(179, "Magnificent") - 0.3)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b184: Rhodes 1522 — the knights sail away with honour
const rhodes = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Chip text="RHODES · 1522" o={ramp(c.abs, wf(184, "1522") - 0.2)} />
      <Tag x={1240} y={160} text="THE KNIGHTS SAIL AWAY · WITH HONOUR" o={ramp(c.abs, wf(184, "honor") - 0.6)} size={28} />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={420} y={200} s={0.9} />
      <RoundFort x={520} y={760} s={0.75} c="#d8c4a0" />
      <rect x={-60} y={760} width={2040} height={380} fill="#3f7fc0" stroke={INK} strokeWidth={4} />
      {(() => {
        const sx = lerp(1050, 1700, ramp(c.abs, wf(184, "sail") - 0.5, 4));
        return (
          <>
            <Fig x={sx - 70} y={940 - 48 + Math.sin(s * 2) * 6} scale={0.3} {...look("hospitaller")} rightArm={osc(s, 2, 90, 140)} />
            <Ship x={sx} y={940} s={0.55} sec={s} flag="#fbfaf6" sail="#c8302a" />
          </>
        );
      })()}
      <g transform="translate(160 700)"><Fig x={0} y={0} scale={0.36} {...look("janissary")} rightArm={osc(s, 2, 40, 70)} /></g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b185: Mohacs (19th-century battle map)
const mohacsMap = (c: Ctx) => (
  <Photo c={c} img="mohacs_mini.png" cap="MOHACS · 29 AUGUST 1526" sub="19th-century battle map, after Ignác Fessler · public domain" w={760} h={880} x={780} focus={[0.6, 0.4]} zoom={1.2} mood="surprised">
    <Tag x={780} y={1050} text="THE HUNGARIAN ARMY DESTROYED IN HOURS" o={ramp(c.abs, wf(185, "destroyed") - 0.3)} size={24} />
  </Photo>
);

// ---------------------------------------------------------------- b189: rain, mud, a late season
const mud = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<>
      <Chip text="VIENNA · 1529" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1240} y={160} text="RAIN · MUD · A LATE SEASON" o={ramp(c.abs, wf(189, "rain") - 0.3)} size={30} />
      <Tag x={1240} y={230} text="THE WALLS HELD" o={ramp(c.abs, wf(189, "walls") - 0.3)} size={28} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#6a7486" />
      {Array.from({ length: 60 }, (_, i) => {
        const x = (i * 131) % 1980;
        const y = ((i * 97 + s * 900) % 1100) - 60;
        return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 46} stroke="#cfe0f0" strokeWidth={3} opacity={0.6} />;
      })}
      <CityWall x={1500} y={860} w={800} h={280} c="#a8a08a" gate />
      <rect x={-60} y={860} width={2040} height={280} fill="#6a5440" stroke={INK} strokeWidth={5} />
      <Cannon x={600} y={980} s={0.8} big />
      <Ox x={1000} y={990} s={0.55} gait={s * 2} />
      <Fig x={300} y={1012} scale={0.5} {...look("janissary")} lean={20} leftArm={110} rightArm={110} holdR="none" mood="worried" />
      <Fig x={1240} y={1015} scale={0.5} {...look("ghazi")} facing={-1} lean={20} holdR="pole" rightArm={60} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b192: the poet Muhibbi
const poet = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 640]} over={<Tag x={1240} y={160} text="PEN NAME 'MUHIBBI' · THE AFFECTIONATE ONE" o={ramp(c.abs, wf(192, "Muhibbi") - 0.3)} size={28} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#efe0bd" />
      <rect x={-60} y={880} width={2040} height={300} fill="#c9a070" stroke={INK} strokeWidth={5} />
      <rect x={700} y={800} width={520} height={80} fill="#7a5232" stroke={INK} strokeWidth={5} />
      <rect x={800} y={760} width={240} height={44} fill="#f7ecd2" stroke={INK} strokeWidth={3} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${820} ${772 + i * 10} q 40 -6 80 0 t 80 0`} fill="none" stroke="#3a2a6a" strokeWidth={2} opacity={ramp(c.abs, c.from + 0.6 + i * 0.6)} />)}
      <Fig x={620} y={1010} scale={0.62} {...look("suleiman")} holdR="brush" rightArm={osc(s, 1.4, 70, 95)} lean={10} nod={8} mood="happy" />
      {[0, 1, 2].map((i) => {
        const k = ((s * 0.4 + i * 0.33) % 1);
        return <path key={i} d="M 0 8 C -20 -10 -10 -28 0 -14 C 10 -28 20 -10 0 8 Z" transform={`translate(${1100 + i * 90} ${700 - k * 260}) scale(${1.2 + k})`} fill={P.crimson} opacity={1 - k} />;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b193: the laws (Suleiman's tughra)
const tughra = (c: Ctx) => (
  <Photo c={c} img="suleiman_tughra.jpg" cap="SULEIMAN'S TUGHRA · HIS IMPERIAL MONOGRAM" sub="Commons, public domain" w={1060} h={720} x={800} focus={[0.6, 0.5]} zoom={1.1} mood="smug">
    <Tag x={800} y={1046} text="LAWS FOR EVERYTHING · FROM TAXES TO MARKET PRICES" o={ramp(c.abs, wf(193, "taxes") - 0.3)} size={22} />
  </Photo>
);

// ---------------------------------------------------------------- b194: Sinan (his tomb) → the Suleymaniye
const sinanTomb = (c: Ctx) => (
  <Photo c={c} img="sinan_bust.jpg" cap="THE TOMB OF MIMAR SINAN · ISTANBUL" sub="Photo: Arild Vågen, CC BY-SA 3.0" w={1000} h={660} x={800} focus={[0.4, 0.5]} zoom={1.1} mood="happy">
    <Tag x={800} y={1046} text="HUNDREDS OF BUILDINGS · ABOUT FIFTY YEARS" o={ramp(c.abs, wf(194, "hundreds") - 0.3)} size={24} />
  </Photo>
);
const suleymaniye = (c: Ctx) => (
  <Photo c={c} img="suleymaniye.jpg" cap="THE SULEYMANIYE MOSQUE · ISTANBUL" sub="Photo: Jakub Hałun, CC BY 4.0" w={680} h={880} x={780} focus={[0.5, 0.35]} zoom={1.15} mood="happy">
    <Tag x={780} y={1050} text="STILL CROWNING ONE OF ISTANBUL'S HILLS" o={ramp(c.abs, wf(194, "crowns") - 0.3)} size={24} />
  </Photo>
);

// ---------------------------------------------------------------- b197–b198: Hurrem — freed and married
const hurrem = (c: Ctx) => {
  const s = c.sec;
  const wed = wf(198, "married");
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<>
      <Tag x={960} y={140} text="HURREM · EUROPE CALLED HER ROXELANA" o={ramp(c.abs, wf(197, "Hurrem") - 0.3)} size={30} />
      <Tag x={960} y={210} text="FREED — AND MARRIED" o={ramp(c.abs, wf(198, "freed") - 0.3)} size={28} dark={false} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#f2dcc4" />
      <path d="M 560 880 L 560 360 Q 960 160 1360 360 L 1360 880" fill="#e8c8a8" stroke={INK} strokeWidth={6} />
      <rect x={-60} y={880} width={2040} height={300} fill="#b8573e" stroke={INK} strokeWidth={5} />
      <Fig x={780} y={1010} scale={0.62} {...look("suleiman")} holdR="none" rightArm={c.abs > wed ? 80 : osc(s, 2, 40, 60)} mood="happy" />
      <Fig x={1140} y={1012} scale={0.6} {...look("hurrem")} facing={-1} leftArm={c.abs > wed ? 80 : osc(s, 2, 30, 50)} mood="happy" />
      {c.abs > wed && <path d="M 960 760 C 930 730 940 700 960 720 C 980 700 990 730 960 760 Z" fill={P.crimson} transform={`scale(${popIn(c.abs, wed)})`} style={{ transformOrigin: "960px 740px" }} />}
    </Stage>
  );
};

// ---------------------------------------------------------------- b200: 1536 — Ibrahim Pasha executed (an empty seat)
const ibrahimGone = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.08} focus={[960, 680]} over={<Tag x={960} y={150} text="1536 · IBRAHIM PASHA EXECUTED" o={ramp(c.abs, wf(200, "executed") - 0.3)} size={32} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#2a2430" />
    <circle cx={960} cy={700} r={420} fill="#ffcf6a" opacity={0.12} />
    <rect x={-60} y={880} width={2040} height={300} fill="#3a2a2a" stroke={INK} strokeWidth={5} />
    <rect x={820} y={760} width={280} height={120} rx={14} fill="#2f6a4a" stroke={INK} strokeWidth={5} />
    <path d="M 880 760 Q 880 690 960 690 Q 1040 690 1040 760 Z" fill="#f6f2e6" stroke={INK} strokeWidth={4} />
    <Fig x={480} y={1012} scale={0.55} {...look("suleiman")} facing={1} nod={10} holdR="none" leftArm={20} rightArm={20} mood="worried" />
  </Stage>
);

// ---------------------------------------------------------------- b201: 1553 — Prince Mustafa killed in the royal tent
const mustafaTent = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<>
    <Tag x={960} y={150} text="1553 · PRINCE MUSTAFA KILLED IN THE ROYAL TENT" o={ramp(c.abs, wf(201, "strangled") - 0.4)} size={28} />
  </>}>
    <Sky id="cxNight" />
    <Hills y={900} c="#3a4a3a" c2="#2f3f2f" />
    <Tent x={960} y={900} s={1.1} glow={0.6} />
    <Fig x={1500} y={1012} scale={0.5} {...look("janissary")} facing={-1} rightArm={15} mood="worried" />
    <Fig x={420} y={1012} scale={0.55} {...look("mustafa")} facing={1} ghost="#ffe7a0" />
  </Stage>
);

export const p7: Shot[] = [
  { b: 177, kind: "card", note: "Host card: icons A TREASURY OF GOLD · AN UNBEATEN ARMY · DANUBE TO NILE", title: "SELIM'S INHERITANCE", host: "r", mood: "smug", body: { icons: [["coin", "A TREASURY OF GOLD"], ["sword", "AN UNBEATEN ARMY"], ["globe", "DANUBE TO NILE"]] } },
  { b: 178, kind: "close", note: "Host close-up: TO THE HIGHEST POINT", heading: "TO THE HIGHEST POINT", mood: "happy" },
  { b: 179, kind: "draw", note: "Archive: Nakkas Osman's portrait of Suleiman I (PD), framed; host; IN EUROPE: 'THE MAGNIFICENT'", draw: suleimanMini, sfx: [[0.02, "archive"]] },
  { b: 180, kind: "card", note: "Host card: KANUNI — 'the Lawgiver'", title: "AT HOME", host: "r", mood: "happy", body: { num: "KANUNI", caption: "'the Lawgiver'", still: true } },
  { b: 181, kind: "card", note: "Host card: 46 YEARS — the longest reign of any sultan", title: "THE LONGEST REIGN", host: "r", mood: "surprised", body: { num: "46 YEARS", caption: "longer than any other sultan" } },
  {
    b: 182,
    kind: "terrain",
    note: "3D map: a red arrow north up the Danube to Belgrade; BELGRADE · 1521; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 22.0, lat: 43.0, dist: 1100, pitch: 58 },
      { at: 1, lon: 20.8, lat: 44.3, dist: 950, pitch: 62 },
    ],
    date: "1521",
    host: "r",
    mood: "happy",
    layers: [
      { route: [[22.5, 42.5], [21.6, 43.6], [20.5, 44.75]], color: P.crimson, dash: false, w: 11, at: 0.15, dur: 1.4 },
      { pin: PL.belgrade, title: "BELGRADE", sub: "the key fortress on the Danube · 1521", t: wf(183, "Belgrade") - 0.2 },
    ],
  },
  { b: 184, kind: "draw", note: "Rhodes 1522: a round-towered fortress on the shore; a Knight of Saint John walks to a ship that sails away; a Janissary watches; RHODES · 1522 / THE KNIGHTS SAIL AWAY · WITH HONOUR", draw: rhodes },
  { b: 185, kind: "draw", note: "Archive: 19th-century battle map of Mohacs, 1526 (PD), framed; host; THE HUNGARIAN ARMY DESTROYED IN HOURS", draw: mohacsMap, sfx: [[0.02, "archive"]] },
  { b: 186, kind: "text", note: "Text card (grave): King Louis II drowned in a stream as he fled.", lines: ["Mohacs, 1526", "The young King Louis the Second drowned in a stream as he fled."] },
  {
    b: 187,
    kind: "terrain",
    note: "3D map of Hungary: a dashed line splits it — HABSBURG north-west, OTTOMAN south-east; 150 YEARS OF WAR; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 19.5, lat: 46.0, dist: 1050, pitch: 58 },
      { at: 1, lon: 19.2, lat: 46.8, dist: 950, pitch: 62 },
    ],
    date: "1526 →",
    host: "r",
    mood: "grumpy",
    layers: [
      { route: [[15.8, 45.6], [17.5, 46.5], [19.0, 47.6], [20.5, 48.0], [22.5, 48.2]], color: "#ffffff", w: 7, t: wf(187, "Habsburgs") - 0.6, dur: 1.2 },
      { label: [17.0, 47.9], text: "HABSBURG", size: 40, t: wf(187, "Habsburgs") - 0.2 },
      { label: [20.2, 46.4], text: "OTTOMAN", size: 40, t: wf(187, "Ottomans") - 0.2 },
      { label: [19.0, 45.4], text: "150 YEARS OF WAR", size: 30, small: true, t: wf(187, "hundred") - 0.2 },
    ],
  },
  {
    b: 188,
    kind: "terrain",
    note: "3D map: a red arrow up the Danube from Buda to Vienna; VIENNA · 1529; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 18.5, lat: 46.6, dist: 900, pitch: 60 },
      { at: 1, lon: 17.2, lat: 47.6, dist: 820, pitch: 62 },
    ],
    date: "1529",
    host: "r",
    mood: "surprised",
    layers: [
      { route: [[20.4, 44.8], [19.0, 46.2], [19.05, 47.5], [16.5, 48.2]], color: P.crimson, dash: false, w: 11, at: 0.05, dur: 1.6 },
      { pin: PL.vienna, title: "VIENNA", sub: "the Habsburg capital · 1529", t: wf(188, "Vienna") - 0.2 },
    ],
  },
  { b: 189, kind: "draw", note: "Vienna 1529 in pouring rain: a great gun sinks in mud, an ox strains, soldiers struggle; the walls stand; RAIN · MUD · A LATE SEASON / THE WALLS HELD", draw: mud },
  { b: 190, kind: "close", note: "Host close-up: IN OCTOBER, HE TURNED BACK", heading: "IN OCTOBER, HE TURNED BACK", mood: "grumpy" },
  { b: 191, kind: "card", note: "Host card list: A RANGE LIMIT — march out each spring · a few months to fight · home before winter", title: "A RANGE LIMIT", host: "r", mood: "smug", body: { list: ["March out from Istanbul each spring", "A few months to fight", "Back before winter"] } },
  { b: 192, kind: "draw", note: "Suleiman writes poems with a brush at a low desk; little red hearts float up; PEN NAME 'MUHIBBI' · THE AFFECTIONATE ONE", draw: poet },
  { b: 193, kind: "draw", note: "Archive: Suleiman's tughra (PD), framed; host; LAWS FOR EVERYTHING · FROM TAXES TO MARKET PRICES", draw: tughra, sfx: [[0.02, "archive"]] },
  { b: 194, kind: "draw", note: "Archive: the tomb of Mimar Sinan in Istanbul (CC BY-SA), framed; host; HUNDREDS OF BUILDINGS · ABOUT FIFTY YEARS", draw: sinanTomb, sfx: [[0.02, "archive"]] },
  { b: 194, w: 16, kind: "draw", note: "Archive: the Suleymaniye Mosque on its hill (CC BY), framed; host; STILL CROWNING ONE OF ISTANBUL'S HILLS", draw: suleymaniye, sfx: [[0.02, "archive"]] },
  { b: 195, kind: "close", note: "Host close-up: SOMETHING NEW IN THE PALACE", heading: "SOMETHING NEW IN THE PALACE", mood: "surprised" },
  {
    b: 196,
    kind: "terrain",
    note: "3D map: Ruthenia (today Ukraine) labelled; a dashed route of captives south to the Crimea and across the Black Sea to Istanbul; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 29.0, lat: 45.5, dist: 1600, pitch: 58 },
      { at: 1, lon: 28.5, lat: 44.5, dist: 1500, pitch: 60 },
    ],
    date: "EARLY 1500s",
    host: "r",
    mood: "surprised",
    layers: [
      { label: [25.5, 49.4], text: "RUTHENIA (TODAY UKRAINE)", size: 36, t: wf(196, "Ruthenia") - 0.2 },
      { route: [[25.0, 49.0], [30.0, 47.0], [33.8, 45.0], [31.0, 42.8], [29.0, 41.05]], color: P.gold, t: wf(196, "captured") - 0.4, dur: 1.6 },
      { city: PL.istanbul, text: "ISTANBUL", capital: true, at: 0.05 },
    ],
  },
  { b: 197, kind: "draw", note: "In a palace hall Suleiman and Hurrem face each other; a heart pops on 'married'; HURREM · EUROPE CALLED HER ROXELANA / FREED — AND MARRIED; host", draw: hurrem },
  { b: 199, kind: "close", note: "Host close-up: A PALACE IS NOT A LOVE STORY", heading: "A PALACE IS NOT A LOVE STORY", mood: "grumpy" },
  { b: 200, kind: "draw", note: "Night: the grand vizier's green seat stands empty, his white turban left on it; Suleiman lowers his head; 1536 · IBRAHIM PASHA EXECUTED", draw: ibrahimGone },
  { b: 201, kind: "draw", note: "Night: the red royal tent glows; a Janissary guard stands uneasy; the faint ghost of Prince Mustafa; 1553 · PRINCE MUSTAFA KILLED IN THE ROYAL TENT", draw: mustafaTent },
];

void Lake; void Paving;
