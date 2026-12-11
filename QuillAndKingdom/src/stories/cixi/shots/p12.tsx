// Part 12 (27:30–30:00): the end of chapter 5 (b231–b234: Guangxu's lesson) + chapter 6 "A hundred days and an island
// cage" to b248 (Yuan Shikai). Host: closes, the decree counter, the army map, a card.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Icon } from "../../../kit/icons";
import type { IconName } from "../../../kit/icons";
import { PL } from "../kit";
import {
  Chip, Desk, Edict, Fig, Gate, INK, Interior, Lake, Memorials, Narrator, PalaceWall, Pavilion, Paving, Sky, Stage, Tag, Throne, Cloud,
  lerp, look, osc, popIn, ramp, wf,
} from "../draw";
import type { Look } from "../draw";

const OFFICIAL = (coat: string): Look => ({ ...look("minister"), coat, holdR: "none" });
const NEW_ARMY: Look = { outfit: "uniform", coat: "#3a4a6a", trim: P.gold, hat: "peaked", hatColor: "#3a4a6a", hatBand: P.crimson, hair: "queue", mood: "stern" };

// ---------------------------------------------------------------- b231: the young emperor takes the humiliation hardest
const humiliated = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[760, 600]} over={<Tag x={760} y={1035} text="THE GUANGXU EMPEROR · AGED 23" o={ramp(c.abs, wf(231, "twenty-three-year-old"))} size={26} />}>
      <Interior dim={0.2} />
      <rect x={1100} y={250} width={560} height={420} fill="url(#cxSmoke)" stroke={INK} strokeWidth={8} />
      <line x1={1380} y1={250} x2={1380} y2={670} stroke={INK} strokeWidth={8} />
      <Desk x={700} y={960} w={460} />
      <Edict x={700} y={800} w={300} h={110} lines={3} title="SHIMONOSEKI" />
      <Fig x={980} y={990} scale={0.7} {...look("guangxu")} holdR="none" facing={1} nod={osc(s, 3, 10, 22)} leftArm={140} rightArm={140} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b232: he reads the reformers' books — Peter the Great, Meiji Japan
const books = (c: Ctx) => {
  const s = c.sec;
  const Book: React.FC<{ x: number; k: number; title: string; children: React.ReactNode; c: string }> = ({ x, k, title, children, c: col }) =>
    k <= 0 ? null : (
      <g transform={`translate(${x} 380) scale(${k}) rotate(${x < 900 ? -6 : 6})`}>
        <rect x={-170} y={-220} width={340} height={440} rx={10} fill={col} stroke={INK} strokeWidth={6} />
        <rect x={-150} y={-200} width={300} height={400} rx={6} fill="none" stroke={P.gold} strokeWidth={4} />
        <g>{children}</g>
        <text y={170} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={P.goldLight}>{title}</text>
      </g>
    );
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={960} y={1035} text="THE REFORMERS' BOOKS" o={ramp(c.abs, wf(232, "books"))} size={26} />}>
      <Interior />
      <Book x={620} k={popIn(c.abs, wf(232, "Peter"))} title="PETER THE GREAT" c="#2a4a7a">
        <Fig x={0} y={110} scale={0.42} outfit="uniform" coat="#2a6a3a" trim={P.gold} hat="crown" beard="moustache" hair="long" mood="stern" rightArm={60} />
      </Book>
      <Book x={1300} k={popIn(c.abs, wf(232, "Meiji"))} title="MEIJI JAPAN" c="#7a2a2a">
        <circle cx={0} cy={-40} r={90} fill={P.crimson} stroke="#fbfaf6" strokeWidth={10} />
      </Book>
      <Desk x={960} y={980} w={420} />
      <Memorials x={850} y={820} n={3} c="#c9d8e8" />
      <Fig x={1050} y={1000} scale={0.62} {...look("guangxu")} facing={-1} holdR="book" rightArm={osc(s, 2.4, 70, 90)} nod={10} mood="calm" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b234: 1898 — on a collision course with his aunt
const collision = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / c.dur);
  return (
    <Stage c={c} z0={1} z1={1.05} over={<>
      <Chip text="JUNE 1898" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={150} text="A COLLISION COURSE" o={ramp(c.abs, wf(234, "collision"))} size={30} />
    </>}>
      <Sky id="cxDusk" />
      <PalaceWall y={420} h={400} />
      <Paving y={820} />
      <Fig x={lerp(200, 780, k)} y={1000} scale={0.66} {...look("guangxu")} holdR="scroll" rightArm={40} walk={s * 4} mood="stern" />
      <Fig x={lerp(1720, 1140, k)} y={1000} scale={0.66} {...look("cixiOld")} facing={-1} walk={s * 3.5} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b235: 11 June 1898 — the reform edict
const edict1898 = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Chip text="11 JUNE 1898" o={ramp(c.abs, c.from + 0.3)} />}>
      <Interior />
      <Throne x={1200} y={940} s={0.72} />
      <Fig x={1200} y={810} scale={0.54} {...look("guangxu")} pose="sit" holdR="scroll" rightArm={osc(s, 1.4, 100, 140)} mood="happy" />
      <Edict x={600} y={420} w={520} h={280} lines={5} title="NATIONAL REFORM" />
      {[0, 1, 2].map((i) => <Fig key={i} x={300 + i * 220} y={870} scale={0.5} {...OFFICIAL(["#1f2d5c", "#3a5a4a", "#5a1e1e"][i])} pose="kneel" facing={1} nod={osc(s, 2, 0, 14, i)} lean={osc(s, 2, 0, 6, i)} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b236: 103 days, 100+ decrees — a counter
const counter = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / Math.max(3, c.dur - 1));
  const days = Math.round(1 + 102 * k);
  const decrees = Math.round(1 + 110 * k);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Narrator c={c} mood="surprised" />}>
      <Sky />
      <Gate x={480} y={900} s={0.7} />
      <Paving y={900} />
      {Array.from({ length: 10 }, (_, i) => {
        const u = (s * 0.7 + i / 10) % 1;
        return (
          <g key={i} transform={`translate(${lerp(480, 1500, u)} ${700 - Math.sin(u * Math.PI) * 260 + i * 8}) rotate(${u * 360})`}>
            <rect x={-30} y={-20} width={60} height={40} fill="#f7ecc8" stroke={INK} strokeWidth={3} />
          </g>
        );
      })}
      <g transform="translate(1250 300)">
        <rect x={-260} y={-120} width={520} height={240} rx={16} fill="#1d1712" stroke={P.gold} strokeWidth={6} />
        <text x={-130} y={-40} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={P.goldLight}>DAY</text>
        <text x={130} y={-40} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={P.goldLight}>DECREES</text>
        <text x={-130} y={60} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={84} fill="#fff">{days}</text>
        <text x={130} y={60} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={84} fill={P.crimson}>{decrees > 100 ? "100+" : decrees}</text>
      </g>
      <Tag x={700} y={1035} text="THE HUNDRED DAYS' REFORM" o={ramp(c.abs, wf(236, "Hundred"))} size={28} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b237: Kang Youwei, Liang Qichao — the reforms
const reforms = (c: Ctx) => {
  const s = c.sec;
  const items: [IconName, string, string][] = [
    ["scroll", "EXAMS OVERHAULED", "examination"],
    ["star", "IMPERIAL UNIVERSITY", "University"],
    ["train", "TRADE · MINING · RAILWAYS", "bureaus"],
    ["cannon", "A MODERN ARMY", "army"],
    ["fire", "OLD OFFICES ABOLISHED", "abolition"],
  ];
  return (
    <Stage c={c} z0={1} z1={1.02} over={<>
      <Tag x={300} y={640} text="KANG YOUWEI" o={ramp(c.abs, wf(237, "Kang"))} size={22} />
      <Tag x={620} y={640} text="LIANG QICHAO" o={ramp(c.abs, wf(237, "Liang"))} size={22} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill={P.parch} />
      <rect x={-60} y={900} width={2040} height={300} fill="#a8845a" stroke={INK} strokeWidth={5} />
      <Fig x={300} y={990} scale={0.62} {...look("kang")} rightArm={osc(s, 1.2, 80, 130)} />
      <Fig x={620} y={990} scale={0.6} {...look("liang")} rightArm={osc(s, 1.5, 60, 100)} />
      <Fig x={920} y={990} scale={0.62} {...look("guangxu")} facing={-1} holdR="brush" rightArm={osc(s, 0.9, 70, 100)} mood="happy" />
      {items.map(([icon, label, w], i) => {
        const k = popIn(c.abs, wf(237, w));
        const x = 1300 + (i % 2) * 360;
        const y = 180 + Math.floor(i / 2) * 230 + (i === 4 ? 0 : 0);
        return k > 0 ? (
          <g key={label} transform={`translate(${i === 4 ? 1480 : x} ${y}) scale(${k})`}>
            <circle r={70} fill="#fbfaf6" stroke={INK} strokeWidth={5} />
            <Icon name={icon} x={0} y={-4} size={100} />
            <rect x={-170} y={78} width={340} height={44} rx={8} fill={INK} />
            <text y={108} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={20} fill={P.goldLight}>{label}</text>
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b239–b240: she said she would not obstruct — per court accounts
const noObstruct = (c: Ctx) => {
  const s = c.sec;
  const icons: [IconName, string][] = [["train", "railways"], ["paper", "academies"], ["cannon", "Western"]];
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="ACCORDING TO COURT ACCOUNTS" o={ramp(c.abs, c.from + 0.3)} size={24} dark={false} />
      <Tag x={760} y={1035} text="KEEP THE ANCESTRAL FOUNDATIONS — SHE WON'T OBSTRUCT" o={ramp(c.abs, wf(239, "obstruct") - 1)} size={22} />
    </>}>
      <Sky />
      <Lake y={720} sec={s} h={460} />
      <Pavilion x={1500} y={720} s={0.7} />
      <rect x={-60} y={880} width={2040} height={300} fill="#c9c2b0" stroke={INK} strokeWidth={5} />
      <Fig x={560} y={985} scale={0.66} {...look("guangxu")} holdR="scroll" rightArm={osc(s, 1.6, 60, 90)} facing={1} />
      <Fig x={900} y={985} scale={0.66} {...look("cixiOld")} facing={-1} nod={osc(s, 1.6, 0, 12)} rightArm={osc(s, 2, 40, 80)} mood="calm" />
      {icons.map(([icon, w], i) => {
        const k = popIn(c.abs, wf(240, w));
        return k > 0 ? (
          <g key={icon} transform={`translate(${380 + i * 260} 380) scale(${k})`}>
            <circle r={80} fill="#fbfaf6" stroke={INK} strokeWidth={5} />
            <Icon name={icon} x={0} y={0} size={110} />
          </g>
        ) : null;
      })}
      <Tag x={640} y={520} text="SHE HAD APPROVED THESE FOR 30 YEARS" o={ramp(c.abs, wf(240, "thirty"))} size={22} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b243: the dismissed officials beg her to save the dynasty
const begging = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="EARLY SEPTEMBER 1898 · THE SUMMER PALACE" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={150} text="THEIR PLEA: SAVE THE DYNASTY FROM RECKLESS ZEALOTS" o={ramp(c.abs, wf(243, "save"))} size={24} />
    </>}>
      <Sky />
      <Pavilion x={1500} y={880} s={0.8} />
      <rect x={-60} y={880} width={2040} height={300} fill="#c9c2b0" stroke={INK} strokeWidth={5} />
      <Fig x={1500} y={980} scale={0.62} {...look("cixiOld")} facing={-1} rightArm={osc(s, 2.2, 30, 60)} mood="stern" />
      {[0, 1, 2, 3].map((i) => (
        <Fig key={i} x={lerp(-200 - i * 150, 360 + i * 230, Math.min(1, s / 3))} y={985} scale={0.56} {...OFFICIAL(["#1f2d5c", "#3a5a4a", "#5a1e1e", "#4a3a2a"][i])} hat={i % 2 ? "none" : "official"}
          pose={s > 3 ? "kneel" : "stand"} walk={s < 3 ? s * 6 + i : undefined} facing={1} leftArm={s > 3 ? 150 : 20} rightArm={s > 3 ? 150 : 20} nod={s > 3 ? osc(s, 1.2, 0, 16, i) : 0} mood="worried" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b244: Ronglu's armies around Beijing (map)
const ronglu: Shot = {
  b: 244,
  kind: "terrain",
  note: "3D map: Beijing and Tianjin; Ronglu's northern armies ring the capital; host",
  map: "cn-asia",
  cam: [
    { at: 0, lon: 117.0, lat: 39.6, dist: 1500, pitch: 70 },
    { at: 1, lon: 116.9, lat: 39.7, dist: 1350, pitch: 66 },
  ],
  host: "r",
  mood: "grumpy",
  layers: [
    { city: PL.beijing, text: "BEIJING", capital: true, at: 0.05 },
    { city: PL.tianjin, text: "TIANJIN", at: 0.1 },
    { pulse: [116.2, 40.2], color: "#3a6ad8", t: wf(244, "Ronglu") },
    { pulse: [116.9, 39.6], color: "#3a6ad8", t: wf(244, "Ronglu") + 0.3 },
    { pulse: [117.3, 39.2], color: "#3a6ad8", t: wf(244, "Ronglu") + 0.6 },
    { label: [119.6, 41.1], text: "RONGLU'S NORTHERN ARMIES", size: 28, t: wf(244, "armies") },
  ],
};

// ---------------------------------------------------------------- b245–b246: the trap closes — the Tianjin rumour
const rumor = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[760, 600]} over={<Tag x={760} y={150} text="RUMOR: DEPOSED AT A TIANJIN REVIEW IN OCTOBER" o={ramp(c.abs, wf(246, "Rumors"))} size={24} />}>
      <Interior dim={0.25} />
      <rect x={1200} y={260} width={520} height={420} fill="url(#cxNight)" stroke={INK} strokeWidth={8} />
      {[0, 1, 2].map((i) => <Fig key={i} x={1290 + i * 150} y={660} scale={0.3} {...NEW_ARMY} holdR="rifle" rightArm={12} walk={s * 4 + i} />)}
      <Fig x={760} y={990} scale={0.7} {...look("guangxu")} holdR="papers" rightArm={osc(s, 0.4, 70, 80)} mood="worried" look={0.6} />
      <Fig x={420} y={990} scale={0.58} {...look("eunuch")} facing={1} lean={12} mood="sly" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b247–b248: they turn to Yuan Shikai and his drilled army
const yuanArmy = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.03} pan={[-40, 0]} over={<>
      <Tag x={760} y={150} text="A COUNTER-COUP" o={ramp(c.abs, wf(247, "counter-coup"))} size={28} dark={false} />
      <Tag x={760} y={230} text="YUAN SHIKAI · ABOUT 7,000 WESTERN-DRILLED MEN" o={ramp(c.abs, wf(248, "Yuan"))} size={24} />
    </>}>
      <Sky />
      <rect x={-60} y={760} width={2160} height={420} fill="#b9a26a" stroke={INK} strokeWidth={5} />
      <Fig x={300} y={990} scale={0.7} {...look("yuan")} facing={1} rightArm={osc(s, 1.6, 120, 150)} />
      {Array.from({ length: 8 }, (_, i) => (
        <Fig key={i} x={700 + (i % 4) * 280 + (i > 3 ? 120 : 0)} y={i > 3 ? 1010 : 900} scale={i > 3 ? 0.5 : 0.42} {...NEW_ARMY} holdR="rifle" rightArm={12} walk={s * 5 + i * 0.4} />
      ))}
    </Stage>
  );
};

export const p12: Shot[] = [
  { b: 231, kind: "draw", note: "Dusk: Guangxu, head in hands, over the SHIMONOSEKI treaty at his desk; smoke through the window; THE GUANGXU EMPEROR · AGED 23", draw: humiliated },
  { b: 232, kind: "draw", note: "Guangxu reads at his desk; two books pop up: PETER THE GREAT (a tsar) and MEIJI JAPAN (a red sun); THE REFORMERS' BOOKS", draw: books, sfx: [[0.4, "card"], [0.7, "card"]] },
  { b: 233, kind: "close", note: "Host: buying foreign guns was not enough — China had to rebuild its whole political system", heading: "GUNS WERE NOT ENOUGH", mood: "surprised" },
  { b: 234, kind: "draw", note: "June 1898, dusk: Guangxu with a scroll and Cixi walk toward each other along the palace wall; A COLLISION COURSE", draw: collision },
  { b: 235, kind: "draw", note: "11 June 1898: Guangxu on the throne raises the NATIONAL REFORM edict; three officials kowtow", draw: edict1898 },
  { b: 236, kind: "draw", note: "Decrees fly out of the palace gate like leaves; a board counts DAY 1→103 and DECREES → 100+; THE HUNDRED DAYS' REFORM; host", draw: counter },
  { b: 237, kind: "draw", note: "Kang Youwei and Liang Qichao advise Guangxu, who writes; icons pop: EXAMS OVERHAULED, IMPERIAL UNIVERSITY, TRADE · MINING · RAILWAYS, A MODERN ARMY, OLD OFFICES ABOLISHED", draw: reforms, sfx: [[0.3, "card"], [0.45, "card"], [0.6, "card"], [0.75, "card"], [0.9, "card"]] },
  { b: 238, kind: "close", note: "Host: a fact many retellings skip — Cixi did not oppose the reforms at the beginning", heading: "AT FIRST, SHE DID NOT OPPOSE THEM", mood: "smug" },
  { b: 239, kind: "draw", note: "Summer Palace lakeside: Guangxu presents a scroll, Cixi nods; railways / academies / Western guns icons: SHE HAD APPROVED THESE FOR 30 YEARS; ACCORDING TO COURT ACCOUNTS", draw: noObstruct },
  { b: 241, kind: "close", note: "Host: so why did she crush the movement in September?", heading: "SO WHY DID SHE CRUSH IT?", mood: "surprised" },
  { b: 242, kind: "card", note: "Host card: three mistakes of the reformers", title: "THREE MISTAKES", host: "r", mood: "grumpy", body: { list: ["2,000 years of bureaucracy rewritten in ~100 days", "almost every interest in Beijing alienated", "then a military plot"] } },
  { b: 243, kind: "draw", note: "Early September 1898: officials who lost their posts hurry up and kneel before Cixi at the Summer Palace; \"SAVE THE DYNASTY FROM RECKLESS ZEALOTS!\"", draw: begging },
  ronglu,
  { b: 245, kind: "draw", note: "Night: Guangxu reads a secret note, worried; through the window drilled soldiers march; a eunuch leans in; RUMOR: DEPOSED AT A TIANJIN REVIEW IN OCTOBER", draw: rumor },
  { b: 247, kind: "draw", note: "Yuan Shikai reviews his Western-drilled troops marching with rifles; A COUNTER-COUP; YUAN SHIKAI · ABOUT 7,000 WESTERN-DRILLED MEN", draw: yuanArmy },
];

void React; void Cloud;
