// Part 15 (35:00–37:30): plunder — mansions, storehouses, the prize auctions; missionaries' fines and Mark Twain; the
// observatory instruments to Potsdam; Waldersee and the Kaiser's Hun speech; punitive expeditions; Russia in Manchuria and
// Blagoveshchensk; the end of the Boxers (b314–b331) + chapter 9 "The 450-million-tael ledger": the Boxer Protocol and its
// clauses (b332–b337).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  Chip, Desk, Fig, Flag, Flames, Interior, Ledger, MudHouse, Narrator, Paving, Photo, Sky, Smoke, Stage, Tag,
  INK, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b314–b315: princes' mansions, storehouses, pawnshops, homes — into army packs
const LOOT: [string, string, string][] = [["Silks", "SILKS", "#c0392b"], ["jades", "JADES", "#3f9a7a"], ["furs", "FURS", "#8a6a4a"], ["porcelain", "PORCELAIN", "#5a8ac8"], ["bronze", "BRONZE BUDDHAS", "#b8862a"], ["silver", "SILVER", "#c8c8d0"]];
const packs = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={960} y={70} text="PRINCES' MANSIONS · STOREHOUSES · PAWNSHOPS · ORDINARY HOMES" o={ramp(c.abs, wf(314, "mansions") - 0.3)} size={22} />
      {LOOT.map(([w, t], i) => <Tag key={w} x={260 + i * 280} y={160} text={t} o={ramp(c.abs, wf(315, w) - 0.2)} size={20} dark={false} />)}
    </>}>
      <Sky id="cxDusk" />
      <Paving y={880} />
      {[300, 760, 1220, 1680].map((x, i) => (
        <g key={x} transform={`translate(${x} 860)`} stroke={INK} strokeWidth={4}>
          <rect x={-170} y={-260} width={340} height={260} fill={["#c8452e", "#8a6a4a", "#5a6a7a", "#c9a777"][i]} />
          <path d={`M -190 -256 L 0 -330 L 190 -256 Z`} fill={["#f2b632", "#5a3a2a", "#3a4a5a", "#7a4a3a"][i]} />
          <rect x={-60} y={-150} width={120} height={150} fill="#1a1612" />
        </g>
      ))}
      {LOOT.map(([w, , col], i) => {
        const t = Math.max(0, Math.min(1, (c.abs - wf(315, w) + 0.2) / 0.9));
        return t > 0 ? <rect key={w} x={lerp(300 + (i % 4) * 460, 980, t) - 30} y={lerp(800, 900, t) - Math.sin(t * Math.PI) * 140} width={60} height={46} rx={10} fill={col} stroke={INK} strokeWidth={3} opacity={1 - t * 0.3} /> : null;
      })}
      <Fig x={980} y={1010} scale={0.54} {...look("looter")} holdR="suitcase" rightArm={15} leftArm={osc(s, 0.8, 60, 120)} mood="sly" />
      <Fig x={620} y={1010} scale={0.5} {...look("ruSailor")} holdR="none" rightArm={osc(s, 1, 100, 150)} mood="sly" />
      <Fig x={1360} y={1010} scale={0.5} {...look("deSoldier")} facing={-1} holdR="suitcase" rightArm={15} mood="sly" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b316: the British Legation's prize committee — sold at auction
const auction = (c: Ctx) => {
  const s = c.sec;
  const bang = (s % 2.2) < 0.25;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Tag x={960} y={150} text="LOOTING AS A REGULATED BUSINESS" o={ramp(c.abs, wf(316, "regulated") - 0.3)} size={28} />
      <Tag x={960} y={240} text="PRIZE COMMITTEE → AUCTION → PROCEEDS SHARED OUT" o={ramp(c.abs, wf(316, "auction") - 0.3)} size={26} />
    </>}>
      <Interior lamp />
      <Fig x={960} y={810} scale={0.48} {...look("macdonald")} coat="#5a4a3a" holdR="hammer" rightArm={bang ? 150 : 110} mood="smug" />
      <Desk x={960} y={930} w={420} />
      <g stroke={INK} strokeWidth={4} transform="translate(0 68)">
        <path d="M 800 700 q 20 -80 40 0 Z" fill="#5a8ac8" />
        <rect x={1030} y={660} width={60} height={40} fill="#c0392b" />
        <ellipse cx={1125} cy={690} rx={36} ry={14} fill="#c8c8d0" />
      </g>
      {(["brSailor", "gaselee", "diplomat", "lady"] as const).map((k, i) => (
        <Fig key={k} x={[260, 520, 1400, 1660][i]} y={1010} scale={0.48} {...look(k)} facing={i < 2 ? 1 : -1} holdR="none" rightArm={(s + i * 0.6) % 2.4 < 0.6 ? 150 : 30} mood="happy" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b317: Mark Twain savaged the missionaries' fines in print (archive)
const twainPhoto = (c: Ctx) => (
  <Photo c={c} img="mark_twain.jpg" cap="MARK TWAIN" sub="savaged the missionaries' fines in print, 1901 · portrait 1867 · Commons, public domain" w={600} h={800} x={760} focus={[0.5, 0.35]} mood="smug" />
);

// ---------------------------------------------------------------- b318–b319: the observatory's bronze instruments — to Potsdam
const observatory = (c: Ctx) => {
  const s = c.sec;
  const carry = ramp(c.abs, wf(318, "took") - 0.3, 3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Chip text="THE OLD BEIJING OBSERVATORY" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={180} text="BRONZE INSTRUMENTS · SOME MORE THAN TWO CENTURIES OLD" o={ramp(c.abs, wf(318, "centuries") - 0.3)} size={24} />
      <Tag x={960} y={270} text="THE GERMANS SHIPPED THEIRS TO POTSDAM" o={ramp(c.abs, wf(319, "Potsdam") - 0.3)} size={28} />
    </>}>
      <Sky id="cxDay" />
      <rect x={-60} y={700} width={2040} height={420} fill="#8e8a84" stroke={INK} strokeWidth={5} />
      <g transform={`translate(${lerp(760, 1360, carry)} 868)`} stroke="#5a3a14" strokeWidth={10} fill="none">
        <line x1={-158} y1={0} x2={158} y2={0} stroke="#6a4a22" strokeWidth={16} />
        <circle cx={0} cy={-170} r={130} stroke="#b8862a" />
        <ellipse cx={0} cy={-170} rx={130} ry={44} stroke="#b8862a" />
        <ellipse cx={0} cy={-170} rx={44} ry={130} stroke="#b8862a" />
        <line x1={0} y1={-40} x2={0} y2={0} stroke="#6a4a22" strokeWidth={18} />
      </g>
      <Fig x={lerp(560, 1160, carry)} y={1000} scale={0.5} {...look("deSoldier")} walk={carry > 0 && carry < 1 ? s * 5 : undefined} holdR="none" rightArm={150} leftArm={150} />
      <Fig x={lerp(960, 1560, carry)} y={1000} scale={0.5} {...look("frSailor")} facing={-1} walk={carry > 0 && carry < 1 ? s * 5 : undefined} holdR="none" rightArm={150} leftArm={150} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b320: Waldersee arrives as allied commander — after the fighting
const waldersee = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[860, 620]} over={<>
      <Tag x={860} y={150} text="FIELD MARSHAL ALFRED VON WALDERSEE · ALLIED COMMANDER" o={ramp(c.abs, wf(320, "Waldersee") - 0.3)} size={24} />
      <Tag x={860} y={240} text="ARRIVED AFTER THE FIGHTING WAS OVER" o={ramp(c.abs, wf(320, "after") - 0.3)} size={28} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <Paving y={880} />
      <Flag x={1240} y={880} k="de" s={0.7} sec={s} />
      <Fig x={lerp(-100, 760, Math.min(1, s / 3.5))} y={1010} scale={0.58} {...look("waldersee")} walk={s < 3.5 ? s * 5 : undefined} holdR="papers" rightArm={s < 3.5 ? 30 : osc(s, 1.6, 60, 90)} mood="smug" />
      <Fig x={1020} y={1010} scale={0.46} {...look("deSoldier")} facing={-1} holdR="rifle" rightArm={12} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b322–b323: punitive expeditions into the towns of Zhili
const punitive = (c: Ctx) => {
  const s = c.sec;
  const burn = ramp(c.abs, wf(323, "burned") - 0.3, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Tag x={960} y={150} text="DOZENS OF PUNITIVE EXPEDITIONS INTO ZHILI" o={ramp(c.abs, wf(322, "punitive") - 0.3)} size={28} />
    </>}>
      <Sky id="cxSmoke" />
      {[1100, 1480].map((x, i) => (
        <g key={x}>
          <MudHouse x={x} y={860} s={0.7} />
          {burn > 0 && <Flames x={x} y={720} s={0.7 * burn} sec={s + i} />}
        </g>
      ))}
      {burn > 0 && <Smoke x={1300} y={480} s={1.1} sec={s} c="#4a4448" />}
      <rect x={-60} y={860} width={2040} height={260} fill="#b8a878" stroke={INK} strokeWidth={5} />
      {(["deSoldier", "deSoldier", "looter", "deSoldier"] as const).map((k, i) => (
        <Fig key={i} x={lerp(-100 + i * 150, 300 + i * 150, Math.min(1, s / 5))} y={1000 + (i % 2) * 16} scale={0.48} {...look(k)} walk={s * 5} holdR="rifle" rightArm={12} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b331: the diplomats of eleven nations draw up the bill
const theBill = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<Tag x={960} y={150} text="THE DIPLOMATS OF ELEVEN NATIONS DRAW UP THE BILL" o={ramp(c.abs, c.from + 0.3)} size={28} />}>
      <Interior lamp={false} />
      <Desk x={960} y={980} w={760} />
      <Ledger x={960} y={712} s={0.7} k={Math.min(1, c.t * 1.4)} rows={["Russia", "…", "Germany", "…", "France", "…", "Britain", "…"]} />
      <Fig x={500} y={1010} scale={0.5} {...look("diplomat")} holdR="brush" rightArm={osc(s, 0.6, 70, 100)} mood="smug" />
      <Fig x={1420} y={1010} scale={0.5} {...look("macdonald")} facing={-1} holdR="papers" rightArm={osc(s, 1.2, 50, 80)} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b332: chapter 9 — 7 September 1901, Li Hongzhang signs the Boxer Protocol
const signing = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[1240, 560]} over={<Tag x={1240} y={90} text="7 SEPTEMBER 1901 · THE BOXER PROTOCOL" o={ramp(c.abs, c.from + 0.4)} size={30} />}>
      <Interior lamp />
      <Fig x={1240} y={825} scale={0.5} {...look("liHongzhang")} holdR="brush" rightArm={osc(s, 0.7, 70, 95)} mood="stern" />
      <Desk x={1240} y={950} w={620} />
      <g transform="translate(1330 792)" stroke={INK} strokeWidth={4}>
        <path d="M -130 0 L -100 -34 L 120 -34 L 150 0 Z" fill="#f7ecc8" />
        {[0, 1].map((i) => <line key={i} x1={-96 - i * 8} y1={-24 + i * 11} x2={112 + i * 10} y2={-24 + i * 11} stroke="#a99a6a" strokeWidth={3} />)}
      </g>
      <Fig x={1680} y={1010} scale={0.48} {...look("diplomat")} facing={-1} holdR="papers" rightArm={40} />
    </Stage>
  );
};
const liSigningPhoto = (c: Ctx) => (
  <Photo c={c} img="li_hongzhang_signing.jpg" cap="LI HONGZHANG · 1901" sub="he would die two months after signing · Commons, public domain" w={600} h={820} x={760} focus={[0.5, 0.4]} mood="grumpy" />
);

// ---------------------------------------------------------------- b333: the signing, Chinese side (archive)
const protocolPhoto = (c: Ctx) => (
  <Photo c={c} img="protocol.jpg" cap="SIGNING THE BOXER PROTOCOL · PEKING, 1901" sub="the Chinese side · Commons, public domain" w={1060} h={720} x={760} focus={[0.5, 0.5]} mood="grumpy" />
);

const eggPhoto = (c: Ctx) => (
  <Photo c={c} img="puck_egg.jpg" cap="'A TROUBLESOME EGG TO HATCH'" sub="J. S. Pughe, Puck · Library of Congress, public domain" w={1060} h={700} x={760} focus={[0.5, 0.5]} mood="grumpy">
    <g opacity={ramp(c.abs, wf(327, "dead") - 0.3)}>
      <rect x={300} y={950} width={920} height={70} rx={10} fill={INK} stroke={P.goldLight} strokeWidth={3} />
      <text x={760} y={996} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={P.goldLight}>BY THE END OF 1900, THE BOXER MOVEMENT WAS DEAD</text>
    </g>
  </Photo>
);
const sacredGate = (c: Ctx) => (
  <Photo c={c} img="american_troops.jpg" cap="US 9TH INFANTRY AT THE SACRED GATE, FORBIDDEN CITY" sub="the capital occupied by foreign flags · Underwood & Underwood · Commons, public domain" w={760} h={760} x={760} focus={[0.5, 0.5]} mood="grumpy" />
);
const templePhoto = (c: Ctx) => (
  <Photo c={c} img="temple_ruin.jpg" cap="PEKING · A DESTROYED TEMPLE" sub="Bundesarchiv Bild 137-000625 · CC BY-SA 3.0 de" w={900} h={720} x={760} focus={[0.5, 0.5]} mood="grumpy">
    <Tag x={760} y={1010} text="VILLAGES FINED AND BURNED · MANY PEOPLE EXECUTED" o={ramp(c.abs, wf(323, "fined") - 0.3)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- the shot list (Part 15)
export const p15: Shot[] = [
  { b: 314, kind: "draw", note: "A row of buildings (a prince's mansion, a storehouse, a pawnshop, a home) with broken doors; soldiers carry off loot — silks, jades, furs, porcelain, bronze Buddhas, silver — into packs as each is named", draw: packs },
  { b: 316, kind: "draw", note: "An auction in the British Legation: an auctioneer with a gavel at a desk of loot; officers and a lady bid with raised hands; LOOTING AS A REGULATED BUSINESS; PRIZE COMMITTEE → AUCTION → PROCEEDS SHARED OUT", draw: auction },
  { b: 317, kind: "draw", note: "Archive: Mark Twain (portrait 1867, Commons PD), framed — he savaged the missionaries' fines in print in 1901; host", draw: twainPhoto, sfx: [[0.02, "archive"]] },
  { b: 318, kind: "draw", note: "The old Beijing Observatory platform: a German and a French soldier carry off a bronze armillary sphere; BRONZE INSTRUMENTS · SOME MORE THAN TWO CENTURIES OLD; THE GERMANS SHIPPED THEIRS TO POTSDAM", draw: observatory },
  { b: 320, kind: "draw", note: "Field Marshal von Waldersee strides in under a German flag with papers; a German soldier stands by; host; ARRIVED AFTER THE FIGHTING WAS OVER", draw: waldersee },
  { b: 321, kind: "card", note: "Host card: the Kaiser's Hun speech (27 July 1900) — give no quarter, so that no Chinese would ever again dare look askance at a German", title: "THE KAISER'S 'HUN SPEECH'", host: "r", mood: "grumpy", body: { quote: "Give no quarter … so that no Chinese will ever again dare to look askance at a German.", who: "Kaiser Wilhelm II, Bremerhaven, 27 July 1900" } },
  { b: 322, kind: "draw", note: "A German column marches toward a village; houses catch fire; DOZENS OF PUNITIVE EXPEDITIONS INTO ZHILI; VILLAGES FINED AND BURNED · MANY PEOPLE EXECUTED (nothing graphic)", draw: punitive },
  { b: 323, kind: "draw", note: "Archive: a destroyed temple, Peking (Bundesarchiv, CC BY-SA 3.0 de), framed; host", draw: templePhoto, sfx: [[0.02, "archive"]] },
  {
    b: 324,
    kind: "terrain",
    note: "3D map: Russia pours 100,000+ troops into Manchuria (red routes from the north); Blagoveshchensk pin on the Amur — thousands of Chinese residents drowned; host",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 120.5, lat: 44.5, dist: 3000, pitch: 54 },
      { at: 1, lon: 121.5, lat: 45.5, dist: 2800, pitch: 52 },
    ],
    host: "r",
    mood: "grumpy",
    layers: [
      { label: [125.5, 44.5], text: "MANCHURIA", size: 60, at: 0.03 },
      { route: [[118.0, 50.5], [122.5, 46.8], [125.3, 43.9]], color: P.crimson, dur: 2, w: 10, t: wf(324, "pour") },
      { route: [[131.0, 46.5], [127.6, 45.75]], color: P.crimson, dur: 1.5, w: 10, t: wf(324, "hundred") },
      { route: [PL.blagoveshchensk, [126.6, 47.2], [125.3, 43.9]], color: P.crimson, dur: 2, w: 10, t: wf(324, "troops") },
      { pin: PL.blagoveshchensk, title: "BLAGOVESHCHENSK", sub: "THOUSANDS OF CHINESE RESIDENTS DROWNED IN THE AMUR", t: wf(325, "Blagoveshchensk"), box: [118.5, 52.0] },
      { label: [120.0, 42.0], text: "NEXT: RUSSO-JAPANESE WAR, 1904", size: 36, t: wf(326, "Russo") },
    ],
  },
  { b: 327, kind: "draw", note: "Archive: J. S. Pughe's Puck cartoon 'A troublesome egg to hatch' (LoC, PD), framed; BY THE END OF 1900, THE BOXER MOVEMENT WAS DEAD; host", draw: eggPhoto, sfx: [[0.02, "archive"]] },
  { b: 329, kind: "draw", note: "Archive: the US 9th Infantry at the Forbidden City's Sacred Gate, 1900 (Underwood & Underwood stereo, Commons PD), framed — the capital occupied by foreign flags; host", draw: sacredGate, sfx: [[0.02, "archive"]] },
  { b: 331, kind: "draw", note: "Two diplomats at a long desk fill a ledger with the powers' names; THE DIPLOMATS OF ELEVEN NATIONS DRAW UP THE BILL", draw: theBill },
  { b: 332, kind: "draw", note: "Chapter 9 opens: Li Hongzhang signs a document at a desk; a foreign envoy waits; 7 SEPTEMBER 1901 · THE BOXER PROTOCOL (bottom-left kept clear for the chapter label)", draw: signing },
  { b: 332, w: 9, kind: "draw", note: "Archive: Li Hongzhang in 1901 (Commons PD), framed — he would die two months after signing; host", draw: liSigningPhoto, sfx: [[0.02, "archive"]] },
  { b: 333, kind: "draw", note: "Archive: signing the Boxer Protocol, Peking 1901 — the Chinese side (Commons PD), framed; host", draw: protocolPhoto, sfx: [[0.02, "archive"]] },
  { b: 334, kind: "card", note: "Host card: the Protocol's clauses — the Dagu Forts razed; foreign troops guard the Legation Quarter and the railway to the sea; pro-Boxer officials executed, ordered to kill themselves or banished (Yuxian executed); examinations suspended five years in 45 towns", title: "THE BOXER PROTOCOL", host: "r", mood: "grumpy", body: { list: ["the Dagu Forts razed", "foreign guards at the legations and railway", "pro-Boxer officials executed or banished", "exams suspended 5 years in 45 towns"] } },
];

void popIn; void TITLE; void React;
