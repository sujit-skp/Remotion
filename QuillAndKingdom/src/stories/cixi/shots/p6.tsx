// Part 6 (12:30–15:00): chapter 3 — b104 (two widows = the dynasty) to b126 (the regent princes seized).
// Host: map, Narrator at the secret meeting, two closes.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  Chip, Coffin, Desk, Edict, Fig, Gate, Hall, INK, Interior, Narrator, PalaceWall, Paving, Pine, SealMark, Sedan, Sky, Stage, Tag, Cloud,
  lerp, look, osc, ramp, wf,
} from "../draw";

const SHENGBAO = { outfit: "armour" as const, coat: "#3a5a8a", trim: P.gold, hat: "helmet" as const, hatColor: P.crimson, hair: "queue" as const, beard: "moustache" as const, mood: "stern" as const };
const SOLDIER = { ...look("guard"), coat: "#3a5a8a" };
const DIPLOMAT = { outfit: "frock" as const, coat: "#2a2a3a", trim: "#7a2a2a", hair: "western" as const, hairColor: "#6a4a2a", beard: "moustache" as const, beardColor: "#6a4a2a", mood: "happy" as const };

// ---------------------------------------------------------------- b104–b105: alone a concubine; beside Ci'an, the dynasty
const together = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(105, "Beside") - 0.3, 0.9);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text={k > 0.5 ? "TOGETHER: THE DYNASTY" : "ALONE: A PROMOTED CONCUBINE"} size={30} dark={k > 0.5} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill={k > 0.5 ? "#f7e8c6" : "#cfcac0"} />
      <g opacity={k} transform={`translate(0 ${lerp(200, 0, k)})`}>
        <rect x={560} y={240} width={500} height={420} fill={P.gold} stroke={INK} strokeWidth={6} />
        <path d="M 640 460 Q 700 330 810 400 Q 900 460 960 340" fill="none" stroke={P.crimson} strokeWidth={14} />
        <circle cx={960} cy={340} r={26} fill={P.crimson} stroke={INK} strokeWidth={4} />
        <line x1={560} y1={240} x2={560} y2={900} stroke={INK} strokeWidth={10} />
      </g>
      <rect x={-60} y={900} width={2040} height={300} fill="#a8845a" stroke={INK} strokeWidth={5} />
      <Fig x={lerp(900, 940, k)} y={980} scale={0.72} {...look("cixi")} holdR="none" mood={k > 0.5 ? "smug" : "worried"} leftArm={lerp(14, 60, k)} />
      <Fig x={lerp(1900, 1180, k)} y={980} scale={0.72} {...look("cian")} facing={-1} walk={k > 0 && k < 1 ? s * 5 : undefined} rightArm={lerp(14, 60, k)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b106–b107: Prince Gong in Beijing — Western trust, loyal troops
const gongBeijing = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="BEIJING · 1861" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={500} y={150} text="TRUSTED BY WESTERN MINISTERS" o={ramp(c.abs, wf(107, "trust"))} size={24} />
      <Tag x={1400} y={150} text="SHENGBAO'S TROOPS" o={ramp(c.abs, wf(107, "Shengbao"))} size={24} />
    </>}>
      <Sky />
      <Cloud x={1600} y={140} />
      <PalaceWall y={430} h={380} />
      <Paving y={810} />
      <Fig x={360} y={990} scale={0.64} {...DIPLOMAT} facing={1} rightArm={lerp(60, 80, osc(s, 0.8, 0, 1))} />
      <Fig x={600} y={990} scale={0.64} {...look("gong")} facing={-1} holdR="none" leftArm={lerp(60, 80, osc(s, 0.8, 0, 1))} mood="smug" />
      <Fig x={1100} y={990} scale={0.66} {...SHENGBAO} facing={-1} rightArm={osc(s, 2, 140, 160)} holdR="sword" />
      {[0, 1, 2].map((i) => <Fig key={i} x={1360 + i * 180} y={980 + (i % 2) * 20} scale={0.54} {...SOLDIER} facing={-1} holdR="spear" rightArm={15} walk={s * 4 + i} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b108: the ride north to mourn (map)
const rideNorth: Shot = {
  b: 108,
  kind: "terrain",
  note: "3D map: Prince Gong's ride from Beijing north to Rehe (Chengde), September 1861, 'to mourn his brother'; host",
  map: "cn-asia",
  cam: [
    { at: 0, lon: 117.0, lat: 40.2, dist: 1500, pitch: 70 },
    { at: 1, lon: 117.3, lat: 40.5, dist: 1350, pitch: 66 },
  ],
  host: "r",
  mood: "smug",
  layers: [
    { city: PL.beijing, text: "BEIJING", capital: true, at: 0.05 },
    { city: PL.chengde, text: "REHE (CHENGDE)", at: 0.1 },
    { route: [PL.beijing, [116.9, 40.4], [117.5, 40.7], PL.chengde], color: P.gold, dur: 2.5, w: 10, t: wf(108, "ride") },
    { label: [115.0, 39.2], text: "SEPT 1861 · 'TO MOURN'", size: 28, t: wf(108, "kowtow") },
  ],
};

// ---------------------------------------------------------------- b109: he kowtows at the coffin; the regents keep watch
const mourning = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={1035} text="NEVER ALONE WITH THE EMPRESS DOWAGERS" o={ramp(c.abs, wf(109, "alone"))} size={26} />}>
      <Interior dim={0.12} />
      <Coffin x={520} y={900} s={0.9} />
      <Fig x={940} y={990} scale={0.62} {...look("gong")} pose="kneel" facing={-1} lean={osc(s, 2.2, 0, 6)} nod={osc(s, 2.2, 0, 20)} leftArm={20} rightArm={20} holdR="none" />
      <Fig x={1240} y={990} scale={0.64} {...look("sushun")} facing={-1} look={-0.7} rightArm={osc(s, 2.6, 20, 40)} mood="sly" />
      <Fig x={1420} y={990} scale={0.6} {...look("regent")} facing={-1} holdR="none" leftArm={40} look={-0.7} />
      <rect x={1560} y={330} width={420} height={640} fill="url(#cxSilk)" stroke={INK} strokeWidth={5} />
      <g opacity={0.45}>
        <Fig x={1700} y={960} scale={0.56} {...look("cian")} facing={-1} />
        <Fig x={1860} y={960} scale={0.56} {...look("cixi")} holdR="none" facing={-1} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b110–b112: behind closed doors — the coup is planned
const secretMeeting = (c: Ctx) => {
  const s = c.sec;
  const flick = 1 + 0.08 * Math.sin(s * 9) * Math.sin(s * 3.7);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[860, 640]} over={<>
      <Tag x={760} y={150} text="ACCOUNTS DIFFER ON HOW" o={ramp(c.abs, wf(111, "Accounts"))} size={28} dark={false} />
      <Tag x={760} y={1035} text="BEHIND CLOSED DOORS: A COUP" o={ramp(c.abs, wf(112, "coup") - 1.2)} size={28} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#24130e" />
      <circle cx={860} cy={640} r={420 * flick} fill="url(#cxLamp)" />
      <rect x={140} y={160} width={60} height={760} fill="#6a3a1e" stroke={INK} strokeWidth={5} />
      <rect x={1520} y={160} width={60} height={760} fill="#6a3a1e" stroke={INK} strokeWidth={5} />
      <Desk x={860} y={960} w={560} c="#5a2a1a" />
      <Edict x={860} y={380} w={420} h={200} lines={4} title="THE PLAN" />
      <rect x={850} y={690} width={20} height={40} fill="#efe6d2" stroke={INK} strokeWidth={3} />
      <path d={`M 860 ${676 - 6 * flick} Q 872 688 860 696 Q 848 688 860 ${676 - 6 * flick} Z`} fill="#ffb347" />
      <Fig x={480} y={990} scale={0.64} {...look("cian")} facing={1} lean={12} nod={osc(s, 2.4, 0, 10)} />
      <Fig x={860} y={990} scale={0.64} {...look("cixi")} holdR="none" facing={1} lean={12} rightArm={osc(s, 1.2, 80, 110)} mood="stern" />
      <Fig x={1240} y={990} scale={0.64} {...look("gong")} facing={-1} lean={12} rightArm={osc(s, 1.5, 70, 100)} holdR="brush" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b113: Prince Gong rides back — troops and arrest orders
const preparing = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={150} text="TROOPS · ARREST ORDERS" o={ramp(c.abs, wf(113, "troops"))} size={30} />}>
      <Sky />
      <PalaceWall y={430} h={380} />
      <Paving y={810} />
      <Desk x={460} y={980} w={420} />
      <Edict x={460} y={800} w={300} h={110} lines={3} title="ARREST" />
      <Fig x={680} y={990} scale={0.64} {...look("gong")} facing={-1} holdR="brush" rightArm={osc(s, 0.8, 70, 100)} nod={10} />
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={lerp(1950, 1000 + i * 200, Math.min(1, s / 4))} y={985 + (i % 2) * 20} scale={0.54} {...SOLDIER} facing={-1} holdR="spear" rightArm={15} walk={s < 4 ? s * 5 + i : undefined} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b115–b116: the coffin crawls over the mountains
const crawl = (c: Ctx) => {
  const s = c.sec;
  const x = lerp(820, 1020, Math.min(1, s / c.dur));
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Chip text="LATE OCTOBER 1861 · REHE → BEIJING" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="WELL OVER A HUNDRED BEARERS" o={ramp(c.abs, wf(116, "hundred"))} size={26} />
    </>}>
      <Sky id="cxDusk" />
      <path d="M -60 700 L 260 420 L 560 640 L 900 360 L 1260 600 L 1600 380 L 1980 620 L 1980 900 L -60 900 Z" fill="#8a9a6a" stroke={INK} strokeWidth={5} />
      {[140, 1700, 1850].map((x, i) => <Pine key={x} x={x} y={900} s={0.8 + (i % 2) * 0.1} />)}
      <rect x={-60} y={880} width={2040} height={300} fill="#b9a26a" stroke={INK} strokeWidth={5} />
      <g transform={`translate(${x} 0)`}>
        <line x1={-560} y1={820} x2={560} y2={820} stroke="#7a4a22" strokeWidth={12} />
        <Coffin x={0} y={815} s={0.62} />
        {Array.from({ length: 10 }, (_, i) => (
          <Fig key={i} x={-500 + i * 111} y={990 + (i % 2) * 14} scale={0.42} outfit="peasant" coat={i % 2 ? "#f2f0e8" : "#e8e4d8"} trim="#9a948a" hair="queue" hat="none"
            rightArm={165} leftArm={165} walk={s * 2.4 + i * 0.7} lean={8} mood="worried" />
        ))}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b117: Cixi proposes the faster road
const fasterRoad = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={150} text="GO AHEAD BY THE FASTER ROAD" o={ramp(c.abs, wf(117, "faster"))} size={28} />}>
      <Sky />
      <rect x={-60} y={800} width={2040} height={380} fill="#c9b27a" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={5}>
        <rect x={1180} y={500} width={20} height={320} fill="#7a4a22" />
        <path d="M 1200 520 L 1500 520 L 1560 570 L 1500 620 L 1200 620 Z" fill={P.cream} />
        <text x={1360} y={585} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill={INK} stroke="none">BEIJING</text>
      </g>
      <Sedan x={1680} y={900} s={0.6} />
      <Fig x={560} y={990} scale={0.68} {...look("cixi")} holdR="none" facing={1} rightArm={osc(s, 1.4, 80, 110)} mood="calm" />
      <Fig x={860} y={990} scale={0.66} {...look("sushun")} facing={-1} nod={osc(s, 2, 0, 10)} mood="smug" leftArm={30} />
      <Fig x={300} y={990} scale={0.44} {...look("tongzhiChild")} facing={1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b118–b120: Sushun divides his leadership — two columns
const twoColumns = (c: Ctx) => {
  const s = c.sec;
  const fast = Math.min(1, s / 6);
  const slow = Math.min(1, s / 40);
  return (
    <Stage c={c} z0={1} z1={1.02} over={<>
      <Tag x={420} y={70} text="FAST: THE WIDOWS, THE BOY + ZAIYUAN & DUANHUA" o={ramp(c.abs, wf(119, "Zaiyuan"))} size={22} />
      <Tag x={420} y={1040} text="SLOW: SUSHUN WITH THE COFFIN" o={ramp(c.abs, wf(120, "Sushun"))} size={22} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={600} fill="#e6dcc0" />
      <rect x={-60} y={540} width={2040} height={640} fill="#d8cca8" />
      <rect x={-60} y={530} width={2040} height={12} fill={INK} />
      <rect x={-60} y={420} width={2040} height={110} fill="#c9b27a" stroke={INK} strokeWidth={4} />
      <rect x={-60} y={930} width={2040} height={110} fill="#b9a26a" stroke={INK} strokeWidth={4} />
      <g transform={`translate(${lerp(-200, 420, fast)} 0)`}>
        <Sedan x={500} y={480} s={0.45} />
        <Sedan x={800} y={480} s={0.45} c="#5fae7a" />
        <Fig x={1060} y={500} scale={0.4} {...look("regent")} walk={s * 7} />
        <Fig x={1200} y={500} scale={0.4} {...look("regent")} coat="#5a3a2a" walk={s * 7 + 1} />
      </g>
      <g transform={`translate(${lerp(0, 120, slow)} 0)`}>
        <line x1={100} y1={900} x2={760} y2={900} stroke="#7a4a22" strokeWidth={10} />
        <Coffin x={430} y={895} s={0.42} />
        {Array.from({ length: 6 }, (_, i) => <Fig key={i} x={140 + i * 120} y={1010} scale={0.34} outfit="peasant" coat="#f2f0e8" trim="#9a948a" hair="queue" rightArm={165} leftArm={165} walk={s * 2 + i} />)}
        <Fig x={900} y={1010} scale={0.44} {...look("sushun")} walk={s * 2} mood="smug" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b121–b122: Beijing, 1 November — Prince Gong waits with troops
const arrival = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / 5);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="1 NOVEMBER 1861 · BEIJING" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={1400} y={150} text="PRINCE GONG · LOYAL TROOPS" o={ramp(c.abs, wf(122, "Prince"))} size={26} />
    </>}>
      <Sky />
      <Gate x={960} y={860} s={0.78} />
      <Paving y={860} />
      <Sedan x={lerp(-200, 520, k)} y={960} s={0.6} />
      <Sedan x={lerp(-500, 220, k)} y={960} s={0.6} c="#5fae7a" />
      <Fig x={1240} y={1000} scale={0.62} {...look("gong")} facing={-1} rightArm={osc(s, 2, 60, 100)} mood="smug" />
      {[0, 1, 2].map((i) => <Fig key={i} x={1450 + i * 160} y={990 + (i % 2) * 20} scale={0.54} {...SOLDIER} facing={-1} holdR="spear" rightArm={osc(s, 3, 15, 40, i)} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b123: the trap snaps shut
const snap = (c: Ctx) => {
  const s = c.sec;
  const shut = ramp(c.abs, wf(123, "snapped") - 0.2, 0.35);
  return (
    <Stage c={c} z0={1.06} z1={1.12} focus={[960, 640]} over={<Tag x={960} y={150} text="THE TRAP SNAPS SHUT" o={shut} size={34} />}>
      <Sky id="cxDusk" />
      <Gate x={960} y={900} s={1.05} open={1 - shut} />
      <Paving y={900} />
      {[-1, 1].map((sd) => <Fig key={sd} x={960 + sd * 330} y={1010} scale={0.56} {...SOLDIER} facing={sd > 0 ? -1 : 1} holdR="spear" rightArm={lerp(15, 60, shut)} />)}
      <Fig x={1700} y={1020} scale={0.5} {...look("sushun")} facing={-1} walk={s * 3} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b124: 2 November — the regent princes walk in
const princesArrive = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / c.dur);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="2 NOVEMBER 1861" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text={'"A ROUTINE COURT SESSION"'} o={ramp(c.abs, wf(124, "routine"))} size={26} dark={false} />
    </>}>
      <Sky />
      <Hall x={1000} y={820} s={0.9} w={860} />
      <Paving y={820} />
      <Fig x={lerp(200, 760, k)} y={990} scale={0.64} {...look("regent")} walk={s * 4} mood="smug" />
      <Fig x={lerp(20, 580, k)} y={990} scale={0.64} {...look("regent")} coat="#5a3a2a" walk={s * 4 + 1} mood="smug" />
      <Fig x={1500} y={990} scale={0.56} {...SOLDIER} facing={-1} holdR="spear" rightArm={15} look={-0.6} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b125–b126: the edict with both seals; the princes are seized
const arrest = (c: Ctx, o: { seize?: boolean }) => {
  const s = c.sec;
  const grab = o.seize ? ramp(c.abs, wf(126, "seized") - 0.3, 0.6) : 0;
  return (
    <Stage c={c} z0={1} z1={1.04} over={o.seize ? <Tag x={760} y={150} text="SEIZED ON THE SPOT" o={grab} size={32} /> : <Tag x={760} y={1035} text="CHARGE: USURPING AUTHORITY" o={ramp(c.abs, wf(125, "usurping"))} size={28} />}>
      <Interior />
      {!o.seize && (
        <g>
          <Edict x={1240} y={460} w={560} h={330} lines={6} title="IMPERIAL EDICT" />
          <SealMark x={1040} y={560} s={0.8} text="御賞" k={ramp(c.abs, wf(125, "Yushang"), 0.3)} />
          <SealMark x={1440} y={560} s={0.8} text="同道堂" k={ramp(c.abs, wf(125, "Tongdaotang"), 0.3)} />
        </g>
      )}
      <Fig x={1160} y={990} scale={0.66} {...look("cian")} facing={-1} leftArm={o.seize ? 30 : 130} />
      <Fig x={1360} y={990} scale={0.66} {...look("cixi")} holdR="none" facing={-1} rightArm={o.seize ? osc(s, 1.6, 60, 90) : 130} mood="stern" />
      <Fig x={lerp(560, 640, grab)} y={990} scale={0.64} {...look("regent")} facing={1} mood="surprised" rightArm={o.seize ? lerp(80, 160, grab) : osc(s, 0.6, 60, 110)} leftArm={o.seize ? lerp(40, 160, grab) : 30} />
      <Fig x={lerp(360, 470, grab)} y={990} scale={0.64} {...look("regent")} coat="#5a3a2a" facing={1} mood={o.seize ? "surprised" : "angry"} rightArm={o.seize ? lerp(60, 160, grab) : 30} />
      {o.seize && (
        <g>
          <Fig x={lerp(-100, 300, grab)} y={990} scale={0.6} {...SOLDIER} facing={1} holdR="spear" rightArm={60} walk={grab < 1 ? s * 6 : undefined} />
          <Fig x={lerp(1950, 830, grab)} y={990} scale={0.6} {...SOLDIER} facing={-1} holdR="spear" rightArm={60} walk={grab < 1 ? s * 6 : undefined} />
        </g>
      )}
    </Stage>
  );
};

export const p6: Shot[] = [
  { b: 104, kind: "draw", note: "Cixi alone on grey (ALONE: A PROMOTED CONCUBINE); Ci'an walks in beside her and a dragon banner rises: TOGETHER: THE DYNASTY", draw: together },
  { b: 106, kind: "draw", note: "Beijing 1861: Prince Gong shakes hands with a Western diplomat; the commander Shengbao salutes with his marching troops; TRUSTED BY WESTERN MINISTERS / SHENGBAO'S TROOPS", draw: gongBeijing },
  rideNorth,
  { b: 109, kind: "draw", note: "Rehe: Prince Gong kowtows at the coffin; Sushun and a regent watch him; the widows sit behind a yellow silk screen; NEVER ALONE WITH THE EMPRESS DOWAGERS", draw: mourning },
  { b: 110, kind: "draw", note: "Candle-lit room behind closed doors: Ci'an, Cixi and Prince Gong lean over THE PLAN; ACCOUNTS DIFFER ON HOW; host", draw: secretMeeting },
  { b: 113, kind: "draw", note: "Back in Beijing Prince Gong writes ARREST orders while troops march in; TROOPS · ARREST ORDERS", draw: preparing },
  { b: 114, kind: "close", note: "Host: meanwhile Cixi set a logistical trap right under Sushun's nose", heading: "A LOGISTICAL TRAP", mood: "smug" },
  { b: 115, kind: "draw", note: "Dusk over mountain passes: ten bearers inch the huge coffin along on poles; WELL OVER A HUNDRED BEARERS", draw: crawl },
  { b: 117, kind: "draw", note: "Cixi points down the road to a BEIJING signpost and a waiting sedan; Sushun nods smugly; the boy waits; GO AHEAD BY THE FASTER ROAD", draw: fasterRoad },
  { b: 118, kind: "draw", note: "Two lanes: top — the widows' sedans and the two regent princes race ahead; bottom — Sushun walks slowly beside the coffin and its bearers", draw: twoColumns },
  { b: 121, kind: "draw", note: "1 November 1861: the sedans arrive at a Beijing gate; Prince Gong and loyal troops wait", draw: arrival },
  { b: 123, kind: "draw", note: "The gate doors slam shut, guards lower spears; far off Sushun still strolls; THE TRAP SNAPS SHUT", draw: snap, sfx: [[0.55, "close"]] },
  { b: 124, kind: "draw", note: "2 November 1861: Zaiyuan and Duanhua stroll confidently up to the hall; \"A ROUTINE COURT SESSION\"", draw: princesArrive },
  { b: 125, kind: "draw", note: "Ci'an and Cixi hold up an IMPERIAL EDICT; the 御賞 and 同道堂 seals stamp onto it; the princes gape; CHARGE: USURPING AUTHORITY", draw: (c) => arrest(c, {}), sfx: [[0.4, "pin"], [0.6, "pin"]] },
  { b: 126, kind: "draw", note: "The princes protest, arms up; guards loyal to Prince Gong rush in from both sides; SEIZED ON THE SPOT", draw: (c) => arrest(c, { seize: true }) },
];

void Hall; void React;
