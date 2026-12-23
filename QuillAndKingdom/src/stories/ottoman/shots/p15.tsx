// Part 15 (35:00–37:30) = Mustafa Kemal at Gallipoli, the Armenian Genocide (1915) and how it is named, Assyrians and
// Greeks, Kut (1916), the Arab Revolt, three promises (Hussein, Sykes–Picot, Balfour), Mudros (1918), the occupation
// of Istanbul, the three pashas flee.
// Archive: Mustafa Kemal at Gallipoli (PD), a museum display of the leaders arrested on 24 April 1915 (CC BY-SA 4.0),
// Ottoman officers at Kut 1916 (PD), the Arab Revolt flag (CC0, flown in a drawn scene), the signed Sykes–Picot map (PD),
// the Balfour Declaration (PD), Allied troops in occupied Istanbul (PD).
import type { Ctx, Shot } from "../../../kit/film";
import { Img, staticFile } from "remotion";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { Chip, Fig, Moon, Narrator, Photo, Sky, Stage, Tag, INK, lerp, look, osc, ramp, wf } from "../draw";

// ---------------------------------------------------------------- b401: the first morning at Gallipoli
const firstMorning = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.02} z1={1.07} focus={[900, 640]} over={<>
      <Chip text="GALLIPOLI · 25 APRIL 1915" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={900} y={150} text="THE FIRST MORNING OF THE LANDINGS" o={ramp(c.abs, wf(401, "morning") - 0.4)} size={28} />
      <Tag x={900} y={220} text="BY HIS OWN LATER ACCOUNT" o={ramp(c.abs, wf(401, "account") - 0.4)} size={24} dark={false} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <Sky id="cxDusk" />
      <path d="M -60 700 Q 400 560 900 640 Q 1300 700 1980 600 L 1980 1140 L -60 1140 Z" fill="#a88a5a" stroke={INK} strokeWidth={5} />
      <rect x={-60} y={900} width={2040} height={240} fill="#9a7a4a" />
      {[0, 1, 2].map((i) => <Fig key={i} x={300 + i * 170} y={1012} scale={0.48} {...look("mehmetcik")} rightArm={osc(s + i, 1.4, 15, 35)} lean={6} mood="stern" />)}
      <Fig x={960} y={1012} scale={0.58} {...look("kemal")} facing={-1} holdR="none" rightArm={osc(s, 1.2, 80, 110)} leftArm={30} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b416: Sharif Hussein and the Arab Revolt, under its flag
const arabRevolt = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="HEJAZ · 1916" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="SHARIF HUSSEIN OF MECCA · THE ARAB REVOLT" o={ramp(c.abs, wf(416, "Hussein") - 0.4)} size={28} />
      <Tag x={960} y={220} text="WITH BRITISH SUPPORT" o={ramp(c.abs, wf(416, "British") - 0.4)} size={24} dark={false} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#f2c88a" />
      <path d="M -60 860 Q 300 760 700 840 Q 1200 920 1980 800 L 1980 900 L -60 900 Z" fill="#e8b878" stroke={INK} strokeWidth={5} />
      <rect x={-60} y={880} width={2040} height={300} fill="#eac48c" stroke={INK} strokeWidth={5} />
      <line x1={420} y1={1012} x2={420} y2={500} stroke="#6a4426" strokeWidth={10} />
      <g transform={`translate(424 506) skewY(${osc(s, 1.6, -3, 3)})`}>
        <foreignObject x={0} y={0} width={260} height={130}>
          <Img src={staticFile("stories/14_OttomanEmpire/img/arab_revolt.png")} style={{ width: 260, height: 130, border: `4px solid ${INK}`, boxSizing: "border-box" }} />
        </foreignObject>
      </g>
      <Fig x={360} y={1012} scale={0.52} {...look("arabFighter")} holdR="none" rightArm={140} leftArm={osc(s, 1.4, 60, 90)} mood="happy" />
      <Fig x={760} y={1012} scale={0.58} {...look("hussein")} holdR="none" rightArm={osc(s, 1.8, 90, 130)} leftArm={30} mood="stern" />
      {[0, 1].map((i) => <Fig key={i} x={lerp(1500 + i * 180, 1080 + i * 180, Math.min(1, s / 2.5))} y={1012} scale={0.5} {...look("arabFighter")} facing={-1} walk={s < 2.5 ? s * 5 + i : undefined} rightArm={osc(s + i, 1, 30, 140)} mood="angry" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b417: letters — Britain promises Hussein an Arab kingdom
const promiseLetters = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="1915–1916" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="PROMISE 1 · TO HUSSEIN: AN ARAB KINGDOM" o={ramp(c.abs, wf(417, "promised") - 0.4)} size={28} />
      <Tag x={960} y={220} text="IN LETTERS FROM A BRITISH OFFICIAL IN CAIRO" o={ramp(c.abs, wf(417, "Hussein") - 0.2)} size={22} dark={false} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#efe3c8" />
      <rect x={-60} y={880} width={2040} height={300} fill="#b89a6a" stroke={INK} strokeWidth={5} />
      <Fig x={520} y={1012} scale={0.58} {...look("diplomat")} holdR="papers" rightArm={osc(s, 1.6, 60, 90)} lean={6} mood="smug" />
      <Fig x={1240} y={1012} scale={0.58} {...look("hussein")} facing={-1} holdR="scroll" rightArm={70} leftArm={osc(s, 1.4, 40, 70)} mood="happy" />
      {[0, 1, 2].map((i) => {
        const k = ((s * 0.6 + i / 3) % 1);
        return (
          <g key={i} transform={`translate(${lerp(640, 1120, k)} ${720 - Math.sin(k * Math.PI) * 160}) rotate(${k * 30 - 15})`}>
            <rect x={-40} y={-26} width={80} height={52} fill="#fbfaf6" stroke={INK} strokeWidth={3} />
            <path d="M -40 -26 L 0 4 L 40 -26" fill="none" stroke={INK} strokeWidth={3} />
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b425: Enver, Talat and Cemal flee on a German ship
const flight = (c: Ctx) => {
  const s = c.sec;
  const x = lerp(700, 1150, Math.min(1, s / 4));
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<>
      <Chip text="NOVEMBER 1918" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="ENVER · TALAT · CEMAL FLEE ON A GERMAN SHIP" o={ramp(c.abs, c.from + 0.3)} size={28} />
    </>}>
      <Sky id="cxNight" />
      <Moon x={1650} y={220} r={50} />
      <rect x={-60} y={820} width={2040} height={340} fill="#1f3a5a" stroke={INK} strokeWidth={5} />
      <g transform={`translate(${x} ${820 + osc(s, 2, -4, 4)})`}>
        <path d="M -380 -60 L 380 -60 L 320 40 L -330 40 Z" fill="#3a3a42" stroke={INK} strokeWidth={5} />
        <rect x={-200} y={-150} width={340} height={90} fill="#d8d0c0" stroke={INK} strokeWidth={5} />
        <rect x={-60} y={-270} width={60} height={120} fill="#2a2a2a" stroke={INK} strokeWidth={5} />
        <rect x={-60} y={-270} width={60} height={22} fill="#c8302a" />
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={-150 + i * 80} cy={-105} r={14} fill="#f7d878" stroke={INK} strokeWidth={3} />)}
      </g>
      {[0, 1, 2].map((i) => <circle key={i} cx={x - 30 + i * 30 - s * 20} cy={520 - i * 50 - s * 10} r={30 + i * 10} fill="#6a6a72" opacity={0.5} />)}
      {(["enver", "talat", "cemal"] as const).map((k, i) => <Fig key={k} x={x + 180 + i * 70} y={760 + osc(s, 2, -4, 4)} scale={0.28} {...look(k)} holdR="none" rightArm={20} leftArm={20} facing={-1} mood="worried" />)}
    </Stage>
  );
};

export const p15: Shot[] = [
  { b: 400, kind: "draw", note: "Archive: Mustafa Kemal at Gallipoli, 1915 (PD), framed; host; HE MADE HIS NAME THERE", draw: (c: Ctx) => (
    <Photo c={c} img="kemal_gallipoli.jpg" cap="MUSTAFA KEMAL AT GALLIPOLI, 1915" sub="Unknown photographer · public domain" w={700} h={900} x={760} focus={[0.5, 0.35]} zoom={1.08} mood="surprised">
      <Tag x={760} y={1050} text="HE MADE HIS NAME THERE" o={ramp(c.abs, wf(400, "name") - 0.3)} size={26} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 401, kind: "draw", note: "Dawn on a Gallipoli ridge: Mustafa Kemal points his men forward; three Ottoman soldiers ready; GALLIPOLI · 25 APRIL 1915 / THE FIRST MORNING OF THE LANDINGS / BY HIS OWN LATER ACCOUNT; host", draw: firstMorning },
  { b: 402, kind: "card", note: "Host card quote: 'I am not ordering you to attack. I am ordering you to die…' — Mustafa Kemal, by his own later account", title: "'I ORDER YOU TO DIE'", host: "r", mood: "grumpy", body: { quote: "I am not ordering you to attack. I am ordering you to die. In the time it takes us to die, other troops and commanders can come and take our places.", who: "Mustafa Kemal, 25 April 1915 · by his own later account" } },
  { b: 404, kind: "text", note: "Text card (grave): the darkest chapter of this story", lines: ["The east, 1915", "The darkest chapter of this story."] },
  { b: 405, kind: "draw", note: "Archive: a museum display of the Armenian community leaders arrested in Istanbul on 24 April 1915 (CC BY-SA 4.0, Yerevantsi), framed; host; 24 APRIL 1915 · ARMENIAN COMMUNITY LEADERS ARRESTED IN ISTANBUL", draw: (c: Ctx) => (
    <Photo c={c} img="armenian_1915.jpg" cap="THE LEADERS ARRESTED ON 24 APRIL 1915" sub="A museum display of their portraits · Yerevantsi · CC BY-SA 4.0" w={1160} h={652} x={800} focus={[0.55, 0.5]} zoom={1.06} mood="grumpy">
      <Tag x={800} y={1000} text="24 APRIL 1915 · ARMENIAN COMMUNITY LEADERS ARRESTED IN ISTANBUL" o={ramp(c.abs, wf(405, "arrested") - 0.4)} size={22} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  {
    b: 406,
    kind: "terrain",
    note: "3D map: dark deportation routes run from Anatolian towns south toward the Syrian desert at Deir ez-Zor; DEPORTED ON FOOT TOWARD THE SYRIAN DESERT → MANY DIED: MASSACRE · HUNGER · DISEASE; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 38.5, lat: 38.0, dist: 1800, pitch: 58 },
      { at: 1, lon: 38.8, lat: 37.4, dist: 1650, pitch: 60 },
    ],
    date: "1915–1916",
    host: "r",
    mood: "grumpy",
    layers: [
      { route: [[41.27, 39.9], [39.5, 39.75], [39.25, 38.7], [38.3, 37.3], [37.16, 36.2]], color: "#3a2a2a", dash: false, w: 9, at: 0.05, dur: 2.5 },
      { route: [[37.02, 39.75], [37.6, 38.3], [37.16, 36.2]], color: "#3a2a2a", dash: false, w: 9, at: 0.12, dur: 2.2 },
      { route: [[35.32, 37.0], [36.4, 36.6], [37.16, 36.2]], color: "#3a2a2a", dash: false, w: 9, at: 0.18, dur: 1.8 },
      { route: [[37.16, 36.2], [38.6, 35.95], [40.14, 35.33]], color: "#3a2a2a", dash: false, w: 11, at: 0.3, dur: 2.0 },
      { pin: [40.14, 35.33], title: "DEIR EZ-ZOR", sub: "the Syrian desert", box: [42.6, 33.8], t: wf(406, "Syrian") - 0.3 },
      { label: [38.6, 41.3], text: "DEPORTED ON FOOT TOWARD THE SYRIAN DESERT", size: 30, t: wf(406, "deported") - 0.3, out: 0.62 },
      { label: [38.6, 41.3], text: "MANY DIED: MASSACRE · HUNGER · DISEASE", size: 30, t: wf(407, "Many") - 0.2 },
    ],
  },
  { b: 408, kind: "text", note: "Text card (grave): Assyrian and Greek Christians also suffered mass killings and deportations.", lines: ["Assyrian and Greek Christians", "also suffered mass killings and deportations."] },
  { b: 409, kind: "card", note: "Host card: UP TO 1.5 MILLION — estimates of the Armenian dead range from about 600,000 to 1.5 million", title: "THE ARMENIAN DEAD", host: "r", mood: "grumpy", body: { num: "UP TO 1.5 MILLION", caption: "estimates range from about 600,000 to 1.5 million", still: true } },
  { b: 410, kind: "text", note: "Text card (grave): Medz Yeghern — the Great Crime", lines: ["Armenians call it", "the Medz Yeghern · the Great Crime"] },
  { b: 411, kind: "card", note: "Host card: GENOCIDE — the word most historians of the period and many countries use; the United States since 2021", title: "WHAT IT IS CALLED", host: "r", mood: "grumpy", body: { num: "GENOCIDE", caption: "most historians of the period · many countries · the United States since 2021", still: true } },
  { b: 412, kind: "card", note: "Host card vs: MOST HISTORIANS — genocide | THE TURKISH STATE — very large numbers died, but in a wartime relocation amid fighting, famine and epidemics that also killed many Muslims; rejects the word", title: "TWO POSITIONS", host: "r", mood: "grumpy", body: { vs: [{ h: "MOST HISTORIANS", lines: ["call it genocide", "so do many countries"] }, { h: "THE TURKISH STATE", lines: ["a wartime relocation", "amid war and famine", "many Muslims died too", "rejects 'genocide'"], c: P.crimson }] } },
  { b: 413, kind: "close", note: "Host close-up: STILL ONE OF THE MOST PAINFUL ARGUMENTS", heading: "STILL ONE OF THE MOST PAINFUL ARGUMENTS", mood: "grumpy" },
  {
    b: 414,
    kind: "terrain",
    note: "3D map of Iraq: a British arrow pushes up the Tigris from Basra toward Baghdad; pin KUT · 1916; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 46.5, lat: 32.0, dist: 1300, pitch: 58 },
      { at: 1, lon: 46.0, lat: 32.4, dist: 1200, pitch: 60 },
    ],
    date: "1915–1916",
    host: "r",
    mood: "surprised",
    layers: [
      { route: [[47.8, 30.5], [47.43, 31.0], [47.15, 31.84], [46.3, 32.3], [45.82, 32.5]], color: "#4a8ae0", dash: false, w: 12, at: 0.05, dur: 1.6 },
      { city: [47.8, 30.5], text: "BASRA", at: 0.05 },
      { city: PL.baghdad, text: "BAGHDAD", at: 0.15 },
      { pin: PL.kut, title: "KUT · 1916", sub: "a British army besieged", box: [43.6, 33.9], t: wf(415, "Kut") - 0.4 },
    ],
  },
  { b: 415, w: 4, kind: "draw", note: "Archive: Ottoman officers at Kut, 1916 (PD), framed; host; ABOUT 13,000 BRITISH AND INDIAN TROOPS SURRENDER", draw: (c: Ctx) => (
    <Photo c={c} img="kut_1916.jpg" cap="OTTOMAN OFFICERS AT KUT, 1916" sub="Titled 'Kiazim Karabekir Bey at Kut in 1916' · public domain" w={1000} h={794} x={800} focus={[0.5, 0.5]} zoom={1.06} mood="surprised">
      <Tag x={800} y={1050} text="ABOUT 13,000 BRITISH AND INDIAN TROOPS SURRENDER" o={ramp(c.abs, wf(415, "surrendered") - 0.4)} size={24} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 416, kind: "draw", note: "Desert: Sharif Hussein beside Arab fighters under the flag of the Arab Revolt (the CC0 flag image on a pole), more fighters run in; HEJAZ · 1916 / SHARIF HUSSEIN OF MECCA · THE ARAB REVOLT / WITH BRITISH SUPPORT", draw: arabRevolt },
  { b: 417, kind: "draw", note: "A British official sends letter after letter flying to Sharif Hussein; PROMISE 1 · TO HUSSEIN: AN ARAB KINGDOM / IN LETTERS FROM A BRITISH OFFICIAL IN CAIRO; host", draw: promiseLetters },
  { b: 418, kind: "draw", note: "Archive: the Sykes–Picot map signed 8 May 1916 — area A French, area B British (PD), framed; host; PROMISE 2 · IN SECRET · BRITAIN AND FRANCE DIVIDE MUCH OF THE SAME LAND", draw: (c: Ctx) => (
    <Photo c={c} img="sykes_picot.jpg" cap="THE SYKES–PICOT MAP, SIGNED 8 MAY 1916" sub="Area A: French influence · area B: British · public domain" w={880} h={854} x={760} focus={[0.5, 0.5]} zoom={1.04} mood="grumpy">
      <Tag x={760} y={1056} text="PROMISE 2 · IN SECRET: BRITAIN AND FRANCE DIVIDE THE SAME LAND" o={ramp(c.abs, wf(418, "dividing") - 0.4)} size={22} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 419, kind: "draw", note: "Archive: the Balfour Declaration letter, 2 November 1917 (PD), framed; host; PROMISE 3 · SUPPORT FOR A JEWISH NATIONAL HOME IN PALESTINE", draw: (c: Ctx) => (
    <Photo c={c} img="balfour.jpg" cap="THE BALFOUR DECLARATION, 2 NOVEMBER 1917" sub="Letter from Arthur Balfour to Lord Rothschild · public domain" w={680} h={890} x={760} focus={[0.5, 0.4]} zoom={1.06} mood="surprised">
      <Tag x={760} y={1052} text="PROMISE 3 · A JEWISH NATIONAL HOME IN PALESTINE" o={ramp(c.abs, wf(419, "Jewish") - 0.4)} size={24} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 420, kind: "close", note: "Host close-up: THREE PROMISES. ONE PIECE OF LAND.", heading: "THREE PROMISES. ONE PIECE OF LAND.", mood: "grumpy" },
  {
    b: 421,
    kind: "terrain",
    note: "3D map: Damascus falls (pin, 1918); Mudros pinned — 30 OCTOBER 1918 · ARMISTICE ON A BRITISH WARSHIP; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 31.5, lat: 36.0, dist: 2600, pitch: 58 },
      { at: 1, lon: 30.5, lat: 37.0, dist: 2450, pitch: 60 },
    ],
    date: "1918",
    host: "r",
    mood: "grumpy",
    layers: [
      { pin: PL.damascus, title: "DAMASCUS FALLS", sub: "October 1918", box: [31.0, 31.6], t: wf(421, "Damascus") - 0.4 },
      { pin: PL.mudros, title: "MUDROS · 30 OCT 1918", sub: "armistice on a British warship", box: [21.5, 37.0], t: wf(421, "Mudros") - 0.5 },
    ],
  },
  { b: 422, kind: "text", note: "Text card (grave): The empire had lost the war.", lines: ["October 1918", "The empire had lost the war."] },
  { b: 423, kind: "close", note: "Host close-up: NOW IT WOULD LOSE ITS THRONE", heading: "NOW IT WOULD LOSE ITS THRONE", mood: "surprised" },
  { b: 424, kind: "draw", note: "Archive: Allied troops parade in occupied Istanbul (PD, Seyhun Binzet collection), framed; host; NOVEMBER 1918 · ALLIED WARSHIPS ANCHOR OFF ISTANBUL", draw: (c: Ctx) => (
    <Photo c={c} img="istanbul_occupied.jpg" cap="ALLIED TROOPS IN OCCUPIED ISTANBUL" sub="Seyhun Binzet collection · public domain" w={1140} h={648} x={800} focus={[0.5, 0.5]} zoom={1.06} mood="grumpy">
      <Tag x={800} y={1000} text="NOVEMBER 1918 · ALLIED WARSHIPS ANCHOR OFF ISTANBUL" o={ramp(c.abs, wf(424, "warships") - 0.4)} size={24} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 425, kind: "draw", note: "Night sea: a steamer slips away, three small figures (Enver, Talat, Cemal) at the rail; NOVEMBER 1918 / ENVER · TALAT · CEMAL FLEE ON A GERMAN SHIP", draw: flight },
];

void Narrator;
