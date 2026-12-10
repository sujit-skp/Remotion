// Part 4 (7:30–10:00): chapter 1 continued — the Elder Brother, Confucius in chains, "Slay the demons!", the fever
// breaks, the 1843 failure, cousin Li finds the pamphlets and the vision "clicks" (beats 59–80). Every figure acts.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Bean } from "../../../kit/Bean";
import {
  Books, CJK, Candle, Chain, Chip, Demon, Desk, Fig, INK, Panel, Schoolroom, Stage, Stamp, Tag, Village, lerp, look, osc, popIn, ramp, wf,
} from "../draw";
import { beats } from "../kit";
import { BRO, COUSIN, DAD, ELDER, EXORCIST, FATHER, GoldSky, HONG, MUM, Vision, CONFUCIUS } from "./common";

// ---------------------------------------------------------------- b59: the Elder Brother fights beside him
const elder = (c: Ctx) => {
  const s = c.sec;
  const t0 = wf(59, "strike");
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<>
      <Vision c={c} />
      <Tag x={1240} y={150} text="HIS “ELDER BROTHER”" o={ramp(c.abs, wf(59, "Elder"))} />
    </>}>
      <GoldSky />
      <rect x={0} y={860} width={1920} height={220} fill="#e9c86a" stroke={INK} strokeWidth={5} />
      <Fig x={720} y={960} scale={1.1} {...HONG} holdR="sword" rightArm={osc(s, 0.7, 80, 160)} leftArm={40} lean={8} mood="angry" />
      <Fig x={1220} y={960} scale={1.2} facing={-1} {...ELDER} holdR="sword" rightArm={osc(s, 0.7, 160, 80, 1)} leftArm={60} lean={8} />
      {[
        [300, 520, 0.9, 0], [180, 760, 0.8, 0.6], [420, 300, 0.7, 1.2], [1650, 520, 0.9, 0.3], [1780, 760, 0.8, 0.9], [1560, 300, 0.7, 1.5],
      ].map(([x, y, sc, d], i) => (
        <Demon key={i} x={x} y={y} s={sc} sec={s} hit={ramp(c.abs, t0 + d, 0.6)} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b60: Confucius dragged in chains before the Father
const confucius = (c: Ctx) => {
  const s = c.sec;
  const drag = ramp(c.abs, wf(60, "dragged"), 1.4);
  const whip = c.abs > wf(60, "whipped") ? osc(s, 0.6, 0, 1) : 0;
  const weep = ramp(c.abs, wf(60, "wept"), 0.4);
  const conf = ramp(c.abs, wf(60, "confess"), 0.5);
  const cx = lerp(300, 760, drag);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Vision c={c} />
      <Tag x={cx} y={300} text="CONFUCIUS" o={ramp(c.abs, wf(60, "Confucius"))} />
      <Tag x={760} y={150} text="“MY BOOKS LED MANKIND ASTRAY”" o={conf} />
    </>}>
      <GoldSky />
      <rect x={0} y={860} width={1920} height={220} fill="#e9c86a" stroke={INK} strokeWidth={5} />
      <rect x={1340} y={500} width={300} height={360} rx={20} fill="#c8323a" stroke={INK} strokeWidth={6} />
      <Fig x={1490} y={920} scale={1.2} facing={-1} {...FATHER} pose="sit" rightArm={lerp(30, 110, conf)} leftArm={40} mood="angry" />
      {/* an attendant hauls the chain, another wields the whip */}
      <Bean x={cx + 260} y={960} scale={0.8} ghost="#f2c14e" />
      <Chain x0={cx + 40} y0={780} x1={cx + 230} y1={800} />
      <Bean x={cx - 230} y={960} scale={0.8} ghost="#f2c14e" />
      {c.abs > wf(60, "whipped") && <path d={`M ${cx - 200} 700 Q ${cx - 120} ${lerp(560, 760, whip)} ${cx - 40} ${lerp(640, 780, whip)}`} stroke="#6b3f1e" strokeWidth={7} fill="none" strokeLinecap="round" />}
      <Fig x={cx} y={960} scale={1.05} {...CONFUCIUS} pose={drag >= 1 ? "kneel" : "stand"} walk={drag > 0 && drag < 1 ? s * 4 : undefined} lean={lerp(10, 30, drag)} nod={14} rightArm={60} leftArm={60} mood={weep > 0 ? "worried" : "surprised"} />
      {weep > 0 && [0, 1].map((i) => <ellipse key={i} cx={cx - 20 + i * 40} cy={lerp(640, 740, (s * 0.8 + i * 0.5) % 1)} rx={6} ry={10} fill="#7fd0ff" stroke={INK} strokeWidth={2} />)}
      {/* his books thrown down */}
      {conf > 0 && <g transform={`translate(${cx - 120} ${lerp(700, 900, conf)}) rotate(${conf * 40})`}><Books x={0} y={0} n={3} /></g>}
    </Stage>
  );
};

// ---------------------------------------------------------------- b61: "Slay the demons!" — slashing the empty air
const thrash = (c: Ctx) => {
  const s = c.sec;
  const up = ramp(c.abs, wf(61, "leaping"), 0.4);
  const jump = up > 0 ? Math.abs(Math.sin(s * 4)) * 60 : 0;
  return (
    <Stage c={c} z0={1.04} z1={1.0} focus={[960, 640]} over={<Tag x={960} y={150} text="“SLAY THE DEMONS!”" o={ramp(c.abs, wf(61, "Slay"))} size={40} />}>
      <Schoolroom night tablet={false} />
      <rect x={560} y={920} width={800} height={30} fill="#c9a96a" stroke={INK} strokeWidth={5} />
      {up <= 0 ? (
        <g transform={`rotate(-90 860 920) translate(${8 * Math.sin(s * 25)} 0)`}>
          <Bean x={860} y={920} scale={0.85} {...HONG} mood="angry" leftArm={osc(s, 0.4, 20, 120)} rightArm={osc(s, 0.5, 120, 20)} />
        </g>
      ) : (
        <Fig x={900} y={950 - jump} scale={1.1} {...HONG} rightArm={osc(s, 0.45, 60, 170)} leftArm={osc(s, 0.6, 150, 40)} lean={osc(s, 0.9, -10, 16)} mood="angry" />
      )}
      {up > 0 && Array.from({ length: 3 }, (_, i) => (
        <path key={i} d={`M ${1080 + i * 40} ${520 + i * 60} q 60 -40 120 -10`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={osc(s + i * 0.15, 0.45, 0, 1)} />
      ))}
      {/* the family backs away */}
      <Fig x={lerp(420, 300, up)} y={990} scale={0.95} {...MUM} rightArm={120} leftArm={140} lean={-10} mood="surprised" look={1} />
      <Fig x={lerp(1500, 1640, up)} y={990} scale={0.95} facing={-1} {...BRO} holdR="lantern" rightArm={100} leftArm={130} lean={-10} mood="surprised" look={1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b62: the father brings Daoist exorcists
const exorcist = (c: Ctx) => {
  const s = c.sec;
  const come = ramp(c.abs, wf(62, "summoned"), 1.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={1320} y={150} text="DAOIST EXORCISTS" o={ramp(c.abs, wf(62, "Daoist"))} />
      <Tag x={480} y={150} text="“MY SON HAS LOST HIS MIND”" o={ramp(c.abs, wf(62, "muttered"))} />
    </>}>
      <Schoolroom night tablet={false} />
      <rect x={760} y={920} width={600} height={30} fill="#c9a96a" stroke={INK} strokeWidth={5} />
      <Fig x={900} y={950 - Math.abs(Math.sin(s * 4)) * 40} scale={1.0} {...HONG} rightArm={osc(s, 0.45, 60, 170)} leftArm={osc(s, 0.6, 150, 40)} mood="angry" />
      {/* the exorcist rings a bell and waves a paper charm; a second burns incense */}
      <Fig x={lerp(1900, 1350, come)} y={990} scale={1.0} facing={-1} {...EXORCIST} holdR="sword" rightArm={osc(s, 0.8, 110, 160)} holdL="scroll" leftArm={osc(s, 1.1, 60, 110)} walk={come < 1 ? s * 6 : undefined} mood="stern" />
      <Fig x={lerp(2050, 1640, come)} y={990} scale={0.9} facing={-1} {...EXORCIST} coat="#c8323a" holdR="torch" rightArm={osc(s, 1.6, 60, 90)} walk={come < 1 ? s * 6 : undefined} mood="calm" />
      <Fig x={420} y={990} scale={1.0} {...DAD} lean={14} nod={14} rightArm={osc(s, 1.4, 20, 70)} leftArm={osc(s, 1.4, 70, 20)} mood="worried" look={1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b63–64: the fever breaks; a stiffer, stranger man
const recovered = (c: Ctx) => {
  const s = c.sec;
  const x = lerp(300, 1100, Math.min(1, s / 10));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="DAY 40 · THE FEVER BREAKS" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1450} y={300} text="STIFFER · GRAVE · DETACHED" o={ramp(c.abs, wf(64, "stiffer"))} />
    </>}>
      <Village sec={s} g={880} />
      {/* Hong walks stiffly through the village; two neighbours stop gossiping and stare, one points */}
      <Fig x={x} y={990} scale={1.05} {...HONG} walk={s * 3.2} rightArm={8} leftArm={8} nod={-4} mood="stern" look={1} />
      <Fig x={1420} y={990} scale={0.95} facing={-1} {...look("hakkaWoman")} rightArm={ramp(c.abs, wf(64, "noticed")) > 0 ? 95 : osc(s, 1.2, 40, 80)} mood={ramp(c.abs, wf(64, "noticed")) > 0 ? "surprised" : "happy"} look={-1} />
      <Fig x={1650} y={990} scale={0.95} facing={-1} {...look("farmer")} coat="#7a6a50" holdR="pole" rightArm={112} lean={osc(s, 2.5, 0, 10)} mood="worried" look={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b66b–67: 1843, the fourth try — failed again
const fourth = (c: Ctx) => {
  const s = c.sec;
  const fail = wf(67, "failed");
  const x = lerp(-120, 900, Math.min(1, s / 6));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Chip text="1843 · AGE 29 · THE FOURTH TRY" o={ramp(c.abs, c.from + 0.2)} />
      <Stamp x={1340} y={300} year="1843 · CANTON" text="FAILED" k={ramp(c.abs, fail, 0.22)} />
    </>}>
      <rect width={1920} height={1080} fill="url(#tpSky)" />
      <rect x={900} y={520} width={1040} height={300} fill="#8f949c" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 11 }, (_, i) => <rect key={i} x={900 + i * 96} y={490} width={60} height={32} fill="#9aa0a8" stroke={INK} strokeWidth={4} />)}
      <path d="M 1300 820 L 1300 680 Q 1380 620 1460 680 L 1460 820 Z" fill="#2a1d14" stroke={INK} strokeWidth={5} />
      <rect x={-20} y={820} width={1960} height={280} fill="#c9a77a" stroke={INK} strokeWidth={5} />
      <Fig x={x} y={990} scale={1.1} {...HONG} holdR="pole" rightArm={112} walk={s < 6 ? s * 6 : undefined} lean={4} mood={ramp(c.abs, fail) > 0 ? "angry" : "stern"} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b68–69: no fever this time — cold, furious certainty
const certainty = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(69, "cold"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[700, 600]} vig={false}>
      <rect width={1920} height={1080} fill={k > 0 ? "#3a1414" : "#2a2a3a"} />
      <circle cx={640} cy={560} r={lerp(200, 700, k)} fill="#c8323a" opacity={0.35 * k} />
      <Bean x={640} y={1390} scale={2.3} {...HONG} rightArm={osc(s, 3, 30, 40)} leftArm={30} nod={-4} mood="angry" />
      <g transform="translate(1340 380)">
        <text x={0} y={0} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={72} fill="#cfd6dc" opacity={ramp(c.abs, wf(68, "no"))}>NO FEVER</text>
        <line x1={-220} y1={-24} x2={220} y2={-24} stroke={P.crimson} strokeWidth={12} opacity={ramp(c.abs, wf(68, "no") + 0.5, 0.3)} />
        <text x={0} y={180} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={64} fill={P.goldLight} opacity={k}>COLD,</text>
        <text x={0} y={270} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={64} fill={P.goldLight} opacity={k}>FURIOUS CERTAINTY</text>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b70: cursing the Manchu throne on the road home
const curse = (c: Ctx) => {
  const s = c.sec;
  const bub = ramp(c.abs, wf(70, "Manchu"), 0.5);
  const bribe = ramp(c.abs, wf(70, "corrupt"), 0.5);
  const slam = ramp(c.abs, wf(70, "slamming"), 0.3);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[600, 700]} over={<Tag x={1240} y={980} text="THE MANCHU QING · BEIJING" o={bub} />}>
      <Village sec={s} g={900} houses={false} />
      <path d="M -20 1080 L -20 950 Q 960 920 1940 950 L 1940 1080 Z" fill="#d9c38a" stroke={INK} strokeWidth={4} />
      <Fig x={lerp(160, 520, Math.min(1, s / 9))} y={1010} scale={1.1} {...HONG} walk={s * 5} rightArm={osc(s, 0.7, 120, 165)} leftArm={20} mood="angry" />
      {/* thought bubble: the Dragon Throne, examiners pocketing bribes, a door slammed */}
      <g opacity={bub}>
        {[[640, 640, 16], [700, 580, 24]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill={P.cream} stroke={INK} strokeWidth={4} />)}
        <Panel x={760} y={110} w={1000} h={560} fill="#f4ead2">
          <rect x={900} y={300} width={240} height={260} rx={16} fill={P.gold} stroke={INK} strokeWidth={5} />
          <path d="M 920 300 Q 1020 220 1120 300" fill="none" stroke={P.crimson} strokeWidth={14} />
          <Fig x={1020} y={560} scale={0.62} {...look("lihz")} outfit="dragon" coat="#f4bb2c" hat="official" pose="sit" rightArm={osc(s, 2, 40, 70)} mood="smug" />
          <g opacity={bribe}>
            <Fig x={1360} y={600} scale={0.55} {...look("lihz")} coat="#3a3a5a" rightArm={lerp(20, 80, osc(s, 1.6, 0, 1))} mood="sly" />
            <Fig x={1560} y={600} scale={0.55} facing={-1} {...look("farmer")} coat="#8a7aa8" outfit="gown" rightArm={lerp(80, 30, osc(s, 1.6, 0, 1))} mood="sly" />
            <circle cx={1460} cy={lerp(440, 470, osc(s, 1.6, 0, 1))} r={16} fill={P.gold} stroke={INK} strokeWidth={3} />
          </g>
          <g opacity={slam}>
            <rect x={1220} y={140} width={180} height={140} fill="#6b3f1e" stroke={INK} strokeWidth={5} />
            <text x={1310} y={230} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill={P.cream}>SLAM!</text>
          </g>
        </Panel>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b71: cousin Li Jingfang finds the dusty pamphlets
const cousin = (c: Ctx) => {
  const s = c.sec;
  const spot = ramp(c.abs, wf(71, "spotted"), 0.6);
  const reach = ramp(c.abs, wf(71, "pamphlets"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[1200, 500]} over={<>
      <Tag x={1250} y={980} text="COUSIN LI JINGFANG" o={ramp(c.abs, wf(71, "Li"))} />
      <Tag x={1480} y={160} text="UNTOUCHED SINCE 1836" o={ramp(c.abs, wf(71, "since"))} />
    </>}>
      <Schoolroom tablet={false} />
      <rect x={1300} y={360} width={360} height={20} fill="#6b3f1e" stroke={INK} strokeWidth={5} />
      <Books x={1600} y={360} n={3} />
      <g transform={`translate(${reach * -120} ${reach * 160})`}>
        {[0, 1, 2].map((i) => <rect key={i} x={1380 + i * 4} y={320 - i * 6} width={60} height={40} rx={3} fill="#c9b48a" stroke={INK} strokeWidth={3} />)}
      </g>
      {/* dust puffs */}
      {reach > 0 && reach < 1 && [0, 1, 2].map((i) => <circle key={i} cx={1400 + i * 30} cy={300 - reach * 40} r={20 + reach * 20} fill="#d8ccb4" opacity={0.6 * (1 - reach)} />)}
      <Desk x={460} y={800} w={320} />
      <Fig x={360} y={1000} scale={1.1} {...HONG} pose="sit" lean={16} nod={10} holdR="brush" rightArm={osc(s, 0.9, 60, 76)} leftArm={50} mood="stern" />
      <Fig x={lerp(1900, 1300, Math.min(1, s / 3))} y={980} scale={1.05} facing={1} {...COUSIN} walk={s < 3 ? s * 6 : undefined} rightArm={lerp(20, 150, Math.max(spot * 0.3, reach))} look={-1 + spot * 2} mood={spot > 0 ? "surprised" : "happy"} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b72: Li reads all night, then hurries back
const overnight = (c: Ctx) => {
  const s = c.sec;
  const dawn = ramp(c.abs, wf(72, "hurried") - 0.6, 0.6);
  const run = ramp(c.abs, wf(72, "hurried"), 2.0);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={150} text={dawn > 0.5 ? "“YOU MUST READ THESE CAREFULLY!”" : "READ OVERNIGHT"} o={ramp(c.abs, wf(72, "read"))} />}>
      <Schoolroom night={dawn < 0.5} tablet={false} />
      <Desk x={800} y={800} w={360} />
      <Candle x={680} y={800} sec={s} h={lerp(80, 24, Math.min(1, s / 4))} />
      {dawn < 0.5 ? (
        <Fig x={700} y={1000} scale={1.1} {...COUSIN} pose="sit" lean={18} nod={osc(s, 1.6, 6, 14)} holdR="tracts" rightArm={osc(s, 2.2, 62, 74)} leftArm={60} mood="surprised" />
      ) : (
        <Fig x={lerp(700, 1900, run)} y={1000} scale={1.1} {...COUSIN} walk={s * 10} lean={14} holdR="tracts" rightArm={100} leftArm={osc(s, 0.5, 20, 80)} mood="surprised" />
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b73–74: page by page, the vision clicks like a lock
const lock = (c: Ctx) => {
  const s = c.sec;
  const t0 = wf(74, "Page");
  const pins = [0, 1, 2, 3].map((i) => ramp(c.abs, t0 + 0.6 + i * 1.0, 0.25));
  const open = ramp(c.abs, wf(74, "lock"), 0.5);
  const icon = (i: number) =>
    i === 0 ? <circle r={26} fill={P.gold} stroke={INK} strokeWidth={4} /> : i === 1 ? <path d="M -6 -30 L 6 -30 L 6 20 L 16 20 L 0 34 L -16 20 L -6 20 Z" fill="#cfd6dc" stroke={INK} strokeWidth={4} /> : i === 2 ? <rect x={-22} y={-22} width={44} height={44} rx={6} fill="#7fbf8f" stroke={INK} strokeWidth={4} /> : <path d="M 0 -30 L 26 20 L -26 20 Z" fill={P.crimson} stroke={INK} strokeWidth={4} />;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 540]} over={<Tag x={480} y={160} text="“GOOD WORDS FOR EXHORTING THE AGE”" o={ramp(c.abs, c.from + 0.3)} size={24} />}>
      <rect width={1920} height={1080} fill="#e6cf9e" />
      <rect width={1920} height={1080} fill="url(#tpShade)" />
      <Fig x={480} y={1000} scale={1.3} {...HONG} pose="sit" lean={14} nod={10} holdR="book" rightArm={osc(s, 1.4, 62, 78)} leftArm={64} mood={open > 0 ? "surprised" : "calm"} />
      {/* the lock */}
      <g transform="translate(1340 600)" stroke={INK} strokeWidth={6}>
        <path d={`M -120 -150 L -120 ${-260 - open * 60} Q 0 ${-400 - open * 60} 120 ${-260 - open * 60} L 120 -150`} fill="none" stroke="#9aa0a8" strokeWidth={34} />
        <rect x={-260} y={-160} width={520} height={360} rx={30} fill="#d8a83a" />
        {pins.map((p, i) => (
          <g key={i} transform={`translate(${-180 + i * 120} ${lerp(-60, 40, p)})`}>
            <rect x={-30} y={-60} width={60} height={120} rx={10} fill={p >= 1 ? "#fff2b0" : "#b08a3a"} />
            <g transform="translate(0 -110)">{icon(i)}</g>
          </g>
        ))}
        <line x1={-240} y1={20} x2={240} y2={20} stroke={P.crimson} strokeWidth={4} strokeDasharray="12 10" opacity={0.6} />
      </g>
      <text x={1340} y={920} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill={INK} opacity={ramp(c.abs, wf(74, "clicked"))}>EVERY IMAGE CLICKS INTO PLACE</text>
    </Stage>
  );
};

// ---------------------------------------------------------------- b75–78: page = vision (Shangdi = the Father; Jesus = the Elder Brother)
const match = (beatA: number, beatB: number, cjk: string, line1: string, line2: string, right: (c: Ctx) => React.ReactNode) => (c: Ctx) => {
  const s = c.sec;
  const eq = ramp(c.abs, beats_t(beatB), 0.5);
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false}>
      <rect width={1920} height={1080} fill="#efe0bc" />
      <Panel x={110} y={160} w={760} h={700} fill="#f6ecd2">
        <text x={490} y={420} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={170} fill={P.crimsonDeep} opacity={ramp(s, 0.2, 0.5)}>{cjk}</text>
        <text x={490} y={580} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={46} fill={INK} opacity={ramp(s, 0.6, 0.5)}>{line1}</text>
        <text x={490} y={650} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={36} fill="#6b5536" opacity={ramp(s, 0.9, 0.5)}>{line2}</text>
        <text x={490} y={820} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill="#6b5536">IN LIANG FA'S BOOKLETS</text>
      </Panel>
      <g opacity={0.25 + 0.75 * eq}>
        <Panel x={1050} y={160} w={760} h={700} fill="#2a2450" clip={`mt${beatA}`}>
          <circle cx={1430} cy={420} r={500} fill="url(#tpGlow)" opacity={0.45} />
          {right(c)}
          <text x={1430} y={820} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={P.goldLight}>IN HIS 1837 VISION</text>
        </Panel>
      </g>
      <g transform={`translate(960 510) scale(${popIn(c.abs, beats_t(beatB))})`}>
        <circle r={70} fill={P.gold} stroke={INK} strokeWidth={6} />
        <text x={0} y={30} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={90} fill={INK}>=</text>
      </g>
    </Stage>
  );
};
const beats_t = (b: number) => beats[b].start;
const shangdi = match(75, 76, "上帝", "SHANGDI", "the Heavenly Father", (c) => (
  <Fig x={1430} y={790} scale={1.15} {...FATHER} rightArm={osc(c.sec, 2.4, 100, 130)} leftArm={40} mood="stern" />
));
const jesus = match(77, 78, "耶穌", "JESUS CHRIST", "the Saviour who fought Satan", (c) => (
  <g>
    <Fig x={1340} y={790} scale={1.1} {...ELDER} holdR="sword" rightArm={osc(c.sec, 0.7, 80, 160)} />
    <Demon x={1640} y={560} sec={c.sec} s={0.9} />
  </g>
));

// ---------------------------------------------------------------- b79–80: 爺火華 — the 火 of his own name
const name = (c: Ctx) => {
  const s = c.sec;
  const ye = ramp(c.abs, c.from + 0.6, 0.5);
  const hn = ramp(c.abs, wf(80, "Jehovah"), 0.5);
  const link = ramp(c.abs, wf(80, "Huoxiu"), 0.6);
  const glow = (on: number) => (on > 0 ? 0.6 + 0.4 * Math.sin(s * 5) : 0);
  const word = (x: number, chars: string, hiIdx: number, o: number, label: string, sub: string) => (
    <g opacity={o}>
      {Array.from(chars).map((ch, i) => (
        <g key={i}>
          {i === hiIdx && <circle cx={x + (i - 1) * 190} cy={460} r={120} fill="url(#tpGlow)" opacity={glow(link)} />}
          <text x={x + (i - 1) * 190} y={520} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={170} fill={i === hiIdx && link > 0 ? P.crimson : INK}>{ch}</text>
        </g>
      ))}
      <text x={x} y={680} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={INK}>{label}</text>
      <text x={x} y={735} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={32} fill="#6b5536">{sub}</text>
    </g>
  );
  return (
    <Stage c={c} z0={1} z1={1.04} vig={false}>
      <rect width={1920} height={1080} fill={P.parch} />
      <text x={960} y={160} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={50} fill={INK} opacity={ramp(c.abs, c.from + 0.2)}>THE WORDS CALL HIS NAME</text>
      {word(500, "爺火華", 1, ye, "YE-HUO-HUA", "“Jehovah” in the tracts")}
      {word(1420, "洪火秀", 1, hn, "HONG HUOXIU", "his birth name")}
      {link > 0 && <path d={`M 500 300 Q 960 ${lerp(300, 120, link)} 1420 300`} stroke={P.crimson} strokeWidth={10} fill="none" strokeDasharray={`${link * 1200} 2000`} strokeLinecap="round" />}
      {/* Hong at his desk, tracing the character with his brush */}
      <Fig x={960} y={1060} scale={0.75} {...HONG} holdR="brush" rightArm={osc(s, 1.1, 90, 120)} leftArm={40} mood={link > 0 ? "surprised" : "calm"} />
      <text x={960} y={560} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={60} fill={P.crimson} opacity={link}>火 = HUO</text>
    </Stage>
  );
};

export const p4: Shot[] = [
  { b: 59, kind: "draw", note: "Vision: Hong and his 'Elder Brother' (a stern warrior in white and gold) swing swords; demons are knocked out of the sky", draw: elder },
  { b: 60, kind: "draw", note: "Vision: Confucius dragged in chains before the Father on his throne, whipped until he weeps, his books thrown down: 'MY BOOKS LED MANKIND ASTRAY'", draw: confucius },
  { b: 61, kind: "draw", note: "Night room: Hong thrashes on his bed, then leaps up slashing the air — 'SLAY THE DEMONS!'; mother and brother back away", draw: thrash },
  { b: 62, kind: "draw", note: "Daoist exorcists arrive, ringing a bell, waving a charm and incense; the father wrings his hands: 'MY SON HAS LOST HIS MIND'", draw: exorcist },
  { b: 63, kind: "draw", note: "Day 40, the fever breaks: Hong walks stiffly through the village; neighbours stop and stare; STIFFER · GRAVE · DETACHED", draw: recovered },
  { b: 65, kind: "close", note: "Host: he did not start a religion — he did not preach — he went back to his schoolroom", heading: "NO RELIGION. NO PREACHING. NOT YET.", mood: "smug" },
  { b: 66, w: 10, kind: "draw", note: "1843, age 29, the fourth try: Hong walks to Canton's gate with his pole; FAILED 1843 stamp", draw: fourth, sfx: [[0.8, "pin"]] },
  { b: 68, kind: "draw", note: "Close on Hong: NO FEVER (struck through) → COLD, FURIOUS CERTAINTY; red rises behind him", draw: certainty },
  { b: 70, kind: "draw", note: "Hong walking home shaking his fist; thought bubble: the Manchu emperor on the Dragon Throne, examiners passing a bribe, a door slammed", draw: curse },
  { b: 71, kind: "draw", note: "Hong's study: cousin Li Jingfang walks in, spots the dusty pamphlets on the shelf and pulls them down; UNTOUCHED SINCE 1836", draw: cousin },
  { b: 72, kind: "draw", note: "Li reads all night by a shrinking candle; at dawn he rushes off: 'YOU MUST READ THESE CAREFULLY!'", draw: overnight },
  { b: 73, kind: "draw", note: "Hong reads the booklet; a lock's four pins (vision images) drop into place one by one and the shackle springs open", draw: lock, sfx: [[0.45, "pin"], [0.55, "pin"], [0.65, "pin"], [0.75, "pin"]] },
  { b: 75, kind: "draw", note: "Match: 上帝 SHANGDI, the Heavenly Father (booklet) = the golden-bearded Father (vision)", draw: shangdi, sfx: [[0.62, "card"]] },
  { b: 77, kind: "draw", note: "Match: 耶穌 JESUS CHRIST, the Saviour who fought Satan (booklet) = the Elder Brother fighting a demon (vision)", draw: jesus, sfx: [[0.58, "card"]] },
  { b: 79, kind: "draw", note: "爺火華 YE-HUO-HUA ('Jehovah' in the tracts) and 洪火秀 HONG HUOXIU: the shared 火 (huo) glows and a line joins them", draw: name },
];
