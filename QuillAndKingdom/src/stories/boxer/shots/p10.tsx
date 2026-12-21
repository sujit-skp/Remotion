// Part 10 (22:30–25:00): the shrinking perimeter; Shiba Goro holds the Fu; the Tartar Wall — Myers' night charge of
// 3 July; the mystery of the missing assault — Ronglu holds back; Tianjin falls; the 17 July truce and the watermelons
// (b202–b224).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import {
  Chip, Fig, Flag, Flames, Hall, Interior, Legation, Narrator, Paving, Photo, Sandbags, Sky, Smoke, Stage, Tag, TartarWall,
  INK, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b202: the perimeter was shrinking — Legation Street (archive)
const streetPhoto = (c: Ctx) => (
  <Photo c={c} img="legation_street.jpg" cap="LEGATION STREET, PEKING" sub="'Die Strasse der Gesandtschaften in Peking' · Commons, public domain" w={1120} h={640} x={760} focus={[0.5, 0.5]} mood="grumpy" />
);

// ---------------------------------------------------------------- b203: Lt Col. Shiba Goro (archive), then the Fu
const shibaPhoto = (c: Ctx) => (
  <Photo c={c} img="shiba.jpg" cap="LT COL. SHIBA GORO" sub="Japanese military attaché · held Prince Su's palace (the Fu) · Commons, public domain" w={620} h={820} x={760} focus={[0.5, 0.35]} mood="smug" />
);
const theFu = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Chip text="PRINCE SU'S PALACE · THE FU" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="COURTYARD BY COURTYARD" o={ramp(c.abs, wf(203, "courtyard") - 0.3)} size={28} />
    </>}>
      <Sky id="cxSmoke" />
      <Paving y={880} />
      <Hall x={1400} y={820} s={0.55} w={760} doors={false} />
      <Flames x={1400} y={560} s={1} sec={s} />
      <Smoke x={1380} y={360} s={1.1} sec={s} c="#4a4448" />
      <Sandbags x0={560} x1={1080} y={900} rows={3} />
      <Fig x={640} y={880} scale={0.46} {...look("shiba")} holdR="gunto" rightArm={osc(s, 1.2, 100, 140)} mood="stern" />
      <Fig x={800} y={880} scale={0.44} {...look("jpSoldier")} holdR="rifle" rightArm={85} />
      <Fig x={960} y={880} scale={0.44} {...look("olivieri")} holdR="rifle" rightArm={85} />
      <Fig x={300} y={1010} scale={0.5} {...look("convert")} holdR="spear" rightArm={osc(s, 1, 20, 50)} mood="stern" />
      <Fig x={140} y={1020} scale={0.42} {...look("convertW")} leftArm={osc(s, 1.6, 30, 60)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b204–b206: the knife at the throat — the Tartar Wall
const wallKnife = (c: Ctx) => {
  const down = ramp(c.abs, wf(205, "fire") - 0.3, 0.6);
  const push = ramp(c.abs, wf(206, "pushed") - 0.3, 3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Tag x={960} y={70} text="THE KNIFE AT THE DEFENDERS' THROAT" o={ramp(c.abs, wf(204, "knife") - 0.3)} size={30} />
      <Tag x={640} y={1040} text="LOSE THE WALL → FIRE STRAIGHT DOWN INTO THE LEGATIONS" o={down} size={24} />
    </>}>
      <Sky id="cxDusk" />
      <TartarWall y={700} h={440} />
      <g transform="translate(140 470)">
        <line x1={0} y1={0} x2={0} y2={220} stroke={P.cream} strokeWidth={5} />
        <text x={18} y={120} fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.cream} stroke={INK} strokeWidth={4} paintOrder="stroke">~40 FT</text>
      </g>
      <Sandbags x0={820} x1={960} y={256} rows={2} />
      <Fig x={720} y={256} scale={0.36} {...look("usMarine")} holdR="rifle" rightArm={85} />
      <Fig x={600} y={256} scale={0.36} {...look("deSoldier")} holdR="rifle" rightArm={85} />
      <g stroke={INK} strokeWidth={3}>
        {Array.from({ length: 4 }, (_, i) => <rect key={i} x={lerp(1500, 1000, push) + i * 34} y={226 - (i % 2) * 20} width={40} height={30} fill="#8a7a5a" />)}
      </g>
      <Fig x={lerp(1680, 1180, push)} y={256} scale={0.36} {...look("gansu")} facing={-1} holdR="rifle" rightArm={85} />
      <Fig x={lerp(1820, 1320, push)} y={256} scale={0.36} {...look("banner")} facing={-1} holdR="rifle" rightArm={85} />
      <Legation x={1480} y={1060} s={0.5} flag={["#2a3a7a", "#c0392b", "#2a3a7a"]} />
      {down > 0 && [1380, 1580].map((x) => <path key={x} d={`M ${x + 180} 300 L ${x} 840`} stroke={P.crimson} strokeWidth={8} strokeDasharray="20 12" opacity={down} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b207–b210: 3 July, before dawn, in pouring rain — Myers' charge
const myersCharge = (c: Ctx) => {
  const s = c.sec;
  const go = ramp(c.abs, wf(209, "charged") - 0.3, 2.2);
  const melee = c.abs >= wf(210, "hand") - 0.3;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<>
      <Chip text="3 JULY 1900 · BEFORE DAWN · POURING RAIN" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={230} text="~55 AMERICAN, BRITISH AND RUSSIAN MEN" o={ramp(c.abs, wf(207, "fifty") - 0.3)} size={26} />
      <Tag x={960} y={320} text="IF THE WALL FELL, THE LEGATIONS FELL" o={ramp(c.abs, wf(208, "wall") - 0.3) * (1 - ramp(c.abs, wf(209, "charged") - 0.2))} size={28} />
      {Array.from({ length: 40 }, (_, i) => {
        const x = (i * 97 + s * 300) % 2000 - 40;
        const y = (i * 53 + s * 1400) % 1120 - 40;
        return <line key={i} x1={x} y1={y} x2={x - 12} y2={y + 40} stroke="#cfe0ee" strokeWidth={3} opacity={0.6} />;
      })}
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#23283a" />
      <rect x={-60} y={760} width={2040} height={360} fill="#5a5e66" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={4}>
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={1080 + (i % 3) * 70} y={830 - Math.floor(i / 3) * 50} width={66} height={48} fill="#7a6a4a" />)}
      </g>
      {["myers", "usMarine", "brSailor", "ruSailor"].map((k, i) => (
        <Fig key={k} x={lerp(240 + i * 150, 900 + i * 170, go)} y={1000 + (i % 2) * 20} scale={0.5} {...look(k as "myers")} walk={go > 0 && go < 1 ? s * 8 : undefined} holdR={i === 0 ? "sword" : "rifle"} rightArm={i === 0 ? 140 : 70} mood="angry" />
      ))}
      <Fig x={1500} y={1000} scale={0.5} {...look("gansu")} facing={-1} holdR="rifle" rightArm={melee ? 120 : 60} mood="angry" />
      <Fig x={1680} y={1010} scale={0.48} {...look("boxerSpear")} facing={-1} rightArm={melee ? 130 : 20} mood="angry" />
      {melee && <ellipse cx={1340} cy={900} rx={220} ry={90} fill="#8a8a8a" opacity={0.5} />}
    </Stage>
  );
};

// ---------------------------------------------------------------- b212: the barricade taken — the wall held
const wallHeld = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<Tag x={960} y={1035} text="THAT STRETCH OF WALL WAS NEVER SERIOUSLY THREATENED AGAIN" o={ramp(c.abs, wf(212, "never") - 0.3)} size={24} />}>
      <Sky id="cxDay" />
      <TartarWall y={760} h={420} />
      <Sandbags x0={700} x1={1260} y={340} rows={2} />
      <Flag x={980} y={300} k="us" s={0.6} sec={s} />
      <Fig x={620} y={340} scale={0.4} {...look("usMarine")} holdR="rifle" rightArm={85} />
      <Fig x={1340} y={340} scale={0.4} {...look("brSailor")} facing={-1} holdR="none" rightArm={osc(s, 1.2, 120, 160)} mood="happy" />
      <Fig x={1500} y={340} scale={0.4} {...look("ruSailor")} facing={-1} holdR="rifle" rightArm={20} mood="happy" />
      <Paving y={900} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b218: a second war inside Beijing — between factions
const factions = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={150} text="A SECOND WAR INSIDE BEIJING — BETWEEN FACTIONS" o={ramp(c.abs, wf(218, "second") - 0.3)} size={28} />}>
      <Interior lamp />
      <Fig x={620} y={1010} scale={0.58} {...look("duan")} rightArm={osc(s, 0.8, 90, 150)} lean={8} mood="angry" />
      <Fig x={1300} y={1010} scale={0.58} {...look("ronglu")} facing={-1} leftArm={osc(s, 1.4, 20, 50)} rightArm={osc(s, 1.6, 60, 90)} mood="stern" />
      <line x1={960} y1={640} x2={960} y2={1060} stroke={P.crimson} strokeWidth={8} strokeDasharray="22 14" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b219–b221: Ronglu holds back; guns used sparingly
const holdBack = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Tag x={760} y={150} text="RONGLU · COMMANDER OF THE MAIN QING FORCES" o={ramp(c.abs, c.from + 0.3)} size={26} />
      <Tag x={760} y={240} text="BY MANY ACCOUNTS, RONGLU HELD BACK" o={ramp(c.abs, wf(220, "held") - 0.3)} size={28} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDusk" />
      <Paving y={880} />
      <g transform="translate(1100 900)" stroke={INK} strokeWidth={5}>
        <circle cx={-80} cy={-50} r={50} fill="#5a3a22" />
        <circle cx={80} cy={-50} r={50} fill="#5a3a22" />
        <rect x={-150} y={-150} width={330} height={60} rx={20} fill="#3a3e46" transform="rotate(-12)" />
      </g>
      <Fig x={1360} y={1010} scale={0.5} {...look("banner")} facing={-1} holdR="torch" rightArm={lerp(110, 40, ramp(c.abs, wf(220, "held") - 0.3, 0.6))} mood="worried" />
      <Fig x={560} y={1010} scale={0.58} {...look("ronglu")} holdR="none" rightArm={osc(s, 2, 85, 100)} mood="sly" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b222: Tianjin falls (archive print)
const tianjinPrint = (c: Ctx) => (
  <Photo c={c} img="tianjin_battle.jpg" cap="THE BATTLE OF TIANJIN · JULY 1900" sub="print, 1900 · the walled city fell on 14 July · Commons, public domain" w={1100} h={680} x={760} focus={[0.5, 0.5]} zoom={1.1} mood="surprised" />
);

// ---------------------------------------------------------------- b224: gifts from the throne — watermelons, fruit, vegetables, flour
const melons = (c: Ctx) => {
  const s = c.sec;
  const items: [string, string][] = [["watermelons", "WATERMELONS"], ["fruit", "FRUIT"], ["vegetables", "VEGETABLES"], ["flour", "FLOUR"]];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="GIFTS FROM THE THRONE" o={ramp(c.abs, wf(224, "gifts") - 0.3)} size={32} />
      {items.map(([w, t], i) => <Tag key={w} x={330 + i * 420} y={250} text={t} o={ramp(c.abs, wf(224, w) - 0.2)} size={24} dark={false} />)}
    </>}>
      <Sky id="cxDay" />
      <Paving y={880} />
      <Sandbags x0={1180} x1={1980} y={900} rows={3} />
      <Fig x={1360} y={880} scale={0.44} {...look("brSailor")} facing={-1} holdR="none" rightArm={osc(s, 1.3, 40, 80)} mood="surprised" />
      <Fig x={1600} y={880} scale={0.44} {...look("usMarine")} facing={-1} holdR="none" leftArm={osc(s, 1.6, 40, 80)} mood="surprised" />
      {[0, 1].map((i) => {
        const x = lerp(-100 + i * 220, 620 + i * 260, Math.min(1, s / 4));
        return (
          <g key={i}>
            <Fig x={x} y={1010} scale={0.5} {...look("moderate")} coat={i ? "#5a3a2a" : "#3a5a4a"} walk={s < 4 ? s * 5 : undefined} holdR="none" rightArm={40} leftArm={40} />
            <ellipse cx={x} cy={950} rx={60} ry={44} fill="#3f8a3a" stroke={INK} strokeWidth={4} />
            {[-34, -12, 10, 32].map((d) => <path key={d} d={`M ${x + d} 910 Q ${x + d + 5} 950 ${x + d} 990`} fill="none" stroke="#1f5a1f" strokeWidth={5} />)}
            {[-1, 1].map((d) => <circle key={d} cx={x + d * 58} cy={952} r={12} fill="#fff" stroke={INK} strokeWidth={4} />)}
          </g>
        );
      })}
      <g transform="translate(1060 990)" stroke={INK} strokeWidth={4}>
        <rect x={-60} y={-50} width={120} height={60} fill="#e8dcc4" />
        <text x={0} y={-10} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={INK} stroke="none">FLOUR</text>
        {[-90, 90].map((d, i) => <circle key={d} cx={d} cy={-20} r={26} fill={i ? "#e0402e" : "#f2a020"} />)}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- the shot list (Part 10)
export const p10: Shot[] = [
  { b: 202, kind: "draw", note: "Archive: Legation Street, Peking (Commons PD), framed; host — the perimeter was shrinking", draw: streetPhoto, sfx: [[0.02, "archive"]] },
  { b: 203, kind: "draw", note: "Archive: Lt Col. Shiba Goro (Commons PD), framed; host", draw: shibaPhoto, sfx: [[0.02, "archive"]] },
  { b: 203, w: 24, kind: "draw", note: "Prince Su's palace (the Fu) burns; Shiba with sword, a Japanese and an Italian marine behind sandbags; Chinese Christian volunteers with a spear; COURTYARD BY COURTYARD", draw: theFu },
  { b: 204, kind: "draw", note: "The Tartar Wall (~40 FT): US and German marines behind sandbags on top; Qing barricades creep along the wall toward them; red dashed lines down into the legation: LOSE THE WALL → FIRE STRAIGHT DOWN", draw: wallKnife },
  { b: 207, kind: "draw", note: "3 July before dawn, pouring rain (rain streaks): Myers with a sword leads US, British and Russian men over the barricade at Qing soldiers; hand-to-hand dust cloud (nothing graphic); ~55 MEN; IF THE WALL FELL, THE LEGATIONS FELL", draw: myersCharge },
  { b: 211, kind: "card", note: "Host card: two American marines killed; Myers wounded in the leg by a spear", title: "THE COST", host: "r", mood: "grumpy", body: { list: ["two American marines killed", "Captain Myers speared in the leg"] } },
  { b: 212, kind: "draw", note: "Daylight: the US flag over sandbags on the Tartar Wall; British and Russian men cheer; THAT STRETCH OF WALL WAS NEVER SERIOUSLY THREATENED AGAIN", draw: wallHeld },
  { b: 213, kind: "close", note: "Host: one of history's strangest mysteries", heading: "A STRANGE MYSTERY", mood: "surprised" },
  { b: 214, kind: "card", note: "Host card: outside — thousands of Boxers and Qing troops, some modern artillery; inside — a few hundred exhausted men, dwindling ammunition", title: "THE ODDS", host: "r", mood: "surprised", body: { vs: [{ h: "OUTSIDE", lines: ["thousands of Boxers", "+ Qing troops, artillery"], c: P.crimson }, { h: "INSIDE", lines: ["a few hundred", "exhausted men"], c: P.royal }] } },
  { b: 217, kind: "close", note: "Host: so why didn't the assault come?", heading: "SO WHY DIDN'T IT COME?", mood: "grumpy" },
  { b: 218, kind: "draw", note: "Prince Duan (angry) and Ronglu (calm) face off across a red dashed line; A SECOND WAR INSIDE BEIJING — BETWEEN FACTIONS", draw: factions },
  { b: 219, kind: "draw", note: "Ronglu raises a hand to stop a gunner with a torch at a cannon; the gunner lowers it; host; RONGLU · COMMANDER OF THE MAIN QING FORCES; BY MANY ACCOUNTS, RONGLU HELD BACK", draw: holdBack },
  { b: 222, kind: "draw", note: "Archive: a print of the Battle of Tianjin, July 1900 (Commons PD), framed — the walled city fell on 14 July; host", draw: tianjinPrint, sfx: [[0.02, "archive"]] },
  { b: 223, kind: "card", note: "Host card: 17 JULY — a truce settled over the Legation Quarter", title: "THE COURT BLINKED", host: "r", mood: "surprised", body: { num: "17 JULY", still: true, caption: "A TRUCE OVER THE LEGATION QUARTER" } },
  { b: 224, kind: "draw", note: "Palace messengers carry big watermelons and a sack of FLOUR to the sandbags; British and US defenders stare; GIFTS FROM THE THRONE: WATERMELONS · FRUIT · VEGETABLES · FLOUR", draw: melons, sfx: [[0.4, "card"], [0.55, "card"], [0.7, "card"]] },
];

void Legation; void React; void popIn;
