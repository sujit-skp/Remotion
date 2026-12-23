// Part 1 (0:00–2:30) = chapter 1 "Whose building is this?" (b0–b14) + the opening of chapter 2 (b15–b20).
// Host in about half the shots (Narrator in scenes, photos, cards, close-ups, maps). Archive photos (Commons PD/CC,
// media/images/archive/credits.tsv) framed, never full screen, the host beside them.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Icon } from "../../../kit/icons";
import { PL, WO, zLat } from "../kit";
import {
  BellChurch, Chip, Cloud, Fig, HagiaSophia, Hills, Horse, MuseumSign, Narrator, Paving, Photo, PrayerRug, Sky, Stage, Tag, Tree,
  WalkUp, Yurt, INK, lerp, look, osc, popIn, ramp, wf, wt,
} from "../draw";

// ---------------------------------------------------------------- b0: 24 July 2020 — prayer rugs in the streets
const streetPrayer = (c: Ctx) => {
  const s = c.sec;
  const rows = [
    { y: 975, xs: [180, 400, 620, 840, 1060, 1280], sc: 0.5 },
    { y: 1060, xs: [80, 310, 540, 770, 1000, 1230, 1460], sc: 0.56 },
  ];
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[900, 560]} over={<>
      <Chip text="ISTANBUL · 24 JULY 2020" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={1180} y={160} text="THOUSANDS PRAYED IN THE STREETS" o={ramp(c.abs, wf(0, "thousands") - 0.2)} size={28} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={1500} y={170} s={1.0} />
      <Cloud x={300} y={220} s={0.8} />
      <HagiaSophia x={860} y={840} s={0.78} />
      <Paving y={840} c="#d8cdb6" />
      {rows.map((r, ri) =>
        r.xs.map((x, i) => {
          const bow = osc(s + i * 0.4 + ri, 3.2, 0, 1);
          return (
            <g key={`${ri}${i}`}>
              <PrayerRug x={x + 10} y={r.y + 6} w={170 * r.sc * 1.9} c={["#b8322a", "#2a6a8a", "#3a7a4a", "#8a3a6a"][(i + ri) % 4]} />
              <Fig x={x} y={r.y} scale={r.sc} {...look(i % 3 === 1 ? "drinker" : "worshipper")} facing={1} pose="kneel" lean={8 + bow * 30} nod={bow * 8} leftArm={20 + bow * 40} rightArm={20 + bow * 40} mood="calm" />
            </g>
          );
        }),
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b1: inside, under the dome (archive lithograph)
const naveLitho = (c: Ctx) => (
  <Photo c={c} img="hagia_fossati.jpg" cap="UNDER THE DOME · HAGIA SOPHIA" sub="Lithograph by Louis Haghe after Gaspare Fossati, 1852 · public domain" w={1060} h={700} x={800} focus={[0.5, 0.35]} zoom={1.14} mood="surprised">
    <Tag x={800} y={1046} text="FIRST CALL TO PRAYER INSIDE IN 86 YEARS" o={ramp(c.abs, wf(1, "eighty-six") - 0.2)} size={24} />
  </Photo>
);

// ---------------------------------------------------------------- b2: for many Turks, a homecoming
const homecoming = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={150} text="FOR MANY TURKS · A HOMECOMING" o={ramp(c.abs, wf(2, "homecoming") - 0.3)} size={32} />}>
      <Sky id="cxDay" />
      <HagiaSophia x={960} y={830} s={0.62} />
      <Paving y={830} c="#d8cdb6" />
      <Fig x={lerp(380, 640, Math.min(1, s / 2))} y={1010} scale={0.6} {...look("worshipper")} walk={s < 2 ? s * 5 : undefined} rightArm={osc(s, 1.4, 60, 140)} mood="happy" />
      <Fig x={lerp(1540, 1240, Math.min(1, s / 2))} y={1010} scale={0.6} {...look("drinker")} facing={-1} walk={s < 2 ? s * 5 : undefined} leftArm={osc(s, 1.6, 40, 120)} rightArm={osc(s, 1.6, 40, 120, 1)} mood="happy" />
      <Fig x={960} y={1030} scale={0.5} {...look("pupil")} pose="kneel" leftArm={70} rightArm={70} nod={-4} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b3: a mosque for nearly five hundred years (today's photo)
const mosqueToday = (c: Ctx) => (
  <Photo c={c} img="hagia_ext.jpg" cap="HAGIA SOPHIA GRAND MOSQUE · TODAY" sub="Photo: Ank Kumar, CC BY-SA 4.0" w={1040} h={660} x={800} focus={[0.5, 0.45]} zoom={1.1} mood="happy">
    <Tag x={800} y={1046} text="A MOSQUE FOR NEARLY 500 YEARS · 'WON IN WAR'" o={ramp(c.abs, wf(3, "mosque") - 0.2)} size={24} />
  </Photo>
);

// ---------------------------------------------------------------- b4: the same day, church bells in Greece
const bells = (c: Ctx) => {
  const s = c.sec;
  const sw = osc(s, 1.6, -22, 22);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 560]} over={<>
      <Chip text="GREECE · THE SAME DAY" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1320} y={170} text="BELLS TOLLED IN MOURNING" o={ramp(c.abs, wf(4, "bells") - 0.2)} size={30} />
    </>}>
      <Sky id="cxDusk" />
      <Cloud x={1600} y={300} s={0.9} />
      <BellChurch x={820} y={880} s={1.05} swing={sw} />
      <rect x={-60} y={880} width={2040} height={240} fill="#cdbf9a" stroke={INK} strokeWidth={5} />
      <Tree x={1500} y={880} s={0.9} c="#4a8a5a" />
      <Fig x={470} y={1010} scale={0.6} {...look("greekPriest")} holdR="none" rightArm={osc(s, 1.6, 120, 165)} leftArm={osc(s, 1.6, 115, 160)} mood="worried" />
      <line x1={470 + 30} y1={1010 - 250} x2={655} y2={880 - 470} stroke="#8a6a3a" strokeWidth={5} />
      <Fig x={1240} y={1010} scale={0.56} {...look("villageMother")} leftArm={osc(s, 2.2, 40, 70)} nod={8} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b5: built by a Roman emperor (seraph mosaic photo)
const seraph = (c: Ctx) => (
  <Photo c={c} img="hagia_seraph.jpg" cap="A BYZANTINE SERAPH · HAGIA SOPHIA" sub="Photo: Tetiana Stepanets, CC BY-SA 4.0" w={860} h={760} x={780} focus={[0.5, 0.45]} zoom={1.15} mood="grumpy">
    <Tag x={780} y={1050} text="BUILT AS A CHURCH IN 537 · TAKEN A SECOND TIME?" o={ramp(c.abs, wf(5, "built") - 0.2)} size={24} />
  </Photo>
);

// ---------------------------------------------------------------- b6: a museum for all of humanity — undone
const museum = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[900, 600]} over={<>
      <Tag x={760} y={150} text="1934: 'A MUSEUM FOR ALL OF HUMANITY'" o={ramp(c.abs, wf(6, "museum") - 0.3)} size={30} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={420} y={180} s={0.9} />
      <HagiaSophia x={1080} y={820} s={0.55} />
      <Paving y={820} c="#d8cdb6" />
      <MuseumSign x={560} y={990} s={0.9} cross={ramp(c.abs, wf(6, "undone") - 0.1, 0.35)} />
      <Fig x={860} y={1010} scale={0.58} {...look("secular")} holdR="newspaper" rightArm={osc(s, 2, 50, 70)} nod={6} mood={c.abs > wf(6, "undone") ? "angry" : "stern"} />
      <Fig x={1150} y={1015} scale={0.56} {...look("tourist")} facing={-1} leftArm={osc(s, 1.4, 100, 150)} rightArm={20} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b12: follow one family — the House of Osman
const family = (c: Ctx) => {
  const keys = ["osman", "orhan", "mehmed", "suleiman", "abdulhamid", "mehmed6"] as const;
  return (
    <Stage c={c} z0={1} z1={1.03} focus={[860, 560]} over={<Narrator c={c} mood="smug" />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#efe0bd" />
      <rect x={120} y={120} width={1400} height={120} rx={18} fill={INK} />
      <text x={820} y={202} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={64} fill={P.goldLight} letterSpacing={6}>THE HOUSE OF OSMAN</text>
      <line x1={180} y1={880} x2={1460} y2={880} stroke="#a8875a" strokeWidth={8} strokeDasharray="4 18" strokeLinecap="round" />
      {keys.map((k, i) => {
        const kk = popIn(c.abs, c.from + 0.2 + i * 0.35);
        return kk > 0 ? (
          <g key={k} transform={`translate(${250 + i * 240} 870) scale(${kk}) translate(${-(250 + i * 240)} -870)`}>
            <Fig x={250 + i * 240} y={870} scale={0.5} {...look(k)} rightArm={i % 2 ? 60 : 30} />
            <text x={250 + i * 240} y={940} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={INK}>{["c. 1300", "1326", "1453", "1520", "1876", "1922"][i]}</text>
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b13 (from "lost"): a walk-up in New York
const walkup = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 600]} over={<>
      <Chip text="NEW YORK · 20TH CENTURY" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1290} y={170} text="WHERE ONE HEIR ENDED UP" o={ramp(c.abs, wf(13, "walk-up") - 0.3)} size={30} />
    </>}>
      <Sky id="cxDusk" />
      <rect x={-60} y={120} width={360} height={780} fill="#6a7088" stroke={INK} strokeWidth={5} />
      <rect x={1540} y={200} width={440} height={700} fill="#5a6078" stroke={INK} strokeWidth={5} />
      <WalkUp x={920} y={900} s={1.0} lit={ramp(c.abs, wf(13, "apartment"), 0.6)} />
      <rect x={-60} y={900} width={2040} height={220} fill="#8a8a8a" stroke={INK} strokeWidth={5} />
      <Fig x={lerp(1500, 1210, Math.min(1, s / 2.5))} y={1020} scale={0.56} {...look("ertugrulOsman")} facing={-1} walk={s < 2.5 ? s * 4 : undefined} rightArm={osc(s, 2, 40, 70)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b14: the title — borders, buildings, arguments
const TRIO: [string, "globe" | "church" | "paper", string][] = [["borders", "globe", "BORDERS"], ["buildings", "church", "BUILDINGS"], ["arguments", "paper", "ARGUMENTS"]];
const title = (c: Ctx) => {
  const tk = ramp(c.abs, wf(14, "Ottoman") - 0.2, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 540]} over={<>
      {tk > 0 && (
        <g opacity={tk} transform={`translate(0 ${(1 - tk) * -30})`}>
          <rect x={340} y={150} width={1240} height={240} rx={18} fill="#1d1712" fillOpacity={0.9} stroke={P.gold} strokeWidth={6} />
          <text x={960} y={278} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={92} fill={P.goldLight} letterSpacing={8}>OTTOMAN EMPIRE</text>
          <text x={960} y={352} textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontStyle="italic" fontWeight={600} fontSize={46} fill="#f4ead2">From a frontier camp to the news of 2027</text>
        </g>
      )}
      {TRIO.map(([w, ic, label], i) => {
        const k = popIn(c.abs, wf(14, w));
        return k > 0 ? (
          <g key={w} transform={`translate(${430 + i * 420} 640) scale(${k})`}>
            <circle r={100} fill="#fbfaf6" stroke={INK} strokeWidth={6} />
            <Icon name={ic} x={0} y={-6} size={130} />
            <rect x={-130} y={114} width={260} height={52} rx={10} fill={INK} />
            <text y={150} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={P.goldLight}>{label}</text>
          </g>
        ) : null;
      })}
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDusk" />
      <g opacity={0.55}><HagiaSophia x={960} y={1060} s={0.9} /></g>
      <rect x={-60} y={1000} width={2040} height={120} fill="#3a2a2a" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b16: Manzikert, 1071 — the emperor captured
const manzikert = (c: Ctx) => {
  const s = c.sec;
  const cap = wf(16, "captured");
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[960, 600]} over={<>
      <Chip text="MANZIKERT · 1071" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1240} y={170} text="THE ROMAN EMPEROR CAPTURED" o={ramp(c.abs, cap - 0.2)} size={30} />
    </>}>
      <Sky id="cxDay" />
      <Hills y={900} c="#c9b77a" c2="#b6a468" />
      <Horse x={lerp(-200, 520, Math.min(1, s / 2.2))} y={1000} s={0.75} c="#6a4a2a" gait={s < 2.2 ? s * 9 : undefined} />
      <Fig x={lerp(-200, 520, Math.min(1, s / 2.2)) + 8} y={1000 - 188} scale={0.42} {...look("seljuk")} pose="sit" rightArm={osc(s, 1.2, 90, 150)} />
      <Fig x={1020} y={1010} scale={0.55} {...look("seljuk")} facing={-1} holdR="spear" rightArm={osc(s, 1.6, 20, 40)} />
      <Fig x={1300} y={1030} scale={0.55} {...look("byzEmperor")} facing={-1} pose={c.abs > cap ? "kneel" : "stand"} leftArm={c.abs > cap ? 120 : 30} rightArm={c.abs > cap ? 120 : 30} holdR="none" mood="worried" />
      <Fig x={1600} y={1010} scale={0.52} {...look("byzSoldier")} facing={-1} lean={-12} rightArm={osc(s, 1.1, 10, 30)} mood="worried" walk={s * 3} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b18: 1243 — the Mongols arrive
const mongols = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Chip text="1243 · THE MONGOLS" o={ramp(c.abs, c.from + 0.2)} />}>
      <Sky id="cxSmoke" />
      <Hills y={900} c="#b9a77a" c2="#a39468" />
      {[0, 1, 2].map((i) => {
        const x = lerp(-300 - i * 260, 520 + i * 470, Math.min(1, s / 2.8));
        return (
          <g key={i}>
            <Horse x={x} y={990 + i * 14} s={0.68} c={["#4a3a2a", "#7a5a3a", "#d8c8a8"][i]} gait={s * 9 + i} cloth="#3a5a7a" />
            <Fig x={x + 7} y={990 + i * 14 - 170} scale={0.4} {...look("mongol")} pose="sit" rightArm={osc(s + i, 0.9, 90, 150)} />
          </g>
        );
      })}
      <Yurt x={1660} y={900} s={0.6} />
    </Stage>
  );
};

// ---------------------------------------------------------------- the shot list (Part 1)
export const p1: Shot[] = [
  { b: 0, kind: "draw", note: "24 July 2020: Hagia Sophia with minarets; rows of worshippers kneel and bow on coloured prayer rugs in the street; host walks in; THOUSANDS PRAYED IN THE STREETS", draw: streetPrayer },
  { b: 1, kind: "draw", note: "Archive: Fossati/Haghe lithograph of the nave, 1852 (PD), framed; host; FIRST CALL TO PRAYER INSIDE IN 86 YEARS", draw: naveLitho, sfx: [[0.02, "archive"]] },
  { b: 2, kind: "draw", note: "Two men walk up happily to Hagia Sophia, a boy kneels with hands raised; FOR MANY TURKS · A HOMECOMING", draw: homecoming },
  { b: 3, kind: "draw", note: "Archive: Hagia Sophia Grand Mosque today (CC BY-SA), framed; host; A MOSQUE FOR NEARLY 500 YEARS · 'WON IN WAR'", draw: mosqueToday, sfx: [[0.02, "archive"]] },
  { b: 4, kind: "draw", note: "Greece the same day: a white church with a blue dome; the priest pulls the rope, the bell swings; a woman bows her head; BELLS TOLLED IN MOURNING", draw: bells },
  { b: 5, kind: "draw", note: "Archive: the Byzantine seraph mosaic (CC BY-SA), framed; host; BUILT AS A CHURCH IN 537 · TAKEN A SECOND TIME?", draw: seraph, sfx: [[0.02, "archive"]] },
  { b: 6, kind: "draw", note: "The MUSEUM 1934–2020 sign before Hagia Sophia gets a red cross on 'undone'; a secular woman with a newspaper frowns, a visitor gapes; host", draw: museum, sfx: [[0.85, "card"]] },
  { b: 7, kind: "close", note: "Host close-up: WHOSE BUILDING IS IT?", heading: "WHOSE BUILDING IS IT?", mood: "surprised" },
  { b: 8, kind: "card", note: "Host card: timeline 537 CHURCH · 1453 MOSQUE · 1934 MUSEUM · 2020 MOSQUE AGAIN", title: "ONE BUILDING, FOUR LIVES", host: "r", mood: "smug", body: { timeline: [["537", "CHURCH"], ["1453", "MOSQUE"], ["1934", "MUSEUM"], ["2020", "MOSQUE AGAIN"]] } },
  { b: 12, kind: "draw", note: "THE HOUSE OF OSMAN banner; six sultans/heirs pop in along a dotted line with dates c. 1300 … 1922; host", draw: family, sfx: [[0.1, "card"], [0.3, "card"], [0.5, "card"]] },
  {
    b: 13,
    kind: "terrain",
    note: "3D map: Osman's tiny lordship (c. 1300) glows near Sogut, Istanbul star at 1453, then the empire at its widest (1683) spreads over three continents; THREE CONTINENTS; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 29.5, lat: 38.5, dist: 1500, pitch: 60 },
      { at: 1, lon: 26.0, lat: 35.0, dist: 3600, pitch: 58 },
    ],
    date: "1300 → 1683",
    host: "r",
    mood: "happy",
    layers: [
      { region: "osman1300", fill: "rgba(220,59,51,0.55)", at: 0.02 },
      { city: PL.istanbul, text: "ISTANBUL · 1453", capital: true, t: wf(13, "1453") },
      { region: "e1683", fill: "rgba(220,59,51,0.42)", t: wf(13, "three") - 0.3 },
      { label: [21.5, 45.8], text: "EUROPE", size: 40, t: wf(13, "continents") },
      { label: [20.0, 28.5], text: "AFRICA", size: 40, t: wf(13, "continents") + 0.3 },
      { label: [40.0, 37.5], text: "ASIA", size: 40, t: wf(13, "continents") + 0.6 },
    ],
  },
  { b: 13, w: 25, kind: "draw", note: "New York: a four-storey brick walk-up on Lexington Avenue, one window lights up; an old man in a grey suit (Ertugrul Osman) walks up with a newspaper; WHERE ONE HEIR ENDED UP", draw: walkup },
  { b: 14, kind: "draw", note: "Title: OTTOMAN EMPIRE — From a frontier camp to the news of 2027; BORDERS · BUILDINGS · ARGUMENTS pop over a dusk Hagia Sophia; host", draw: title, sfx: [[0.3, "card"], [0.5, "card"], [0.7, "card"]] },
  {
    b: 15,
    kind: "map",
    map: "wo",
    note: "Flat satellite map: a gold arrow from the Central Asian steppe west to Anatolia; THE STEPPE",
    c0: [72.0, 43.0],
    z0: zLat(WO, 46),
    c1: [55.0, 41.0],
    z1: zLat(WO, 40),
    date: "600s – 1000s",
    host: "r",
    mood: "smug",
    layers: [
      { text: [80.0, 47.5], label: "THE STEPPE", size: 46, at: 0.05 },
      { arrow: [[95.0, 46.0], [75.0, 44.0], [60.0, 40.0], [45.0, 39.5], [33.0, 39.0]], color: P.gold, at: 0.15, dur: 0.6, w: 12 },
      { text: [32.5, 41.8], label: "ANATOLIA", size: 40, t: wf(15, "conquerors") - 0.5 },
    ],
  },
  { b: 16, kind: "draw", note: "Manzikert 1071: a Seljuk rider gallops in, a Seljuk spearman stands guard; the purple-robed Byzantine emperor kneels, a soldier backs away; THE ROMAN EMPEROR CAPTURED", draw: manzikert },
  {
    b: 17,
    kind: "terrain",
    note: "3D map of Anatolia between the Black Sea and the Mediterranean; Manzikert pin; settler arrows flow west; ANATOLIA; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 36.0, lat: 37.0, dist: 1700, pitch: 58 },
      { at: 1, lon: 33.5, lat: 37.5, dist: 1550, pitch: 60 },
    ],
    date: "1071 →",
    host: "r",
    mood: "smug",
    layers: [
      { city: PL.manzikert, text: "MANZIKERT", at: 0.02 },
      { route: [[42.0, 39.2], [38.0, 39.4], [34.0, 39.3], [30.5, 39.6]], color: P.gold, at: 0.15, dur: 2.0 },
      { route: [[41.5, 38.2], [37.5, 38.0], [33.0, 38.2]], color: P.gold, at: 0.3, dur: 2.0 },
      { label: [33.5, 39.4], text: "ANATOLIA", size: 52, t: wf(17, "Anatolia") },
      { label: [34.5, 42.9], text: "BLACK SEA", size: 34, small: true, t: wf(17, "Black") },
      { label: [31.5, 34.8], text: "MEDITERRANEAN", size: 34, small: true, t: wf(17, "Mediterranean") },
    ],
  },
  { b: 18, kind: "draw", note: "1243: three Mongol riders gallop across dusty hills past a felt yurt; smoke sky", draw: mongols },
  {
    b: 19,
    kind: "terrain",
    note: "3D map: Kose Dag pin; then Anatolia fills with a patchwork of beylik names (Karaman, Germiyan, Aydin, Saruhan, Karesi, Mentese, Candar, Hamid); A PATCHWORK OF BEYLIKS; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 35.5, lat: 38.4, dist: 1500, pitch: 60 },
      { at: 1, lon: 32.0, lat: 38.6, dist: 1350, pitch: 62 },
    ],
    date: "1243 – 1300",
    host: "r",
    mood: "surprised",
    layers: [
      { pin: PL.koseDag, title: "KOSE DAG", sub: "the Mongols break the Seljuks · 1243", at: 0.02 },
      { label: [33.0, 37.3], text: "KARAMAN", small: true, t: wf(19, "patchwork") },
      { label: [29.9, 39.1], text: "GERMIYAN", small: true, t: wf(19, "patchwork") + 0.3 },
      { label: [27.8, 37.9], text: "AYDIN", small: true, t: wf(19, "patchwork") + 0.6 },
      { label: [27.6, 38.8], text: "SARUHAN", small: true, t: wf(19, "small") },
      { label: [27.6, 39.7], text: "KARESI", small: true, t: wf(19, "Turkish") },
      { label: [28.5, 37.1], text: "MENTESE", small: true, t: wf(19, "lordships") },
      { label: [33.6, 41.2], text: "CANDAR", small: true, t: wf(19, "ruled") },
      { label: [30.9, 37.9], text: "HAMID", small: true, t: wf(19, "bey") },
      { label: [32.0, 40.0], text: "A PATCHWORK OF BEYLIKS", size: 44, t: wf(19, "land") },
    ],
  },
  {
    b: 20,
    kind: "terrain",
    note: "3D map of the straits: Osman's small lordship lights up around Sogut on the edge of Byzantine Bithynia; Constantinople, Nicaea, Bursa labelled; BYZANTINE EMPIRE; host",
    map: "ot-straits",
    cam: [
      { at: 0, lon: 29.4, lat: 40.0, dist: 260, pitch: 58 },
      { at: 1, lon: 29.7, lat: 40.15, dist: 215, pitch: 62 },
    ],
    date: "c. 1300",
    host: "r",
    mood: "smug",
    layers: [
      { region: "osman1300", fill: "rgba(220,59,51,0.55)", t: wf(20, "smallest") },
      { city: PL.sogut, text: "SOGUT", t: wf(20, "Sogut") - 0.2 },
      { city: PL.istanbul, text: "CONSTANTINOPLE", capital: true, t: wf(20, "northwest") },
      { city: PL.bursa, text: "BURSA", t: wf(20, "northwest") + 0.4 },
      { label: [28.75, 40.3], text: "BYZANTINE LANDS", size: 38, t: wf(20, "Byzantine") - 0.2 },
    ],
  },
];

void wt; void Icon; void Paving; void Hills;
