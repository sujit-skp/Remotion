// Part 2 (2:30–5:00): chapter 1 "The examination hall and the fever dream" — the exam system, the Hakka, young Hong,
// the first failure (beats 18–36). Every figure acts (user, 2026-12-10).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  Baby, Books, CJK, Candle, Chip, Coin, Desk, ExamCells, ExamGate, Fig, INK, Inkstone, Paddies, Panel, Pouch, ResultsBoard, Schoolroom, Stage, Stamp,
  Tag, Village, hand, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

const CAND = (i: number) => ({ outfit: "gown" as const, coat: ["#6f86b8", "#8a7aa8", "#6aa088", "#a8826a"][i % 4], trim: "#e9dcc0", hair: "queue" as const });
const BOY = { ...look("hongYoung"), coat: "#7d93c4" };
const KID = (i: number) => ({ ...look("farmer"), coat: ["#5b6f93", "#8a6a4a", "#5a8a6a"][i % 3] });
const DAD = { ...look("farmer"), coat: "#6a5a48", hat: "skullcap" as const, beard: "goatee" as const, beardColor: "#4d4843" };
const MUM = { ...look("hakkaWoman"), hat: "none" as const };
const BRO = { ...look("farmer"), coat: "#566a8a" };

// ---------------------------------------------------------------- b18: the examination stalls (moved from Part 1)
const stalls = (c: Ctx) => (
  <Stage c={c} z0={1.0} z1={1.08} focus={[960, 500]} over={<Chip text="CANTON · THE EXAMINATION HALL" o={ramp(c.abs, c.from + 0.3)} />}>
    <ExamCells sec={c.sec} />
  </Stage>
);

// ---------------------------------------------------------------- b20: tens of thousands pour in through the gate
const crowd = (c: Ctx) => {
  const s = c.sec;
  const lock = wf(20, "locked");
  return (
    <Stage c={c} z0={1} z1={1.1} focus={[960, 640]} over={<>
      <Chip text="GUANGZHOU (CANTON)" o={ramp(c.abs, wf(20, "Guangzhou"))} />
      <Tag x={960} y={150} text="TENS OF THOUSANDS OF CANDIDATES" o={ramp(c.abs, wf(20, "tens"))} />
      <Tag x={1500} y={330} text="LOCKED IN FOR DAYS" o={ramp(c.abs, lock)} />
    </>}>
      <rect width={1920} height={1080} fill="url(#tpSky)" />
      <ExamGate x={960} y={760} />
      <rect x={-20} y={760} width={1960} height={340} fill="#c9a77a" stroke={INK} strokeWidth={5} />
      {/* a guard at the gate checks names off a list */}
      <Fig x={1330} y={790} scale={0.66} facing={-1} {...look("qingSoldier")} holdR="scroll" rightArm={osc(s, 1.6, 55, 75)} nod={10} mood="stern" />
      {/* two streams of candidates with bedding on carrying poles, walking to the gate */}
      {Array.from({ length: 6 }, (_, i) => {
        const left = i % 2 === 0;
        const ph = ((s * 0.11 + i * 0.17) % 1);
        const x = left ? lerp(-150, 900, ph) : lerp(2070, 1030, ph);
        const y = lerp(1060, 800, ph);
        const sc = lerp(0.95, 0.62, ph);
        return <Fig key={i} x={x} y={y} scale={sc} facing={left ? 1 : -1} {...CAND(i)} walk={s * 6 + i} holdR={i % 3 === 0 ? "pole" : "book"} rightArm={i % 3 === 0 ? 112 : 45} mood={i % 2 ? "worried" : "stern"} />;
      })}
      {/* the gate doors swing shut at "locked" */}
      <rect x={870} y={630} width={lerp(0, 90, ramp(c.abs, lock, 0.6))} height={130} fill="#6b3f1e" stroke={INK} strokeWidth={4} />
      <rect x={1050 - lerp(0, 90, ramp(c.abs, lock, 0.6))} y={630} width={lerp(0, 90, ramp(c.abs, lock, 0.6))} height={130} fill="#6b3f1e" stroke={INK} strokeWidth={4} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b21: bedding, chamber pot, candles, inkstone
const kit = (c: Ctx) => {
  const s = c.sec;
  const items: [string, number, React.ReactNode][] = [
    ["BEDDING", wf(21, "bedding"), <g key="b" stroke={INK} strokeWidth={5}><rect x={-80} y={-50} width={160} height={70} rx={34} fill="#5a8ac8" /><path d="M -40 -50 L -40 20 M 30 -50 L 30 20" stroke="#3a5a8a" strokeWidth={6} /></g>],
    ["CHAMBER POT", wf(21, "chamber"), <g key="p" stroke={INK} strokeWidth={5}><path d="M -56 -60 L 56 -60 L 44 20 L -44 20 Z" fill="#9a8a70" /><rect x={-64} y={-72} width={128} height={16} rx={6} fill="#7a6a50" /></g>],
    ["CANDLES", wf(21, "candles"), <g key="c"><Candle x={-30} y={20} sec={s} h={80} /><Candle x={30} y={20} sec={s + 0.4} h={64} /></g>],
    ["INKSTONE", wf(21, "inkstone"), <g key="i" transform="scale(1.6)"><Inkstone x={0} y={10} /></g>],
  ];
  const f = { ...CAND(0), x: 300, y: 980, scale: 1.05, pose: "kneel" as const };
  return (
    <Stage c={c} z0={1.02} z1={1.06} focus={[900, 700]}>
      <rect width={1920} height={1080} fill="#5e3c22" />
      <rect x={0} y={0} width={1920} height={120} fill="#3d4a5c" stroke={INK} strokeWidth={5} />
      <rect x={0} y={880} width={1920} height={200} fill="#a9774a" stroke={INK} strokeWidth={5} />
      {/* the candidate unpacks his basket, setting each thing down */}
      <Fig {...f} lean={osc(s, 1.1, 6, 26)} rightArm={osc(s, 1.1, 60, 95)} leftArm={40} mood="worried" look={1} />
      {items.map(([label, at, art], i) => {
        const k = popIn(c.abs, at);
        const x = 690 + i * 330;
        return k > 0 ? (
          <g key={label} transform={`translate(${x} 720) scale(${k * 1.35})`}>
            {art}
            <text x={0} y={100} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.cream}>{label}</text>
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b22a: memorize hundreds of thousands of characters
const COLS = ["子曰學而時習之", "大學之道在明明德", "天命之謂性率性", "孟子見梁惠王王", "道千乘之國敬事", "君子務本本立而"];
const memorize = (c: Ctx) => {
  const s = c.sec;
  const f = { ...CAND(2), x: 1300, y: 1000, scale: 1.25, pose: "sit" as const, facing: -1 as const };
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[1100, 600]} over={<Tag x={600} y={980} text="HUNDREDS OF THOUSANDS OF CHARACTERS" o={ramp(c.abs, wf(22, "hundreds"))} />}>
      <rect width={1920} height={1080} fill="#4a301c" />
      {/* the classics scroll down the cell wall, column by column */}
      {COLS.map((col, i) =>
        Array.from(col).map((ch, j) => (
          <text key={`${i}${j}`} x={880 - i * 120} y={150 + j * 92} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={70} fill="#f3e2b4" opacity={ramp(s, 0.3 + i * 0.9 + j * 0.1, 0.3) * 0.85}>
            {ch}
          </text>
        )),
      )}
      <Books x={1660} y={880} n={Math.min(14, 3 + Math.floor(s * 1.6))} />
      <Desk x={1080} y={780} w={360} />
      <Candle x={960} y={780} sec={s} />
      <Fig {...f} lean={14} nod={osc(s, 1.2, 4, 14)} holdR="book" rightArm={osc(s, 2.4, 70, 84)} leftArm={70} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b22b: the eight-legged essay; no smudge, no taboo character
const essay = (c: Ctx) => {
  const s = c.sec;
  const smudge = wf(22, "smudged");
  const taboo = wf(22, "taboo");
  const legs = Math.min(8, Math.floor((c.abs - wf(22, "compose")) * 3));
  const blot = ramp(c.abs, smudge, 0.25);
  const f = { ...CAND(1), x: 330, y: 1000, scale: 1.2, pose: "sit" as const };
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={1300} y={150} text="THE EIGHT-LEGGED ESSAY · 八股文" o={ramp(c.abs, wf(22, "eight-legged"))} />
      <Tag x={1300} y={990} text="ONE SMUDGE OR TABOO CHARACTER = FAIL" o={ramp(c.abs, taboo)} />
    </>}>
      <rect width={1920} height={1080} fill="#5e3c22" />
      <Desk x={560} y={800} w={420} />
      <Candle x={420} y={800} sec={s} />
      <Fig {...f} lean={16} nod={10} holdR="brush" rightArm={osc(s, 0.8, 62, 80)} leftArm={50} mood={blot > 0 ? "surprised" : "stern"} />
      <Panel x={860} y={210} w={880} h={700} fill="#fbf3dc">
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} opacity={i < legs ? 1 : 0.18}>
            <rect x={1640 - i * 100} y={250} width={80} height={620} fill="none" stroke="#b9a37a" strokeWidth={3} />
            {Array.from({ length: 7 }, (_, j) => (
              <rect key={j} x={1664 - i * 100} y={280 + j * 82} width={32} height={50} rx={6} fill="#2a2420" opacity={i < legs ? 0.85 : 0} />
            ))}
          </g>
        ))}
        {blot > 0 && (
          <g>
            <path d={`M 1300 ${560} q 40 -70 90 -20 q 60 10 30 70 q 20 60 -50 60 q -60 30 -80 -30 q -50 -40 10 -80 Z`} fill="#111" transform={`translate(1350 590) scale(${blot}) translate(-1350 -590)`} />
            <g stroke={P.crimson} strokeWidth={22} strokeLinecap="round" opacity={ramp(c.abs, smudge + 0.4, 0.3)}>
              <line x1={950} y1={280} x2={1650} y2={850} />
              <line x1={1650} y1={280} x2={950} y2={850} />
            </g>
          </g>
        )}
      </Panel>
    </Stage>
  );
};

// ---------------------------------------------------------------- b24: the family gamble — and what one pass bought
const gamble = (c: Ctx) => {
  const s = c.sec;
  const give = wf(24, "lifted");
  const up = ramp(c.abs, give, 0.8);
  const perks: [string, number][] = [
    ["NO BEATINGS", wf(24, "beatings")],
    ["NO FORCED LABOR", wf(24, "forced")],
    ["GOVERNMENT OFFICE", wf(24, "government")],
  ];
  const dad = { ...DAD, x: 420, y: 960, scale: 1.05 };
  const son = { ...look("farmer"), coat: "#6a7aa0", x: 960, y: 960, scale: 1.05 };
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Chip text="THE FAMILY BET" o={ramp(c.abs, c.from + 0.2)} />}>
      <Schoolroom tablet={false} />
      <Desk x={420} y={790} w={300} />
      {Array.from({ length: Math.min(8, Math.floor(s * 1.4)) }, (_, i) => <Coin key={i} x={330 + (i % 4) * 30} y={782 - Math.floor(i / 4) * 12} r={14} />)}
      {/* father counts coins into the pouch; mother ties his bundle; the son rises into a scholar */}
      <Fig {...dad} lean={10} rightArm={osc(s, 0.9, 50, 80)} leftArm={40} nod={10} mood="worried" />
      <Pouch x={hand({ ...dad, rightArm: 70 }, 1, 70)[0] + 30} y={780} s={1.1} />
      <Fig x={1480} y={960} scale={1.05} facing={-1} {...MUM} lean={osc(s, 1.4, 8, 24)} rightArm={osc(s, 1.4, 70, 100)} leftArm={osc(s, 1.4, 100, 70)} mood="calm" />
      <rect x={1240} y={850} width={110} height={70} rx={30} fill="#5a8ac8" stroke={INK} strokeWidth={5} />
      <circle cx={960} cy={700} r={260 * up} fill="url(#tpGlow)" opacity={0.7 * up} />
      <g transform={`translate(0 ${-30 * up})`}>
        {up < 0.5 ? (
          <Fig {...son} holdR="book" rightArm={osc(s, 1.6, 40, 60)} nod={osc(s, 1.6, 0, 10)} mood="worried" />
        ) : (
          <Fig {...son} {...CAND(0)} hat="skullcap" holdR="scroll" rightArm={150} leftArm={osc(s, 1.2, 100, 130)} mood="happy" />
        )}
      </g>
      {perks.map(([t, at], i) => (
        <Tag key={t} x={960 + (i - 1) * 560} y={250} text={t} o={ramp(c.abs, at)} size={30} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b26a: born 1 January 1814 as Hong Huoxiu, a Hakka
const birth = (c: Ctx) => {
  const s = c.sec;
  const mum = { ...MUM, x: 860, y: 900, scale: 1.1, rightArm: 72, leftArm: 72 };
  const [bx, by] = hand(mum, 1, 72);
  return (
    <Stage c={c} z0={1.06} z1={1} focus={[900, 600]} over={<>
      <Chip text="HUA COUNTY · 1 JANUARY 1814" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={860} y={300} text="HONG HUOXIU 洪火秀" o={ramp(c.abs, wf(26, "Hong"))} />
      <Tag x={1480} y={300} text="HAKKA 客家 · “GUEST PEOPLE”" o={ramp(c.abs, wf(26, "guest"))} />
    </>}>
      <Village sec={s} g={860} />
      {/* mother rocks the baby, father pastes up a red good-luck sheet, an older brother carries water in */}
      <g transform={`rotate(${osc(s, 1.6, -5, 5)} ${bx - 60} ${by})`}>
        <Fig {...mum} mood="happy" look={1} nod={12} />
        <Baby x={bx - 60} y={by - 10} s={1.1} />
      </g>
      <rect x={1250} y={430} width={60} height={160} fill="#c8323a" stroke={INK} strokeWidth={4} opacity={ramp(s, 1.6, 0.4)} />
      <Fig x={1170} y={900} scale={1.1} {...DAD} rightArm={lerp(60, 150, ramp(s, 0.4, 1.2))} leftArm={lerp(30, 140, ramp(s, 0.4, 1.2))} holdR="scroll" mood="happy" look={1} />
      <Fig x={lerp(-100, 420, Math.min(1, s / 6))} y={920} scale={0.85} {...BRO} walk={s * 6} holdR="pole" rightArm={112} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b26b–27: the Hakka came south and took the hills nobody wanted
const migrants = (c: Ctx) => {
  const s = c.sec;
  const wallK = ramp(c.abs, wf(27, "insular"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1200, 500]} over={<>
      <Tag x={420} y={1010} text="PUNTI 本地 · THE VALLEY FLOOR" o={ramp(c.abs, wf(26, "Punti"))} />
      <Tag x={1380} y={110} text="HAKKA · THE STEEP ROCKY HILLS" o={ramp(c.abs, wf(26, "rocky"))} />
      <Tag x={1380} y={180} text="INSULAR · SELF-RELIANT" o={wallK} size={24} />
    </>}>
      <rect width={1920} height={1080} fill="url(#tpSky)" />
      {/* steep grey-green hill on the right with a path zig-zagging up */}
      <path d="M 700 1080 L 1100 560 Q 1300 300 1520 330 Q 1760 360 1940 260 L 1940 1080 Z" fill="#8a9a78" stroke={INK} strokeWidth={6} />
      {[[1240, 640], [1500, 520], [1700, 700], [1380, 860], [1780, 900]].map(([rx, ry]) => (
        <path key={rx} d={`M ${rx - 60} ${ry} L ${rx - 30} ${ry - 50} L ${rx + 30} ${ry - 56} L ${rx + 64} ${ry} Z`} fill="#a7a99a" stroke={INK} strokeWidth={4} />
      ))}
      <path d="M 820 1080 L 1250 820 L 1080 700 L 1420 520" fill="none" stroke="#d9c38a" strokeWidth={22} strokeLinecap="round" />
      {/* the Hakka walled village on the top */}
      <g opacity={0.35 + 0.65 * wallK}>
        <path d="M 1450 360 Q 1640 250 1830 360 L 1830 420 L 1450 420 Z" fill="#c9a06a" stroke={INK} strokeWidth={5} />
        <path d="M 1430 365 Q 1640 230 1850 365 Q 1640 270 1430 365 Z" fill="#4a5566" stroke={INK} strokeWidth={5} />
        <rect x={1610} y={370} width={60} height={50} fill="#3a2414" stroke={INK} strokeWidth={4} />
      </g>
      <Fig x={1820} y={430} scale={0.42} facing={-1} {...look("farmer")} holdR="hammer" rightArm={osc(s, 0.8, 100, 160)} mood="stern" />
      {/* flat valley farms of the Punti on the left */}
      <path d="M -20 760 Q 400 720 860 780 L 760 1080 L -20 1080 Z" fill="#7ec26a" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M -20 ${820 + i * 60} Q 380 ${790 + i * 60} ${800 - i * 20} ${840 + i * 60}`} stroke="#5fa04f" strokeWidth={5} fill="none" />)}
      <Fig x={300} y={900} scale={0.6} {...look("farmer")} coat="#8a6a4a" holdR="shovel" lean={30} rightArm={osc(s, 1.2, 40, 70)} mood="calm" />
      {/* a file of migrants climbing the path with poles and bundles */}
      {Array.from({ length: 4 }, (_, i) => {
        const ph = Math.min(1, (s / 13) * 0.45 + i * 0.2);
        const x = lerp(840, 1240, ph);
        const y = lerp(1060, 830, ph);
        return <Fig key={i} x={x} y={y} scale={lerp(0.66, 0.5, ph)} {...(i % 2 ? look("hakkaWoman") : look("farmer"))} walk={s * 5 + i} holdR={i % 2 ? "none" : "pole"} rightArm={i % 2 ? osc(s, 0.9, 20, 40) : 112} lean={10} mood="stern" />;
      })}
      <g opacity={ramp(c.abs, wf(26, "south"), 0.5)}>
        <path d="M 600 120 L 600 330" stroke={P.crimson} strokeWidth={18} strokeLinecap="round" />
        <path d="M 560 300 L 600 360 L 640 300 Z" fill={P.crimson} stroke={P.crimson} strokeWidth={6} strokeLinejoin="round" />
        <text x={600} y={95} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>FROM NORTHERN CHINA</text>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b28: Hakka women: unbound feet, timber, terraces, spears
const women = (c: Ctx) => {
  const s = c.sec;
  const spear = ramp(c.abs, wf(28, "spears"), 0.5);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 700]} over={<>
      <Tag x={960} y={110} text="HAKKA WOMEN DID NOT BIND THEIR FEET" o={ramp(c.abs, wf(28, "bind"))} />
    </>}>
      <Village sec={s} g={700} houses={false} />
      <Paddies sec={s} top={700} rows={3} />
      {/* one hauls timber on a pole across the dyke, one plants rice beside her husband, one takes up a spear */}
      <Fig x={lerp(-160, 760, Math.min(1, s / 9))} y={735} scale={0.75} {...look("hakkaWoman")} walk={s * 6} holdR="pole" rightArm={112} mood="stern" />
      <Fig x={640} y={960} scale={0.95} {...look("hakkaWoman")} hat="hakka" lean={44} nod={14} rightArm={osc(s, 1.3, 10, 40)} leftArm={osc(s, 1.3, 40, 10)} mood="calm" />
      <Fig x={1200} y={960} scale={0.95} facing={-1} {...look("farmer")} holdR="shovel" lean={34} rightArm={osc(s, 1.5, 30, 70)} mood="calm" />
      <Fig x={1600} y={1000} scale={1.0} facing={-1} {...look("hakkaWoman")} coat="#3f5f9f" holdR={spear > 0 ? "spear" : "none"} rightArm={lerp(14, 40, spear)} leftArm={lerp(14, 60, spear)} mood={spear > 0 ? "angry" : "calm"} look={-1} walk={spear > 0 && spear < 1 ? s * 6 : undefined} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b29–30: age five; the Four Books by heart
const memory = (c: Ctx) => {
  const s = c.sec;
  const books: [string, number][] = [
    ["大學", wf(30, "Four") + 0.0],
    ["中庸", wf(30, "Four") + 0.35],
    ["論語", wf(30, "Books") + 0.2],
    ["孟子", wf(30, "Books") + 0.55],
  ];
  const teacher = { ...look("liangFa"), hat: "skullcap" as const, coat: "#4a4a5a", beard: "long" as const, beardColor: "#8a8a8a", x: 1380, y: 960, scale: 1.0, pose: "sit" as const, facing: -1 as const };
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 600]} over={<>
      <Chip text="THE VILLAGE SCHOOL" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={760} y={560} text="AGE 5 · A PHOTOGRAPHIC MEMORY" o={ramp(c.abs, wf(29, "five"))} />
    </>}>
      <Schoolroom />
      {/* little Hong recites with his back to the book (the old "backing the book"), the teacher follows along */}
      <Fig x={900} y={960} scale={0.62} facing={-1} {...BOY} holdR="none" rightArm={osc(s, 1.4, 20, 40)} leftArm={20} nod={osc(s, 0.7, -6, 6)} mood="happy" />
      <Fig {...teacher} holdR="book" rightArm={osc(s, 2.2, 70, 85)} nod={osc(s, 1.4, 4, 14)} mood="happy" />
      <Fig x={350} y={980} scale={0.56} {...KID(0)} pose="sit" lean={18} nod={12} holdR="brush" rightArm={osc(s, 0.9, 60, 76)} mood="worried" />
      <Desk x={430} y={900} w={160} />
      {books.map(([t, at], i) => {
        const k = popIn(c.abs, at);
        return k > 0 ? (
          <g key={t} transform={`translate(${640 + i * 220} 230) scale(${k})`}>
            <rect x={-80} y={-100} width={160} height={200} rx={8} fill={["#5a6f9a", "#9a5a4a", "#5a8a6a", "#b08a3a"][i]} stroke={INK} strokeWidth={6} />
            <rect x={-52} y={-80} width={60} height={160} fill="#fbf3dc" stroke={INK} strokeWidth={3} />
            {Array.from(t).map((ch, j) => <text key={j} x={-22} y={-22 + j * 70} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={48} fill={INK}>{ch}</text>)}
          </g>
        ) : null;
      })}
      <text x={970} y={400} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK} opacity={ramp(c.abs, wf(30, "heart"))}>THE FOUR BOOKS — BY HEART</text>
    </Stage>
  );
};

// ---------------------------------------------------------------- b31: the headman father pays for school, coin by coin
const headman = (c: Ctx) => {
  const s = c.sec;
  const pay = ramp(c.abs, wf(31, "keep"), 0.8);
  const dad = { ...DAD, x: 760, y: 960, scale: 1.1, rightArm: lerp(60, 95, pay) };
  const [hx, hy] = hand(dad, 1, dad.rightArm);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Tag x={760} y={300} text="HIS FATHER · ELECTED VILLAGE HEADMAN" o={ramp(c.abs, wf(31, "elected"))} />
    </>}>
      <Village sec={s} g={860} />
      <Desk x={460} y={820} w={260} />
      <path d="M 420 820 L 410 760 Q 460 740 510 760 L 500 820 Z" fill="#9a8a70" stroke={INK} strokeWidth={4} />
      {/* he digs the last coppers out of the jar and hands them to the teacher */}
      <Fig {...dad} lean={lerp(20, 6, pay)} leftArm={osc(s, 0.8, 40, 70)} mood="worried" />
      <Coin x={hx} y={hy - 4} r={18} />
      <Fig x={1180} y={960} scale={1.05} facing={-1} {...look("liangFa")} hat="skullcap" coat="#4a4a5a" beard="long" beardColor="#8a8a8a" holdR="none" rightArm={lerp(20, 80, pay)} nod={8} mood="calm" />
      <Fig x={lerp(1900, 1520, Math.min(1, s / 3))} y={960} scale={0.62} facing={-1} {...BOY} holdR="book" rightArm={45} walk={s < 3 ? s * 6 : undefined} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b32: his brothers bent double in the mud
const brothers = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[960, 700]} over={<Tag x={960} y={120} text="HIS OLDER BROTHERS" o={ramp(c.abs, wf(32, "older"))} />}>
      <Village sec={s} g={660} houses />
      <Paddies sec={s} top={660} rows={3} />
      {/* little Hong walks along the dyke to school, books under his arm */}
      <Fig x={lerp(-60, 1900, Math.min(1, s / 6.5))} y={700} scale={0.42} {...BOY} holdR="book" rightArm={45} walk={s * 7} mood="calm" />
      <Fig x={560} y={990} scale={1.05} {...BRO} lean={48} nod={16} holdR="shovel" rightArm={osc(s, 1.1, 20, 60)} leftArm={osc(s, 1.1, 50, 20)} mood="worried" />
      <Fig x={1240} y={990} scale={1.05} facing={-1} {...BRO} coat="#6a5a48" lean={50} nod={18} rightArm={osc(s, 1.3, 10, 40)} leftArm={osc(s, 1.3, 40, 10)} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b33–34: 1827: first in the county test — then failed in Canton
const topped = (c: Ctx) => {
  const s = c.sec;
  const fail = wf(34, "failed");
  const dim = ramp(c.abs, wf(34, "walked"), 0.8);
  const jump = (p: number) => Math.abs(Math.sin(s * 5 + p)) * 30 * (1 - dim);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 560]} over={<>
      <Chip text="1827 · HONG IS 13" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1360} y={180} text="FIRST IN THE COUNTY TEST" o={ramp(c.abs, wf(33, "topped")) * (1 - dim)} />
      <Stamp x={960} y={420} year="1827 · CANTON" text="FAILED" k={ramp(c.abs, fail, 0.22)} />
    </>}>
      <Village sec={s} g={900} />
      <ResultsBoard x={1360} y={680} hi={ramp(c.abs, wf(33, "topped"))} />
      {/* Hong points at his name; the village dances, a neighbour sets off firecrackers */}
      <Fig x={1000} y={960} scale={0.8} {...BOY} holdR="none" rightArm={dim > 0.5 ? 10 : 125} leftArm={20} mood={ramp(c.abs, fail) > 0 ? "worried" : "happy"} look={1} />
      <Fig x={300} y={960 - jump(0)} scale={0.9} {...DAD} rightArm={osc(s, 0.6, 120, 160)} leftArm={osc(s, 0.6, 160, 120)} mood="happy" />
      <Fig x={560} y={960 - jump(1.5)} scale={0.9} {...MUM} rightArm={osc(s, 0.7, 110, 150)} leftArm={osc(s, 0.7, 150, 110)} mood="happy" />
      <Fig x={1720} y={980} scale={0.9} facing={-1} {...BRO} holdR="pole" rightArm={120} mood="happy" />
      {(1 - dim) > 0.05 &&
        Array.from({ length: 8 }, (_, i) => {
          const a = s * 7 + i * 0.8;
          return <circle key={i} cx={1560 + Math.cos(a) * (30 + (i * 9) % 40)} cy={700 + Math.sin(a) * (30 + (i * 7) % 40)} r={7} fill={i % 2 ? "#ffd23a" : P.crimson} opacity={1 - dim} />;
        })}
      <rect width={1920} height={1080} fill="#1c2448" opacity={0.55 * dim} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b35–36a: the savings run out; back to the fields
const fields = (c: Ctx) => {
  const s = c.sec;
  const tip = ramp(s, 0.4, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 700]} over={<>
      <Tag x={380} y={300} text="THE SAVINGS RUN OUT" o={ramp(c.abs, c.from + 0.3)} />
    </>}>
      <Village sec={s} g={760} />
      <Paddies sec={s} top={760} rows={2} />
      {/* the empty jar tips over; one last coin rolls out */}
      <g transform={`rotate(${-tip * 80} 380 560)`}>
        <path d="M 330 560 L 320 470 Q 380 446 440 470 L 430 560 Z" fill="#9a8a70" stroke={INK} strokeWidth={5} />
      </g>
      <Coin x={lerp(320, 180, ramp(s, 0.9, 1.2))} y={548} r={14} />
      <Fig x={1080} y={990} scale={1.1} {...look("hongYoung")} holdR="shovel" lean={36} nod={10} rightArm={osc(s, 1.2, 30, 75)} leftArm={osc(s, 1.2, 60, 30)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b36b: teacher by day, student by night
const teacher = (c: Ctx) => {
  const s = c.sec;
  const night = ramp(c.abs, wf(36, "nights"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} vig={false} over={<>
      <Tag x={480} y={1010} text="VILLAGE SCHOOLTEACHER" o={ramp(c.abs, wf(36, "schoolteacher"))} />
      <Tag x={1440} y={1010} text="NIGHTS: THE NEXT EXAM" o={night} />
    </>}>
      <defs>
        <clipPath id="tpTeachL"><rect x={0} y={0} width={958} height={1080} /></clipPath>
        <clipPath id="tpTeachR"><rect x={962} y={0} width={958} height={1080} /></clipPath>
      </defs>
      <g clipPath="url(#tpTeachL)">
        <Schoolroom />
        <rect x={100} y={460} width={300} height={220} fill="#2f3a2a" stroke={INK} strokeWidth={6} />
        {Array.from("學而時習").map((ch, i) => <text key={i} x={140 + i * 70} y={590} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={54} fill="#f4f0e0">{ch}</text>)}
        <Fig x={500} y={960} scale={0.95} facing={-1} {...look("hongYoung")} holdR="book" rightArm={osc(s, 2, 115, 135)} leftArm={40} mood="stern" />
        {[0, 1, 2].map((i) => <Fig key={i} x={700 + i * 115} y={1010} scale={0.5} {...KID(i)} pose="sit" facing={-1} lean={16} nod={10} holdR="brush" rightArm={osc(s + i * 0.3, 0.9, 60, 76)} mood="calm" />)}
      </g>
      <g clipPath="url(#tpTeachR)" opacity={0.35 + 0.65 * night}>
        <g transform="translate(962 0)">
          <Schoolroom night tablet={false} />
          <Desk x={520} y={800} w={380} />
          <Candle x={380} y={800} sec={s} />
          <Inkstone x={600} y={800} />
          <Books x={760} y={800} n={5} />
          <Fig x={420} y={1000} scale={1.05} {...look("hongYoung")} pose="sit" lean={18} nod={12} holdR="none" rightArm={osc(s, 0.7, 58, 72)} leftArm={60} mood="worried" />
        </g>
      </g>
      <rect x={956} y={0} width={8} height={1080} fill={INK} />
    </Stage>
  );
};

export const p2: Shot[] = [
  { b: 18, kind: "draw", note: "The Canton examination stalls in cross-section: rows of candidates writing", draw: stalls },
  { b: 19, kind: "close", note: "Host: for over a thousand years the exam was the spine of Chinese society", heading: "1,000 YEARS: THE SPINE OF CHINA", mood: "smug" },
  { b: 20, kind: "draw", note: "The 貢院 gate in Guangzhou: two streams of candidates with bedding poles walk in, a guard ticks names off, the doors shut (LOCKED IN FOR DAYS)", draw: crowd },
  { b: 21, kind: "draw", note: "In a cell: a kneeling candidate unpacks; bedding, chamber pot, candles, inkstone pop up on the word", draw: kit, sfx: [[0.15, "pin"], [0.35, "pin"], [0.55, "pin"], [0.8, "pin"]] },
  { b: 22, kind: "draw", note: "A candidate memorizing at his desk by candle; the classics scroll down the cell wall, the book pile grows", draw: memorize },
  { b: 22, w: 20, kind: "draw", note: "The eight-legged essay: eight columns fill in, an ink blot lands, a red X — one smudge or taboo character = fail", draw: essay },
  { b: 23, kind: "card", note: "Pass rate below 1% at the prefectural and provincial tiers", title: "THE ODDS", host: "r", mood: "grumpy", body: { dots: { n: 100, hi: 1, big: "< 1%", caption: "passed at the prefectural and provincial tiers", cols: 25 } } },
  { b: 24, kind: "draw", note: "The family bet: father counts coins into a pouch, mother ties the bedding, the son rises into a scholar; NO BEATINGS / NO FORCED LABOR / GOVERNMENT OFFICE", draw: gamble },
  {
    b: 25,
    kind: "terrain",
    note: "3D Guangdong: Canton and Hua County, 30 miles north",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 113.0, lat: 22.2, dist: 900, pitch: 62 },
      { at: 1, lon: 113.3, lat: 23.05, dist: 260, pitch: 52 },
    ],
    layers: [
      { city: PL.canton, text: "CANTON (GUANGZHOU)", capital: true, dy: 46, at: 0.1 },
      { city: PL.huaxian, text: "HUA COUNTY", dy: -40, at: 0.4 },
      { route: [PL.canton, PL.huaxian], color: "#f7bd2f", at: 0.5, dur: 0.25, dash: true },
      { label: [113.62, 23.26], text: "30 MILES", size: 34, at: 0.65 },
    ],
  },
  { b: 26, kind: "draw", note: "Hua County 1814: mother rocks baby Hong Huoxiu (洪火秀), father pastes up a red sheet, a brother carries water; HAKKA 客家 'guest people'", draw: birth },
  { b: 26, w: 17, kind: "draw", note: "Hakka migrants climb a steep rocky hill path from the north; Punti farm the valley floor; a walled Hakka village on top, a man building its wall (INSULAR · SELF-RELIANT)", draw: migrants },
  { b: 28, kind: "draw", note: "Rice terraces: a Hakka woman hauls timber on a pole, another plants rice beside her husband, a third takes up a spear", draw: women },
  { b: 29, kind: "draw", note: "Village school: little Hong (5) recites with his back to the book, the old teacher follows; the Four Books 大學 中庸 論語 孟子 pop up", draw: memory, sfx: [[0.55, "card"], [0.65, "card"], [0.75, "card"], [0.85, "card"]] },
  { b: 31, kind: "draw", note: "His father, the elected village headman, digs coins out of the jar and pays the teacher; little Hong runs in with his book", draw: headman },
  { b: 32, kind: "draw", note: "Two older brothers bent double in the paddy mud while little Hong walks the dyke to school", draw: brothers },
  { b: 33, kind: "draw", note: "1827: the posted results, 洪火秀 first; Hong (13) points at his name, the family dances, firecrackers — then dusk falls and FAILED 1827 CANTON slams down", draw: topped, sfx: [[0.88, "pin"]] },
  { b: 35, kind: "draw", note: "The empty savings jar tips over, one last coin rolls out; Hong digging in the fields", draw: fields },
  { b: 36, w: 10, kind: "draw", note: "Split: by day Hong teaches village boys at a blackboard; by night he grinds ink and studies by candle for the next exam", draw: teacher },
];
