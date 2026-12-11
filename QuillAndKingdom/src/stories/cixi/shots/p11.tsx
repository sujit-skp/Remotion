// Part 11 (25:00–27:30): chapter 5 — b211 (the Beiyang Fleet) to b230 (the boat as an indictment).
// Host: two maps, cards, a close, Narrator at the boat.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  Chip, Desk, Edict, Fig, INK, Interior, Ironclad, Lake, MarbleBoat, Memorials, Narrator, Pavilion, Sky, Smoke, Stage, Tag, Tree, Cloud,
  lerp, look, osc, popIn, ramp, wf,
} from "../draw";
import type { Look } from "../draw";

const JP_DIPLOMAT: Look = { outfit: "frock", coat: "#24222a", trim: "#5a5a64", hair: "parted", beard: "moustache", mood: "smug" };
const TUTOR: Look = { outfit: "official", coat: "#3a3a5a", hat: "official", hatColor: P.crimson, hair: "queue", beard: "long", beardColor: "#cfc8bc", mood: "angry" };
const STUDENT = (coat: string): Look => ({ outfit: "gown", coat, trim: P.crimson, hat: "skullcap", hair: "queue", mood: "angry" });

// ---------------------------------------------------------------- b211: 1888 — the Beiyang Fleet and its two German-built ironclads
const fleet = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} pan={[-40, 0]} over={<>
      <Chip text="1888 · THE BEIYANG FLEET" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={520} y={300} text="DINGYUAN" o={ramp(c.abs, wf(211, "Dingyuan"))} size={26} />
      <Tag x={1300} y={300} text="ZHENYUAN" o={ramp(c.abs, wf(211, "Zhenyuan"))} size={26} />
      <Tag x={900} y={1035} text="OFTEN RATED THE STRONGEST IN EAST ASIA — ON PAPER" o={ramp(c.abs, wf(211, "strongest"))} size={22} />
    </>}>
      <Sky />
      <Cloud x={900} y={130} s={1.2} />
      <Lake y={640} sec={s} h={540} />
      <Ironclad x={520} y={760} s={0.85} sec={s} />
      <Ironclad x={1300} y={720} s={0.75} sec={s + 1} />
      <rect x={-60} y={940} width={2040} height={240} fill="#8a7a5a" stroke={INK} strokeWidth={5} />
      <Fig x={300} y={1040} scale={0.56} {...look("liHongzhang")} rightArm={osc(s, 2, 80, 120)} holdR="none" />
      <Fig x={1600} y={1040} scale={0.52} outfit="uniform" coat="#2a3a6a" trim={P.gold} hat="official" hatColor={P.crimson} hair="queue" facing={-1} rightArm={osc(s, 1.4, 140, 160)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b212: the Yalu (Sept 1894) and Weihaiwei (early 1895)
const warMap: Shot = {
  b: 212,
  kind: "terrain",
  note: "3D map of the Yellow Sea: a crimson pulse off the Yalu mouth (Sept 1894) and at Weihaiwei (surrender, early 1895); host",
  map: "cn-asia",
  cam: [
    { at: 0, lon: 121.5, lat: 38.0, dist: 2300, pitch: 72 },
    { at: 1, lon: 122.0, lat: 38.4, dist: 2100, pitch: 68 },
  ],
  host: "r",
  mood: "surprised",
  layers: [
    { pulse: PL.yalu, color: P.crimson, t: wf(212, "Yalu") },
    { label: [123.9, 40.3], text: "BATTLE OF THE YALU · SEPT 1894", size: 26, t: wf(212, "Yalu") },
    { city: PL.weihaiwei, text: "WEIHAIWEI · SURRENDER 1895", t: wf(212, "Weihaiwei") },
    { pulse: PL.weihaiwei, color: P.crimson, t: wf(212, "Weihaiwei") + 0.2 },
  ],
};

// ---------------------------------------------------------------- b214–b215: rate of fire — quick-firing guns vs a fleet that stopped growing
const rateOfFire = (c: Ctx) => {
  const s = c.sec;
  const fast = (ph: number) => Math.max(0, Math.sin(s * 9 + ph)) ** 6;
  const slow = Math.max(0, Math.sin(s * 1.6)) ** 10;
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={480} y={130} text="JAPAN: QUICK-FIRING GUNS · FASTER CRUISERS" o={ramp(c.abs, wf(215, "quick-firing"))} size={22} />
      <Tag x={1440} y={130} text="CHINA'S FLEET STOPPED GROWING" o={ramp(c.abs, wf(215, "stopped"))} size={22} dark={false} />
    </>}>
      <Sky id="cxSmoke" />
      <Lake y={620} sec={s} h={560} c="#4a7a9a" />
      <Ironclad x={460} y={760} s={0.62} facing={1} flag="jp" sec={s} hull="#5a5e66" />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={780} cy={650 + i * 14} r={30 * fast(i * 1.5)} fill="#fff2b0" stroke={INK} strokeWidth={3} opacity={fast(i * 1.5)} />)}
      <Ironclad x={1440} y={760} s={0.8} facing={-1} flag="qing" sec={s} />
      <circle cx={1080} cy={660} r={44 * slow} fill="#fff2b0" stroke={INK} strokeWidth={3} opacity={slow} />
      <Smoke x={1300} y={640} s={0.6} sec={s} c="#6a6260" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b217–b219: four separate regional fleets (map)
const fleetsMap: Shot = {
  b: 217,
  kind: "terrain",
  note: "3D map of the China coast: four regional fleets — BEIYANG (north), NANYANG (Shanghai), FUJIAN (Fuzhou), GUANGDONG (Guangzhou); the southern ones stay home; host",
  map: "cn-asia",
  cam: [
    { at: 0, lon: 114.0, lat: 30.6, dist: 3900, pitch: 76 },
    { at: 1, lon: 114.4, lat: 30.3, dist: 3700, pitch: 72 },
  ],
  host: "r",
  mood: "grumpy",
  layers: [
    { city: PL.weihaiwei, text: "BEIYANG FLEET", t: wf(218, "four") },
    { city: PL.shanghai, text: "NANYANG FLEET", t: wf(218, "four") + 0.4 },
    { city: PL.fuzhou, text: "FUJIAN FLEET", t: wf(218, "four") + 0.8 },
    { city: PL.guangzhou, text: "GUANGDONG FLEET", t: wf(218, "four") + 1.2 },
    { pulse: PL.yalu, color: P.crimson, t: wf(219, "attacked") },
    { label: [109.8, 25.6], text: "THE SOUTH STAYED HOME", size: 30, t: wf(219, "southern") },
  ],
};

// ---------------------------------------------------------------- b220: corruption — kickbacks, and shells filled with sand
const corruption = (c: Ctx) => {
  const s = c.sec;
  const crack = ramp(c.abs, wf(220, "shells"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[760, 600]} over={<>
      <Tag x={760} y={150} text="BY MANY ACCOUNTS" o={ramp(c.abs, wf(220, "many"))} size={24} dark={false} />
      <Tag x={760} y={1035} text="SHELLS FILLED WITH SAND OR CEMENT" o={ramp(c.abs, wf(220, "sand"))} size={26} />
    </>}>
      <Interior lamp={false} />
      <g transform="translate(760 620)">
        <g transform={`translate(${-crack * 60} 0) rotate(${-crack * 12})`}>
          <path d="M -180 -60 L 80 -60 Q 180 -60 220 0 Q 180 60 80 60 L -180 60 Z" fill="#9a8a5a" stroke={INK} strokeWidth={6} />
        </g>
        {crack > 0 && Array.from({ length: 14 }, (_, i) => <circle key={i} cx={160 + (i % 5) * 18 + crack * 40} cy={60 + Math.floor(i / 5) * 18 + crack * 60} r={9} fill="#c9b27a" stroke={INK} strokeWidth={2} />)}
      </g>
      <Desk x={1400} y={960} w={360} />
      <Fig x={1450} y={990} scale={0.6} outfit="gown" coat="#5a4a3a" trim={P.gold} hat="skullcap" hair="queue" beard="moustache" facing={-1} holdR="none" rightArm={osc(s, 1, 40, 70)} mood="sly" />
      {Array.from({ length: 3 }, (_, i) => {
        const u = (s * 0.6 + i / 3) % 1;
        return <circle key={i} cx={lerp(1700, 1500, u)} cy={820 - Math.sin(u * Math.PI) * 60} r={14} fill={P.gold} stroke={INK} strokeWidth={3} />;
      })}
      <Fig x={250} y={990} scale={0.56} outfit="uniform" coat="#2a3a6a" trim={P.gold} hat="official" hatColor={P.crimson} hair="queue" facing={1} mood="surprised" leftArm={osc(s, 1, 100, 140)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b221–b223: 1889 — "retired" to the Summer Palace, still in charge
const retired = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text={'1889 · "RETIRED" TO THE SUMMER PALACE'} o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="STILL SAW MAJOR MEMORIALS · CONTROLLED TOP APPOINTMENTS" o={ramp(c.abs, wf(223, "memorials"))} size={22} />
    </>}>
      <Sky />
      <Lake y={720} sec={s} h={460} />
      <Pavilion x={1450} y={720} s={0.75} />
      <g transform="translate(700 720) scale(0.4)"><MarbleBoat x={0} y={0} /></g>
      <rect x={-60} y={900} width={2040} height={280} fill="#c9c2b0" stroke={INK} strokeWidth={5} />
      <Fig x={lerp(560, 820, Math.min(1, s / 5))} y={985} scale={0.62} {...look("cixiOld")} facing={1} walk={s < 5 ? s * 3 : undefined} rightArm={osc(s, 2.4, 30, 60)} />
      {(() => {
        const u = Math.min(1, Math.max(0, (c.abs - wf(223, "memorials") + 2) / 3));
        return <Fig x={lerp(2000, 1080, u)} y={985} scale={0.56} {...look("eunuch")} facing={-1} holdR="book" rightArm={110} walk={u < 1 ? s * 6 : undefined} nod={u >= 1 ? 8 : 0} />;
      })()}
    </Stage>
  );
};

// ---------------------------------------------------------------- b224: the push for war came from Guangxu's hawkish tutors
const hawks = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={150} text="1894 · HIS HAWKISH TUTORS PUSH FOR WAR" o={ramp(c.abs, wf(224, "hawkish"))} size={26} />}>
      <Interior />
      <g transform="translate(860 520)" stroke={INK} strokeWidth={5}>
        <rect x={-300} y={-200} width={600} height={360} fill="#e9dcc0" />
        <path d="M -260 -150 L -60 -170 L 0 -60 L -40 60 L -200 120 L -260 40 Z" fill="#cfe0a8" />
        <path d="M 40 -120 Q 110 -140 120 -40 Q 110 40 60 80 Q 20 20 40 -120 Z" fill="#f2c4a0" />
        <text x={80} y={-10} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={INK} stroke="none">KOREA</text>
        <path d="M 180 -60 Q 240 -30 230 60" fill="none" stroke={P.crimson} strokeWidth={8} />
      </g>
      <Fig x={420} y={990} scale={0.66} {...look("guangxu")} holdR="none" facing={1} rightArm={osc(s, 1.6, 60, 100)} mood="angry" />
      <Fig x={1300} y={990} scale={0.64} {...TUTOR} facing={-1} rightArm={osc(s, 0.8, 100, 160)} />
      <Fig x={1520} y={990} scale={0.6} {...TUTOR} coat="#4a2a2a" facing={-1} leftArm={osc(s, 0.9, 100, 160)} rightArm={osc(s, 0.9, 160, 100)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b226: the Treaty of Shimonoseki, April 1895
const shimonoseki = (c: Ctx) => {
  const s = c.sec;
  const items: [string, string][] = [["TAIWAN CEDED", "Taiwan"], ["NO MORE SAY IN KOREA", "Korea"], ["4 NEW TREATY PORTS", "four"], ["200 MILLION TAELS", "two"]];
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Chip text="APRIL 1895 · THE TREATY OF SHIMONOSEKI" o={ramp(c.abs, c.from + 0.3)} />}>
      <Interior lamp={false} />
      <rect x={300} y={780} width={980} height={40} rx={8} fill="#7a4a2a" stroke={INK} strokeWidth={5} />
      <Edict x={790} y={740} w={360} h={80} lines={2} />
      <Fig x={430} y={990} scale={0.66} {...look("liHongzhang")} facing={1} holdR="brush" rightArm={osc(s, 1, 70, 95)} mood="worried" nod={10} />
      <Fig x={1150} y={990} scale={0.66} {...JP_DIPLOMAT} facing={-1} rightArm={osc(s, 2, 30, 60)} />
      {items.map(([t, w], i) => {
        const k = popIn(c.abs, wf(226, w));
        return k > 0 ? (
          <g key={t} transform={`translate(${1580} ${220 + i * 150}) scale(${k})`}>
            <rect x={-240} y={-50} width={480} height={100} rx={14} fill={i === 3 ? P.crimson : "#fbfaf6"} stroke={INK} strokeWidth={5} />
            <text y={14} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={32} fill={i === 3 ? "#fff" : INK}>{t}</text>
          </g>
        ) : null;
      })}
      <Tag x={790} y={1035} text="WELL OVER TWO YEARS OF REVENUE" o={ramp(c.abs, wf(226, "revenue"))} size={24} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b227–b229: what the boat really proves
const proves = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={140} text="IT DID NOT SINK THE FLEET" o={ramp(c.abs, wf(228, "sink"))} size={28} />
      <Tag x={760} y={220} text="IT EXPOSED THE COURT" o={ramp(c.abs, wf(229, "exposed"))} size={28} dark={false} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDusk" />
      <Lake y={640} sec={s} h={540} />
      <MarbleBoat x={760} y={760} s={0.8} />
      {[0, 1, 2].map((i) => {
        const u = (s * 0.35 + i / 3) % 1;
        return <path key={i} d={`M ${300 + i * 400} ${880 + u * 60} l 30 -14 l 30 14`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.6} />;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b230: young intellectuals point at the stone boat
const indictment = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={150} text="THE ULTIMATE INDICTMENT OF THE QING COURT" o={ramp(c.abs, wf(230, "indictment"))} size={26} />}>
      <Sky />
      <Lake y={620} sec={s} h={300} />
      <g transform="translate(1250 700) scale(0.55)"><MarbleBoat x={0} y={0} /></g>
      <rect x={-60} y={880} width={2040} height={300} fill="#c9c2b0" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={260 + i * 200} y={1010} scale={0.6} {...STUDENT(["#3a5a8a", "#5a3a6a", "#3a6a5a"][i])} facing={1}
          holdR={i === 1 ? "newspaper" : "papers"} rightArm={osc(s, 0.9 + i * 0.2, 90, 150)} />
      ))}
    </Stage>
  );
};

export const p11: Shot[] = [
  { b: 211, kind: "draw", note: "1888: two big Chinese ironclads at sea (DINGYUAN, ZHENYUAN); Li Hongzhang inspects from the dock, an officer salutes; OFTEN RATED THE STRONGEST IN EAST ASIA — ON PAPER", draw: fleet },
  warMap,
  { b: 213, kind: "card", note: "Host card: four structural failures", title: "FOUR STRUCTURAL FAILURES", host: "r", mood: "happy", body: { list: ["rate of fire", "four separate fleets", "corruption", "she had stepped down"] } },
  { b: 214, kind: "draw", note: "A Japanese cruiser fires rapidly (many flashes) while the Chinese ironclad fires one slow shot; JAPAN: QUICK-FIRING GUNS · FASTER CRUISERS / CHINA'S FLEET STOPPED GROWING", draw: rateOfFire },
  { b: 216, kind: "card", note: "Host card: Meiji Japan's central tax state vs the Qing's loose regional system", title: "WHO COULD PAY FOR A NAVY?", host: "r", mood: "grumpy", body: { vs: [{ h: "MEIJI JAPAN", lines: ["a central tax state", "poured it into its navy"], c: P.royal }, { h: "QING CHINA", lines: ["a loose, regional system", "a fraction of that"], c: P.crimson }] } },
  fleetsMap,
  { b: 220, kind: "draw", note: "A shell splits open and pours out sand; a sly supplier pockets coins; an officer stares; BY MANY ACCOUNTS: SHELLS FILLED WITH SAND OR CEMENT", draw: corruption },
  { b: 221, kind: "draw", note: "1889, \"retired\" to the Summer Palace: Cixi strolls by the lake past the Marble Boat; a eunuch hurries up with memorials", draw: retired },
  { b: 224, kind: "draw", note: "Guangxu at a war map pointing at KOREA; two bearded tutors pound the air; HIS HAWKISH TUTORS PUSH FOR WAR", draw: hawks },
  { b: 225, kind: "close", note: "Host: the result was a crushing defeat", heading: "A CRUSHING DEFEAT", mood: "surprised" },
  { b: 226, kind: "draw", note: "April 1895: Li Hongzhang signs the Treaty of Shimonoseki opposite a Japanese diplomat; TAIWAN CEDED / NO MORE SAY IN KOREA / 4 NEW TREATY PORTS / 200 MILLION TAELS", draw: shimonoseki, sfx: [[0.25, "card"], [0.4, "card"], [0.55, "card"], [0.75, "card"]] },
  { b: 227, kind: "draw", note: "The Marble Boat at dusk: IT DID NOT SINK THE FLEET / IT EXPOSED THE COURT; host", draw: proves },
  { b: 230, kind: "draw", note: "Young scholars wave pamphlets and point at the stone boat across the water; THE ULTIMATE INDICTMENT OF THE QING COURT", draw: indictment },
];

void React; void Memorials; void Tree; void Cloud;
