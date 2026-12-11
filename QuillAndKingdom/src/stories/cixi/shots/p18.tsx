// Part 18 (42:30–45:00): the end of chapter 9 (b346–b352: suspect three, the verdict, the toddler) + chapter 10
// "Dynamite in the eastern hills" to b363 (never punished). The looted body is told, never shown.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Icon } from "../../../kit/icons";
import { lineup } from "./p17";
import {
  CJK, Chip, Coffin, Edict, Fig, Flames, Hall, INK, Interior, Narrator, Paving, Pine, Sky, Smoke, Stage, Tag, Throne, Vault,
  lerp, look, osc, popIn, ramp, wf,
} from "../draw";
import type { Look } from "../draw";

const SUN_SOLDIER: Look = { ...look("looter"), holdR: "rifle", rightArm: 12 };

// ---------------------------------------------------------------- b347: she commanded every door to the island
const control = (c: Ctx) => {
  const s = c.sec;
  const items: [string, string, Parameters<typeof Icon>[0]["name"]][] = [
    ["THE IMPERIAL KITCHENS", "kitchens", "bread"],
    ["THE EUNUCH STAFF", "eunuch", "people"],
    ["THE ISLAND GUARDS", "guards", "shield"],
    ["THE COURT PHYSICIANS", "physicians", "bell"],
  ];
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Tag x={760} y={110} text={'STORIES TOLD AFTER HER DEATH: "I CANNOT DIE BEFORE HIM"'} o={ramp(c.abs, c.from + 0.3)} size={22} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill={P.parch} />
      <Fig x={960} y={760} scale={0.66} {...look("cixiOld")} pose="sit" rightArm={osc(s, 2, 60, 100)} mood="stern" />
      <rect x={860} y={690} width={200} height={70} fill="#7a2a1e" stroke={INK} strokeWidth={4} />
      {items.map(([t, w, icon], i) => {
        const k = popIn(c.abs, wf(347, w));
        const ang = (-150 + i * 100) * (Math.PI / 180);
        const x = 960 + Math.cos(ang) * 560;
        const y = 560 + Math.sin(ang) * 320 + (i === 0 || i === 3 ? 160 : 0);
        return k > 0 ? (
          <g key={t}>
            <line x1={960} y1={560} x2={x} y2={y} stroke={P.crimson} strokeWidth={5} strokeDasharray="12 8" opacity={k} />
            <g transform={`translate(${x} ${y}) scale(${k})`}>
              <circle r={90} fill="#fbfaf6" stroke={INK} strokeWidth={5} />
              <Icon name={icon} x={0} y={-4} size={110} />
              <rect x={-170} y={100} width={340} height={46} rx={8} fill={INK} />
              <text y={131} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={20} fill={P.goldLight}>{t}</text>
            </g>
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b350: a bewildered toddler on the Dragon Throne; 1912
const toddler = (c: Ctx) => {
  const s = c.sec;
  const yr = ramp(c.abs, wf(350, "three"), 1.2);
  return (
    <Stage c={c} z0={1.05} z1={1} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text={yr > 0.5 ? "1912 · THE QING DYNASTY FALLS" : "1908 · A TWO-YEAR-OLD ON THE DRAGON THRONE"} size={28} />
    </>}>
      <Interior dim={0.15} />
      <Throne x={960} y={960} s={1.1} />
      <Fig x={960} y={700} scale={0.32} {...look("puyiChild")} pose="sit" mood="worried" leftArm={osc(s, 0.7, 100, 150)} rightArm={osc(s, 0.8, 150, 100)} />
      {[0, 1].map((t) => <ellipse key={t} cx={948 + t * 24} cy={560 + ((s * 1.5 + t * 0.5) % 1) * 60} rx={4} ry={6} fill="#7fc8f0" />)}
      {yr > 0 && <rect x={-60} y={-60} width={2040} height={1200} fill="#000" opacity={0.35 * yr} />}
    </Stage>
  );
};

// ---------------------------------------------------------------- b353: chapter 10 — her mausoleum; phoenix above the dragon
const mausoleum = (c: Ctx) => {
  const s = c.sec;
  const ramp2 = ramp(c.abs, wf(353, "carved"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1200, 560]} over={<>
      <Chip text="THE EASTERN QING TOMBS" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={1250} y={160} text="REBUILT WITH RARE HARDWOODS AND GOLD LEAF" o={ramp(c.abs, wf(353, "hardwoods"))} size={22} />
    </>}>
      <Sky />
      {[1700, 1850].map((x) => <Pine key={x} x={x} y={820} s={0.9} />)}
      <rect x={-60} y={800} width={2040} height={380} fill="#b9a26a" stroke={INK} strokeWidth={5} />
      <Hall x={1100} y={720} s={0.75} w={760} />
      <g transform="translate(1100 840)" opacity={0.3 + 0.7 * ramp2} stroke={INK} strokeWidth={5}>
        <path d="M -240 -120 L 240 -120 L 300 120 L -300 120 Z" fill="#efeadc" />
        <path d="M -150 -80 Q -60 -140 0 -90 Q 60 -140 150 -80 Q 60 -40 0 -70 Q -60 -40 -150 -80 Z" fill={P.gold} />
        <path d="M -200 60 Q -100 0 0 50 Q 100 0 200 60 Q 100 100 0 80 Q -100 100 -200 60 Z" fill="#9ab0c0" />
        <text x={330} y={-70} fontFamily={TITLE} fontWeight={900} fontSize={22} fill={INK} stroke="none">PHOENIX ↑</text>
        <text x={330} y={70} fontFamily={TITLE} fontWeight={900} fontSize={22} fill={INK} stroke="none">DRAGON ↓</text>
      </g>
      <Fig x={1790} y={1000} scale={0.5} outfit="peasant" coat="#6a5a3a" hair="queue" holdR="hammer" rightArm={osc(s, 0.6, 60, 150)} facing={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b354: November 1909 — the funeral; the treasure list
const funeral = (c: Ctx) => {
  const s = c.sec;
  const x = lerp(-600, 900, Math.min(1, s / Math.max(4, c.dur)));
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Chip text="NOVEMBER 1909 · THE FUNERAL" o={ramp(c.abs, c.from + 0.3)} />}>
      <Sky />
      <rect x={-60} y={760} width={2160} height={420} fill="#c9b27a" stroke={INK} strokeWidth={5} />
      <g transform={`translate(${x} 0)`}>
        <line x1={-420} y1={830} x2={420} y2={830} stroke="#7a4a22" strokeWidth={12} />
        <Coffin x={0} y={825} s={0.6} />
        {Array.from({ length: 8 }, (_, i) => <Fig key={i} x={-380 + i * 108} y={990 + (i % 2) * 14} scale={0.4} outfit="peasant" coat="#f2f0e8" trim="#9a948a" hair="queue" rightArm={165} leftArm={165} walk={s * 2.4 + i * 0.7} />)}
      </g>
      {[0, 1, 2].map((i) => <Fig key={i} x={1400 + i * 170} y={990} scale={0.5} {...look("eunuch")} coat="#f2f0e8" facing={-1} nod={14} />)}
    </Stage>
  );
};
const treasure = (c: Ctx) => {
  const items: [string, string, React.ReactNode][] = [
    ["PEARL-EMBROIDERED SHROUD", "shroud", <g><path d="M -50 -60 L 50 -60 L 70 60 L -70 60 Z" fill="#f2ead6" stroke={INK} strokeWidth={4} />{[-30, 0, 30].map((x) => [-30, 0, 30].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={7} fill="#fff" stroke={INK} strokeWidth={2} />))}</g>],
    ["JADEITE CABBAGES", "cabbages", <g><path d="M -40 50 Q -60 -40 0 -60 Q 60 -40 40 50 Z" fill="#7aba7a" stroke={INK} strokeWidth={4} /><path d="M -10 50 Q -20 -10 0 -40 Q 20 -10 10 50 Z" fill="#e8f4e0" stroke={INK} strokeWidth={3} /></g>],
    ["JADEITE WATERMELONS", "watermelons", <g><ellipse rx={60} ry={46} fill="#3a8a4a" stroke={INK} strokeWidth={4} />{[-30, 0, 30].map((x) => <path key={x} d={`M ${x} -44 Q ${x + 10} 0 ${x} 44`} fill="none" stroke="#1d5a2a" strokeWidth={5} />)}</g>],
    ["CORAL TREES", "coral", <g stroke={P.crimson} strokeWidth={9} fill="none"><path d="M 0 60 L 0 -10 L -40 -50 M 0 -10 L 40 -60 M 0 20 L 30 -10" /></g>],
    ["EMERALD LOTUS LEAVES", "lotus", <g><ellipse rx={60} ry={30} fill="#2a9a6a" stroke={INK} strokeWidth={4} /><line x1={0} y1={0} x2={0} y2={-28} stroke={INK} strokeWidth={3} /></g>],
    ["A 'NIGHT-PEARL' — SAID TO BE IN HER MOUTH", "night-pearl", <g><circle r={36} fill="#fff8e0" stroke={INK} strokeWidth={4} /><circle r={60} fill="url(#cxGlow)" /></g>],
  ];
  return (
    <Stage c={c} z0={1} z1={1.02} over={<>
      <Tag x={760} y={90} text="ACCORDING TO A LIST THAT SURVIVES" o={ramp(c.abs, c.from + 0.3)} size={26} dark={false} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#2a2228" />
      {items.map(([t, w, art], i) => {
        const k = popIn(c.abs, wf(354, w));
        const x = 300 + (i % 3) * 460;
        const y = 330 + Math.floor(i / 3) * 360;
        return k > 0 ? (
          <g key={t} transform={`translate(${x} ${y}) scale(${k})`}>
            <rect x={-200} y={-140} width={400} height={280} rx={16} fill="#3a3038" stroke={P.gold} strokeWidth={5} />
            <g transform="translate(0 -20)">{art}</g>
            {t.includes(" — ") ? (
              <text textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={17} fill={P.goldLight}>
                <tspan x={0} y={100}>{t.split(" — ")[0]}</tspan>
                <tspan x={0} y={122}>{t.split(" — ")[1]}</tspan>
              </text>
            ) : <text y={110} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={t.length > 24 ? 16 : 20} fill={P.goldLight}>{t}</text>}
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b355–b356: the secret list leaks — the Aiyuexuan Notes
const notes = (c: Ctx) => {
  const s = c.sec;
  const k = popIn(c.abs, wf(356, "Aiyuexuan") - 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={1035} text="SAID TO COME FROM THE FAMILY OF HER CHIEF EUNUCH" o={ramp(c.abs, wf(356, "family"))} size={22} />}>
      <Interior dim={0.2} />
      <Tag x={760} y={150} text="MEANT TO STAY SECRET" o={ramp(c.abs, wf(355, "secret"))} size={28} />
      {k > 0 && (
        <g transform={`translate(760 520) scale(${k})`} stroke={INK} strokeWidth={6}>
          <rect x={-200} y={-260} width={400} height={520} rx={10} fill="#3a5a8a" />
          <rect x={-150} y={-210} width={300} height={420} rx={6} fill="#f2ead6" />
          <text y={-110} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={56} fill={INK} stroke="none">愛月軒</text>
          <text y={-30} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={56} fill={INK} stroke="none">筆記</text>
          <text y={80} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={P.crimson} stroke="none">AIYUEXUAN</text>
          <text y={115} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={P.crimson} stroke="none">NOTES</text>
        </g>
      )}
      <Fig x={1250} y={990} scale={0.6} outfit="gown" coat="#4a3a5a" trim={P.gold} hat="skullcap" hair="queue" facing={-1} holdR="book" rightArm={osc(s, 1.4, 80, 110)} mood="sly" />
      <Fig x={300} y={990} scale={0.58} outfit="suit" coat="#5a4a3a" trim={P.crimson} hat="fedora" hatColor="#3a332c" facing={1} rightArm={osc(s, 1.6, 60, 100)} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b357–b358: summer 1928 — Sun Dianying, "military exercises"
const sun = (c: Ctx, o: { block?: boolean }) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={o.block
      ? <Tag x={760} y={1035} text="SEALED OFF · EXPLOSIVES HANDED OUT" o={ramp(c.abs, wf(358, "explosives"))} size={26} />
      : <><Chip text="SUMMER 1928" o={ramp(c.abs, c.from + 0.3)} /><Tag x={760} y={1035} text="SUN DIANYING · EX-BANDIT, NATIONALIST COMMANDER" o={ramp(c.abs, wf(357, "Sun"))} size={22} /></>}>
      <Sky />
      {[200, 420, 1600, 1800].map((x, i) => <Pine key={x} x={x} y={800} s={0.8 + (i % 2) * 0.1} />)}
      <rect x={-60} y={780} width={2040} height={400} fill="#b9a26a" stroke={INK} strokeWidth={5} />
      {!o.block ? (
        <g>
          <Fig x={760} y={990} scale={0.7} {...look("sun")} rightArm={osc(s, 1.4, 60, 110)} />
          <g stroke={INK} strokeWidth={5}><rect x={1050} y={900} width={180} height={100} fill="#6a4a2a" /><path d="M 1050 900 L 1070 840 L 1250 840 L 1230 900 Z" fill="#7a5a32" /><rect x={1064} y={910} width={152} height={30} fill="#2a1d14" /></g>
          <Tag x={1140} y={800} text="NO PAY" size={20} dark={false} />
          {[0, 1, 2].map((i) => <Fig key={i} x={1400 + i * 170} y={990} scale={0.54} {...SUN_SOLDIER} facing={-1} mood="angry" leftArm={osc(s, 1.5, 20, 60, i)} />)}
        </g>
      ) : (
        <g>
          <g stroke={INK} strokeWidth={5}>
            <rect x={640} y={760} width={16} height={180} fill="#7a4a22" />
            <rect x={500} y={700} width={300} height={90} rx={8} fill={P.cream} />
            <text x={650} y={740} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill={INK} stroke="none">"MILITARY</text>
            <text x={650} y={770} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill={INK} stroke="none">EXERCISES"</text>
            <rect x={300} y={900} width={700} height={24} fill="#c0392b" />
          </g>
          <Fig x={400} y={990} scale={0.54} {...SUN_SOLDIER} facing={1} />
          {[0, 1].map((i) => <Fig key={i} x={lerp(1900, 1100 + i * 220, Math.min(1, s / 4))} y={990} scale={0.54} {...look("looter")} holdR="dynamite" rightArm={60} walk={s < 4 ? s * 5 + i : undefined} facing={-1} />)}
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b359: days of blasts in the pine valleys
const blasts = (c: Ctx) => {
  const s = c.sec;
  const flash = (ph: number) => Math.max(0, Math.sin(s * 1.6 + ph)) ** 10;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={520} y={300} text="QIANLONG'S TOMB" o={ramp(c.abs, wf(359, "Qianlong"))} size={24} />
      <Tag x={1350} y={300} text="CIXI'S TOMB" o={ramp(c.abs, wf(359, "Cixi"))} size={24} />
    </>}>
      <Sky id="cxNight" />
      <path d="M -60 760 L 260 520 L 560 700 L 860 480 L 1160 680 L 1460 500 L 1980 720 L 1980 1180 L -60 1180 Z" fill="#3a4a3a" stroke={INK} strokeWidth={5} />
      {[200, 700, 1100, 1700].map((x) => <Pine key={x} x={x} y={860} s={0.8} c="#2a4a3a" />)}
      {[[520, 640, 0], [1350, 620, 2]].map(([x, y, ph]) => (
        <g key={x}>
          <circle cx={x} cy={y} r={200 * flash(ph)} fill="#ffcf7a" opacity={0.75 * flash(ph)} />
          <Smoke x={x} y={y} s={0.7} sec={s + ph} c="#6a6260" />
        </g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b360: the vault breached (the body is not shown)
const breached = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={1035} text="WITNESSES LATER CLAIMED…" o={ramp(c.abs, wf(360, "witnesses"))} size={26} dark={false} />}>
      <Vault blown={0.8} dark={0.45} />
      <circle cx={960} cy={760} r={260} fill="url(#cxLamp)" />
      {[0, 1].map((i) => <Fig key={i} x={760 + i * 400} y={980} scale={0.5} {...look("looter")} facing={i ? -1 : 1} holdR={i ? "lantern" : "pickaxe"} rightArm={i ? 100 : osc(s, 0.6, 60, 150)} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b361–b362: the loot carried off at night
const loot = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="ACCORDING TO LATER ACCOUNTS" o={ramp(c.abs, c.from + 0.3)} size={24} dark={false} />
      <Tag x={760} y={1035} text="CRATES OF JADE AND PEARLS VANISHED" o={ramp(c.abs, wf(362, "Crates"))} size={26} />
    </>}>
      <Sky id="cxNight" />
      <rect x={-60} y={780} width={2040} height={400} fill="#4a4a40" stroke={INK} strokeWidth={5} />
      <path d="M 120 780 L 120 520 Q 300 400 480 520 L 480 780 Z" fill="#2a2a2e" stroke={INK} strokeWidth={6} />
      <g transform="translate(1500 900)" stroke={INK} strokeWidth={5}>
        <rect x={-260} y={-200} width={360} height={170} fill="#5a6a4a" />
        <rect x={100} y={-160} width={150} height={130} rx={10} fill="#4a5a3a" />
        <rect x={150} y={-140} width={70} height={50} fill="#9fb6c6" />
        {[-180, 30, 190].map((x) => <circle key={x} cx={x} cy={-20} r={36} fill="#2a2a2e" />)}
        {[0, 1].map((i) => <rect key={i} x={-230 + i * 140} y={-250} width={110} height={60} fill="#8a6a3a" />)}
      </g>
      {[0, 1, 2].map((i) => {
        const u = (s * 0.25 + i / 3) % 1;
        return <Fig key={i} x={lerp(400, 1250, u)} y={990} scale={0.5} {...look("looter")} holdR="keg" rightArm={30} walk={s * 6 + i} />;
      })}
    </Stage>
  );
};

export const p18: Shot[] = [
  { b: 346, kind: "draw", note: "Line-up: 3 · CIXI HERSELF lit (would not let him outlive her)", draw: (c) => lineup(c, 2) },
  { b: 347, kind: "draw", note: "Cixi at the centre of a web: THE IMPERIAL KITCHENS, THE EUNUCH STAFF, THE ISLAND GUARDS, THE COURT PHYSICIANS; STORIES TOLD AFTER HER DEATH: \"I CANNOT DIE BEFORE HIM\"", draw: control, sfx: [[0.3, "pin"], [0.45, "pin"], [0.6, "pin"], [0.8, "pin"]] },
  { b: 348, kind: "card", note: "Host card: what many historians argue vs what the record proves", title: "THE VERDICT", host: "r", mood: "grumpy", body: { vs: [{ h: "MANY HISTORIANS ARGUE", lines: ["nothing that big happened", "without her command — or nod"], c: P.crimson }, { h: "THE RECORD", lines: ["no document", "has ever proven it"], c: P.royal }] } },
  { b: 350, kind: "draw", note: "A tiny two-year-old Puyi cries on a huge Dragon Throne (1908); the scene darkens: 1912 · THE QING DYNASTY FALLS", draw: toddler },
  { b: 351, kind: "close", note: "Host: she believed her mausoleum would guard her dignity forever — it lasted twenty years", heading: "HER TOMB LASTED TWENTY YEARS", mood: "smug" },
  { b: 353, kind: "draw", note: "Chapter 10 opens: the Eastern Qing Tombs — her rebuilt hall; a carved marble ramp with the PHOENIX above the DRAGON; a carver hammers (bottom-left clear)", draw: mausoleum },
  { b: 354, kind: "draw", note: "November 1909: the yellow-draped coffin carried in a long procession of bearers; mourners bow", draw: funeral },
  { b: 354, at: wf(354, "according") - 0.3, kind: "draw", note: "ACCORDING TO A LIST THAT SURVIVES: PEARL-EMBROIDERED SHROUD, JADEITE CABBAGES, JADEITE WATERMELONS, CORAL TREES, EMERALD LOTUS LEAVES, A 'NIGHT-PEARL' SAID TO BE IN HER MOUTH; host", draw: treasure, sfx: [[0.15, "card"], [0.3, "card"], [0.42, "card"], [0.55, "card"], [0.68, "card"], [0.85, "card"]] },
  { b: 355, kind: "draw", note: "MEANT TO STAY SECRET: a book 愛月軒筆記 AIYUEXUAN NOTES pops up between two men; SAID TO COME FROM THE FAMILY OF HER CHIEF EUNUCH", draw: notes },
  { b: 357, kind: "draw", note: "Summer 1928: Sun Dianying addresses his men by an empty pay chest (NO PAY); SUN DIANYING · EX-BANDIT, NATIONALIST COMMANDER", draw: (c) => sun(c, {}) },
  { b: 358, kind: "draw", note: "A roadblock with a 'MILITARY EXERCISES' sign; soldiers carry dynamite in; SEALED OFF · EXPLOSIVES HANDED OUT", draw: (c) => sun(c, { block: true }) },
  { b: 359, kind: "draw", note: "Night over the pine valleys: blasts flash over QIANLONG'S TOMB and CIXI'S TOMB", draw: blasts, sfx: [[0.3, "close"], [0.7, "close"]] },
  { b: 360, kind: "draw", note: "The breached vault by lantern light, its marble doors blown apart; two soldiers inside; WITNESSES LATER CLAIMED… (no body shown)", draw: breached },
  { b: 361, kind: "draw", note: "Night: soldiers carry crates out of the tomb entrance to an army truck; ACCORDING TO LATER ACCOUNTS; CRATES OF JADE AND PEARLS VANISHED", draw: loot },
  { b: 363, kind: "close", note: "Host: Sun Dianying was never punished; rumours said the loot bought him protection", heading: "NEVER PUNISHED", mood: "grumpy" },
];

void React; void Edict; void Flames; void Paving;
