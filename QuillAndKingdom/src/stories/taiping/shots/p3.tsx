// Part 3 (5:00–7:30): chapter 1 continued — Canton 1836, Liang Fa's booklets, the 1837 failure, the collapse and the
// forty-day fever vision (beats 37–58). Every figure acts (user, 2026-12-10). The vision is framed as Hong's own account.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Bean } from "../../../kit/Bean";
import {
  Books, CJK, Candle, Chip, Clouds, Desk, ExamGate, Fig, Heart, INK, Idol, Palace, Panel, ResultsBoard, Schoolroom, Sedan, Ship, Shophouse, Stage, Stamp,
  Tag, Village, hand, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

const HONG = look("hongYoung");
const KID = (i: number) => ({ ...look("farmer"), coat: ["#5b6f93", "#8a6a4a", "#5a8a6a"][i % 3] });
const DAD = { ...look("farmer"), coat: "#6a5a48", hat: "skullcap" as const, beard: "goatee" as const, beardColor: "#4d4843" };
const MUM = { ...look("hakkaWoman"), hat: "none" as const };
const BRO = { ...look("farmer"), coat: "#566a8a" };
const FATHER = { outfit: "dragon" as const, coat: "#25222c", trim: P.gold, hat: "crown" as const, hair: "long" as const, hairColor: "#f2c14e", beard: "long" as const, beardColor: "#f2c14e" };
const GOLD_SKY = (
  <g>
    <rect width={1920} height={1080} fill="#2a2450" />
    <circle cx={960} cy={420} r={900} fill="url(#tpGlow)" opacity={0.45} />
  </g>
);
const VISION = (c: Ctx) => <Tag x={1500} y={1030} text="HIS VISION, AS HE LATER TOLD IT" o={ramp(c.abs, c.from + 0.3)} size={22} />;

// ---------------------------------------------------------------- b37: 1836, back to Canton at 22
const backToCanton = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[1300, 600]} over={<Chip text="1836 · HONG IS 22" o={ramp(c.abs, c.from + 0.2)} />}>
      <Village sec={s} g={820} houses={false} />
      {/* Canton's wall and gate on the horizon */}
      <rect x={1180} y={560} width={760} height={200} fill="#8f949c" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={1180 + i * 86} y={530} width={50} height={32} fill="#9aa0a8" stroke={INK} strokeWidth={4} />)}
      <path d="M 1440 760 L 1440 660 Q 1500 610 1560 660 L 1560 760 Z" fill="#2a1d14" stroke={INK} strokeWidth={5} />
      <path d="M 1380 560 L 1400 500 L 1600 500 L 1620 560 Z" fill="#3d4a5c" stroke={INK} strokeWidth={5} />
      <path d="M -20 1080 Q 700 900 1500 770 L 1560 770 Q 900 940 600 1080 Z" fill="#d9c38a" stroke={INK} strokeWidth={4} />
      <Fig x={lerp(260, 900, Math.min(1, s / 5))} y={lerp(1040, 900, Math.min(1, s / 5))} scale={lerp(1.0, 0.8, Math.min(1, s / 5))} {...HONG} holdR="pole" rightArm={112} walk={s * 6} mood="stern" />
      <Fig x={lerp(1420, 1180, (s % 6) / 6)} y={800} scale={0.45} facing={-1} {...look("farmer")} holdR="pole" rightArm={112} walk={s * 6} mood="calm" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b38: silver, tea and opium meet in Canton
const trade = (c: Ctx) => {
  const s = c.sec;
  const items: [string, number, string][] = [
    ["EUROPEAN SILVER", wf(38, "silver"), "#d7dde3"],
    ["CHINESE TEA", wf(38, "tea"), "#7a9a4a"],
    ["SMUGGLED BRITISH OPIUM", wf(38, "opium"), "#5a3a2a"],
  ];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 700]} over={<Chip text="CANTON · THE WATERFRONT" o={ramp(c.abs, c.from + 0.2)} />}>
      <rect width={1920} height={1080} fill="url(#tpSky)" />
      <Clouds sec={s} />
      <rect x={0} y={560} width={1920} height={200} fill="#5d9ac2" stroke={INK} strokeWidth={5} />
      <Ship x={180} y={640} sec={s} s={0.8} />
      <Ship x={1560} y={650} sec={s} s={0.75} junk />
      <rect x={0} y={760} width={1920} height={320} fill="#b59a72" stroke={INK} strokeWidth={5} />
      {/* a sailor carries a silver chest off, a porter brings tea, a smuggler hauls an opium chest */}
      <Fig x={lerp(160, 620, (s % 7) / 7)} y={990} scale={0.95} {...look("stevens")} coat="#2b3a5a" hair="western" hairColor="#c08a40" holdR="keg" rightArm={100} leftArm={100} walk={s * 6} mood="stern" />
      <Fig x={lerp(1780, 1280, (s % 7) / 7)} y={990} scale={0.95} facing={-1} {...look("farmer")} holdR="pole" rightArm={112} walk={s * 6 + 1} mood="calm" />
      <Fig x={960} y={1000} scale={0.95} {...look("farmer")} coat="#4a3a30" lean={28} rightArm={osc(s, 1.4, 50, 80)} leftArm={osc(s, 1.4, 80, 50)} mood="sly" look={-1} />
      <rect x={870} y={870} width={130} height={90} fill="#6b4a2a" stroke={INK} strokeWidth={5} />
      {items.map(([t, at, col], i) => {
        const k = popIn(c.abs, at);
        const x = 420 + i * 540;
        return k > 0 ? (
          <g key={t} transform={`translate(${x} 300) scale(${k})`}>
            <rect x={-110} y={-80} width={220} height={150} rx={12} fill={col} stroke={INK} strokeWidth={6} />
            {i === 0 && [0, 1, 2].map((j) => <ellipse key={j} cx={-40 + j * 40} cy={-5} rx={28} ry={14} fill="#f4f6f8" stroke={INK} strokeWidth={3} />)}
            {i === 1 && <text x={0} y={20} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={70} fill={P.cream}>茶</text>}
            {i === 2 && <text x={0} y={20} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill="#f0d8b0">OPIUM</text>}
            <text x={0} y={120} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>{t}</text>
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b39: foreigners penned on a riverfront strip; ships choke the river
const factories = (c: Ctx) => {
  const s = c.sec;
  const ideas = ramp(c.abs, wf(39, "ideas"), 1.4);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<>
      <Tag x={960} y={430} text="FOREIGNERS CONFINED TO A RIVERFRONT STRIP" o={ramp(c.abs, wf(39, "confined"))} />
      <Tag x={1400} y={1010} text="THE PEARL RIVER" o={ramp(c.abs, wf(39, "Pearl"))} />
    </>}>
      <rect width={1920} height={1080} fill="url(#tpSky)" />
      {/* the city wall behind, then the narrow strip of foreign factories with their flags */}
      <rect x={-20} y={300} width={1960} height={160} fill="#8f949c" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 21 }, (_, i) => <rect key={i} x={i * 96 - 20} y={270} width={60} height={32} fill="#9aa0a8" stroke={INK} strokeWidth={4} />)}
      {[200, 560, 920, 1280, 1640].map((x, i) => (
        <g key={x} stroke={INK} strokeWidth={5}>
          <rect x={x - 140} y={470} width={280} height={170} fill={["#f2e6cc", "#e8d8b8", "#f4ead2"][i % 3]} />
          {[0, 1, 2, 3].map((j) => <rect key={j} x={x - 116 + j * 62} y={500} width={36} height={50} fill="#6aa0c8" strokeWidth={3} />)}
          <line x1={x} y1={470} x2={x} y2={370} strokeWidth={4} />
          <rect x={x} y={372} width={60} height={38} fill={["#c8323a", "#2552c4", "#e8e8e8", "#c8323a", "#2f7a3a"][i]} strokeWidth={3} />
        </g>
      ))}
      <rect x={-20} y={640} width={1960} height={40} fill="#c9a77a" stroke={INK} strokeWidth={4} />
      {/* merchants pace the strip */}
      <Fig x={lerp(300, 900, osc(s, 8, 0, 1))} y={680} scale={0.42} {...look("ward")} walk={s * 6} mood="sly" />
      <Fig x={lerp(1500, 1100, osc(s, 9, 0, 1))} y={680} scale={0.42} facing={-1} {...look("stevens")} walk={s * 6 + 2} holdR="book" rightArm={40} mood="calm" />
      <rect x={-20} y={680} width={1960} height={420} fill="#4f8fbd" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 7 }, (_, i) => (
        <Ship key={i} x={((i * 300 + s * 18) % 2300) - 200} y={800 + (i % 2) * 130} sec={s + i} s={0.5 + (i % 2) * 0.12} junk={i % 3 === 1} flag={["#c8323a", "#2552c4", "#2f7a3a"][i % 3]} />
      ))}
      {/* booklets flutter over the wall */}
      {ideas > 0 &&
        Array.from({ length: 6 }, (_, i) => {
          const px = 300 + i * 260 + 40 * Math.sin(s * 2 + i);
          const py = lerp(620, 160, Math.min(1, ideas * 1.2 - i * 0.08));
          return <rect key={i} x={px} y={py} width={44} height={56} rx={4} fill="#f3e2b4" stroke={INK} strokeWidth={4} transform={`rotate(${20 * Math.sin(s * 3 + i)} ${px + 22} ${py + 28})`} />;
        })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b40–41: near the exam halls, Hong stops to listen
const preachers = (c: Ctx) => {
  const s = c.sec;
  const stop = ramp(c.abs, wf(40, "stopped"), 0.6);
  return (
    <Stage c={c} z0={1.06} z1={1} focus={[960, 640]} over={<>
      <Tag x={520} y={1030} text="EDWIN STEVENS · AMERICAN MISSIONARY" o={ramp(c.abs, wf(40, "Edwin"))} size={22} />
      <Tag x={900} y={150} text="LIANG FA · AN EARLY CHINESE CONVERT" o={ramp(c.abs, wf(41, "first"))} size={22} />
    </>}>
      <rect width={1920} height={1080} fill="url(#tpSky)" />
      <Clouds sec={s} />
      <ExamGate x={1500} y={700} s={0.6} />
      <Shophouse x={-60} w={420} h={430} wall="#e9d3a6" sign="書坊" lantern={s * 1.7} />
      <Shophouse x={380} w={360} h={470} wall="#f2c98a" sign="茶" lantern={s * 1.7 + 1} />
      <rect x={0} y={780} width={1920} height={300} fill="#c9a77a" stroke={INK} strokeWidth={5} />
      {/* candidates hurry past to the hall */}
      <Fig x={lerp(800, 1600, (s % 9) / 9)} y={800} scale={0.5} {...look("hongYoung")} coat="#8a7aa8" walk={s * 6} holdR="book" rightArm={45} mood="worried" />
      <Fig x={lerp(700, 1500, ((s + 4) % 9) / 9)} y={810} scale={0.5} {...look("hongYoung")} coat="#6aa088" walk={s * 6 + 1} holdR="pole" rightArm={112} mood="stern" />
      <Fig x={520} y={990} scale={1.1} {...look("stevens")} rightArm={osc(s, 2.6, 125, 150)} holdR="book" leftArm={osc(s, 1.8, 30, 70)} mood="happy" look={1} />
      <Fig x={900} y={990} scale={1.1} {...look("liangFa")} rightArm={osc(s, 2.2, 60, 80)} mood="happy" look={1} nod={osc(s, 2, -3, 3)} />
      {/* Hong walks in with his bedding pole, stops, sets it down and listens */}
      <Fig x={lerp(1800, 1380, stop)} y={990} scale={1.1} facing={-1} {...HONG} holdR={stop < 1 ? "pole" : "none"} rightArm={stop < 1 ? 112 : 20} walk={stop < 1 ? s * 6 : undefined} lean={stop >= 1 ? 8 : 0} nod={stop >= 1 ? osc(s, 2.4, 0, 8) : 0} mood="calm" look={1} />
      {stop >= 1 && <g stroke={INK} strokeWidth={4}><line x1={1460} y1={980} x2={1700} y2={980} stroke="#8a5a2b" strokeWidth={8} /><rect x={1440} y={930} width={60} height={50} fill="#d9a85a" /><rect x={1660} y={930} width={60} height={50} fill="#d9a85a" /></g>}
    </Stage>
  );
};

// ---------------------------------------------------------------- b42: nine thin booklets
const booklets = (c: Ctx) => {
  const s = c.sec;
  const n0 = wf(42, "nine");
  const liang = { ...look("liangFa"), x: 420, y: 1010, scale: 1.4, rightArm: 75, holdR: "none" as const };
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1100, 500]} over={<Tag x={1180} y={180} text="勸世良言 · “GOOD WORDS FOR EXHORTING THE AGE”" o={ramp(c.abs, wf(42, "Good"))} />}>
      <rect width={1920} height={1080} fill="#e9c38f" />
      <rect width={1920} height={1080} fill="url(#tpShade)" />
      <Fig {...liang} leftArm={osc(s, 1.6, 30, 55)} mood="happy" look={1} nod={6} />
      {Array.from({ length: 9 }, (_, i) => {
        const k = popIn(c.abs, n0 + 0.1 + i * 0.12);
        const x = 760 + (i % 5) * 220 + (i >= 5 ? 110 : 0);
        const y = i < 5 ? 470 : 760;
        return k > 0 ? (
          <g key={i} transform={`translate(${x} ${y}) scale(${k}) rotate(${(i % 3) * 3 - 3})`}>
            <rect x={-70} y={-110} width={140} height={200} rx={6} fill={i % 2 ? "#e8d29a" : "#f3e2b4"} stroke={INK} strokeWidth={5} />
            <line x1={-56} y1={-110} x2={-56} y2={90} stroke={P.crimson} strokeWidth={4} />
            <text x={10} y={10} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={54} fill={P.crimsonDeep}>{"一二三四五六七八九"[i]}</text>
          </g>
        ) : null;
      })}
      <text x={1200} y={1000} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK} opacity={ramp(c.abs, wf(42, "written"))}>NINE BOOKLETS · WRITTEN BY LIANG HIMSELF</text>
    </Stage>
  );
};

// ---------------------------------------------------------------- b43: not a Bible — a patchwork
const patchwork = (c: Ctx) => {
  const s = c.sec;
  const parts: [string, number, React.ReactNode][] = [
    ["TRANSLATED SCRIPTURE", wf(43, "translated"), <g key="a">{[0, 1, 2, 3].map((r) => <line key={r} x1={-90} y1={-60 + r * 34} x2={90} y2={-60 + r * 34} stroke="#6b5536" strokeWidth={8} />)}</g>],
    ["NO IDOL WORSHIP", wf(43, "idol"), <g key="b"><Idol x={0} y={70} s={0.5} /><path d="M -80 -90 L 80 70 M 80 -90 L -80 70" stroke={P.crimson} strokeWidth={14} strokeLinecap="round" /></g>],
    ["ONE ALMIGHTY GOD · JUDGMENT", wf(43, "judgment"), <g key="c"><path d="M -20 -100 L 30 -100 L 0 -20 L 40 -20 L -30 90 L -6 10 L -44 10 Z" fill={P.gold} stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>],
  ];
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={1300} y={170} text="NOT A COMPLETE BIBLE — A PATCHWORK" o={ramp(c.abs, wf(43, "complete"))} />}>
      <rect width={1920} height={1080} fill={P.parch} />
      {/* Liang at his desk, stitching the booklets together */}
      <Desk x={340} y={800} w={360} />
      <Books x={430} y={800} n={4} c={["#e8d29a", "#f3e2b4"]} />
      <Fig x={250} y={1000} scale={1.2} {...look("liangFa")} pose="sit" lean={14} nod={10} holdR="brush" rightArm={osc(s, 0.9, 60, 78)} leftArm={55} mood="calm" />
      {parts.map(([t, at, art], i) => {
        const k = popIn(c.abs, at);
        const x = 830 + i * 380;
        return k > 0 ? (
          <g key={t} transform={`translate(${x} 560) scale(${k}) rotate(${i === 1 ? 3 : -2})`}>
            <rect x={-150} y={-170} width={300} height={300} rx={10} fill="#f6ecd2" stroke={INK} strokeWidth={6} strokeDasharray={i === 1 ? "0" : "18 8"} />
            {art}
            <text x={0} y={190} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={i === 2 ? 24 : 28} fill={INK}>{t}</text>
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b44: skims them, sits the exam, fails again
const failTwo = (c: Ctx) => {
  const s = c.sec;
  const fail = wf(44, "failed");
  const inCell = c.abs > wf(44, "sat") - 0.2;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[900, 600]} over={<Stamp x={1380} y={320} year="1836 · CANTON" text="FAILED" k={ramp(c.abs, fail, 0.22)} />}>
      <rect width={1920} height={1080} fill="#5e3c22" />
      <rect x={0} y={0} width={1920} height={120} fill="#3d4a5c" stroke={INK} strokeWidth={5} />
      <rect x={0} y={880} width={1920} height={200} fill="#a9774a" stroke={INK} strokeWidth={5} />
      {!inCell ? (
        <Fig x={lerp(600, 1000, Math.min(1, s / 2.8))} y={980} scale={1.2} {...HONG} holdR="tracts" rightArm={70} nod={osc(s, 0.8, 4, 14)} look={osc(s, 0.8, 0.2, 1)} mood="calm" walk={s * 4} />
      ) : (
        <g>
          <Desk x={1000} y={760} w={320} />
          <Candle x={880} y={760} sec={s} />
          <rect x={980} y={748} width={120} height={14} fill="#fbf3dc" stroke={INK} strokeWidth={3} />
          <Fig x={860} y={990} scale={1.2} {...HONG} pose="sit" lean={16} nod={10} holdR="brush" rightArm={osc(s, 0.8, 62, 78)} leftArm={50} mood={ramp(c.abs, fail) > 0 ? "worried" : "stern"} />
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b45: home to Guanlubu: the booklets go on the shelf
const homeShelf = (c: Ctx) => {
  const s = c.sec;
  const put = ramp(c.abs, wf(45, "tucked"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Chip text="GUANLUBU · HUA COUNTY" o={ramp(c.abs, c.from + 0.2)} />}>
      <Schoolroom tablet={false} />
      <rect x={1300} y={360} width={360} height={20} fill="#6b3f1e" stroke={INK} strokeWidth={5} />
      <Books x={1600} y={360} n={3} />
      {put > 0.9 && [0, 1, 2].map((i) => <rect key={i} x={1380 + i * 4} y={320 - i * 6} width={60} height={40} rx={3} fill="#e8d29a" stroke={INK} strokeWidth={3} />)}
      <Fig x={1300} y={960} scale={1.05} facing={1} {...HONG} holdR={put < 0.9 ? "tracts" : "book"} rightArm={put < 0.9 ? lerp(60, 150, put) : 45} lean={put >= 0.9 ? 0 : -4} mood="calm" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Desk x={300 + i * 230} y={900} w={150} />
          <Fig x={240 + i * 230} y={1010} scale={0.55} {...KID(i)} pose="sit" lean={16} nod={10} holdR="brush" rightArm={osc(s + i * 0.4, 0.9, 60, 76)} mood={i % 2 ? "calm" : "worried"} />
        </g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b46–47: spring 1837, third try, the whole village on his back
const burden = (c: Ctx) => {
  const s = c.sec;
  const x = lerp(1700, 700, Math.min(1, s / 10));
  const f = { ...HONG, x, y: 990, scale: 1.1, facing: -1 as const };
  const labels: [string, number][] = [
    ["PARENTS", wf(47, "parents")],
    ["BROTHERS", wf(47, "brothers")],
    ["VILLAGE", wf(47, "village")],
  ];
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<Chip text="SPRING 1837 · HONG IS 23 · THIRD TRY" o={ramp(c.abs, c.from + 0.2)} />}>
      <Village sec={s} g={860} />
      <path d="M -20 1080 L -20 900 Q 960 860 1940 900 L 1940 1080 Z" fill="#d9c38a" stroke={INK} strokeWidth={4} />
      {/* the family keeps working behind him: a brother hoeing, mother hauling water */}
      <Fig x={300} y={800} scale={0.5} {...BRO} holdR="shovel" lean={34} rightArm={osc(s, 1.2, 30, 70)} mood="worried" />
      <Fig x={lerp(500, 900, (s % 10) / 10)} y={800} scale={0.5} {...MUM} holdR="pole" rightArm={112} walk={s * 6} mood="worried" />
      {/* the huge pack on his back */}
      <g transform={`translate(${x + 70} ${880 - Math.abs(Math.sin(s * 5)) * 7})`}>
        <ellipse cx={0} cy={-110} rx={120} ry={150} fill="#a0784a" stroke={INK} strokeWidth={6} />
        <path d="M -100 -170 Q 0 -150 100 -170" stroke="#6b4a2a" strokeWidth={6} fill="none" />
      </g>
      <Fig {...f} walk={s * 4.5} lean={16} rightArm={30} leftArm={30} nod={8} mood="worried" />
      {labels.map(([t, at], i) => {
        const k = popIn(c.abs, at);
        return k > 0 ? (
          <g key={t} transform={`translate(${x + 70} ${560 - i * 90}) scale(${k})`}>
            <rect x={-110} y={-34} width={220} height={58} rx={10} fill={P.cream} stroke={INK} strokeWidth={4} />
            <text x={0} y={8} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>{t}</text>
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b48–49: the pass list on the wall — his name is missing
const passList = (c: Ctx) => {
  const s = c.sec;
  const scan = ramp(c.abs, wf(48, "scanned"), 1.8);
  const miss = ramp(c.abs, wf(49, "missing") - 0.3, 0.4);
  const tip: [number, number] = [lerp(1220, 780, Math.min(1, (scan * 8) % 1 + 0)), lerp(260, 640, (scan * 8) % 1)];
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[1000, 500]} over={<>
      <Tag x={1560} y={300} text="HIS NAME IS NOT THERE" o={miss} />
    </>}>
      <rect width={1920} height={1080} fill="#8f949c" />
      <Brickish />
      <g transform="translate(1000 720) scale(1.4) translate(-1000 -720)">
        <ResultsBoard x={1000} y={720} hi={0} />
      </g>
      <circle cx={tip[0]} cy={tip[1]} r={40} fill="none" stroke={P.gold} strokeWidth={8} opacity={scan > 0 && miss < 1 ? 0.9 : 0} />
      <rect x={-20} y={880} width={1960} height={220} fill="#b59a72" stroke={INK} strokeWidth={5} />
      {/* one candidate cheers, another walks off with his head down, Hong searches every column */}
      <Fig x={260} y={1000} scale={1} {...look("hongYoung")} coat="#6aa088" rightArm={osc(s, 0.6, 130, 165)} leftArm={osc(s, 0.6, 165, 130)} mood="happy" />
      <Fig x={lerp(1700, 2050, Math.min(1, s / 5))} y={1000} scale={1} {...look("hongYoung")} coat="#a8826a" walk={s * 5} nod={16} mood="worried" />
      <Fig x={1000} y={1040} scale={1.15} facing={-1} {...HONG} rightArm={miss > 0.5 ? 10 : 140} leftArm={20} nod={lerp(-10, 12, (scan * 8) % 1)} mood={miss > 0.5 ? "surprised" : "worried"} />
    </Stage>
  );
};
const Brickish: React.FC = () => (
  <g>
    {Array.from({ length: 20 }, (_, r) => <line key={r} x1={0} y1={r * 54} x2={1920} y2={r * 54} stroke="#7a8088" strokeWidth={3} />)}
  </g>
);

// ---------------------------------------------------------------- b50–51: something fractures — he collapses in the street
const collapse = (c: Ctx) => {
  const s = c.sec;
  const crack = ramp(c.abs, wf(50, "fractured") - 0.2, 0.5);
  const fall = ramp(c.abs, wf(51, "collapsed"), 0.7);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 700]}>
      <rect width={1920} height={1080} fill="url(#tpSky)" />
      <Shophouse x={-40} w={420} h={430} wall="#e9d3a6" sign="茶行" />
      <Shophouse x={1500} w={440} h={460} wall="#efdcb2" sign="藥" />
      <rect x={0} y={780} width={1920} height={300} fill="#c9a77a" stroke={INK} strokeWidth={5} />
      {/* passers-by run to help */}
      <Fig x={lerp(200, 380, fall)} y={960} scale={0.95} {...look("farmer")} walk={fall > 0 && fall < 1 ? s * 9 : undefined} lean={fall * 24} rightArm={lerp(14, 70, fall)} mood="surprised" />
      <Fig x={lerp(1620, 1300, fall)} y={960} scale={0.95} facing={-1} {...look("hakkaWoman")} walk={fall > 0 && fall < 1 ? s * 9 : undefined} lean={fall * 24} rightArm={lerp(14, 70, fall)} mood="surprised" />
      <g transform={`rotate(${-82 * fall} ${960} ${960})`}>
        <Fig x={960} y={960} scale={1.1} {...HONG} rightArm={lerp(40, 150, crack) - fall * 100} leftArm={lerp(40, 150, crack) - fall * 100} nod={osc(s, 0.3, -8, 8) * (1 - fall)} mood="surprised" />
      </g>
      {crack > 0 && (
        <g stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={crack * (1 - 0.7 * fall)}>
          <path d="M 960 0 L 900 140 L 1010 260 L 930 380 L 980 470" />
          <path d="M 900 140 L 760 200 M 1010 260 L 1160 300" />
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b52: a sedan chair carries him thirty miles home
const sedan = (c: Ctx) => {
  const s = c.sec;
  const x = lerp(-300, 1500, Math.min(1, s / 5));
  const bob = Math.abs(Math.sin(s * 5)) * 6;
  return (
    <Stage c={c} z0={1} z1={1.03} focus={[960, 640]} over={<Tag x={960} y={150} text="30 MILES HOME — THEY THINK HE IS DYING" o={ramp(c.abs, wf(52, "thirty"))} />}>
      <Village sec={s} g={880} />
      <path d="M -20 1080 L -20 930 Q 960 900 1940 930 L 1940 1080 Z" fill="#d9c38a" stroke={INK} strokeWidth={4} />
      <Fig x={x - 300} y={1000} scale={0.95} {...look("farmer")} walk={s * 7} rightArm={150} leftArm={150} lean={6} mood="stern" />
      <g transform={`translate(0 ${-bob})`}>
        <Sedan x={x} y={690} s={1}>
          <circle cx={0} cy={-110} r={42} fill="#efeae0" stroke={INK} strokeWidth={4} />
          <path d="M -16 -112 L -4 -108 M 4 -108 L 16 -112" stroke={INK} strokeWidth={4} />
        </Sedan>
      </g>
      <Fig x={x + 300} y={1000} scale={0.95} {...BRO} walk={s * 7 + 1} rightArm={150} leftArm={150} lean={6} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b53: forty days of fever; the family crowds the room
const fever = (c: Ctx) => {
  const s = c.sec;
  const day = Math.max(1, Math.round(lerp(1, 40, ramp(c.abs, wf(53, "forty"), c.dur - 1.5))));
  const ly = 900;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 700]} over={<Chip text={`DAY ${day} OF 40`} o={ramp(c.abs, c.from + 0.2)} />}>
      <Schoolroom night tablet={false} />
      <rect x={560} y={900} width={800} height={40} fill="#c9a96a" stroke={INK} strokeWidth={5} />
      {/* Hong on the straw mat, shaking */}
      <g transform={`rotate(90 ${700} ${ly}) translate(${3 * Math.sin(s * 30)} 0)`}>
        <Bean x={700} y={ly} scale={0.85} {...HONG} mood="worried" nod={osc(s, 0.4, -6, 6)} />
      </g>
      {/* mother wipes his brow, father paces, a brother holds the lamp, an aunt whispers */}
      <Fig x={1240} y={980} scale={0.9} facing={-1} {...MUM} pose="kneel" lean={20} rightArm={osc(s, 1.2, 50, 80)} mood="worried" />
      <Fig x={lerp(1500, 1800, osc(s, 5, 0, 1))} y={990} scale={0.9} facing={osc(s, 5, 0, 1) > 0.5 ? -1 : 1} {...DAD} walk={s * 5} nod={12} mood="worried" />
      <Fig x={360} y={990} scale={0.9} {...BRO} holdR="lantern" rightArm={70} nod={10} mood="worried" />
      <Fig x={180} y={990} scale={0.85} {...look("hakkaWoman")} hat="none" coat="#5a6a7a" lean={14} rightArm={osc(s, 2, 60, 90)} look={1} mood="worried" />
      <Tag x={960} y={150} text="“HIS SOUL HAS ALREADY LEFT HIS BODY”" o={ramp(c.abs, wf(53, "whispering"))} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b54: carried up to a blazing palace in the clouds
const ascent = (c: Ctx) => {
  const s = c.sec;
  const up = Math.min(1, s / 6);
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[960, 400]} over={VISION(c)}>
      {GOLD_SKY}
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 211) % 1080} r={2 + (i % 3)} fill="#fff8d8" opacity={0.4 + 0.4 * Math.sin(s * 2 + i)} />)}
      <Palace x={960} y={lerp(560, 640, up)} s={0.9} sec={s} />
      <g transform={`translate(0 ${lerp(0, -260, up)})`}>
        <circle cx={960} cy={900} r={160} fill="url(#tpGlow)" opacity={0.8} />
        <Fig x={960} y={1080} scale={0.85} {...HONG} rightArm={osc(s, 2, 140, 165)} leftArm={osc(s, 2, 165, 140)} look={0} nod={-10} mood="surprised" />
      </g>
      {/* two glowing attendants lift him */}
      <Bean x={lerp(700, 760, up)} y={lerp(1120, 860, up)} scale={0.7} ghost="#f2c14e" />
      <Bean x={lerp(1220, 1160, up)} y={lerp(1120, 860, up)} scale={0.7} ghost="#f2c14e" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b55–56: the golden-bearded old man weeps: men bow to idols
const oldMan = (c: Ctx) => {
  const s = c.sec;
  const weep = ramp(c.abs, wf(56, "wept"), 0.5);
  const idols = ramp(c.abs, wf(56, "bowed"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1100, 500]} over={<>
      {VISION(c)}
      <Tag x={1200} y={130} text="A GOLDEN BEARD · A BLACK DRAGON ROBE" o={ramp(c.abs, wf(55, "golden")) * (1 - idols)} size={24} />
    </>}>
      {GOLD_SKY}
      <rect x={0} y={820} width={1920} height={260} fill="#e9c86a" stroke={INK} strokeWidth={5} />
      {/* throne */}
      <rect x={1180} y={520} width={300} height={320} rx={20} fill="#c8323a" stroke={INK} strokeWidth={6} />
      <rect x={1150} y={760} width={360} height={60} rx={10} fill="#e0a21c" stroke={INK} strokeWidth={6} />
      <Fig x={1330} y={880} scale={1.2} {...FATHER} pose="sit" facing={-1} rightArm={lerp(40, 120, weep * 0.6)} leftArm={weep > 0 ? osc(s, 1.6, 120, 140) : 30} nod={weep * 10} mood={weep > 0 ? "worried" : "stern"} />
      {weep > 0 && [0, 1].map((i) => <ellipse key={i} cx={1300 + i * 40} cy={lerp(450, 560, (s * 0.8 + i * 0.5) % 1)} rx={6} ry={10} fill="#7fd0ff" stroke={INK} strokeWidth={2} />)}
      <Fig x={680} y={900} scale={1.1} {...HONG} pose="kneel" lean={24} nod={14} rightArm={osc(s, 2.4, 60, 80)} leftArm={60} mood="surprised" look={1} />
      {/* the mortals below bowing to a wooden idol */}
      <g opacity={idols} transform={`translate(0 ${lerp(60, 0, idols)})`}>
        <Panel x={120} y={120} w={720} h={420} fill="#5a4a3a">
          <rect x={120} y={430} width={720} height={110} fill="#8a6a4a" />
          <Idol x={640} y={460} s={0.9} />
          <Fig x={300} y={480} scale={0.5} {...look("farmer")} pose="kneel" lean={lerp(10, 50, osc(s, 1.6, 0, 1))} mood="calm" />
          <Fig x={440} y={480} scale={0.5} {...look("hakkaWoman")} pose="kneel" lean={lerp(10, 50, osc(s + 0.5, 1.6, 0, 1))} mood="calm" />
        </Panel>
        <text x={480} y={590} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={P.cream}>“THEY BOW TO WOODEN IDOLS”</text>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b57: a new heart — washed in a river of light
const newHeart = (c: Ctx) => {
  const s = c.sec;
  const lift = ramp(c.abs, wf(57, "lifted"), 0.8);
  const wash = ramp(c.abs, wf(57, "washed"), 1.2);
  const seal = ramp(c.abs, wf(57, "sealed"), 0.8);
  const hx = lerp(lerp(760, 1180, lift), 760, seal);
  const hy = lerp(lerp(720, 480, lift), 720, seal);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      {VISION(c)}
      <Tag x={960} y={130} text="A NEW HEART" o={seal} />
    </>}>
      {GOLD_SKY}
      {/* a river of light along the bottom */}
      <path d={`M -20 900 Q 480 ${860 + 10 * Math.sin(s * 2)} 960 900 T 1940 900 L 1940 1080 L -20 1080 Z`} fill="#8fd4ff" stroke={INK} strokeWidth={5} opacity={0.9} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${((i * 260 + s * 80) % 2100) - 100} ${960 + (i % 3) * 30} l 70 0`} stroke="#fff" strokeWidth={5} strokeLinecap="round" />)}
      {/* Hong lies on a cloud; two attendants work */}
      <ellipse cx={760} cy={780} rx={300} ry={70} fill="#fbf7ff" stroke={INK} strokeWidth={5} />
      <g transform="rotate(-90 760 760)">
        <Bean x={760} y={760} scale={0.75} {...HONG} mood="calm" nod={-6} />
      </g>
      <Bean x={560} y={760} scale={0.72} ghost="#f2c14e" />
      <Bean x={lerp(1000, 1260, lift) - lerp(0, 260, seal)} y={760} scale={0.72} ghost="#f2c14e" />
      {/* the dark heart goes out, is washed in the river, comes back red */}
      <Heart x={hx} y={hy + (wash > 0 && wash < 1 ? 330 * Math.sin(wash * Math.PI) : 0)} r={48} dark={wash < 0.5} o={lift > 0 ? 1 : 0} />
      {wash > 0.3 && wash < 1 && <circle cx={hx} cy={hy + 330 * Math.sin(wash * Math.PI)} r={80} fill="url(#tpGlow)" />}
    </Stage>
  );
};

// ---------------------------------------------------------------- b58: the jade seal and the demon-slaying sword
const sword = (c: Ctx) => {
  const s = c.sec;
  const sealK = ramp(c.abs, wf(58, "seal") - 0.4, 0.6);
  const swordK = ramp(c.abs, wf(58, "demon") - 0.4, 0.6);
  const purge = ramp(c.abs, wf(58, "purge"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 560]} over={<>
      {VISION(c)}
      <Tag x={500} y={150} text="A JADE SEAL" o={sealK} />
      <Tag x={1420} y={150} text="THE DEMON-SLAYING SWORD" o={swordK} />
    </>}>
      {GOLD_SKY}
      <rect x={0} y={840} width={1920} height={240} fill="#e9c86a" stroke={INK} strokeWidth={5} />
      <Fig x={1300} y={960} scale={1.2} facing={-1} {...FATHER} rightArm={lerp(30, 85, Math.max(sealK * (1 - swordK), swordK * (1 - purge)))} holdR={swordK > 0.4 ? "none" : "seal"} leftArm={purge > 0 ? lerp(40, 150, purge) : 30} mood="stern" />
      <Fig x={760} y={960} scale={1.2} {...HONG} holdL={sealK > 0.6 ? "seal" : "none"} leftArm={lerp(14, 60, sealK)} holdR={swordK > 0.6 ? "sword" : "none"} rightArm={lerp(20, lerp(70, 160, purge), swordK)} mood={purge > 0 ? "angry" : "surprised"} />
      {swordK > 0.6 && <circle cx={hand({ ...HONG, x: 760, y: 960, scale: 1.2 }, 1, lerp(70, 160, purge))[0]} cy={hand({ ...HONG, x: 760, y: 960, scale: 1.2 }, 1, lerp(70, 160, purge))[1] - 200} r={120} fill="url(#tpGlow)" opacity={0.6 + 0.2 * Math.sin(s * 6)} />}
    </Stage>
  );
};

export const p3: Shot[] = [
  { b: 37, kind: "draw", note: "1836: Hong (22) walks the road back to Canton with his bedding pole; the city wall and gate ahead", draw: backToCanton },
  { b: 38, kind: "draw", note: "Canton waterfront: a sailor carries a silver chest, a porter brings tea, a smuggler hides an opium chest; EUROPEAN SILVER / CHINESE TEA / SMUGGLED BRITISH OPIUM", draw: trade, sfx: [[0.5, "card"], [0.68, "card"], [0.9, "card"]] },
  { b: 39, kind: "draw", note: "The foreign factories on a narrow strip under the city wall, merchants pacing; ships choke the Pearl River; booklets flutter over the wall", draw: factories },
  { b: 40, kind: "draw", note: "Street near the exam halls: Stevens preaches, Liang Fa speaks, candidates hurry past; Hong walks up, sets down his pole and listens", draw: preachers },
  { b: 42, kind: "draw", note: "Liang Fa with his nine booklets (一…九) popping up; 勸世良言 'Good Words for Exhorting the Age'", draw: booklets },
  { b: 43, kind: "draw", note: "Liang stitching booklets; three patchwork pieces: TRANSLATED SCRIPTURE / NO IDOL WORSHIP / ONE ALMIGHTY GOD · JUDGMENT; stamp NOT A COMPLETE BIBLE", draw: patchwork, sfx: [[0.15, "pin"], [0.33, "card"], [0.56, "card"], [0.8, "card"]] },
  { b: 44, kind: "draw", note: "Hong skims the booklets, then writes in his exam cell; FAILED 1836 stamp", draw: failTwo, sfx: [[0.78, "pin"]] },
  { b: 45, kind: "draw", note: "Guanlubu schoolroom: Hong puts the booklets up on the shelf while his pupils write", draw: homeShelf },
  { b: 46, kind: "draw", note: "Spring 1837, Hong (23) trudges to Canton under a huge pack: PARENTS / BROTHERS / VILLAGE; the family works the fields behind", draw: burden },
  { b: 48, kind: "draw", note: "The pass list on the city wall: Hong searches every column, a candidate cheers, another walks off; HIS NAME IS NOT THERE", draw: passList },
  { b: 50, kind: "draw", note: "Something fractures (a white crack across the frame); Hong collapses in the street, passers-by run to him", draw: collapse },
  { b: 52, kind: "draw", note: "Two bearers carry Hong home in a sedan chair, a brother alongside: 30 MILES HOME", draw: sedan },
  { b: 53, kind: "draw", note: "Night room: Hong shaking on a straw mat, mother wipes his brow, father paces, brother holds a lamp, an aunt whispers; DAY 1 → 40", draw: fever },
  { b: 54, kind: "draw", note: "Vision (as Hong told it): glowing attendants carry him up to a golden palace in the clouds", draw: ascent },
  { b: 55, kind: "draw", note: "Vision: the golden-bearded old man in a black dragon robe on a throne weeps; Hong kneels; inset: people bowing to a wooden idol", draw: oldMan },
  { b: 57, kind: "draw", note: "Vision: attendants lift out a dark heart, wash it in a river of light, return it red — A NEW HEART", draw: newHeart },
  { b: 58, kind: "draw", note: "Vision: the old man hands Hong a jade seal and the demon-slaying sword; Hong raises it", draw: sword, sfx: [[0.3, "card"], [0.55, "card"]] },
];
