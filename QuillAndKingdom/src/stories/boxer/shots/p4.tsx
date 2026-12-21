// Part 4 (7:30–10:00): who the Boxers were — young farmhands, the Red Lanterns, no leader; how an altar worked;
// the gods of village opera; the trance; spirit boxing's promise; "don't sneer" + three reasons (b66–b90).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Icon } from "../../../kit/icons";
import {
  Altar, Charm, Chip, Cracks, Fig, Flames, Legation, MudHouse, Narrator, Paving, Photo, Sky, Smoke, Stage, Tag,
  INK, CJK, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b66: one of the few photographs (archive)
const boxerPhoto = (c: Ctx) => (
  <Photo c={c} img="boxer_prisoners.jpg" cap="CAPTURED BOXERS · c. 1900–01" sub="stereograph · Commons, public domain" w={760} h={860} x={760} focus={[0.5, 0.35]} zoom={1.15} mood="surprised" />
);

// ---------------------------------------------------------------- b67–b69: shockingly young; farmhands, canal men, apprentices
const youngOnes = (c: Ctx) => {
  const s = c.sec;
  const roles: [string, string, number][] = [["farmhands", "FARMHAND", 420], ["canal", "CANAL LABOURER", 960], ["apprentices", "APPRENTICE", 1500]];
  return (
    <Stage c={c} z0={1.14} z1={1.18} focus={[960, 980]} over={<>
      <Tag x={960} y={140} text="MANY WERE TEENAGERS" o={ramp(c.abs, wf(67, "young") - 0.3)} size={34} />
      {roles.map(([w, label, x]) => <Tag key={w} x={x} y={1040} text={label} o={ramp(c.abs, wf(69, w) - 0.2)} size={26} dark={false} />)}
    </>}>
      <Sky id="cxDusk" />
      <Cracks y={860} />
      <Fig x={420} y={980} scale={0.6} {...look("boxerYoung")} holdR="hoe" rightArm={osc(s, 1.3, 30, 60)} mood="worried" />
      <Fig x={960} y={980} scale={0.6} {...look("boxerYoung")} coat="#8a6a4a" holdR="pole" rightArm={25} walk={s * 4} mood="stern" />
      <Fig x={1500} y={980} scale={0.6} {...look("boxerYoung")} coat="#c9d6e0" holdR="hammer" rightArm={osc(s, 0.8, 80, 130)} mood="angry" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b70: the Red Lanterns (night; "could fly", per village stories)
const redLanterns = (c: Ctx) => {
  const s = c.sec;
  const fly = ramp(c.abs, wf(70, "fly") - 0.3, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Chip text="THE RED LANTERNS · HONGDENGZHAO" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="VILLAGE STORIES CLAIMED THEY COULD FLY" o={ramp(c.abs, wf(70, "stories") - 0.3)} size={26} />
    </>}>
      <Sky id="cxNight" />
      <circle cx={1650} cy={170} r={60} fill="#fff6d8" stroke={INK} strokeWidth={4} />
      <Legation x={1500} y={880} s={0.6} />
      <Paving y={880} c="#6a6a5a" />
      <Fig x={420} y={1010} scale={0.56} {...look("redLantern")} rightArm={osc(s, 1.6, 30, 60)} />
      <Fig x={640} y={1010} scale={0.54} {...look("redLantern")} coat="#d0402e" holdR="none" leftArm={osc(s, 1.2, 100, 140)} />
      <g opacity={0.25 + 0.75 * fly} transform={`translate(0 ${-fly * 260})`}>
        <Fig x={lerp(860, 1180, fly)} y={1010} scale={0.54} {...look("redLantern")} holdR="none" leftArm={150} rightArm={150} />
      </g>
      {ramp(c.abs, wf(70, "ablaze"), 0.6) > 0 && <g opacity={ramp(c.abs, wf(70, "ablaze"), 0.6)}><Flames x={1500} y={720} s={0.6} sec={s} /></g>}
    </Stage>
  );
};

// ---------------------------------------------------------------- b72: village to village, altar to altar (network)
const VILLAGES: [number, number][] = [[260, 760], [520, 520], [760, 820], [980, 470], [1180, 760], [1420, 560], [1640, 820], [1760, 380], [380, 300], [1260, 260]];
const LINKS: [number, number][] = [[0, 1], [1, 2], [1, 3], [3, 4], [3, 5], [5, 6], [5, 7], [1, 8], [3, 9], [9, 7], [2, 4]];
const spread = (c: Ctx) => {
  const t0 = wf(72, "spread");
  const k = (i: number) => ramp(c.abs, t0 + i * 0.45, 0.4);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={960} y={1035} text="VILLAGE TO VILLAGE · ALTAR TO ALTAR" o={ramp(c.abs, wf(72, "village") - 0.3)} size={28} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#e8d6a8" />
      {LINKS.map(([a, b], i) => {
        const kk = Math.min(k(a), k(b));
        return <line key={i} x1={VILLAGES[a][0]} y1={VILLAGES[a][1]} x2={lerp(VILLAGES[a][0], VILLAGES[b][0], kk)} y2={lerp(VILLAGES[a][1], VILLAGES[b][1], kk)} stroke={P.crimson} strokeWidth={8} strokeDasharray="18 12" />;
      })}
      {VILLAGES.map(([x, y], i) => (
        <g key={i}>
          <MudHouse x={x} y={y + 40} s={0.32} />
          {k(i) > 0 && <g transform={`translate(${x + 60} ${y - 30}) scale(${0.5 * k(i)})`}><Icon name="fire" x={0} y={0} size={110} /></g>}
        </g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b74–b75: the master arrives, sweeps the earth, sets the altar
const altarSetup = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / 3);
  const altarK = ramp(c.abs, wf(74, "altar") - 0.3, 0.6);
  const boys = ramp(c.abs, wf(75, "Boys") - 0.2, 1.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 700]} over={<Tag x={760} y={1035} text={boys > 0 ? "INCENSE · PAPER SLIPS WITH THE NAMES OF GODS" : "A PATCH OF SWEPT EARTH"} o={ramp(c.abs, wf(74, "swept") - 0.3)} size={26} />}>
      <Sky id="cxDusk" />
      <MudHouse x={260} y={820} s={0.8} />
      <MudHouse x={1660} y={820} s={0.75} c="#bf9a6a" />
      <Cracks y={820} />
      <ellipse cx={960} cy={960} rx={420} ry={60} fill="#e6d2a4" opacity={ramp(c.abs, wf(74, "swept"), 1)} />
      {altarK > 0 && <Altar x={960} y={960} s={0.85 * altarK} sec={s} />}
      <Fig x={lerp(1900, 1320, k)} y={1010} scale={0.58} {...look("master")} facing={-1} holdR={k < 1 ? "sword" : "shovel"} walk={k < 1 ? s * 5 : undefined} rightArm={k < 1 ? 40 : osc(s, 0.9, 30, 70)} lean={k < 1 ? 0 : 10} />
      {[0, 1, 2].map((i) => (
        <g key={i} opacity={boys}>
          <Fig x={lerp(-100, 380 + i * 150, boys)} y={1015} scale={0.5} {...look("boxerYoung")} hat="none" holdR="none" walk={boys < 1 ? s * 5 : undefined} rightArm={osc(s, 1.6 + i * 0.2, 10, 40)} />
        </g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b76: gods of village opera — Guan Yu, Zhang Fei, Sun Wukong
const GodPoster: React.FC<{ x: number; k: number; cn: string; en: string; sub: string; face: string; prop: "sword" | "spear" | "star" }> = ({ x, k, cn, en, sub, face, prop }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} 480) scale(${k * 0.92})`} stroke={INK} strokeWidth={6}>
      <rect x={-250} y={-340} width={500} height={660} rx={14} fill="#f6d65a" />
      <rect x={-220} y={-310} width={440} height={420} fill="#7a2a1e" />
      <circle cx={0} cy={-110} r={120} fill={face} />
      <path d="M -70 -150 L -20 -130 M 70 -150 L 20 -130" strokeWidth={10} />
      <circle cx={-45} cy={-100} r={10} fill={INK} />
      <circle cx={45} cy={-100} r={10} fill={INK} />
      {prop === "star" ? <Icon name="star" x={150} y={30} size={90} /> : <Icon name={prop === "sword" ? "sword" : "horse"} x={150} y={30} size={100} />}
      <text y={190} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={72} fill={INK} stroke="none">{cn}</text>
      <text y={250} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.crimson} stroke="none">{en}</text>
      <text y={292} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill="#6b5536" stroke="none">{sub}</text>
    </g>
  );
const gods = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.03} over={<>
    <Tag x={960} y={60} text="HEROES OF VILLAGE OPERA — NOT COURT GODS" o={ramp(c.abs, wf(76, "opera") - 0.3)} size={28} />
    <Narrator c={c} mood="happy" />
  </>}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#3a2a24" />
    <GodPoster x={320} k={popIn(c.abs, wf(76, "Guan") - 0.2)} cn="關羽" en="GUAN YU" sub="RED-FACED GOD OF WAR" face="#d8402e" prop="sword" />
    <GodPoster x={820} k={popIn(c.abs, wf(76, "Zhang") - 0.2)} cn="張飛" en="ZHANG FEI" sub="FIERCE GENERAL · THREE KINGDOMS" face="#4a3a36" prop="spear" />
    <GodPoster x={1320} k={popIn(c.abs, wf(76, "Sun") - 0.2)} cn="孫悟空" en="SUN WUKONG" sub="THE MONKEY KING" face="#e8b060" prop="star" />
  </Stage>
);

// ---------------------------------------------------------------- b77: kowtow to the southeast, swallow the charm's ashes, chant
const initiation = (c: Ctx) => {
  const s = c.sec;
  const burn = ramp(c.abs, wf(77, "burned") - 0.3, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[900, 700]} over={<>
      <Tag x={760} y={140} text="KOWTOW · SWALLOW THE ASHES · CHANT" o={ramp(c.abs, wf(77, "kowtowed") - 0.3)} size={30} />
      <g transform="translate(1660 260)">
        <circle r={90} fill={P.cream} stroke={INK} strokeWidth={5} />
        <text y={-50} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={INK}>N</text>
        <line x1={0} y1={0} x2={52} y2={52} stroke={P.crimson} strokeWidth={10} strokeLinecap="round" />
        <text x={50} y={86} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={P.crimson}>SE</text>
      </g>
    </>}>
      <Sky id="cxDusk" />
      <Paving y={860} c="#cfc2a4" />
      <Altar x={1180} y={960} s={0.75} sec={s} />
      <Fig x={720} y={1010} scale={0.6} {...look("boxerYoung")} hat="none" holdR="none" pose="kneel" lean={osc(s, 1.6, 0, 6)} rightArm={osc(s, 1.6, 50, 90)} />
      <g opacity={1 - burn}><Charm x={880} y={820} s={0.4} rot={10} /></g>
      {burn > 0 && burn < 1 && <Flames x={880} y={860} s={0.25} sec={s} />}
      <Fig x={420} y={1010} scale={0.56} {...look("master")} rightArm={osc(s, 1.1, 90, 140)} holdR="sword" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b78–b80: the trance: stiff, collapse, leap up swinging
const trance = (c: Ctx) => {
  const s = c.sec;
  const fall = ramp(c.abs, wf(80, "collapsed"), 0.4) - ramp(c.abs, wf(80, "leaped"), 0.4);
  const swing = c.abs > wf(80, "leaped");
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[900, 680]} over={<Tag x={760} y={1035} text={swing ? "HE LEAPS UP SWINGING A BROADSWORD" : "EYES ROLL BACK · LIMBS STIFFEN"} o={ramp(c.abs, wf(78, "eyes") - 0.3)} size={26} />}>
      <Sky id="cxDusk" />
      <Paving y={860} c="#cfc2a4" />
      <Altar x={1420} y={960} s={0.7} sec={s} />
      <g transform={`rotate(${-fall * 80} 900 1000)`}>
        <Fig x={900} y={1000} scale={0.62} {...look("boxerYoung")} hat="none" holdR={swing ? "sword" : "none"} rightArm={swing ? osc(s, 0.5, 40, 170) : 10} leftArm={swing ? osc(s, 0.5, 160, 40) : 10} lean={swing ? osc(s, 0.5, -6, 10) : 0} mood={swing ? "angry" : "surprised"} />
      </g>
      <Fig x={420} y={1010} scale={0.52} {...look("farmer")} holdR="none" rightArm={osc(s, 1.3, 60, 120)} mood="surprised" />
      <Fig x={600} y={1015} scale={0.5} {...look("farmWife")} leftArm={osc(s, 1.6, 90, 130)} mood="surprised" />
      <Fig x={1200} y={1010} scale={0.52} {...look("master")} facing={-1} rightArm={osc(s, 1.1, 100, 140)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b81–b84: the god descends: Guan Yu, the Monkey King; skin of iron
const possessed = (c: Ctx) => {
  const s = c.sec;
  const g1 = ramp(c.abs, wf(83, "Guan") - 0.2, 0.5) * (1 - ramp(c.abs, wf(83, "Monkey") - 0.3, 0.4));
  const g2 = ramp(c.abs, wf(83, "Monkey") - 0.2, 0.5);
  const iron = ramp(c.abs, wf(84, "iron") - 0.2, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={760} y={140} text={iron > 0 ? "WHILE THE SPIRIT HELD HIM: SKIN OF IRON" : "THE GOD HAD DESCENDED INTO HIS BODY"} o={ramp(c.abs, wf(81, "god") - 0.3)} size={28} />
      {g1 > 0 && <Tag x={1450} y={300} text="GUAN YU" o={g1} size={40} />}
      {g2 > 0 && <Tag x={1450} y={300} text="THE MONKEY KING" o={g2} size={40} />}
    </>}>
      <Sky id="cxNight" />
      <Paving y={860} c="#6a6a5a" />
      <circle cx={960} cy={720} r={360} fill="url(#cxGlow)" opacity={0.6 + 0.2 * Math.sin(s * 3)} />
      {g1 > 0 && <g opacity={g1 * 0.7}><Fig x={960} y={940} scale={1.1} {...look("boxer")} ghost="#ff7a5a" /></g>}
      {g2 > 0 && <g opacity={g2 * 0.7}><Fig x={960} y={940} scale={1.1} {...look("boxer")} ghost="#f7d36a" /></g>}
      <Fig x={960} y={1000} scale={0.64} {...look("boxerYoung")} hat="none" holdR="sword" rightArm={osc(s, 0.6, 60, 170)} leftArm={osc(s, 0.6, 150, 50)} mood="angry" />
      {iron > 0 && <circle cx={960} cy={790} r={190} fill="none" stroke="#a8b0b8" strokeWidth={14} opacity={iron * 0.8} strokeDasharray="30 14" />}
      <Fig x={360} y={1010} scale={0.52} {...look("farmer")} holdR="none" pose="kneel" rightArm={osc(s, 1.6, 60, 100)} mood="surprised" />
      <Fig x={1560} y={1010} scale={0.52} {...look("farmWife")} facing={-1} leftArm={osc(s, 1.4, 90, 130)} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b85: spirit boxing — the rules and the promise
const RULES: [string, string][] = [["looting", "NO LOOTING"], ["lust", "NO LUST"], ["greed", "NO GREED"], ["obedience", "OBEY THE ALTAR"]];
const promise = (c: Ctx) => {
  const s = c.sec;
  const shield = ramp(c.abs, wf(85, "bullets") - 0.2, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={760} y={110} text="SHENQUAN · SPIRIT BOXING" o={ramp(c.abs, c.from + 0.2)} size={34} dark={false} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#4a2a24" />
      {RULES.map(([w, label], i) => {
        const k = popIn(c.abs, wf(85, w) - 0.15);
        return k > 0 ? (
          <g key={w} transform={`translate(${380} ${280 + i * 140}) scale(${k})`}>
            <rect x={-250} y={-48} width={500} height={92} rx={14} fill={P.cream} stroke={INK} strokeWidth={5} />
            <text x={0} y={16} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>{label}</text>
          </g>
        ) : null;
      })}
      <Fig x={1100} y={980} scale={0.66} {...look("boxer")} rightArm={osc(s, 0.8, 120, 170)} />
      {shield > 0 && (
        <g opacity={shield}>
          <circle cx={1100} cy={760} r={260} fill="none" stroke="#f7d36a" strokeWidth={10} strokeDasharray="24 12" />
          {[0, 1, 2].map((k) => {
            const u = ((s * 0.8 + k / 3) % 1);
            const x = 1600 - u * 240;
            return <g key={k}><circle cx={x} cy={620 + k * 120} r={12} fill="#5a5e66" stroke={INK} strokeWidth={3} />{u > 0.95 && <circle cx={x} cy={620 + k * 120} r={26} fill="#ffe27a" opacity={0.7} />}</g>;
          })}
        </g>
      )}
      <Tag x={1100} y={1035} text="THE PROMISE: BULLETS WOULD NOT PIERCE YOU" o={shield} size={26} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b88–b90: three reasons (First / Second / Third)
const REASONS: [number, string, string, "people" | "cannon" | "fire"][] = [
  [88, "First", "SPIRIT POSSESSION WAS FAMILIAR FOLK RELIGION", "people"],
  [89, "Second", "FEW HAD SEEN A MODERN RIFLE FIRED", "cannon"],
  [90, "Third", "SOME 'TESTS' USED POWDER WITH NO SHOT", "fire"],
];
const reasons = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.03} over={<Narrator c={c} mood="smug" />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill={P.parch} />
    <text x={810} y={130} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={52} fill={INK}>THE WORLD OF 1900</text>
    {REASONS.map(([b, w, label, ic], i) => {
      const k = popIn(c.abs, wf(b, w) - 0.1);
      return k > 0 ? (
        <g key={b} transform={`translate(${310 + i * 500} 540) scale(${k})`} stroke={INK} strokeWidth={6}>
          <rect x={-220} y={-300} width={440} height={560} rx={18} fill="#fbfaf6" />
          <circle cx={0} cy={-210} r={56} fill={P.crimson} />
          <text y={-190} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={60} fill="#fff" stroke="none">{i + 1}</text>
          <Icon name={ic} x={0} y={-30} size={170} />
          {label.match(/.{1,18}(\s|$)/g)!.map((ln, j) => (
            <text key={j} y={120 + j * 44} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={32} fill={INK} stroke="none">{ln.trim()}</text>
          ))}
        </g>
      ) : null;
    })}
  </Stage>
);

// ---------------------------------------------------------------- the shot list (Part 4)
export const p4: Shot[] = [
  { b: 66, kind: "draw", note: "Archive: a stereograph of captured Boxers, c. 1900–01 (Commons PD) — many of them young; framed; host", draw: boxerPhoto, sfx: [[0.02, "archive"]] },
  { b: 67, kind: "draw", note: "Three teenage boys on cracked earth: FARMHAND (hoe), CANAL LABOURER (pole), APPRENTICE (hammer) — all at work; MANY WERE TEENAGERS", draw: youngOnes },
  { b: 70, kind: "draw", note: "Night: two Red Lantern girls with lanterns; a third rises into the air (village legend) toward a burning foreign building; VILLAGE STORIES CLAIMED THEY COULD FLY", draw: redLanterns },
  { b: 71, kind: "card", note: "Host card: unlike the Taiping — no emperor, no headquarters, no supreme general, no single manifesto", title: "UNLIKE THE TAIPING", host: "r", mood: "surprised", body: { list: ["no emperor", "no headquarters", "no supreme general", "no single manifesto"] } },
  { b: 72, kind: "draw", note: "Network: ten little villages on parchment; red dashed links spread and fire icons light village after village; VILLAGE TO VILLAGE · ALTAR TO ALTAR", draw: spread },
  { b: 73, kind: "close", note: "Host: here is how a Boxer altar worked", heading: "HOW A BOXER ALTAR WORKED", mood: "smug" },
  { b: 74, kind: "draw", note: "A wandering master walks into a dry village, sweeps a patch of earth, an altar appears; three boys gather before the incense", draw: altarSetup },
  { b: 76, kind: "draw", note: "Three opera-style god posters pop: 關羽 GUAN YU · 張飛 ZHANG FEI · 孫悟空 SUN WUKONG; host; HEROES OF VILLAGE OPERA — NOT COURT GODS", draw: gods, sfx: [[0.3, "card"], [0.55, "card"], [0.8, "card"]] },
  { b: 77, kind: "draw", note: "The initiate kneels toward the southeast (compass SE); a paper charm burns to ash; the master chants; KOWTOW · SWALLOW THE ASHES · CHANT", draw: initiation },
  { b: 78, kind: "draw", note: "The trance: the boy stiffens, falls back, then leaps up swinging a broadsword; villagers stare; the master watches", draw: trance },
  { b: 81, kind: "draw", note: "Night glow: a ghostly god figure rises behind the boy — GUAN YU, then THE MONKEY KING; a dashed iron ring: SKIN OF IRON", draw: possessed },
  { b: 85, kind: "draw", note: "SHENQUAN · SPIRIT BOXING: NO LOOTING · NO LUST · NO GREED · OBEY THE ALTAR pop; a Boxer in a dashed shield ring as bullets fly; THE PROMISE", draw: promise, sfx: [[0.35, "card"], [0.45, "card"], [0.55, "card"], [0.65, "card"]] },
  { b: 86, kind: "close", note: "Host: it is easy to sneer at that belief — don't", heading: "EASY TO SNEER? DON'T.", mood: "grumpy" },
  { b: 88, kind: "draw", note: "THE WORLD OF 1900: three numbered panels pop on First / Second / Third — folk religion, few had seen a rifle, powder-only 'tests'; host", draw: reasons, sfx: [[0.05, "card"], [0.35, "card"], [0.7, "card"]] },
];

void Smoke; void MudHouse;
