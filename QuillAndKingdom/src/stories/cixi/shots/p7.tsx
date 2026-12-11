// Part 7 (15:00–17:30): the end of chapter 3 (b127–b143: Miyun, the regents' fate, the Xinyou Coup, the curtain) +
// chapter 4 "Behind the yellow silk screen" to b149 (powers to the Han generals). Executions are told, never shown.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Horse } from "../../taiping/draw";
import {
  CJK, Chip, Curtain, Desk, Edict, Fig, INK, Interior, Memorials, Narrator, PalaceWall, Paving, Sky, Stage, Tag, Throne, Hall, Ironclad,
  lerp, look, osc, popIn, ramp, wf,
} from "../draw";
import type { Look } from "../draw";

const SOLDIER = { ...look("guard"), coat: "#3a5a8a" };
const ZENG = { outfit: "official" as const, coat: "#2a4a3a", hat: "official" as const, hatColor: P.crimson, hair: "queue" as const, beard: "goatee" as const, beardColor: "#4a4440", mood: "stern" as const };
const ZUO = { ...ZENG, coat: "#4a2a2a", beard: "full" as const, beardColor: "#3a3430" };
const DIPLOMAT = { outfit: "frock" as const, coat: "#2a2a3a", trim: "#7a2a2a", hair: "western" as const, hairColor: "#6a4a2a", beard: "moustache" as const, beardColor: "#6a4a2a", mood: "happy" as const };

// ---------------------------------------------------------------- b127: cavalry rides north through the freezing night
const nightRide = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={150} text="CAVALRY RIDES NORTH THROUGH THE NIGHT" o={ramp(c.abs, c.from + 0.4)} size={28} />}>
      <Sky id="cxNight" />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 211) % 1920} cy={(i * 97) % 500} r={2 + (i % 3)} fill="#fff" opacity={0.7} />)}
      <circle cx={1650} cy={170} r={56} fill="#fff6d8" stroke={INK} strokeWidth={4} />
      <rect x={-60} y={760} width={2040} height={420} fill="#4a5a6a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 30 }, (_, i) => {
        const u = (s * 0.3 + i / 30) % 1;
        return <circle key={`f${i}`} cx={(i * 131 + s * 40) % 1960} cy={u * 1080} r={4} fill="#eef4ff" opacity={0.7} />;
      })}
      {[0, 1, 2].map((i) => {
        const x = ((s * 260 + i * 520) % 2400) - 300;
        return (
          <g key={i}>
            <Horse x={x} y={950 + (i % 2) * 30} s={0.75} sec={s + i} facing={1} c={["#5a3a22", "#2a2522", "#8a5a32"][i]} />
            <Fig x={x - 6} y={840 + (i % 2) * 30} scale={0.5} {...SOLDIER} pose="sit" holdR="torch" rightArm={120} />
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b128: Miyun — pulled out of bed (popular accounts)
const miyun = (c: Ctx) => {
  const s = c.sec;
  const pull = ramp(c.abs, wf(128, "pulled") - 0.2, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="MIYUN · ACCORDING TO POPULAR ACCOUNTS" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="BACK TO BEIJING IN CHAINS" o={ramp(c.abs, wf(128, "chains"))} size={26} />
    </>}>
      <Interior dim={0.35} lamp={false} />
      <circle cx={420} cy={520} r={300} fill="url(#cxLamp)" />
      <rect x={760} y={780} width={600} height={120} rx={10} fill="#6a4a2a" stroke={INK} strokeWidth={5} />
      <rect x={760} y={740} width={600} height={50} rx={10} fill="#e9e1cc" stroke={INK} strokeWidth={4} />
      <Fig x={lerp(1000, 1220, pull)} y={lerp(860, 990, pull)} scale={0.64} {...look("sushun")} hat="none" coat="#e9e1cc" trim="#9a948a" outfit="gown"
        pose={pull < 0.5 ? "sit" : "stand"} lean={lerp(-6, 10, pull)} mood={pull > 0.3 ? "surprised" : "calm"} leftArm={lerp(14, 150, pull)} rightArm={lerp(14, 150, pull)} />
      <Fig x={lerp(500, 980, pull)} y={990} scale={0.62} {...SOLDIER} facing={1} holdR="lantern" rightArm={100} walk={pull < 1 ? s * 5 : undefined} />
      <Fig x={lerp(1900, 1480, Math.min(1, s / 2.5))} y={990} scale={0.62} {...SOLDIER} facing={-1} holdR="spear" rightArm={60} walk={s < 2.5 ? s * 5 : undefined} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b132: the Xinyou Coup — named for the year in the 60-year cycle
const xinyou = (c: Ctx) => {
  const s = c.sec;
  const spin = Math.min(1, s / 3);
  const rot = (1 - Math.pow(1 - spin, 3)) * 720;
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Narrator c={c} mood="happy" />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#3a1e18" />
      <g transform={`translate(560 540) rotate(${rot})`}>
        <circle r={330} fill="#f7ecc8" stroke={INK} strokeWidth={8} />
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 30})`}>
            <line x1={0} y1={-330} x2={0} y2={-180} stroke={INK} strokeWidth={4} />
            <text x={0} y={-262} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={40} fill={i === 0 ? P.crimson : INK} transform="rotate(15 0 -262)">
              {["辛酉", "壬戌", "癸亥", "甲子", "乙丑", "丙寅", "丁卯", "戊辰", "己巳", "庚午", "辛未", "壬申"][i]}
            </text>
          </g>
        ))}
        <circle r={170} fill={P.gold} stroke={INK} strokeWidth={6} />
      </g>
      <path d="M 560 170 L 530 120 L 590 120 Z" fill={P.crimson} stroke={INK} strokeWidth={4} />
      <g opacity={ramp(c.abs, wf(132, "Xinyou"), 0.6)}>
        <text x={1260} y={430} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={120} fill={P.goldLight}>辛酉政變</text>
        <text x={1260} y={540} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={64} fill="#fff">THE XINYOU COUP</text>
        <text x={1260} y={610} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={P.goldLight}>1861</text>
      </g>
      <Tag x={1260} y={760} text="NAMED FOR THE YEAR IN THE 60-YEAR CYCLE" o={ramp(c.abs, wf(132, "sixty-year"))} size={22} dark={false} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b135: "behind a lowered curtain" — the curtain comes down
const lowered = (c: Ctx) => {
  const s = c.sec;
  const down = ramp(c.abs, wf(135, "lowered") - 1.4, 1.6);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="垂簾聽政 · RULE FROM BEHIND A LOWERED CURTAIN" o={ramp(c.abs, wf(135, "Chui"))} size={26} />
    </>}>
      <Interior />
      <Curtain x0={380} x1={1140} y={150} h={600} sec={s} up={1 - down} />
      <Throne x={760} y={940} s={0.66} screen={false} />
      <Fig x={760} y={840} scale={0.44} {...look("tongzhiChild")} pose="sit" leftArm={osc(s, 2, 20, 50)} />
      <Fig x={1450} y={990} scale={0.6} {...look("eunuch")} facing={-1} holdR="pole" rightArm={lerp(160, 120, down)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b136–b138: the dawn audience — the boy in front, the voices behind the silk
const audience = (c: Ctx, o: { kneel?: boolean }) => {
  const s = c.sec;
  const speak = o.kneel ? ramp(c.abs, wf(138, "voices"), 0.5) : 0;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      {!o.kneel && <Tag x={760} y={1035} text="NO MAN MAY LOOK UPON THE WIDOWS' FACES" o={ramp(c.abs, wf(136, "faces"))} size={24} />}
      {o.kneel && <Chip text="EVERY MORNING AT DAWN" o={ramp(c.abs, c.from + 0.3)} />}
    </>}>
      <Interior />
      <g opacity={0.75}>
        <Fig x={830} y={700} scale={0.46} {...look("cian")} pose="sit" />
        <Fig x={1090} y={700} scale={0.46} {...look("cixi")} holdR="none" pose="sit" rightArm={speak > 0 ? osc(s, 0.8, 40, 80) : 20} />
      </g>
      <Curtain x0={680} x1={1240} y={210} h={560} sec={s} />
      <Throne x={960} y={940} s={0.66} screen={false} />
      <Fig x={960} y={840} scale={0.44} {...look("tongzhiChild")} pose="sit" look={osc(s, 3, -0.5, 0.5)} />
      {o.kneel &&
        [0, 1, 2, 3].map((i) => (
          <Fig key={i} x={[250, 470, 1450, 1670][i]} y={1000} scale={0.56} {...look(i % 2 ? "minister" : "gong")} pose="kneel" facing={i < 2 ? 1 : -1}
            holdR={i % 2 ? "papers" : "none"} rightArm={i % 2 ? osc(s, 1.6, 60, 90) : 20} nod={osc(s, 2.2, 0, 14, i)} lean={osc(s, 2.2, 0, 6, i)} />
        ))}
      {speak > 0 && (
        <g opacity={speak} transform="translate(1330 300)">
          <path d="M -150 -60 Q -150 -110 -100 -110 L 150 -110 Q 200 -110 200 -60 L 200 20 Q 200 70 150 70 L -40 70 L -120 120 L -80 70 L -100 70 Q -150 70 -150 20 Z" fill="#fbfaf6" stroke={INK} strokeWidth={5} />
          <text x={25} y={-10} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>"APPROVED."</text>
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b139–b141: two regents in name — one reads everything
const readsAll = (c: Ctx) => {
  const s = c.sec;
  const n = Math.max(0, 7 - Math.floor(Math.max(0, c.abs - wf(141, "devoured")) * 3));
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={480} y={130} text="CI'AN: LITTLE TASTE FOR PAPERWORK" o={ramp(c.abs, wf(140, "Ci'an"))} size={22} dark={false} />
      <Tag x={1440} y={130} text="CIXI: EVERY SINGLE PAGE" o={ramp(c.abs, wf(141, "Cixi"))} size={24} />
      <Tag x={960} y={1035} text="FORMALLY: SHARED REGENCY · PRINCE GONG RUNS DAILY BUSINESS" o={ramp(c.abs, c.from + 0.3)} size={20} />
    </>}>
      <rect x={-60} y={-60} width={1020} height={1200} fill="#dfeadc" />
      <rect x={960} y={-60} width={1020} height={1200} fill="#f7e2b0" />
      <rect x={957} y={-60} width={6} height={1200} fill={INK} />
      <rect x={-60} y={880} width={2040} height={300} fill="#8a6a4a" stroke={INK} strokeWidth={5} />
      <Fig x={420} y={960} scale={0.68} {...look("cian")} pose="sit" nod={osc(s, 3, 10, 20)} holdL="none" leftArm={osc(s, 2.6, 120, 150)} rightArm={osc(s, 2.6, 150, 120)} />
      <rect x={340} y={900} width={170} height={60} fill="#7a4a2a" stroke={INK} strokeWidth={4} />
      <Desk x={1440} y={960} w={460} />
      <Memorials x={1310} y={800} n={n} />
      <Memorials x={1560} y={800} n={Math.min(8, 7 - n + 1)} c="#e0d0a0" />
      <Fig x={1440} y={990} scale={0.64} {...look("cixi")} holdR="scroll" rightArm={osc(s, 0.6, 60, 110)} nod={osc(s, 0.6, 0, 10)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b144: the "blind reactionary" of later pamphlets
const pamphlet = (c: Ctx) => {
  const s = c.sec;
  const tear = ramp(c.abs, wf(144, "impossible") - 0.4, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Narrator c={c} mood="smug" />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill={P.parch} />
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${1060 + sd * tear * 120} ${470 + tear * 40}) rotate(${sd * tear * 12}) scale(0.92)`}>
          <clipPath id={`pm${sd}`}><rect x={sd < 0 ? -320 : 0} y={-420} width={320} height={840} /></clipPath>
          <g clipPath={`url(#pm${sd})`}>
            <rect x={-300} y={-400} width={600} height={800} fill="#f2e6c6" stroke={INK} strokeWidth={6} />
            <text x={0} y={-310} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={46} fill={P.crimson}>THE DRAGON EMPRESS!</text>
            <text x={0} y={-260} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={26} fill="#5a4a3a">a blind reactionary who hated all things foreign</text>
            <Fig x={0} y={300} scale={0.9} {...look("cixiOld")} mood="angry" rightArm={osc(s, 1, 110, 150)} />
          </g>
        </g>
      ))}
      <Tag x={460} y={150} text="LATER PAMPHLETS" o={ramp(c.abs, wf(144, "pamphlets"))} size={26} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b146: Self-Strengthening — blueprints of ships and guns
const selfStrength = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={150} text="SELF-STRENGTHENING · 自強" o={ramp(c.abs, wf(146, "Self-Strengthening"))} size={30} />}>
      <Interior />
      <Desk x={960} y={980} w={760} />
      <g transform="translate(960 600)">
        <rect x={-380} y={-200} width={760} height={380} fill="#2f5a9a" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-380 + i * 64} y1={-200} x2={-380 + i * 64} y2={180} stroke="#5a86c8" strokeWidth={2} />)}
        <g opacity={0.95}><Ironclad x={0} y={120} s={0.5} flag="qing" smoke={0} /></g>
      </g>
      <Fig x={420} y={990} scale={0.66} {...look("cixi")} holdR="none" rightArm={osc(s, 1.4, 80, 110)} facing={1} />
      <Fig x={1500} y={990} scale={0.66} {...look("gong")} facing={-1} holdR="brush" rightArm={osc(s, 1.1, 80, 120)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b147: the Zongli Yamen — diplomats received as equals
const zongli = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="1861 · THE ZONGLI YAMEN" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="A FOREIGN OFFICE — NOT A TRIBUTE HALL" o={ramp(c.abs, wf(147, "fiction"))} size={26} />
    </>}>
      <Sky />
      <Hall x={960} y={800} s={0.8} w={820} />
      <g>
        <rect x={860} y={330} width={200} height={56} rx={6} fill="#1d1712" stroke={P.gold} strokeWidth={4} />
        <text x={960} y={370} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={32} fill={P.goldLight}>總理衙門</text>
      </g>
      <Paving y={800} />
      <Fig x={720} y={990} scale={0.62} {...look("gong")} facing={1} lean={osc(s, 2.4, 0, 12)} rightArm={60} />
      <Fig x={1200} y={990} scale={0.62} {...DIPLOMAT} facing={-1} lean={osc(s, 2.4, 0, 12, 0.4)} leftArm={60} />
      <Fig x={1450} y={990} scale={0.56} {...DIPLOMAT} coat="#3a2a2a" hairColor="#9a7a4a" facing={-1} holdR="papers" rightArm={50} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b148: the Tongwen Guan — languages and science
const tongwen = (c: Ctx) => {
  const s = c.sec;
  const chalk = Math.min(1, s / 2.5);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={150} text="TONGWEN GUAN · LANGUAGES + SCIENCE" o={ramp(c.abs, wf(148, "Tongwen"))} size={28} />}>
      <Interior lamp={false} />
      <rect x={300} y={260} width={900} height={440} rx={8} fill="#2a4a3a" stroke={INK} strokeWidth={8} />
      <text x={360} y={400} fontFamily="Georgia, serif" fontSize={70} fill="#f2f2ea" opacity={chalk}>A B C</text>
      <text x={720} y={400} fontFamily="Georgia, serif" fontSize={70} fill="#f2f2ea" opacity={Math.min(1, chalk * 1.4)}>2 + 2 = 4</text>
      <circle cx={1040} cy={560} r={90} fill="#5aa0c8" stroke="#f2f2ea" strokeWidth={4} opacity={chalk} />
      <path d="M 960 540 Q 1040 480 1120 560" fill="none" stroke="#f2f2ea" strokeWidth={4} opacity={chalk} />
      <Fig x={1350} y={990} scale={0.62} {...DIPLOMAT} facing={-1} holdR="book" rightArm={osc(s, 1.2, 80, 120)} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={290 + i * 300} y={900} width={180} height={40} fill="#7a4a2a" stroke={INK} strokeWidth={4} />
          <Fig x={380 + i * 300} y={1000} scale={0.52} outfit="gown" coat={["#3a5a8a", "#5a3a6a", "#3a6a5a"][i]} trim={P.crimson} hat="skullcap" hair="queue" pose="sit" holdR="brush" rightArm={osc(s, 0.9, 70, 100, i)} nod={10} />
        </g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b149: power to the Han generals — Zeng, Li, Zuo
const hanGenerals = (c: Ctx) => {
  const names: [string, string, Look][] = [["ZENG GUOFAN", "Zeng", ZENG], ["LI HONGZHANG", "Li", look("liHongzhang")], ["ZUO ZONGTANG", "Zuo", ZUO]];
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Tag x={760} y={150} text="SWEEPING POWERS TO HAN CHINESE LEADERS" o={ramp(c.abs, wf(149, "sweeping"))} size={26} />}>
      <Sky />
      <PalaceWall y={430} h={380} />
      <Paving y={810} />
      {names.map(([label, w, lk], i) => {
        const k = popIn(c.abs, wf(149, w));
        return (
          <g key={label}>
            <Fig x={420 + i * 480} y={990} scale={0.68} {...lk} holdR="sword" rightArm={lerp(14, 150, Math.min(1, k))} mood="stern" />
            <Tag x={420 + i * 480} y={1040} text={label} o={Math.min(1, k)} size={22} />
          </g>
        );
      })}
    </Stage>
  );
};

export const p7: Shot[] = [
  { b: 127, kind: "draw", note: "Night, falling snow: horsemen with torches gallop north; CAVALRY RIDES NORTH THROUGH THE NIGHT", draw: nightRide },
  { b: 128, kind: "draw", note: "Miyun lodgings by lamplight: soldiers burst in, Sushun is pulled from his bed; ACCORDING TO POPULAR ACCOUNTS; BACK TO BEIJING IN CHAINS", draw: miyun },
  { b: 129, kind: "text", note: "Candle card: 8 November 1861 — Sushun is executed at Caishikou, Beijing's vegetable market (told, not shown)", lines: ["8 November 1861", "Sushun is executed at Caishikou,", "Beijing's public vegetable market"] },
  { b: 130, kind: "card", note: "Host card: the fate of the eight regents", title: "THE EIGHT REGENTS", host: "r", mood: "grumpy", body: { list: ["Sushun — executed", "Zaiyuan + Duanhua — made to take their own lives", "the other five — dismissed or banished"] } },
  { b: 132, kind: "draw", note: "A 60-year cycle wheel spins and stops on 辛酉; 辛酉政變 THE XINYOU COUP 1861; host", draw: xinyou },
  { b: 133, kind: "card", note: "Host card: not one battle — an edict, two seals, faster roads", title: "NOT ONE BATTLE", host: "r", mood: "smug", body: { icons: [["scroll", "a stamped edict"], ["crown", "two small seals"], ["horse", "smarter logistics"]] } },
  { b: 135, kind: "draw", note: "Throne hall: the five-year-old emperor on the throne; a translucent yellow silk curtain is lowered behind him; 垂簾聽政", draw: lowered },
  { b: 136, kind: "draw", note: "The boy on the throne in front; through the yellow silk, the two empresses dowager sit behind; NO MAN MAY LOOK UPON THE WIDOWS' FACES", draw: (c) => audience(c, {}) },
  { b: 137, kind: "draw", note: "Dawn audience: councillors and Prince Gong kneel and report to the boy; a voice from behind the silk: \"APPROVED.\"", draw: (c) => audience(c, { kneel: true }) },
  { b: 139, kind: "draw", note: "Split: Ci'an dozes and fans herself | Cixi reads through a pile of memorials that moves to the done pile; FORMALLY SHARED; CIXI: EVERY SINGLE PAGE", draw: readsAll },
  { b: 142, kind: "close", note: "Host: at 25, the sixth-rank concubine had become the operating system of the Qing Empire", heading: "THE OPERATING SYSTEM OF THE QING EMPIRE", mood: "smug" },
  { b: 144, kind: "draw", note: "A lurid pamphlet THE DRAGON EMPRESS! tears in two; LATER PAMPHLETS; host", draw: pamphlet },
  { b: 145, kind: "card", note: "Host card: the 1860s — the Tongzhi Restoration", title: "WHAT HISTORIANS CALL IT", host: "r", mood: "happy", body: { num: "1860s", caption: "the Tongzhi Restoration", note: "one of the most unlikely recoveries of the century" } },
  { b: 146, kind: "draw", note: "Cixi and Prince Gong over a blueprint of a steam warship; SELF-STRENGTHENING · 自強", draw: selfStrength },
  { b: 147, kind: "draw", note: "1861: the Zongli Yamen gate (總理衙門); Prince Gong and a Western diplomat bow to each other; A FOREIGN OFFICE — NOT A TRIBUTE HALL", draw: zongli },
  { b: 148, kind: "draw", note: "Tongwen Guan classroom: a Western teacher, a blackboard (ABC, 2 + 2 = 4, a globe), three students writing", draw: tongwen },
  { b: 149, kind: "draw", note: "Three Han leaders raise swords as each is named: ZENG GUOFAN, LI HONGZHANG, ZUO ZONGTANG", draw: hanGenerals, sfx: [[0.4, "card"], [0.6, "card"], [0.8, "card"]] },
];

void Edict; void React;
