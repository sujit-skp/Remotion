// Part 10 (22:30–25:00): chapter 5 "The marble boat and the silver trail" — b193 (the boat) to b210 (the cartoon falls apart).
// Host: the photo, the phone clip, closes, the question card, the silver-trail diagram.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import {
  CJK, Chip, Desk, Edict, Fig, Hall, INK, Interior, Ironclad, Lake, MarbleBoat, Memorials, Narrator, Pavilion, Photo, Sky, Stage, Tag, Tree, Cloud,
  lerp, look, osc, popIn, ramp, wf,
} from "../draw";
import type { Look } from "../draw";

const WORKER: Look = { outfit: "peasant", coat: "#4f6a8a", trim: "#3a2a1c", hair: "queue", mood: "calm" };
const TOURIST: Look = { outfit: "suit", coat: "#5a7a9a", trim: P.crimson, hair: "western", mood: "happy" };
const CENSOR: Look = { ...look("minister"), coat: "#3a3a5a", beard: "long", beardColor: "#cfc8bc", mood: "stern" };

// ---------------------------------------------------------------- b193: the real Marble Boat (photo)
const boatPhoto = (c: Ctx) => (
  <Photo c={c} img="marbleboat.jpg" cap="THE MARBLE BOAT · SUMMER PALACE, BEIJING" sub="photo: Daniel Case · CC BY-SA 3.0" w={860} h={600} x={880} focus={[0.55, 0.5]} zoom={1.15} mood="smug">
    <Tag x={860} y={150} text="36 M · SHAPED LIKE A PADDLE STEAMER · STONE HULL" o={ramp(c.abs, wf(193, "thirty-six-meter"))} size={22} />
  </Photo>
);

// ---------------------------------------------------------------- b194–b195: it rests on piers — it cannot sail, cannot fire
const piers = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={500} y={140} text="IT CANNOT SAIL" o={ramp(c.abs, wf(195, "sail"))} size={30} />
      <Tag x={1250} y={140} text="IT CANNOT FIRE A CANNON" o={ramp(c.abs, wf(195, "fire"))} size={30} dark={false} />
    </>}>
      <Sky />
      <Cloud x={300} y={240} />
      <rect x={-60} y={620} width={2040} height={560} fill="#5fb6d8" stroke={INK} strokeWidth={5} />
      {[620, 820, 1020, 1220].map((x) => <rect key={x} x={x - 30} y={700} width={60} height={380} fill="#c9c2b0" stroke={INK} strokeWidth={4} opacity={ramp(c.abs, wf(194, "piers"))} />)}
      <MarbleBoat x={920} y={700} s={0.9} />
      <rect x={-60} y={980} width={2040} height={200} fill="#8a7a5a" stroke={INK} strokeWidth={5} />
      <Fig x={lerp(100, 400, Math.min(1, s / 4))} y={1060} scale={0.5} {...TOURIST} walk={s < 4 ? s * 5 : undefined} rightArm={osc(s, 2, 90, 120)} />
      <Fig x={1650} y={1060} scale={0.5} {...TOURIST} coat="#9a5a6a" hair="bob" facing={-1} holdR="book" rightArm={60} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b196: the popular story — warships for Japan, a garden for her
const popular = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={960} y={70} text="THE POPULAR STORY" o={ramp(c.abs, c.from + 0.3)} size={28} />
      <Tag x={480} y={1035} text="JAPAN: STEEL WARSHIPS" o={ramp(c.abs, wf(196, "Japan"))} size={24} />
      <Tag x={1300} y={1035} text="CIXI: THE NAVY'S MONEY → A GARDEN" o={ramp(c.abs, wf(196, "budget"))} size={22} dark={false} />
    </>}>
      <rect x={-60} y={-60} width={1020} height={1200} fill="#cfe0ee" />
      <rect x={960} y={-60} width={1020} height={1200} fill="#f7e6c0" />
      <rect x={957} y={-60} width={6} height={1200} fill={INK} />
      <rect x={-60} y={700} width={1020} height={480} fill="#5f9ac0" stroke={INK} strokeWidth={5} />
      <Ironclad x={460} y={760} s={0.7} facing={1} flag="jp" sec={s} />
      <rect x={960} y={760} width={1020} height={420} fill="#7fc8e0" stroke={INK} strokeWidth={5} />
      <g transform="translate(1440 780) scale(0.45)"><MarbleBoat x={0} y={0} /></g>
      <g stroke={INK} strokeWidth={4}>
        <rect x={1060} y={380} width={180} height={120} fill="#5a3a22" />
        <text x={1150} y={455} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={P.goldLight} stroke="none">NAVY</text>
      </g>
      {Array.from({ length: 6 }, (_, i) => {
        const u = (s * 0.5 + i / 6) % 1;
        return <ellipse key={i} cx={lerp(1240, 1480, u)} cy={440 + Math.sin(u * Math.PI) * -120 + u * 200} rx={22} ry={12} fill="#d8dde2" stroke={INK} strokeWidth={3} />;
      })}
      <path d="M 1660 1180 L 1660 900 Q 1800 880 1990 900 L 1990 1180 Z" fill="#c9c2b0" stroke={INK} strokeWidth={5} />
      <Fig x={1810} y={950} scale={0.6} {...look("cixiOld")} facing={-1} rightArm={osc(s, 1.4, 90, 140)} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b197–b198: a thirty-second viral clip
const viral = (c: Ctx) => {
  const s = c.sec;
  const prog = Math.min(1, s / 4);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Narrator c={c} mood="smug" />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#2a2a34" />
      <g transform="translate(760 540)">
        <rect x={-230} y={-440} width={460} height={880} rx={50} fill="#111" stroke="#555" strokeWidth={8} />
        <rect x={-200} y={-380} width={400} height={760} rx={10} fill="#5fb6d8" />
        <g transform="translate(0 30) scale(0.4)"><MarbleBoat x={0} y={0} /></g>
        <text x={0} y={-300} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill="#fff">SHE SANK THE NAVY!</text>
        <rect x={-180} y={330} width={360} height={10} rx={5} fill="#555" />
        <rect x={-180} y={330} width={360 * prog} height={10} rx={5} fill={P.crimson} />
        <text x={150} y={300} textAnchor="end" fontFamily="monospace" fontSize={28} fill="#fff">0:{String(Math.round(prog * 30)).padStart(2, "0")} / 0:30</text>
        <path d="M -20 160 L 30 190 L -20 220 Z" fill="#fff" opacity={0.85} />
      </g>
      <Tag x={760} y={1040} text="AN UNFORGETTABLE STORY" o={ramp(c.abs, wf(197, "unforgettable"))} size={26} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b202: 1885 — the Naval Admiralty under Prince Chun
const admiralty = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.18} z1={1.24} focus={[780, 760]} over={<>
      <Chip text="1885 · THE NAVAL ADMIRALTY" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="HEADED BY PRINCE CHUN — GUANGXU'S FATHER" o={ramp(c.abs, wf(202, "Prince"))} size={24} />
    </>}>
      <Interior />
      <g>
        <rect x={860} y={150} width={280} height={66} rx={6} fill="#1d1712" stroke={P.gold} strokeWidth={4} />
        <text x={1000} y={196} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={40} fill={P.goldLight}>海軍衙門</text>
      </g>
      <Desk x={780} y={960} w={520} />
      <g transform="translate(700 800) scale(0.22)"><Ironclad x={0} y={0} flag="qing" smoke={0} /></g>
      <Memorials x={940} y={800} n={4} />
      <Fig x={1100} y={990} scale={0.66} {...look("chun")} facing={-1} holdR="brush" rightArm={osc(s, 1.2, 70, 100)} nod={8} />
      <Fig x={420} y={990} scale={0.6} {...look("liHongzhang")} facing={1} rightArm={osc(s, 1.6, 50, 80)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b203: rebuilding the gardens for her
const rebuild = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={150} text="FOR HER RETIREMENT AND HER 60TH BIRTHDAY" o={ramp(c.abs, wf(203, "retirement"))} size={26} />}>
      <Sky />
      <Lake y={780} sec={s} h={400} />
      <Pavilion x={600} y={780} s={0.8} />
      <g stroke="#7a4a22" strokeWidth={6}>
        {[1150, 1350, 1550].map((x) => <line key={x} x1={x} y1={780} x2={x} y2={420} />)}
        {[480, 600, 720].map((y) => <line key={y} x1={1120} y1={y} x2={1580} y2={y} />)}
      </g>
      <Fig x={1250} y={600} scale={0.4} {...WORKER} holdR="hammer" rightArm={osc(s, 0.5, 60, 160)} />
      <Fig x={1450} y={480} scale={0.4} {...WORKER} coat="#6a5a3a" holdR="hammer" rightArm={osc(s, 0.6, 160, 60)} />
      <Fig x={1700} y={780} scale={0.5} {...WORKER} coat="#5a6a3a" holdR="keg" rightArm={30} walk={s * 4} facing={-1} />
      <path d="M -60 1180 L -60 930 Q 300 900 640 940 L 700 1180 Z" fill="#c9c2b0" stroke={INK} strokeWidth={5} />
      <Fig x={300} y={1000} scale={0.62} {...look("chun")} facing={1} rightArm={osc(s, 1.6, 80, 130)} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b204: Kunming Lake dug out — labelled a "naval training school"
const label = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={1035} text="PAST THE CENSORS: A 'NAVAL TRAINING SCHOOL'" o={ramp(c.abs, wf(204, "naval"))} size={24} />}>
      <Sky />
      <rect x={-60} y={600} width={2040} height={580} fill="#a8845a" stroke={INK} strokeWidth={5} />
      <path d="M 300 720 Q 960 980 1620 720 L 1620 760 Q 960 1040 300 760 Z" fill="#5fb6d8" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={5}>
        <rect x={1650} y={380} width={20} height={300} fill="#7a4a22" />
        <rect x={1460} y={380} width={400} height={130} rx={10} fill={P.cream} />
        <text x={1660} y={432} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={INK} stroke="none">NAVAL TRAINING</text>
        <text x={1660} y={476} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={INK} stroke="none">SCHOOL</text>
      </g>
      {[0, 1, 2, 3].map((i) => (
        <Fig key={i} x={380 + i * 300} y={720 + (i % 2) * 40} scale={0.5} {...WORKER} coat={["#4f6a8a", "#6a5a3a", "#5a6a3a", "#7a4a4a"][i]} holdR="shovel" lean={osc(s, 1, 0, 12, i)} rightArm={osc(s, 1, 60, 130, i)} leftArm={osc(s, 1, 60, 130, i)} />
      ))}
      <Fig x={1760} y={1000} scale={0.6} {...look("eunuch")} facing={-1} rightArm={osc(s, 2, 90, 120)} mood="sly" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b205: the silver trail — governors → banks → interest → the garden
const trail = (c: Ctx) => {
  const s = c.sec;
  const k1 = ramp(c.abs, wf(205, "contributions"), 0.6);
  const k2 = ramp(c.abs, wf(205, "banks"), 0.6);
  const k3 = ramp(c.abs, wf(205, "interest"), 0.6);
  const k4 = ramp(c.abs, wf(205, "principal"), 0.6);
  const Ingots: React.FC<{ x0: number; x1: number; y: number; k: number; n?: number; dashed?: boolean }> = ({ x0, x1, y, k, n = 4, dashed }) =>
    k <= 0 ? null : (
      <g opacity={k}>
        <line x1={x0} y1={y} x2={x1} y2={y} stroke={dashed ? P.crimson : P.gold} strokeWidth={8} strokeDasharray={dashed ? "18 12" : undefined} />
        {Array.from({ length: n }, (_, i) => {
          const u = (s * 0.4 + i / n) % 1;
          return <ellipse key={i} cx={lerp(x0, x1, u)} cy={y - 18} rx={20} ry={11} fill="#d8dde2" stroke={INK} strokeWidth={3} />;
        })}
      </g>
    );
  return (
    <Stage c={c} z0={1} z1={1.02} over={<Narrator c={c} mood="grumpy" />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill={P.parch} />
      <g transform="translate(-40 80) scale(1.15)">
      <Tag x={760} y={70} text={'"NAVAL DEFENSE CONTRIBUTIONS"'} o={k1} size={28} />
      {[0, 1, 2].map((i) => <Fig key={i} x={150 + i * 120} y={560 + i * 30} scale={0.42} {...look("minister")} coat={["#1f2d5c", "#3a5a4a", "#5a1e1e"][i]} holdR="none" rightArm={osc(s, 1.6, 80, 110, i)} />)}
      <Tag x={270} y={680} text="PROVINCIAL GOVERNORS" o={k1} size={20} />
      <Ingots x0={420} x1={620} y={470} k={k1} />
      <g opacity={Math.max(0.15, k2)} stroke={INK} strokeWidth={5}>
        <rect x={640} y={330} width={280} height={230} fill="#e9e1cc" />
        <path d="M 620 340 L 780 260 L 940 340 Z" fill="#c9c2b0" />
        {[680, 760, 840].map((x) => <rect key={x} x={x} y={380} width={30} height={170} fill="#c9c2b0" />)}
        <text x={780} y={318} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={INK} stroke="none">BANK</text>
      </g>
      <Ingots x0={940} x1={1180} y={430} k={k3} n={3} />
      <Tag x={1060} y={370} text="THE INTEREST" o={k3} size={20} dark={false} />
      <Ingots x0={940} x1={1180} y={540} k={k4} n={2} dashed />
      <Tag x={1020} y={600} text="SOME PRINCIPAL — BY MANY ESTIMATES" o={k4} size={18} />
      <g opacity={Math.max(0.15, k3)}><Pavilion x={1380} y={600} s={0.55} /></g>
      <Tag x={1290} y={700} text="TERRACES · OPERA STAGES · THE BOAT" o={k3} size={18} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b206–b207: the censors protest
const censors = (c: Ctx) => {
  const s = c.sec;
  const q = ramp(c.abs, wf(207, "whatever"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={1035} text="COURT CENSORS PROTESTED IN WRITING" o={ramp(c.abs, wf(207, "censors"))} size={26} />}>
      <Interior />
      <Fig x={1450} y={940} scale={0.66} {...look("cixiOld")} facing={-1} rightArm={osc(s, 2, 30, 60)} mood="stern" />
      <Fig x={700} y={990} scale={0.66} {...CENSOR} pose="kneel" facing={1} holdR="scroll" rightArm={110} nod={6} />
      {q > 0 && (
        <g opacity={q} transform="translate(700 380)">
          <rect x={-420} y={-150} width={840} height={260} rx={12} fill="#f7ecc8" stroke={INK} strokeWidth={5} />
          <text x={0} y={-80} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={34} fill={INK}>Whatever the label on the money,</text>
          <text x={0} y={-30} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={34} fill={INK}>every tael is squeezed from the people…</text>
          <text x={0} y={20} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={34} fill={INK}>…while the warships go unfunded.</text>
          <text x={380} y={80} textAnchor="end" fontFamily={TITLE} fontWeight={900} fontSize={20} fill="#6b5536">— the censors' argument, in summary</text>
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b209: her fingerprints on the naval silver
const fingerprint = (c: Ctx) => {
  const k = popIn(c.abs, wf(209, "fingerprints"));
  return (
    <Stage c={c} z0={1} z1={1.06} over={<Tag x={960} y={1000} text="HER FINGERPRINTS ARE ON THE NAVAL SILVER" o={ramp(c.abs, wf(209, "fingerprints"))} size={28} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#2a2228" />
      <g transform="translate(960 500)">
        <path d="M -300 80 Q -330 -120 -140 -100 Q 0 -230 140 -100 Q 330 -120 300 80 Q 0 170 -300 80 Z" fill="#d8dde2" stroke={INK} strokeWidth={8} />
        <text x={0} y={30} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={60} fill="#8a9098">海防</text>
        {k > 0 && (
          <g transform={`translate(120 -20) scale(${k}) rotate(-15)`} fill="none" stroke={P.crimson} strokeWidth={6} opacity={0.85}>
            {[20, 36, 52, 68, 84].map((r) => <ellipse key={r} rx={r * 0.8} ry={r} />)}
          </g>
        )}
      </g>
    </Stage>
  );
};

export const p10: Shot[] = [
  { b: 193, kind: "draw", note: "Real photo of the Marble Boat at the Summer Palace (Commons, CC BY-SA 3.0), framed; host; 36 M · SHAPED LIKE A PADDLE STEAMER · STONE HULL", draw: boatPhoto, sfx: [[0.02, "archive"]] },
  { b: 194, kind: "draw", note: "Drawn Marble Boat on Kunming Lake, stone piers visible under the water; tourists stroll and point; IT CANNOT SAIL / IT CANNOT FIRE A CANNON", draw: piers },
  { b: 196, kind: "draw", note: "THE POPULAR STORY, split: a Japanese warship steams out | silver flies from a NAVY chest to the Marble Boat while Cixi waves it on", draw: popular },
  { b: 197, kind: "draw", note: "A phone plays a 30-second clip: SHE SANK THE NAVY! with the Marble Boat; AN UNFORGETTABLE STORY; host", draw: viral },
  { b: 199, kind: "close", note: "Host: now let's audit the actual financial record", heading: "LET'S AUDIT THE RECORD", mood: "smug" },
  { b: 200, kind: "card", note: "Host card: question one", title: "QUESTION 1", host: "r", mood: "happy", body: { quote: "Did Cixi divert money raised for naval defense to rebuild the Summer Palace from 1888?" } },
  { b: 201, kind: "close", note: "Host: yes — that part is well documented", heading: "YES — WELL DOCUMENTED", mood: "grumpy" },
  { b: 202, kind: "draw", note: "1885: the Naval Admiralty office (海軍衙門); Prince Chun writes at a desk with a model warship; Li Hongzhang reports; HEADED BY PRINCE CHUN — GUANGXU'S FATHER", draw: admiralty },
  { b: 203, kind: "draw", note: "By the lake, workers on scaffolding hammer at new pavilions; Prince Chun directs; FOR HER RETIREMENT AND HER 60TH BIRTHDAY", draw: rebuild },
  { b: 204, kind: "draw", note: "Workers dig out Kunming Lake under a sign NAVAL TRAINING SCHOOL; a eunuch winks; PAST THE CENSORS", draw: label },
  { b: 205, kind: "draw", note: "Diagram: provincial governors → silver flows to a BANK → THE INTEREST → the garden (terraces, opera stages, the boat); a dashed red flow: SOME PRINCIPAL — BY MANY ESTIMATES; host", draw: trail, sfx: [[0.15, "pin"], [0.35, "pin"], [0.55, "pin"], [0.8, "pin"]] },
  { b: 206, kind: "draw", note: "A censor kneels with a scroll before Cixi; his argument in summary: whatever the label, every tael is squeezed from the people while warships go unfunded", draw: censors },
  { b: 208, kind: "close", note: "Host: Cixi did not appreciate the lecture", heading: "SHE DID NOT APPRECIATE THE LECTURE", mood: "smug" },
  { b: 209, kind: "draw", note: "A silver ingot stamped 海防 (naval defense); a red fingerprint presses onto it", draw: fingerprint },
  { b: 210, kind: "close", note: "Host: here is where modern historians dismantle the cartoon", heading: "BUT THE CARTOON FALLS APART", mood: "surprised" },
];

void Hall; void Tree; void Edict;
