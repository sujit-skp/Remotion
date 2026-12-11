// Part 8 (17:30–20:00): b133 → b150 — the escape from Tianjin (car trunk, checkpoint, launch), Yingkou / Port Arthur, the
// proclamation of Manchukuo, the charter (no Qing, no throne — Chief Executive of a republic), the threat, the signature,
// the inauguration in Changchun; Geneva: China's appeal, collective security, the League's weakness, the Lytton
// Commission, too late. Host in about half the part.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import { CJK, Chip, Desk, Fig, INK, LeagueHall, Narrator, Stage, Tag, lerp, look, osc, popIn, ramp, wf } from "../draw";

const DISGUISED = { ...look("puyiCoat"), holdR: "none" as const, hat: "fieldcap" as const, coat: "#8a7a4a", hair: "none" as const };
const CHIEF = { ...look("puyiChief"), holdR: "none" as const };
const ITAGAKI = { ...look("itagaki"), holdR: "none" as const };
const LOYALIST = (c: string) => ({ outfit: "gown" as const, coat: c, trim: "#e9dcc0", hat: "skullcap" as const, hair: "queue" as const, beard: "goatee" as const, beardColor: "#8a8478", mood: "smug" as const });
const GENERAL_CN = (c: string) => ({ outfit: "uniform" as const, coat: c, trim: "#2a55b8", hat: "peaked" as const, hatColor: c, hatBand: "#2a55b8", hatStar: "#fbfaf6", beard: "moustache" as const, mood: "calm" as const });
const DELEGATE = (c: string, t: string, hair = "#5a4030") => ({ outfit: "suit" as const, coat: c, trim: t, hair: "western" as const, hairColor: hair, mood: "calm" as const });

/** a speech bubble */
const Bubble: React.FC<{ x: number; y: number; w: number; lines: string[]; tx: number; ty: number; o?: number; size?: number }> = ({ x, y, w, lines, tx, ty, o = 1, size = 34 }) => {
  if (o <= 0) return null;
  const h = lines.length * size * 1.25 + 40;
  return (
    <g opacity={o} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <path d={`M ${x + w * 0.35} ${y + h - 4} L ${tx} ${ty} L ${x + w * 0.55} ${y + h - 4} Z`} fill="#fbfaf6" />
      <rect x={x} y={y} width={w} height={h} rx={28} fill="#fbfaf6" />
      {lines.map((l, i) => <text key={i} x={x + w / 2} y={y + 20 + size * (i + 1) * 1.1} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={size} fill={INK} stroke="none">{l}</text>)}
    </g>
  );
};

/** 1930s sports car, side view, nose toward +x; wheels on y */
const Car: React.FC<{ x: number; y: number; s?: number; trunk?: number; sec?: number }> = ({ x, y, s = 1, trunk = 0, sec = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M -300 -60 L -300 -140 Q -260 -170 -180 -170 L -60 -170 Q 0 -240 100 -240 L 160 -240 Q 220 -170 300 -150 L 320 -60 Z" fill="#2a3a5a" />
    <path d="M -40 -170 Q 10 -228 96 -228 L 140 -228 L 180 -170 Z" fill="#9ac8e8" strokeWidth={4} />
    <g transform={`rotate(${-trunk * 60} -300 -140)`}>
      <path d="M -300 -140 Q -260 -170 -180 -170 L -180 -150 L -300 -120 Z" fill="#3a4a6a" />
    </g>
    {[-190, 200].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={-40} r={46} fill="#1d1d22" />
        <circle cx={cx} cy={-40} r={18} fill="#9aa0a6" strokeWidth={3} />
        <line x1={cx} y1={-40} x2={cx + Math.cos(sec * 8) * 40} y2={-40 + Math.sin(sec * 8) * 40} stroke="#9aa0a6" strokeWidth={4} />
      </g>
    ))}
    <circle cx={310} cy={-120} r={14} fill="#fff6c8" strokeWidth={3} />
  </g>
);

// ---------------------------------------------------------------- b133 (a): into the trunk, past the checkpoint
const escapeCar = (c: Ctx) => {
  const s = c.sec;
  const into = ramp(c.abs, c.from + 1.0, 2.2);
  const drive = ramp(c.abs, wf(133, "smuggled") - 0.6, 4.0);
  const carX = lerp(700, 2400, drive);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="TIANJIN · NIGHT OF 10 NOVEMBER 1931" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={150} text="DISGUISED IN A JAPANESE ARMY OVERCOAT AND CAP" o={ramp(c.abs, wf(133, "disguised"))} size={26} />
      <Tag x={760} y={1035} text="PAST THE CHINESE CHECKPOINTS" o={ramp(c.abs, wf(133, "checkpoints") - 0.3)} size={26} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkNight)" />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 211) % 1920} cy={(i * 97) % 380} r={2.5} fill="#fff" opacity={0.7} />)}
      <rect x={-40} y={420} width={2000} height={380} fill="#3a3448" />
      {[150, 560, 1520].map((x) => <rect key={x} x={x} y={460} width={300} height={340} fill="#4a4258" stroke={INK} strokeWidth={4} />)}
      <rect x={-40} y={800} width={2000} height={360} fill="#2a2a32" />
      {/* the checkpoint: a striped barrier and a guard */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={1660} y={760} width={30} height={120} fill="#5a5a64" />
        <g transform={`rotate(${drive > 0.45 ? -70 : 0} 1675 770)`}>
          <rect x={1300} y={756} width={380} height={26} fill="#fbfaf6" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={1320 + i * 90} y={756} width={40} height={26} fill={P.crimson} strokeWidth={0} />)}
        </g>
      </g>
      <Fig x={1780} y={960} scale={0.7} {...look("neSoldier")} holdR="lantern" rightArm={70} facing={-1} mood="calm" />
      <Car x={carX} y={950} s={0.9} trunk={1 - into * 0.98} sec={s * (drive > 0 ? 3 : 0)} />
      {into < 0.95 && (
        <Fig x={lerp(300, 520, into)} y={lerp(960, 860, into)} scale={0.78} {...DISGUISED} pose={into > 0.5 ? "kneel" : "stand"} lean={lerp(0, 40, into)} walk={into < 0.5 ? s * 4 : undefined} rightArm={80} leftArm={80} mood="worried" />
      )}
      <Fig x={lerp(140, carX - 560, drive)} y={970} scale={0.72} {...look("jpSoldier")} holdR="none" walk={s * 4} rightArm={60} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b133 (b): a darkened launch down the Hai River to a steamer
const launch = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / 7);
  return (
    <Stage c={c} z0={1} z1={1.05} over={<Tag x={960} y={150} text="DOWN THE HAI RIVER · TO A WAITING JAPANESE STEAMER" o={ramp(c.abs, c.from + 0.5)} size={26} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkNight)" />
      <rect x={-40} y={560} width={2000} height={600} fill="#1d2a4a" />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${(i * 140 + s * 60) % 2000 - 40} ${640 + (i % 5) * 90} q 20 -8 40 0`} fill="none" stroke="#3a4a7a" strokeWidth={4} />)}
      {/* steamer waiting downriver */}
      <g transform="translate(1560 640)" stroke={INK} strokeWidth={5}>
        <path d="M -260 0 L 260 0 L 300 -60 L -280 -60 Z" fill="#3a3a44" />
        <rect x={-160} y={-130} width={260} height={70} fill="#4a4a54" />
        <rect x={-40} y={-200} width={40} height={70} fill="#2a2a30" />
        {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-200 + i * 76} cy={-32} r={7} fill="#ffe7a0" strokeWidth={2} />)}
      </g>
      {/* the launch with its cargo */}
      <g transform={`translate(${lerp(200, 1100, k)} ${lerp(860, 720, k)}) scale(${lerp(1, 0.6, k)})`} stroke={INK} strokeWidth={6}>
        <path d="M -200 0 L 200 0 L 240 -50 L -220 -50 Z" fill="#4a3a2a" />
        <rect x={-60} y={-120} width={140} height={70} fill="#5a4a3a" />
        <path d={`M -220 -10 L -${400 + (s * 80) % 60} -10`} stroke="#5a6a9a" strokeWidth={10} opacity={0.7} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b135: 18 February 1932 — Manchukuo proclaimed
const proclaimed = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="18 FEBRUARY 1932" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="'THE STATE OF THE MANCHUS'" o={ramp(c.abs, wf(135, "literally"))} size={28} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#e8dcc0" />
      <g opacity={ramp(c.abs, wf(135, "Manchukuo") - 0.4)} stroke={INK} strokeWidth={6}>
        <rect x={420} y={120} width={900} height={220} rx={10} fill="#f2c41f" />
        {["#d1262c", "#2a55b8", "#fbfaf6", "#1a1a1a"].map((col, i) => <rect key={col} x={420} y={120 + i * 27.5} width={260} height={27.5} fill={col} strokeWidth={0} />)}
        <rect x={420} y={120} width={900} height={220} rx={10} fill="none" />
        <text x={1000} y={270} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={110} fill={INK} stroke="none">滿洲國</text>
      </g>
      <rect x={-40} y={820} width={2000} height={340} fill="#9a6a42" stroke={INK} strokeWidth={5} />
      <Desk x={870} y={880} w={900} />
      {[0, 1, 2, 3].map((i) => (
        <Fig key={i} x={540 + i * 220} y={810} scale={0.6} {...(i % 2 ? GENERAL_CN(["#5a6878", "#4a5868"][i >> 1]) : LOYALIST(["#6a5a8a", "#5a7a6a"][i >> 1]))} pose="sit" rightArm={osc(s, 1.6, 100, 140, i)} />
      ))}
      {[300, 1440].map((x, i) => <Fig key={x} x={x} y={980} scale={0.76} {...look("jpSoldier")} holdR="none" outfit="uniform" hat="peaked" hatColor="#8f8150" hatBand={P.crimson} beard="moustache" rightArm={i ? 20 : 95} facing={i ? -1 : 1} mood="smug" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b136–b138: the charter — no Qing, no throne
const charter = (c: Ctx) => {
  const s = c.sec;
  const xs: [string, number, number][] = [["QING DYNASTY", wf(137, "Qing"), 600], ["DRAGON THRONE", wf(138, "Dragon"), 1320]];
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={960} y={1035} text="ITAGAKI BRINGS THE FOUNDING CHARTER" o={ramp(c.abs, wf(136, "charter") - 0.4)} size={26} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#5a4a4a" />
      <rect x={-40} y={840} width={2000} height={320} fill="#7a4a32" stroke={INK} strokeWidth={5} />
      {xs.map(([t, at, x]) => {
        const k = popIn(c.abs, at);
        return k > 0 ? (
          <g key={t} transform={`translate(${x} 260) scale(${k})`}>
            <rect x={-280} y={-60} width={560} height={110} rx={14} fill={P.cream} stroke={INK} strokeWidth={5} />
            <text y={12} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill={INK}>{`NO ${t}`}</text>
            <line x1={-260} y1={-44} x2={260} y2={34} stroke={P.crimson} strokeWidth={9} />
          </g>
        ) : null;
      })}
      <Fig x={720} y={980} scale={0.95} {...CHIEF} holdR="papers" rightArm={osc(s, 2, 95, 110)} nod={10} mood={c.abs > wf(136, "horror") ? "surprised" : "calm"} />
      <Fig x={1240} y={980} scale={0.9} {...ITAGAKI} facing={-1} rightArm={c.abs < wf(136, "charter") + 0.6 ? 80 : 20} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b140: Puyi protests — "refuse, and you are an enemy"
const threat = (c: Ctx) => {
  const s = c.sec;
  const ultim = c.abs > wf(140, "refused") - 0.4;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      {!ultim && <Bubble x={260} y={180} w={520} lines={["'THIS IS NOT", "A THRONE!'"]} tx={560} ty={560} o={popIn(c.abs, c.from + 0.3)} />}
      {ultim && <Bubble x={920} y={170} w={800} lines={["'IF YOU REFUSE, THE ARMY", "WILL TREAT YOU AS AN ENEMY'"]} tx={1240} ty={560} o={popIn(c.abs, wf(140, "refused") - 0.4)} size={36} />}
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#5a4a4a" />
      <rect x={-40} y={840} width={2000} height={320} fill="#7a4a32" stroke={INK} strokeWidth={5} />
      <Fig x={620} y={980} scale={0.95} {...CHIEF} rightArm={osc(s, 0.6, 120, 160)} leftArm={osc(s, 0.6, 160, 120)} mood="angry" />
      <Fig x={1240} y={980} scale={0.92} {...ITAGAKI} facing={-1} lean={ultim ? 10 : 6} rightArm={ultim ? 92 : 14} mood={ultim ? "stern" : "calm"} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b141: backed into a corner, Puyi signs
const signs = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[860, 640]} over={<Tag x={1300} y={150} text="'ONLY A TEMPORARY STEPPING STONE'" o={ramp(c.abs, wf(141, "temporary") - 0.4)} size={28} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#5a4a4a" />
      <rect x={-40} y={840} width={2000} height={320} fill="#7a4a32" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={5}>
        <rect x={560} y={850} width={150} height={22} rx={5} fill="#6a4020" />
        <line x1={572} y1={872} x2={568} y2={960} strokeWidth={8} />
        <line x1={698} y1={872} x2={702} y2={960} strokeWidth={8} />
      </g>
      <Fig x={640} y={960} scale={0.9} {...CHIEF} holdR="brush" pose="sit" rightArm={osc(s, 0.7, 60, 80)} nod={12} mood="worried" />
      <g stroke={INK} strokeWidth={5}>
        <rect x={780} y={760} width={420} height={36} rx={6} fill="#8a5a2b" />
        <rect x={800} y={796} width={24} height={160} fill="#6a4020" />
        <rect x={1160} y={796} width={24} height={160} fill="#6a4020" />
        <rect x={840} y={726} width={160} height={40} fill="#fbf6e6" strokeWidth={3} />
      </g>
      <Fig x={1300} y={960} scale={0.9} {...ITAGAKI} facing={-1} lean={16} nod={-8} rightArm={60} mood="sly" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b142: inaugurated — Chief Executive, 9 March 1932
const inauguration = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[860, 600]} over={<>
      <Chip text="CHANGCHUN · 9 MARCH 1932" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="CHIEF EXECUTIVE OF MANCHUKUO" o={ramp(c.abs, wf(142, "Chief"))} size={28} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#d8ccb0" />
      {[300, 1400].map((x) => <rect key={x} x={x - 90} y={160} width={180} height={300} rx={8} fill="#bfe0f2" stroke={INK} strokeWidth={5} />)}
      <g stroke={INK} strokeWidth={6}>
        <rect x={620} y={180} width={480} height={150} fill="#f2c41f" />
        {["#d1262c", "#2a55b8", "#fbfaf6", "#1a1a1a"].map((col, i) => <rect key={col} x={620} y={180 + i * 18.75} width={150} height={18.75} fill={col} strokeWidth={0} />)}
        <rect x={620} y={180} width={480} height={150} fill="none" />
      </g>
      <rect x={-40} y={820} width={2000} height={340} fill="#8a6a4a" stroke={INK} strokeWidth={5} />
      <rect x={640} y={760} width={440} height={60} fill="#a8781e" stroke={INK} strokeWidth={5} />
      <Fig x={860} y={760} scale={0.86} {...CHIEF} rightArm={osc(s, 2.2, 20, 40)} mood="calm" />
      {[260, 440].map((x, i) => <Fig key={x} x={x} y={980} scale={0.66} {...LOYALIST(["#6a5a8a", "#5a7a6a"][i])} pose="kneel" lean={30} nod={16} facing={1} />)}
      {[1280, 1460].map((x) => <Fig key={x} x={x} y={980} scale={0.7} {...look("jpSoldier")} holdR="none" hat="peaked" hatColor="#8f8150" hatBand={P.crimson} rightArm={20} lean={6} facing={-1} mood="smug" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b144: China appeals to the League (Article 11)
const appeal = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="GENEVA · SEPTEMBER 1931" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="CHINA APPEALS UNDER ARTICLE 11" o={ramp(c.abs, wf(144, "appealed"))} size={28} />
    </>}>
      <LeagueHall />
      <Fig x={960} y={880} scale={0.82} {...DELEGATE("#24222a", P.crimson, "#1e1a17")} glasses holdR="papers" rightArm={osc(s, 1.6, 110, 140)} mood="worried" />
      <g stroke={INK} strokeWidth={6}>
        <rect x={860} y={740} width={200} height={160} fill="#7a4a26" />
        <rect x={840} y={720} width={240} height={30} fill="#8a5a2b" />
      </g>
      {[[300, "#4a3a5a", "#c8323a"], [520, "#2f4a3a", "#e8c040"], [1400, "#3a3a40", "#2a55b8"], [1620, "#5a4a3a", "#5a5a64"]].map(([x, co, t], i) => (
        <Fig key={i} x={x as number} y={980} scale={0.66} {...DELEGATE(co as string, t as string)} rightArm={osc(s, 2, 14, 30, i)} nod={6} facing={(x as number) < 960 ? 1 : -1} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b148: instead of acting, the League stalled
const stalled = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={960} y={150} text="THE LEAGUE STALLED" o={ramp(c.abs, c.from + 0.2)} size={32} />}>
      <LeagueHall />
      <Desk x={960} y={900} w={1200} />
      {[560, 820, 1080, 1340].map((x, i) => <Fig key={x} x={x} y={890} scale={0.6} {...DELEGATE(["#4a3a5a", "#2f4a3a", "#3a3a40", "#5a4a3a"][i], ["#c8323a", "#e8c040", "#2a55b8", "#5a5a64"][i])} pose="sit" nod={i % 2 ? 22 : 8} rightArm={i === 2 ? osc(s, 1.2, 130, 150) : 20} mood={i % 2 ? "calm" : "worried"} />)}
      <text x={870} y={600} fontFamily={TITLE} fontWeight={900} fontSize={34} fill="#5a5a64" opacity={osc(s, 1.4, 0.2, 0.9)}>z z z</text>
    </Stage>
  );
};

// ---------------------------------------------------------------- b149: the five-man Lytton Commission
const FlagMini: React.FC<{ x: number; y: number; kind: "uk" | "us" | "fr" | "de" | "it" }> = ({ x, y, kind }) => {
  const w = 96, h = 60;
  const bands = kind === "fr" ? ["#1f3a9a", "#fbfaf6", "#d1262c"] : kind === "it" ? ["#2f8a4a", "#fbfaf6", "#d1262c"] : null;
  return (
    <g stroke={INK} strokeWidth={3}>
      {bands && bands.map((col, i) => <rect key={col} x={x + (i * w) / 3} y={y} width={w / 3} height={h} fill={col} strokeWidth={0} />)}
      {kind === "de" && ["#1a1a1a", "#d1262c", "#f2c41f"].map((col, i) => <rect key={col} x={x} y={y + (i * h) / 3} width={w} height={h / 3} fill={col} strokeWidth={0} />)}
      {kind === "us" && (
        <g>
          {Array.from({ length: 7 }, (_, i) => <rect key={i} x={x} y={y + (i * 2 * h) / 13} width={w} height={h / 13} fill="#c8282e" strokeWidth={0} />)}
          <rect x={x} y={y} width={w * 0.42} height={(h * 7) / 13} fill="#1f3a8a" strokeWidth={0} />
        </g>
      )}
      {kind === "uk" && (
        <g strokeWidth={0}>
          <rect x={x} y={y} width={w} height={h} fill="#1f3a8a" />
          <path d={`M ${x} ${y} L ${x + w} ${y + h} M ${x + w} ${y} L ${x} ${y + h}`} stroke="#fbfaf6" strokeWidth={10} />
          <rect x={x + w / 2 - 9} y={y} width={18} height={h} fill="#fbfaf6" />
          <rect x={x} y={y + h / 2 - 9} width={w} height={18} fill="#fbfaf6" />
          <rect x={x + w / 2 - 5} y={y} width={10} height={h} fill="#d1262c" />
          <rect x={x} y={y + h / 2 - 5} width={w} height={10} fill="#d1262c" />
        </g>
      )}
      <rect x={x} y={y} width={w} height={h} fill="none" />
    </g>
  );
};
const commission = (c: Ctx) => {
  const s = c.sec;
  const members: ["uk" | "us" | "fr" | "de" | "it", number, string, string, string][] = [
    ["us", wf(149, "United"), "#3a3a40", "#2a55b8", "#6a5a4a"],
    ["fr", wf(149, "France"), "#2f3a4a", "#d1262c", "#2a201a"],
    ["uk", c.from + 0.6, "#2b2f3a", "#2a55b8", "#9a948a"],
    ["de", wf(149, "Germany"), "#3a3530", "#1a1a1a", "#c8904a"],
    ["it", wf(149, "Italy"), "#2f4a3a", "#2f8a4a", "#3a2a20"],
  ];
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="DECEMBER 1931 · THE LYTTON COMMISSION" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="LED BY VICTOR BULWER-LYTTON, 2ND EARL OF LYTTON" o={ramp(c.abs, wf(149, "Victor"))} size={24} />
    </>}>
      <LeagueHall />
      {members.map(([kind, at, co, t, hair], i) => {
        const k = ramp(c.abs, at - 0.3, 0.5);
        if (k <= 0) return null;
        const x = 360 + i * 300;
        return (
          <g key={kind} opacity={k}>
            <FlagMini x={x - 48} y={560} kind={kind} />
            {kind === "uk" ? (
              <Fig x={x} y={960} scale={0.82} {...look("lytton")} holdR="papers" rightArm={osc(s, 2, 95, 115)} />
            ) : (
              <Fig x={x} y={960} scale={0.74} {...DELEGATE(co, t, hair)} beard={i % 2 ? "moustache" : "none"} rightArm={osc(s, 2.2, 14, 30, i)} mood="calm" />
            )}
          </g>
        );
      })}
    </Stage>
  );
};

export const p8: Shot[] = [
  { b: 133, kind: "draw", note: "Night street in Tianjin: Puyi, disguised in a Japanese army coat and cap, climbs into a sports car's trunk; the car drives off past a striped checkpoint barrier", draw: escapeCar },
  { b: 133, at: wf(133, "boarded") - 0.3, kind: "draw", note: "A darkened launch slips down the Hai River toward a waiting steamer; DOWN THE HAI RIVER", draw: launch },
  {
    b: 134,
    kind: "terrain",
    note: "Map: Tianjin → by sea to Yingkou → escorted to Port Arthur; the dream begins to sour",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 119.5, lat: 39.4, dist: 2300, pitch: 74 },
      { at: 1, lon: 120.5, lat: 39.6, dist: 2100, pitch: 72 },
    ],
    host: "r",
    mood: "grumpy",
    date: "NOV 1931",
    layers: [
      { city: PL.tianjin, text: "TIANJIN", at: 0.02 },
      { route: [[117.7, 38.98], [119.0, 39.2], [120.6, 39.6], [121.9, 40.4], [122.23, 40.67]], color: P.gold, dur: 2.2, w: 9, at: 0.08 },
      { city: [122.23, 40.67], text: "YINGKOU", t: wf(134, "Yingkou") },
      { route: [[122.23, 40.67], [121.8, 39.9], [121.4, 39.2], [121.25, 38.8]], color: P.gold, dur: 1.4, w: 9, t: wf(134, "Port") },
      { city: [121.25, 38.8], text: "PORT ARTHUR", t: wf(134, "Port"), dx: 130, dy: 20 },
    ],
  },
  { b: 135, kind: "draw", note: "A committee of Chinese generals and Qing loyalists at a long table under a big 滿洲國 banner in Manchukuo's colours; Japanese officers stand behind; host explains", draw: proclaimed },
  { b: 136, kind: "draw", note: "Itagaki hands Puyi the charter; he reads in horror; NO QING DYNASTY / NO DRAGON THRONE cards slam in, crossed out", draw: charter, sfx: [[0.5, "card"], [0.7, "card"]] },
  { b: 139, kind: "card", note: "Host card: the charter made him Zhizheng — Chief Executive of a republic, era name Datong ('Great Unity')", title: "THE CHARTER SAID", host: "r", mood: "smug", body: { quote: "Zhizheng: 'Chief Executive' — of a republic", who: "era name Datong · 'Great Unity'" } },
  { b: 140, kind: "draw", note: "Puyi protests, arms up ('THIS IS NOT A THRONE!'); Itagaki, polite and immovable: 'IF YOU REFUSE, THE ARMY WILL TREAT YOU AS AN ENEMY'", draw: threat },
  { b: 141, kind: "draw", note: "Puyi signs at a small desk with a brush; Itagaki leans in and whispers; 'ONLY A TEMPORARY STEPPING STONE'", draw: signs },
  { b: 142, kind: "draw", note: "Changchun, 9 March 1932: Puyi in a morning coat on a dais under the new flag; loyalists bow, Japanese officers watch; CHIEF EXECUTIVE; host explains", draw: inauguration },
  { b: 143, kind: "close", note: "Host: the international community was finally moving — at glacial speed", heading: "THE WORLD MOVES… AT GLACIAL SPEED", mood: "smug" },
  { b: 144, kind: "draw", note: "Geneva: China's delegate speaks at the League podium with papers; delegates listen; CHINA APPEALS UNDER ARTICLE 11", draw: appeal },
  { b: 145, kind: "card", note: "Host card: the League (1920) rested on one promise — collective security", title: "THE LEAGUE OF NATIONS · 1920", host: "r", mood: "happy", body: { num: "Collective security", caption: "if one nation attacks another, the world stands together to stop it" } },
  { b: 147, kind: "card", note: "Host card: but the League had no army, no United States, and Britain and France had no appetite", title: "BUT…", host: "r", mood: "grumpy", body: { icons: [["shield", "no army"], ["eagle", "no United States"], ["coin", "Britain + France: no appetite"]] } },
  { b: 148, kind: "draw", note: "League delegates doze and fidget at a long desk; THE LEAGUE STALLED", draw: stalled },
  { b: 149, kind: "draw", note: "The five Lytton commissioners step forward one by one under their flags (UK, US, France, Germany, Italy); LED BY VICTOR BULWER-LYTTON", draw: commission },
  { b: 150, kind: "card", note: "Host card timeline: Sept 1931 Mukden → Feb 1932 Manchukuo proclaimed → Apr 1932 the commission finally arrives", title: "TOO LATE", host: "r", mood: "grumpy", body: { timeline: [["SEPT 1931", "Mukden Incident"], ["FEB 1932", "Manchukuo proclaimed"], ["APR 1932", "Lytton arrives"]] } },
];
