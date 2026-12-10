// Part 6 (12:30–15:00): chapter 2 — the baptism and the smashed tablet, Guangxi, Roberts refuses, Feng builds the God
// Worshippers' Society, the 1848 arrest and Yang Xiuqing's first trance (beats 105–125). Every figure acts.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Bean } from "../../../kit/Bean";
import { PL } from "../kit";
import {
  Books, CJK, Chip, Coin, Desk, Fig, Flames, INK, Karst, Panel, Schoolroom, Stage, Tablet, Tag, Village, hand, lerp, look, osc, popIn, ramp, wf,
} from "../draw";
import { BRO, COUSIN, HONG, KID } from "./common";

const FENG = { ...look("feng"), outfit: "gown" as const, hat: "none" as const, hair: "queue" as const, coat: P.royal, trim: "#e9dcc0" };
const ELDERMAN = { outfit: "gown" as const, coat: "#5a4a3a", trim: "#e9dcc0", hat: "skullcap" as const, hair: "queue" as const, beard: "long" as const, beardColor: "#d8d4cc" };
const BURNER = { outfit: "peasant" as const, coat: "#3a3632", trim: "#1d1712", hat: "none" as const, hair: "queue" as const };
const YANG = { ...look("yang"), outfit: "peasant" as const, hat: "none" as const, coat: "#2f3a30", trim: "#1d1712", hair: "queue" as const, beard: "moustache" as const };
const MEMBER = (i: number) => ({ ...look("farmer"), coat: ["#5b6f93", "#8a6a4a", "#5a8a6a", "#3a3632", "#2f4f8f"][i % 5] });
const p = (lon: number, lat: number) => [lon, lat] as [number, number];
const THISTLE = p(110.1, 23.55);

// ---------------------------------------------------------------- b105: baptism by basin, 1843
const baptism = (c: Ctx) => {
  const s = c.sec;
  const pour = c.abs > wf(105, "pouring") - 0.3;
  const f = { ...HONG, x: 900, y: 980, scale: 1.1, rightArm: pour ? 150 : 95, leftArm: pour ? 140 : 90 };
  const [hx, hy] = hand(f, 1, f.rightArm);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Chip text="HUA COUNTY · 1843" o={ramp(c.abs, c.from + 0.2)} />}>
      <Village sec={s} g={880} />
      <Fig {...f} mood="stern" />
      <g transform={`translate(${hx + 20} ${hy - 20}) rotate(${pour ? 70 : 0})`}>
        <path d="M -50 -10 L 50 -10 L 40 30 L -40 30 Z" fill="#9aa0a8" stroke={INK} strokeWidth={5} />
      </g>
      {pour && Array.from({ length: 6 }, (_, i) => <line key={i} x1={hx + 60 + i * 4} y1={hy + 10 + ((s * 600 + i * 50) % 220)} x2={hx + 64 + i * 4} y2={hy + 40 + ((s * 600 + i * 50) % 220)} stroke="#7fd0ff" strokeWidth={6} strokeLinecap="round" />)}
      <Fig x={1240} y={990} scale={1.0} facing={-1} {...BRO} pose="kneel" lean={24} nod={16} rightArm={20} leftArm={20} mood="calm" />
      <Fig x={1520} y={990} scale={1.0} facing={-1} {...COUSIN} pose="kneel" lean={20} nod={14} rightArm={osc(s, 2, 80, 100)} leftArm={osc(s, 2, 100, 80)} mood="happy" />
      <Tag x={960} y={150} text="SELF-BAPTISM WITH BASINS OF WATER" o={ramp(c.abs, wf(105, "baptized"))} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b106: he smashes the Confucius tablet in his schoolroom
const smash = (c: Ctx) => {
  const s = c.sec;
  const hit = wf(106, "smashed");
  const swing = ramp(c.abs, hit - 0.5, 0.45);
  const crack = ramp(c.abs, hit, 0.3);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[1100, 600]}>
      <Schoolroom tablet={false} />
      <Tablet x={1400} y={820} crack={crack} s={1.1} />
      <Fig x={1100} y={990} scale={1.15} {...HONG} holdR="hammer" rightArm={lerp(165, 80, swing)} lean={lerp(-4, 16, swing)} mood="angry" />
      {/* the pupils scatter */}
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={lerp(500 - i * 120, -100 - i * 120, crack)} y={1010} scale={0.55} facing={-1} {...KID(i)} walk={crack > 0 ? s * 10 + i : undefined} rightArm={crack > 0 ? 150 : 40} leftArm={crack > 0 ? 140 : 20} mood="surprised" />
      ))}
      {crack > 0 && Array.from({ length: 8 }, (_, i) => <rect key={i} x={1400 + Math.cos(i) * 160 * crack} y={600 + Math.sin(i * 1.7) * 120 * crack} width={18} height={12} fill="#b82c34" stroke={INK} strokeWidth={2} transform={`rotate(${i * 40} ${1400} 600)`} opacity={1 - crack * 0.4} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b107–108: the elders cry sacrilege; he is thrown out
const fired = (c: Ctx) => {
  const s = c.sec;
  const out = ramp(c.abs, wf(108, "lost"), 1.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Tag x={600} y={150} text="SACRILEGE!" o={ramp(c.abs, wf(107, "sacrilege"))} size={40} />
      <Tag x={1400} y={150} text="FIRED ON THE SPOT" o={ramp(c.abs, wf(108, "job"))} />
    </>}>
      <Village sec={s} g={880} />
      <rect x={1500} y={560} width={300} height={260} fill="#c99a64" stroke={INK} strokeWidth={5} />
      <path d="M 1470 566 L 1650 470 L 1830 566 Z" fill="#4a5566" stroke={INK} strokeWidth={5} />
      <rect x={1610} y={680} width={80} height={140} fill="#3a2414" stroke={INK} strokeWidth={5} />
      {/* elders shake fists and point him away; Hong walks off with his bundle */}
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={1440 - i * 170} y={990} scale={0.95} facing={-1} {...ELDERMAN} coat={["#5a4a3a", "#4a4a5a", "#6a5040"][i]} rightArm={i === 0 ? 100 : osc(s + i, 0.6, 120, 160)} leftArm={20} lean={6} mood="angry" />
      ))}
      <Fig x={lerp(780, 160, out)} y={990} scale={1.05} facing={-1} {...HONG} holdR="pole" rightArm={112} walk={out > 0 && out < 1 ? s * 6 : undefined} nod={8} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b110a: back home, writing treatises
const treatises = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[800, 600]} over={<Tag x={1300} y={150} text="WRITING RELIGIOUS TREATISES" o={ramp(c.abs, wf(110, "write"))} />}>
      <Schoolroom tablet={false} night />
      <Desk x={760} y={800} w={420} />
      <Books x={980} y={800} n={Math.min(8, 2 + Math.floor(s * 1.5))} c={["#e8d29a", "#f3e2b4"]} />
      <Fig x={620} y={1000} scale={1.15} {...HONG} pose="sit" lean={18} nod={12} holdR="brush" rightArm={osc(s, 0.7, 60, 80)} leftArm={55} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b110b: 1847, Canton — studying under Issachar Roberts
const roberts = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Chip text="CANTON · 1847 · TWO MONTHS" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1300} y={1030} text="ISSACHAR J. ROBERTS · SOUTHERN BAPTIST" o={ramp(c.abs, wf(110, "Issachar"))} size={22} />
    </>}>
      <rect width={1920} height={1080} fill="#e8dcc0" />
      <rect x={0} y={820} width={1920} height={260} fill="#8a6a48" stroke={INK} strokeWidth={5} />
      <rect x={760} y={180} width={400} height={300} fill="#fbf7ee" stroke={INK} strokeWidth={6} />
      <path d="M 960 220 L 960 440 M 880 290 L 1040 290" stroke="#6b3f1e" strokeWidth={14} />
      <Desk x={960} y={760} w={480} />
      <rect x={860} y={736} width={180} height={26} rx={4} fill="#2b2830" stroke={INK} strokeWidth={3} />
      <Fig x={1300} y={990} scale={1.15} facing={-1} {...look("roberts")} holdR="book" rightArm={osc(s, 2.4, 110, 140)} leftArm={osc(s, 1.6, 40, 80)} mood="happy" look={-1} />
      <Fig x={620} y={1000} scale={1.1} {...HONG} pose="sit" lean={14} nod={osc(s, 1.8, 4, 12)} holdR="brush" rightArm={osc(s, 0.8, 62, 78)} leftArm={50} mood="calm" look={1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b111: fascinated, then alarmed — baptism refused
const refused = (c: Ctx) => {
  const s = c.sec;
  const alarm = ramp(c.abs, wf(111, "alarmed"), 0.5);
  const no = ramp(c.abs, wf(111, "refused"), 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={150} text="BAPTISM REFUSED" o={no} size={36} />}>
      <rect width={1920} height={1080} fill="#e8dcc0" />
      <rect x={0} y={820} width={1920} height={260} fill="#8a6a48" stroke={INK} strokeWidth={5} />
      <path d="M 860 900 L 1060 900 L 1040 980 L 880 980 Z" fill="#9aa0a8" stroke={INK} strokeWidth={5} />
      <ellipse cx={960} cy={902} rx={96} ry={12} fill="#7fd0ff" stroke={INK} strokeWidth={3} />
      {/* Hong talks of his visions, arms wide; Roberts steps back, hand up */}
      <Fig x={640} y={1000} scale={1.15} {...HONG} rightArm={osc(s, 1.2, 110, 160)} leftArm={osc(s, 1.4, 140, 100)} mood={no > 0 ? "angry" : "happy"} />
      {alarm > 0 && <circle cx={640} cy={420} r={70} fill="url(#tpGlow)" opacity={0.8} />}
      <Fig x={lerp(1240, 1360, alarm)} y={1000} scale={1.15} facing={-1} {...look("roberts")} holdR="book" rightArm={lerp(40, 60, alarm)} leftArm={no > 0 ? 100 : lerp(20, 60, alarm)} lean={-6 * alarm} mood={alarm > 0 ? "worried" : "happy"} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b112–113: Feng stays in Thistle Mountain and builds the engine
const engine = (c: Ctx) => {
  const s = c.sec;
  const n = Math.min(12, Math.floor(s * 1.4));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Chip text="THISTLE MOUNTAIN · GUANGXI" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1400} y={1020} text="FENG YUNSHAN · A PATIENT, BRILLIANT ORGANIZER" o={ramp(c.abs, wf(113, "patient"))} size={24} />
    </>}>
      <Karst sec={s} g={860} />
      {/* Feng writes each new name in his register; a queue of hill people waits to sign */}
      <Desk x={560} y={800} w={300} />
      <Fig x={400} y={1000} scale={1.05} {...FENG} pose="sit" lean={14} nod={10} holdR="brush" rightArm={osc(s, 0.8, 62, 78)} leftArm={50} mood="calm" />
      <Panel x={260} y={180} w={540} h={400} fill="#fbf3dc">
        {Array.from({ length: n }, (_, i) => <rect key={i} x={740 - (i % 6) * 82} y={220 + Math.floor(i / 6) * 170} width={22} height={140} rx={8} fill="#2a2420" opacity={0.85} />)}
      </Panel>
      {[0, 1, 2, 3, 4].map((i) => (
        <Fig key={i} x={820 + i * 210} y={990} scale={0.9} facing={-1} {...MEMBER(i)} walk={osc(s, 3, 0, 1) > 0.5 ? s * 3 + i : undefined} holdR={i === 3 ? "shovel" : i === 1 ? "pole" : "none"} rightArm={i === 1 ? 112 : i === 3 ? 30 : osc(s + i, 2, 20, 50)} mood={i % 2 ? "worried" : "calm"} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b114: farmhand by day, preacher by night
const dayNight = (c: Ctx) => {
  const s = c.sec;
  const night = ramp(c.abs, wf(114, "preached"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
      <Tag x={480} y={1020} text="BY DAY: A HIRED FARMHAND" o={ramp(c.abs, wf(114, "farmhand"))} />
      <Tag x={1440} y={150} text="CHARCOAL BURNERS · SILVER MINERS · HAKKA FAMILIES" o={ramp(c.abs, wf(114, "charcoal"))} size={22} />
      <Tag x={1440} y={1020} text="BY NIGHT: PREACHING" o={night} />
    </>}>
      <defs>
        <clipPath id="tpDNL"><rect x={0} y={0} width={958} height={1080} /></clipPath>
        <clipPath id="tpDNR"><rect x={962} y={0} width={958} height={1080} /></clipPath>
      </defs>
      <g clipPath="url(#tpDNL)">
        <Karst sec={s} g={800} />
        <Fig x={480} y={960} scale={1.1} {...FENG} holdR="shovel" lean={36} nod={10} rightArm={osc(s, 1.2, 30, 75)} leftArm={osc(s, 1.2, 60, 30)} mood="calm" />
      </g>
      <g clipPath="url(#tpDNR)" opacity={0.3 + 0.7 * night}>
        <g transform="translate(962 0)">
          <Karst sec={s} g={800} dusk />
          <rect x={0} y={0} width={960} height={1080} fill="#0a1030" opacity={0.45} />
          <Flames x={380} y={900} w={200} h={120} sec={s} />
          <Fig x={260} y={960} scale={0.95} {...FENG} holdR="book" rightArm={osc(s, 2, 110, 140)} leftArm={osc(s, 1.6, 40, 80)} mood="happy" />
          <Fig x={640} y={980} scale={0.8} facing={-1} {...BURNER} pose="sit" lean={12} nod={osc(s, 2.2, 0, 10)} rightArm={60} mood="worried" />
          <Fig x={800} y={980} scale={0.8} facing={-1} {...look("farmer")} coat="#6a6a70" holdR="lantern" pose="sit" rightArm={70} mood="calm" />
          <Fig x={520} y={1040} scale={0.7} facing={-1} {...look("hakkaWoman")} pose="kneel" lean={10} rightArm={osc(s, 2.6, 40, 70)} mood="worried" />
        </g>
      </g>
      <rect x={956} y={0} width={8} height={1080} fill={INK} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b115: the God Worshippers' Society — 拜上帝會
const society = (c: Ctx) => {
  const s = c.sec;
  const sign = popIn(c.abs, wf(115, "God"));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<Tag x={960} y={1030} text="THE GOD WORSHIPPERS' SOCIETY · BAISHANGDI HUI" o={ramp(c.abs, wf(115, "Baishangdi"))} />}>
      <Karst sec={s} g={860} />
      <rect x={560} y={420} width={800} height={420} fill="#b8864f" stroke={INK} strokeWidth={6} />
      <path d="M 520 430 L 960 260 L 1400 430 Z" fill="#6b4a2a" stroke={INK} strokeWidth={6} />
      <rect x={880} y={640} width={160} height={200} fill="#3a2414" stroke={INK} strokeWidth={5} />
      <g transform={`translate(960 520) scale(${sign})`}>
        <rect x={-230} y={-56} width={460} height={112} rx={10} fill="#c8323a" stroke={INK} strokeWidth={6} />
        <text x={0} y={30} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={80} fill={P.gold}>拜上帝會</text>
      </g>
      {/* members share rice, clasp hands, carry a sick neighbour's load */}
      <Fig x={420} y={990} scale={0.95} {...MEMBER(0)} rightArm={lerp(30, 85, osc(s, 2.4, 0, 1))} mood="happy" />
      <Fig x={620} y={990} scale={0.95} facing={-1} {...MEMBER(4)} rightArm={lerp(85, 30, osc(s, 2.4, 0, 1))} mood="happy" />
      <ellipse cx={520} cy={lerp(780, 760, osc(s, 2.4, 0, 1))} rx={30} ry={14} fill="#f6efe0" stroke={INK} strokeWidth={4} />
      <Fig x={1240} y={990} scale={0.95} {...MEMBER(3)} rightArm={80} mood="happy" />
      <Fig x={1400} y={990} scale={0.95} facing={-1} {...MEMBER(1)} rightArm={80} mood="happy" />
      <Fig x={lerp(1900, 1600, osc(s, 6, 0, 1))} y={1000} scale={0.95} facing={-1} {...MEMBER(2)} holdR="pole" rightArm={112} walk={s * 6} mood="calm" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b116–117: nobody stood alone — four rules, four panels
const rules = (c: Ctx) => {
  const s = c.sec;
  const at = [wf(117, "pooled"), wf(117, "swore"), wf(117, "bowed"), wf(117, "drilled")];
  const panels: [string, (x: number, y: number) => React.ReactNode][] = [
    ["POOLED SAVINGS", (x, y) => (
      <g>
        <rect x={x + 160} y={y + 300} width={160} height={90} fill="#8a5a2b" stroke={INK} strokeWidth={5} />
        <Coin x={x + 240} y={y + 240 + ((s * 120) % 60)} r={16} />
        <Fig x={x + 120} y={y + 400} scale={0.5} {...MEMBER(0)} rightArm={osc(s, 1, 70, 100)} mood="happy" />
        <Fig x={x + 380} y={y + 400} scale={0.5} facing={-1} {...MEMBER(1)} rightArm={osc(s + 0.5, 1, 70, 100)} mood="happy" />
      </g>
    )],
    ["NO OPIUM · NO GAMBLING", (x, y) => (
      <g>
        <Flames x={x + 180} y={y + 400} w={160} h={90} sec={s} />
        <rect x={x + 220} y={y + 330 - ((s * 80) % 40)} width={26} height={26} rx={4} fill="#fff" stroke={INK} strokeWidth={3} transform={`rotate(${s * 90} ${x + 233} ${y + 343})`} />
        <Fig x={x + 120} y={y + 400} scale={0.5} {...MEMBER(3)} rightArm={osc(s, 0.8, 60, 120)} mood="stern" />
      </g>
    )],
    ["ONE HEAVENLY FATHER · NO TEMPLE FEES", (x, y) => (
      <g>
        <rect x={x + 330} y={y + 160} width={90} height={200} rx={6} fill="#fbf3dc" stroke={INK} strokeWidth={4} />
        <text x={x + 375} y={y + 240} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={50} fill={P.crimson}>天</text>
        <text x={x + 375} y={y + 310} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={50} fill={P.crimson}>父</text>
        <Fig x={x + 130} y={y + 400} scale={0.5} {...look("hakkaWoman")} pose="kneel" lean={lerp(10, 45, osc(s, 2, 0, 1))} mood="calm" />
        <Fig x={x + 250} y={y + 400} scale={0.5} {...MEMBER(2)} pose="kneel" lean={lerp(10, 45, osc(s + 0.4, 2, 0, 1))} mood="calm" />
      </g>
    )],
    ["ARMED SELF-DEFENCE DRILL", (x, y) => (
      <g>
        {[0, 1, 2].map((i) => <Fig key={i} x={x + 110 + i * 130} y={y + 400} scale={0.5} {...MEMBER(i + 1)} holdR="spear" rightArm={osc(s, 1.2, 25, 90)} lean={osc(s, 1.2, 0, 12)} mood="stern" />)}
      </g>
    )],
  ];
  return (
    <Stage c={c} z0={1} z1={1.02} vig={false} over={<Tag x={960} y={70} text="NOBODY STOOD ALONE" o={ramp(c.abs, c.from + 0.2)} />}>
      <rect width={1920} height={1080} fill={P.parch} />
      {panels.map(([label, art], i) => {
        const x = 100 + (i % 2) * 880;
        const y = 120 + Math.floor(i / 2) * 470;
        const k = ramp(c.abs, at[i], 0.4);
        return (
          <g key={label} opacity={0.25 + 0.75 * k}>
            <Panel x={x} y={y} w={840} h={430} fill="#dfe9d0" clip={`rl${i}`}>
              <rect x={x} y={y + 330} width={840} height={100} fill="#8ab070" />
              {art(x + 160, y)}
            </Panel>
            <text x={x + 420} y={y + 60} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK}>{label}</text>
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b118: 1847 — Hong returns to find thousands organized
const network = (c: Ctx) => {
  const s = c.sec;
  const grow = ramp(c.abs, wf(118, "thousands"), 2.2);
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[960, 640]} over={<>
      <Chip text="GUANGXI · 1847" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1350} y={150} text="THOUSANDS · A DISCIPLINED NETWORK" o={ramp(c.abs, wf(118, "thousands"))} />
    </>}>
      <Karst sec={s} g={760} />
      {Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 12 }, (_, i) => {
          const k = Math.min(1, Math.max(0, grow * 1.6 - (r * 12 + i) / 48));
          return k > 0 ? <Fig key={`${r}${i}`} x={180 + i * 140 + (r % 2) * 70} y={760 + r * 70} scale={0.3 + r * 0.04} {...MEMBER(r + i)} holdR={r % 2 ? "spear" : "none"} rightArm={r % 2 ? 25 : osc(s + i, 1.6, 30, 60)} walk={k < 1 ? s * 6 : undefined} mood="stern" /> : null;
        }),
      )}
      <Fig x={lerp(-100, 520, Math.min(1, s / 4))} y={1060} scale={1.0} {...HONG} walk={s < 4 ? s * 6 : undefined} rightArm={s < 4 ? 20 : 120} mood={s < 4 ? "calm" : "happy"} />
      <Fig x={820} y={1060} scale={1.0} facing={-1} {...FENG} holdR="book" rightArm={lerp(40, 85, ramp(s, 3.5, 0.8))} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b120: Feng jailed by the gentry; Hong hurries to Canton
const arrest = (c: Ctx) => {
  const s = c.sec;
  const lock = ramp(c.abs, wf(120, "locked"), 0.5);
  const run = ramp(c.abs, wf(120, "hurried"), 2.0);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[800, 600]} over={<>
      <Tag x={560} y={150} text="FENG ARRESTED · 1848" o={ramp(c.abs, wf(120, "arrested"))} />
      <Tag x={1480} y={150} text="HONG: A PETITION IN CANTON" o={ramp(c.abs, wf(120, "petition"))} />
    </>}>
      <rect width={1920} height={1080} fill="#8f949c" />
      <rect x={0} y={860} width={1920} height={220} fill="#6a6a70" stroke={INK} strokeWidth={5} />
      {/* the cell */}
      <rect x={300} y={360} width={560} height={500} fill="#4a4048" stroke={INK} strokeWidth={6} />
      <Fig x={580} y={860} scale={1.0} {...FENG} pose="sit" lean={10} nod={14} rightArm={osc(s, 2.4, 40, 70)} leftArm={40} mood="worried" />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={320 + i * 78} y={360} width={18} height={500 * lock} fill="#2a2a30" stroke={INK} strokeWidth={3} />)}
      <Fig x={1000} y={980} scale={1.0} facing={-1} {...look("qingSoldier")} holdR="none" rightArm={lerp(60, 95, lock)} mood="stern" />
      <Fig x={1160} y={980} scale={1.0} facing={-1} {...look("lihz")} coat="#4a3a5a" rightArm={osc(s, 1.6, 90, 110)} mood="smug" />
      <Fig x={lerp(1400, 2050, run)} y={990} scale={1.05} {...HONG} holdR="scroll" rightArm={80} walk={s * 9} lean={12} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b121: leaderless, ringed by militia torches — panic
const panic = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.06} z1={1} focus={[960, 640]} over={<Tag x={960} y={150} text="LEADERLESS · SURROUNDED · PANIC" o={ramp(c.abs, wf(121, "panic") - 1.5)} />}>
      <Karst sec={s} g={800} dusk />
      <rect width={1920} height={1080} fill="#0a1030" opacity={0.4} />
      {/* militia torches along the ridges */}
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i}>
          <circle cx={80 + i * 160} cy={560 + (i % 3) * 40} r={26 + 4 * Math.sin(s * 8 + i)} fill="url(#tpGlow)" />
          <circle cx={80 + i * 160} cy={560 + (i % 3) * 40} r={7} fill="#ffcf5a" />
        </g>
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <Fig key={i} x={lerp(300 + i * 320, 300 + i * 320 + (i % 2 ? -160 : 160), osc(s, 2.4 + i * 0.3, 0, 1))} y={1000} scale={0.85} facing={i % 2 ? -1 : 1} {...(i === 2 ? look("hakkaWoman") : MEMBER(i))} walk={s * 9 + i} rightArm={osc(s, 0.5, 100, 160)} leftArm={osc(s, 0.6, 160, 100)} mood="surprised" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b122: Yang Xiuqing, the illiterate charcoal burner
const yangIntro = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[900, 640]} over={<Tag x={1300} y={1020} text="YANG XIUQING · CHARCOAL BURNER · ILLITERATE" o={ramp(c.abs, wf(122, "Yang"))} size={24} />}>
      <Karst sec={s} g={860} />
      {/* the charcoal kiln */}
      <path d="M 300 860 Q 300 600 500 560 Q 700 600 700 860 Z" fill="#6a5a4a" stroke={INK} strokeWidth={6} />
      <rect x={460} y={760} width={80} height={100} fill="#ff8a2e" stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((i) => <circle key={i} cx={500 + 20 * Math.sin(s + i)} cy={520 - ((s * 60 + i * 80) % 240)} r={30 + i * 6} fill="#666" opacity={0.5} />)}
      <Fig x={900} y={990} scale={1.15} {...YANG} holdR="shovel" lean={lerp(34, 4, ramp(c.abs, wf(122, "ambitious"), 0.6))} rightArm={ramp(c.abs, wf(122, "ambitious")) > 0 ? 40 : osc(s, 1.2, 30, 75)} mood={ramp(c.abs, wf(122, "ambitious")) > 0 ? "smug" : "stern"} look={-1} />
      <Fig x={1400} y={990} scale={0.95} facing={-1} {...BURNER} holdR="pole" rightArm={112} walk={s * 5} mood="calm" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b123–124: one night Yang falls into a shaking trance
const trance = (c: Ctx) => {
  const s = c.sec;
  const fall = ramp(c.abs, wf(123, "collapsed"), 0.5);
  const shake = fall > 0 ? 10 * Math.sin(s * 40) : 0;
  return (
    <Stage c={c} z0={1} z1={1.1} focus={[960, 640]} over={<Tag x={960} y={150} text="NOT YANG'S VOICE" o={ramp(c.abs, wf(124, "did"))} />}>
      <rect width={1920} height={1080} fill="#2a1d14" />
      <Flames x={80} y={1040} w={220} h={130} sec={s} />
      <circle cx={960} cy={800} r={600} fill="url(#tpLamp)" />
      <g transform={`translate(${shake} 0)`}>
        <Fig x={960} y={900} scale={1.1} {...YANG} pose={fall > 0 ? "kneel" : "stand"} lean={fall * 20} nod={osc(s, 0.2, -12, 12) * fall} rightArm={fall > 0 ? osc(s, 0.25, 40, 120) : 20} leftArm={fall > 0 ? osc(s, 0.3, 120, 40) : 20} mood={fall > 0 ? "surprised" : "calm"} />
      </g>
      {[[420, 1000, 1], [640, 1040, 1], [1440, 1040, -1], [1680, 1000, -1]].map(([x, y, f], i) => (
        <Fig key={i} x={x} y={y} scale={0.9} facing={f as 1 | -1} {...(i === 2 ? look("hakkaWoman") : MEMBER(i))} pose={i % 2 ? "kneel" : "stand"} lean={lerp(0, 22, fall)} rightArm={i === 0 ? 60 : 30} nod={10} mood="surprised" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b125: the voice of the Father — spies exposed, orders given
const voice = (c: Ctx) => {
  const s = c.sec;
  const spy = ramp(c.abs, wf(125, "spies"), 0.6);
  const calm = ramp(c.abs, wf(125, "calming"), 0.6);
  const cmd = ramp(c.abs, wf(125, "issuing"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<>
      <Tag x={960} y={120} text="“THE VOICE OF GOD THE FATHER”" o={ramp(c.abs, wf(125, "thundering"))} />
      <Tag x={330} y={1030} text="SPIES EXPOSED" o={spy} size={24} />
      <Tag x={960} y={1030} text="FAMILIES CALMED" o={calm} size={24} />
      <Tag x={1590} y={1030} text="ORDERS GIVEN" o={cmd} size={24} />
    </>}>
      <rect width={1920} height={1080} fill="#2a1d14" />
      <circle cx={960} cy={420} r={600} fill="url(#tpGlow)" opacity={0.55} />
      <g opacity={0.55}><Bean x={960} y={760} scale={1.5} ghost="#f2c14e" /></g>
      <Fig x={960} y={900} scale={1.15} {...YANG} rightArm={osc(s, 1.2, 140, 165)} leftArm={lerp(30, 120, cmd)} mood="angry" />
      {/* a spy seized by two members */}
      <Fig x={lerp(300, 260, spy)} y={1000} scale={0.85} {...look("qingSoldier")} hat="none" holdR="none" rightArm={150} leftArm={150} mood="surprised" />
      <Fig x={150} y={1000} scale={0.85} {...MEMBER(0)} rightArm={lerp(20, 90, spy)} lean={10} mood="angry" />
      <Fig x={420} y={1000} scale={0.85} facing={-1} {...MEMBER(3)} rightArm={lerp(20, 90, spy)} lean={10} mood="angry" />
      {/* a family kneels, calmed */}
      <Fig x={1300} y={1010} scale={0.8} facing={-1} {...look("hakkaWoman")} pose="kneel" lean={lerp(30, 6, calm)} rightArm={60} mood={calm > 0 ? "calm" : "worried"} />
      {/* a squad marches off on the order */}
      {[0, 1].map((i) => <Fig key={i} x={lerp(1560 + i * 120, 2050 + i * 120, cmd)} y={1000} scale={0.8} {...MEMBER(i + 1)} holdR="spear" rightArm={25} walk={cmd > 0 ? s * 7 + i : undefined} mood="stern" />)}
    </Stage>
  );
};

export const p6: Shot[] = [
  { b: 105, kind: "draw", note: "Hua County 1843: Hong pours a basin of water over his kneeling brother and cousin — self-baptism", draw: baptism },
  { b: 106, kind: "draw", note: "Schoolroom: Hong swings a hammer and smashes the red Confucius tablet; the pupils run", draw: smash, sfx: [[0.6, "pin"]] },
  { b: 107, kind: "draw", note: "Elders shake their fists outside the school: SACRILEGE! — Hong walks off with his pole: FIRED ON THE SPOT", draw: fired },
  {
    b: 109,
    kind: "terrain",
    note: "3D south China 1844: Hong and Feng trek from Hua County west into Guangxi, to Thistle Mountain",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 112.8, lat: 22.4, dist: 1100, pitch: 60 },
      { at: 1, lon: 110.8, lat: 22.9, dist: 800, pitch: 54 },
    ],
    date: "1844",
    layers: [
      { city: PL.huaxian, text: "HUA COUNTY", at: 0.05 },
      { route: [PL.huaxian, p(112.0, 23.2), THISTLE], color: "#f7bd2f", at: 0.3, dur: 0.45 },
      { pin: THISTLE, title: "THISTLE MOUNTAIN", sub: "Zijingshan, Guangxi", at: 0.75 },
    ],
  },
  { b: 110, kind: "draw", note: "Night: Hong back home writing religious treatises, the pile of finished booklets growing", draw: treatises },
  { b: 110, w: 13, kind: "draw", note: "Canton 1847: Issachar Roberts teaches from the Bible at a desk under a cross; Hong takes notes", draw: roberts },
  { b: 111, kind: "draw", note: "Hong describes his visions, arms wide; Roberts steps back, hand raised, by the baptismal basin: BAPTISM REFUSED", draw: refused },
  { b: 112, kind: "draw", note: "Thistle Mountain: Feng writes names into a register at his desk while a queue of hill people waits to sign", draw: engine },
  { b: 114, kind: "draw", note: "Split: by day Feng digs as a hired farmhand; by night he preaches by the fire to charcoal burners, a miner with a lamp and a Hakka woman", draw: dayNight },
  { b: 115, kind: "draw", note: "A barn hall with the red sign 拜上帝會 popping up; members share rice and carry loads: THE GOD WORSHIPPERS' SOCIETY", draw: society, sfx: [[0.65, "card"]] },
  { b: 116, kind: "draw", note: "NOBODY STOOD ALONE — four panels light up: pooled savings / no opium, dice in the fire / kneeling to 天父 / spear drill", draw: rules, sfx: [[0.33, "card"], [0.43, "card"], [0.55, "card"], [0.88, "card"]] },
  { b: 118, kind: "draw", note: "Guangxi 1847: ranks of God Worshippers fill the valley as Hong walks in; Feng greets him with the register", draw: network },
  { b: 119, kind: "close", note: "Host: early 1848 — the disaster that changed the movement's DNA", heading: "1848: THE DISASTER THAT CHANGED EVERYTHING", mood: "grumpy" },
  { b: 120, kind: "draw", note: "Feng in a cell as bars drop; a Qing guard and a smug gentry man; Hong runs off with a petition scroll", draw: arrest },
  { b: 121, kind: "draw", note: "Dusk in the hills: militia torches ring the ridges; God Worshippers run in panic", draw: panic },
  { b: 122, kind: "draw", note: "A charcoal kiln: Yang Xiuqing shovels, then straightens up, smug; YANG XIUQING · CHARCOAL BURNER · ILLITERATE", draw: yangIntro },
  { b: 123, kind: "draw", note: "Firelit barn: Yang collapses to his knees shaking in a trance; followers lean in: NOT YANG'S VOICE", draw: trance },
  { b: 125, kind: "draw", note: "Yang, arms up, a golden Father silhouette behind him: a spy seized, a family calmed, a squad marches off on his order", draw: voice },
];
