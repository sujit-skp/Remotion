// Part 16 (37:30–40:00) = Mehmed VI, Izmir and Samsun (May 1919), Sevres (1920), Sakarya (1921), August 1922, the Smyrna
// fire, the end of the sultanate (1 Nov 1922), Mehmed VI's exile on HMS Malaya, Lausanne (1923), the population exchange,
// Ankara the capital, the Republic (29 Oct 1923), the end of the caliphate (3 Mar 1924), the House of Osman exiled.
// Archive: Mehmed VI (PD), a Treaty of Sevres partition map (PD), the Smyrna fire postcard 1922 (PD), refugees at Mudanya
// 1922 (PD), HMS Malaya (PD), the Greek edition of the Lausanne treaties (PD), the last caliph Abdulmecid II (PD).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { Chip, Fig, Moon, Narrator, Paving, Photo, Sky, Stage, Tag, INK, lerp, look, osc, ramp, wf } from "../draw";

const TrFlag: React.FC<{ x: number; y: number; k?: number; wave?: number }> = ({ x, y, k = 1, wave = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <line x1={0} y1={0} x2={0} y2={-300} stroke="#6a4426" strokeWidth={8} />
    <g transform={`translate(0 -300) skewY(${wave})`}>
      <rect x={0} y={0} width={170} height={110} fill={P.crimson} stroke={INK} strokeWidth={4} />
      <circle cx={70} cy={55} r={30} fill="#fbfaf6" />
      <circle cx={80} cy={55} r={25} fill={P.crimson} />
      <path d="M 112 55 l 6 -14 l 6 14 l -14 -9 l 16 0 Z" fill="#fbfaf6" />
    </g>
  </g>
);

// ---------------------------------------------------------------- b429–b430: Samsun — sent to restore order; in fact organizing resistance
const samsun = (c: Ctx) => {
  const s = c.sec;
  const fact = wf(430, "fact");
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="SAMSUN · MAY 1919" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="OFFICIALLY: SENT TO RESTORE ORDER" o={ramp(c.abs, c.from + 0.3) * (1 - ramp(c.abs, fact - 0.4, 0.3))} size={30} />
      <Tag x={960} y={150} text="IN FACT: ORGANIZING A NATIONAL RESISTANCE" o={ramp(c.abs, fact - 0.2)} size={30} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <rect x={-60} y={840} width={2040} height={320} fill="#4a8ab0" stroke={INK} strokeWidth={5} />
      <path d="M 520 1140 L 520 880 L 1980 880 L 1980 1140 Z" fill="#c8b48a" stroke={INK} strokeWidth={5} />
      <g transform={`translate(260 ${850 + osc(s, 2, -4, 4)})`}>
        <path d="M -180 -40 L 180 -40 L 140 30 L -150 30 Z" fill="#5a4a3a" stroke={INK} strokeWidth={5} />
        <rect x={-30} y={-150} width={40} height={110} fill="#3a3a3a" stroke={INK} strokeWidth={4} />
      </g>
      {c.abs < fact ? (
        <Fig x={lerp(560, 760, Math.min(1, s / 2))} y={1012} scale={0.56} {...look("kemal")} walk={s < 2 ? s * 4 : undefined} holdR="papers" rightArm={60} mood="stern" />
      ) : (
        <>
          <Fig x={760} y={1012} scale={0.56} {...look("kemal")} holdR="none" rightArm={osc(s, 1.4, 90, 130)} leftArm={40} mood="stern" />
          {[0, 1, 2].map((i) => <Fig key={i} x={1040 + i * 180} y={1012} scale={0.5} {...look(i === 1 ? "official" : "mehmetcik")} hat={i === 1 ? "kalpak" : "kabalak"} hatColor={i === 1 ? "#3a3430" : undefined} facing={-1} holdR={i === 1 ? "papers" : "rifle"} rightArm={i === 1 ? 70 : osc(s + i, 1.2, 15, 40)} mood="happy" />)}
        </>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b442: Mehmed VI leaves the palace in secret
const exile = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="17 NOVEMBER 1922" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="MEHMED VI · THE 36TH SULTAN OF THE HOUSE OF OSMAN" o={ramp(c.abs, wf(442, "Mehmed") - 0.3)} size={26} />
      <Tag x={960} y={220} text="LEFT THE PALACE IN SECRET" o={ramp(c.abs, wf(442, "left") - 0.3)} size={26} dark={false} />
    </>}>
      <Sky id="cxNight" />
      <Moon x={1650} y={200} r={50} />
      <g transform="translate(420 880)">
        <rect x={-380} y={-420} width={760} height={420} fill="#d8d0c0" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-330 + i * 140} y={-340} width={80} height={150} rx={30} fill={i === 2 ? "#f7d878" : "#3a3a4a"} stroke={INK} strokeWidth={4} />)}
        <rect x={-60} y={-160} width={120} height={160} fill="#4a3424" stroke={INK} strokeWidth={4} />
      </g>
      <Paving y={880} c="#5a5a62" />
      <rect x={1300} y={880} width={680} height={280} fill="#1f3a5a" stroke={INK} strokeWidth={5} />
      <g transform={`translate(1640 ${880 + osc(s, 2, -3, 3)})`}>
        <path d="M -150 -30 L 150 -30 L 120 20 L -120 20 Z" fill="#8a8a92" stroke={INK} strokeWidth={4} />
      </g>
      <Fig x={lerp(520, 1160, Math.min(1, s / 9))} y={1012} scale={0.5} {...look("mehmed6")} walk={s * 3} holdR="suitcase" rightArm={10} lean={6} mood="worried" />
      <Fig x={lerp(380, 1020, Math.min(1, s / 9))} y={1012} scale={0.46} {...look("official")} coat="#2a2a2a" walk={s * 3 + 1} holdR="lantern" rightArm={40} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b448: the Republic of Turkey, 29 October 1923
const republic = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="ANKARA · 29 OCTOBER 1923" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="THE REPUBLIC OF TURKEY IS PROCLAIMED" o={ramp(c.abs, wf(448, "Republic") - 0.4)} size={30} />
      <Tag x={960} y={220} text="PRESIDENT: MUSTAFA KEMAL" o={ramp(c.abs, wf(448, "president") - 0.4)} size={26} dark={false} />
    </>}>
      <Sky id="cxDay" />
      <g transform="translate(1300 880)">
        <rect x={-420} y={-360} width={840} height={360} fill="#e8c8a8" stroke={INK} strokeWidth={5} />
        <path d="M -460 -360 L 460 -360 L 420 -420 L -420 -420 Z" fill="#b8584a" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-370 + i * 130} y={-300} width={70} height={130} rx={8} fill="#cfe6f2" stroke={INK} strokeWidth={4} />)}
        <rect x={-60} y={-150} width={120} height={150} fill="#6a4426" stroke={INK} strokeWidth={4} />
      </g>
      <Paving y={880} c="#d8c8a8" />
      <TrFlag x={400} y={1012} k={1.1} wave={osc(s, 1.4, -4, 4)} />
      <Fig x={720} y={1012} scale={0.6} {...look("ataturk")} holdR="none" rightArm={osc(s, 1.6, 110, 140)} leftArm={40} mood="happy" />
      {[0, 1, 2].map((i) => <Fig key={i} x={1080 + i * 170} y={1012} scale={0.48} {...look("official")} hat="kalpak" hatColor="#3a3430" coat={["#2a2a3a", "#3a4a3a", "#4a3a2a"][i]} facing={-1} holdR="none" rightArm={osc(s + i * 0.4, 1.2, 120, 160)} mood="happy" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b450–b451: the House of Osman ordered out within days
const familyExile = (c: Ctx) => {
  const s = c.sec;
  const tr = Math.max(0, c.abs - wf(451, "banned"));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="MARCH 1924" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="THE HOUSE OF OSMAN · ORDERED OUT WITHIN DAYS" o={ramp(c.abs, wf(450, "ordered") - 0.4)} size={28} />
      <Tag x={960} y={220} text="AFTER 600+ YEARS · BANNED FROM THE LAND IT HAD RULED" o={ramp(c.abs, wf(451, "banned") - 0.4)} size={24} dark={false} />
    </>}>
      <Sky id="cxDusk" />
      <rect x={-60} y={880} width={2040} height={280} fill="#8a7a6a" stroke={INK} strokeWidth={5} />
      <rect x={-60} y={860} width={2040} height={14} fill="#4a4a4a" />
      <g transform={`translate(${1250 + tr * 220} 860)`}>
        <rect x={-300} y={-220} width={420} height={190} rx={10} fill="#3a5a3a" stroke={INK} strokeWidth={5} />
        {[0, 1, 2].map((i) => <rect key={i} x={-270 + i * 130} y={-190} width={90} height={70} fill="#f7d878" stroke={INK} strokeWidth={3} />)}
        <rect x={150} y={-250} width={260} height={220} rx={10} fill="#2a2a2a" stroke={INK} strokeWidth={5} />
        <rect x={330} y={-330} width={50} height={80} fill="#2a2a2a" stroke={INK} strokeWidth={4} />
        {[-220, -60, 200, 330].map((x) => <circle key={x} cx={x} cy={-14} r={26} fill="#5a5a5a" stroke={INK} strokeWidth={4} />)}
      </g>
      <g opacity={1 - ramp(c.abs, wf(451, "banned") - 0.9, 0.6)}>
        {[0, 1, 2, 3].map((i) => {
          const k = Math.min(1, s / 6);
          return <Fig key={i} x={lerp(160 + i * 170, 760 + i * 150, k)} y={1012} scale={i === 3 ? 0.4 : 0.48} {...look(i === 2 ? "armenianW" : "official")} coat={i === 2 ? "#4a3a5a" : i === 1 ? "#2a2a3a" : i === 0 ? "#1f2433" : undefined} hat={i === 2 ? "scarf" : undefined} walk={k < 1 ? s * 3 + i : undefined} holdR="suitcase" rightArm={10} mood="worried" />;
        })}
      </g>
    </Stage>
  );
};

export const p16: Shot[] = [
  { b: 426, kind: "draw", note: "Archive: Sultan Mehmed VI, photo by George Grantham Bain (PD), framed; host; HE HOPED: COOPERATE, AND THE EMPIRE MIGHT SURVIVE", draw: (c: Ctx) => (
    <Photo c={c} img="mehmed6.jpg" cap="SULTAN MEHMED VI" sub="George Grantham Bain · public domain" w={660} h={880} x={760} focus={[0.5, 0.3]} zoom={1.08} mood="grumpy">
      <Tag x={760} y={1050} text="HIS HOPE: COOPERATE, AND THE EMPIRE MIGHT SURVIVE" o={ramp(c.abs, wf(426, "hoped") - 0.3)} size={22} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  {
    b: 427,
    kind: "terrain",
    note: "3D map: a blue Greek arrow lands at Izmir (Smyrna), MAY 1919 · WITH ALLIED APPROVAL; then Samsun pinned — the same week, Mustafa Kemal lands; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 31.0, lat: 39.4, dist: 1800, pitch: 58 },
      { at: 1, lon: 31.6, lat: 39.8, dist: 1700, pitch: 60 },
    ],
    date: "May 1919",
    host: "r",
    mood: "surprised",
    layers: [
      { route: [[24.5, 38.0], [26.3, 38.4], [27.0, 38.42]], color: "#4a8ae0", dash: false, w: 12, at: 0.03, dur: 1.2 },
      { pin: PL.izmir, title: "IZMIR (SMYRNA)", sub: "Greek troops land · Allied approval", box: [25.0, 36.6], t: wf(427, "Izmir") - 0.4 },
      { pin: PL.samsun, title: "SAMSUN", sub: "the same week · Mustafa Kemal lands", box: [32.0, 43.0], t: wf(428, "Samsun") - 0.4 },
    ],
  },
  { b: 429, kind: "draw", note: "Samsun harbour: Mustafa Kemal steps ashore with orders, then rallies officers and soldiers; OFFICIALLY: SENT TO RESTORE ORDER → IN FACT: ORGANIZING A NATIONAL RESISTANCE; host", draw: samsun },
  { b: 431, kind: "card", note: "Host card: SEVRES — August 1920, signed by the sultan's government", title: "AUGUST 1920", host: "r", mood: "grumpy", body: { num: "SEVRES", caption: "the treaty signed by the sultan's government", still: true } },
  { b: 432, kind: "draw", note: "Archive: a map of the Treaty of Sevres partition (PD, Str1977), framed; host; tags step through: ZONES FOR GREECE, ITALY, FRANCE → AN ARMENIAN STATE → POSSIBLE KURDISH AUTONOMY → THE STRAITS UNDER INTERNATIONAL CONTROL", draw: (c: Ctx) => {
    const steps: [string, number][] = [["ONLY PART OF ANATOLIA LEFT TO THE OTTOMANS", c.from], ["ZONES FOR GREECE · ITALY · FRANCE", wf(432, "zones")], ["AN ARMENIAN STATE IN THE EAST", wf(432, "Armenian")], ["POSSIBLE KURDISH AUTONOMY", wf(432, "Kurdish")], ["THE STRAITS UNDER INTERNATIONAL CONTROL", wf(432, "straits")]];
    return (
      <Photo c={c} img="sevres_map.png" cap="THE TREATY OF SEVRES, 1920" sub="Map of the planned partition · Str1977 · public domain" w={1120} h={808} x={800} focus={[0.5, 0.5]} zoom={1.02} mood="grumpy">
        {steps.map(([t, at], i) => {
          const next = steps[i + 1]?.[1] ?? 1e9;
          return <Tag key={t} x={800} y={1050} text={t} o={ramp(c.abs, at - 0.2, 0.3) * (1 - ramp(c.abs, next - 0.4, 0.3))} size={26} />;
        })}
      </Photo>
    );
  }, sfx: [[0.02, "archive"]] },
  { b: 433, kind: "close", note: "Host close-up: FOR MANY TURKS — A DEATH SENTENCE", heading: "FOR MANY TURKS: A DEATH SENTENCE", mood: "grumpy" },
  {
    b: 434,
    kind: "terrain",
    note: "3D map: ANKARA REJECTS IT; the blue Greek advance from Izmir toward Ankara is stopped at the Sakarya (1921); then a red arrow drives from Afyon back to the sea at Izmir (AUGUST 1922); host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 30.0, lat: 39.0, dist: 1400, pitch: 58 },
      { at: 1, lon: 29.8, lat: 38.9, dist: 1300, pitch: 60 },
    ],
    date: "1920–1922",
    host: "r",
    mood: "surprised",
    layers: [
      { city: PL.ankara, text: "ANKARA", capital: true, at: 0.02 },
      { label: [32.8, 40.75], text: "REJECTS SEVRES", size: 30, small: true, t: wf(434, "rejected") - 0.3 },
      { route: [[27.14, 38.42], [29.4, 38.7], [30.5, 39.4], [31.3, 39.6]], color: "#4a8ae0", dash: false, w: 12, t: wf(435, "1921") - 0.5, dur: 1.6 },
      { pin: PL.sakarya, title: "SAKARYA · 1921", sub: "the Greek march on Ankara stopped", box: [32.2, 37.7], t: wf(435, "Sakarya") - 0.3 },
      { route: [[30.3, 38.8], [29.4, 38.6], [28.2, 38.5], [27.2, 38.43]], color: P.crimson, dash: false, w: 14, t: wf(436, "broke") - 0.3, dur: 1.6 },
      { label: [28.6, 37.6], text: "AUGUST 1922 · TO THE SEA", size: 32, t: wf(436, "sea") - 0.5 },
    ],
  },
  { b: 437, kind: "draw", note: "Archive: a postcard of the great fire of Smyrna, 14 September 1922 (PD), framed; host; MUCH OF IZMIR DESTROYED · ESPECIALLY ITS GREEK AND ARMENIAN QUARTERS → WHO STARTED IT · STILL DISPUTED", draw: (c: Ctx) => (
    <Photo c={c} img="smyrna_fire.jpg" cap="THE FIRE OF SMYRNA, 14 SEPTEMBER 1922" sub="Contemporary postcard · public domain" w={1140} h={730} x={800} focus={[0.5, 0.45]} zoom={1.06} mood="grumpy">
      <Tag x={800} y={1046} text="ESPECIALLY THE GREEK AND ARMENIAN QUARTERS" o={ramp(c.abs, wf(437, "Greek") - 0.4) * (1 - ramp(c.abs, wf(438, "Who") - 0.4, 0.3))} size={24} />
      <Tag x={800} y={1046} text="WHO STARTED IT · STILL DISPUTED" o={ramp(c.abs, wf(438, "Who") - 0.2)} size={26} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 439, kind: "draw", note: "Archive: Greek refugees crowd the port of Mudanya, 28 August 1922 (PD), framed; host; TENS OF THOUSANDS OF CHRISTIANS FLED BY SEA", draw: (c: Ctx) => (
    <Photo c={c} img="pop_exchange.jpg" cap="REFUGEES AT THE PORT OF MUDANYA, 28 AUGUST 1922" sub="Unknown photographer · public domain" w={1100} h={784} x={800} focus={[0.5, 0.5]} zoom={1.06} mood="grumpy">
      <Tag x={800} y={1050} text="TENS OF THOUSANDS OF CHRISTIANS FLED BY SEA" o={ramp(c.abs, wf(439, "Christians") - 0.4)} size={24} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 440, kind: "close", note: "Host close-up: NOW ANKARA WAS THE REAL GOVERNMENT", heading: "NOW ANKARA WAS THE REAL GOVERNMENT", mood: "smug" },
  { b: 441, kind: "card", note: "Host card: ABOLISHED — 1 November 1922, the sultanate, by the national assembly", title: "1 NOVEMBER 1922", host: "r", mood: "surprised", body: { num: "ABOLISHED", caption: "the sultanate · by the national assembly in Ankara", still: true } },
  { b: 442, kind: "draw", note: "Night: Mehmed VI walks out of the palace with a suitcase toward a launch on the water, an aide with a lantern; 17 NOVEMBER 1922 / MEHMED VI · THE 36TH SULTAN OF THE HOUSE OF OSMAN / LEFT THE PALACE IN SECRET", draw: exile },
  { b: 442, w: 22, kind: "draw", note: "Archive: the British battleship HMS Malaya (PD), framed; host; INTO EXILE ABOARD HMS MALAYA", draw: (c: Ctx) => (
    <Photo c={c} img="hms_malaya.jpg" cap="HMS MALAYA" sub="UK Government photograph · public domain" w={1140} h={746} x={800} focus={[0.5, 0.5]} zoom={1.06} mood="surprised">
      <Tag x={800} y={1046} text="INTO EXILE ABOARD A BRITISH WARSHIP" o={ramp(c.abs, wf(442, "exile") - 0.6)} size={26} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 443, kind: "text", note: "Text card (grave): He died in Italy in 1926.", lines: ["Mehmed VI", "died in exile in Italy, in 1926."] },
  { b: 444, kind: "draw", note: "Archive: the Greek government's edition of the Lausanne treaties, 1923 (PD), framed; host; 24 JULY 1923 · SEVRES REPLACED · THE BORDERS OF A NEW TURKEY", draw: (c: Ctx) => (
    <Photo c={c} img="lausanne.jpg" cap="THE TREATY OF LAUSANNE, 1923" sub="The Greek government's printed edition · public domain" w={690} h={866} x={760} focus={[0.5, 0.4]} zoom={1.04} mood="smug">
      <Tag x={760} y={1048} text="24 JULY 1923 · THE BORDERS OF A NEW TURKEY" o={ramp(c.abs, wf(444, "borders") - 0.6)} size={24} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  {
    b: 445,
    kind: "terrain",
    note: "3D map of the Aegean: two flows cross — Orthodox Christians from Anatolia to Greece (blue), Muslims from Greece to Anatolia (red); 1,000,000+ / ~400,000; MOST TO PLACES THEY HAD NEVER LIVED; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 25.5, lat: 39.0, dist: 1500, pitch: 58 },
      { at: 1, lon: 25.8, lat: 38.8, dist: 1400, pitch: 60 },
    ],
    date: "1923",
    host: "r",
    mood: "grumpy",
    layers: [
      { label: [25.8, 41.9], text: "THE POPULATION EXCHANGE", size: 36, at: 0.03 },
      { route: [[28.5, 38.9], [26.5, 38.6], [24.5, 38.3], [23.2, 38.1]], color: "#4a8ae0", dash: false, w: 13, t: wf(446, "Orthodox") - 0.5, dur: 1.6 },
      { label: [25.6, 37.3], text: "1,000,000+ ORTHODOX CHRISTIANS →", size: 26, small: true, t: wf(446, "Orthodox") - 0.2 },
      { route: [[22.4, 40.4], [24.2, 40.3], [26.2, 40.2], [27.6, 40.3]], color: P.crimson, dash: false, w: 13, t: wf(446, "Muslims") - 0.5, dur: 1.6 },
      { label: [25.0, 40.9], text: "← ~400,000 MUSLIMS", size: 26, small: true, t: wf(446, "Muslims") - 0.2 },
      { label: [25.6, 36.3], text: "MOST TO PLACES THEY HAD NEVER LIVED", size: 30, t: wf(446, "never") - 0.5 },
    ],
  },
  {
    b: 447,
    kind: "terrain",
    note: "3D map: Ankara pinned with a gold star — THE NEW CAPITAL · 13 OCTOBER 1923; Istanbul dimmed; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 31.0, lat: 40.0, dist: 1200, pitch: 58 },
      { at: 1, lon: 32.0, lat: 39.9, dist: 1100, pitch: 60 },
    ],
    date: "1923",
    host: "r",
    mood: "surprised",
    layers: [
      { city: PL.istanbul, text: "ISTANBUL", at: 0.02 },
      { pin: PL.ankara, title: "ANKARA · THE NEW CAPITAL", sub: "13 October 1923", box: [34.6, 41.6], t: wf(447, "Ankara") - 0.4 },
      { pulse: PL.ankara, color: P.gold, t: wf(447, "capital") - 0.3 },
    ],
  },
  { b: 448, kind: "draw", note: "Ankara: Mustafa Kemal waves beside a red Turkish flag in front of the assembly building; deputies in kalpaks cheer; ANKARA · 29 OCTOBER 1923 / THE REPUBLIC OF TURKEY IS PROCLAIMED / PRESIDENT: MUSTAFA KEMAL", draw: republic },
  { b: 449, kind: "draw", note: "Archive: Abdulmecid II, the last caliph, photographed by Jean Pascal Sebah (PD), framed; host; 3 MARCH 1924 · THE CALIPHATE ABOLISHED", draw: (c: Ctx) => (
    <Photo c={c} img="abdulmejid2.jpg" cap="ABDULMECID II · THE LAST CALIPH" sub="Jean Pascal Sebah · public domain" w={660} h={890} x={760} focus={[0.5, 0.35]} zoom={1.06} mood="surprised">
      <Tag x={760} y={1050} text="3 MARCH 1924 · THE CALIPHATE ABOLISHED" o={ramp(c.abs, wf(449, "caliphate") - 0.4)} size={26} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 450, kind: "draw", note: "Dusk at a station: members of the House of Osman walk with suitcases to a waiting train and board it, then it pulls away; MARCH 1924 / THE HOUSE OF OSMAN · ORDERED OUT WITHIN DAYS / AFTER 600+ YEARS · BANNED FROM THE LAND IT HAD RULED", draw: familyExile },
  { b: 452, kind: "close", note: "Host close-up: BUT IT LEFT MORE THAN A FAMILY", heading: "BUT IT LEFT MORE THAN A FAMILY", mood: "smug" },
];

void Narrator;
