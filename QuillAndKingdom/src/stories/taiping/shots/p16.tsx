// Part 16 (37:30–40:00): chapter 5 — the final revival (Hong Rengan's modernization treatise, Chen Yucheng and Li
// Xiucheng), Li's lunge toward Shanghai, the West turns, the Convention of Beijing, the court hands power to Han
// strongmen and accepts foreign aid (beats 295–308). Every figure acts.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Icon } from "../../../kit/icons";
import { PL } from "../kit";
import {
  Books, CJK, Chip, CityWall, Clouds, Desk, Fig, Flames, INK, Panel, Ship, Stage, Tag, lerp, look, osc, popIn, ramp, wf, Seat,
} from "../draw";

const KING = { ...look("hongKing"), holdL: "none" as const, holdR: "none" as const };
const RENGAN = look("rengan");
const CHEN = look("chen");
const LI = look("li");
const ZENG = look("zeng");
const BRIT = { ...look("stevens"), coat: "#1f2536", hair: "western" as const, hairColor: "#c08a40", beard: "moustache" as const, beardColor: "#c08a40" };
const FRENCH = { ...look("stevens"), coat: "#2a3a6a", hair: "western" as const, hairColor: "#3a2a20", beard: "goatee" as const, beardColor: "#3a2a20" };
const REDCOAT = { ...look("eva"), coat: "#c8323a", hat: "forage" as const, hatColor: "#1f2536", hair: "western" as const };
const GONG = { ...look("lihz"), outfit: "official" as const, coat: "#c8a03a", hat: "official" as const, hatColor: "#c8323a", beard: "none" as const };
const p = (lon: number, lat: number) => [lon, lat] as [number, number];

// ---------------------------------------------------------------- b295–296: not finished — three gifted younger men
const revival = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, Math.min(wf(296, "three"), c.from + 0.4), 2.4);
  const men: [object, string, number][] = [[RENGAN, "HONG RENGAN", 500], [CHEN, "CHEN YUCHENG", 960], [LI, "LI XIUCHENG", 1420]];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<Chip text="1859–1860 · A FINAL REVIVAL" o={ramp(c.abs, wf(296, "1859"))} />}>
      <rect width={1920} height={1080} fill="#1c1a30" />
      {men.map(([lk, name, x], i) => {
        const o = Math.min(1, Math.max(0, k * 3 - i));
        return (
          <g key={name} opacity={o}>
            <circle cx={x} cy={620} r={260} fill="url(#tpGlow)" opacity={0.6} />
            <Fig x={x} y={980} scale={1.1} {...lk} rightArm={i === 0 ? osc(s, 2, 60, 90) : osc(s + i, 1.2, 30, 100)} lean={osc(s + i, 2, 0, 8)} mood={i === 0 ? "happy" : "stern"} />
            <Tag x={x} y={1040} text={name} o={o} size={22} />
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b297: April 1859 — Hong Rengan slips into Nanjing from Hong Kong
const rengan = (c: Ctx) => {
  const s = c.sec;
  const x = lerp(-150, 1100, Math.min(1, s / 8));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Chip text="NANJING · APRIL 1859" o={ramp(c.abs, wf(297, "April"))} />
      <Tag x={960} y={150} text="YEARS IN BRITISH HONG KONG, AMONG WESTERN MISSIONARIES" o={ramp(c.abs, wf(297, "British-ruled"))} size={24} />
    </>}>
      <rect width={1920} height={1080} fill="#b8c8d0" />
      <CityWall top={340} foot={860} />
      <path d="M 1200 860 L 1200 620 Q 1340 520 1480 620 L 1480 860 Z" fill="#1a1414" stroke={INK} strokeWidth={5} />
      <rect x={-20} y={860} width={1960} height={220} fill="#b59a72" stroke={INK} strokeWidth={5} />
      {/* in a peddler's disguise, pole and baskets, glancing about */}
      <Fig x={x} y={990} scale={1.05} {...RENGAN} outfit="peasant" hat="hakka" hatColor="#c9a06a" coat="#6a5a48" holdR="pole" rightArm={112} walk={s < 8 ? s * 5 : undefined} nod={s < 8 ? 0 : 10} look={osc(s, 2, -1, 1)} mood="sly" />
      <Fig x={1600} y={990} scale={0.9} facing={-1} {...look("tpSoldier")} holdR="spear" rightArm={25} nod={osc(s, 3, -4, 6)} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b298–299: the Shield King's New Treatise — a modernization blueprint
const IDEAS: [Parameters<typeof Icon>[0]["name"], string, string][] = [
  ["ship", "STEAMSHIPS", "steamships"], ["train", "RAILROADS", "railroads"], ["bag", "POSTAL SERVICE", "postal"], ["scroll", "PATENT LAWS", "patent"],
  ["paper", "NEWSPAPERS", "newspapers"], ["silver", "BANKING", "banking"], ["globe", "EQUAL DIPLOMACY", "diplomacy"],
];
const treatise = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.03} focus={[960, 540]} over={<>
      <Tag x={520} y={110} text="資政新篇 · A NEW TREATISE ON AIDS TO ADMINISTRATION" o={ramp(c.abs, wf(298, "New"))} size={24} />
      <Tag x={1300} y={1030} text="THE BOLDEST MODERNIZATION BLUEPRINT OF 19TH-CENTURY CHINA" o={ramp(c.abs, wf(299, "boldest"))} size={22} />
    </>}>
      <rect width={1920} height={1080} fill="#e8c070" />
      <rect x={-20} y={880} width={1960} height={200} fill="#a0603a" stroke={INK} strokeWidth={5} />
      <Fig x={200} y={1000} scale={1.0} {...RENGAN} holdR="scroll" rightArm={osc(s, 2.4, 80, 110)} mood="happy" />
      <Seat x={580} y={1000} s={0.95} c={P.gold} />
      <Fig x={580} y={1000} scale={0.95} facing={-1} {...KING} pose="sit" rightArm={osc(s, 2, 40, 70)} nod={osc(s, 2.6, 0, 10)} mood="calm" />
      {IDEAS.map(([icon, label, w], i) => {
        const k = popIn(c.abs, wf(298, w));
        const x = 820 + (i % 4) * 280;
        const y = 330 + Math.floor(i / 4) * 330;
        return k > 0 ? (
          <g key={label} transform={`translate(${x} ${y}) scale(${k})`}>
            <rect x={-110} y={-110} width={220} height={250} rx={16} fill={P.cream} stroke={INK} strokeWidth={5} />
            <Icon name={icon} x={-60} y={-90} size={120} />
            <text x={0} y={110} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill={INK}>{label}</text>
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b300: warm praise in the margins — then dust
const dust = (c: Ctx) => {
  const s = c.sec;
  const shelf = ramp(c.abs, wf(300, "left"), 0.8);
  const d = ramp(c.abs, wf(300, "dust"), 1.2);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 540]} over={<Tag x={960} y={150} text="PRAISED IN THE MARGINS — LEFT TO GATHER DUST" o={ramp(c.abs, wf(300, "praise"))} size={26} />}>
      <rect width={1920} height={1080} fill="#7a2a3a" />
      <rect x={1240} y={180} width={520} height={360} fill="#5a6a7a" stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((i) => <circle key={i} cx={1400 + i * 120} cy={lerp(420, 300, ((s * 0.2 + i * 0.3) % 1))} r={50 + i * 10} fill="#888" opacity={0.6} />)}
      <rect x={-20} y={880} width={1960} height={200} fill="#5a2020" stroke={INK} strokeWidth={5} />
      <rect x={300} y={420} width={500} height={22} fill="#6b3f1e" stroke={INK} strokeWidth={5} />
      <Books x={700} y={420} n={3} />
      <g transform={`translate(${lerp(760, 420, shelf)} ${lerp(780, 396, shelf)})`}>
        <rect x={-60} y={-24} width={120} height={24} rx={4} fill="#e8d29a" stroke={INK} strokeWidth={3} />
        <rect x={-60} y={-24} width={120} height={24} rx={4} fill="#9a8a70" opacity={d * 0.5} />
      </g>
      <Desk x={760} y={800} w={360} />
      <Fig x={620} y={1000} scale={1.1} {...KING} pose="sit" lean={14} nod={10} holdR={shelf > 0 ? "none" : "brush"} rightArm={shelf > 0 ? lerp(60, 150, shelf) : osc(s, 0.8, 62, 78)} mood="smug" />
      <text x={820} y={770} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={40} fill={P.crimson} opacity={1 - shelf}>好！</text>
    </Stage>
  );
};

// ---------------------------------------------------------------- b301: the Heroic King and the Loyal King
const generals = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Tag x={560} y={1030} text="CHEN YUCHENG · 英王 THE HEROIC KING" o={ramp(c.abs, wf(301, "Chen"))} size={22} />
      <Tag x={1380} y={1030} text="LI XIUCHENG · 忠王 THE LOYAL KING" o={ramp(c.abs, wf(301, "Li"))} size={22} />
    </>}>
      <rect width={1920} height={1080} fill="#9a8a7a" />
      {[300, 900, 1500].map((x, i) => <circle key={x} cx={x} cy={500} r={240} fill="#7a6a6a" opacity={0.6 + 0.1 * Math.sin(s + i)} />)}
      <rect x={-20} y={860} width={1960} height={220} fill="#6a5a48" stroke={INK} strokeWidth={5} />
      <Fig x={560} y={980} scale={1.2} {...CHEN} rightArm={osc(s, 0.9, 30, 130)} lean={osc(s, 0.9, 0, 14)} mood="angry" />
      <Fig x={1380} y={980} scale={1.2} facing={-1} {...LI} rightArm={osc(s, 1.2, 120, 160)} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b303–304: Britain and France watch, curious; missionaries dream
const watching = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Tag x={520} y={150} text="THE DECISIVE TURN OF THE WAR" o={ramp(c.abs, wf(303, "decisive"))} />
      <Tag x={1400} y={1030} text="“HONG MIGHT OPEN CHINA TO CHRISTIANITY”" o={ramp(c.abs, wf(304, "dreamed"))} size={24} />
    </>}>
      <rect width={1920} height={1080} fill="#b8d8e8" />
      <Clouds sec={s} />
      {[200, 520, 840].map((x, i) => <g key={x} stroke={INK} strokeWidth={5}><rect x={x - 140} y={380} width={280} height={360} fill={["#e8e0d0", "#d8d0c0", "#e8dcc8"][i]} />{[0, 1, 2].map((j) => <rect key={j} x={x - 110 + j * 80} y={420} width={50} height={70} fill="#6aa0c8" strokeWidth={3} />)}</g>)}
      <rect x={-20} y={740} width={1960} height={340} fill="#c9a77a" stroke={INK} strokeWidth={5} />
      <rect x={1000} y={740} width={940} height={340} fill="#4f8fbd" stroke={INK} strokeWidth={5} />
      <Ship x={1500} y={820} sec={s} s={0.6} />
      {/* a British consul with a telescope, a French officer pointing, a missionary praying */}
      <Fig x={380} y={990} scale={1.0} {...BRIT} holdR="cane" rightArm={100} leftArm={110} lean={6} mood="calm" />
      <line x1={440} y1={720} x2={560} y2={690} stroke="#8a6a3a" strokeWidth={14} strokeLinecap="round" />
      <Fig x={720} y={990} scale={1.0} {...FRENCH} rightArm={osc(s, 2, 90, 110)} mood="sly" />
      <Fig x={960} y={990} scale={0.95} {...look("roberts")} pose="kneel" lean={osc(s, 2.4, 6, 20)} rightArm={osc(s, 2.4, 120, 140)} leftArm={osc(s, 2.4, 140, 120)} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b305: envoys read Hong's edicts — the illusions vanish
const edicts = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(305, "treated"), 0.6);
  const gone = ramp(c.abs, wf(305, "vanished"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 540]} over={<Tag x={960} y={1030} text="THE ILLUSIONS VANISHED" o={gone} size={36} />}>
      <rect width={1920} height={1080} fill="#e8c070" />
      <rect x={-20} y={860} width={1960} height={220} fill="#a0603a" stroke={INK} strokeWidth={5} />
      <Panel x={820} y={160} w={900} h={520} fill={P.gold}>
        <rect x={860} y={200} width={820} height={440} fill="#fbf3dc" stroke={INK} strokeWidth={4} />
        <text x={1270} y={300} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={60} fill={P.crimsonDeep}>天王詔旨</text>
        <text x={1270} y={420} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK} opacity={k}>EVERY FOREIGN RULER:</text>
        <text x={1270} y={480} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK} opacity={k}>A SUBJECT OF GOD'S</text>
        <text x={1270} y={540} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.crimson} opacity={k}>CHINESE YOUNGER SON</text>
      </Panel>
      <Fig x={420} y={990} scale={1.15} {...BRIT} holdR="scroll" rightArm={osc(s, 3, 80, 95)} leftArm={lerp(40, 120, gone)} nod={lerp(0, 10, k)} mood={gone > 0 ? "angry" : k > 0 ? "surprised" : "calm"} />
      <Fig x={640} y={990} scale={1.0} {...FRENCH} rightArm={lerp(20, 95, gone)} leftArm={lerp(20, 95, gone)} mood={gone > 0 ? "sly" : "calm"} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b306a: October 1860 — the Summer Palace burns
const summerPalace = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 500]} over={<>
      <Chip text="BEIJING · OCTOBER 1860" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={1030} text="SECOND OPIUM WAR · THE SUMMER PALACE BURNED" o={ramp(c.abs, wf(306, "burning"))} />
    </>}>
      <rect width={1920} height={1080} fill="#4a3030" />
      {[400, 960, 1520].map((x, i) => (
        <g key={x} stroke={INK} strokeWidth={5}>
          <rect x={x - 200} y={460} width={400} height={260} fill="#c8323a" />
          <path d={`M ${x - 260} 470 Q ${x - 200} 440 ${x - 180} 380 L ${x + 180} 380 Q ${x + 200} 440 ${x + 260} 470 Q ${x} 430 ${x - 260} 470 Z`} fill="#2f7a6a" />
          <Flames x={x - 200} y={470} w={400} h={180 + 20 * i} sec={s + i} />
        </g>
      ))}
      {[0, 1, 2].map((i) => <circle key={i} cx={400 + i * 560} cy={lerp(300, 120, ((s * 0.3 + i * 0.3) % 1))} r={110} fill="#555" opacity={0.6} />)}
      <rect x={-20} y={720} width={1960} height={360} fill="#5a4a3a" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => <Fig key={i} x={lerp(300 + i * 200, 900 + i * 200, (s % 8) / 8)} y={960} scale={0.85} {...REDCOAT} holdR="musket" rightArm={25} walk={s * 5 + i} mood="stern" />)}
      <Fig x={1600} y={970} scale={0.85} facing={-1} {...FRENCH} holdR="torch" rightArm={osc(s, 1.4, 100, 140)} mood="sly" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b306b: the Convention of Beijing
const convention = (c: Ctx) => {
  const s = c.sec;
  const terms: [string, string][] = [["HUGE TRADE PRIVILEGES", "trade"], ["OPIUM LEGALIZED", "legalized"], ["INLAND RIVER RIGHTS", "inland"]];
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 540]} over={<Tag x={960} y={110} text="THE CONVENTION OF BEIJING · 1860" o={ramp(c.abs, wf(306, "Convention"))} />}>
      <rect width={1920} height={1080} fill="#d8c8a8" />
      <rect x={-20} y={860} width={1960} height={220} fill="#8a6a48" stroke={INK} strokeWidth={5} />
      <Desk x={960} y={760} w={520} />
      <Panel x={1180} y={200} w={600} h={460} fill="#fbf3dc">
        {terms.map(([t, w], i) => <text key={t} x={1220} y={300 + i * 110} fontFamily={TITLE} fontWeight={900} fontSize={34} fill={i === 1 ? P.crimson : INK} opacity={ramp(c.abs, wf(306, w), 0.4)}>• {t}</text>)}
      </Panel>
      <Fig x={760} y={990} scale={1.05} {...BRIT} holdR="brush" rightArm={osc(s, 0.9, 50, 68)} lean={12} nod={10} mood="smug" />
      <Fig x={1240} y={990} scale={1.05} facing={-1} {...GONG} rightArm={osc(s, 2, 60, 90)} nod={14} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b307: the West now needs the Qing alive
const stake = (c: Ctx) => {
  const s = c.sec;
  const shred = ramp(c.abs, wf(307, "shred"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 540]} over={<>
      <Tag x={500} y={150} text="A HUGE STAKE IN KEEPING THE QING ALIVE" o={ramp(c.abs, wf(307, "stake"))} size={26} />
      <Tag x={1400} y={1030} text="A VICTORIOUS ANTI-OPIUM TAIPING WOULD SHRED THE TREATIES" o={shred} size={22} />
    </>}>
      <rect width={1920} height={1080} fill="#d8c8a8" />
      <rect x={-20} y={860} width={1960} height={220} fill="#8a6a48" stroke={INK} strokeWidth={5} />
      {/* a wobbly Qing throne propped up with a stick by a Western merchant with money bags */}
      <g transform={`rotate(${osc(s, 1.6, -4, 2)} 640 860)`}>
        <rect x={500} y={560} width={280} height={300} rx={16} fill={P.gold} stroke={INK} strokeWidth={6} />
        <Fig x={640} y={800} scale={0.9} {...GONG} pose="sit" rightArm={osc(s, 1.6, 40, 70)} mood="worried" />
      </g>
      <line x1={420} y1={860} x2={520} y2={640} stroke="#6b3f1e" strokeWidth={14} />
      <Fig x={320} y={990} scale={1.0} {...BRIT} rightArm={60} leftArm={110} lean={10} mood="sly" />
      {[0, 1].map((i) => <ellipse key={i} cx={180 + i * 60} cy={960} rx={40} ry={34} fill="#b8864f" stroke={INK} strokeWidth={4} />)}
      <Panel x={1120} y={260} w={600} h={420} fill="#f4ead2">
        <Fig x={1300} y={640} scale={0.7} {...look("tpSoldier")} rightArm={lerp(80, 150, shred)} leftArm={lerp(80, 150, shred)} mood="angry" />
        <g transform={`translate(${1500 - shred * 40} 440) rotate(${-shred * 20})`}><rect x={-70} y={-80} width={70} height={160} fill="#fbf3dc" stroke={INK} strokeWidth={4} /></g>
        <g transform={`translate(${1500 + shred * 40} 440) rotate(${shred * 20})`}><rect x={0} y={-80} width={70} height={160} fill="#fbf3dc" stroke={INK} strokeWidth={4} /></g>
      </Panel>
    </Stage>
  );
};

// ---------------------------------------------------------------- b308: the court swallows its pride — power to Han strongmen, foreign aid
const regency = (c: Ctx) => {
  const s = c.sec;
  const hand = ramp(c.abs, wf(308, "handed"), 0.8);
  const aid = ramp(c.abs, wf(308, "foreign"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 540]} over={<>
      <Tag x={520} y={110} text="PRINCE GONG · EMPRESS DOWAGER CIXI" o={ramp(c.abs, wf(308, "Prince"))} size={24} />
      <Tag x={1360} y={110} text="ARMIES AND REVENUES TO HAN STRONGMEN" o={hand} size={24} />
      <Tag x={1360} y={1030} text="FOREIGN MILITARY AID AROUND SHANGHAI" o={aid} size={24} />
    </>}>
      <rect width={1920} height={1080} fill="#e8c070" />
      <rect x={-20} y={860} width={1960} height={220} fill="#a0603a" stroke={INK} strokeWidth={5} />
      {/* Cixi behind the yellow curtain (her silhouette), Prince Gong hands a seal to Zeng, who kneels */}
      <rect x={160} y={200} width={420} height={560} fill="#f4c94a" stroke={INK} strokeWidth={6} />
      <g opacity={0.45}><Fig x={370} y={700} scale={0.95} {...look("tpWoman")} coat="#c8a03a" hair="bun" holdR="none" pose="sit" rightArm={osc(s, 2, 40, 80)} mood="stern" /></g>
      {Array.from({ length: 8 }, (_, i) => <line key={i} x1={180 + i * 54} y1={200} x2={180 + i * 54} y2={760} stroke="#c8a03a" strokeWidth={4} />)}
      <Fig x={760} y={990} scale={1.05} {...GONG} holdR={hand > 0.6 ? "none" : "seal"} rightArm={lerp(40, 95, hand)} mood="stern" />
      <Fig x={1140} y={990} scale={1.05} facing={-1} {...ZENG} pose="kneel" lean={20} holdR={hand > 0.6 ? "seal" : "none"} rightArm={lerp(20, 95, hand)} mood="calm" />
      <g opacity={aid}>
        <Fig x={1500} y={990} scale={1.0} {...REDCOAT} holdR="musket" rightArm={25} lean={4} mood="stern" />
        <Fig x={1720} y={990} scale={1.0} facing={-1} {...look("lihz")} rightArm={lerp(20, 80, osc(s, 2, 0, 1))} mood="sly" />
      </g>
    </Stage>
  );
};

const SUZHOU = p(120.62, 31.3);
const HANGZHOU = p(120.16, 30.27);
const CHANGZHOU = p(119.95, 31.78);

export const p16: Shot[] = [
  { b: 295, kind: "draw", note: "In the dark three figures light up one by one — Hong Rengan, Chen Yucheng, Li Xiucheng: 1859–1860 · A FINAL REVIVAL", draw: revival },
  { b: 297, kind: "draw", note: "Nanjing, April 1859: Hong Rengan, disguised as a peddler with a carrying pole, slips through the gate past a sentry", draw: rengan },
  { b: 298, kind: "draw", note: "The Shield King presents 資政新篇 to the seated Heavenly King; icons pop up: STEAMSHIPS · RAILROADS · POSTAL SERVICE · PATENT LAWS · NEWSPAPERS · BANKING · EQUAL DIPLOMACY", draw: treatise, sfx: [[0.38, "pin"], [0.45, "pin"], [0.5, "pin"], [0.55, "pin"], [0.62, "pin"], [0.68, "pin"], [0.76, "pin"]] },
  { b: 300, kind: "draw", note: "Hong writes 好! in the margin, then puts the treatise on a shelf where it greys with dust; war smoke beyond the window", draw: dust },
  { b: 301, kind: "draw", note: "Through battle smoke: Chen Yucheng (英王, the Heroic King) swings his spear; Li Xiucheng (忠王, the Loyal King) raises his flag", draw: generals },
  {
    b: 302,
    kind: "terrain",
    note: "3D lower Yangtze, May 1860: Li Xiucheng's feint toward Hangzhou breaks the siege of Nanjing; he sweeps east, takes Suzhou, bears down on Shanghai",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 119.2, lat: 31.0, dist: 1500, pitch: 60 },
      { at: 1, lon: 120.4, lat: 31.2, dist: 1200, pitch: 56 },
    ],
    date: "May 1860",
    layers: [
      { city: PL.nanjing, text: "TIANJING", capital: true, at: 0.02 },
      { route: [PL.nanjing, p(119.3, 30.9), HANGZHOU], color: "#b8322b", at: 0.08, dur: 0.2, dash: true },
      { route: [HANGZHOU, p(119.6, 31.0), PL.nanjing], color: "#f7bd2f", at: 0.28, dur: 0.15 },
      { route: [PL.nanjing, CHANGZHOU, SUZHOU, PL.shanghai], color: "#f7bd2f", at: 0.45, dur: 0.35 },
      { pin: SUZHOU, title: "SUZHOU", sub: "captured", at: 0.72 },
      { city: PL.shanghai, text: "SHANGHAI", capital: true, at: 0.85 },
    ],
  },
  { b: 303, kind: "draw", note: "Shanghai waterfront: a British consul with a telescope, a French officer pointing, a missionary praying hopefully: THE DECISIVE TURN", draw: watching },
  { b: 305, kind: "draw", note: "Envoys read the Heavenly King's edict 天王詔旨: EVERY FOREIGN RULER — A SUBJECT OF GOD'S CHINESE YOUNGER SON; their faces fall: THE ILLUSIONS VANISHED", draw: edicts },
  { b: 306, kind: "draw", note: "Beijing, October 1860: the Summer Palace pavilions burn; redcoats march past, a French officer with a torch", draw: summerPalace },
  { b: 306, w: 19, kind: "draw", note: "The Convention of Beijing signed: a British envoy writes, Prince Gong bows his head: HUGE TRADE PRIVILEGES · OPIUM LEGALIZED · INLAND RIVER RIGHTS", draw: convention },
  { b: 307, kind: "draw", note: "A Western merchant with money bags props up a wobbling Qing throne with a stick; inset: a Taiping soldier tears a treaty in two", draw: stake },
  { b: 308, kind: "draw", note: "Cixi's silhouette behind a yellow curtain; Prince Gong hands a seal to kneeling Zeng Guofan; a redcoat and an official shake on foreign aid", draw: regency },
];
