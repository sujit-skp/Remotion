// Part 1 (0:00–2:30) = the cold open "The garden of blood silver" (b0–b14) + the title + the opening of chapter 2.
// Host from the first seconds and in about half the shots (Narrator in scenes, photos, cards, close-ups, maps).
// Archive photos (Commons PD/CC, media/images/archive/credits.tsv) framed, never full screen; the host beside them.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Icon } from "../../../kit/icons";
import { PL } from "../kit";
import {
  Cathedral, Chip, Clapper, Cloud, Cracks, Fig, Flag, Flames, IngotPile, Lake, MudHouse, Narrator, Pennant, Photo, Sandbags, Sky,
  Smoke, Stage, Steamship, Tag, Tree, TsinghuaGate, Well, INK, Gate, Paving, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b0: the Tsing Hua gate, spring 1911
const gate1911 = (c: Ctx) => {
  const s = c.sec;
  const k1 = Math.min(1, s / 7);
  const k2 = Math.min(1, Math.max(0, (s - 1.2) / 7));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[760, 600]} over={<>
      <Chip text="BEIJING · SPRING 1911" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={140} text="A NEW SCHOOL IN AN OLD IMPERIAL GARDEN" o={ramp(c.abs, wf(0, "garden") - 0.4)} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky />
      <Cloud x={1250} y={170} s={1.1} />
      <Cloud x={260} y={230} s={0.8} />
      <Tree x={110} y={880} s={1.15} c="#6ab04a" />
      <Tree x={1360} y={880} s={1.0} c="#5aa04a" />
      <Tree x={1560} y={880} s={0.85} c="#7ac05a" />
      <TsinghuaGate x={760} y={880} s={0.95} />
      <rect x={-60} y={880} width={2040} height={240} fill="#cfe3a8" stroke={INK} strokeWidth={5} />
      <path d="M 640 880 L 880 880 L 1040 1100 L 480 1100 Z" fill="#e6dcc4" stroke={INK} strokeWidth={4} />
      <Fig x={lerp(1250, 840, k1)} y={1000} scale={0.56} {...look("student")} facing={-1} walk={k1 < 1 ? s * 5 : undefined} rightArm={k1 < 1 ? 10 : 70} />
      <Fig x={lerp(1450, 1020, k2)} y={1020} scale={0.56} {...look("student2")} facing={-1} walk={k2 < 1 ? s * 5 : undefined} />
      <Fig x={420} y={1010} scale={0.56} {...look("student")} holdR="book" rightArm={osc(s, 1.6, 40, 75)} nod={6} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b1: a classroom: an American teacher, Chinese students
const classroom = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[900, 600]} over={<Tag x={760} y={1035} text="MANY TEACHERS RECRUITED FROM AMERICA" o={ramp(c.abs, wf(1, "teachers") - 0.3)} size={26} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#e9dcc0" />
      <rect x={-60} y={860} width={2040} height={300} fill="#a07850" stroke={INK} strokeWidth={5} />
      <rect x={260} y={180} width={760} height={420} rx={8} fill="#2f4a3a" stroke="#7a4a22" strokeWidth={16} />
      <text x={640} y={300} textAnchor="middle" fontFamily="Georgia, serif" fontSize={54} fill="#f4f1e8">F = m · a</text>
      <text x={640} y={390} textAnchor="middle" fontFamily="Georgia, serif" fontSize={44} fill="#f4f1e8">H₂O · NaCl</text>
      <text x={640} y={480} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={42} fill="#f4f1e8">The quick brown fox…</text>
      <rect x={1300} y={160} width={300} height={360} fill="#cfe6f2" stroke={INK} strokeWidth={6} />
      <line x1={1450} y1={160} x2={1450} y2={520} stroke={INK} strokeWidth={5} />
      <Fig x={1080} y={960} scale={0.6} {...look("james")} facing={-1} holdR="papers" rightArm={osc(s, 1.6, 80, 120)} mood="happy" />
      {[0, 1, 2].map((i) => <Fig key={i} x={360 + i * 230} y={1000} scale={0.5} {...look(i % 2 ? "student2" : "student")} holdR="book" rightArm={osc(s, 1.8 + i * 0.3, 30, 60)} nod={6} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b2: across the Pacific to Cornell, Columbia, MIT
const SUBJECTS: [string, string][] = [["physics", "PHYSICS"], ["engineering", "ENGINEERING"], ["chemistry", "CHEMISTRY"], ["English", "ENGLISH"]];
const voyage = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]}>
      <Sky />
      <Cloud x={1640} y={360} s={1.0} />
      <Lake y={720} sec={s} h={460} />
      <Steamship x={lerp(380, 1180, c.t)} y={760} s={0.85} sec={s} />
      {SUBJECTS.map(([w, label], i) => {
        const k = popIn(c.abs, wf(2, w));
        return k > 0 ? (
          <g key={w} transform={`translate(${250 + i * 400} 120) scale(${k})`}>
            <rect x={-170} y={-40} width={340} height={70} rx={14} fill={P.cream} stroke={INK} strokeWidth={4} />
            <text x={0} y={10} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK}>{label}</text>
          </g>
        ) : null;
      })}
      {popIn(c.abs, wf(2, "Cornell")) > 0 && <g transform={`scale(1)`}><Pennant x={1300} y={1040} text="CORNELL" c="#b8322a" s={0.9 * popIn(c.abs, wf(2, "Cornell"))} rot={-10} /></g>}
      {popIn(c.abs, wf(2, "Columbia")) > 0 && <Pennant x={1540} y={1050} text="COLUMBIA" c="#2a5a9a" s={0.9 * popIn(c.abs, wf(2, "Columbia"))} rot={-6} />}
      {popIn(c.abs, wf(2, "Massachusetts")) > 0 && <Pennant x={1020} y={1050} text="M.I.T." c="#8a1f2a" s={0.9 * popIn(c.abs, wf(2, "Massachusetts"))} rot={-14} />}
      <Tag x={420} y={1035} text="ACROSS THE PACIFIC" o={ramp(c.abs, wf(2, "Pacific") - 0.3)} size={26} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b9: the British Legation, 1900 (archive)
const legationPhoto = (c: Ctx) => (
  <Photo c={c} img="british_legation.jpg" cap="THE BRITISH LEGATION · PEKING, 1900" sub="Sikh troops at the barricaded entrance · Commons, public domain" w={1000} h={660} x={790} focus={[0.5, 0.5]} zoom={1.12} mood="grumpy">
    <Tag x={790} y={1040} text="THE FAMOUS SIEGE — AND WHAT IT LEAVES OUT" o={ramp(c.abs, wf(9, "leaves") - 0.3)} size={24} />
  </Photo>
);

// ---------------------------------------------------------------- b13: the Eight-Nation Alliance's troops (archive)
const eightPhoto = (c: Ctx) => (
  <Photo c={c} img="eight_nations.jpg" cap="TROOPS OF THE EIGHT-NATION ALLIANCE · 1900" sub="Wikimedia Commons · public domain" w={1040} h={600} x={800} focus={[0.5, 0.5]} zoom={1.1} mood="smug">
    <Tag x={800} y={1040} text="NOT A STORY OF HEROES AND FANATICS" o={ramp(c.abs, wf(13, "heroes") - 0.3)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b5: not a billionaire, not a foundation
const Panel: React.FC<{ x: number; k: number; title: string; bad: number; children: React.ReactNode }> = ({ x, k, title, bad, children }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} 520) scale(${k})`}>
      <rect x={-270} y={-260} width={540} height={480} rx={18} fill="#f4f1ea" stroke={INK} strokeWidth={6} />
      <g>{children}</g>
      <rect x={-230} y={136} width={460} height={60} rx={10} fill={INK} stroke={INK} strokeWidth={4} />
      <text x={0} y={178} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={32} fill={P.goldLight}>{title}</text>
      {bad > 0 && (
        <g opacity={bad} stroke={P.crimson} strokeWidth={24} strokeLinecap="round">
          <line x1={-170} y1={-190} x2={170} y2={100} />
          <line x1={170} y1={-190} x2={-170} y2={100} />
        </g>
      )}
    </g>
  );
const notThem = (c: Ctx) => {
  const k1 = popIn(c.abs, c.from + 0.15);
  const k2 = popIn(c.abs, wf(5, "charitable") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Narrator c={c} mood="grumpy" />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#2f3a48" />
      <Panel x={480} k={k1} title="A BILLIONAIRE" bad={ramp(c.abs, wf(5, "billionaire") + 0.2, 0.3)}>
        <Icon name="coin" x={-80} y={-60} size={150} />
        <Icon name="bag" x={80} y={-50} size={170} />
      </Panel>
      <Panel x={1150} k={k2} title="A FOUNDATION" bad={ramp(c.abs, wf(5, "foundation") + 0.2, 0.3)}>
        <Icon name="paper" x={0} y={-50} size={200} />
      </Panel>
    </Stage>
  );
};

// ---------------------------------------------------------------- b6: eight armies, a looted palace, one tael per person
const NATIONS = ["jp", "ru", "uk", "fr", "us", "de", "it", "at"];
const warFine = (c: Ctx) => {
  const s = c.sec;
  const armies = wf(6, "eight");
  const loot = wf(6, "looted");
  const tael = wf(6, "tael");
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 700]} over={<>
      <Tag x={760} y={140} text="A WAR FINE IN SILVER" o={ramp(c.abs, wf(6, "war") - 0.2)} size={34} />
      {(() => {
        const k = popIn(c.abs, tael - 0.2);
        return k > 0 ? (
          <g transform={`translate(1500 330) scale(${k})`}>
            <rect x={-260} y={-110} width={520} height={220} rx={18} fill={P.cream} stroke={INK} strokeWidth={6} />
            <text x={0} y={-12} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={72} fill={P.crimson}>1 TAEL</text>
            <text x={0} y={56} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={INK}>FOR EVERY PERSON IN CHINA</text>
          </g>
        ) : null;
      })()}
    </>}>
      <Sky id="cxSmoke" />
      <Gate x={1400} y={900} s={0.8} open={1} />
      {ramp(c.abs, loot, 1) > 0 && <g opacity={ramp(c.abs, loot, 1)}><Smoke x={1180} y={600} s={0.9} sec={s} /><Flames x={1640} y={640} s={0.6} sec={s} /></g>}
      <Paving y={880} c="#c9bea6" />
      {NATIONS.map((n, i) => {
        const k = ramp(c.abs, armies + i * 0.18, 0.4);
        const x = lerp(-200, 90 + i * 118, k);
        return k > 0 ? <Flag key={n} x={x} y={880} k={n} s={0.72} sec={s + i} /> : null;
      })}
      {["usSoldier", "brSailor", "jpSoldier", "deSoldier", "ruSailor"].map((k, i) => {
        const kk = Math.min(1, Math.max(0, (s - 0.1 - i * 0.2) / 3));
        return kk > 0 ? <Fig key={k} x={lerp(-120 - i * 120, 160 + i * 175, kk)} y={1010} scale={0.5} {...look(k as "usSoldier")} walk={kk < 1 ? s * 5 : undefined} rightArm={kk < 1 ? 12 : osc(s, 1.5, 12, 40, i)} /> : null;
      })}
      <IngotPile x={1160} y={1060} s={0.55 * ramp(c.abs, wf(6, "silver"), 0.5)} rows={3} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b7: a Boxer, 1900 (archive photo)
const boxerPhoto = (c: Ctx) => (
  <Photo c={c} img="boxer_captured.jpg" cap="CAPTURED BOXER FLAGS · 1900" sub="British Indian Army soldiers with the flags · Commons, public domain" w={760} h={860} x={760} focus={[0.5, 0.35]} zoom={1.12} mood="smug">
    <Tag x={760} y={1045} text="ELEVEN YEARS EARLIER · SUMMER 1900" o={ramp(c.abs, wf(7, "Eleven"))} size={24} />
  </Photo>
);

// ---------------------------------------------------------------- b8: the Hollywood version
const hollywood = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.02} z1={1.06} focus={[900, 700]} over={<>
      <Tag x={1500} y={1035} text="55 DAYS · THE LEGATION QUARTER" o={ramp(c.abs, wf(8, "fifty-five") - 0.3)} size={26} />
    </>}>
      <Sky id="cxDusk" />
      <Paving y={860} c="#d6cbb4" />
      <Sandbags x0={420} x1={1260} y={940} rows={3} />
      <Fig x={560} y={1000} scale={0.56} {...look("diplomat")} rightArm={osc(s, 1.4, 70, 110)} holdR="rifle" />
      <Fig x={760} y={1000} scale={0.56} {...look("macdonald")} rightArm={osc(s, 1.8, 80, 130)} />
      <Fig x={960} y={1000} scale={0.56} {...look("usMarine")} rightArm={osc(s, 1.2, 60, 90)} lean={6} />
      <Fig x={1140} y={1000} scale={0.56} {...look("brSailor")} rightArm={osc(s, 1.5, 60, 90)} />
      <g opacity={0.55}>
        {[0, 1, 2].map((i) => <Fig key={i} x={1560 + i * 120 - ((s * 30) % 40)} y={1000} scale={0.46} {...look("boxer")} facing={-1} walk={s * 6} rightArm={130} />)}
      </g>
      <Clapper x={360} y={290} s={0.9} open={osc(s, 1.4, 0, 0.4)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b10: floods and drought in Shandong
const shandongDry = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[800, 700]} over={<>
      <Tag x={760} y={140} text="SHANDONG · FLOODS, THEN DROUGHT" o={ramp(c.abs, wf(10, "Shandong") - 0.3)} size={30} />
    </>}>
      <Sky id="cxDusk" />
      <MudHouse x={300} y={800} s={0.9} />
      <MudHouse x={1500} y={790} s={0.7} c="#bf9a6a" />
      <Cracks y={790} />
      <Well x={1150} y={960} s={0.8} />
      <Fig x={980} y={1000} scale={0.56} {...look("farmer")} rightArm={osc(s, 1.6, 20, 60)} lean={10} mood="worried" />
      <Fig x={620} y={1000} scale={0.56} {...look("boxerYoung")} holdR="sword" rightArm={osc(s, 0.9, 90, 160)} leftArm={osc(s, 0.9, 40, 10)} />
      <Fig x={420} y={1010} scale={0.52} {...look("boxer")} rightArm={osc(s, 0.8, 160, 100)} lean={8} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b11: the forgotten siege, Beitang (night, mine flash)
const beitangTease = (c: Ctx) => {
  const s = c.sec;
  const boom = wf(11, "underground");
  const f = Math.max(0, 1 - Math.abs(c.abs - boom - 0.3) / 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Chip text="BEITANG · THE NORTH CATHEDRAL" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="TWO MILES AWAY · A LONGER, DEADLIER SIEGE" o={ramp(c.abs, wf(11, "longer") - 0.3)} size={24} />
    </>}>
      <Sky id="cxNight" />
      <Cathedral x={960} y={900} s={0.82} hit={ramp(c.abs, wf(11, "killed"), 1.5)} />
      <Paving y={880} c="#a8a090" />
      {f > 0 && (
        <g opacity={f}>
          <ellipse cx={1500} cy={880} rx={260} ry={120} fill="#ffb02e" />
          <ellipse cx={1500} cy={850} rx={160} ry={90} fill="#ffe27a" />
          <Smoke x={1500} y={820} s={1.1} sec={s} />
        </g>
      )}
      <Fig x={640} y={1010} scale={0.56} {...look("favier")} rightArm={osc(s, 2, 90, 130)} />
      <Fig x={1240} y={1010} scale={0.56} {...look("frSailor")} rightArm={osc(s, 1.3, 20, 50)} lean={6} />
      <Fig x={450} y={1020} scale={0.5} {...look("convertW")} leftArm={osc(s, 1.8, 30, 70)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b13–b14: the title over a collage
const ICONS4: [string, "wheat" | "fire" | "train" | "crown", string][] = [["mud", "wheat", "MUD"], ["drought", "fire", "DROUGHT"], ["railway", "train", "RAILWAY STEEL"], ["imperial", "crown", "IMPERIAL ARROGANCE"]];
const title = (c: Ctx) => {
  const s = c.sec;
  const tk = ramp(c.abs, wf(14, "how", 1), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 540]} over={<>
      {tk > 0 && (
        <g opacity={tk} transform={`translate(0 ${(1 - tk) * -30})`}>
          <rect x={360} y={500} width={1200} height={240} rx={18} fill="#1d1712" fillOpacity={0.9} stroke={P.gold} strokeWidth={6} />
          <text x={960} y={628} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={88} fill={P.goldLight} letterSpacing={8}>BOXER REBELLION</text>
          <text x={960} y={704} textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontStyle="italic" fontWeight={600} fontSize={46} fill="#f4ead2">The Siege That Built a University</text>
        </g>
      )}
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDusk" />
      <Cracks y={900} c="#d7b77e" />
      {ICONS4.map(([w, ic, label], i) => {
        const k = popIn(c.abs, wf(14, w));
        return k > 0 ? (
          <g key={w} transform={`translate(${300 + i * 440} 300) scale(${k * (1 - 0.15 * tk)})`}>
            <circle r={110} fill="#fbfaf6" stroke={INK} strokeWidth={6} />
            <Icon name={ic} x={0} y={-6} size={150} />
            <rect x={-170} y={124} width={340} height={52} rx={10} fill={INK} />
            <text y={160} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={label.length > 14 ? 22 : 28} fill={P.goldLight}>{label}</text>
          </g>
        ) : null;
      })}
      {NATIONS.slice(0, 4).map((n, i) => <Flag key={n} x={150 + i * 60} y={1000} k={n} s={0.32} sec={s + i} />)}
      <Fig x={1280} y={1010} scale={0.5} {...look("boxer")} rightArm={osc(s, 1, 110, 160)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b16: western Shandong, a flat, crowded farm plain
const plain = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.05} z1={1} focus={[960, 640]} over={<>
      <Chip text="WESTERN SHANDONG · 1898" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={1300} y={1035} text="A FLAT, CROWDED FARMING PLAIN" o={ramp(c.abs, wf(16, "flat") - 0.3)} size={26} />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={1500} y={160} s={1.0} />
      {[120, 360, 640, 900, 1180, 1440, 1700].map((x, i) => <MudHouse key={x} x={x} y={700 + (i % 2) * 14} s={0.42 + (i % 3) * 0.05} c={i % 2 ? "#bf9a6a" : "#c9a777"} />)}
      <rect x={-60} y={712} width={2040} height={420} fill="#b9c77a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 9 }, (_, r) => <line key={r} x1={-60} y1={740 + r * 40} x2={1980} y2={740 + r * 40} stroke="#9aaa5a" strokeWidth={4} />)}
      <Fig x={lerp(300, 520, c.t)} y={960} scale={0.52} {...look("farmer")} holdR="hoe" rightArm={osc(s, 1.2, 40, 120)} lean={osc(s, 1.2, 4, 12)} />
      <Fig x={1500} y={980} scale={0.52} {...look("boatman")} facing={-1} walk={s * 4} />
      <Fig x={980} y={990} scale={0.5} {...look("farmWife")} leftArm={osc(s, 1.6, 20, 70)} lean={8} />
      <Fig x={1240} y={1000} scale={0.46} {...look("boxerYoung")} holdR="hoe" rightArm={osc(s, 1.0, 40, 110)} lean={10} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- the shot list (Part 1)
export const p1: Shot[] = [
  { b: 0, kind: "draw", note: "Spring 1911: the white Tsing Hua gate in a garden; students in suits walk up to it; host walks in; A NEW SCHOOL IN AN OLD IMPERIAL GARDEN", draw: gate1911 },
  { b: 1, kind: "draw", note: "A classroom: an American teacher points at a blackboard (F = m·a, H2O, English); Chinese students with books; MANY TEACHERS RECRUITED FROM AMERICA", draw: classroom },
  { b: 2, kind: "draw", note: "A steamship crosses the Pacific; PHYSICS, ENGINEERING, CHEMISTRY, ENGLISH pop; CORNELL, COLUMBIA, M.I.T. pennants", draw: voyage, sfx: [[0.3, "card"], [0.5, "card"], [0.8, "card"]] },
  { b: 3, kind: "card", note: "Host card: 1911 → today: Tsinghua University", title: "FROM PREP SCHOOL…", host: "r", mood: "happy", body: { num: "TSINGHUA", caption: "today one of the world's great science universities", note: "it opened as a preparatory school in 1911" } },
  { b: 4, kind: "close", note: "Host: who paid for it?", heading: "WHO PAID FOR IT?", mood: "surprised" },
  { b: 5, kind: "draw", note: "Two panels: A BILLIONAIRE ✗ (coin, money bag) | A FOUNDATION ✗; host", draw: notThem, sfx: [[0.1, "card"], [0.5, "card"]] },
  { b: 6, kind: "draw", note: "Eight flags and five soldiers of the allied armies march to a burning palace gate; silver ingots pile up; 1 TAEL FOR EVERY PERSON IN CHINA", draw: warFine, sfx: [[0.8, "card"]] },
  { b: 7, kind: "draw", note: "Archive photo: British Indian Army soldiers with captured Boxer flags, 1900 (Commons PD), framed; host; ELEVEN YEARS EARLIER · SUMMER 1900", draw: boxerPhoto, sfx: [[0.02, "archive"]] },
  { b: 8, kind: "draw", note: "The Hollywood version: a clapperboard; diplomats + marines behind silk sandbags, faint Boxer silhouettes; 55 DAYS · THE LEGATION QUARTER", draw: hollywood },
  { b: 9, kind: "draw", note: "Archive photo: the barricaded British Legation, 1900 (Commons PD), framed; host; THE FAMOUS SIEGE — AND WHAT IT LEAVES OUT", draw: legationPhoto, sfx: [[0.02, "archive"]] },
  { b: 10, kind: "draw", note: "Shandong: cracked earth, mud houses, a dry well; a farmer at the well, Boxer boys training; SHANDONG · FLOODS, THEN DROUGHT", draw: shandongDry },
  { b: 11, kind: "draw", note: "Beitang at night: the Gothic cathedral is chipped by shells; a mine flash; Favier, a French sailor, a refugee; TWO MILES AWAY · A LONGER, DEADLIER SIEGE", draw: beitangTease },
  {
    b: 12,
    kind: "terrain",
    note: "3D map of China: Beijing declares war (red pulse); Nanjing, Wuchang, Guangzhou, Shanghai pins: THE SOUTH STAYED OUT; host",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 115.5, lat: 32.5, dist: 3600, pitch: 62 },
      { at: 1, lon: 115.5, lat: 31.5, dist: 3300, pitch: 58 },
    ],
    host: "r",
    mood: "surprised",
    layers: [
      { city: PL.beijing, text: "BEIJING · WAR", capital: true, at: 0.05 },
      { pulse: PL.beijing, color: P.crimson, at: 0.1 },
      { city: PL.nanjing, text: "NANJING", at: 0.4 },
      { city: PL.wuchang, text: "WUCHANG", at: 0.45 },
      { city: PL.guangzhou, text: "GUANGZHOU", at: 0.5 },
      { city: PL.shanghai, text: "SHANGHAI", at: 0.55 },
      { label: [113.5, 27.8], text: "THE RICH SOUTH STAYED OUT", size: 30, at: 0.6 },
    ],
  },
  { b: 13, kind: "draw", note: "Archive photo: the famous line-up of the eight nations' soldiers, 1900 (Commons PD), framed; host; NOT A STORY OF HEROES AND FANATICS", draw: eightPhoto, sfx: [[0.02, "archive"]] },
  { b: 14, kind: "draw", note: "Title: MUD · DROUGHT · RAILWAY STEEL · IMPERIAL ARROGANCE pop; then BOXER REBELLION — The Siege That Built a University; host", draw: title, sfx: [[0.05, "card"], [0.2, "card"], [0.35, "card"], [0.5, "card"]] },
  {
    b: 15,
    kind: "terrain",
    note: "Chapter 2 opens: 3D map from Beijing down to western Shandong; NOT BEIJING → SHANDONG; host",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 116.4, lat: 39.6, dist: 1500, pitch: 66 },
      { at: 1, lon: 116.6, lat: 37.0, dist: 1700, pitch: 62 },
    ],
    host: "r",
    mood: "smug",
    layers: [
      { city: PL.beijing, text: "BEIJING", capital: true, at: 0.05 },
      { city: PL.jinan, text: "JINAN", at: 0.5 },
      { label: [116.2, 36.0], text: "SHANDONG", size: 40, at: 0.55 },
      { route: [PL.beijing, [116.6, 38.4], [116.4, 36.6]], color: P.gold, dur: 2.5, w: 10, at: 0.35 },
    ],
  },
  { b: 16, kind: "draw", note: "Western Shandong 1898: a flat green plain of fields, rows of mud villages; farmers hoe, a boatman walks; A FLAT, CROWDED FARMING PLAIN", draw: plain },
];

void Fig;
