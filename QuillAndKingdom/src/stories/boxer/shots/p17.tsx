// Part 17 (40:00–42:22): the remission (May / 28 Dec 1908); $13.7 M kept, ~$10.8 M returned; scholarships and a school;
// 1909's 47 scholars, 1910's 70, MIT's Chinese Students' Club; Hu Shih, Zhao Yuanren, Zhu Kezhen, Mei Yiqi; Tsinghua opens
// in the confiscated garden (1911); the irony; the fire and the kiln — end (b363–b380).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import {
  Cracks, Fig, Flag, Flames, IngotPile, Narrator, Paving, Pennant, Photo, Sky, Stage, Steamship, Tag, Track, TsinghuaGate,
  INK, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b366: scholarships to American universities + a preparatory school
const scholarships = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Tag x={560} y={150} text="SCHOLARSHIPS TO AMERICAN UNIVERSITIES" o={ramp(c.abs, wf(366, "scholarships") - 0.3)} size={26} />
      <Tag x={1400} y={150} text="+ A PREPARATORY SCHOOL IN BEIJING" o={ramp(c.abs, wf(366, "preparatory") - 0.3)} size={26} dark={false} />
    </>}>
      <Sky id="cxDay" />
      <Paving y={880} />
      <IngotPile x={300} y={860} s={0.7} rows={3} />
      <g opacity={ramp(c.abs, wf(366, "preparatory") - 0.3, 0.8)}>
        <TsinghuaGate x={1400} y={880} s={0.6} />
      </g>
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={lerp(420 + i * 130, 760 + i * 150, Math.min(1, s / 5))} y={1010 + (i % 2) * 14} scale={0.48} {...look(i === 1 ? "student2" : "student")} walk={s * 5} rightArm={i === 1 ? 40 : 10} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b367–b369: 1909 — 47 scholars sail; 1910 — 70 more
const sailing = (c: Ctx) => {
  const s = c.sec;
  const y10 = c.abs >= wf(369, "Seventy") - 0.3;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Tag x={960} y={150} text="THE FIRST SCHOLARS DIDN'T WAIT FOR THE SCHOOL" o={ramp(c.abs, c.from + 0.3)} size={28} />
      {(() => {
        const k = popIn(c.abs, wf(368, "forty") - 0.2);
        return k > 0 ? (
          <g transform={`translate(1520 330) scale(${k})`}>
            <rect x={-285} y={-90} width={570} height={190} rx={16} fill={P.cream} stroke={INK} strokeWidth={5} />
            <text x={0} y={-8} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={60} fill={P.crimson}>{y10 ? "1910 · 70" : "1909 · 47"}</text>
            <text x={0} y={52} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={INK}>{y10 ? "MORE STUDENTS FOLLOW" : "CHOSEN BY NATIONAL EXAMINATION"}</text>
          </g>
        ) : null;
      })()}
    </>}>
      <Sky id="cxDay" />
      <rect x={-60} y={700} width={2040} height={420} fill="#5f9ac8" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${((s * 80 + i * 700) % 2200) - 200} ${780 + i * 90} q 50 -18 100 0 t 100 0`} fill="none" stroke="#cfe6f6" strokeWidth={5} />)}
      <Steamship x={lerp(700, 980, c.t)} y={760} s={0.9} sec={s} flag="us" />
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={lerp(700, 980, c.t) - 180 + i * 110} y={606} scale={0.3} {...look(i % 2 ? "student2" : "student")} holdR="none" rightArm={osc(s, 0.8, 100, 160, i)} mood="happy" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b370: April 1910 — MIT's Chinese Students' Club
const mitClub = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={150} text="APRIL 1910 · A CHINESE STUDENTS' CLUB AT M.I.T." o={ramp(c.abs, wf(370, "Chinese") - 0.3)} size={28} />}>
      <Sky id="cxDay" />
      <Paving y={880} c="#c9c0b0" />
      <g transform="translate(960 880)" stroke={INK} strokeWidth={5}>
        <rect x={-420} y={-420} width={840} height={420} fill="#e8e2d4" />
        <path d="M -460 -416 L 0 -520 L 460 -416 Z" fill="#9aa0aa" />
        {[-300, -150, 0, 150, 300].map((x) => <rect key={x} x={x - 26} y={-400} width={52} height={400} fill="#f6f2e8" />)}
      </g>
      <Pennant x={960} y={430} text="M.I.T." c="#8a1f2a" s={1.1} />
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={600 + i * 240} y={1010 + (i % 2) * 14} scale={0.46} {...look(i % 2 ? "student2" : "student")} holdR={i % 2 ? "book" : "none"} rightArm={osc(s, 1.4, 40, 140, i)} mood="happy" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b371: names that reshaped modern China
const NAMES: [string, string, string][] = [["Hu", "HU SHIH", "WRITING IN EVERYDAY CHINESE"], ["Zhao", "ZHAO YUANREN", "PIONEERING LINGUIST"]];
const names = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<Tag x={960} y={150} text="EARLY INDEMNITY SCHOLARS" o={ramp(c.abs, c.from + 0.3)} size={30} />}>
      <Sky id="cxDay" />
      <Paving y={880} c="#d8d0bf" />
      {NAMES.map(([w, n, role], i) => {
        const k = ramp(c.abs, wf(371, w) - 0.3, 0.6);
        return (
          <g key={w}>
            <Fig x={620 + i * 680} y={945} scale={0.6} {...look(i ? "student2" : "student")} holdR={i ? "book" : "brush"} rightArm={osc(s, 1.2, 50, 90, i)} mood="happy" />
            <Tag x={620 + i * 680} y={1008} text={n} o={k} size={28} dark={false} />
            <Tag x={620 + i * 680} y={300} text={role} o={k} size={22} />
          </g>
        );
      })}
    </Stage>
  );
};
const zhuPhoto = (c: Ctx) => (
  <Photo c={c} img="zhu_kezhen.jpg" cap="ZHU KEZHEN WITH THE SOONG SIBLINGS" sub="founder of modern Chinese meteorology · Commons, public domain" w={1060} h={680} x={760} focus={[0.5, 0.5]} mood="happy" />
);
const meiPhoto = (c: Ctx) => (
  <Photo c={c} img="mei_yiqi.jpg" cap="MEI YIQI · A MEMORIAL BUST" sub="the engineer who led Tsinghua through war · photo 葉又嘉 · CC BY-SA 4.0" w={620} h={820} x={760} focus={[0.5, 0.4]} mood="happy" />
);

// ---------------------------------------------------------------- b372: spring 1911 — the school opens in Qinghua Yuan, the confiscated garden
const qinghuaYuan = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Tag x={960} y={70} text="QINGHUA YUAN · SPRING 1911" o={ramp(c.abs, wf(372, "Qinghua") - 0.3)} size={32} />
      <Tag x={960} y={160} text="CONFISCATED AFTER THE WAR — PRINCE DUAN REPORTEDLY MET THE BOXERS HERE" o={ramp(c.abs, wf(372, "confiscated") - 0.3)} size={22} />
    </>}>
      <Sky id="cxDay" />
      <rect x={-60} y={820} width={2040} height={300} fill="#8ac06a" stroke={INK} strokeWidth={5} />
      <TsinghuaGate x={960} y={840} s={0.9} />
      {[0, 1, 2].map((i) => <Fig key={i} x={lerp(1900 + i * 130, 1260 + i * 150, Math.min(1, s / 5))} y={1000 + (i % 2) * 14} scale={0.44} {...look(i === 1 ? "student2" : "student")} facing={-1} walk={s * 5} rightArm={20} />)}
      <Fig x={420} y={1000} scale={0.46} {...look("duan")} ghost="#c8b8a8" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b374: 1900 — tearing up the tracks under a rainless sky
const callback1900 = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={150} text="1900 · 'FOREIGN THINGS HAD ANGERED THE SKY'" o={ramp(c.abs, c.from + 0.3)} size={28} />}>
      <Sky id="cxDusk" />
      <circle cx={1680} cy={330} r={90} fill="#fff2c0" />
      <Cracks y={860} />
      <Track y={900} torn={ramp(c.abs, c.from + 0.8, 2)} />
      <Fig x={620} y={1010} scale={0.54} {...look("boxerYoung")} holdR="pickaxe" rightArm={osc(s, 0.8, 100, 160)} lean={6} />
      <Fig x={900} y={1010} scale={0.54} {...look("boxer")} holdR="none" rightArm={osc(s, 1, 120, 160)} leftArm={osc(s, 1, 120, 160)} lean={8} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b375: eight armies — an indemnity meant to keep China on its knees for forty years
const eightArmies = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={1035} text="AN INDEMNITY TO KEEP CHINA ON ITS KNEES FOR FORTY YEARS" o={ramp(c.abs, wf(375, "indemnity") - 0.3)} size={24} />}>
      <Sky id="cxSmoke" />
      <Paving y={880} />
      {["jp", "ru", "uk", "fr", "us", "de", "it", "at"].map((k, i) => (
        <g key={k}>
          <Flag x={lerp(-400 + i * 140, 230 + i * 150, Math.min(1, s / 4))} y={960} k={k} s={0.5} sec={s + i} />
        </g>
      ))}
      <IngotPile x={1630} y={880} s={0.72} rows={4} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b378: silver → laboratories, engineers, classrooms → Tsinghua University
const labs = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(378, "laboratories") - 0.3, 1);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Tag x={960} y={150} text="LABORATORIES · ENGINEERS · CLASSROOMS" o={k} size={30} />
      <Tag x={960} y={240} text="A CONFISCATED GARDEN BECAME TSINGHUA UNIVERSITY" o={ramp(c.abs, wf(378, "Tsinghua") - 0.3)} size={28} />
    </>}>
      <Sky id="cxDay" />
      <rect x={-60} y={820} width={2040} height={300} fill="#8ac06a" stroke={INK} strokeWidth={5} />
      <IngotPile x={lerp(400, 300, k)} y={860} s={lerp(0.8, 0.4, k)} rows={3} />
      <path d="M 390 800 Q 640 560 925 690" opacity={k} fill="none" stroke={P.gold} strokeWidth={10} strokeDasharray="20 12" />
      <g opacity={k}>
        <TsinghuaGate x={1240} y={840} s={0.8} />
      </g>
      <Fig x={900} y={1010} scale={0.5} {...look("student2")} holdR="book" rightArm={osc(s, 1, 50, 90)} mood="happy" />
      <Fig x={1600} y={1010} scale={0.5} {...look("student")} facing={-1} holdR="none" rightArm={osc(s, 1.4, 100, 140)} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b380: the fire meant to burn a civilization down becomes the kiln
const kiln = (c: Ctx) => {
  const s = c.sec;
  const vase = ramp(c.abs, wf(380, "kiln") - 0.4, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[860, 600]} over={<>
      <Tag x={860} y={150} text="THE FIRE … BECOMES THE KILN" o={ramp(c.abs, wf(380, "kiln") - 0.3)} size={32} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#2a1e1a" />
      <g transform="translate(860 880)" stroke={INK} strokeWidth={6}>
        <path d="M -300 0 L -300 -360 Q 0 -560 300 -360 L 300 0 Z" fill="#8a5a3a" />
        <path d="M -150 0 L -150 -150 Q 0 -240 150 -150 L 150 0 Z" fill="#1a1210" />
      </g>
      <Flames x={860} y={840} s={0.9} sec={s} />
      <g transform={`translate(860 ${lerp(700, 470, vase)})`} opacity={vase} stroke={INK} strokeWidth={5}>
        <path d="M -40 -160 Q -110 -60 -60 40 L 60 40 Q 110 -60 40 -160 Z" fill="#3f6fa8" />
        <path d="M -60 -40 Q 0 -10 60 -40" fill="none" stroke="#f2e6c8" strokeWidth={6} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- the shot list (Part 17)
export const p17: Shot[] = [
  { b: 363, kind: "card", note: "Host card: the remission — May 1908 Congress authorizes it; 28 December 1908 Roosevelt signs the order", title: "THE REMISSION", host: "r", mood: "happy", body: { timeline: [["MAY 1908", "Congress authorizes the remission"], ["28 DEC 1908", "Roosevelt signs the order"]] } },
  { b: 365, kind: "card", note: "Host card: the US cut its claim to ~$13.7 million and returned ~$10.8 million at first; a second remission in 1924", title: "THE MONEY", host: "r", mood: "happy", body: { vs: [{ h: "KEPT", lines: ["~$13.7 million"], c: P.crimson }, { h: "RETURNED", lines: ["~$10.8 million", "+ a second remission, 1924"], c: P.royal }] } },
  { b: 366, kind: "draw", note: "A pile of silver; three students in western suits walk off with suitcases; a gate appears: SCHOLARSHIPS TO AMERICAN UNIVERSITIES · + A PREPARATORY SCHOOL IN BEIJING", draw: scholarships },
  { b: 367, kind: "draw", note: "A steamship under the US flag crosses the Pacific; students wave on deck; 1909 · 47 — CHOSEN BY NATIONAL EXAMINATION, then 1910 · 70 MORE; THE FIRST SCHOLARS DIDN'T WAIT FOR THE SCHOOL", draw: sailing, sfx: [[0.45, "card"]] },
  { b: 370, kind: "draw", note: "A columned campus building with an M.I.T. pennant; four Chinese students cheer; APRIL 1910 · A CHINESE STUDENTS' CLUB AT M.I.T.", draw: mitClub },
  { b: 371, kind: "draw", note: "EARLY INDEMNITY SCHOLARS: HU SHIH (writing in everyday Chinese) and ZHAO YUANREN (pioneering linguist) appear as named", draw: names },
  { b: 371, w: 30, kind: "draw", note: "Archive: Zhu Kezhen with the Soong siblings (Commons PD), framed — founder of modern Chinese meteorology; host", draw: zhuPhoto, sfx: [[0.02, "archive"]] },
  { b: 371, w: 39, kind: "draw", note: "Archive: a memorial bust of Mei Yiqi (photo 葉又嘉, CC BY-SA 4.0), framed — the engineer who led Tsinghua through war; host", draw: meiPhoto, sfx: [[0.02, "archive"]] },
  { b: 372, kind: "draw", note: "Spring 1911: the white Tsinghua gate on a green lawn; students walk in; a pale ghost of Prince Duan to one side; QINGHUA YUAN · SPRING 1911; CONFISCATED AFTER THE WAR — PRINCE DUAN REPORTEDLY MET THE BOXERS HERE", draw: qinghuaYuan },
  { b: 373, kind: "close", note: "Host: pause — take in the arc of that irony", heading: "THE ARC OF THAT IRONY", mood: "smug" },
  { b: 374, kind: "draw", note: "Callback: two young Boxers tear up a railway under a rainless sky; 1900 · 'FOREIGN THINGS HAD ANGERED THE SKY'", draw: callback1900 },
  { b: 375, kind: "draw", note: "Eight flags march in; a pile of silver; AN INDEMNITY TO KEEP CHINA ON ITS KNEES FOR FORTY YEARS", draw: eightArmies },
  { b: 376, kind: "close", note: "Host: China did not reject the modern world — it absorbed it", heading: "IT ABSORBED IT", mood: "happy" },
  { b: 378, kind: "draw", note: "Silver flows (gold dashed line) into the Tsinghua gate; students with books; LABORATORIES · ENGINEERS · CLASSROOMS; A CONFISCATED GARDEN BECAME TSINGHUA UNIVERSITY", draw: labs },
  { b: 379, kind: "close", note: "Host: history rarely moves in straight lines", heading: "HISTORY RARELY MOVES IN STRAIGHT LINES", mood: "smug" },
  { b: 380, kind: "draw", note: "A brick kiln with fire below; a blue vase rises out of it, finished; host; THE FIRE … BECOMES THE KILN", draw: kiln },
];

void Pennant; void React;
