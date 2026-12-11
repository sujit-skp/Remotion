// Part 13 (30:00–32:30): chapter 6 — b249 (Tan Sitong at Yuan's lodgings) to b270 (the road to disaster).
// Executions are told on a text card. Host: closes, the escape map, the Zhongnanhai plan.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  CJK, Chip, Bridge, Desk, Edict, Fig, INK, Interior, Lake, Lotus, Narrator, PalaceWall, Pavilion, Paving, Sky, Stage, Tag, Throne, Memorials, Flames,
  lerp, look, osc, popIn, ramp, wf,
} from "../draw";
import type { Look } from "../draw";

const NEW_ARMY: Look = { outfit: "uniform", coat: "#3a4a6a", trim: P.gold, hat: "peaked", hatColor: "#3a4a6a", hatBand: P.crimson, hair: "queue", mood: "stern" };
const FRENCH_DOC: Look = { outfit: "frock", coat: "#2a2a3a", trim: "#7a2a2a", hair: "western", hairColor: "#6a4a2a", beard: "full", beardColor: "#6a4a2a", glasses: true, mood: "calm" };
const DIPLOMAT: Look = { outfit: "frock", coat: "#2a2a3a", trim: "#7a2a2a", hair: "western", hairColor: "#9a948a", beard: "moustache", beardColor: "#9a948a", mood: "stern" };
const PRINCE_HEIR: Look = { outfit: "official", coat: "#4a2a5a", hat: "official", hatColor: P.crimson, hair: "queue", mood: "smug" };

// ---------------------------------------------------------------- b249: the night of 18 September — Tan Sitong's proposal
const proposal = (c: Ctx) => {
  const s = c.sec;
  const steps: [string, string][] = [["KILL RONGLU", "kill"], ["TROOPS TO BEIJING", "troops"], ["SURROUND THE SUMMER PALACE", "surround"]];
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="NIGHT OF 18 SEPTEMBER 1898" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="…AND, BY YUAN'S OWN ACCOUNT, REMOVE THE EMPRESS DOWAGER" o={ramp(c.abs, wf(249, "account"))} size={22} />
    </>}>
      <Interior dim={0.4} lamp={false} />
      <circle cx={760} cy={720} r={380} fill="url(#cxLamp)" />
      <Desk x={760} y={980} w={420} c="#5a2a1a" />
      <rect x={750} y={790} width={20} height={36} fill="#efe6d2" stroke={INK} strokeWidth={3} />
      <path d="M 760 760 Q 770 774 760 790 Q 750 774 760 760 Z" fill="#ffb347" />
      <Fig x={500} y={990} scale={0.66} {...look("tan")} facing={1} lean={12} rightArm={osc(s, 1, 80, 130)} mood="stern" />
      <Fig x={1040} y={990} scale={0.66} {...look("yuan")} facing={-1} nod={osc(s, 3, 0, 10)} mood="sly" leftArm={osc(s, 2.6, 30, 60)} />
      {steps.map(([t, w], i) => {
        const k = popIn(c.abs, wf(249, w));
        return k > 0 ? (
          <g key={t} transform={`translate(1500 ${220 + i * 140}) scale(${k})`}>
            <rect x={-300} y={-48} width={600} height={96} rx={14} fill="#fbfaf6" stroke={INK} strokeWidth={5} />
            <circle cx={-250} cy={0} r={30} fill={P.crimson} stroke={INK} strokeWidth={4} />
            <text x={-250} y={11} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill="#fff">{i + 1}</text>
            <text x={20} y={11} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={INK}>{t}</text>
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b250–b251: Yuan weighs the odds
const odds = (c: Ctx) => {
  const s = c.sec;
  const heavy = ramp(c.abs, wf(251, "other"), 1.2);
  const tilt = lerp(0, 14, heavy);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={480} y={130} text="AN EMPEROR WITH NO REGIMENTS" o={ramp(c.abs, wf(250, "idealistic"))} size={22} />
      <Tag x={1240} y={130} text="CIXI + RONGLU'S ARMIES" o={heavy} size={22} dark={false} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill={P.parch} />
      <path d="M 800 980 L 920 980 L 880 540 L 840 540 Z" fill="#8a6a3a" stroke={INK} strokeWidth={6} />
      <g transform={`rotate(${tilt} 860 540)`}>
        <rect x={400} y={525} width={920} height={30} rx={10} fill="#c9a24a" stroke={INK} strokeWidth={6} />
        {[-1, 1].map((sd) => (
          <g key={sd} transform={`translate(${860 + sd * 420} 540) rotate(${-tilt})`}>
            <line x1={-90} y1={170} x2={0} y2={0} stroke={INK} strokeWidth={4} />
            <line x1={90} y1={170} x2={0} y2={0} stroke={INK} strokeWidth={4} />
            <path d="M -150 170 L 150 170 Q 120 230 0 230 Q -120 230 -150 170 Z" fill="#d8b86a" stroke={INK} strokeWidth={5} />
            {sd < 0 ? (
              <g>
                <Fig x={-50} y={170} scale={0.34} {...look("guangxu")} holdR="none" />
                <Fig x={40} y={170} scale={0.3} {...look("kang")} />
                <Fig x={100} y={170} scale={0.28} {...look("liang")} />
              </g>
            ) : (
              <g>
                <Fig x={-70} y={170} scale={0.36} {...look("cixiOld")} />
                <Fig x={20} y={170} scale={0.32} {...look("ronglu")} />
                {[60, 100, 140].map((x) => <Fig key={x} x={x} y={170} scale={0.24} {...NEW_ARMY} holdR="rifle" rightArm={12} />)}
              </g>
            )}
          </g>
        ))}
      </g>
      <Fig x={1650} y={990} scale={0.66} {...look("yuan")} facing={-1} rightArm={osc(s, 2.4, 110, 140)} nod={osc(s, 2.4, -6, 6)} mood="sly" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b252: Tianjin — Yuan tells Ronglu
const tells = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} over={<Chip text="TIANJIN" o={ramp(c.abs, c.from + 0.3)} />}>
      <Interior />
      <Fig x={760} y={990} scale={0.68} {...look("yuan")} facing={1} lean={12} rightArm={osc(s, 1, 90, 120)} mood="sly" />
      <Fig x={1050} y={990} scale={0.68} {...look("ronglu")} facing={-1} mood={s > 1.5 ? "angry" : "surprised"} leftArm={osc(s, 1.2, 60, 100)} />
      <Fig x={1450} y={990} scale={0.56} {...NEW_ARMY} facing={-1} holdR="rifle" rightArm={12} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b254–b256: 21 September — she takes back the government
const takesBack = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / 3);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="21 SEPTEMBER 1898" o={ramp(c.abs, wf(255, "September"))} />
      <Tag x={760} y={1035} text="BY LATER ACCOUNTS: A FURIOUS CONFRONTATION" o={ramp(c.abs, wf(256, "accounts"))} size={24} />
    </>}>
      <Interior />
      <Throne x={1300} y={940} s={0.8} />
      <Fig x={lerp(1950, 1300, k)} y={k < 1 ? 990 : 800} scale={0.62} {...look("cixiOld")} facing={-1} pose={k < 1 ? "stand" : "sit"} walk={k < 1 ? s * 5 : undefined} rightArm={k < 1 ? 30 : osc(s, 0.6, 90, 140)} mood="angry" />
      <Fig x={700} y={985} scale={0.66} {...look("guangxu")} holdR="none" pose={ramp(c.abs, wf(256, "confronted"), 0.4) > 0.5 ? "kneel" : "stand"} facing={1} nod={14} mood="worried" />
      {[0, 1].map((i) => <Fig key={i} x={[260, 1700][i]} y={990} scale={0.56} {...look("guard")} facing={i ? -1 : 1} holdR="spear" rightArm={15} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b258: Kang and Liang escape abroad (map)
const escape: Shot = {
  b: 258,
  kind: "terrain",
  note: "3D map: escape routes — Kang Youwei south to Hong Kong (British help), Liang Qichao to Japan (Japanese help); host",
  map: "cn-asia",
  cam: [
    { at: 0, lon: 116.0, lat: 30.4, dist: 3700, pitch: 76 },
    { at: 1, lon: 116.4, lat: 30.4, dist: 3550, pitch: 72 },
  ],
  host: "r",
  mood: "happy",
  layers: [
    { city: PL.beijing, text: "BEIJING", capital: true, at: 0.05 },
    { route: [PL.beijing, PL.tianjin, [122.5, 33.0], PL.shanghai, [119.0, 25.5], [114.17, 22.3]], color: "#3a6ad8", dur: 2.6, w: 9, t: wf(258, "Kang") },
    { label: [113.0, 24.3], text: "KANG → HONG KONG", size: 26, t: wf(258, "British") },
    { route: [PL.beijing, PL.tianjin, [124.0, 37.0], [129.0, 34.6], [132.6, 34.0]], color: P.crimson, dur: 2.6, w: 9, t: wf(258, "Liang") },
    { label: [128.0, 38.6], text: "LIANG → JAPAN", size: 26, t: wf(258, "Japanese") },
  ],
};

// ---------------------------------------------------------------- b259: the decrees burn — all but the university
const repealed = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} over={<>
      <Tag x={760} y={150} text="REPEALED OVERNIGHT" o={ramp(c.abs, wf(259, "repealed"))} size={30} />
      <Tag x={1450} y={700} text="EXCEPT: THE IMPERIAL UNIVERSITY" o={ramp(c.abs, wf(259, "university"))} size={22} dark={false} />
    </>}>
      <Interior dim={0.15} />
      <g stroke={INK} strokeWidth={5}><path d="M 560 960 L 960 960 L 900 860 L 620 860 Z" fill="#5a5a60" /></g>
      <Flames x={760} y={860} s={0.9} sec={s} />
      {Array.from({ length: 5 }, (_, i) => {
        const u = (s * 0.5 + i / 5) % 1;
        return <rect key={i} x={lerp(300, 720, u) + i * 10} y={lerp(600, 840, u) - Math.sin(u * Math.PI) * 120} width={70} height={46} fill="#f7ecc8" stroke={INK} strokeWidth={3} transform={`rotate(${u * 200} ${lerp(300, 720, u) + 35} ${lerp(600, 840, u)})`} />;
      })}
      <Fig x={250} y={990} scale={0.6} {...look("minister")} coat="#7a1e1e" holdR="papers" rightArm={osc(s, 0.8, 70, 120)} mood="smug" />
      <Edict x={1450} y={540} w={300} h={160} lines={3} title="UNIVERSITY" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b261–b262: "gravely ill" — a French doctor; an heir apparent
const sickEmperor = (c: Ctx) => {
  const s = c.sec;
  const heir = popIn(c.abs, wf(262, "heir"));
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text={'THE COURT: "GRAVELY ILL"'} o={ramp(c.abs, wf(262, "gravely"))} size={26} />
      <Tag x={760} y={1035} text="A FRENCH LEGATION DOCTOR EXAMINES HIM" o={ramp(c.abs, wf(262, "French"))} size={24} />
    </>}>
      <Interior />
      <rect x={540} y={760} width={560} height={150} rx={10} fill="#7a2a1e" stroke={INK} strokeWidth={5} />
      <Fig x={760} y={900} scale={0.62} {...look("guangxu")} holdR="none" pose="sit" lean={-6} mood="worried" />
      <Fig x={1160} y={990} scale={0.64} {...FRENCH_DOC} facing={-1} rightArm={osc(s, 1.6, 80, 100)} lean={12} />
      <Fig x={300} y={990} scale={0.6} {...look("eunuch")} facing={1} holdR="papers" rightArm={70} mood="sly" />
      {heir > 0 && (
        <g transform={`translate(1600 560) scale(${heir})`}>
          <circle r={150} fill="#fbfaf6" stroke={INK} strokeWidth={6} />
          <g transform="translate(0 130)"><Fig x={0} y={0} scale={0.45} {...PRINCE_HEIR} /></g>
          <rect x={-170} y={160} width={340} height={50} rx={8} fill={P.crimson} stroke={INK} strokeWidth={4} />
          <text y={194} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill="#fff">HEIR APPARENT · 1900</text>
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b263: a wall — the powers and the southern governors object
const wall = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Tag x={760} y={150} text="NOT ACCEPTED" o={ramp(c.abs, wf(263, "accept"))} size={34} />}>
      <Sky />
      <PalaceWall y={420} h={420} />
      <Paving y={840} />
      <Fig x={400} y={990} scale={0.62} {...look("cixiOld")} facing={1} mood="angry" rightArm={osc(s, 1.4, 60, 100)} />
      <Fig x={1000} y={990} scale={0.6} {...DIPLOMAT} facing={-1} leftArm={osc(s, 1, 100, 140)} rightArm={osc(s, 1, 140, 100)} />
      <Fig x={1250} y={990} scale={0.6} {...look("liHongzhang")} facing={-1} rightArm={110} nod={osc(s, 0.8, -8, 8)} />
      <Fig x={1500} y={990} scale={0.6} {...look("minister")} coat="#3a5a4a" facing={-1} rightArm={110} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b265: Yingtai — an island in the South Lake (plan)
const yingtaiPlan = (c: Ctx) => {
  const k = ramp(c.abs, wf(265, "Yingtai"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[640, 560]} over={<Narrator c={c} mood="grumpy" point={95} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill={P.parch} />
      <path d="M 220 160 Q 420 120 520 260 Q 560 420 470 560 Q 380 700 520 860 Q 600 980 360 1000 Q 160 980 180 760 Q 200 560 160 380 Q 140 220 220 160 Z" fill="#7fc8e0" stroke={INK} strokeWidth={5} />
      <path d="M 300 680 Q 380 640 420 700 Q 430 760 360 780 Q 300 770 300 680 Z" fill="#9ccf7a" stroke={INK} strokeWidth={5} opacity={0.4 + 0.6 * k} />
      <rect x={330} y={690} width={60} height={50} fill={P.crimson} stroke={INK} strokeWidth={3} opacity={k} />
      <line x1={360} y1={640} x2={360} y2={600} stroke="#7a4a22" strokeWidth={10} opacity={k} />
      <rect x={760} y={240} width={560} height={700} fill={P.crimson} stroke={INK} strokeWidth={6} />
      <rect x={790} y={270} width={500} height={640} fill="#e9dcc0" stroke="none" />
      <text x={1040} y={600} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill={INK}>FORBIDDEN CITY</text>
      <text x={330} y={420} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={INK}>THE LAKES</text>
      <Tag x={360} y={840} text="YINGTAI · 瀛台" o={k} size={26} />
      <Tag x={640} y={110} text="A SMALL ISLAND IN THE SOUTH LAKE" o={ramp(c.abs, wf(265, "island"))} size={24} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b266: the bridge can be taken away; eunuchs report to her
const island = (c: Ctx) => {
  const s = c.sec;
  const gone = ramp(c.abs, wf(266, "taken"), 1.6);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="ACCORDING TO STORIES TOLD LATER" o={ramp(c.abs, c.from + 0.3)} size={24} dark={false} />
      <Tag x={760} y={1035} text="HIS EUNUCHS REPORTED TO CIXI" o={ramp(c.abs, wf(266, "eunuchs"))} size={24} />
    </>}>
      <Sky />
      <Lake y={660} sec={s} h={520} />
      <path d="M 1000 700 Q 1400 600 1800 700 L 1800 760 Q 1400 800 1000 760 Z" fill="#9ccf7a" stroke={INK} strokeWidth={5} />
      <Pavilion x={1400} y={720} s={0.7} />
      <Fig x={1400} y={705} scale={0.3} {...look("guangxu")} holdR="none" pose="sit" mood="worried" />
      <rect x={-60} y={680} width={460} height={500} fill="#c9c2b0" stroke={INK} strokeWidth={5} />
      <Bridge x0={400} x1={1010} y={740} gone={gone} />
      {[0, 1].map((i) => <Fig key={i} x={lerp(900 - i * 120, 330 - i * 120, gone)} y={760} scale={0.36} outfit="peasant" coat="#6a5a3a" hair="queue" holdR="pole" rightArm={160} walk={s * 4 + i} facing={-1} />)}
      <Fig x={200} y={960} scale={0.56} {...look("eunuch")} facing={1} holdR="papers" rightArm={osc(s, 1.6, 50, 90)} mood="sly" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b267: the Pearl Consort locked away
const pearl = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[760, 600]} over={<Tag x={760} y={1035} text="THE PEARL CONSORT · LOCKED AWAY" o={ramp(c.abs, wf(267, "Pearl"))} size={26} />}>
      <Sky id="cxLab" />
      <PalaceWall y={300} h={560} />
      <rect x={600} y={540} width={320} height={320} fill="#5a3a2a" stroke={INK} strokeWidth={6} />
      <line x1={760} y1={540} x2={760} y2={860} stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={5}><rect x={735} y={680} width={50} height={44} rx={6} fill="#c9a24a" /><path d="M 745 680 Q 760 650 775 680" fill="none" /></g>
      <Paving y={860} />
      <Fig x={1180} y={1000} scale={0.66} {...look("zhenfei")} facing={-1} mood="worried" nod={osc(s, 3, 0, 12)} leftArm={osc(s, 3, 20, 40)} />
      {Array.from({ length: 4 }, (_, i) => {
        const u = (s * 0.15 + i / 4) % 1;
        return <ellipse key={i} cx={1000 + i * 120} cy={300 + u * 700} rx={10} ry={6} fill="#c98a3a" stroke={INK} strokeWidth={2} />;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b268: ten silent years on the island
const tenYears = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / Math.max(3, c.dur - 1));
  const year = 1898 + Math.round(k * 10);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text={`${year}`} size={40} />
      <Tag x={760} y={1035} text="AN EMPEROR IN NAME ONLY" o={ramp(c.abs, wf(268, "nominal"))} size={26} />
    </>}>
      <Sky id={k > 0.5 ? "cxDusk" : "cxDay"} />
      <Lake y={680} sec={s} h={500} />
      {[300, 500, 700, 1500, 1700].map((x) => <Lotus key={x} x={x} y={780 + (x % 3) * 30} s={0.9} />)}
      <Pavilion x={1000} y={720} s={0.95} />
      <Fig x={1000} y={700} scale={0.42} {...look("guangxu")} holdR="none" pose="sit" nod={10} mood="worried" />
      {k > 0.3 && k < 0.7 && Array.from({ length: 24 }, (_, i) => {
        const u = (s * 0.3 + i / 24) % 1;
        return <circle key={i} cx={(i * 87) % 1920} cy={u * 1080} r={4} fill="#fff" opacity={0.8} />;
      })}
    </Stage>
  );
};

export const p13: Shot[] = [
  { b: 249, kind: "draw", note: "Night of 18 September 1898, candlelight: Tan Sitong leans across the table to Yuan Shikai; three steps pop: 1 KILL RONGLU, 2 TROOPS TO BEIJING, 3 SURROUND THE SUMMER PALACE; …BY YUAN'S OWN ACCOUNT", draw: proposal, sfx: [[0.35, "card"], [0.5, "card"], [0.65, "card"]] },
  { b: 250, kind: "draw", note: "A balance: Guangxu, Kang and Liang on the light pan; Cixi, Ronglu and troops on the heavy pan, which sinks; Yuan strokes his chin", draw: odds },
  { b: 252, kind: "draw", note: "Tianjin: Yuan leans in and tells Ronglu, who reacts in anger; a New Army soldier on guard", draw: tells },
  { b: 253, kind: "close", note: "Host: historians still argue whether his betrayal started the crackdown or only made it harsher", heading: "HISTORIANS STILL ARGUE", mood: "smug" },
  { b: 254, kind: "draw", note: "21 September 1898: Cixi storms in and takes the throne; Guangxu kneels; guards stand by; BY LATER ACCOUNTS: A FURIOUS CONFRONTATION", draw: takesBack },
  { b: 257, kind: "text", note: "Candle card: September 1898 — six reformers executed at Caishikou; Tan Sitong refused to flee (told, not shown)", lines: ["September 1898", "Six reformers are executed at Caishikou", "Tan Sitong had refused to flee"] },
  escape,
  { b: 259, kind: "draw", note: "Reform decrees fly into a brazier; a conservative official tosses them; one sheet survives: UNIVERSITY; REPEALED OVERNIGHT", draw: repealed },
  { b: 260, kind: "close", note: "Host: and what did Cixi do with the emperor himself?", heading: "AND THE EMPEROR HIMSELF?", mood: "surprised" },
  { b: 261, kind: "draw", note: "Guangxu on a couch; a French legation doctor examines him; a eunuch holds the notice; THE COURT: \"GRAVELY ILL\"; a teenage prince pops up: HEIR APPARENT · 1900", draw: sickEmperor, sfx: [[0.85, "card"]] },
  { b: 263, kind: "draw", note: "Cixi faces a Western diplomat, Li Hongzhang and a southern governor, all shaking their heads; NOT ACCEPTED", draw: wall },
  { b: 264, kind: "close", note: "Host: so Cixi crafted a far more chilling prison", heading: "A MORE CHILLING PRISON", mood: "grumpy" },
  { b: 265, kind: "draw", note: "Parchment plan: the lakes west of the Forbidden City; the small island YINGTAI · 瀛台 highlighted; A SMALL ISLAND IN THE SOUTH LAKE; host", draw: yingtaiPlan },
  { b: 266, kind: "draw", note: "Yingtai: Guangxu sits in the island pavilion; workers carry off the bridge planks; a eunuch on shore takes notes; ACCORDING TO STORIES TOLD LATER; HIS EUNUCHS REPORTED TO CIXI", draw: island },
  { b: 267, kind: "draw", note: "A cold walled courtyard with a padlocked door; the Pearl Consort alone, leaves falling; THE PEARL CONSORT · LOCKED AWAY", draw: pearl },
  { b: 268, kind: "draw", note: "The island pavilion among lotus as the years count 1898 → 1908 (snow passes); Guangxu sits alone; AN EMPEROR IN NAME ONLY", draw: tenYears },
  { b: 269, kind: "close", note: "Host: her most complete victory at home — and the road to the worst disaster of her life", heading: "HER BIGGEST WIN, THE ROAD TO RUIN", mood: "smug" },
];

void React; void Memorials; void CJK;
