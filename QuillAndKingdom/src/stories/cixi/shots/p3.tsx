// Part 3 (5:00–7:30): the end of chapter 1 (b43–b54: Xianfeng, the study, the promotions) + chapter 2 "The only son and the
// burning gardens" from b55 (the birth) to b63 (the Taiping toll). Host on the maps, the rank board, a close, two cards.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  Throne, Chip, Desk, Fig, INK, Interior, Ironclad, Memorials, Narrator, Smoke, Flames, Stage, Tag, TILE, lerp, look, osc, popIn, ramp, wf, Sky, PalaceWall, Paving,
} from "../draw";

const GIRL = (coat: string, flower: string) => ({ ...look("lan"), coat, trim: "#2a3a6a", hatColor: flower });

// ---------------------------------------------------------------- b44: 1850 — enthroned at eighteen, an empire in trouble
const enthroned = (c: Ctx) => {
  const s = c.sec;
  const up = Math.min(1, s / 3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[760, 600]} over={<>
      <Chip text="1850 · A NEW EMPEROR, AGED 18" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={1430} y={170} text="REBELLION" o={ramp(c.abs, wf(44, "rebellion"))} size={26} />
      <Tag x={1430} y={600} text="FOREIGN PRESSURE" o={ramp(c.abs, wf(44, "foreign"))} size={26} />
    </>}>
      <Interior />
      <rect x={1120} y={200} width={620} height={340} fill="url(#cxSmoke)" stroke={INK} strokeWidth={8} />
      <Flames x={1300} y={540} s={0.7} sec={s} />
      <Smoke x={1500} y={500} s={0.6} sec={s} />
      <rect x={1120} y={640} width={620} height={240} fill="#7fb6d8" stroke={INK} strokeWidth={8} />
      <Ironclad x={1440} y={860} s={0.42} sec={s} flag="none" />
      <Throne x={680} y={960} s={0.78} />
      <Fig x={lerp(200, 680, up)} y={lerp(990, 900, up)} scale={0.62} {...look("xianfeng")} facing={1} walk={up < 1 ? s * 4 : undefined} mood="worried" />
      <Fig x={250} y={990} scale={0.6} {...look("minister")} pose="kneel" facing={1} nod={14} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b45: frail, a limp, weak lungs
const frail = (c: Ctx) => {
  const s = c.sec;
  const x = lerp(1450, 650, Math.min(1, s / c.dur));
  const step = Math.sin(s * 3.2);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Tag x={760} y={1035} text="FRAIL · A LIMP · WEAK LUNGS — BY MANY ACCOUNTS" o={ramp(c.abs, wf(45, "frail"))} size={24} />}>
      <Sky />
      <PalaceWall y={430} h={360} />
      <Paving y={790} />
      <Fig x={x} y={990 + Math.max(0, step) * 10} scale={0.72} {...look("xianfeng")} facing={-1} holdR="cane" rightArm={20} walk={s * 3.2} lean={6 + Math.max(0, step) * 6} mood="worried" />
      {[0, 1, 2].map((k) => {
        const u = (s * 0.8 + k / 3) % 1;
        return <circle key={k} cx={x - 90 - u * 80} cy={640 - u * 60} r={10 + u * 18} fill="#fff" stroke={INK} strokeWidth={3} opacity={1 - u} />;
      })}
      <Fig x={x + 300} y={990} scale={0.6} {...look("doctor")} facing={-1} walk={s * 3.2} rightArm={60} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b46: Empress Niuhuru (later Ci'an) at prayer — no sons
const niuhuru = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[700, 640]} over={<>
      <Tag x={700} y={150} text="EMPRESS NIUHURU — LATER CI'AN" o={ramp(c.abs, wf(46, "Niuhuru"))} size={28} />
      <Tag x={700} y={1035} text="NO SONS" o={ramp(c.abs, wf(46, "sons"))} size={28} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <Interior />
      <rect x={300} y={500} width={420} height={60} fill="#7a2a1e" stroke={INK} strokeWidth={5} />
      <rect x={340} y={560} width={30} height={340} fill="#5a1e16" stroke={INK} strokeWidth={4} />
      <rect x={650} y={560} width={30} height={340} fill="#5a1e16" stroke={INK} strokeWidth={4} />
      <circle cx={510} cy={400} r={80} fill="url(#cxGlow)" />
      <path d="M 470 500 L 480 360 Q 510 320 540 360 L 550 500 Z" fill={P.gold} stroke={INK} strokeWidth={5} />
      {[440, 510, 580].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={500} x2={x} y2={440} stroke="#7a4a22" strokeWidth={5} />
          <path d={`M ${x} 440 q ${10 * Math.sin(s * 2 + i)} -40 ${-6 * Math.sin(s * 1.6 + i)} -90`} fill="none" stroke="#9a948a" strokeWidth={4} opacity={0.7} />
        </g>
      ))}
      <Fig x={980} y={960} scale={0.72} {...look("cian")} pose="kneel" facing={-1} leftArm={150} rightArm={150} nod={osc(s, 2.6, 0, 16)} lean={osc(s, 2.6, 0, 6)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b47: wine, opera — an opera stage; he drinks
const opera = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={1035} text="BY MANY ACCOUNTS: WINE · OPERA · OPIUM" o={ramp(c.abs, wf(47, "retreated"))} size={24} />}>
      <Interior lamp={false} dim={0.15} />
      <rect x={180} y={260} width={900} height={420} fill="#2a1d14" stroke={INK} strokeWidth={6} />
      <path d="M 140 260 L 1120 260 L 1080 200 L 180 200 Z" fill={TILE} stroke={INK} strokeWidth={5} />
      <rect x={150} y={680} width={960} height={50} fill="#7a2a1e" stroke={INK} strokeWidth={5} />
      <Fig x={460} y={680} scale={0.56} outfit="king" coat="#2a8a5a" trim={P.gold} hat="crown" mood="angry" leftArm={osc(s, 0.8, 90, 160)} rightArm={osc(s, 0.8, 160, 90)} holdR="sword" walk={s * 3} />
      <Fig x={800} y={680} scale={0.56} outfit="manchu" coat="#e86a7a" trim={P.gold} hat="manchu" hair="bun" hatColor="#fbfaf6" mood="happy" leftArm={osc(s, 1.1, 60, 150)} rightArm={osc(s, 1.1, 150, 60)} />
      <rect x={1340} y={800} width={260} height={44} fill="#7a2a1e" stroke={INK} strokeWidth={5} />
      <Fig x={1500} y={960} scale={0.68} {...look("xianfeng")} pose="sit" facing={-1} rightArm={osc(s, 2.4, 70, 140)} nod={osc(s, 2.4, 0, 10)} mood="smug" />
      <Fig x={1760} y={980} scale={0.56} {...look("eunuch")} facing={-1} holdR="keg" rightArm={30} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b48: the memorials pile up
const piles = (c: Ctx) => {
  const s = c.sec;
  const n = Math.min(9, 2 + Math.floor(s * 1.1));
  const labels: [string, string][] = [["PLEAS FOR SILVER", "pleas"], ["CITIES FALLING", "cities"], ["BRITISH & FRENCH DEMANDS", "demands"]];
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[760, 640]}>
      <Interior />
      <Desk x={760} y={960} w={640} />
      {[560, 760, 960].map((x, i) => <Memorials key={x} x={x} y={800} n={Math.max(1, n - i * 2)} />)}
      <rect x={1110} y={910} width={150} height={70} fill="#7a4a2a" stroke={INK} strokeWidth={4} />
      <Fig x={1180} y={980} scale={0.7} {...look("xianfeng")} pose="sit" facing={-1} leftArm={140} rightArm={140} nod={18} lean={4} mood="worried" />
      <Fig x={lerp(1900, 1400, (s % 4) / 4)} y={990} scale={0.56} {...look("eunuch")} facing={-1} holdR="book" rightArm={110} walk={s * 5} />
      {labels.map(([t, w], i) => (
        <Tag key={t} x={760} y={200 + i * 90} text={t} o={ramp(c.abs, wf(48, w))} size={30} dark={i !== 2} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b49: the narrow opening — Lan watches the study
const opening = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[700, 600]} over={<>
      <Tag x={700} y={150} text="THE OPENING EVERYONE ELSE MISSED" o={ramp(c.abs, wf(49, "narrow"))} size={28} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Interior />
      <rect x={760} y={260} width={520} height={600} fill="#ffe9a0" stroke={INK} strokeWidth={8} />
      <circle cx={1020} cy={520} r={260} fill="url(#cxGlow)" />
      <Desk x={1020} y={860} w={360} />
      <Memorials x={940} y={700} n={7} />
      <Memorials x={1100} y={700} n={5} />
      <Fig x={560} y={960} scale={0.7} {...look("lan")} facing={1} lean={osc(s, 3, 2, 7)} look={0.8} leftArm={osc(s, 3, 20, 40)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b50–b51: others try beauty; Lan studies the paperwork
const paperwork = (c: Ctx) => {
  const s = c.sec;
  const hand = ramp(c.abs, wf(51, "useful"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={480} y={120} text="BEAUTY · FLATTERY · OBEDIENCE" o={ramp(c.abs, c.from + 0.2)} size={24} dark={false} />
      <Tag x={1440} y={120} text="THE PAPERWORK" o={ramp(c.abs, wf(51, "paperwork"))} size={28} />
      <Tag x={1440} y={1035} text="ACCORDING TO LATER ACCOUNTS" o={ramp(c.abs, wf(51, "According"))} size={20} dark={false} />
    </>}>
      <rect x={-60} y={-60} width={1020} height={1200} fill="#f7d6e0" />
      <rect x={960} y={-60} width={1020} height={1200} fill="#e8dcc0" />
      <rect x={957} y={-60} width={6} height={1200} fill={INK} />
      <rect x={-60} y={900} width={1020} height={300} fill="#c98aa0" stroke={INK} strokeWidth={5} />
      <rect x={960} y={900} width={1020} height={300} fill="#a8845a" stroke={INK} strokeWidth={5} />
      <Fig x={260} y={980} scale={0.6} {...GIRL("#e88a9a", "#f2c41f")} mood="happy" rightArm={osc(s, 1.2, 120, 160)} leftArm={osc(s, 1.2, 40, 80)} />
      <Fig x={520} y={980} scale={0.6} {...GIRL("#9ac87a", "#e0567a")} mood="smug" facing={-1} rightArm={osc(s, 1.6, 90, 130)} nod={osc(s, 1.6, -6, 6)} />
      <Fig x={780} y={980} scale={0.6} {...GIRL("#c9a0e0", "#fbfaf6")} pose="kneel" mood="calm" nod={14} lean={6} />
      <Desk x={1300} y={980} w={420} />
      <Memorials x={1220} y={820} n={6} />
      <Fig x={lerp(1420, 1580, hand)} y={990} scale={0.66} {...look("lan")} facing={1} holdR="scroll" rightArm={lerp(osc(s, 2, 60, 85), 100, hand)} nod={lerp(10, 0, hand)} />
      <Fig x={1800} y={990} scale={0.66} {...look("xianfeng")} facing={-1} rightArm={lerp(20, 90, hand)} mood={hand > 0.5 ? "smug" : "worried"} />
    </Stage>
  );
};

// ---------------------------------------------------------------- the rank board: a token climbs rung by rung (b52, b57–b58)
const RANKS = ["EMPRESS", "IMPERIAL NOBLE CONSORT", "NOBLE CONSORT", "CONSORT", "IMPERIAL CONCUBINE", "NOBLE LADY", "FIRST-CLASS ATTENDANT", "SECOND-CLASS ATTENDANT"];
const RankBoard: React.FC<{ c: Ctx; steps: [number, number][]; chip: string; who: keyof typeof import("../cast").CAST }> = ({ c, steps, chip, who }) => {
  // steps: [absolute time, rank index (0 = empress)] — the token moves to each rank at its time
  let r = steps[0][1];
  let from = r;
  let k = 1;
  for (const [t, idx] of steps.slice(1)) {
    if (c.abs >= t) {
      from = r;
      r = idx;
      k = Math.min(1, (c.abs - t) / 0.8);
    }
  }
  const y = (i: number) => 170 + i * 92;
  const ty = lerp(y(from), y(r), k);
  return (
    <Stage c={c} z0={1} z1={1.02} over={<>
      <Chip text={chip} o={ramp(c.abs, c.from + 0.2)} />
      <Narrator c={c} mood="happy" point={100} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill={P.parch} />
      {RANKS.map((name, i) => (
        <g key={name} transform={`translate(640 ${y(i)})`}>
          <rect x={-420} y={-38} width={840} height={76} rx={12} fill={i === r && k >= 1 ? P.gold : "#efe4c8"} stroke={INK} strokeWidth={4} />
          <circle cx={-370} cy={0} r={28} fill={INK} />
          <text x={-370} y={11} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill="#fff">{i + 1}</text>
          <text x={-320} y={12} fontFamily={TITLE} fontWeight={900} fontSize={32} fill={INK}>{name}</text>
        </g>
      ))}
      <g transform={`translate(1150 ${ty + 40})`}>
        <Fig x={0} y={0} scale={0.36} {...look(who)} facing={-1} leftArm={100} />
      </g>
      <path d={`M 1080 ${ty} L 1100 ${ty - 16} L 1100 ${ty + 16} Z`} fill={P.crimson} stroke={INK} strokeWidth={3} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b53: one woman among many
const amongMany = (c: Ctx) => {
  const s = c.sec;
  const cols = ["#e88a9a", "#9ac87a", "#c9a0e0", "#f2b46a", "#7fb6d8", "#e0a0c0", "#a0c8b0"];
  const q = popIn(c.abs, wf(53, "delivered"));
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={140} text="NO BACKING · NO FUTURE — UNLESS…" o={ramp(c.abs, wf(53, "backing"))} size={28} />}>
      <Sky />
      <PalaceWall y={430} h={360} />
      <Paving y={790} />
      {cols.map((col, i) => (
        <Fig key={i} x={150 + i * 180 + (i > 3 ? 130 : 0)} y={970 + (i % 2) * 30} scale={0.5} {...GIRL(col, i % 2 ? "#f2c41f" : "#e0567a")} facing={i % 2 ? -1 : 1}
          rightArm={osc(s, 1.4 + i * 0.2, 20, 70)} walk={i % 3 === 0 ? s * 3 + i : undefined} mood="calm" />
      ))}
      <Fig x={830} y={1000} scale={0.56} {...look("yi")} holdR="none" mood="worried" nod={8} />
      {q > 0 && (
        <g transform={`translate(860 380) scale(${q})`}>
          <circle r={110} fill="#fbfaf6" stroke={INK} strokeWidth={6} />
          <path d="M -60 20 Q -60 -40 0 -40 Q 60 -40 60 20 Q 0 60 -60 20 Z" fill={P.gold} stroke={INK} strokeWidth={5} />
          <circle cx={0} cy={-30} r={26} fill="#fdfcf8" stroke={INK} strokeWidth={5} />
          <text x={0} y={90} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={P.crimson}>?</text>
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b54–b55: spring 1856 — the birth of Zaichun
const Baby: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4}>
    <path d="M -60 20 Q -62 -30 0 -34 Q 62 -30 60 20 Q 0 50 -60 20 Z" fill={P.gold} />
    <circle cx={-24} cy={-20} r={24} fill="#fdfcf8" />
    <circle cx={-30} cy={-22} r={3} fill={INK} stroke="none" />
    <circle cx={-18} cy={-22} r={3} fill={INK} stroke="none" />
  </g>
);
const ledgerPaid = (c: Ctx) => {
  const k = ramp(c.abs, wf(54, "paid"), 0.4);
  return (
    <Stage c={c} z0={1} z1={1.06} over={<Chip text="SPRING 1856" o={ramp(c.abs, c.from + 0.2)} />}>
      <Interior />
      <g transform="translate(960 520)">
        <rect x={-340} y={-230} width={680} height={460} rx={10} fill="#f7ecc8" stroke={INK} strokeWidth={6} />
        <line x1={0} y1={-230} x2={0} y2={230} stroke={INK} strokeWidth={5} />
        <text x={-170} y={-150} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill={INK}>DATE</text>
        <text x={170} y={-150} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill={INK}>HOUR</text>
        {[0, 1, 2, 3].map((r) => <line key={r} x1={-310} y1={-80 + r * 70} x2={310} y2={-80 + r * 70} stroke="#7a6a5a" strokeWidth={3} />)}
        <path d="M -60 40 L -10 100 L 110 -40" fill="none" stroke={P.crimson} strokeWidth={22 * k} strokeLinecap="round" strokeLinejoin="round" opacity={k} />
      </g>
    </Stage>
  );
};
const birth = (c: Ctx) => {
  const s = c.sec;
  const run = Math.min(1, Math.max(0, (c.abs - wf(55, "healthy")) / 3));
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[1100, 620]} over={<>
      <Tag x={1100} y={150} text="27 APRIL 1856 · A SON: ZAICHUN" o={ramp(c.abs, wf(55, "April"))} size={28} />
    </>}>
      <Interior />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const u = (s * 0.15 + i / 6) % 1;
        return <circle key={i} cx={200 + i * 300 + Math.sin(s + i) * 40} cy={120 + u * 700} r={10} fill="#f7c0d0" stroke={INK} strokeWidth={2} />;
      })}
      <rect x={1000} y={860} width={360} height={60} fill="#7a2a1e" stroke={INK} strokeWidth={5} />
      <Fig x={1180} y={930} scale={0.72} {...look("yi")} holdR="none" pose="sit" leftArm={100} rightArm={100} mood="happy" nod={6} />
      <Baby x={1250} y={850} s={0.75} />
      <Fig x={1500} y={905} scale={0.56} {...look("maid")} facing={-1} leftArm={osc(s, 0.8, 120, 160)} rightArm={osc(s, 0.8, 160, 120)} mood="happy" />
      <Fig x={800} y={905} scale={0.56} {...look("maid")} coat="#e88a9a" facing={1} leftArm={osc(s, 0.9, 120, 160)} mood="happy" />
      <Fig x={lerp(1700, 2050, run)} y={905} scale={0.56} {...look("eunuch")} facing={1} holdR="scroll" rightArm={120} walk={run > 0 && run < 1 ? s * 7 : undefined} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b56: the only son — the whole court kowtows
const earthquake = (c: Ctx) => {
  const s = c.sec;
  const shake = c.abs > wf(56, "earthquake") && c.abs < wf(56, "earthquake") + 1.2 ? Math.sin(s * 60) * 8 : 0;
  return (
    <Stage c={c} z0={1} z1={1.04} pan={[shake, 0]} over={<Tag x={760} y={150} text="THE ONLY SON" o={ramp(c.abs, wf(56, "only"))} size={34} />}>
      <Interior />
      <g transform="translate(960 380)">
        <rect x={-180} y={-150} width={360} height={300} rx={10} fill={P.crimson} stroke={INK} strokeWidth={6} />
        <rect x={-150} y={-120} width={300} height={240} fill="#f7ecc8" stroke={INK} strokeWidth={4} />
        <text x={0} y={30} textAnchor="middle" fontFamily="'Microsoft YaHei','SimHei',sans-serif" fontWeight={900} fontSize={110} fill={P.crimson}>喜</text>
      </g>
      {Array.from({ length: 5 }, (_, i) => (
        <Fig key={i} x={620 + i * 260} y={990} scale={0.56} {...look(i % 2 ? "minister" : "gong")} pose="kneel" facing={i < 2 ? 1 : -1}
          lean={osc(s, 1.6, 0, 6, i * 0.5)} nod={osc(s, 1.6, 0, 20, i * 0.5)} leftArm={20} rightArm={20} holdR="none" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- the shot list
export const p3: Shot[] = [
  { b: 43, kind: "close", note: "Host: and the Xianfeng Emperor desperately needed a son", heading: "HE NEEDED A SON", mood: "surprised" },
  { b: 44, kind: "draw", note: "1850: the 18-year-old Xianfeng climbs the throne dais; windows show fire (REBELLION) and a foreign warship (FOREIGN PRESSURE); an official kowtows", draw: enthroned },
  { b: 45, kind: "draw", note: "Xianfeng limps along the palace wall with a cane, coughing; a physician follows; FRAIL · A LIMP · WEAK LUNGS — BY MANY ACCOUNTS", draw: frail },
  { b: 46, kind: "draw", note: "Empress Niuhuru (later Ci'an) kneels in prayer before a gilded altar with incense; NO SONS; host", draw: niuhuru },
  { b: 47, kind: "draw", note: "An opera stage: two performers dance and duel; Xianfeng drinks, a eunuch brings a wine jar; BY MANY ACCOUNTS: WINE · OPERA · OPIUM", draw: opera },
  { b: 48, kind: "draw", note: "His desk: memorial piles grow, eunuchs keep bringing more, he slumps; PLEAS FOR SILVER / CITIES FALLING / BRITISH & FRENCH DEMANDS", draw: piles, sfx: [[0.25, "card"], [0.5, "card"], [0.75, "card"]] },
  { b: 49, kind: "draw", note: "Lan leans round a pillar, watching the glowing study full of memorials; THE OPENING EVERYONE ELSE MISSED; host", draw: opening },
  { b: 50, kind: "draw", note: "Split: concubines pose, flatter, bow | Lan sorts memorials at a desk and hands one to the emperor; ACCORDING TO LATER ACCOUNTS", draw: paperwork },
  { b: 52, kind: "draw", note: "Rank board: her token climbs from 6 NOBLE LADY to 5 IMPERIAL CONCUBINE; 1854 · IMPERIAL CONCUBINE YI; host", draw: (c) => <RankBoard c={c} chip="1854 · IMPERIAL CONCUBINE YI" who="lan" steps={[[c.from, 5], [wf(52, "promoted"), 4]]} /> },
  { b: 53, kind: "draw", note: "A courtyard full of consorts; Yi among them, worried; NO BACKING · NO FUTURE — UNLESS… a swaddled baby with '?' pops up", draw: amongMany, sfx: [[0.7, "card"]] },
  { b: 54, kind: "draw", note: "Spring 1856: the eunuch's DATE / HOUR ledger, a red tick lands on it", draw: ledgerPaid, sfx: [[0.6, "pin"]] },
  { b: 55, kind: "draw", note: "Chapter 2 opens, blossoms fall: Consort Yi holds her newborn son; maids cheer; a eunuch runs off with the red announcement; 27 APRIL 1856 · A SON: ZAICHUN", draw: birth },
  { b: 56, kind: "draw", note: "A red 喜 announcement; six officials and princes kowtow in waves; the frame shakes at 'earthquake'; THE ONLY SON", draw: earthquake },
  { b: 57, kind: "draw", note: "Rank board: the token climbs 5 → 4 CONSORT (the same day) → 3 NOBLE CONSORT (1857); host", draw: (c) => <RankBoard c={c} chip="1856–1857 · CONSORT YI → NOBLE CONSORT YI" who="yi" steps={[[c.from, 4], [wf(57, "Consort"), 3], [wf(58, "Noble"), 2]]} /> },
  { b: 59, kind: "card", note: "Host card: three rungs in five years", title: "1852 → 1857", host: "r", mood: "happy", body: { num: "3 rungs", caption: "in five years", note: "Noble Lady → Noble Consort, second only to the Empress" } },
  {
    b: 60,
    kind: "terrain",
    note: "3D map of China, 1856: red pulses at Nanjing (Taiping) and Guangzhou (war with Britain) — the empire burning at the edges; host",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 113.0, lat: 33.0, dist: 4400, pitch: 76 },
      { at: 1, lon: 114.0, lat: 32.0, dist: 4000, pitch: 70 },
    ],
    host: "r",
    mood: "grumpy",
    layers: [
      { city: PL.beijing, text: "BEIJING", capital: true, at: 0.05 },
      { pulse: PL.nanjing, color: P.crimson, t: wf(60, "burning") - 0.4 },
      { pulse: PL.guangzhou, color: P.crimson, t: wf(60, "burning") },
      { pulse: PL.wuchang, color: P.crimson, t: wf(60, "edges") },
    ],
  },
  { b: 61, kind: "close", note: "Host: two catastrophes were tearing the Qing Empire apart", heading: "TWO CATASTROPHES AT ONCE", mood: "surprised" },
  {
    b: 62,
    kind: "terrain",
    note: "3D map: the Taiping march from Guangxi down the Yangtze to Nanjing; TAIPING HEAVENLY KINGDOM; NANJING · ITS CAPITAL; host",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 112.5, lat: 28.0, dist: 3200, pitch: 74 },
      { at: 1, lon: 115.0, lat: 30.0, dist: 2900, pitch: 70 },
    ],
    host: "r",
    mood: "grumpy",
    layers: [
      { route: [[110.3, 25.3], [112.9, 28.2], [114.3, 30.6], [117.0, 30.5], [118.8, 32.06]], color: P.crimson, dur: 3, w: 10, at: 0.1 },
      { city: PL.nanjing, text: "NANJING · TAIPING CAPITAL", t: wf(62, "Nanjing") },
      { label: [113.6, 26.2], text: "TAIPING HEAVENLY KINGDOM", size: 34, t: wf(62, "rival") },
    ],
  },
  { b: 63, kind: "card", note: "Host card: more than 20 million dead by most estimates; crushed in 1864 (told, not shown)", title: "THE TAIPING WAR · 1850–1864", host: "r", mood: "grumpy", body: { num: "20 million+", caption: "dead, by most estimates", note: "crushed in 1864" } },
];

void Smoke;
