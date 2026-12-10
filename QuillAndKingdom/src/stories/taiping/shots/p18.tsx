// Part 18 (42:30–45:00): chapter 5 end — Gordon's steamers and the delta cities, the Suzhou betrayal, the real noose
// upstream (Anqing, Chen Yucheng), Nanjing encircled — and chapter 6 "The fall of Heaven": the starving capital, Li
// Xiucheng begs Hong to break out (beats 322–339). Killings told, not shown.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  CJK, Chip, CityWall, Desk, Fig, Flames, INK, Panel, Ship, Stage, Stamp, Tag, hand, lerp, look, osc, ramp, wf, Seat,
} from "../draw";

const KING = { ...look("hongKing"), holdL: "none" as const, holdR: "none" as const };
const GORDON = look("gordon");
const LIHZ = look("lihz");
const LI = look("li");
const CHEN = look("chen");
const GQ = look("guoquan");
const XIANG = (i: number) => ({ ...look("xiangSoldier"), coat: i % 2 ? "#2f63b0" : "#3a70c0" });
const PRINCE = (i: number) => ({ ...look("rengan"), coat: ["#b8322b", "#2f9a57", "#6b3f95", "#9a7a34"][i % 4], hatColor: ["#b8322b", "#2f9a57", "#6b3f95", "#9a7a34"][i % 4], badge: "王", holdR: "none" as const });
const TPV = (i: number) => ({ ...look("tpSoldier"), coat: i % 3 === 2 ? "#c8982a" : "#d8a83a" });
const CIV = (i: number) => ({ ...look("farmer"), hair: "long" as const, hat: "redwrap" as const, coat: ["#5b6f93", "#8a6a4a", "#5a8a6a", "#7a5a6a"][i % 4] });
const p = (lon: number, lat: number) => [lon, lat] as [number, number];
const ring = (c: [number, number], r: number): [number, number][] => Array.from({ length: 25 }, (_, i) => [c[0] + r * 1.15 * Math.cos((i / 24) * 2 * Math.PI), c[1] + r * Math.sin((i / 24) * 2 * Math.PI)] as [number, number]);

// ---------------------------------------------------------------- b322a: the steamer Hyson and the siege guns
const hyson = (c: Ctx) => {
  const s = c.sec;
  const boom = (t: number) => Math.max(0, 1 - Math.abs(((s + t) % 1.6) - 0.2) * 5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Tag x={500} y={150} text="SHALLOW-DRAFT ARMED STEAMERS — LIKE THE HYSON" o={ramp(c.abs, wf(322, "Hyson"))} size={24} />
      <Tag x={1400} y={1030} text="HEAVY SIEGE GUNS ON THE WALLS" o={ramp(c.abs, wf(322, "siege"))} />
    </>}>
      <rect width={1920} height={1080} fill="#b8c8d0" />
      <rect x={900} y={260} width={1040} height={480} fill="#8f949c" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 11 }, (_, i) => <rect key={i} x={900 + i * 96} y={230} width={60} height={32} fill="#9aa0a8" stroke={INK} strokeWidth={4} />)}
      <path d={`M 1300 260 L 1340 ${lerp(260, 420, ramp(c.abs, wf(322, "hammered"), 3))} L 1420 260 Z`} fill="#b8c8d0" stroke={INK} strokeWidth={5} />
      <rect x={-20} y={740} width={1960} height={340} fill="#4f8fbd" stroke={INK} strokeWidth={5} />
      {/* the paddle steamer */}
      <g transform={`translate(${lerp(-200, 420, Math.min(1, s / 5))} 820)`} stroke={INK} strokeWidth={5}>
        <path d="M -200 0 L 220 0 Q 200 50 160 60 L -160 60 Q -200 40 -200 0 Z" fill="#2a2a30" />
        <rect x={-60} y={-90} width={140} height={90} fill="#e8e0d0" />
        <rect x={-10} y={-180} width={36} height={100} fill="#2a2a30" />
        <circle cx={-120} cy={10} r={50} fill="#6b3f1e" />
        {[0, 1, 2].map((j) => <circle key={j} cx={8 - j * 40} cy={-210 - j * 40} r={26 + j * 8} fill="#555" opacity={0.6 - j * 0.15} />)}
        <circle cx={240} cy={-10} r={50 * boom(0)} fill="#ffcf5a" opacity={boom(0)} />
      </g>
      <Fig x={720} y={990} scale={0.95} {...GORDON} rightArm={osc(s, 1.2, 100, 140)} mood="calm" />
      <g transform="translate(560 1000)" stroke={INK} strokeWidth={5}><rect x={-110} y={-80} width={200} height={44} rx={20} fill="#3a3a40" /><circle cx={-40} cy={-20} r={44} fill="#8a5a2b" /></g>
      <circle cx={680} cy={920} r={50 * boom(0.8)} fill="#ffcf5a" opacity={boom(0.8)} />
      <Fig x={380} y={1000} scale={0.85} {...look("eva")} holdR="none" rightArm={osc(s, 1.6, 60, 110)} lean={14} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b323–324: the Suzhou banquet — Gordon's pledge broken
const banquet = (c: Ctx) => {
  const s = c.sec;
  const dark = ramp(c.abs, wf(324, "beheaded") - 0.2, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Tag x={500} y={150} text="SURRENDER UNDER GORDON'S PLEDGE OF SAFETY" o={ramp(c.abs, wf(324, "pledge"))} size={24} />
      <Tag x={1400} y={150} text="A BANQUET ABOARD LI HONGZHANG'S BOAT" o={ramp(c.abs, wf(324, "banquet"))} size={24} />
      <Tag x={960} y={1030} text="THE SUZHOU PRINCES EXECUTED ON THE SPOT" o={dark} />
    </>}>
      <rect width={1920} height={1080} fill="#1c2448" />
      <rect x={-20} y={760} width={1960} height={320} fill="#2a3a5a" stroke={INK} strokeWidth={5} />
      <path d="M 200 760 L 1720 760 Q 1660 860 1560 880 L 360 880 Q 260 860 200 760 Z" fill="#6b3f1e" stroke={INK} strokeWidth={6} />
      <rect x={400} y={420} width={1120} height={340} fill="#a06a36" stroke={INK} strokeWidth={6} />
      <path d="M 360 430 L 960 330 L 1560 430 Z" fill="#4a2a1a" stroke={INK} strokeWidth={6} />
      {[520, 960, 1400].map((x, i) => <g key={x} opacity={1 - dark}><line x1={x} y1={430} x2={x} y2={470} stroke={INK} strokeWidth={3} /><ellipse cx={x} cy={500} rx={26} ry={34} fill={P.crimson} stroke={INK} strokeWidth={4} /><circle cx={x} cy={500} r={60} fill="url(#tpLamp)" /></g>)}
      <Desk x={960} y={660} w={700} />
      {[0, 1, 2].map((i) => <Fig key={i} x={560 + i * 220} y={760} scale={0.62} {...PRINCE(i)} pose="sit" rightArm={osc(s + i, 1.6, 60, 90)} mood="calm" />)}
      <Fig x={1360} y={760} scale={0.66} facing={-1} {...LIHZ} hat="official" rightArm={osc(s, 2, 120, 150)} mood="sly" />
      <rect width={1920} height={1080} fill="#0a0608" opacity={0.7 * dark} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b325: Gordon, furious, hunts Li Hongzhang (reportedly)
const fury = (c: Ctx) => {
  const s = c.sec;
  const g = { ...GORDON, x: lerp(200, 1300, Math.min(1, s / 7)), y: 990, scale: 1.1, rightArm: 90 };
  const [hx, hy] = hand(g, 1, 90);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<Tag x={960} y={150} text="GORDON REPORTEDLY HUNTED LI WITH A REVOLVER" o={ramp(c.abs, wf(325, "revolver"))} size={26} />}>
      <rect width={1920} height={1080} fill="#c8c0b0" />
      {[200, 640, 1080, 1520].map((x, i) => <g key={x} stroke={INK} strokeWidth={5}><rect x={x - 180} y={420} width={360} height={380} fill={["#e9d3a6", "#f2c98a", "#e8b990", "#efdcb2"][i]} /><path d={`M ${x - 210} 430 L ${x} 330 L ${x + 210} 430 Z`} fill="#3d4a5c" /></g>)}
      <rect x={-20} y={800} width={1960} height={280} fill="#b59a72" stroke={INK} strokeWidth={5} />
      <Fig {...g} walk={s < 7 ? s * 7 : undefined} leftArm={osc(s, 0.6, 20, 60)} lean={10} mood="angry" look={osc(s, 1.2, -1, 1)} />
      <path d={`M ${hx} ${hy - 6} l 46 0 l 0 14 l -30 0 l -6 22 l -12 0 Z`} fill="#2a2a30" stroke={INK} strokeWidth={3} />
      <Fig x={1700} y={1000} scale={0.85} facing={-1} {...CIV(0)} rightArm={150} leftArm={150} lean={-10} mood="surprised" />
      <Tag x={1500} y={1030} text="THEN BACK TO THE SPRING 1864 CAMPAIGN" o={ramp(c.abs, wf(325, "cooling"))} size={22} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b326: Western headlines — but the delta was a sideshow
const headlines = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 540]} over={<Tag x={960} y={1030} text="THE EVER-VICTORIOUS ARMY FOUGHT MOSTLY AROUND SHANGHAI" o={ramp(c.abs, wf(326, "mostly"))} size={24} />}>
      <rect width={1920} height={1080} fill="#d8d0c0" />
      {[["“CHINESE GORDON”", -6, 520], ["WARD'S ARMY WINS AGAIN", 5, 1060]].map(([h, r, x]) => (
        <g key={String(h)} transform={`translate(${x} 460) rotate(${r})`}>
          <rect x={-300} y={-280} width={600} height={560} fill="#f4f0e4" stroke={INK} strokeWidth={5} />
          <text x={0} y={-200} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={34} fill={INK}>THE MORNING NEWS</text>
          <line x1={-270} y1={-170} x2={270} y2={-170} stroke={INK} strokeWidth={4} />
          <text x={0} y={-100} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={44} fill={INK}>{String(h)}</text>
          {Array.from({ length: 6 }, (_, j) => <rect key={j} x={-260} y={-40 + j * 40} width={520 - (j % 2) * 120} height={14} fill="#b8b0a0" />)}
        </g>
      ))}
      <Fig x={1600} y={1000} scale={1.0} facing={-1} {...look("stevens")} coat="#3a3a4a" holdR="tracts" rightArm={osc(s, 0.8, 120, 160)} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b327: the iron noose — tightened upstream by Chinese hands
const noose = (c: Ctx) => {
  const s = c.sec;
  const pull = ramp(c.abs, wf(327, "tightened"), 1.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 540]} over={<Tag x={960} y={1030} text="THE REAL NOOSE — TIGHTENED UPSTREAM BY CHINESE HANDS" o={ramp(c.abs, wf(327, "Chinese"))} size={24} />}>
      <rect width={1920} height={1080} fill="#c8d0c0" />
      <rect x={1180} y={340} width={560} height={340} fill="#8f949c" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={1180 + i * 96} y={310} width={60} height={32} fill="#9aa0a8" stroke={INK} strokeWidth={4} />)}
      <text x={1460} y={540} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={90} fill={P.cream}>天京</text>
      <ellipse cx={1460} cy={510} rx={lerp(380, 310, pull)} ry={lerp(260, 210, pull)} fill="none" stroke="#9a7a4a" strokeWidth={22} />
      <path d={`M ${1460 - lerp(380, 310, pull)} 510 L 300 ${lerp(500, 520, pull)}`} stroke="#9a7a4a" strokeWidth={22} />
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={260 + i * 170 - pull * 40} y={990} scale={0.9} facing={-1} {...XIANG(i)} rightArm={95} leftArm={95} lean={-24} walk={pull > 0 && pull < 1 ? s * 4 + i : undefined} mood="stern" />)}
      <rect x={-20} y={860} width={1960} height={220} fill="#9a8a6a" stroke={INK} strokeWidth={5} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b328: Anqing falls, September 1861
const anqing = (c: Ctx) => {
  const s = c.sec;
  const take = ramp(c.abs, wf(328, "took"), 1.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Chip text="ANQING · SEPTEMBER 1861" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={500} y={150} text="A YEAR-LONG SIEGE · HORRIFIC STARVATION" o={ramp(c.abs, wf(328, "year-long"))} size={24} />
      <Tag x={1400} y={1030} text="ZENG GUOQUAN TAKES THE WESTERN GATE TO NANJING" o={ramp(c.abs, wf(328, "gate"))} size={22} />
    </>}>
      <rect width={1920} height={1080} fill="#b8c0c8" />
      <CityWall top={300} foot={840} />
      <path d="M 1300 840 L 1300 600 Q 1440 500 1580 600 L 1580 840 Z" fill="#1a1414" stroke={INK} strokeWidth={5} />
      <rect x={-20} y={840} width={1960} height={240} fill="#9a8a6a" stroke={INK} strokeWidth={5} />
      <Fig x={lerp(660, 1380, take)} y={lerp(990, 840, take)} scale={lerp(1.05, 0.7, take)} {...GQ} walk={take > 0 && take < 1 ? s * 6 : undefined} rightArm={osc(s, 0.8, 100, 150)} mood="angry" />
      {[0, 1, 2].map((i) => <Fig key={i} x={lerp(200 + i * 120, 1300 + i * 60, Math.max(0, take - 0.1 * i))} y={lerp(1000, 850, take)} scale={lerp(0.9, 0.6, take)} {...XIANG(i)} holdR="spear" rightArm={take > 0 ? 40 : osc(s + i, 1.4, 25, 60)} walk={take > 0 && take < 1 ? s * 6 + i : undefined} mood="stern" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b329: Chen Yucheng betrayed and executed
const chenFalls = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(329, "betrayed"), 0.4);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 540]} vig={false} over={<Tag x={960} y={1030} text="THE TAIPING'S FINEST YOUNG FIELD GENERAL" o={ramp(c.abs, wf(329, "finest"))} />}>
      <rect width={1920} height={1080} fill={P.parch} />
      <Panel x={760} y={140} w={400} h={700} fill="#f4ead2">
        <g opacity={1 - 0.5 * k}><Fig x={960} y={760} scale={1.1} {...CHEN} rightArm={osc(s, 2, 30, 60)} mood="stern" /></g>
      </Panel>
      <text x={960} y={900} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={40} fill={INK}>英王 CHEN YUCHENG</text>
      <Stamp x={960} y={640} text="BETRAYED" year="EXECUTED · 1862" k={k} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b333: Hong in his flaking palace — sure Heaven won't let him lose
const flaking = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[960, 520]} over={<>
      <Tag x={500} y={150} text="HONG XIUQUAN · 50 · SKELETAL" o={ramp(c.abs, wf(333, "fifty"))} />
      <Tag x={1300} y={1030} text="STILL SURE HEAVEN COULD NOT LET HIM LOSE" o={ramp(c.abs, wf(333, "refusing"))} size={26} />
    </>}>
      <rect width={1920} height={1080} fill="#b8a070" />
      {[160, 560, 1360, 1760].map((x) => <rect key={x} x={x - 30} y={0} width={60} height={860} fill="#8a4a3a" stroke={INK} strokeWidth={5} />)}
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${(i * 151) % 1900} ${(i * 83) % 700} l 30 10 l -10 24 Z`} fill="#d8c8a0" opacity={0.7} />)}
      <path d="M 1640 0 L 1760 0 M 1700 0 Q 1660 60 1700 120 M 1640 0 L 1760 100" stroke="#fff" strokeWidth={2} fill="none" opacity={0.8} />
      <rect x={-20} y={860} width={1960} height={220} fill="#7a5a3a" stroke={INK} strokeWidth={5} />
      <rect x={810} y={320} width={300} height={320} rx={20} fill="#b8902a" stroke={INK} strokeWidth={6} />
      <Fig x={960} y={720} scale={0.95} {...KING} pose="sit" rightArm={osc(s, 2.6, 140, 165)} leftArm={osc(s, 2.6, 165, 140)} nod={-8} mood="stern" />
      {[300, 1620].map((x) => <Seat key={x} x={x} y={1000} s={0.85} />)}
      {[0, 1].map((i) => <Fig key={i} x={[300, 1620][i]} y={1000} scale={0.85} facing={i ? -1 : 1} {...TPV(i)} holdR="spear" pose="sit" lean={20} nod={16} rightArm={40} mood="worried" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b334–335: chapter 6 — the blockade; not one grain barge in months
const blockade = (c: Ctx) => {
  const s = c.sec;
  const back = ramp(c.abs, wf(335, "slipped"), 2.0);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Chip text="SPRING 1864" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="THE HEAVENLY CAPITAL WAS STARVING" o={ramp(c.abs, wf(334, "starving"))} />
      <Tag x={960} y={1030} text="NOT ONE GRAIN BARGE PAST THE BLOCKADE IN MONTHS" o={ramp(c.abs, wf(335, "grain"))} size={26} />
    </>}>
      <rect width={1920} height={1080} fill="#a8b8c0" />
      <rect x={1300} y={240} width={640} height={340} fill="#8f949c" stroke={INK} strokeWidth={6} />
      <rect x={-20} y={560} width={1960} height={520} fill="#4f8fbd" stroke={INK} strokeWidth={5} />
      {/* a chain boom and Xiang gunboats; a grain barge turns back */}
      <path d={`M 900 560 Q 960 ${720 + 10 * Math.sin(s)} 1020 1080`} stroke="#3a3a40" strokeWidth={12} strokeDasharray="20 10" fill="none" />
      {[0, 1].map((i) => <Ship key={i} x={760 + i * 340} y={700 + i * 220} sec={s + i} s={0.55} junk flag="#2f63b0" />)}
      <g transform={`translate(${lerp(600, 140, back)} 820) scale(${back > 0.5 ? -1 : 1} 1)`}>
        <path d="M -150 0 L 150 0 Q 120 44 80 50 L -90 50 Q -130 34 -150 0 Z" fill="#8a5a2b" stroke={INK} strokeWidth={5} />
        {[0, 1, 2].map((j) => <ellipse key={j} cx={-60 + j * 60} cy={-20} rx={34} ry={22} fill="#e8d8a8" stroke={INK} strokeWidth={4} />)}
      </g>
      <Fig x={lerp(600, 140, back) + 100} y={820} scale={0.45} {...CIV(1)} holdR="pole" rightArm={160} leftArm={150} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b336: leather belts boiled, bark stripped, roots dug
const hunger = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<>
      <Tag x={420} y={150} text="BOILED LEATHER BELTS" o={ramp(c.abs, wf(336, "boiled"))} />
      <Tag x={960} y={150} text="MULBERRY BARK" o={ramp(c.abs, wf(336, "stripped"))} />
      <Tag x={1500} y={150} text="ROOTS FROM PALACE COURTYARDS" o={ramp(c.abs, wf(336, "roots"))} size={24} />
    </>}>
      <rect width={1920} height={1080} fill="#c8b890" />
      <rect x={-20} y={820} width={1960} height={260} fill="#9a8460" stroke={INK} strokeWidth={5} />
      {/* a pot over a fire, stirred */}
      <Flames x={340} y={880} w={160} h={60} sec={s} />
      <path d="M 320 820 L 520 820 L 500 900 L 340 900 Z" fill="#3a3a40" stroke={INK} strokeWidth={5} />
      <Fig x={220} y={990} scale={0.95} {...CIV(0)} lean={16} rightArm={osc(s, 1, 80, 110)} mood="worried" />
      {/* a woman strips bark from a mulberry tree */}
      <path d="M 980 820 L 960 420 Q 900 380 860 300 M 960 420 Q 1020 360 1080 300" stroke="#6b4a2a" strokeWidth={30} fill="none" strokeLinecap="round" />
      <circle cx={960} cy={300} r={120} fill="#6a8a4a" opacity={0.35} />
      <Fig x={880} y={990} scale={0.95} {...look("hakkaWoman")} hat="none" hair="bun" rightArm={osc(s, 0.7, 90, 130)} leftArm={osc(s, 0.7, 130, 90)} lean={-6} mood="worried" />
      {/* a man digs roots in a palace courtyard */}
      <rect x={1300} y={420} width={600} height={400} fill="#e0b860" stroke={INK} strokeWidth={5} />
      <Fig x={1600} y={990} scale={0.95} {...TPV(1)} holdR="shovel" lean={36} rightArm={osc(s, 1.1, 30, 75)} leftArm={osc(s, 1.1, 60, 30)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b337–338: Li Xiucheng kneels — break out, fight a mobile war
const plea = (c: Ctx) => {
  const s = c.sec;
  const arrow = ramp(c.abs, wf(338, "Punch"), 1.0);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 540]} over={<>
      <Tag x={500} y={150} text="THE LAST VETERAN COMMANDER ON THE WALLS" o={ramp(c.abs, wf(337, "last"))} size={24} />
      <Tag x={1400} y={150} text="“ABANDON NANJING — WHILE A BREAKOUT IS POSSIBLE”" o={ramp(c.abs, wf(337, "abandon"))} size={22} />
    </>}>
      <rect width={1920} height={1080} fill="#b8a070" />
      <rect x={-20} y={860} width={1960} height={220} fill="#7a5a3a" stroke={INK} strokeWidth={5} />
      <rect x={1250} y={320} width={300} height={320} rx={20} fill="#b8902a" stroke={INK} strokeWidth={6} />
      <Fig x={1400} y={720} scale={0.95} facing={-1} {...KING} pose="sit" rightArm={30} leftArm={30} mood="stern" />
      <Fig x={760} y={990} scale={1.1} {...LI} pose="kneel" lean={20} holdR="none" rightArm={osc(s, 1.4, 90, 120)} leftArm={40} mood="worried" />
      <Panel x={220} y={260} w={520} h={360} fill="#e8d8a8">
        <text x={600} y={460} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={60} fill={P.crimsonDeep}>天京</text>
        <path d={`M 560 440 L ${lerp(560, 300, arrow)} ${lerp(440, 400, arrow)}`} stroke={P.gold} strokeWidth={20} strokeLinecap="round" />
        {arrow > 0.9 && <path d="M 300 360 L 260 400 L 300 440 Z" fill={P.gold} stroke={INK} strokeWidth={3} />}
        <text x={480} y={580} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={INK} opacity={ramp(c.abs, wf(338, "mobile"))}>A MOBILE WAR OF SURVIVAL</text>
      </Panel>
    </Stage>
  );
};

// ---------------------------------------------------------------- b339: cold anger
const coldAnger = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[700, 600]} vig={false}>
      <rect width={1920} height={1080} fill="#2a1414" />
      <circle cx={640} cy={560} r={520} fill="#c8323a" opacity={0.25} />
      <Fig x={640} y={1390} scale={2.3} {...KING} rightArm={osc(s, 3, 30, 40)} leftArm={30} nod={-6} mood="angry" />
      <text x={1360} y={520} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={70} fill={P.goldLight} opacity={ramp(c.abs, wf(339, "cold"))}>COLD ANGER</text>
    </Stage>
  );
};

const KUNSHAN = p(120.98, 31.38);
const TAICANG = p(121.1, 31.45);
const SUZHOU = p(120.62, 31.3);

export const p18: Shot[] = [
  { b: 322, kind: "draw", note: "A paddle steamer like the Hyson smokes up a canal and fires; a siege gun battering a breach in a city wall; Gordon directing", draw: hyson },
  {
    b: 322,
    w: 28,
    kind: "terrain",
    note: "3D Yangtze delta: Kunshan, Taicang and — December 1863 — Suzhou fall one after another",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 120.9, lat: 31.1, dist: 520, pitch: 58 },
      { at: 1, lon: 120.8, lat: 31.3, dist: 420, pitch: 54 },
    ],
    date: "1863",
    layers: [
      { city: PL.shanghai, text: "SHANGHAI", at: 0.02 },
      { pin: KUNSHAN, title: "KUNSHAN", at: 0.1 },
      { pin: TAICANG, title: "TAICANG", at: 0.3 },
      { pin: SUZHOU, title: "SUZHOU", sub: "December 1863", at: 0.55 },
    ],
  },
  { b: 323, kind: "draw", note: "Night banquet aboard Li Hongzhang's boat: the surrendered Suzhou princes at table, Li raising a cup; the lanterns go out (nothing shown): THE PRINCES EXECUTED ON THE SPOT", draw: banquet },
  { b: 325, kind: "draw", note: "Gordon strides through a Suzhou street, revolver in hand, looking left and right; a bystander flinches: REPORTEDLY HUNTED LI HONGZHANG", draw: fury },
  { b: 326, kind: "draw", note: "Two generic Western newspapers: 'CHINESE GORDON' / 'WARD'S ARMY WINS AGAIN'; a newsboy waves a paper — but the army fought mostly around Shanghai", draw: headlines },
  { b: 327, kind: "draw", note: "A giant rope noose around 天京; Xiang soldiers upstream haul it tight: THE REAL NOOSE — TIGHTENED BY CHINESE HANDS", draw: noose },
  { b: 328, kind: "draw", note: "Anqing, September 1861: Zeng Guoquan leads Xiang soldiers through the gate after the year-long siege: THE WESTERN GATE TO NANJING", draw: anqing },
  { b: 329, kind: "draw", note: "Portrait panel of Chen Yucheng 英王; it fades as BETRAYED · EXECUTED 1862 is stamped across it", draw: chenFalls, sfx: [[0.3, "pin"]] },
  {
    b: 330,
    kind: "terrain",
    note: "3D Nanjing, spring 1864: every outer bastion gone, every grain route cut — a ring of Xiang entrenchments around the 21-mile wall",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 118.6, lat: 31.6, dist: 900, pitch: 60 },
      { at: 1, lon: 118.8, lat: 31.95, dist: 380, pitch: 54 },
    ],
    date: "spring 1864",
    layers: [
      { city: PL.nanjing, text: "TIANJING", capital: true, at: 0.02 },
      { route: ring(PL.nanjing, 0.14), color: "#2f63b0", at: 0.2, dur: 0.5, w: 8 },
      { label: [118.8, 32.32], text: "21 MILES OF WALL — ENCIRCLED", size: 30, at: 0.55 },
    ],
  },
  { b: 333, kind: "draw", note: "A flaking, cobwebbed yellow palace: the Heavenly King on his throne, arms raised in prayer; starving guards slump: STILL SURE HEAVEN COULD NOT LET HIM LOSE", draw: flaking },
  { b: 334, kind: "draw", note: "Chapter 6, spring 1864: a chain boom and blue-flagged Xiang gunboats on the river; a grain barge turns back: NOT ONE GRAIN BARGE IN MONTHS", draw: blockade },
  { b: 336, kind: "draw", note: "Hunger: a man stirs leather belts boiling in a pot; a woman strips bark from a mulberry tree; a soldier digs roots in a palace courtyard", draw: hunger },
  { b: 337, kind: "draw", note: "Li Xiucheng kneels before the seated Heavenly King, pleading; a map shows a gold arrow out of 天京 westward: A MOBILE WAR OF SURVIVAL", draw: plea },
  { b: 339, kind: "draw", note: "Close on the Heavenly King against red: COLD ANGER", draw: coldAnger },
];
