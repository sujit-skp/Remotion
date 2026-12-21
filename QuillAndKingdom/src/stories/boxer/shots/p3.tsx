// Part 3 (5:00–7:30): railways and wires as wounds, the mission stations and the courts, outlaws in the churches,
// "ermaozi", the dry timber yard (b42–b62) + chapter 3 "Spirit boxing" opens: the name (b63–b65).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import {
  Altar, Chapel, Chip, Cloud, Cracks, Desk, Edict, Fig, Flames, Interior, Memorials, MudHouse, Narrator, Paving, Pole, Sky, Stage,
  Tag, Track, Well, INK, CJK, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b43: a survey team and tracks through graves
const graves = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.16} z1={1.22} focus={[860, 960]} over={<Tag x={960} y={150} text="THROUGH FIELDS AND ANCESTRAL GRAVES · FENG SHUI" o={ramp(c.abs, wf(43, "graves") - 0.3)} size={24} />}>
      <Sky id="cxDusk" />
      <circle cx={1500} cy={560} r={70} fill="#fff2c0" opacity={0.9} />
      <path d="M -60 770 Q 300 600 700 740 Q 1100 620 1500 730 Q 1800 650 1980 720 L 1980 780 L -60 780 Z" fill="#9aa86a" stroke={INK} strokeWidth={4} />
      <rect x={-60} y={760} width={2040} height={400} fill="#b9c77a" stroke={INK} strokeWidth={5} />
      {[[300, 860], [560, 880], [1450, 870]].map(([x, y], i) => (
        <g key={i} stroke={INK} strokeWidth={4}>
          <path d={`M ${x - 90} ${y} Q ${x} ${y - 90} ${x + 90} ${y} Z`} fill="#9aaa6a" />
          <rect x={x - 14} y={y - 100} width={28} height={50} fill="#d8d0bf" />
        </g>
      ))}
      <Track y={900} x0={700} x1={1980} />
      <g transform="translate(1000 940)" stroke={INK} strokeWidth={5}>
        <line x1={0} y1={0} x2={-40} y2={-150} />
        <line x1={0} y1={0} x2={40} y2={-150} />
        <line x1={0} y1={0} x2={0} y2={-150} />
        <rect x={-30} y={-190} width={70} height={40} fill="#c9a24a" />
      </g>
      <Fig x={1120} y={1010} scale={0.52} {...look("diplomat")} facing={-1} holdR="papers" rightArm={osc(s, 1.6, 50, 80)} />
      <Fig x={lerp(160, 420, Math.min(1, s / 4))} y={1010} scale={0.52} {...look("farmer")} walk={s < 4 ? s * 5 : undefined} rightArm={s < 4 ? 20 : osc(s, 0.8, 110, 150)} mood="angry" />
      <Fig x={600} y={1020} scale={0.5} {...look("farmWife")} leftArm={osc(s, 1.1, 90, 130)} mood="angry" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b44: humming wires; teahouse rumours
const teahouse = (c: Ctx) => {
  const s = c.sec;
  const hum = 6 * Math.sin(s * 9);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Tag x={760} y={140} text="RUMOUR: THE WIRES BLOCK THE RAIN CLOUDS" o={ramp(c.abs, wf(44, "rumors") - 0.3)} size={28} />}>
      <Sky id="cxDay" />
      {[1200, 1400, 1600, 1800].map((x) => <Cloud key={x} x={x} y={260 + (x % 3) * 20} s={0.7} c="#c9ced6" />)}
      {[1100, 1500, 1900].map((x) => <Pole key={x} x={x} y={820} s={0.8} />)}
      <path d={`M 1000 497 Q 1300 ${520 + hum} 1500 497 Q 1700 ${520 - hum} 1900 497`} fill="none" stroke="#3a3a3a" strokeWidth={4} />
      <rect x={-60} y={820} width={2040} height={360} fill="#d9c9a0" stroke={INK} strokeWidth={5} />
      <g transform="translate(450 840)" stroke={INK} strokeWidth={5}>
        <rect x={-380} y={-360} width={760} height={360} fill="#c9a777" />
        <path d="M -420 -350 Q 0 -440 420 -350 L 400 -380 Q 0 -470 -400 -380 Z" fill="#7a3a2a" />
        <rect x={-260} y={-300} width={520} height={60} fill="#f6d65a" />
        <text x={0} y={-256} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={42} fill="#7a2a1e" stroke="none">茶館</text>
        <rect x={-200} y={-150} width={400} height={30} fill="#8a5a2b" />
        <line x1={-180} y1={-120} x2={-180} y2={0} />
        <line x1={180} y1={-120} x2={180} y2={0} />
      </g>
      <Fig x={250} y={1010} scale={0.52} {...look("farmer")} holdR="none" rightArm={osc(s, 0.9, 90, 130)} mood="worried" />
      <Fig x={460} y={1010} scale={0.52} {...look("boatman")} holdR="none" facing={-1} leftArm={osc(s, 1.3, 30, 60)} nod={8} />
      <Fig x={680} y={1010} scale={0.52} {...look("farmWife")} facing={-1} leftArm={osc(s, 1.6, 100, 140)} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b45–b46: the mission station; the treaty rights
const mission = (c: Ctx) => {
  const s = c.sec;
  const items: [string, string][] = [["travel", "TRAVEL INLAND"], ["acquire", "ACQUIRE LAND"], ["churches", "BUILD CHURCHES"]];
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[900, 640]} over={<>
      <Chip text="THE MISSION STATIONS" o={ramp(c.abs, c.from + 0.3)} />
      {items.map(([w, label], i) => {
        const k = popIn(c.abs, wf(46, w));
        return k > 0 ? (
          <g key={w} transform={`translate(${1500} ${260 + i * 110}) scale(${k})`}>
            <rect x={-230} y={-40} width={460} height={76} rx={12} fill={P.cream} stroke={INK} strokeWidth={4} />
            <text x={0} y={12} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={32} fill={INK}>{label}</text>
          </g>
        ) : null;
      })}
      <Tag x={1500} y={150} text="UNEQUAL TREATIES" o={ramp(c.abs, wf(46, "unequal") - 0.2)} size={30} />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={300} y={160} />
      <Chapel x={640} y={880} s={1.05} />
      <MudHouse x={1100} y={880} s={0.7} />
      <Paving y={880} c="#d6cbb4" />
      <Fig x={360} y={1010} scale={0.55} {...look("priest")} rightArm={osc(s, 1.6, 40, 80)} />
      <Fig x={900} y={1010} scale={0.5} {...look("convert")} facing={-1} rightArm={osc(s, 1.8, 30, 60)} />
      <Fig x={lerp(1300, 1050, Math.min(1, s / 5))} y={1020} scale={0.48} {...look("convertW")} facing={-1} walk={s < 5 ? s * 5 : undefined} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b48: an umbrella of protection over the converts
const umbrella = (c: Ctx) => {
  const s = c.sec;
  const open = ramp(c.abs, wf(48, "umbrella") - 0.3, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 640]} over={<Tag x={760} y={140} text="AN UMBRELLA OF PROTECTION" o={ramp(c.abs, wf(48, "umbrella"))} size={30} />}>
      <Sky id="cxDay" />
      <Paving y={880} c="#d6cbb4" />
      <g transform={`translate(760 460) scale(${0.3 + 0.7 * open} 1)`} stroke={INK} strokeWidth={6}>
        <path d="M -460 120 Q -440 -160 0 -170 Q 440 -160 460 120 Q 380 80 300 120 Q 230 80 150 120 Q 75 80 0 120 Q -75 80 -150 120 Q -230 80 -300 120 Q -380 80 -460 120 Z" fill="#2a3a7a" />
        {[-300, -150, 0, 150, 300].map((x) => <line key={x} x1={0} y1={-170} x2={x} y2={110} stroke="#4a5a9a" strokeWidth={4} />)}
      </g>
      <line x1={760} y1={290} x2={760} y2={760} stroke={INK} strokeWidth={9} />
      <Fig x={760} y={1000} scale={0.58} {...look("priest")} rightArm={155} holdR="none" />
      <Fig x={520} y={1010} scale={0.5} {...look("convert")} rightArm={osc(s, 1.6, 20, 50)} mood="happy" />
      <Fig x={1000} y={1010} scale={0.5} {...look("convertW")} facing={-1} leftArm={osc(s, 1.6, 20, 50)} mood="happy" />
      <Fig x={1480} y={1010} scale={0.52} {...look("magistrate")} facing={-1} rightArm={osc(s, 1.4, 60, 90)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b49–b50: a market-town dispute
const dispute = (c: Ctx) => {
  const s = c.sec;
  const items: [string, string][] = [["water", "WATER RIGHTS"], ["debt", "AN UNPAID DEBT"], ["festival", "A TEMPLE FESTIVAL"]];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 700]} over={<>
      <Chip text="A SHANDONG MARKET TOWN" o={ramp(c.abs, c.from + 0.3)} />
      {items.map(([w, label], i) => {
        const k = popIn(c.abs, wf(50, w));
        return k > 0 ? <Tag key={w} x={420 + i * 560} y={150} text={label} o={Math.min(1, k)} size={28} dark={i % 2 === 1} /> : null;
      })}
    </>}>
      <Sky id="cxDusk" />
      <MudHouse x={260} y={820} s={0.8} />
      <MudHouse x={1650} y={820} s={0.8} c="#bf9a6a" />
      <Paving y={820} c="#cfc2a4" />
      <Well x={960} y={940} s={0.8} />
      <Fig x={720} y={1010} scale={0.56} {...look("farmer")} holdR="none" rightArm={osc(s, 0.7, 90, 140)} mood="angry" lean={8} />
      <Fig x={1200} y={1010} scale={0.56} {...look("convert")} facing={-1} holdR="none" leftArm={osc(s, 0.8, 80, 130)} mood="angry" lean={6} />
      <Fig x={480} y={1020} scale={0.5} {...look("farmWife")} leftArm={osc(s, 1.4, 30, 70)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b51: the festival levy refused
const levy = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Tag x={760} y={1035} text="CONVERTS REFUSED THE VILLAGE FESTIVAL LEVY" o={ramp(c.abs, wf(51, "refused") - 0.3)} size={24} />}>
      <Sky id="cxDusk" />
      <g transform="translate(1350 860)" stroke={INK} strokeWidth={5}>
        <rect x={-340} y={-80} width={680} height={80} fill="#7a3a22" />
        <rect x={-300} y={-420} width={40} height={340} fill="#c0392b" />
        <rect x={260} y={-420} width={40} height={340} fill="#c0392b" />
        <path d="M -360 -420 Q 0 -500 360 -420 L 340 -450 Q 0 -540 -340 -450 Z" fill="#f2b632" />
        <rect x={-260} y={-400} width={520} height={50} fill="#c0392b" />
      </g>
      <Fig x={1250} y={780} scale={0.42} {...look("master")} holdR="sword" rightArm={osc(s, 1.2, 80, 140)} />
      <Fig x={1450} y={780} scale={0.42} {...look("redLantern")} holdR="none" leftArm={osc(s, 1.4, 90, 150)} />
      <Paving y={860} c="#cfc2a4" />
      <g transform="translate(700 960)" stroke={INK} strokeWidth={5}>
        <rect x={-60} y={-70} width={120} height={70} fill="#8a5a2b" />
        <rect x={-20} y={-80} width={40} height={10} fill="#3a2a1e" />
      </g>
      <Fig x={540} y={1010} scale={0.54} {...look("magistrate")} hat="skullcap" holdR="none" rightArm={osc(s, 1.2, 60, 90)} />
      <Fig x={880} y={1010} scale={0.54} {...look("convert")} facing={-1} holdR="book" rightArm={osc(s, 1.2, 30, 50)} leftArm={osc(s, 0.6, 60, 100)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b52–b53: the magistrate's court; the priest steps in
const court = (c: Ctx, caved: boolean) => {
  const s = c.sec;
  const b = caved ? 53 : 52;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      {!caved && <Chip text="THE COUNTY COURT" o={ramp(c.abs, c.from + 0.3)} />}
      {!caved && (() => {
        const k = popIn(c.abs, wf(52, "consul"));
        return k > 0 ? (
          <g transform={`translate(1560 200) scale(${k})`}>
            <rect x={-200} y={-60} width={400} height={110} rx={14} fill={P.cream} stroke={INK} strokeWidth={5} />
            <text x={0} y={14} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill={P.crimson}>"MY CONSUL…"</text>
          </g>
        ) : null;
      })()}
      {caved && <Tag x={760} y={1035} text="OFFICIALS OFTEN CAVED" o={ramp(c.abs, wf(b, "caved") - 0.4)} size={30} />}
    </>}>
      <Interior lamp={false} />
      <Desk x={960} y={760} w={520} />
      <Memorials x={820} y={700} n={3} />
      <Fig x={960} y={720} scale={0.5} {...look("magistrate")} rightArm={caved ? osc(s, 1.6, 40, 60) : osc(s, 1.2, 60, 100)} lean={caved ? 10 : 0} mood={caved ? "worried" : "stern"} />
      <Fig x={560} y={1010} scale={0.54} {...look("farmer")} pose="kneel" holdR="none" rightArm={osc(s, 1.5, 60, 100)} mood={caved ? "angry" : "worried"} />
      <Fig x={1240} y={1010} scale={0.52} {...look("convert")} facing={-1} />
      <Fig x={lerp(1800, 1450, Math.min(1, s / 3))} y={1010} scale={0.56} {...look("priest")} facing={-1} walk={s < 3 && !caved ? s * 5 : undefined} rightArm={caved ? 40 : osc(s, 1, 90, 130)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b54–b55: outlaws join the church line
const outlaws = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 640]} over={<Tag x={760} y={1035} text="SOME OUTLAWS JOINED FOR THE PROTECTION" o={ramp(c.abs, wf(55, "joined") - 0.3)} size={26} />}>
      <Sky id="cxDay" />
      <Chapel x={420} y={880} s={1.0} />
      <Paving y={880} c="#d6cbb4" />
      <Fig x={640} y={1010} scale={0.54} {...look("priest")} facing={1} holdR="book" rightArm={osc(s, 1.8, 50, 80)} />
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={lerp(1900, 860 + i * 190, Math.min(1, Math.max(0, s - i * 0.6) / 4))} y={1010} scale={0.52} {...look("boxerSpear")} hat="none" holdR={i === 1 ? "sword" : "none"} rightArm={i === 1 ? 20 : 10} facing={-1} mood="sly" walk={s - i * 0.6 < 4 ? s * 5 : undefined} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b56: "a foreign protection racket" — villagers glare
const racket = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<>
      <Tag x={760} y={140} text="TO MANY PEASANTS: A FOREIGN PROTECTION RACKET" o={ramp(c.abs, wf(56, "racket") - 0.3)} size={26} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <Sky id="cxDusk" />
      <MudHouse x={300} y={840} s={0.8} />
      <MudHouse x={1300} y={840} s={0.75} c="#bf9a6a" />
      <Paving y={840} c="#cfc2a4" />
      <Fig x={lerp(200, 900, c.t)} y={1000} scale={0.52} {...look("priest")} walk={s * 5} />
      <Fig x={lerp(80, 760, c.t)} y={1010} scale={0.48} {...look("convert")} walk={s * 5} />
      <Fig x={1240} y={1010} scale={0.52} {...look("farmer")} facing={-1} rightArm={osc(s, 1.2, 40, 70)} mood="angry" />
      <Fig x={1440} y={1010} scale={0.5} {...look("farmWife")} facing={-1} leftArm={osc(s, 1.4, 30, 60)} mood="angry" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b57–b61: a dry timber yard: five logs, one spark
const LOGS: [number, string, string][] = [[58, "drowned", "THE RIVER DROWNED THE FIELDS"], [59, "withheld", "THE SKY WITHHELD THE RAIN"], [60, "cutting", "FOREIGN STEEL CUT THE LAND"], [61, "rigged", "THE COURTS SEEMED RIGGED"], [61, "paralyzed", "BEIJING SEEMED PARALYZED"]];
const timber = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[860, 620]} over={<Chip text="NORTHWESTERN SHANDONG · 1899" o={ramp(c.abs, c.from + 0.3)} />}>
      <Sky id="cxSmoke" />
      <Cracks y={900} />
      {LOGS.map(([b, w, label], i) => {
        const k = ramp(c.abs, wf(b, w) - 0.4, 0.5);
        const y = 860 - i * 112;
        return k > 0 ? (
          <g key={label} transform={`translate(${860 + (i % 2) * 30} ${y + (1 - k) * -200})`} opacity={k} stroke={INK} strokeWidth={5}>
            <rect x={-480} y={-50} width={960} height={100} rx={50} fill={i % 2 ? "#a8784a" : "#b8885a"} />
            <ellipse cx={480} cy={0} rx={30} ry={50} fill="#e8c890" />
            <text x={-10} y={14} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill="#fbf1d8" stroke="none">{label}</text>
          </g>
        ) : null;
      })}
      {ramp(c.abs, wf(57, "spark"), 0.3) > 0 && <g opacity={0.6 + 0.4 * Math.sin(s * 12)}><circle cx={1500} cy={280} r={22} fill="#ffe27a" stroke={INK} strokeWidth={4} /><circle cx={1500} cy={280} r={50} fill="url(#cxGlow)" /></g>}
      <Fig x={1640} y={1010} scale={0.5} {...look("farmer")} facing={-1} rightArm={osc(s, 1.4, 30, 60)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b62: someone steps into the courtyard with a ritual
const newRitual = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, Math.max(0, (c.abs - wf(62, "steps")) / 2.5));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 700]} over={<Narrator c={c} mood="smug" />}>
      <Sky id="cxDusk" />
      <MudHouse x={240} y={840} s={0.8} />
      <Paving y={840} c="#cfc2a4" />
      <Altar x={1000} y={960} s={0.85 * Math.max(0.01, ramp(c.abs, wf(62, "ritual") - 0.5, 0.5))} sec={s} />
      <Fig x={lerp(1900, 1300, k)} y={1010} scale={0.58} {...look("master")} facing={-1} walk={k > 0 && k < 1 ? s * 5 : undefined} rightArm={k >= 1 ? osc(s, 1.2, 100, 150) : 60} />
      <Fig x={480} y={1010} scale={0.5} {...look("boxerYoung")} hat="none" holdR="none" rightArm={osc(s, 1.6, 20, 50)} mood="worried" />
      <Fig x={680} y={1010} scale={0.5} {...look("farmer")} holdR="none" rightArm={osc(s, 1.9, 20, 40)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b63–b64: "Boxers" — a foreign nickname (chapter 3 opens)
const nickname = (c: Ctx) => {
  const s = c.sec;
  const cross = ramp(c.abs, wf(63, "Boxers") + 0.2, 0.4);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      {(() => {
        const k = popIn(c.abs, c.from + 0.2);
        return k > 0 ? (
          <g transform={`translate(1460 210) scale(${k})`}>
            <rect x={-260} y={-70} width={520} height={130} rx={14} fill={P.cream} stroke={INK} strokeWidth={5} />
            <text x={0} y={22} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={64} fill={INK}>"BOXERS"</text>
            <line x1={-220} y1={-40} x2={220} y2={40} stroke={P.crimson} strokeWidth={14} opacity={cross} strokeLinecap="round" />
          </g>
        ) : null;
      })()}
      <Tag x={1460} y={340} text="A FOREIGN NICKNAME" o={ramp(c.abs, wf(64, "foreign") - 0.3)} size={26} />
    </>}>
      <Sky id="cxDay" />
      <MudHouse x={1500} y={820} s={0.8} />
      <Paving y={820} c="#cfc2a4" />
      <Fig x={420} y={1000} scale={0.56} {...look("boxerYoung")} holdR="none" rightArm={osc(s, 0.7, 60, 170)} leftArm={osc(s, 0.7, 170, 60)} lean={osc(s, 0.7, -4, 8)} />
      <Fig x={640} y={1000} scale={0.56} {...look("boxer")} holdR="none" rightArm={osc(s, 0.8, 170, 70)} leftArm={osc(s, 0.8, 60, 170)} />
      <Fig x={1160} y={1010} scale={0.54} {...look("priest")} facing={-1} holdR="papers" rightArm={osc(s, 1.6, 50, 80)} />
      <Fig x={1340} y={1010} scale={0.52} {...look("diplomat")} facing={-1} rightArm={osc(s, 2, 30, 60)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b65: their own name: 義和拳 → 義和團
const NamePlate: React.FC<{ x: number; k: number; cn: string; py: string; en: string }> = ({ x, k, cn, py, en }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} 470) scale(${k})`}>
      <rect x={-330} y={-250} width={660} height={480} rx={18} fill="#f7ecc8" stroke={INK} strokeWidth={6} />
      <rect x={-330} y={-250} width={660} height={70} rx={18} fill={P.crimson} stroke={INK} strokeWidth={6} />
      <text y={-202} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill="#fff">{py}</text>
      <text y={20} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={150} fill={INK}>{cn}</text>
      <text y={150} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill="#6b5536">{en}</text>
    </g>
  );
const ownName = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.03} over={<Narrator c={c} mood="happy" />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill={P.parch} />
    <NamePlate x={480} k={popIn(c.abs, wf(65, "Yihequan") - 0.2)} cn="義和拳" py="YIHEQUAN" en="FISTS OF RIGHTEOUS HARMONY" />
    {ramp(c.abs, wf(65, "later"), 0.4) > 0 && <path d="M 850 470 L 960 470 L 940 440 M 960 470 L 940 500" fill="none" stroke={P.gold} strokeWidth={14} strokeLinecap="round" opacity={ramp(c.abs, wf(65, "later"), 0.4)} />}
    <NamePlate x={1330} k={popIn(c.abs, wf(65, "Yihetuan") - 0.2)} cn="義和團" py="YIHETUAN" en="MILITIA UNITED IN RIGHTEOUSNESS" />
  </Stage>
);

// ---------------------------------------------------------------- the shot list (Part 3)
export const p3: Shot[] = [
  { b: 42, kind: "close", note: "Host: to a hungry villager, they were open wounds", heading: "TO VILLAGERS: OPEN WOUNDS", mood: "grumpy" },
  { b: 43, kind: "draw", note: "A surveyor's tripod and new track beside grave mounds in the fields; villagers protest; THROUGH FIELDS AND ANCESTRAL GRAVES · FENG SHUI", draw: graves },
  { b: 44, kind: "draw", note: "Telegraph wires hum over a teahouse (茶館); grey clouds hang beyond; villagers whisper; RUMOUR: THE WIRES BLOCK THE RAIN CLOUDS", draw: teahouse },
  { b: 45, kind: "draw", note: "A mission chapel in a village; priest and converts; UNEQUAL TREATIES: TRAVEL INLAND · ACQUIRE LAND · BUILD CHURCHES", draw: mission, sfx: [[0.45, "card"], [0.6, "card"], [0.75, "card"]] },
  { b: 47, kind: "card", note: "Host card: missionaries answered to their consuls, not to Chinese magistrates", title: "WHO JUDGED THEM?", host: "r", mood: "grumpy", body: { vs: [{ h: "MISSIONARIES", lines: ["answered to", "their own consuls"], c: "#2a3a7a" }, { h: "CHINESE MAGISTRATES", lines: ["could not", "judge them"], c: "#b8322a" }] } },
  { b: 48, kind: "draw", note: "A priest holds a giant umbrella open over two converts; a magistrate looks on; AN UMBRELLA OF PROTECTION", draw: umbrella },
  { b: 49, kind: "draw", note: "A market town: two men argue at a well, a woman worries; WATER RIGHTS · AN UNPAID DEBT · A TEMPLE FESTIVAL", draw: dispute, sfx: [[0.4, "card"], [0.6, "card"], [0.8, "card"]] },
  { b: 51, kind: "draw", note: "A temple opera stage at a festival; a collector with the levy box; a convert holds his Bible and shakes his head; CONVERTS REFUSED THE VILLAGE FESTIVAL LEVY", draw: levy },
  { b: 52, kind: "draw", note: "The county court: magistrate at his desk, a villager kneels, a convert stands; a European priest walks in and argues; \"MY CONSUL…\"", draw: (c) => court(c, false) },
  { b: 53, kind: "draw", note: "Same court: the magistrate bows his head to the priest; OFFICIALS OFTEN CAVED", draw: (c) => court(c, true) },
  { b: 54, kind: "draw", note: "Three outlaws with a sword walk up to a chapel where a priest welcomes them; SOME OUTLAWS JOINED FOR THE PROTECTION", draw: outlaws },
  { b: 56, kind: "draw", note: "A priest and a convert walk past glaring villagers; host; TO MANY PEASANTS: A FOREIGN PROTECTION RACKET", draw: racket },
  { b: 56, w: 22, kind: "card", note: "Host card: the insult 'ermaozi' — the secondary hairy ones", title: "A BITTER NICKNAME", host: "r", mood: "grumpy", body: { quote: "Ermaozi — “secondary hairy ones”", who: "Boxer-era insult for Chinese converts" } },
  { b: 57, kind: "draw", note: "A dry timber yard: five logs stack one by one — RIVER DROWNED THE FIELDS · SKY WITHHELD THE RAIN · FOREIGN STEEL · COURTS RIGGED · BEIJING PARALYZED — a spark glows", draw: timber, sfx: [[0.3, "card"], [0.45, "card"], [0.6, "card"], [0.75, "card"], [0.85, "card"]] },
  { b: 62, kind: "draw", note: "Dusk courtyard: a wandering master walks in and an altar appears; villagers watch; host", draw: newRitual },
  { b: 63, kind: "draw", note: "Chapter 3 opens: boys practise martial arts in a courtyard; a priest and a diplomat watch and take notes; \"BOXERS\" crossed out · A FOREIGN NICKNAME", draw: nickname },
  { b: 65, kind: "draw", note: "Two name plates: 義和拳 YIHEQUAN · FISTS OF RIGHTEOUS HARMONY → 義和團 YIHETUAN · MILITIA UNITED IN RIGHTEOUSNESS; host", draw: ownName, sfx: [[0.1, "card"], [0.7, "card"]] },
];

void Edict; void Flames; void Well;
