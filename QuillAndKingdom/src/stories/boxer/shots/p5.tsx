// Part 5 (10:00–12:30): a force bigger than steel; the placards and the slogan 扶清滅洋; the Qing dilemma; Yuxian
// tolerates, diplomats rage, Yuxian moved to Shanxi; Yuan Shikai's riflemen; the Boxers squeezed north into Zhili;
// red turbans outside Beijing's walls (b91–b112) + chapter 4 "The gamble of June 1900" opens: the wires go dead (b113).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  Altar, Chip, Cracks, Desk, Edict, Fig, Flames, Gate, Interior, Ironclad, Memorials, MudHouse, Narrator, Paving, Photo, Pole, Sky,
  Smoke, Stage, Steamship, Tag, TartarWall, Track, INK, CJK, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b91: when your world collapses — a force bigger than steel
const biggerThanSteel = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[760, 700]} over={<>
      <Tag x={760} y={150} text="A FORCE BIGGER THAN STEEL" o={ramp(c.abs, wf(91, "force") - 0.3)} size={34} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <Sky id="cxDusk" />
      <circle cx={1300} cy={300} r={90} fill="#fff2c0" opacity={0.9} />
      <rect x={-60} y={640} width={2040} height={120} fill="#7fa6b8" stroke={INK} strokeWidth={5} />
      <Ironclad x={lerp(1500, 1360, c.t)} y={700} s={0.42} facing={-1} hull="#3a3e4a" flag="none" sec={s} />
      <Cracks y={760} />
      <Altar x={640} y={900} s={0.7} sec={s} />
      <Fig x={420} y={1010} scale={0.58} {...look("boxerYoung")} pose="kneel" holdR="none" rightArm={osc(s, 1.6, 90, 130)} leftArm={osc(s, 1.6, 90, 130, 0.4)} mood="worried" />
      <Fig x={880} y={1010} scale={0.56} {...look("farmWife")} facing={-1} pose="kneel" leftArm={osc(s, 1.8, 70, 110)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b92: placards pasted on town walls
const placards = (c: Ctx) => {
  const s = c.sec;
  const up = (i: number) => ramp(c.abs, c.from + 0.6 + i * 1.1, 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={1035} text="PLACARDS ON EVERY TOWN WALL" o={ramp(c.abs, wf(92, "placards") - 0.3)} size={28} />}>
      <Sky id="cxDay" />
      <rect x={-60} y={300} width={2040} height={620} fill="#b8a888" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-60} y1={340 + i * 50} x2={1980} y2={340 + i * 50} stroke="#9a8a6a" strokeWidth={3} />)}
      <path d="M -60 300 L 1980 300 L 1980 270 L -60 270 Z" fill="#5a4a3a" stroke={INK} strokeWidth={5} />
      {[[520, 560], [900, 520], [1280, 580]].map(([x, y], i) => (
        <g key={i} opacity={up(i)} transform={`translate(${x} ${y}) rotate(${(i - 1) * 3})`}>
          <rect x={-120} y={-170} width={240} height={340} fill="#f4ecd2" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 5 }, (_, k) => <line key={k} x1={80 - k * 40} y1={-140} x2={80 - k * 40} y2={140} stroke="#3a2a1a" strokeWidth={9} strokeDasharray="22 12" />)}
        </g>
      ))}
      <Paving y={920} />
      <Fig x={lerp(380, 1180, Math.min(1, s / 4))} y={1010} scale={0.56} {...look("boxer")} holdR="papers" rightArm={osc(s, 1.1, 110, 150)} walk={s < 4 ? s * 5 : undefined} />
      <Fig x={720} y={1010} scale={0.52} {...look("farmer")} holdR="none" leftArm={osc(s, 2, 60, 90)} mood="surprised" />
      <Fig x={1540} y={1010} scale={0.52} {...look("boatman")} facing={-1} holdR="none" rightArm={osc(s, 1.7, 40, 80)} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b93: a Boxer pamphlet (archive) + the placard's message, in effect
const pamphlet = (c: Ctx) => (
  <Photo c={c} img="boxer_pamphlet.png" cap="A BOXER PAMPHLET · 1900" sub="Commons, public domain" w={560} h={820} x={560} focus={[0.5, 0.4]} mood="grumpy">
    <g opacity={ramp(c.abs, wf(93, "said") - 0.2)}>
      <rect x={940} y={260} width={720} height={400} rx={16} fill={P.cream} stroke={INK} strokeWidth={5} />
      <text x={1300} y={318} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill="#6b5536">A WIDELY COPIED PLACARD, IN EFFECT:</text>
      {["No rain falls from the sky,", "the earth is parched and dry —", "because the churches have", "stopped up Heaven."].map((l, i) => (
        <text key={l} x={1300} y={400 + i * 62} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={i > 1 ? P.crimson : INK}>{l}</text>
      ))}
    </g>
  </Photo>
);

// ---------------------------------------------------------------- b94–b95: tear up the railways, pull down the wires, smash the steamships
const tearUp = (c: Ctx) => {
  const s = c.sec;
  const tr = ramp(c.abs, wf(94, "railways") - 0.1, 1.2);
  const pd = ramp(c.abs, wf(94, "telegraph") - 0.1, 1.0);
  const sh = ramp(c.abs, wf(95, "steamships") - 0.1, 1.0);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<>
      <Tag x={420} y={150} text="TEAR UP THE RAILWAYS" o={tr} size={26} />
      <Tag x={960} y={150} text="PULL DOWN THE WIRES" o={pd} size={26} />
      <Tag x={1500} y={150} text="SMASH THE STEAMSHIPS" o={sh} size={26} />
    </>}>
      <Sky id="cxDusk" />
      <rect x={1180} y={640} width={800} height={200} fill="#7fa6b8" stroke={INK} strokeWidth={5} />
      <g transform={`rotate(${sh * -8} 1560 760)`}>
        <Steamship x={1560} y={760} s={0.36} sec={s} flag="none" />
      </g>
      {sh > 0 && <Flames x={1560} y={700} s={0.5 * sh} sec={s} />}
      <rect x={-60} y={840} width={2040} height={260} fill="#c9b88a" stroke={INK} strokeWidth={5} />
      <Pole x={700} y={860} s={0.9} down={pd} />
      <Pole x={980} y={860} s={0.9} down={pd * 0.6} />
      <Track y={960} x0={-60} x1={600} torn={tr} />
      <Fig x={240} y={1040} scale={0.54} {...look("boxer")} holdR="pickaxe" rightArm={osc(s, 0.8, 100, 160)} lean={6} />
      <Fig x={540} y={1040} scale={0.54} {...look("boxerSpear")} holdR="none" rightArm={osc(s, 1.2, 120, 160)} leftArm={osc(s, 1.2, 120, 160)} lean={8} />
      <Fig x={1360} y={1040} scale={0.54} {...look("boxerYoung")} holdR="torch" rightArm={osc(s, 1.4, 110, 150)} facing={1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b96: the banner — 扶清滅洋, support the Qing, destroy the foreigners
const slogan = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(96, "slogan") - 0.4, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[860, 560]} over={<>
      <Tag x={860} y={1035} text="SUPPORT THE QING · DESTROY THE FOREIGNERS" o={ramp(c.abs, wf(96, "support") - 0.2)} size={28} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <Sky id="cxDay" />
      <Cracks y={860} />
      <g transform={`translate(860 ${lerp(640, 420, k)})`} opacity={k}>
        <line x1={-330} y1={-200} x2={-330} y2={420} stroke="#6a4a2a" strokeWidth={14} />
        <line x1={330} y1={-200} x2={330} y2={420} stroke="#6a4a2a" strokeWidth={14} />
        <path d={`M -330 -190 L 330 -190 L 330 ${60 + osc(s, 2, -6, 6)} L -330 ${60 + osc(s, 2, 6, -6)} Z`} fill={P.crimson} stroke={INK} strokeWidth={6} />
        <text x={0} y={-30} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={140} fill="#fbe6a0" letterSpacing={10}>扶清滅洋</text>
      </g>
      {[300, 560, 1160, 1420].map((x, i) => (
        <Fig key={x} x={x} y={1000} scale={0.52} {...look(i % 2 ? "boxerSpear" : "boxer")} facing={i < 2 ? 1 : -1} walk={s * 5} rightArm={i % 2 ? 20 : osc(s, 1, 110, 140)} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b99–b100: Shandong — governor Yuxian tolerates the Boxers
const yuxianYamen = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<>
      <Chip text="SHANDONG · 1899" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={150} text="GOVERNOR YUXIAN LOOKS THE OTHER WAY" o={ramp(c.abs, wf(100, "tolerated") - 0.3)} size={28} />
    </>}>
      <Interior lamp />
      <Desk x={960} y={760} w={520} />
      <Memorials x={820} y={700} n={3} />
      <Fig x={960} y={720} scale={0.5} {...look("yuxian")} holdR="none" rightArm={osc(s, 1.6, 40, 70)} nod={osc(s, 2, -4, 6)} mood="sly" />
      <Fig x={520} y={1010} scale={0.54} {...look("boxer")} pose="kneel" holdR="none" rightArm={osc(s, 1.5, 80, 110)} mood="happy" />
      <Fig x={760} y={1010} scale={0.52} {...look("boxerSpear")} pose="kneel" leftArm={osc(s, 1.5, 80, 110, 0.3)} mood="happy" />
      <Fig x={1400} y={1010} scale={0.52} {...look("magistrate")} facing={-1} holdR="papers" rightArm={osc(s, 1.2, 60, 100)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b101: foreign diplomats in Beijing rage
const diplomatsRage = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="BEIJING · THE FOREIGN OFFICE" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={150} text="FOREIGN DIPLOMATS PROTEST" o={ramp(c.abs, wf(101, "raged") - 0.4)} size={30} />
    </>}>
      <Interior lamp={false} />
      <Desk x={960} y={780} w={600} />
      <Edict x={960} y={700} w={260} h={120} lines={3} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={760 + i * 150 + osc(s, 1, -10, 10, i)} y={560 - ((s * 80 + i * 60) % 200)} width={70} height={90} fill="#f4ecd2" stroke={INK} strokeWidth={3} opacity={0.9} transform={`rotate(${osc(s, 1.3, -20, 20, i)} ${795 + i * 150} 600)`} />
      ))}
      <Fig x={1300} y={740} scale={0.5} {...look("moderate")} facing={-1} rightArm={osc(s, 1.4, 30, 60)} mood="worried" />
      <Fig x={520} y={1010} scale={0.56} {...look("ketteler")} holdR="cane" rightArm={osc(s, 0.7, 60, 140)} lean={8} mood="angry" />
      <Fig x={780} y={1010} scale={0.54} {...look("macdonald")} holdR="papers" rightArm={osc(s, 1.1, 90, 130)} mood="angry" />
      <Fig x={300} y={1010} scale={0.52} {...look("diplomat")} leftArm={osc(s, 0.9, 60, 120)} mood="angry" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b104: Yuan Shikai's drilled riflemen
const yuanArmy = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="ONE OF CHINA'S BEST-DRILLED ARMIES" o={ramp(c.abs, c.from + 0.3)} size={28} />
      <Tag x={420} y={1035} text="NO PATIENCE FOR MAGIC" o={ramp(c.abs, wf(104, "magic") - 0.3)} size={26} dark={false} />
    </>}>
      <Sky id="cxDay" />
      <rect x={-60} y={820} width={2040} height={300} fill="#c9b88a" stroke={INK} strokeWidth={5} />
      <Fig x={420} y={960} scale={0.6} {...look("yuan")} leftArm={osc(s, 2, 20, 40)} rightArm={osc(s, 1.6, 80, 110)} mood="stern" />
      {[0, 1, 2, 3, 4].map((i) => (
        <Fig key={i} x={860 + i * 210} y={i % 2 ? 1000 : 960} scale={0.5} {...look("banner")} coat="#3a4a6a" badge="武" walk={s * 4.4} holdR="rifle" rightArm={12} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b105: "the story goes" — prove it in front of the riflemen
const proveIt = (c: Ctx) => {
  const s = c.sec;
  const aim = ramp(c.abs, wf(105, "riflemen") - 0.4, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="THE STORY GOES…" o={ramp(c.abs, c.from + 0.3)} size={32} />
      <Tag x={960} y={1035} text="LEGEND OR NOT — THE OUTCOME IS NOT IN DOUBT" o={ramp(c.abs, wf(106, "outcome") - 0.3)} size={26} />
    </>}>
      <Sky id="cxDay" />
      <rect x={-60} y={840} width={2040} height={300} fill="#c9b88a" stroke={INK} strokeWidth={5} />
      <Fig x={300} y={960} scale={0.56} {...look("yuan")} rightArm={osc(s, 1.2, 70, 90)} mood="smug" />
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={620 + i * 150} y={980} scale={0.52} {...look("banner")} coat="#3a4a6a" badge="武" holdR="rifle" rightArm={lerp(12, 85, aim)} />
      ))}
      <Fig x={1360} y={980} scale={0.56} {...look("boxer")} facing={-1} holdR="sword" rightArm={osc(s, 0.9, 110, 150)} mood="stern" />
      <Fig x={1580} y={990} scale={0.54} {...look("boxerYoung")} facing={-1} holdR="none" rightArm={osc(s, 1.1, 60, 100)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b106: Yuan hunts the Boxer bands across Shandong
const hunted = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Tag x={960} y={150} text="BOXER BANDS BROKEN ACROSS SHANDONG" o={ramp(c.abs, c.from + 0.4)} size={28} />}>
      <Sky id="cxDusk" />
      <Cracks y={860} />
      <MudHouse x={1650} y={860} s={0.6} />
      {[0, 1, 2].map((i) => (
        <Fig key={`b${i}`} x={lerp(980 + i * 160, 1760 + i * 160, Math.min(1, s / 6))} y={1000 + (i % 2) * 20} scale={0.5} {...look(i === 1 ? "boxerSpear" : "boxer")} walk={s * 7} holdR="none" rightArm={osc(s, 0.6, 30, 70)} mood="worried" />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <Fig key={`q${i}`} x={lerp(120 + i * 150, 760 + i * 150, Math.min(1, s / 6))} y={1000 + (i % 2) * 20} scale={0.5} {...look("banner")} coat="#3a4a6a" badge="武" walk={s * 6} holdR="rifle" rightArm={60} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b110–b111: May 1900 — red turbans in the markets outside Beijing's walls
const marketWalls = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Chip text="OUTSIDE BEIJING · MAY 1900" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="RED TURBANS IN THE MARKETS" o={ramp(c.abs, wf(111, "turbans") - 0.3)} size={28} />
    </>}>
      <Sky id="cxDusk" />
      <circle cx={1660} cy={220} r={80} fill="#fff2c0" />
      <TartarWall y={760} h={360} />
      <Cracks y={860} />
      {[[360, "#c8452e"], [1000, "#3f6fa8"], [1560, "#5a8a4a"]].map(([x, col]) => (
        <g key={x as number} transform={`translate(${x} 880)`} stroke={INK} strokeWidth={4}>
          <rect x={-130} y={-60} width={260} height={60} fill="#8a6a4a" />
          <path d="M -150 -170 L 150 -170 L 130 -120 L -130 -120 Z" fill={col as string} />
          <line x1={-130} y1={-120} x2={-130} y2={-60} />
          <line x1={130} y1={-120} x2={130} y2={-60} />
          {[-70, 0, 70].map((d) => <circle key={d} cx={d} cy={-74} r={16} fill={d ? "#e0a040" : "#7ab04a"} strokeWidth={3} />)}
        </g>
      ))}
      <Fig x={620} y={1010} scale={0.52} {...look("farmer")} holdR="none" rightArm={osc(s, 1.3, 50, 90)} mood="worried" />
      <Fig x={lerp(1900, 1240, Math.min(1, s / 4))} y={1010} scale={0.54} {...look("boxer")} facing={-1} walk={s < 4 ? s * 5 : undefined} rightArm={s < 4 ? 20 : osc(s, 1, 100, 130)} />
      <Fig x={lerp(2050, 1420, Math.min(1, s / 4.4))} y={1020} scale={0.52} {...look("boxerSpear")} facing={-1} walk={s < 4.4 ? s * 5 : undefined} />
      <Fig x={860} y={1010} scale={0.5} {...look("farmWife")} facing={1} leftArm={osc(s, 1.6, 40, 80)} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b112: knocking on the gates of the Forbidden City
const knocking = (c: Ctx) => {
  const s = c.sec;
  const knock = Math.max(0, Math.sin(s * 5));
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[960, 560]} over={<Narrator c={c} mood="surprised" side="l" />}>
      <Sky id="cxDusk" />
      <Paving y={880} />
      <Gate x={1060} y={880} s={1} open={0} label="紫禁城" />
      <Fig x={1450} y={1000} scale={0.56} {...look("boxer")} facing={-1} holdR="none" rightArm={90 + knock * 40} lean={4} />
      <Fig x={1640} y={1010} scale={0.52} {...look("redLantern")} facing={-1} rightArm={osc(s, 1.5, 40, 70)} />
      {knock > 0.85 && <text x={1300} y={640} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={54} fill={P.cream} stroke={INK} strokeWidth={4} paintOrder="stroke">KNOCK</text>}
    </Stage>
  );
};

// ---------------------------------------------------------------- b113: chapter 4 — the modern world around Beijing shuts off, one wire at a time
const wiresDead = (c: Ctx) => {
  const s = c.sec;
  const xs = [380, 760, 1140, 1520];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1100, 560]} over={<Tag x={1300} y={150} text="ONE WIRE AT A TIME" o={ramp(c.abs, wf(113, "wire") - 0.3)} size={30} />}>
      <Sky id="cxDusk" />
      <rect x={-60} y={860} width={2040} height={260} fill="#c9b88a" stroke={INK} strokeWidth={5} />
      {xs.map((x, i) => {
        const d = ramp(c.abs, c.from + 1.2 + i * 1.2, 0.8);
        const next = xs[i + 1];
        return (
          <g key={x}>
            {next && (1 - d) > 0.02 && <path d={`M ${x} 478 Q ${(x + next) / 2} 520 ${next} 478`} fill="none" stroke="#2a2a2a" strokeWidth={4} opacity={1 - d} />}
            <Pole x={x} y={880} s={0.95} down={-d * 0.95} />
            {d > 0 && d < 1 && <circle cx={x + 40} cy={480} r={26} fill="#fff6a0" opacity={1 - d} />}
          </g>
        );
      })}
      <Fig x={lerp(1180, 1760, Math.min(1, s / 6))} y={1020} scale={0.52} {...look("boxer")} walk={s * 5} holdR="torch" rightArm={120} />
    </Stage>
  );
};

// ---------------------------------------------------------------- the shot list (Part 5)
export const p5: Shot[] = [
  { b: 91, kind: "draw", note: "Dusk: a boy and a woman kneel and pray at a small altar on cracked earth; a foreign gunboat smokes on the river behind; host; A FORCE BIGGER THAN STEEL", draw: biggerThanSteel },
  { b: 92, kind: "draw", note: "A town wall: a Boxer walks along pasting placards (vertical Chinese text strokes); villagers read; PLACARDS ON EVERY TOWN WALL", draw: placards, sfx: [[0.15, "card"], [0.3, "card"], [0.45, "card"]] },
  { b: 93, kind: "draw", note: "Archive: a Boxer pamphlet of 1900 (Commons PD), framed; the widely copied placard's message, in effect: NO RAIN … BECAUSE THE CHURCHES HAVE STOPPED UP HEAVEN; host", draw: pamphlet, sfx: [[0.02, "archive"], [0.3, "card"]] },
  { b: 94, kind: "draw", note: "Boxers pry up the track (TEAR UP THE RAILWAYS), pull telegraph poles down (PULL DOWN THE WIRES), a steamship tilts and burns (SMASH THE STEAMSHIPS)", draw: tearUp },
  { b: 96, kind: "draw", note: "Four Boxers march under a big red banner 扶清滅洋; host; SUPPORT THE QING · DESTROY THE FOREIGNERS", draw: slogan, sfx: [[0.2, "card"]] },
  { b: 97, kind: "close", note: "Host: a nightmare dilemma for the Qing", heading: "A NIGHTMARE DILEMMA", mood: "surprised" },
  { b: 98, kind: "card", note: "Host card: the usual rule (armed sects = crushed) vs the Boxers ('support the Qing')", title: "THE DILEMMA", host: "r", mood: "grumpy", body: { vs: [{ h: "THE USUAL RULE", lines: ["armed peasant sects", "crushed at once"], c: P.royal }, { h: "THE BOXERS", lines: ["armed peasant sect…", "…shouting 'support the Qing'"], c: P.crimson }] } },
  { b: 99, kind: "draw", note: "Shandong yamen, 1899: governor Yuxian at his desk nods; two Boxers kneel happily; a magistrate frets with papers; GOVERNOR YUXIAN LOOKS THE OTHER WAY", draw: yuxianYamen },
  { b: 101, kind: "draw", note: "The foreign office in Beijing: Ketteler bangs his cane, MacDonald waves papers, a diplomat shouts; papers fly; a Qing minister cringes; FOREIGN DIPLOMATS PROTEST", draw: diplomatsRage },
  {
    b: 102,
    kind: "terrain",
    note: "3D map: Yuxian recalled from Shandong (Jinan, Dec 1899) and made governor of Shanxi (Taiyuan) — a gold route west; host",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 115.0, lat: 36.4, dist: 1900, pitch: 62 },
      { at: 1, lon: 114.4, lat: 36.8, dist: 1800, pitch: 58 },
    ],
    host: "r",
    mood: "grumpy",
    layers: [
      { city: PL.jinan, text: "JINAN", at: 0.03 },
      { pin: PL.jinan, title: "DEC 1899", sub: "YUXIAN PULLED OUT OF SHANDONG", t: wf(102, "December"), box: [118.6, 34.6] },
      { route: [PL.jinan, [115.0, 37.0], PL.taiyuan], color: P.gold, dur: 2.0, w: 9, t: wf(102, "governor") - 0.4 },
      { city: PL.taiyuan, text: "TAIYUAN", t: wf(102, "Shanxi") },
      { pin: PL.taiyuan, title: "1900", sub: "GOVERNOR OF SHANXI", t: wf(102, "Shanxi") + 0.3, box: [110.4, 39.6] },
    ],
  },
  { b: 103, kind: "draw", note: "Archive: Yuan Shikai (Commons PD), framed; host", draw: (c) => <PhotoYuan c={c} />, sfx: [[0.02, "archive"]] },
  { b: 104, kind: "draw", note: "Yuan Shikai on the drill ground directs a column of foreign-drilled riflemen; ONE OF CHINA'S BEST-DRILLED ARMIES; NO PATIENCE FOR MAGIC", draw: yuanArmy },
  { b: 105, kind: "draw", note: "THE STORY GOES…: Yuan smiles; three riflemen raise their rifles; two Boxers face them (one defiant, one worried) — no shot shown; LEGEND OR NOT", draw: proveIt },
  { b: 106, kind: "draw", w: 13, note: "Yuan's riflemen march; Boxer bands run off to the right past a mud house; BOXER BANDS BROKEN ACROSS SHANDONG", draw: hunted },
  { b: 107, kind: "close", note: "Host: effective policing — with a catastrophic side effect", heading: "A CATASTROPHIC SIDE EFFECT", mood: "grumpy" },
  {
    b: 108,
    kind: "terrain",
    note: "3D map: Boxer pulses in Shandong squeezed north (red arrows) into Zhili — Tianjin and Beijing; ZHILI label; host",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 117.0, lat: 37.2, dist: 2300, pitch: 62 },
      { at: 1, lon: 116.8, lat: 38.4, dist: 2000, pitch: 58 },
    ],
    host: "r",
    mood: "surprised",
    layers: [
      { pulse: [116.6, 36.4], color: P.crimson, at: 0.02 },
      { pulse: [117.8, 36.0], color: P.crimson, at: 0.06 },
      { pulse: [115.8, 35.8], color: P.crimson, at: 0.1 },
      { route: [[116.6, 36.4], [116.4, 37.6], [116.6, 38.6], PL.tianjin], color: P.crimson, dur: 1.8, w: 10, t: wf(109, "spread") - 0.2 },
      { route: [[115.8, 35.8], [115.6, 37.6], [115.9, 39.0], PL.beijing], color: P.crimson, dur: 2.0, w: 10, t: wf(109, "north") - 0.2 },
      { label: [115.4, 38.6], text: "ZHILI", size: 54, t: wf(109, "Zhili") },
      { city: PL.tianjin, text: "TIANJIN", t: wf(109, "Tianjin") },
      { city: PL.beijing, text: "BEIJING", capital: true, t: wf(109, "capital") },
    ],
  },
  { b: 110, kind: "draw", note: "Outside Beijing's grey walls, May 1900: a dry market of stalls; Boxers in red turbans walk in, a farmer and a woman stare; RED TURBANS IN THE MARKETS", draw: marketWalls },
  { b: 112, kind: "draw", note: "A red palace gate (紫禁城) shut; a Boxer knocks (KNOCK), a Red Lantern girl beside him; host on the left", draw: knocking, sfx: [[0.3, "card"]] },
  { b: 113, kind: "draw", note: "Chapter 4 opens: a line of telegraph poles; a Boxer with a torch walks along; one by one the poles fall, sparks, the wire goes; ONE WIRE AT A TIME (bottom-left clear for the chapter label)", draw: wiresDead },
];

// Yuan Shikai's portrait (a wrapper keeps the shot list one line)
const PhotoYuan: React.FC<{ c: Ctx }> = ({ c }) => (
  <Photo c={c} img="yuan_shikai.jpg" cap="YUAN SHIKAI" sub="governor of Shandong from December 1899 · Commons, public domain" w={560} h={780} x={760} focus={[0.8, 0.45]} zoom={1.08} mood="grumpy" />
);

void MudHouse; void Smoke; void Pole; void popIn;
