// Part 12 (27:30–30:00): the August mines under Beitang; Olivieri dug out alive; hundreds dead; beyond Beijing — Shanxi
// and the Taiyuan killings (9 July); the true toll (200+ missionaries and family, ~32,000 Chinese Christians); the heaviest
// cost borne by Chinese people (b247–b262) + chapter 7 "Eight flags in the summer heat": the alliance, Tianjin (b263–b267).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  Cathedral, Chapel, Chip, Desk, Fig, Flag, Flames, Interior, Memorials, MudHouse, Narrator, Paving, Photo, Sky, Smoke, Stage,
  Tag, INK, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

const chapelAt = (x: number, y: number, s: number) => <Chapel x={x} y={y} s={s} />;

// ---------------------------------------------------------------- b247–b249: August — mines explode under Beitang; the great crater
const mines = (c: Ctx) => {
  const s = c.sec;
  const boom = ramp(c.abs, wf(248, "worst") - 0.2, 0.5);
  const fade = 1 - ramp(c.abs, wf(248, "worst") + 1.2, 1.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Chip text="BEITANG · AUGUST 1900" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="NEAR THE ITALIAN POST AND THE ORPHANAGE" o={ramp(c.abs, wf(248, "Italian") - 0.3)} size={26} />
      <Tag x={960} y={150} text="DOZENS OF REFUGEES, MANY OF THEM CHILDREN, AND SEVERAL ITALIAN SAILORS KILLED" o={ramp(c.abs, wf(249, "Dozens") - 0.3)} size={22} />
    </>}>
      <Sky id="cxSmoke" />
      <rect x={-60} y={860} width={2040} height={300} fill="#8a6a4a" stroke={INK} strokeWidth={5} />
      <Cathedral x={760} y={860} s={0.72} hit={1} />
      <ellipse cx={1400} cy={880} rx={lerp(20, 320, boom)} ry={lerp(6, 70, boom)} fill="#3a2a1e" stroke={INK} strokeWidth={4} />
      {boom > 0 && fade > 0 && <circle cx={1400} cy={760} r={260 * boom} fill="#ffb02e" opacity={0.7 * fade} />}
      {boom > 0 && <Smoke x={1400} y={620} s={1.6 * boom} sec={s} c="#5a5250" />}
      {Array.from({ length: 8 }, (_, i) => {
        const t = Math.min(1, Math.max(0, (c.abs - wf(248, "worst")) * 0.8));
        return <rect key={i} x={1400 + (i - 4) * 70 * t * 2} y={860 - Math.sin(t * Math.PI) * (200 + i * 30)} width={30} height={22} fill="#8a7a6a" stroke={INK} strokeWidth={3} opacity={boom} />;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b250: Olivieri buried in the rubble — dug out alive
const dugOut = (c: Ctx) => {
  const s = c.sec;
  const up = ramp(c.abs, wf(250, "alive") - 0.6, 1);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={150} text="LT OLIVIERI · BURIED IN THE RUBBLE — DUG OUT ALIVE" o={ramp(c.abs, c.from + 0.3)} size={28} />}>
      <Sky id="cxSmoke" />
      <rect x={-60} y={860} width={2040} height={300} fill="#8a6a4a" stroke={INK} strokeWidth={5} />
      <Fig x={960} y={lerp(1060, 940, up)} scale={0.5} {...look("olivieri")} holdR="none" rightArm={lerp(150, 120, up)} mood={up > 0.5 ? "surprised" : "worried"} />
      <path d="M 700 1000 Q 960 820 1220 1000 Z" fill="#9a8a7a" stroke={INK} strokeWidth={5} />
      {[[780, 960], [880, 900], [1040, 910], [1140, 960], [960, 940]].map(([x, y], i) => <rect key={i} x={x} y={y} width={60} height={34} fill="#8a7a6a" stroke={INK} strokeWidth={3} transform={`rotate(${i * 23 - 30} ${x} ${y})`} />)}
      <Fig x={560} y={1010} scale={0.5} {...look("frSailor")} holdR="shovel" rightArm={osc(s, 0.7, 90, 150)} lean={6} />
      <Fig x={1380} y={1010} scale={0.5} {...look("convert")} facing={-1} holdR="none" rightArm={osc(s, 0.8, 100, 150)} lean={6} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b255: the Taiyuan killings in an American newspaper (archive)
const taiyuanPaper = (c: Ctx) => (
  <Photo c={c} img="taiyuan_news.jpg" cap="TAIYUAN · 9 JULY 1900" sub="an American newspaper reports the killings · Commons, public domain" w={760} h={860} x={760} focus={[0.5, 0.3]} mood="grumpy" />
);

// ---------------------------------------------------------------- b256: by most accounts, a promise of protection
const promise = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<>
      <Chip text="TAIYUAN · SHANXI" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={150} text="BY MOST ACCOUNTS: 'COME TO THE CITY — YOU WILL BE PROTECTED'" o={ramp(c.abs, wf(256, "promise") - 0.3)} size={24} />
    </>}>
      <Interior lamp />
      <Desk x={960} y={780} w={460} />
      <Memorials x={840} y={720} n={3} />
      <Fig x={960} y={740} scale={0.5} {...look("yuxian")} holdR="none" rightArm={osc(s, 1.6, 70, 100)} mood="sly" />
      <Fig x={1340} y={1010} scale={0.5} {...look("priest")} facing={-1} holdR="book" rightArm={40} mood="worried" />
      <Fig x={1540} y={1010} scale={0.48} {...look("lady")} facing={-1} holdR="none" leftArm={osc(s, 1.8, 20, 40)} mood="worried" />
      <Fig x={1680} y={1020} scale={0.32} {...look("lady")} coat="#5a8ac8" facing={-1} holdR="none" leftArm={30} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b257: Christian villages put to the torch
const villagesBurn = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={1035} text="CHRISTIAN VILLAGES PUT TO THE TORCH" o={ramp(c.abs, c.from + 0.4)} size={28} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#2a1e2a" />
      <rect x={-60} y={360} width={2040} height={480} fill="#c8602a" opacity={0.45} />
      {[[360, 0.7], [960, 0.8], [1560, 0.65]].map(([x, sc], i) => (
        <g key={i}>
          {i === 1 ? chapelAt(x, 840, sc) : <MudHouse x={x} y={840} s={sc} />}
          <Flames x={x} y={840 - 220 * sc} s={sc} sec={s + i} />
        </g>
      ))}
      <rect x={-60} y={840} width={2040} height={300} fill="#4a3424" stroke={INK} strokeWidth={5} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b261–b262: the heaviest cost was borne by Chinese people
const heaviestCost = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.02} z1={1.08} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="NEVER MERELY A SIEGE OF EUROPEAN EMBASSIES" o={ramp(c.abs, wf(261, "never") - 0.3)} size={28} />
      <Tag x={960} y={240} text="ITS HEAVIEST COST WAS BORNE BY CHINESE PEOPLE" o={ramp(c.abs, wf(262, "heaviest") - 0.3)} size={28} />
    </>}>
      <Sky id="cxDusk" />
      <Paving y={880} c="#c9b88a" />
      {(["convert", "convertW", "farmer", "farmWife", "boatman", "convert"] as const).map((k, i) => (
        <Fig key={i} x={300 + i * 264} y={990 + (i % 2) * 20} scale={i === 5 ? 0.38 : 0.5} {...look(k)} coat={i === 5 ? "#5a8ac8" : undefined} holdR="none" nod={6} leftArm={osc(s, 3, 10, 25, i)} mood="worried" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b263–b265: chapter 7 — eight flags at Tianjin
const EIGHT: [string, string][] = [["Japan", "jp"], ["Russia", "ru"], ["Britain", "uk"], ["France", "fr"], ["United", "us"], ["Germany", "de"], ["Italy", "it"], ["Austria", "at"]];
const eightFlags = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1200, 520]} over={<>
      <Tag x={1240} y={90} text="THE EIGHT-NATION ALLIANCE" o={ramp(c.abs, wf(264, "Eight") - 0.3)} size={32} />
      <Tag x={1240} y={170} text="RIVALS UNITED BY OUTRAGE — AND THE HOPE OF LEVERAGE" o={ramp(c.abs, wf(265, "rivals") - 0.3)} size={22} />
    </>}>
      <Sky id="cxDay" />
      <rect x={-60} y={800} width={2040} height={320} fill="#c9b88a" stroke={INK} strokeWidth={5} />
      {EIGHT.map(([w, k], i) => {
        const up = ramp(c.abs, wf(264, w) - 0.2, 0.5);
        return (
          <g key={k} transform={`translate(0 ${(1 - up) * 300})`} opacity={up}>
            <Flag x={520 + i * 165} y={820} k={k} s={0.7} sec={s + i * 0.3} />
          </g>
        );
      })}
      {(["jpSoldier", "ruSailor", "brSailor", "frSailor", "usMarine", "deSoldier"] as const).map((k, i) => {
        const x = lerp(2080 + i * 150, 860 + i * 165, Math.min(1, s / 7));
        return <Fig key={k} x={x} y={1020} scale={0.4} {...look(k)} facing={-1} walk={s < 7 ? s * 6 : undefined} holdR="rifle" rightArm={s < 7 ? 20 : 85} />;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b266–b267: Tianjin, the gateway (archive)
const tianjinPhoto = (c: Ctx) => (
  <Photo c={c} img="us_marines_tianjin.jpg" cap="US MARINES AT THE AMERICAN CONSULATE, TIANJIN · 1900" sub="Tianjin, the gateway to the capital · R. H. Chandless · Commons, public domain" w={1120} h={680} x={760} focus={[0.5, 0.5]} mood="grumpy" />
);

// ---------------------------------------------------------------- the shot list (Part 12)
export const p12: Shot[] = [
  { b: 247, kind: "draw", note: "August: a mine bursts beside Beitang — a crater opens, debris flies, smoke (no bodies shown); NEAR THE ITALIAN POST AND THE ORPHANAGE; DOZENS OF REFUGEES, MANY OF THEM CHILDREN, AND SEVERAL ITALIAN SAILORS KILLED", draw: mines },
  { b: 250, kind: "draw", note: "A rubble heap: a French sailor digs, a Chinese Catholic pulls; Lt Olivieri rises out of the rubble alive; LT OLIVIERI · BURIED IN THE RUBBLE — DUG OUT ALIVE", draw: dugOut },
  { b: 251, kind: "card", note: "Host card: Beitang — hundreds dead, Chinese Catholics above all; several times the foreign dead of the whole Legation Quarter", title: "THE FORGOTTEN TOLL", host: "r", mood: "grumpy", body: { vs: [{ h: "BEITANG", lines: ["hundreds dead", "mostly Chinese Catholics"], c: P.crimson }, { h: "LEGATION QUARTER", lines: ["foreign dead:", "several times fewer"], c: P.royal }] } },
  { b: 253, kind: "close", note: "Host: Beitang was only one island in a much larger storm", heading: "ONE ISLAND IN A LARGER STORM", mood: "grumpy" },
  {
    b: 254,
    kind: "terrain",
    note: "3D map of north China: ZHILI, INNER MONGOLIA, SHANXI labels; Taiyuan pin (Yuxian now governor); NO FORTRESSES, NO MARINES; host",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 114.5, lat: 39.0, dist: 2600, pitch: 60 },
      { at: 1, lon: 113.6, lat: 38.6, dist: 2300, pitch: 56 },
    ],
    host: "r",
    mood: "grumpy",
    layers: [
      { city: PL.beijing, text: "BEIJING", capital: true, at: 0.02 },
      { label: [116.2, 38.3], text: "ZHILI", size: 50, t: wf(254, "Zhili") },
      { label: [112.0, 41.6], text: "INNER MONGOLIA", size: 44, t: wf(254, "Mongolia") },
      { label: [111.6, 37.0], text: "SHANXI", size: 54, t: wf(254, "Shanxi") },
      { pin: PL.taiyuan, title: "TAIYUAN", sub: "GOVERNOR: YUXIAN", t: wf(254, "Yuxian"), box: [108.2, 39.8] },
    ],
  },
  { b: 255, kind: "draw", note: "Archive: an American newspaper of 1900 reporting the Taiyuan killings (Commons PD), framed; host", draw: taiyuanPaper, sfx: [[0.02, "archive"]] },
  { b: 256, kind: "draw", note: "Taiyuan yamen: Yuxian at his desk gestures welcome; a missionary, his wife and child arrive worried; BY MOST ACCOUNTS: 'COME TO THE CITY — YOU WILL BE PROTECTED' (nothing violent shown)", draw: promise },
  { b: 257, kind: "draw", note: "Night: a chapel and mud houses burning across the countryside; CHRISTIAN VILLAGES PUT TO THE TORCH", draw: villagesBurn },
  { b: 258, kind: "close", note: "Host: the numbers overturn the Eurocentric story", heading: "THE NUMBERS TELL ANOTHER STORY", mood: "surprised" },
  { b: 259, kind: "card", note: "Host card: killed in the Boxer summer (estimates) — 200+ foreign missionaries and family; ~30,000 Chinese Catholics; ~2,000 Chinese Protestants", title: "KILLED IN THE BOXER SUMMER", host: "r", mood: "grumpy", body: { bars: [{ label: "foreign missionaries + family", v: 200, shown: "200+" }, { label: "Chinese Catholics", v: 30000, shown: "~30,000", c: P.crimson }, { label: "Chinese Protestants", v: 2000, shown: "~2,000", c: P.crimson }], caption: "ESTIMATES · ~32,000 CHINESE CHRISTIANS IN ALL" } },
  { b: 261, kind: "draw", note: "A quiet row of Chinese villagers and Christians, heads bowed, at dusk; NEVER MERELY A SIEGE OF EUROPEAN EMBASSIES; ITS HEAVIEST COST WAS BORNE BY CHINESE PEOPLE", draw: heaviestCost },
  { b: 263, kind: "draw", note: "Chapter 7 opens: eight flags rise one by one as named — Japan, Russia, Britain, France, the US, Germany, Italy, Austria-Hungary; THE EIGHT-NATION ALLIANCE; RIVALS UNITED BY OUTRAGE — AND THE HOPE OF LEVERAGE (bottom-left kept clear)", draw: eightFlags },
  { b: 266, kind: "draw", note: "Archive: US Marines at the American consulate, Tianjin, 1900 (Chandless, Commons PD), framed; host — Tianjin, the gateway; for weeks a slaughterhouse", draw: tianjinPhoto, sfx: [[0.02, "archive"]] },
];

void Narrator; void Paving; void popIn; void TITLE; void React;
