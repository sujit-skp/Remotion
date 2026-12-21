// Part 8 (17:30–20:00): the viceroys opt out — the Mutual Protection of the Southeast; the war is fought in one northern
// corridor (b159–b168) + chapter 5 "Fifty-five days inside a glass cage": the Legation Quarter, its people, eleven
// nations under MacDonald, one garrison (b169–b177).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  Chip, Desk, Edict, Fig, Flag, Interior, Legation, MuleCart, Narrator, Paving, Photo, Sandbags, Sky, Stage, Tag, TartarWall,
  INK, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b160–b161: they read the call to war — and set it aside
const VICEROYS: [string, string][] = [["liu", "LIU KUNYI · NANJING"], ["zhang", "ZHANG ZHIDONG · WUCHANG"], ["liHongzhang", "LI HONGZHANG · GUANGZHOU"], ["yuan", "YUAN SHIKAI · SHANDONG"]];
const viceroysRead = (c: Ctx) => {
  const aside = ramp(c.abs, wf(161, "apply") - 0.5, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<>
      <Tag x={960} y={150} text="IN EFFECT: 'THIS DOES NOT APPLY TO US'" o={aside} size={30} />
      {VICEROYS.map(([k, t], i) => <Tag key={k} x={270 + i * 460} y={1040} text={t} o={ramp(c.abs, c.from + 0.3 + i * 0.2)} size={22} dark={false} />)}
    </>}>
      <Interior lamp />
      {VICEROYS.map(([k], i) => {
        const x = 270 + i * 460;
        return (
          <g key={k}>
            <Fig x={x} y={980} scale={0.48} {...look(k as "liu")} holdR={aside > 0.5 ? "none" : "scroll"} rightArm={lerp(80, 20, aside)} nod={lerp(8, -2, aside)} mood={aside > 0.5 ? "smug" : "stern"} />
            {aside > 0 && <g opacity={aside} transform={`translate(${x + 110} 960) rotate(-80)`}><rect x={-60} y={-14} width={120} height={28} rx={8} fill="#f6d65a" stroke={INK} strokeWidth={3} /></g>}
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b162: Shanghai — the Mutual Protection of the Southeast
const shanghaiDeal = (c: Ctx) => {
  const s = c.sec;
  const shake = c.abs >= wf(162, "understanding") - 0.2;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Chip text="SHANGHAI · LATE JUNE 1900" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={150} text="THE MUTUAL PROTECTION OF THE SOUTHEAST" o={ramp(c.abs, wf(162, "Mutual") - 0.3)} size={30} />
    </>}>
      <Interior lamp={false} />
      <Desk x={960} y={800} w={560} />
      <Edict x={960} y={730} w={220} h={100} lines={3} />
      <Fig x={shake ? 830 : 700} y={1010} scale={0.54} {...look("moderate")} coat="#2f5a4a" holdR="none" rightArm={shake ? 80 : osc(s, 1.4, 30, 60)} mood="smug" />
      <Fig x={shake ? 1090 : 1220} y={1010} scale={0.54} {...look("diplomat")} facing={-1} holdR="none" rightArm={shake ? 80 : osc(s, 1.4, 30, 60)} mood="happy" />
      <Fig x={1460} y={1010} scale={0.5} {...look("macdonald")} coat="#3a3a46" facing={-1} holdR="papers" rightArm={osc(s, 1.8, 40, 70)} mood="smug" />
      <Fig x={420} y={1010} scale={0.5} {...look("moderate")} coat="#4a3a6a" holdR="papers" rightArm={osc(s, 1.6, 40, 70)} mood="calm" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b163: Li Hongzhang — "an illegitimate order"
const liPhoto = (c: Ctx) => (
  <Photo c={c} img="li_hongzhang.jpg" cap="LI HONGZHANG" sub="viceroy at Guangzhou in 1900 · portrait 1871 · Commons, public domain" w={620} h={820} x={760} focus={[0.5, 0.35]} mood="smug">
    <g opacity={ramp(c.abs, wf(163, "illegitimate") - 0.2)}>
      <rect x={1140} y={250} width={420} height={150} rx={14} fill={P.cream} stroke={INK} strokeWidth={5} />
      <text x={1350} y={315} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill={P.crimson}>"AN ILLEGITIMATE</text>
      <text x={1350} y={365} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill={P.crimson}>ORDER"</text>
    </g>
  </Photo>
);

// ---------------------------------------------------------------- b169–b172: chapter 5 — the Legation Quarter from above
const quarterPlan = (c: Ctx) => {
  const s = c.sec;
  const lab = (b: number, w: string) => ramp(c.abs, wf(b, w) - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[1200, 480]} over={<>
      <Tag x={1240} y={90} text="BARELY THREE-QUARTERS OF A MILE ACROSS" o={lab(169, "three")} size={26} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#e9dcbc" />
      {Array.from({ length: 14 }, (_, i) => <line key={i} x1={-60} y1={i * 80} x2={1980} y2={i * 80} stroke="#d8c8a2" strokeWidth={2} />)}
      <g opacity={lab(171, "Imperial")}>
        <rect x={700} y={150} width={1080} height={110} fill="#c0392b" stroke={INK} strokeWidth={5} />
        <text x={1240} y={222} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={P.cream}>WALLS OF THE IMPERIAL CITY</text>
      </g>
      {[[760, 310, 280, 160, "#f2e6c8"], [760, 500, 280, 180, "#f2e6c8"], [1300, 310, 200, 170, "#f2e6c8"], [1540, 310, 220, 160, "#f2e6c8"], [1300, 520, 440, 160, "#f2e6c8"]].map(([x, y, w, h, f], i) => (
        <rect key={i} x={x as number} y={y as number} width={w as number} height={h as number} fill={f as string} stroke={INK} strokeWidth={4} />
      ))}
      <rect x={1090} y={280} width={150} height={460} fill="#8aa88a" stroke={INK} strokeWidth={4} opacity={0.4 + 0.6 * lab(172, "Jade")} />
      <g opacity={lab(172, "Jade")}>
        <text x={1165} y={520} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={INK} transform="rotate(-90 1165 520)">JADE CANAL</text>
      </g>
      <g opacity={lab(170, "Tartar")}>
        <rect x={700} y={760} width={1080} height={110} fill="#8a8a8a" stroke={INK} strokeWidth={5} />
        <text x={1240} y={832} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={P.cream}>THE TARTAR WALL · ~40 FT HIGH</text>
        <MuleCart x={lerp(760, 1700, (s * 0.06) % 1)} y={800} s={0.22} sec={s} />
      </g>
      {[[900, 400, "uk"], [900, 590, "us"], [1400, 395, "ru"], [1650, 390, "fr"], [1520, 600, "jp"]].map(([x, y, k]) => <Flag key={k as string} x={x as number} y={y as number} k={k as string} s={0.3} sec={s} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b172: the real map of the quarter (archive)
const mapPhoto = (c: Ctx) => (
  <Photo c={c} img="legation_map.jpg" cap="THE PEKING LEGATION QUARTER" sub="map, 1900–1902 · Commons, public domain" w={1120} h={700} x={760} focus={[0.5, 0.5]} mood="smug" />
);

// ---------------------------------------------------------------- b173: refuge in the British Legation (archive)
const refugePhoto = (c: Ctx) => (
  <Photo c={c} img="legation_refuge.jpg" cap="TAKING REFUGE IN THE BRITISH LEGATION" sub="civilians and diplomats during the siege, 1900 · R. H. Chandless · Commons, public domain" w={1060} h={720} x={760} focus={[0.5, 0.5]} mood="grumpy" />
);

// ---------------------------------------------------------------- b173: nearly four thousand people
const GROUPS: [number, string, string, string[]][] = [
  [380, "four", "~470 FOREIGN CIVILIANS", ["diplomat", "lady", "priest", "macdonald"]],
  [960, "guards", "~400 GUARDS · EIGHT COUNTRIES", ["usMarine", "brSailor", "jpSoldier", "ruSailor"]],
  [1540, "three", "~3,000 CHINESE CHRISTIANS", ["convert", "convertW", "farmer", "farmWife"]],
];
const people = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.08} z1={1.11} focus={[960, 960]} over={<>
      <Tag x={960} y={150} text="NEARLY 4,000 PEOPLE INSIDE" o={ramp(c.abs, c.from + 0.3)} size={32} />
      {GROUPS.map(([x, w, t], i) => <Tag key={t} x={x} y={1040} text={t} o={ramp(c.abs, wf(173, w, i === 0 ? 1 : 0) - 0.2)} size={20} dark={false} />)}
    </>}>
      <Sky id="cxDay" />
      <Paving y={860} />
      {GROUPS.map(([x, w, , ks], i) => {
        const k = ramp(c.abs, wf(173, w, i === 0 ? 1 : 0) - 0.3, 0.6);
        return (
          <g key={w} opacity={k}>
            {ks.map((kk, j) => (
              <Fig key={j} x={x - 180 + j * 120} y={950 + (j % 2) * 30} scale={0.4} {...look(kk as "diplomat")} facing={j < 2 ? 1 : -1} holdR={i === 1 ? "rifle" : "none"} rightArm={i === 1 ? 12 : osc(s, 1.5, 20, 60, j)} />
            ))}
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b174–b175: at first, chaos — eleven nations, each with its own pride
const chaos = (c: Ctx) => {
  const s = c.sec;
  const officers: [string, string][] = [["myers", "us"], ["brSailor", "uk"], ["ruSailor", "ru"], ["shiba", "jp"], ["deSoldier", "de"], ["henry", "fr"]];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={150} text="ELEVEN NATIONS · ELEVEN PRIDES" o={ramp(c.abs, wf(175, "Eleven") - 0.3)} size={30} />}>
      <Sky id="cxDay" />
      <Paving y={880} />
      {officers.map(([k, f], i) => {
        const x = 260 + i * 280;
        return (
          <g key={k}>
            <Flag x={x + 60} y={900} k={f} s={0.4} sec={s + i} />
            <Fig x={x} y={1010} scale={0.48} {...look(k as "myers")} facing={i % 2 ? -1 : 1} holdR="none" rightArm={osc(s, 0.9, 70, 140, i)} leftArm={osc(s, 1.3, 20, 60, i)} mood="angry" />
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b176: MacDonald takes overall command (archive)
const macPhoto = (c: Ctx) => (
  <Photo c={c} img="macdonald.jpg" cap="SIR CLAUDE MACDONALD" sub="British minister, a former army officer · given overall command · Commons, public domain" w={640} h={820} x={760} focus={[0.5, 0.35]} mood="smug" />
);

// ---------------------------------------------------------------- b177: one desperate garrison
const garrison = (c: Ctx) => {
  const s = c.sec;
  const ks = ["usMarine", "brSailor", "ruSailor", "jpSoldier", "frSailor"];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={150} text="ONE DESPERATE GARRISON" o={ramp(c.abs, wf(177, "single") - 0.3)} size={32} />}>
      <Sky id="cxDusk" />
      <Paving y={880} />
      <Legation x={1500} y={860} s={0.6} />
      <Sandbags x0={1100} x1={1900} y={900} rows={2} />
      {ks.map((k, i) => {
        const x = lerp(-100 + i * 220, 600 + i * 200, Math.min(1, s / 5));
        return (
          <g key={k}>
            <Fig x={x} y={1010} scale={0.48} {...look(k as "usMarine")} walk={s * 6} holdR="none" rightArm={150} leftArm={150} />
            <rect x={x - 46} y={1010 - 0.48 * 560} width={92} height={40} rx={14} fill={["#c0392b", "#f2c41f", "#5a8ac8", "#7aa86a", "#e0567a"][i]} stroke={INK} strokeWidth={3} />
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- the shot list (Part 8)
export const p8: Shot[] = [
  {
    b: 159,
    kind: "terrain",
    note: "3D map of China: the great viceroys — Liu Kunyi (Nanjing), Zhang Zhidong (Wuchang), Li Hongzhang (Guangzhou), Yuan Shikai (Shandong, Jinan); host",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 115.5, lat: 31.0, dist: 4200, pitch: 60 },
      { at: 1, lon: 115.0, lat: 30.0, dist: 4000, pitch: 56 },
    ],
    host: "r",
    mood: "smug",
    layers: [
      { city: PL.beijing, text: "BEIJING", capital: true, at: 0.02 },
      { pin: PL.nanjing, title: "LIU KUNYI", sub: "NANJING", t: wf(159, "Liu"), box: [125.5, 33.0] },
      { pin: PL.wuchang, title: "ZHANG ZHIDONG", sub: "WUCHANG", t: wf(159, "Zhang"), box: [105.5, 32.5] },
      { pin: PL.guangzhou, title: "LI HONGZHANG", sub: "GUANGZHOU", t: wf(159, "Li"), box: [106.0, 23.0] },
      { pin: PL.jinan, title: "YUAN SHIKAI", sub: "SHANDONG", t: wf(159, "Yuan"), box: [124.5, 38.5] },
    ],
  },
  { b: 160, kind: "draw", note: "Four viceroys (Liu, Zhang, Li, Yuan) each read the yellow war edict — then lower it and set it aside, smug; IN EFFECT: 'THIS DOES NOT APPLY TO US'", draw: viceroysRead },
  { b: 162, kind: "draw", note: "Shanghai: a viceroys' agent and a foreign consul shake hands across a desk; another agent and a consul with papers; THE MUTUAL PROTECTION OF THE SOUTHEAST", draw: shanghaiDeal },
  { b: 163, kind: "draw", note: "Archive: Li Hongzhang (portrait 1871, Commons PD), framed; a card: \"AN ILLEGITIMATE ORDER\"; host", draw: liPhoto, sfx: [[0.02, "archive"], [0.3, "card"]] },
  { b: 164, kind: "card", note: "Host card: the deal — foreign navies stay out of the Yangtze and southern ports; the viceroys suppress the Boxers, protect foreigners, keep trade flowing", title: "THE DEAL", host: "r", mood: "smug", body: { list: ["navies stay out of the Yangtze and southern ports", "viceroys suppress the Boxers", "foreigners protected", "trade keeps flowing"] } },
  { b: 165, kind: "close", note: "Host: stop and appreciate what just happened", heading: "STOP AND APPRECIATE THIS", mood: "surprised" },
  {
    b: 166,
    kind: "terrain",
    note: "3D map of China: the south and the Yangtze provinces OPT OUT (gold pins, calm); the war is fought in one red corridor Beijing–Tianjin–Dagu: THE WAR ZONE; host",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 115.0, lat: 31.0, dist: 4200, pitch: 58 },
      { at: 1, lon: 116.6, lat: 38.4, dist: 1600, pitch: 60 },
    ],
    host: "r",
    mood: "smug",
    layers: [
      { label: [113.0, 28.0], text: "OPTED OUT", size: 70, at: 0.03, out: 0.55 },
      { pulse: PL.nanjing, color: P.gold, at: 0.05, out: 0.55 },
      { pulse: PL.wuchang, color: P.gold, at: 0.08, out: 0.55 },
      { pulse: PL.guangzhou, color: P.gold, at: 0.11, out: 0.55 },
      { pulse: PL.shanghai, color: P.gold, at: 0.14, out: 0.55 },
      { route: [PL.beijing, PL.tianjin, PL.dagu], color: P.crimson, dur: 1.8, w: 16, t: wf(168, "corridor") - 0.6 },
      { city: PL.beijing, text: "BEIJING", capital: true, t: wf(168, "north") },
      { city: PL.dagu, text: "DAGU", t: wf(168, "sea") },
      { label: [119.6, 40.9], text: "THE WAR ZONE", size: 54, t: wf(168, "scorched") },
    ],
  },
  { b: 169, kind: "draw", note: "Chapter 5 opens: a parchment plan of the Legation Quarter — compounds with flags; labels pop: the Tartar Wall (~40 ft, a cart rides on top), the walls of the Imperial City, the Jade Canal; BARELY THREE-QUARTERS OF A MILE ACROSS (bottom-left kept clear for the chapter label)", draw: quarterPlan },
  { b: 172, kind: "draw", note: "Archive: map of the Peking Legation Quarter, 1900–1902 (Commons PD), framed; host", draw: mapPhoto, sfx: [[0.02, "archive"]] },
  { b: 173, kind: "draw", note: "Archive: civilians and diplomats taking refuge in the British Legation during the siege, 1900 (Chandless, Commons PD), framed; host", draw: refugePhoto, sfx: [[0.02, "archive"]] },
  { b: 173, w: 9, kind: "draw", note: "Three groups fade in: ~470 FOREIGN CIVILIANS (diplomat, wife, priest), ~400 GUARDS · EIGHT COUNTRIES (rifles), ~3,000 CHINESE CHRISTIANS; NEARLY 4,000 PEOPLE INSIDE", draw: people },
  { b: 174, kind: "draw", note: "Six officers of six nations, each beside his flag, argue and gesture; ELEVEN NATIONS · ELEVEN PRIDES", draw: chaos },
  { b: 176, kind: "draw", note: "Archive: Sir Claude MacDonald (Commons PD), framed — given overall command; host", draw: macPhoto, sfx: [[0.02, "archive"]] },
  { b: 177, kind: "draw", note: "Marines and sailors of five nations carry coloured sandbags together toward a barricaded legation; ONE DESPERATE GARRISON", draw: garrison },
];

void popIn; void TartarWall; void Narrator; void React;
