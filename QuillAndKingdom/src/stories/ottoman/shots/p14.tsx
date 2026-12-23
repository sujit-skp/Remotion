// Part 14 (32:30–35:00) = the Hamidian massacres (1894–96), the Young Turks and 1908, 1909, Libya 1911, the Balkan Wars,
// the 1913 coup, Enver–Talat–Cemal, the German alliance, the Black Sea raid, Sarikamis, Gallipoli (chapter 15 "The last
// war" opens at 34:09).
// Archive: the 1908 constitution postcard (PD), Enver Pasha (PD), Talat Pasha (PD), an SMS Goeben postcard (CC BY-SA 3.0),
// "The landing at Anzac", a 1915 Brookes postcard (PD).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { Chip, Fig, HagiaSophia, Narrator, Paving, Photo, Sky, Smoke, Stage, Tag, INK, lerp, look, osc, popIn, ramp, wf } from "../draw";

const OttFlag: React.FC<{ x: number; y: number; k?: number; wave?: number }> = ({ x, y, k = 1, wave = 0 }) => (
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

// ---------------------------------------------------------------- b375: a secret meeting of young officers
const secretMeeting = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.02} z1={1.06} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="A NEW GENERATION OF OFFICERS AND OFFICIALS" o={ramp(c.abs, wf(375, "generation") - 0.4)} size={28} />
      <Tag x={960} y={220} text="MANY TRAINED IN THE SULTAN'S OWN SCHOOLS" o={ramp(c.abs, wf(375, "trained") - 0.4)} size={24} dark={false} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#2a2a3a" />
      <rect x={-60} y={880} width={2040} height={300} fill="#3a2e26" stroke={INK} strokeWidth={5} />
      <ellipse cx={960} cy={640} rx={520} ry={360} fill="#f7d878" opacity={0.18 + osc(s, 1.3, 0, 0.05)} />
      <rect x={700} y={780} width={520} height={30} fill="#6a4426" stroke={INK} strokeWidth={5} />
      <rect x={720} y={810} width={20} height={80} fill="#6a4426" />
      <rect x={1180} y={810} width={20} height={80} fill="#6a4426" />
      <rect x={900} y={740} width={20} height={40} fill="#fbfaf6" stroke={INK} strokeWidth={3} />
      <path d={`M 910 ${738 - osc(s, 0.6, 0, 6)} q -10 -20 0 -34 q 10 14 0 34 Z`} fill="#f7a030" />
      <rect x={1000} y={758} width={140} height={22} fill="#f7ecd2" stroke={INK} strokeWidth={3} />
      <Fig x={560} y={1012} scale={0.54} {...look("youngTurk")} holdR="papers" rightArm={osc(s, 1.6, 60, 90)} lean={10} mood="sly" />
      <Fig x={1360} y={1012} scale={0.54} {...look("youngTurk")} coat="#3a4a5a" facing={-1} holdR="none" rightArm={osc(s, 1.4, 70, 110)} lean={10} mood="sly" />
      <Fig x={1560} y={1012} scale={0.5} {...look("talat")} facing={-1} holdR="none" rightArm={osc(s, 1.8, 50, 80)} lean={6} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b378–b379: Macedonia, July 1908 → the constitution restored
const rebellion1908 = (c: Ctx) => {
  const s = c.sec;
  const gave = wf(379, "gave");
  const after = c.abs > gave - 0.3;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text={after ? "ISTANBUL · JULY 1908" : "MACEDONIA · JULY 1908"} o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="ARMY UNITS IN MACEDONIA REBEL" o={ramp(c.abs, wf(378, "rebelled") - 0.4) * (1 - ramp(c.abs, gave - 0.5, 0.3))} size={30} />
      <Tag x={960} y={150} text="THE CONSTITUTION RESTORED" o={ramp(c.abs, wf(379, "restored") - 0.4)} size={32} />
    </>}>
      <Sky id="cxDay" />
      <Paving y={880} c={after ? "#d8c8a8" : "#b8a878"} />
      {!after ? (
        [0, 1, 2, 3].map((i) => (
          <Fig key={i} x={lerp(200 + i * 200, 500 + i * 200, Math.min(1, s / 3))} y={1012} scale={0.5} {...look(i === 1 ? "youngTurk" : "mehmetcik")} hat={i === 1 ? "kalpak" : "fez"} hatColor={i === 1 ? "#3a3430" : P.crimson} walk={s < 3 ? s * 5 + i : undefined} holdR={i === 1 ? "flag" : "rifle"} rightArm={i === 1 ? 140 : 15} mood="angry" />
        ))
      ) : (
        <>
          <rect x={760} y={760} width={400} height={30} fill="#6a4426" stroke={INK} strokeWidth={5} />
          <rect x={780} y={790} width={20} height={90} fill="#6a4426" />
          <rect x={1120} y={790} width={20} height={90} fill="#6a4426" />
          <g transform={`translate(960 730) scale(${popIn(c.abs, gave)})`}>
            <rect x={-110} y={-30} width={220} height={60} fill="#f7ecd2" stroke={INK} strokeWidth={4} />
            <text x={0} y={8} textAnchor="middle" fontFamily="Cinzel" fontWeight={700} fontSize={20} fill={P.crimson}>CONSTITUTION</text>
          </g>
          <Fig x={640} y={1012} scale={0.58} {...look("abdulhamid")} holdR="seal" rightArm={osc(s, 1.6, 60, 90)} mood="worried" />
          <Fig x={1300} y={1012} scale={0.54} {...look("youngTurk")} facing={-1} holdR="flag" rightArm={150} mood="happy" />
        </>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b381: a shared homeland, for a few months
const sharedHomeland = (c: Ctx) => {
  const s = c.sec;
  const crowd: [string, Record<string, unknown>][] = [
    ["official", {}],
    ["armenianM", {}],
    ["greekPriest", { holdR: "none" }],
    ["arabFighter", { holdR: "none", mood: "happy" }],
    ["official", { coat: "#3a5a4a", hat: "fedora", hatColor: "#2a2a2a", hair: "western" }],
    ["armenianW", {}],
  ];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={150} text="FOR A FEW MONTHS · A SHARED HOMELAND?" o={ramp(c.abs, c.from + 0.3)} size={30} />}>
      <Sky id="cxDay" />
      <HagiaSophia x={1500} y={860} s={0.6} />
      <Paving y={880} c="#d8c8a8" />
      <OttFlag x={240} y={1012} k={0.9} wave={osc(s, 1.4, -4, 4)} />
      {crowd.map(([k, extra], i) => (
        <Fig key={i} x={420 + i * 215} y={1012} scale={0.48} {...look(k as "official")} {...(extra as object)} facing={i % 2 ? -1 : 1} holdR="none" rightArm={osc(s + i * 0.3, 1.2, 120, 160)} leftArm={osc(s + i * 0.3, 1.2, 40, 80)} mood="happy" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b385: refugees walk toward Istanbul
const refugees = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="1912–1913" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={760} y={150} text="HUNDREDS OF THOUSANDS OF MUSLIM REFUGEES" o={ramp(c.abs, c.from + 0.3)} size={28} />
      <Tag x={760} y={220} text="TOWARD ISTANBUL" o={ramp(c.abs, wf(385, "Istanbul") - 0.4)} size={24} dark={false} />
    </>}>
      <Sky id="cxSmoke" />
      <HagiaSophia x={1620} y={860} s={0.5} />
      <rect x={-60} y={860} width={2040} height={280} fill="#a8986a" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => (
        <Fig key={i} x={lerp(-100 + i * 260, 300 + i * 260, Math.min(1, s / 4.5))} y={1012 - (i % 2) * 8} scale={0.48} {...look(i % 2 ? "refugee" : "muslimRefugee")} hatColor={i % 2 ? "#5a4a3a" : undefined} walk={s * 4 + i} holdR={i % 2 ? "suitcase" : "none"} rightArm={i % 2 ? 15 : 40} mood="worried" />
      ))}
      <g transform={`translate(${lerp(1000, 1300, Math.min(1, s / 4.5))} 960)`}>
        <rect x={-110} y={-90} width={220} height={70} fill="#8a6040" stroke={INK} strokeWidth={5} />
        <path d="M -100 -90 Q -40 -150 20 -100 Q 60 -140 100 -90 Z" fill="#d8c8a0" stroke={INK} strokeWidth={4} />
        <circle cx={-70} cy={-14} r={32} fill="#6a4426" stroke={INK} strokeWidth={5} />
        <circle cx={70} cy={-14} r={32} fill="#6a4426" stroke={INK} strokeWidth={5} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b386: the raid on the government, January 1913
const raid1913 = (c: Ctx) => {
  const s = c.sec;
  const open = ramp(c.abs, c.from + 0.6, 0.4);
  return (
    <Stage c={c} z0={1.02} z1={1.07} focus={[960, 640]} over={<>
      <Chip text="ISTANBUL · JANUARY 1913" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="OFFICERS STORM THE GOVERNMENT · SEIZE POWER" o={ramp(c.abs, wf(386, "stormed") - 0.4)} size={28} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#e0d2b0" />
      <rect x={-60} y={880} width={2040} height={300} fill="#8a6a4a" stroke={INK} strokeWidth={5} />
      <rect x={1180} y={360} width={380} height={520} fill="#3a2a22" stroke={INK} strokeWidth={6} />
      <rect x={1180} y={360} width={190 * (1 - open)} height={520} fill="#7a5232" stroke={INK} strokeWidth={5} />
      <rect x={1560 - 190 * (1 - open)} y={360} width={190 * (1 - open)} height={520} fill="#7a5232" stroke={INK} strokeWidth={5} />
      <rect x={1000} y={760} width={120} height={120} fill="#7a5232" stroke={INK} strokeWidth={4} />
      <Fig x={760} y={1012} scale={0.54} {...look("official")} holdR="papers" leftArm={150} rightArm={osc(s, 0.8, 120, 160)} mood="surprised" />
      {[0, 1, 2].map((i) => <Fig key={i} x={lerp(1420 + i * 120, 1080 + i * 160, ramp(c.abs, c.from + 0.9, 1.2))} y={1012} scale={0.52} {...look(i === 0 ? "enver" : "youngTurk")} facing={-1} walk={s * 5 + i} holdR={i === 0 ? "none" : "rifle"} rightArm={i === 0 ? 130 : 15} mood="angry" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b389: the secret alliance with Germany, August 1914
const alliance = (c: Ctx) => {
  const s = c.sec;
  const signed = wf(389, "signed");
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="AUGUST 1914" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="A SECRET ALLIANCE WITH GERMANY" o={ramp(c.abs, wf(389, "secret") - 0.4)} size={32} />
      <Tag x={960} y={220} text="AGREED BY A FEW LEADERS · MOST MINISTERS NOT TOLD" o={ramp(c.abs, signed - 0.2)} size={24} dark={false} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#d8c8a8" />
      <rect x={-60} y={880} width={2040} height={300} fill="#7a5a3a" stroke={INK} strokeWidth={5} />
      <rect x={640} y={760} width={560} height={30} fill="#5a3a22" stroke={INK} strokeWidth={5} />
      <rect x={660} y={790} width={20} height={90} fill="#5a3a22" />
      <rect x={1160} y={790} width={20} height={90} fill="#5a3a22" />
      <g transform="translate(920 748) rotate(-3)">
        <rect x={-110} y={-14} width={220} height={22} fill="#fbfaf6" stroke={INK} strokeWidth={3} />
        {c.abs > signed && <path d="M -60 -2 q 20 -10 40 0 t 40 0" fill="none" stroke="#1f2a6a" strokeWidth={3} />}
      </g>
      <Fig x={480} y={1012} scale={0.56} {...look("enver")} holdR="none" rightArm={osc(s, 1.6, 60, 90)} lean={6} mood="smug" />
      <Fig x={700} y={1012} scale={0.54} {...look("talat")} holdR="brush" rightArm={c.abs > signed ? 70 : osc(s, 1.4, 60, 80)} lean={10} mood="stern" />
      <Fig x={1340} y={1012} scale={0.56} {...look("youngTurk")} coat="#6a6e6a" trim="#1f1f1f" hat="pickel" hatColor="#1f1f1f" holdR="none" facing={-1} rightArm={osc(s, 2, 70, 100)} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b394–b395: Sarikamis — little winter gear
const sarikamis = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.02} z1={1.07} focus={[960, 640]} over={<>
      <Chip text="SARIKAMIS · WINTER 1914–15" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="LITTLE WINTER GEAR" o={ramp(c.abs, wf(394, "winter") - 0.4)} size={30} />
      <Tag x={960} y={220} text="TENS OF THOUSANDS DIED · MANY FROZEN TO DEATH" o={ramp(c.abs, wf(395, "Tens") - 0.3)} size={26} dark={false} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#9aa8b8" />
      <path d="M -60 860 L 300 420 L 640 760 L 1000 360 L 1380 760 L 1700 480 L 1980 800 L 1980 900 L -60 900 Z" fill="#e8eef4" stroke={INK} strokeWidth={5} />
      <rect x={-60} y={880} width={2040} height={300} fill="#f4f7fa" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => (
        <Fig key={i} x={lerp(300 + i * 230, 460 + i * 230, Math.min(1, s / 6))} y={1012 - (i % 2) * 8} scale={0.48} {...look("mehmetcik")} walk={s * 2.5 + i} lean={10} leftArm={40} rightArm={15} mood="worried" />
      ))}
      {Array.from({ length: 40 }, (_, i) => {
        const x = (i * 157) % 1960;
        const y = ((i * 97 + s * (60 + (i % 5) * 14)) % 1100) - 40;
        return <circle key={i} cx={x + Math.sin(s + i) * 14} cy={y} r={4 + (i % 3)} fill="#ffffff" opacity={0.9} />;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b398: held on the beaches and cliffs for eight months
const trenches = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="GALLIPOLI · APRIL 1915 – JANUARY 1916" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="HELD ON THE BEACHES AND CLIFFS FOR EIGHT MONTHS" o={ramp(c.abs, c.from + 0.3)} size={26} />
      <Tag x={960} y={220} text="THEN · WITHDRAWAL" o={ramp(c.abs, wf(398, "withdrew") - 0.4)} size={26} dark={false} />
    </>}>
      <Sky id="cxSmoke" />
      <rect x={-60} y={880} width={2040} height={280} fill="#4a8ab0" stroke={INK} strokeWidth={5} />
      <path d="M 700 1140 L 700 560 Q 1000 470 1300 520 L 1980 470 L 1980 1140 Z" fill="#b89a6a" stroke={INK} strokeWidth={5} />
      <path d="M -60 1140 L -60 900 L 760 900 L 760 1140 Z" fill="#e8d4a0" stroke={INK} strokeWidth={5} />
      <rect x={1120} y={500} width={600} height={24} fill="#8a6a3a" stroke={INK} strokeWidth={4} />
      {[0, 1].map((i) => <Fig key={i} x={1300 + i * 200} y={510} scale={0.4} {...look("mehmetcik")} facing={-1} rightArm={osc(s + i, 1.2, 15, 40)} lean={-4} mood="stern" />)}
      {[0, 1].map((i) => <Fig key={i} x={260 + i * 200} y={1012} scale={0.46} {...look(i ? "tommy" : "anzac")} rightArm={osc(s + i, 1.2, 15, 40)} lean={8} mood="worried" />)}
      <Smoke x={1000} y={560} s={0.5} sec={s} c="#8a8280" />
    </Stage>
  );
};

export const p14: Shot[] = [
  { b: 371, kind: "close", note: "Host close-up: HIS REIGN'S DARK SIDE", heading: "HIS REIGN'S DARK SIDE", mood: "grumpy" },
  {
    b: 372,
    kind: "terrain",
    note: "3D map of eastern Anatolia: dark-red pulses on Armenian towns — Erzurum, Sasun, Van, Diyarbakir, Urfa; 1894–1896 · THE HAMIDIAN MASSACRES; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 40.0, lat: 39.0, dist: 1500, pitch: 58 },
      { at: 1, lon: 40.6, lat: 38.6, dist: 1350, pitch: 60 },
    ],
    date: "1894–1896",
    host: "r",
    mood: "grumpy",
    layers: [
      { label: [40.4, 41.6], text: "ARMENIANS IN EASTERN ANATOLIA", size: 32, small: true, t: wf(372, "Armenians") - 0.4 },
      { pulse: [41.27, 39.9], color: "#ff3b3b", t: wf(372, "massacres") - 0.3 },
      { pulse: [41.15, 38.4], color: "#ff3b3b", t: wf(372, "massacres") },
      { pulse: [43.38, 38.5], color: "#ff3b3b", t: wf(372, "swept") },
      { pulse: [40.22, 37.91], color: "#ff3b3b", t: wf(372, "Armenian") - 0.2 },
      { pulse: [38.79, 37.16], color: "#ff3b3b", t: wf(372, "villages") - 0.4 },
      { city: [41.27, 39.9], text: "ERZURUM", t: wf(372, "massacres") - 0.3 },
      { city: [43.38, 38.5], text: "VAN", t: wf(372, "swept") },
      { city: [40.22, 37.91], text: "DIYARBAKIR", t: wf(372, "Armenian") - 0.2 },
      { city: [38.79, 37.16], text: "URFA", t: wf(372, "villages") - 0.4 },
      { label: [40.6, 36.2], text: "THE HAMIDIAN MASSACRES", size: 40, t: wf(372, "massacres") },
    ],
  },
  { b: 373, kind: "card", note: "Host card: UP TO 300,000 — estimates of the dead range from about 100,000 to 300,000", title: "1894–1896", host: "r", mood: "grumpy", body: { num: "UP TO 300,000", caption: "estimates of the dead range from about 100,000 to 300,000", still: true } },
  { b: 374, kind: "close", note: "Host close-up: EUROPE PROTESTED. LITTLE WAS DONE.", heading: "EUROPE PROTESTED. LITTLE WAS DONE.", mood: "grumpy" },
  { b: 375, kind: "draw", note: "Night, by one candle: young officers and an official in a fez lean over secret papers at a table; A NEW GENERATION OF OFFICERS AND OFFICIALS / MANY TRAINED IN THE SULTAN'S OWN SCHOOLS", draw: secretMeeting },
  {
    b: 376,
    kind: "terrain",
    note: "3D map: Paris and Geneva (exiles) and Salonica (army garrisons in Macedonia) pinned; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 13.0, lat: 44.0, dist: 3300, pitch: 56 },
      { at: 1, lon: 14.0, lat: 43.5, dist: 3100, pitch: 58 },
    ],
    date: "1890s–1908",
    host: "r",
    mood: "smug",
    layers: [
      { city: [2.35, 48.86], text: "PARIS · EXILES", t: wf(376, "Paris") - 0.3 },
      { city: [6.14, 46.2], text: "GENEVA · EXILES", t: wf(376, "Geneva") - 0.3 },
      { city: [22.94, 40.64], text: "SALONICA · ARMY GARRISONS", dx: -250, dy: -120, t: wf(376, "army") - 0.3 },
      { label: [14.0, 39.0], text: "SECRET SOCIETIES", size: 40, t: wf(376, "secret") - 0.3 },
    ],
  },
  { b: 377, kind: "close", note: "Host close-up: 'THE YOUNG TURKS'", heading: "EUROPE CALLED THEM 'THE YOUNG TURKS'", mood: "smug" },
  { b: 378, kind: "draw", note: "Macedonia, July 1908: soldiers march with an officer holding a flag; then in Istanbul Abdul Hamid stamps the CONSTITUTION with his seal while the officer cheers; ARMY UNITS IN MACEDONIA REBEL → THE CONSTITUTION RESTORED", draw: rebellion1908 },
  { b: 380, kind: "draw", note: "Archive: a July 1908 postcard for the constitution, with Enver's portrait and a Greek inscription 'Long live the Fatherland! Long live the Nation! Long live Freedom!' (PD), framed; host; TURKS · ARMENIANS · GREEKS · ARABS · JEWS EMBRACED IN PUBLIC", draw: (c: Ctx) => (
    <Photo c={c} img="young_turks_1908.png" cap="A POSTCARD FOR THE CONSTITUTION, JULY 1908" sub="In Greek: 'Long live the Fatherland! Long live the Nation! Long live Freedom!' · public domain" w={1100} h={708} x={800} focus={[0.5, 0.45]} zoom={1.04} mood="happy">
      <Tag x={800} y={1046} text="TURKS · ARMENIANS · GREEKS · ARABS · JEWS EMBRACED IN PUBLIC" o={ramp(c.abs, wf(380, "Turks") - 0.3)} size={22} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 381, kind: "draw", note: "A street before Hagia Sophia: a crowd of different peoples waves and cheers beside a red Ottoman flag; FOR A FEW MONTHS · A SHARED HOMELAND?", draw: sharedHomeland },
  { b: 382, kind: "card", note: "Host card timeline: July 1908 constitution restored → April 1909 Abdul Hamid deposed", title: "IT DID NOT LAST", host: "r", mood: "grumpy", body: { timeline: [["1908", "constitution restored"], ["1909", "Abdul Hamid deposed"]] } },
  {
    b: 383,
    kind: "terrain",
    note: "3D map: an Italian arrow crosses from Sicily to Tripoli; 1911 · ITALY INVADES LIBYA; pin: one of the first bombs dropped from an airplane; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 15.0, lat: 35.5, dist: 1900, pitch: 58 },
      { at: 1, lon: 14.5, lat: 34.5, dist: 1750, pitch: 60 },
    ],
    date: "1911",
    host: "r",
    mood: "surprised",
    layers: [
      { label: [13.5, 39.3], text: "ITALY", size: 44, at: 0.05 },
      { route: [[14.5, 37.6], [14.0, 35.5], [13.4, 33.4]], color: "#3a9a5a", dash: false, w: 14, at: 0.08, dur: 1.4 },
      { pin: PL.tripoli, title: "LIBYA · 1911", sub: "one of the first bombs dropped from an airplane", box: [19.5, 31.0], t: wf(383, "bombs") - 0.6 },
    ],
  },
  {
    b: 384,
    kind: "terrain",
    note: "3D map: arrows from Serbia, Montenegro, Bulgaria and Greece converge on Ottoman Europe; 1912–1913 · THE BALKAN WARS / ALMOST ALL OF OTTOMAN EUROPE LOST; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 23.5, lat: 42.0, dist: 1500, pitch: 58 },
      { at: 1, lon: 24.0, lat: 41.6, dist: 1380, pitch: 60 },
    ],
    date: "1912–1913",
    host: "r",
    mood: "grumpy",
    layers: [
      { label: [23.5, 44.9], text: "THE BALKAN STATES ATTACK TOGETHER", size: 32, t: wf(384, "Balkan") - 0.3 },
      { route: [[21.0, 44.0], [21.4, 42.0]], color: "#4a8ae0", dash: false, w: 12, at: 0.05, dur: 1.0 },
      { route: [[25.5, 43.2], [26.4, 41.7]], color: "#4a8ae0", dash: false, w: 12, at: 0.1, dur: 1.0 },
      { route: [[22.4, 39.4], [22.9, 40.6]], color: "#4a8ae0", dash: false, w: 12, at: 0.15, dur: 1.0 },
      { route: [[19.3, 42.5], [19.6, 41.9]], color: "#4a8ae0", dash: false, w: 12, at: 0.2, dur: 1.0 },
      { label: [21.0, 44.2], text: "SERBIA", size: 24, small: true, at: 0.05 },
      { label: [25.6, 43.5], text: "BULGARIA", size: 24, small: true, at: 0.1 },
      { label: [21.2, 40.3], text: "GREECE", size: 24, small: true, at: 0.15 },
      { label: [19.0, 42.8], text: "MONTENEGRO", size: 24, small: true, at: 0.2 },
      { pulse: PL.edirne, color: P.crimson, t: wf(384, "lost") - 0.5 },
      { label: [24.0, 39.0], text: "ALMOST ALL OF OTTOMAN EUROPE LOST", size: 32, t: wf(384, "lost") - 0.3 },
    ],
  },
  { b: 385, kind: "draw", note: "Smoke sky: Muslim refugee families walk with bundles and an ox-cart toward Istanbul's domes; HUNDREDS OF THOUSANDS OF MUSLIM REFUGEES / TOWARD ISTANBUL", draw: refugees },
  { b: 386, kind: "draw", note: "Government hall, January 1913: the doors burst open, Enver and armed officers storm in; an official throws up his hands; OFFICERS STORM THE GOVERNMENT · SEIZE POWER", draw: raid1913 },
  { b: 387, kind: "draw", note: "Archive: Enver Pasha (PD), framed; host; THREE MEN: ENVER · TALAT · CEMAL", draw: (c: Ctx) => (
    <Photo c={c} img="enver_pasha.jpg" cap="ENVER PASHA" sub="Unidentified photographer · public domain" w={640} h={900} x={760} focus={[0.5, 0.3]} zoom={1.08} mood="grumpy">
      <Tag x={760} y={1050} text="THREE MEN: ENVER · TALAT · CEMAL" o={ramp(c.abs, wf(387, "three") - 0.3)} size={26} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 388, kind: "draw", note: "Archive: Talat Pasha at his desk (PD), framed; host; THE BIGGEST DECISION IN THE EMPIRE'S HISTORY", draw: (c: Ctx) => (
    <Photo c={c} img="talat_pasha.jpg" cap="TALAT PASHA" sub="Neue Photographische Gesellschaft, Berlin · public domain" w={1040} h={746} x={800} focus={[0.45, 0.4]} zoom={1.08} mood="surprised">
      <Tag x={800} y={1046} text="THE BIGGEST DECISION IN THE EMPIRE'S HISTORY" o={ramp(c.abs, wf(388, "biggest") - 0.3)} size={24} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 389, kind: "draw", note: "Enver and Talat sign a paper at a table with a German officer in a spiked helmet; AUGUST 1914 / A SECRET ALLIANCE WITH GERMANY / AGREED BY A FEW LEADERS · MOST MINISTERS NOT TOLD; host", draw: alliance },
  { b: 390, kind: "draw", note: "Archive: a pre-war postcard of the German battlecruiser SMS Goeben (CC BY-SA 3.0), framed; host; TWO GERMAN CRUISERS · ESCAPED THE BRITISH NAVY", draw: (c: Ctx) => (
    <Photo c={c} img="goeben.jpg" cap="SMS GOEBEN" sub="German battlecruiser · pre-war postcard · CC BY-SA 3.0" w={1120} h={692} x={800} focus={[0.5, 0.5]} zoom={1.06} mood="surprised">
      <Tag x={800} y={1046} text="TWO GERMAN CRUISERS · ESCAPED THE BRITISH NAVY" o={ramp(c.abs, wf(390, "German") - 0.3)} size={24} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  {
    b: 390,
    w: 16,
    kind: "terrain",
    note: "3D map: Russian Black Sea ports pulse — Odessa, Sevastopol, Novorossiysk; OCTOBER 1914 · RUSSIAN PORTS ATTACKED; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 33.5, lat: 44.0, dist: 1700, pitch: 58 },
      { at: 1, lon: 33.8, lat: 43.6, dist: 1600, pitch: 60 },
    ],
    date: "Oct 1914",
    host: "r",
    mood: "surprised",
    layers: [
      { pulse: [30.73, 46.48], color: "#ff3b3b", at: 0.05 },
      { pulse: PL.sevastopol, color: "#ff3b3b", at: 0.15 },
      { pulse: [37.77, 44.72], color: "#ff3b3b", at: 0.25 },
      { city: [30.73, 46.48], text: "ODESSA", at: 0.05 },
      { city: PL.sevastopol, text: "SEVASTOPOL", at: 0.15 },
      { city: [37.77, 44.72], text: "NOVOROSSIYSK", at: 0.25 },
      { label: [34.5, 42.8], text: "RUSSIAN PORTS ATTACKED", size: 38, at: 0.1 },
    ],
  },
  { b: 391, kind: "close", note: "Host close-up: THE EMPIRE WAS AT WAR", heading: "THE EMPIRE WAS AT WAR", mood: "surprised" },
  { b: 392, kind: "close", note: "Host close-up: THE FIRST DISASTER", heading: "THE FIRST DISASTER: THAT WINTER", mood: "grumpy" },
  {
    b: 393,
    kind: "terrain",
    note: "3D map: Enver's arrow climbs into the Caucasus mountains toward Sarikamis; pin SARIKAMIS · DEC 1914; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 41.5, lat: 40.0, dist: 1100, pitch: 58 },
      { at: 1, lon: 42.0, lat: 40.2, dist: 1000, pitch: 60 },
    ],
    date: "Dec 1914",
    host: "r",
    mood: "grumpy",
    layers: [
      { route: [[41.27, 39.9], [41.9, 40.4], [42.4, 40.35]], color: P.crimson, dash: false, w: 12, at: 0.05, dur: 1.6 },
      { pin: PL.sarikamis, title: "SARIKAMIS", sub: "Enver attacks the Russians · Dec 1914", box: [39.6, 41.3], t: wf(393, "Sarikamis") - 0.5 },
    ],
  },
  { b: 394, kind: "draw", note: "Snowy Caucasus peaks, snow falling: Ottoman soldiers trudge bent over through the snow; SARIKAMIS · WINTER 1914–15 / LITTLE WINTER GEAR / TENS OF THOUSANDS DIED · MANY FROZEN TO DEATH", draw: sarikamis },
  { b: 396, kind: "close", note: "Host close-up: THEN CAME GALLIPOLI", heading: "THEN CAME GALLIPOLI", mood: "surprised" },
  { b: 397, kind: "draw", note: "Archive: 'The landing at Anzac', a 25 April 1915 Brookes postcard (PD), framed; host; BRITISH · FRENCH · AUSTRALIAN · NEW ZEALAND · AND OTHERS", draw: (c: Ctx) => (
    <Photo c={c} img="gallipoli_anzac.jpg" cap="THE LANDING AT ANZAC, 25 APRIL 1915" sub="Brookes postcard · public domain" w={1140} h={690} x={800} focus={[0.5, 0.45]} zoom={1.08} mood="surprised">
      <Tag x={800} y={1046} text="BRITISH · FRENCH · AUSTRALIAN · NEW ZEALAND · AND OTHERS" o={ramp(c.abs, wf(397, "British") - 0.3)} size={22} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  {
    b: 397,
    w: 15,
    kind: "terrain",
    note: "3D map of the straits: landing arrows at Anzac Cove and Cape Helles on the Gallipoli peninsula; the aim — force the straits; host",
    map: "ot-straits",
    cam: [
      { at: 0, lon: 26.6, lat: 40.1, dist: 260, pitch: 58 },
      { at: 1, lon: 26.55, lat: 40.15, dist: 230, pitch: 60 },
    ],
    date: "April 1915",
    host: "r",
    mood: "grumpy",
    layers: [
      { route: [[25.95, 40.3], [26.27, 40.24]], color: "#4a8ae0", dash: false, w: 12, at: 0.02, dur: 0.8 },
      { route: [[25.95, 39.95], [26.18, 40.05]], color: "#4a8ae0", dash: false, w: 12, at: 0.08, dur: 0.8 },
      { city: [26.29, 40.24], text: "ANZAC COVE", at: 0.1 },
      { city: [26.18, 40.05], text: "CAPE HELLES", at: 0.15 },
      { route: [[26.3, 40.06], [26.4, 40.15], [26.55, 40.3], [26.75, 40.42]], color: P.gold, dash: true, w: 10, t: wf(397, "force") - 0.3, dur: 1.2 },
      { label: [27.05, 40.05], text: "THE AIM: FORCE THE STRAITS", size: 34, t: wf(397, "force") - 0.2 },
    ],
  },
  { b: 398, kind: "draw", note: "Gallipoli: Ottoman soldiers hold a trench on the cliff top; Anzac and British soldiers pinned on the beach below; smoke; HELD ON THE BEACHES AND CLIFFS FOR EIGHT MONTHS / THEN · WITHDRAWAL", draw: trenches },
  { b: 399, kind: "card", note: "Host card: 100,000+ — men died on both sides at Gallipoli", title: "GALLIPOLI", host: "r", mood: "grumpy", body: { num: "100,000+", caption: "men died on both sides", still: true } },
];

void Narrator;
