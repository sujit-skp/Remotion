// Part 16 (37:30–40:00): the end of chapter 8 (b304–b315: the camera, the press, the mortal equation) + chapter 9
// "Twenty-four hours and a nuclear lab" to b320. Host: the portrait, the media shot, the equation, a close.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Icon } from "../../../kit/icons";
import {
  CJK, Camera, Chip, Curtain, Desk, Edict, Fig, INK, Interior, LabBench, Lake, Memorials, Narrator, Pavilion, Paving, Photo, SealStone, Sky, Stage, Tag, Throne,
  lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b304: Yu Xunling and his camera
const photographer = (c: Ctx) => {
  const s = c.sec;
  const flash = Math.max(0, Math.sin(s * 1.3)) ** 20;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="THE SUMMER PALACE · 1903–1905" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="YU XUNLING · SON OF A QING ENVOY TO FRANCE" o={ramp(c.abs, wf(304, "Yu"))} size={24} />
    </>}>
      <Sky />
      <Pavilion x={600} y={880} s={0.9} />
      <Paving y={880} />
      <Throne x={600} y={1000} s={0.5} screen={false} />
      <Fig x={600} y={940} scale={0.5} {...look("cixiOld")} pose="sit" mood="smug" rightArm={osc(s, 3, 30, 50)} />
      <Camera x={1250} y={1000} s={0.9} facing={-1} flash={flash} />
      <Fig x={1460} y={1000} scale={0.62} {...look("yuXunling")} facing={-1} rightArm={osc(s, 1.3, 90, 110)} lean={6} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b305–b306: a real portrait — retouched, sent as gifts
const portrait = (c: Ctx) => (
  <Photo c={c} img="cixi2.png" cap="CIXI · PHOTOGRAPHED BY YU XUNLING" sub="about 1903–1905 · public domain" w={600} h={860} x={760} focus={[0.5, 0.45]} zoom={1.18} mood="smug">
    <Tag x={1290} y={560} text="RETOUCHED ON THE GLASS" o={ramp(c.abs, wf(306, "retouched"))} size={22} />
    <Tag x={1290} y={660} text="PRINTS SENT AS GIFTS" o={ramp(c.abs, wf(306, "gifts"))} size={22} dark={false} />
  </Photo>
);

// ---------------------------------------------------------------- b307–b308: legitimacy, manufactured through mass media
const media = (c: Ctx) => {
  const s = c.sec;
  const old = 1 - ramp(c.abs, wf(308, "manufactured"), 0.8) * 0.6;
  const n = Math.min(8, Math.max(0, Math.floor((c.abs - wf(308, "manufactured")) * 3)));
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={760} y={1035} text="MANUFACTURED THROUGH MASS MEDIA" o={ramp(c.abs, wf(308, "mass"))} size={28} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill={P.parch} />
      <g opacity={old}>
        <SealStone x={330} y={560} s={1.3} text="同道堂" />
        <g transform="translate(-180 0)"><Curtain x0={560} x1={820} y={260} h={420} sec={s} /></g>
        <Tag x={430} y={180} text="SEALS + SILK CURTAINS" size={22} dark={false} />
      </g>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(${900 + (i % 4) * 150} ${330 + Math.floor(i / 4) * 230}) rotate(${(i % 3) * 4 - 4})`} stroke={INK} strokeWidth={4}>
          <rect x={-60} y={-80} width={120} height={160} fill="#f2ead6" />
          <circle cx={0} cy={-20} r={26} fill="#8a7a62" />
          <path d="M -40 60 Q -40 10 0 10 Q 40 10 40 60 Z" fill="#8a7a62" />
        </g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b309: the same papers turn — "charming, progressive, grandmotherly"
const pressTurns = (c: Ctx) => {
  const turn = ramp(c.abs, wf(309, "glowing"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Tag x={760} y={1035} text="SOME OF THE SAME WESTERN PAPERS" o={ramp(c.abs, wf(309, "same"))} size={26} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#3a3038" />
      <g transform="translate(560 520) rotate(-6)" stroke={INK} strokeWidth={4} opacity={1 - turn * 0.5}>
        <rect x={-260} y={-200} width={520} height={400} fill="#e2dac6" />
        <text y={-120} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={30} fill={INK} stroke="none">1900</text>
        <text y={-40} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={P.crimson} stroke="none">A MONSTER!</text>
        {turn > 0 && <g stroke={P.crimson} strokeWidth={14}><line x1={-220} y1={-160} x2={220} y2={160} /><line x1={220} y1={-160} x2={-220} y2={160} /></g>}
      </g>
      {turn > 0 && (
        <g transform={`translate(1180 ${lerp(700, 500, turn)}) rotate(4) scale(${turn})`} stroke={INK} strokeWidth={4}>
          <rect x={-300} y={-220} width={600} height={440} fill="#f7efd8" />
          <text y={-150} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={30} fill={INK} stroke="none">1904</text>
          <text y={-80} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.royal} stroke="none">THE CHARMING,</text>
          <text y={-36} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.royal} stroke="none">PROGRESSIVE,</text>
          <text y={8} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.royal} stroke="none">GRANDMOTHERLY</text>
          <text y={52} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.royal} stroke="none">EMPRESS DOWAGER</text>
          <circle cx={0} cy={140} r={50} fill="#8a7a62" />
        </g>
      )}
      <text x={1800} y={120} textAnchor="end" fontFamily={TITLE} fontSize={20} fill="#9a8a8a">illustrative headlines</text>
    </Stage>
  );
};

// ---------------------------------------------------------------- b311: autumn 1908 — Cixi, 72, sick with dysentery
const sickCixi = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Chip text="AUTUMN 1908 · CIXI, AGED 72" o={ramp(c.abs, c.from + 0.3)} />}>
      <Interior dim={0.2} />
      <rect x={560} y={760} width={600} height={150} rx={10} fill="#7a2a1e" stroke={INK} strokeWidth={5} />
      <rect x={560} y={700} width={150} height={80} rx={10} fill={P.gold} stroke={INK} strokeWidth={4} />
      <Fig x={820} y={900} scale={0.62} {...look("cixiOld")} pose="sit" lean={-6} nod={-6} mood="worried" leftArm={30} />
      <Fig x={1360} y={990} scale={0.6} {...look("doctor")} facing={-1} rightArm={osc(s, 1.6, 60, 90)} nod={osc(s, 1.6, 0, 10)} />
      <Fig x={340} y={990} scale={0.56} {...look("liLianying")} facing={1} holdR="lantern" rightArm={40} mood="worried" />
      <Tag x={860} y={150} text="RECURRING BOUTS OF SEVERE DYSENTERY" o={ramp(c.abs, wf(311, "dysentery"))} size={24} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b312: across the lake, Guangxu waits
const waiting = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.02} z1={1.08} focus={[1300, 620]} over={<Tag x={1100} y={1035} text="GUANGXU · 37 · PALE, THIN, WATCHFUL — WAITING" o={ramp(c.abs, wf(312, "pale"))} size={22} />}>
      <Sky id="cxDusk" />
      <Lake y={640} sec={s} h={540} />
      <path d="M 1000 700 Q 1400 620 1800 700 L 1800 760 Q 1400 800 1000 760 Z" fill="#9ccf7a" stroke={INK} strokeWidth={5} />
      <Pavilion x={1450} y={720} s={0.62} />
      <Fig x={1240} y={760} scale={0.42} {...look("guangxu")} holdR="none" facing={-1} look={-0.8} leftArm={osc(s, 4, 10, 25)} mood="stern" />
      <g transform="translate(260 640) scale(0.55)"><Pavilion x={0} y={0} /></g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b313: the mortal equation
const equation = (c: Ctx) => {
  const steps: [string, string, Parameters<typeof Icon>[0]["name"]][] = [
    ["HE WALKS OFF THE ISLAND", "walk", "horse"],
    ["RECLAIMS FULL POWER", "reclaim", "crown"],
    ["AVENGES 1898", "avenge", "sword"],
    ["…STARTING WITH YUAN SHIKAI", "starting", "skull"],
  ];
  return (
    <Stage c={c} z0={1} z1={1.02} over={<Narrator c={c} mood="grumpy" />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill={P.parch} />
      <Tag x={760} y={110} text="IF CIXI DIED FIRST…" o={ramp(c.abs, wf(313, "Cixi"))} size={34} />
      {steps.map(([t, w, icon], i) => {
        const k = popIn(c.abs, wf(313, w));
        return k > 0 ? (
          <g key={t} transform={`translate(${260 + i * 380} 520) scale(${k})`}>
            <circle r={110} fill="#fbfaf6" stroke={INK} strokeWidth={6} />
            <Icon name={icon} x={0} y={-6} size={140} />
            <rect x={-185} y={130} width={370} height={56} rx={10} fill={INK} />
            <text y={165} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={t.length > 22 ? 16 : 20} fill={P.goldLight}>{t}</text>
            {i < 3 && <path d="M 130 0 L 250 0" stroke={P.crimson} strokeWidth={8} markerEnd="" />}
          </g>
        ) : null;
      })}
      <Tag x={760} y={900} text="MANY INSIDE BEIJING UNDERSTOOD" o={ramp(c.abs, wf(313, "understood"))} size={24} dark={false} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b314: her intolerable thought
const thought = (c: Ctx) => {
  const k = ramp(c.abs, wf(314, "nephew") - 0.5, 0.6);
  const rip = ramp(c.abs, wf(314, "erase"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={1035} text="ERASING HER LEGACY THE MORNING AFTER HER FUNERAL" o={ramp(c.abs, wf(314, "erase"))} size={22} />}>
      <Interior dim={0.3} />
      <rect x={260} y={760} width={600} height={150} rx={10} fill="#7a2a1e" stroke={INK} strokeWidth={5} />
      <Fig x={520} y={900} scale={0.62} {...look("cixiOld")} pose="sit" lean={-6} mood="angry" leftArm={30} />
      {k > 0 && (
        <g opacity={k} transform="translate(1250 420)">
          <ellipse rx={420} ry={260} fill="#fbfaf6" stroke={INK} strokeWidth={6} />
          {[0, 1].map((i) => <circle key={i} cx={-360 - i * 60} cy={250 + i * 70} r={26 - i * 8} fill="#fbfaf6" stroke={INK} strokeWidth={5} />)}
          <Fig x={120} y={200} scale={0.5} {...look("guangxu")} holdR="none" rightArm={lerp(80, 150, rip)} leftArm={lerp(80, 150, rip)} mood="angry" />
          {[-1, 1].map((sd) => (
            <g key={sd} transform={`translate(${-150 + sd * rip * 60} ${-30 + rip * 40}) rotate(${sd * rip * 20})`}>
              <clipPath id={`rp${sd}`}><rect x={sd < 0 ? -90 : 0} y={-120} width={90} height={240} /></clipPath>
              <g clipPath={`url(#rp${sd})`}><Edict x={0} y={0} w={160} h={220} lines={5} title="CIXI" /></g>
            </g>
          ))}
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b315: back to 14 November 1908 — and the lab in 2008
const backTo = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.03}>
      <Sky id="cxNight" />
      <Lake y={700} sec={s} h={480} />
      <Pavilion x={480} y={710} s={0.9} />
      <rect x={960} y={-60} width={1020} height={1200} fill="url(#cxLab)" />
      <rect x={960} y={860} width={1020} height={320} fill="#b9c8d2" stroke={INK} strokeWidth={5} />
      <g transform="translate(1440 0)"><LabBench x={0} y={860} s={0.6} sec={s} /></g>
      <rect x={957} y={-60} width={6} height={1200} fill={INK} />
      <Tag x={480} y={150} text="14 NOVEMBER 1908" size={30} />
      <Tag x={1440} y={150} text="2008" size={30} dark={false} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b316–b317: chapter 9 — her birthday, then the relapse
const birthday = (c: Ctx) => {
  const ill = ramp(c.abs, wf(317, "relapse"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[1250, 600]} over={<>
      <Chip text="EARLY NOVEMBER 1908" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={1250} y={150} text={ill > 0.5 ? "DAYS LATER: A VIOLENT RELAPSE" : "HER BIRTHDAY"} o={ramp(c.abs, c.from + 0.6)} size={28} />
    </>}>
      <Interior />
      <g transform="translate(1250 400)">
        <rect x={-140} y={-140} width={280} height={280} rx={10} fill={P.crimson} stroke={INK} strokeWidth={6} />
        <text y={50} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={170} fill={P.goldLight}>壽</text>
      </g>
      <Throne x={1250} y={940} s={0.6} screen={false} />
      <Fig x={1250} y={840} scale={0.5} {...look("cixiOld")} pose="sit" mood={ill > 0.5 ? "worried" : "happy"} lean={-ill * 8} nod={ill * 12} />
      {[0, 1].map((i) => (
        <Fig key={i} x={[1050, 1500][i]} y={880} scale={0.5} {...look("eunuch")} facing={i ? -1 : 1} holdR={ill > 0.5 ? "none" : "lantern"} rightArm={ill > 0.5 ? 120 : 40} mood={ill > 0.5 ? "surprised" : "happy"} lean={ill * 10} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b318: the physicians whisper — "hours or days"
const whispers = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={1035} text={'"THE OLD BUDDHA" — HOURS OR DAYS LEFT'} o={ramp(c.abs, wf(318, "hours"))} size={26} />}>
      <Interior dim={0.25} />
      <rect x={720} y={300} width={480} height={600} fill="#5a2a1a" stroke={INK} strokeWidth={6} />
      <line x1={960} y1={300} x2={960} y2={900} stroke={INK} strokeWidth={5} />
      <Fig x={560} y={990} scale={0.62} {...look("doctor")} facing={1} lean={10} rightArm={osc(s, 1.2, 80, 110)} />
      <Fig x={760} y={990} scale={0.6} {...look("doctor")} coat="#5a5a3a" facing={-1} lean={10} nod={osc(s, 1.4, 0, 10)} />
      <Fig x={1350} y={990} scale={0.58} {...look("liLianying")} facing={-1} mood="worried" leftArm={osc(s, 2, 20, 50)} />
      <Tag x={760} y={150} text="13 NOVEMBER 1908" o={ramp(c.abs, wf(318, "November"))} size={26} dark={false} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b319–b320: Guangxu, by some accounts up and reading days earlier
const reading = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="BY SOME ACCOUNTS: UP, READING, TALKING" o={ramp(c.abs, wf(319, "accounts"))} size={24} />
      <Tag x={760} y={1035} text="FEW EXPECTED HIM TO DIE FIRST" o={ramp(c.abs, wf(320, "Few"))} size={26} />
    </>}>
      <Interior />
      <Desk x={760} y={960} w={420} />
      <Memorials x={640} y={800} n={3} c="#c9d8e8" />
      <Fig x={900} y={990} scale={0.66} {...look("guangxu")} facing={-1} holdR="book" rightArm={osc(s, 2.4, 70, 90)} nod={8} mood="calm" />
      <Fig x={1350} y={990} scale={0.56} {...look("eunuch")} facing={-1} holdR="papers" rightArm={50} look={-0.6} mood="sly" />
    </Stage>
  );
};

export const p16: Shot[] = [
  { b: 304, kind: "draw", note: "The Summer Palace, 1903–05: Cixi poses on a throne before a pavilion; Yu Xunling works his bellows camera (flash); YU XUNLING · SON OF A QING ENVOY TO FRANCE", draw: photographer },
  { b: 305, kind: "draw", note: "Real photograph of Cixi by Yu Xunling (Commons, public domain), framed; host; RETOUCHED ON THE GLASS / PRINTS SENT AS GIFTS", draw: portrait, sfx: [[0.02, "archive"]] },
  { b: 307, kind: "draw", note: "Seal + silk curtain fade on the left while photo prints multiply on the right; MANUFACTURED THROUGH MASS MEDIA; host", draw: media },
  { b: 309, kind: "draw", note: "A 1900 paper 'A MONSTER!' gets crossed out; a 1904 paper rises: 'THE CHARMING, PROGRESSIVE, GRANDMOTHERLY EMPRESS DOWAGER' (labelled illustrative headlines); SOME OF THE SAME WESTERN PAPERS", draw: pressTurns },
  { b: 310, kind: "close", note: "Host: beneath the pearls and portraits, her body was failing", heading: "BUT HER BODY WAS FAILING", mood: "grumpy" },
  { b: 311, kind: "draw", note: "Autumn 1908: Cixi, 72, lies back on a couch; a physician and Li Lianying attend; RECURRING BOUTS OF SEVERE DYSENTERY", draw: sickCixi },
  { b: 312, kind: "draw", note: "Dusk: across the lake on Yingtai, Guangxu stands watching the far shore; GUANGXU · 37 · PALE, THIN, WATCHFUL — WAITING", draw: waiting },
  { b: 313, kind: "draw", note: "IF CIXI DIED FIRST…: four steps pop — HE WALKS OFF THE ISLAND → RECLAIMS FULL POWER → AVENGES 1898 → …STARTING WITH YUAN SHIKAI; MANY INSIDE BEIJING UNDERSTOOD; host", draw: equation, sfx: [[0.3, "card"], [0.45, "card"], [0.6, "card"], [0.8, "card"]] },
  { b: 314, kind: "draw", note: "Cixi on her sickbed; a thought bubble: Guangxu tears up a CIXI edict; ERASING HER LEGACY THE MORNING AFTER HER FUNERAL", draw: thought },
  { b: 315, kind: "draw", note: "Split: the island pavilion at night (14 NOVEMBER 1908) | the 2008 lab", draw: backTo },
  { b: 316, kind: "draw", note: "Chapter 9 opens: a birthday under a red 壽 (longevity) sign; Cixi on the throne, eunuchs with lanterns; at 'relapse' she slumps and they rush in (bottom-left clear)", draw: birthday },
  { b: 318, kind: "draw", note: "13 November 1908: two physicians whisper outside a closed door; Li Lianying waits; \"THE OLD BUDDHA\" — HOURS OR DAYS LEFT", draw: whispers },
  { b: 319, kind: "draw", note: "Guangxu reads at his desk; a eunuch watches him; BY SOME ACCOUNTS: UP, READING, TALKING; FEW EXPECTED HIM TO DIE FIRST", draw: reading },
];

void React; void Edict; void Narrator;
