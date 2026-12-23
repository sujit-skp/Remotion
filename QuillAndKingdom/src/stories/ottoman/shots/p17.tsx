// Part 17 (40:00–42:30) = the map it left behind (the successor states, borders drawn by Britain and France, the Kurds,
// Mosul), Ataturk's new nation (the fez, the 1928 alphabet, new law codes, Hagia Sophia a museum in 1934), the
// Ottoman past at a distance, Ataturk's death in Dolmabahce (1938), the family's exile and return, Ertugrul Osman.
// Archive: a memorial bust of Ataturk in Kyrenia (CC BY-SA 4.0), Ataturk at the blackboard 1928 (PD), Hagia Sophia as a
// museum 2013 (CC BY-SA 3.0, reused from Part 1), Dolmabahce's gate (CC0, reused from Part 13).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { Chip, Fig, Narrator, Photo, Sky, Stage, Tag, WalkUp, INK, lerp, look, osc, popIn, ramp, wf } from "../draw";

// ---------------------------------------------------------------- b457: borders drawn by Britain and France
const drawingLines = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, c.from + 0.6, 4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Tag x={960} y={150} text="MANY BORDERS DRAWN BY BRITAIN AND FRANCE" o={ramp(c.abs, c.from + 0.3)} size={28} />
      <Tag x={960} y={220} text="OFTEN WITH LITTLE REGARD FOR WHO LIVED WHERE" o={ramp(c.abs, wf(457, "regard") - 0.4)} size={24} dark={false} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#d8c8a8" />
      <rect x={-60} y={880} width={2040} height={300} fill="#7a5a3a" stroke={INK} strokeWidth={5} />
      <rect x={560} y={700} width={800} height={34} fill="#5a3a22" stroke={INK} strokeWidth={5} />
      <rect x={590} y={734} width={22} height={150} fill="#5a3a22" />
      <rect x={1308} y={734} width={22} height={150} fill="#5a3a22" />
      <g transform="translate(960 620)">
        <rect x={-340} y={-90} width={680} height={170} fill="#f2e6c8" stroke={INK} strokeWidth={4} transform="skewX(-12)" />
        <path d="M -260 40 Q -160 -40 -40 10 Q 80 50 200 -20" fill="none" stroke="#8ab0d0" strokeWidth={8} />
        <line x1={-150} y1={-70} x2={lerp(-150, 60, k)} y2={lerp(-70, 60, k)} stroke={P.crimson} strokeWidth={6} />
        <line x1={20} y1={-80} x2={lerp(20, 250, k)} y2={lerp(-80, -60, k)} stroke="#2552c4" strokeWidth={6} />
      </g>
      <Fig x={420} y={1012} scale={0.56} {...look("diplomat")} holdR="brush" rightArm={osc(s, 1.6, 50, 70)} lean={10} mood="smug" />
      <Fig x={1500} y={1012} scale={0.56} {...look("diplomat")} coat="#2a3a6a" hair="western" facing={-1} holdR="brush" rightArm={osc(s, 1.4, 50, 70, 0.5)} lean={10} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b465–b466: schoolbooks — a story of decline
const classroom = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Tag x={960} y={150} text="FOR DECADES · THE OTTOMAN PAST KEPT AT A DISTANCE" o={ramp(c.abs, c.from + 0.3)} size={26} />
      <Tag x={960} y={220} text="SCHOOLBOOKS: THE LATE EMPIRE AS BACKWARD · A STORY OF DECLINE" o={ramp(c.abs, wf(466, "Schoolbooks") - 0.4)} size={22} dark={false} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#e8dcc0" />
      <rect x={-60} y={880} width={2040} height={300} fill="#a8805a" stroke={INK} strokeWidth={5} />
      <rect x={760} y={330} width={640} height={340} fill="#2f4a3a" stroke="#6a4426" strokeWidth={14} />
      <path d="M 820 400 L 960 440 L 1080 520 L 1200 600 L 1330 640" fill="none" stroke="#fbfaf6" strokeWidth={7} strokeDasharray={`${ramp(c.abs, c.from + 0.6, 2.5) * 700} 700`} />
      <text x={1080} y={420} textAnchor="middle" fontFamily="Cinzel" fontWeight={700} fontSize={40} fill="#fbfaf6" opacity={ramp(c.abs, wf(466, "decline") - 0.6)}>DECLINE</text>
      <Fig x={600} y={1012} scale={0.56} {...look("ataturk")} coat="#4a4a3a" hair="parted" hairColor="#3a2a1a" beard="moustache" holdR="cane" rightArm={osc(s, 1.4, 110, 130)} leftArm={30} mood="stern" />
      {[0, 1, 2].map((i) => <Fig key={i} x={1000 + i * 170} y={1012} scale={0.44} {...look("pupil")} facing={-1} holdR="book" rightArm={osc(s + i * 0.5, 1.8, 40, 70)} mood="calm" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b469: the family scatters
const scatter = (c: Ctx) => {
  const s = c.sec;
  const places: [string, string][] = [["FRANCE", "France"], ["EGYPT", "Egypt"], ["LEBANON", "Lebanon"], ["SYRIA", "Syria"], ["BRITAIN", "Britain"], ["THE USA", "United"]];
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<Tag x={960} y={150} text="THE FAMILY SCATTERED" o={ramp(c.abs, c.from + 0.3)} size={30} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#cfd8e2" />
      <rect x={-60} y={880} width={2040} height={300} fill="#8a8a92" stroke={INK} strokeWidth={5} />
      {places.map(([t, w], i) => {
        const k = popIn(c.abs, wf(469, w) - 0.2);
        const x = 260 + i * 280;
        return (
          <g key={t} transform={`translate(${x} ${560 + (i % 2) * 60}) scale(${k}) rotate(${osc(s + i, 2, -4, 4)})`}>
            <rect x={-110} y={-50} width={220} height={100} rx={14} fill="#f2e6c8" stroke={INK} strokeWidth={4} />
            <circle cx={-80} cy={0} r={10} fill="#cfd8e2" stroke={INK} strokeWidth={3} />
            <text x={14} y={12} textAnchor="middle" fontFamily="Cinzel" fontWeight={700} fontSize={28} fill={INK}>{t}</text>
          </g>
        );
      })}
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={lerp(300 + i * 360, 360 + i * 360, Math.min(1, s / 6))} y={1012} scale={0.44} {...look(i % 2 ? "armenianW" : "official")} coat={["#1f2433", "#4a3a5a", "#2a3a2a", "#5a3a4a"][i]} hat={i % 2 ? "scarf" : "fez"} hatColor={i % 2 ? "#3a3a4a" : P.crimson} walk={s * 3 + i} holdR="suitcase" rightArm={10} facing={i < 2 ? -1 : 1} mood="worried" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b472–b474: Ertugrul Osman in New York
const newYork = (c: Ctx) => {
  const s = c.sec;
  const ny = wf(473, "New");
  const inNY = c.abs > ny - 0.3;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      {!inNY && <Tag x={960} y={150} text="ERTUGRUL OSMAN · GRANDSON OF ABDUL HAMID II" o={ramp(c.abs, wf(472, "Ertugrul") - 0.4)} size={28} />}
      {!inNY && <Tag x={960} y={220} text="BORN IN AN ISTANBUL PALACE · 1912" o={ramp(c.abs, wf(472, "born") - 0.4)} size={24} dark={false} />}
      {inNY && <Chip text="NEW YORK" o={ramp(c.abs, ny - 0.2)} />}
      {inNY && <Tag x={760} y={150} text="MOST OF HIS LIFE IN NEW YORK" o={ramp(c.abs, ny - 0.2)} size={28} />}
      {inNY && <Tag x={760} y={220} text="60+ YEARS IN A RENT-CONTROLLED APARTMENT · PER THE NEW YORK TIMES" o={ramp(c.abs, wf(474, "rent-controlled") - 0.4)} size={20} dark={false} />}
    </>}>
      {!inNY ? (
        <>
          <Sky id="cxDay" />
          <g transform="translate(960 880)">
            <rect x={-520} y={-380} width={1040} height={380} fill="#f6efe2" stroke={INK} strokeWidth={5} />
            <rect x={-560} y={-420} width={1120} height={44} fill="#8f9cab" stroke={INK} strokeWidth={5} />
            {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-460 + i * 135} y={-320} width={70} height={150} rx={30} fill="#cfe6f2" stroke={INK} strokeWidth={4} />)}
          </g>
          <rect x={-60} y={880} width={2040} height={300} fill="#b8a888" stroke={INK} strokeWidth={5} />
          <Fig x={960} y={1012} scale={0.4} {...look("ertugrulOsman")} glasses={false} hairColor="#3a2a1a" holdR="none" rightArm={osc(s, 2, 120, 150)} leftArm={40} mood="happy" />
        </>
      ) : (
        <>
          <Sky id="cxDay" />
          <WalkUp x={1240} y={880} s={0.95} />
          <rect x={-60} y={880} width={2040} height={300} fill="#9a9aa2" stroke={INK} strokeWidth={5} />
          <Fig x={760} y={1012} scale={0.56} {...look("ertugrulOsman")} holdR="newspaper" rightArm={70} leftArm={osc(s, 1.6, 30, 50)} mood="calm" />
          <Fig x={560} y={1012} scale={0.52} {...look("armenianW")} coat="#6a4a6a" hat="none" hair="bun" hairColor="#c8c0b0" holdR="none" rightArm={osc(s, 1.4, 50, 80)} mood="happy" />
        </>
      )}
    </Stage>
  );
};

export const p17: Shot[] = [
  { b: 453, kind: "close", note: "Host close-up: IT LEFT A MAP", heading: "IT LEFT A MAP", mood: "smug" },
  {
    b: 454,
    kind: "terrain",
    note: "3D map, wide: the empire at its height in red; TODAY'S MAP · THE EMPIRE, CUT INTO PIECES; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 28.0, lat: 36.0, dist: 4200, pitch: 56 },
      { at: 1, lon: 30.0, lat: 34.5, dist: 3800, pitch: 58 },
    ],
    date: "today",
    host: "r",
    mood: "smug",
    layers: [
      { region: "e1683", fill: "rgba(220,59,51,0.4)", at: 0 },
      { label: [28.0, 47.5], text: "THE EMPIRE · CUT INTO PIECES", size: 40, t: wf(454, "pieces") - 0.5 },
    ],
  },
  {
    b: 455,
    kind: "terrain",
    note: "3D map of the Middle East and North Africa: names pop as spoken — IRAQ, SYRIA, LEBANON, JORDAN, ISRAEL & THE PALESTINIAN TERRITORIES, SAUDI ARABIA'S WEST COAST, EGYPT, LIBYA; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 32.0, lat: 29.5, dist: 3000, pitch: 58 },
      { at: 1, lon: 31.0, lat: 30.0, dist: 2850, pitch: 60 },
    ],
    date: "today",
    host: "r",
    mood: "smug",
    layers: [
      { region: "e1683", fill: "rgba(220,59,51,0.25)", at: 0 },
      { label: [44.0, 33.2], text: "IRAQ", size: 26, small: true, t: wf(455, "Iraq") - 0.2 },
      { label: [39.0, 35.8], text: "SYRIA", size: 26, small: true, t: wf(455, "Syria") - 0.2 },
      { label: [32.6, 34.3], text: "LEBANON →", size: 24, small: true, t: wf(455, "Lebanon") - 0.2 },
      { label: [38.0, 30.8], text: "JORDAN", size: 26, small: true, t: wf(455, "Jordan") - 0.2 },
      { label: [31.6, 32.3], text: "ISRAEL · PALESTINIAN TERRITORIES →", size: 22, small: true, t: wf(455, "Israel") - 0.2 },
      { label: [37.6, 28.9], text: "SAUDI ARABIA · WEST COAST", size: 24, small: true, t: wf(455, "Saudi") - 0.2 },
      { label: [29.5, 26.6], text: "EGYPT", size: 26, small: true, t: wf(455, "Egypt") - 0.2 },
      { label: [18.0, 28.0], text: "LIBYA", size: 26, small: true, t: wf(455, "Libya") - 0.2 },
    ],
  },
  {
    b: 455,
    w: 15,
    kind: "terrain",
    note: "3D map of the Balkans and Cyprus: GREECE, BULGARIA, SERBIA, BOSNIA, ALBANIA, CYPRUS pop as spoken; then Istanbul pulses — ALL ONCE RULED FROM ISTANBUL; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 25.0, lat: 40.0, dist: 2200, pitch: 58 },
      { at: 1, lon: 25.5, lat: 39.6, dist: 2050, pitch: 60 },
    ],
    date: "today",
    host: "r",
    mood: "smug",
    layers: [
      { region: "e1683", fill: "rgba(220,59,51,0.25)", at: 0 },
      { label: [22.0, 39.3], text: "GREECE", size: 26, small: true, t: wf(455, "Greece") - 0.2 },
      { label: [25.3, 42.8], text: "BULGARIA", size: 26, small: true, t: wf(455, "Bulgaria") - 0.2 },
      { label: [21.0, 44.2], text: "SERBIA", size: 26, small: true, t: wf(455, "Serbia") - 0.2 },
      { label: [17.6, 44.1], text: "BOSNIA", size: 26, small: true, t: wf(455, "Bosnia") - 0.2 },
      { label: [19.0, 41.0], text: "ALBANIA", size: 26, small: true, t: wf(455, "Albania") - 0.2 },
      { label: [29.0, 36.3], text: "CYPRUS →", size: 26, small: true, t: wf(455, "Cyprus") - 0.2 },
      { pulse: PL.istanbul, color: P.gold, t: wf(456, "Istanbul") - 0.6 },
      { label: [27.5, 46.4], text: "ALL ONCE RULED FROM ISTANBUL", size: 38, t: wf(456, "ruled") - 0.4 },
    ],
  },
  { b: 457, kind: "draw", note: "Two diplomats lean over a map on a table and rule straight red and blue lines across it; MANY BORDERS DRAWN BY BRITAIN AND FRANCE / OFTEN WITH LITTLE REGARD FOR WHO LIVED WHERE", draw: drawingLines },
  {
    b: 458,
    kind: "terrain",
    note: "3D map of south-east Anatolia and northern Iraq: THE KURDS · PROMISED A POSSIBLE STATE AT SEVRES → DIVIDED: TURKEY · IRAQ · SYRIA · IRAN; then Mosul pinned — 1926 · OIL-RICH MOSUL → BRITISH-RUN IRAQ; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 42.0, lat: 37.0, dist: 1500, pitch: 58 },
      { at: 1, lon: 42.6, lat: 36.6, dist: 1400, pitch: 60 },
    ],
    date: "1920–1926",
    host: "r",
    mood: "grumpy",
    layers: [
      { label: [42.5, 38.6], text: "THE KURDS", size: 40, t: wf(458, "Kurds") - 0.3 },
      { label: [42.5, 37.9], text: "DIVIDED AT LAUSANNE", size: 26, small: true, t: wf(458, "divided") - 0.3 },
      { label: [38.6, 39.4], text: "TURKEY", size: 26, small: true, t: wf(458, "Turkey") - 0.2 },
      { label: [44.6, 34.2], text: "IRAQ", size: 26, small: true, t: wf(458, "Iraq") - 0.2 },
      { label: [38.6, 35.4], text: "SYRIA", size: 26, small: true, t: wf(458, "Syria") - 0.2 },
      { label: [47.2, 37.6], text: "IRAN", size: 26, small: true, t: wf(458, "Iran") - 0.2 },
      { pin: PL.mosul, title: "MOSUL · 1926", sub: "oil-rich · to British-run Iraq", box: [39.4, 36.6], t: wf(459, "Mosul") - 0.5 },
    ],
  },
  { b: 460, kind: "close", note: "Host close-up: ARGUMENTS THAT FED WARS EVER SINCE", heading: "ARGUMENTS THAT FED WARS EVER SINCE", mood: "grumpy" },
  { b: 461, kind: "draw", note: "Archive: a memorial bust of Ataturk in Kyrenia with his 1933 line 'Ne mutlu Turkum diyene' (CC BY-SA 4.0, Michal Klajban), framed; host; MUSTAFA KEMAL · LATER SURNAMED ATATURK → A NEW NATION, ALMOST FROM SCRATCH", draw: (c: Ctx) => (
    <Photo c={c} img="ataturk_portrait.jpg" cap="A MEMORIAL BUST OF ATATURK" sub="Kyrenia · Michal Klajban · CC BY-SA 4.0" w={620} h={900} x={760} focus={[0.5, 0.3]} zoom={1.06} mood="smug">
      <Tag x={760} y={1050} text="MUSTAFA KEMAL · LATER SURNAMED 'ATATURK'" o={ramp(c.abs, wf(461, "surname") - 0.4) * (1 - ramp(c.abs, wf(461, "build") - 0.5, 0.3))} size={24} />
      <Tag x={760} y={1050} text="A NEW NATION · ALMOST FROM SCRATCH" o={ramp(c.abs, wf(461, "build") - 0.3)} size={26} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 462, kind: "draw", note: "Archive: Ataturk at a blackboard presenting the new Latin letters, 20 September 1928 (PD), framed; host; THE FEZ BANNED → 1928 · A LATIN ALPHABET IN A MATTER OF MONTHS", draw: (c: Ctx) => (
    <Photo c={c} img="alphabet1928.jpg" cap="ATATURK AT THE BLACKBOARD, 20 SEPTEMBER 1928" sub="Presenting the new Latin letters · public domain" w={640} h={900} x={760} focus={[0.5, 0.4]} zoom={1.06} mood="surprised">
      <Tag x={760} y={1050} text="THE FEZ · BANNED" o={ramp(c.abs, wf(462, "fez") - 0.3) * (1 - ramp(c.abs, wf(462, "1928") - 0.5, 0.3))} size={26} />
      <Tag x={760} y={1050} text="1928 · A LATIN ALPHABET IN A MATTER OF MONTHS" o={ramp(c.abs, wf(462, "1928") - 0.2)} size={22} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 463, kind: "card", note: "Host card icons: RELIGIOUS LAW → OUT · EUROPEAN-STYLE LAW CODES → IN", title: "NEW LAWS", host: "r", mood: "smug", body: { icons: [["scroll", "RELIGIOUS LAW · OUT"], ["paper", "EUROPEAN-STYLE CODES · IN"]] } },
  { b: 464, kind: "draw", note: "Archive: Hagia Sophia as a museum, March 2013 (CC BY-SA 3.0, Arild Vagen), framed; host; 1934 · NO LONGER A MOSQUE · A MUSEUM (the story's opening, in reverse)", draw: (c: Ctx) => (
    <Photo c={c} img="hagia_museum.jpg" cap="HAGIA SOPHIA" sub="As a museum, 2013 · Arild Vagen · CC BY-SA 3.0" w={1120} h={748} x={800} focus={[0.5, 0.5]} zoom={1.06} mood="surprised">
      <Tag x={800} y={1046} text="1934 · NO LONGER A MOSQUE · A MUSEUM" o={ramp(c.abs, wf(464, "museum") - 0.6)} size={28} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 465, kind: "draw", note: "A 1930s classroom: a teacher points at a chalk line falling down the board labelled DECLINE; pupils with books; FOR DECADES · THE OTTOMAN PAST KEPT AT A DISTANCE / SCHOOLBOOKS: THE LATE EMPIRE AS BACKWARD · A STORY OF DECLINE; host", draw: classroom },
  { b: 467, kind: "draw", note: "Archive: the gate of Dolmabahce Palace (CC0, Julian Lupyan; reused), framed; host; ATATURK DIED HERE · 10 NOVEMBER 1938 · THE LAST SULTANS' HOME", draw: (c: Ctx) => (
    <Photo c={c} img="dolmabahce.jpg" cap="DOLMABAHCE PALACE, ISTANBUL" sub="Home of the last sultans · Julian Lupyan · CC0" w={1300} h={430} x={800} focus={[0.5, 0.5]} zoom={1.08} mood="surprised">
      <Tag x={800} y={880} text="ATATURK DIED HERE · 10 NOVEMBER 1938" o={ramp(c.abs, wf(467, "Dolmabahce") - 0.5)} size={26} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 468, kind: "close", note: "Host close-up: EVEN HE DIED UNDER AN OTTOMAN ROOF", heading: "EVEN HE DIED UNDER AN OTTOMAN ROOF", mood: "smug" },
  { b: 469, kind: "draw", note: "Family members with suitcases walk apart; luggage tags pop up as each place is named — FRANCE, EGYPT, LEBANON, SYRIA, BRITAIN, THE USA; THE FAMILY SCATTERED", draw: scatter },
  { b: 470, kind: "card", note: "Host card timeline: 1952 princesses allowed to return → 1974 male members", title: "THE WAY HOME", host: "r", mood: "happy", body: { timeline: [["1952", "princesses allowed to return"], ["1974", "male members allowed back"]] } },
  { b: 472, kind: "draw", note: "An Istanbul palace with a small boy waving (Ertugrul Osman, born 1912); then New York: an old man in glasses with a newspaper and his wife before a Lexington Avenue walk-up; ERTUGRUL OSMAN · GRANDSON OF ABDUL HAMID II / BORN IN AN ISTANBUL PALACE · 1912 → MOST OF HIS LIFE IN NEW YORK / 60+ YEARS IN A RENT-CONTROLLED APARTMENT · PER THE NEW YORK TIMES", draw: newYork },
  { b: 475, kind: "card", note: "Host card timeline: 1992 first visit to Turkey since boyhood → 2004 Turkish citizenship", title: "COMING BACK", host: "r", mood: "happy", body: { timeline: [["1992", "first visit since he was a boy"], ["2004", "accepts Turkish citizenship"]] } },
];

void Narrator;
