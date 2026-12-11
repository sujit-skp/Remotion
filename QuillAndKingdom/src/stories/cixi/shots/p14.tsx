// Part 14 (32:30–35:00): chapter 7 "The gambler's flight" — b271 (summer 1900) to b284 (millet porridge).
// The Pearl Consort's death is told on a text card. Chapter opener keeps the bottom-left clear for the chapter label.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  CJK, Chip, Edict, Fig, Gate, INK, Interior, MuleCart, Narrator, Paving, Sky, Smoke, Stage, Tag, Throne, Flames, Cloud,
  lerp, look, osc, popIn, ramp, wf,
} from "../draw";
import type { Look } from "../draw";

const PRINCE: Look = { ...look("minister"), coat: "#5a2a2a", beard: "droopy", beardColor: "#3a3430", mood: "angry", holdR: "none" };
const VILLAGER: Look = { outfit: "peasant", coat: "#7a6a4a", trim: "#3a2a1c", hat: "skullcap", hair: "queue", mood: "worried" };
const BOXER2: Look = { ...look("boxer"), coat: "#6a4a3a", holdR: "spear" };
const RUSSIAN: Look = { outfit: "uniform", coat: "#e8e4d8", trim: P.crimson, hat: "peaked", hatColor: "#2a3a5a", hatBand: P.crimson, beard: "full", beardColor: "#8a5a32", mood: "stern", holdR: "rifle", rightArm: 12 };
const JAPANESE: Look = { outfit: "uniform", coat: "#2a2a3a", trim: P.gold, hat: "peaked", hatColor: "#2a2a3a", hatBand: P.gold, mood: "stern", holdR: "rifle", rightArm: 12 };

// ---------------------------------------------------------------- b271: summer 1900 — bitter, surrounded by anti-foreign princes
const summer1900 = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[1200, 600]} over={<Chip text="SUMMER 1900 · CIXI, AGED 64" o={ramp(c.abs, c.from + 0.3)} />}>
      <Interior />
      <Throne x={1500} y={940} s={0.72} />
      <Fig x={1500} y={850} scale={0.56} {...look("cixiOld")} pose="sit" facing={-1} mood="angry" rightArm={osc(s, 2, 30, 60)} />
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={760 + i * 190} y={860} scale={0.5} {...PRINCE} coat={["#5a2a2a", "#3a2a4a", "#4a3a2a"][i]} facing={1}
          rightArm={osc(s, 0.8 + i * 0.2, 90, 150)} leftArm={osc(s, 1 + i * 0.2, 20, 60)} />
      ))}
      <Tag x={1100} y={175} text="ANTI-FOREIGN PRINCES FEED HER ANGER" o={ramp(c.abs, wf(271, "anti-foreign"))} size={24} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b272–b273: the Boxers march; rituals they believed made them bulletproof
const boxers = (c: Ctx, o: { ritual?: boolean }) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} pan={o.ritual ? [0, 0] : [-60, 0]} over={o.ritual
      ? <Tag x={760} y={1035} text="THEY BELIEVED THEIR RITUALS MADE THEM BULLETPROOF" o={ramp(c.abs, wf(273, "immune") - 0.8)} size={22} />
      : <><Tag x={760} y={150} text={'扶清滅洋 · "SUPPORT THE QING, DESTROY THE FOREIGN"'} o={ramp(c.abs, wf(272, "Boxers"))} size={22} /><Tag x={760} y={1035} text="THE BOXERS · NORTHERN CHINA" o={ramp(c.abs, wf(272, "Boxers"))} size={26} /></>}>
      <Sky id="cxDusk" />
      <rect x={-60} y={700} width={2160} height={480} fill="#c9a86a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${i * 200 + 40} ${780 + (i % 3) * 60} l 40 20 l -20 30 l 50 10`} fill="none" stroke="#8a6a3a" strokeWidth={4} />)}
      {o.ritual
        ? [0, 1, 2, 3].map((i) => (
            <Fig key={i} x={360 + i * 380} y={990} scale={0.62} {...(i % 2 ? BOXER2 : look("boxer"))} holdR={i % 2 ? "spear" : "sword"}
              leftArm={osc(s, 1.2, 40, 170, i)} rightArm={osc(s, 1.2, 170, 40, i)} lean={osc(s, 1.2, 0, 10, i)} walk={i === 3 ? s * 3 : undefined} />
          ))
        : Array.from({ length: 7 }, (_, i) => (
            <Fig key={i} x={((s * 120 + i * 300) % 2400) - 200} y={960 + (i % 2) * 25} scale={0.54} {...(i % 2 ? BOXER2 : look("boxer"))}
              holdR={i === 3 ? "flag" : i % 2 ? "spear" : "sword"} rightArm={i === 3 ? 30 : 120} walk={s * 5 + i} />
          ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b274: the crossroads — suppress them, or use them
const crossroads = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Narrator c={c} mood="surprised" />}>
      <Sky />
      <path d="M 700 1180 L 860 700 L 620 420 L 760 420 L 960 660 L 1160 420 L 1300 420 L 1060 700 L 1220 1180 Z" fill="#c9b27a" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={5}>
        <rect x={950} y={360} width={20} height={360} fill="#7a4a22" />
        <path d="M 950 380 L 560 380 L 520 420 L 560 460 L 950 460 Z" fill={P.cream} />
        <text x={740} y={432} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={INK} stroke="none">SUPPRESS THEM</text>
        <path d="M 970 480 L 1440 480 L 1480 520 L 1440 560 L 970 560 Z" fill="#f2c4a0" />
        <text x={1210} y={532} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={INK} stroke="none">USE THEM ON THE POWERS</text>
      </g>
      <Fig x={960} y={1000} scale={0.66} {...look("cixiOld")} look={osc(s, 3, -0.8, 0.8)} rightArm={osc(s, 3, 30, 90)} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b275: a forged dispatch
const forged = (c: Ctx) => {
  const stamp = ramp(c.abs, wf(275, "forged"), 0.4);
  const rage = ramp(c.abs, wf(275, "catastrophic"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={1035} text="IT CLAIMED: STEP DOWN — HAND POWER BACK TO GUANGXU" o={ramp(c.abs, wf(275, "step"))} size={24} />}>
      <Interior />
      <Edict x={760} y={420} w={520} h={300} lines={6} title="DIPLOMATIC NOTE" />
      <g opacity={stamp} transform="translate(900 470) rotate(-12)">
        <rect x={-150} y={-46} width={300} height={92} rx={10} fill="none" stroke={P.crimson} strokeWidth={8} />
        <text y={18} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={50} fill={P.crimson}>FORGED</text>
      </g>
      <Fig x={420} y={980} scale={0.62} {...PRINCE} facing={1} holdR="papers" rightArm={100} mood="sly" />
      <Fig x={1150} y={980} scale={0.66} {...look("cixiOld")} facing={-1} mood={rage > 0.5 ? "angry" : "surprised"} rightArm={lerp(40, 150, rage)} leftArm={lerp(20, 140, rage)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b276: June 1900 — war on eight nations at once
const NATIONS: [string, string[], string][] = [
  ["BRITAIN", ["#2a3a8a", "#fbfaf6", P.crimson], "Britain"],
  ["FRANCE", ["#2a3a8a", "#fbfaf6", P.crimson], "France"],
  ["GERMANY", ["#1d1712", "#fbfaf6", P.crimson], "Germany"],
  ["RUSSIA", ["#fbfaf6", "#2a4ab8", P.crimson], "Russia"],
  ["UNITED STATES", [P.crimson, "#fbfaf6", "#2a3a8a"], "United"],
  ["JAPAN", ["#fbfaf6", "#fbfaf6", P.crimson], "Japan"],
  ["ITALY", ["#2a8a4a", "#fbfaf6", P.crimson], "Italy"],
  ["AUSTRIA-HUNGARY", [P.crimson, "#fbfaf6", P.crimson], "Austria-Hungary"],
];
const eightNations = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.02} over={<Chip text="JUNE 1900 · A DECLARATION OF WAR" o={ramp(c.abs, c.from + 0.3)} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill={P.parch} />
    <Tag x={960} y={960} text="WAR ON EIGHT NATIONS AT ONCE" o={ramp(c.abs, c.from + 0.4)} size={32} />
    {NATIONS.map(([name, cols, w], i) => {
      const k = popIn(c.abs, wf(276, w));
      const x = 270 + (i % 4) * 420;
      const y = 330 + Math.floor(i / 4) * 360;
      return k > 0 ? (
        <g key={name} transform={`translate(${x} ${y}) scale(${k})`} stroke={INK} strokeWidth={5}>
          {name === "BRITAIN" ? (
            <g>
              <rect x={-130} y={-90} width={260} height={180} fill="#2a3a8a" />
              <path d="M -130 -90 L 130 90 M 130 -90 L -130 90" stroke="#fbfaf6" strokeWidth={26} />
              <path d="M -130 -90 L 130 90 M 130 -90 L -130 90" stroke={P.crimson} strokeWidth={9} />
              <path d="M 0 -90 L 0 90 M -130 0 L 130 0" stroke="#fbfaf6" strokeWidth={40} />
              <path d="M 0 -90 L 0 90 M -130 0 L 130 0" stroke={P.crimson} strokeWidth={22} />
            </g>
          ) : name === "UNITED STATES" ? (
            <g>
              {Array.from({ length: 7 }, (_, j) => <rect key={j} x={-130} y={-90 + j * 25.7} width={260} height={25.7} fill={j % 2 ? "#fbfaf6" : P.crimson} stroke="none" />)}
              <rect x={-130} y={-90} width={110} height={103} fill="#2a3a8a" stroke="none" />
              {Array.from({ length: 9 }, (_, j) => <circle key={j} cx={-112 + (j % 3) * 36} cy={-70 + Math.floor(j / 3) * 32} r={5} fill="#fbfaf6" stroke="none" />)}
            </g>
          ) : name === "JAPAN" ? (
            <g><rect x={-130} y={-90} width={260} height={180} fill="#fbfaf6" /><circle r={52} fill={P.crimson} /></g>
          ) : name === "FRANCE" || name === "ITALY" ? (
            cols.map((col, j) => <rect key={j} x={-130 + j * 87} y={-90} width={87} height={180} fill={col} />)
          ) : (
            cols.map((col, j) => <rect key={j} x={-130} y={-90 + j * 60} width={260} height={60} fill={col} />)
          )}
          <rect x={-130} y={-90} width={260} height={180} fill="none" />
          <text y={140} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={INK} stroke="none">{name}</text>
        </g>
      ) : null;
    })}
  </Stage>
);

// ---------------------------------------------------------------- b278–b279: the governors refuse (map)
const governors: Shot = {
  b: 278,
  kind: "terrain",
  note: "3D map of China: the governors who ignored the war edict — Li Hongzhang (Guangzhou), Zhang Zhidong (Wuchang), Yuan Shikai (Shandong) — and kept their provinces out; host",
  map: "cn-asia",
  cam: [
    { at: 0, lon: 113.0, lat: 30.6, dist: 4000, pitch: 76 },
    { at: 1, lon: 113.4, lat: 30.6, dist: 3800, pitch: 72 },
  ],
  host: "r",
  mood: "smug",
  layers: [
    { city: PL.beijing, text: "BEIJING", capital: true, at: 0.02 },
    { city: PL.guangzhou, text: "LI HONGZHANG", t: wf(279, "Li") },
    { city: PL.wuchang, text: "ZHANG ZHIDONG", t: wf(279, "Zhang") },
    { city: PL.jinan, text: "YUAN SHIKAI", t: wf(279, "Yuan") },
    { label: [112.5, 27.4], text: "THE EDICT: ILLEGITIMATE", size: 30, t: wf(279, "illegitimate") },
  ],
};

// ---------------------------------------------------------------- b280: August 1900 — the relief force fights its way in
const relief = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="AUGUST 1900 · BEIJING" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="THE EIGHT-NATION RELIEF FORCE · ABOUT 20,000 MEN" o={ramp(c.abs, wf(280, "twenty-thousand-man"))} size={22} />
    </>}>
      <Sky id="cxSmoke" />
      <Smoke x={300} y={600} s={1} sec={s} c="#5a5250" />
      <Gate x={760} y={860} s={0.8} />
      <Paving y={860} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Fig key={i} x={((s * 150 + i * 260) % 1700) + 400} y={990 - (i % 2) * 30} scale={0.5} {...[look("allied"), RUSSIAN, JAPANESE, look("redcoat"), look("allied")][i]} facing={-1} walk={s * 5 + i} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b281: before dawn, 15 August — the flight in a mule cart
const flight = (c: Ctx) => {
  const s = c.sec;
  const go = Math.min(1, Math.max(0, (c.abs - wf(281, "mule")) / 4));
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="BEFORE DAWN · 15 AUGUST 1900" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="BY THE ACCOUNTS OF THOSE WITH HER" o={ramp(c.abs, wf(281, "accounts"))} size={24} dark={false} />
      <Tag x={1250} y={150} text="PLAIN BLUE COTTON · HAIR UP LIKE A COMMONER" o={ramp(c.abs, wf(281, "cotton"))} size={22} />
    </>}>
      <Sky id="cxNight" />
      {[0, 1, 2].map((i) => {
        const f = Math.max(0, Math.sin(s * 1.8 + i * 2)) ** 6;
        return <circle key={i} cx={400 + i * 500} cy={300 + i * 40} r={90 * f} fill="#ffcf7a" opacity={0.7 * f} />;
      })}
      <rect x={-60} y={860} width={2160} height={320} fill="#6a5a4a" stroke={INK} strokeWidth={5} />
      <g transform={`translate(${lerp(0, 1200, go)} 0)`}>
        <MuleCart x={900} y={990} s={0.75} sec={go > 0 ? s : 0} facing={1} />
        <Fig x={890} y={900} scale={0.36} {...look("cixiFlight")} pose="sit" mood="worried" />
        <Fig x={1600} y={990} scale={0.5} {...look("eunuch")} walk={go > 0 ? s * 6 : undefined} holdR="lantern" rightArm={40} />
        <Fig x={520} y={990} scale={0.56} {...look("guangxu")} holdR="none" facing={1} walk={go > 0 ? s * 5 : undefined} rightArm={osc(s, 1.6, 20, 40)} mood="worried" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b283: two months on the road to Xi'an (map)
const toXian: Shot = {
  b: 283,
  kind: "terrain",
  note: "3D map: the flight west — Beijing through Taiyuan to Xi'an, autumn 1900; host",
  map: "cn-asia",
  cam: [
    { at: 0, lon: 113.0, lat: 37.6, dist: 2600, pitch: 72 },
    { at: 1, lon: 111.5, lat: 36.6, dist: 2400, pitch: 68 },
  ],
  host: "r",
  mood: "grumpy",
  layers: [
    { city: PL.beijing, text: "BEIJING", capital: true, at: 0.02 },
    { city: [112.55, 37.87], text: "TAIYUAN", at: 0.4 },
    { city: PL.xian, text: "XI'AN", t: wf(283, "Xi'an") },
    { route: [PL.beijing, [115.5, 40.4], [113.6, 38.6], [112.55, 37.87], [111.5, 36.0], [110.2, 34.7], PL.xian], color: P.crimson, dur: 3.5, w: 10, at: 0.05 },
    { label: [107.2, 39.8], text: "TWO MONTHS ON THE ROAD", size: 28, t: wf(283, "months") },
  ],
};

// ---------------------------------------------------------------- b284: millet porridge at a poor village (her later recollection)
const porridge = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="SHE LATER RECALLED: PLAIN MILLET PORRIDGE" o={ramp(c.abs, wf(284, "recalled"))} size={26} />
    </>}>
      <Sky />
      <Cloud x={1500} y={160} />
      <g stroke={INK} strokeWidth={5}>
        <rect x={1150} y={520} width={600} height={380} fill="#b89a6a" />
        <path d="M 1110 530 L 1450 380 L 1790 530 Z" fill="#8a6a4a" />
        <rect x={1380} y={700} width={110} height={200} fill="#4a3a2a" />
      </g>
      <rect x={-60} y={880} width={2040} height={300} fill="#c9a86a" stroke={INK} strokeWidth={5} />
      <rect x={700} y={880} width={200} height={70} fill="#7a4a2a" stroke={INK} strokeWidth={4} />
      <Fig x={800} y={950} scale={0.64} {...look("cixiFlight")} pose="sit" leftArm={100} rightArm={osc(s, 1.2, 100, 135)} nod={10} mood="happy" />
      <g transform="translate(896 828)" stroke={INK} strokeWidth={4}><path d="M -40 0 Q 0 40 40 0 Z" fill="#c9b27a" /><ellipse rx={40} ry={8} fill="#f2d68a" /></g>
      <Fig x={1150} y={990} scale={0.6} {...VILLAGER} facing={-1} holdR="none" rightArm={100} lean={8} />
      <Fig x={1400} y={990} scale={0.52} {...VILLAGER} coat="#8a5a4a" hat="none" facing={-1} mood="surprised" leftArm={osc(s, 2, 30, 60)} />
    </Stage>
  );
};

export const p14: Shot[] = [
  { b: 271, kind: "draw", note: "Chapter 7 opens: summer 1900 — Cixi, 64, scowls on the throne while three anti-foreign princes rant; ANTI-FOREIGN PRINCES FEED HER ANGER (bottom-left kept clear for the chapter label)", draw: summer1900 },
  { b: 272, kind: "draw", note: "Drought-cracked plain at dusk: Boxers in red headbands march with swords, spears and a flag; 扶清滅洋 'SUPPORT THE QING, DESTROY THE FOREIGN'; THE BOXERS · NORTHERN CHINA", draw: (c) => boxers(c, {}) },
  { b: 273, kind: "draw", note: "Boxers practise martial rituals; THEY BELIEVED THEIR RITUALS MADE THEM BULLETPROOF", draw: (c) => boxers(c, { ritual: true }) },
  { b: 274, kind: "draw", note: "A fork in the road; signs SUPPRESS THEM / USE THEM ON THE POWERS; Cixi looks both ways; host", draw: crossroads },
  { b: 275, kind: "draw", note: "A prince hands Cixi a DIPLOMATIC NOTE — \"STEP DOWN — HAND POWER BACK TO GUANGXU\"; a red FORGED stamp lands on it; she flies into a rage", draw: forged, sfx: [[0.35, "pin"]] },
  { b: 276, kind: "draw", note: "June 1900: eight national flags pop up one by one as named — Britain, France, Germany, Russia, the US, Japan, Italy, Austria-Hungary", draw: eightNations, sfx: [[0.3, "card"], [0.4, "card"], [0.5, "card"], [0.6, "card"], [0.7, "card"], [0.78, "card"], [0.86, "card"], [0.94, "card"]] },
  { b: 277, kind: "card", note: "Host card: the siege of the legations lasted 55 days", title: "BEIJING · SUMMER 1900", host: "r", mood: "surprised", body: { num: "55 days", caption: "the siege of the foreign legations" } },
  governors,
  { b: 280, kind: "draw", note: "August 1900, smoke over Beijing: soldiers of several nations march through a city gate; THE EIGHT-NATION RELIEF FORCE · ABOUT 20,000 MEN", draw: relief },
  { b: 281, kind: "draw", note: "Before dawn, 15 August 1900, shell flashes in the sky: Cixi in plain blue cotton rides off in a mule cart with a lantern-bearing eunuch; Guangxu follows; BY THE ACCOUNTS OF THOSE WITH HER", draw: flight },
  { b: 282, kind: "text", note: "Candle card: the Pearl Consort thrown down a well, per palace eunuchs' later testimony (told, not shown)", lines: ["August 1900", "The Pearl Consort is thrown down a well", "— by the later testimony of palace eunuchs"] },
  toXian,
  { b: 284, kind: "draw", note: "A poor village: Cixi in plain clothes sits on a bench eating millet porridge from a bowl; villagers serve and stare; SHE LATER RECALLED", draw: porridge },
];

void React; void CJK; void Flames;
