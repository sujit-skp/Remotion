// Part 17 (40:00–42:30): chapter 9 — b321 (Puyi fetched) to b345 (suspect two). Both deaths are told on text cards.
// The 2008 findings stay exactly as the team reported them (as rewritten in prep_script.py).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import {
  Bridge, Chip, Desk, Edict, Fig, Gate, INK, Interior, LabBench, Lake, Narrator, Pavilion, Paving, Sedan, Sky, Slide, SpikeChart, Stage, Tag,
  lerp, look, osc, popIn, ramp, wf,
} from "../draw";
import type { Look } from "../draw";

const HISTORIAN = (coat: string): Look => ({ outfit: "suit", coat, trim: P.crimson, hair: "western", hairColor: "#3a3430", glasses: true, mood: "stern" });
const POLICE: Look = { outfit: "uniform", coat: "#2a3a5a", trim: "#c9a24a", hat: "peaked", hatColor: "#2a3a5a", hatBand: P.crimson, hair: "western", mood: "stern" };

const LabRoom: React.FC = () => (
  <g>
    <rect x={-60} y={-60} width={2040} height={1200} fill="url(#cxLab)" />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={i * 240} y1={0} x2={i * 240} y2={860} stroke="#9fb6c6" strokeWidth={4} />)}
    <rect x={-60} y={860} width={2040} height={300} fill="#b9c8d2" stroke={INK} strokeWidth={5} />
  </g>
);

// ---------------------------------------------------------------- b321–b322: 13 November — the two-year-old Puyi is brought in
const puyiFetched = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / Math.max(4, c.dur - 3));
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="13 NOVEMBER 1908" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={150} text="PUYI · AGED TWO · THE NEXT EMPEROR" o={ramp(c.abs, wf(321, "Puyi"))} size={28} />
      <Tag x={760} y={1035} text="LOCKING DOWN THE SUCCESSION" o={ramp(c.abs, wf(322, "locking"))} size={26} />
    </>}>
      <Sky id="cxNight" />
      <Gate x={1250} y={860} s={0.8} />
      <Paving y={860} />
      <Sedan x={lerp(-200, 560, Math.min(1, k * 1.6))} y={960} s={0.6} />
      <g transform={`translate(${lerp(560, 1150, Math.max(0, k * 1.6 - 0.6))} 0)`}>
        <g transform="translate(-85 840)"><Fig x={0} y={0} scale={0.3} {...look("puyiChild")} mood="worried" leftArm={osc(s, 0.6, 100, 150)} /></g>
        <Fig x={0} y={990} scale={0.6} {...look("eunuch")} leftArm={110} rightArm={110} walk={k > 0.4 && k < 1 ? s * 5 : undefined} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b323: 14 November, afternoon — a physician hurries to the island
const rushing = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / c.dur);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Chip text="14 NOVEMBER 1908 · AFTERNOON" o={ramp(c.abs, c.from + 0.3)} />}>
      <Sky id="cxDusk" />
      <Lake y={660} sec={s} h={520} />
      <path d="M 1100 700 Q 1450 620 1800 700 L 1800 760 Q 1450 800 1100 760 Z" fill="#9ccf7a" stroke={INK} strokeWidth={5} />
      <Pavilion x={1450} y={720} s={0.7} />
      <rect x={-60} y={680} width={460} height={500} fill="#c9c2b0" stroke={INK} strokeWidth={5} />
      <Bridge x0={400} x1={1110} y={740} />
      <Fig x={lerp(300, 1050, k)} y={725} scale={0.4} {...look("doctor")} holdR="suitcase" rightArm={10} walk={s * 7} />
      <Fig x={lerp(100, 850, k)} y={725} scale={0.38} {...look("eunuch")} walk={s * 7 + 1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b328: a hundred years of argument — coincidence or murder?
const debate = (c: Ctx) => {
  const s = c.sec;
  const year = 1908 + Math.round(Math.min(1, s / Math.max(2, c.dur - 0.5)) * 100);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Tag x={760} y={150} text={`${year}`} size={40} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill={P.parch} />
      <Tag x={430} y={320} text="AN EERIE COINCIDENCE?" size={28} dark={false} />
      <Tag x={1100} y={320} text="A CALCULATED MURDER?" size={28} />
      <rect x={-60} y={900} width={2040} height={300} fill="#a8845a" stroke={INK} strokeWidth={5} />
      <Fig x={330} y={990} scale={0.62} {...HISTORIAN("#5a4a3a")} facing={1} rightArm={osc(s, 0.9, 90, 150)} />
      <Fig x={560} y={990} scale={0.6} {...HISTORIAN("#3a4a5a")} hair="bob" facing={1} holdR="book" rightArm={osc(s, 1.3, 60, 100)} />
      <Fig x={1000} y={990} scale={0.62} {...HISTORIAN("#4a3a3a")} facing={-1} rightArm={osc(s, 1.1, 100, 160)} />
      <Fig x={1230} y={990} scale={0.6} outfit="gown" coat="#3a5a4a" trim={P.crimson} hat="skullcap" hair="queue" beard="long" beardColor="#cfc8bc" facing={-1} holdR="scroll" rightArm={osc(s, 1.5, 60, 100)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b329–b330: the 2008 report — two strands of hair, bones, burial clothes
const report = (c: Ctx) => {
  const s = c.sec;
  const items: [string, string][] = [["TWO STRANDS OF HAIR", "two"], ["BONE FRAGMENTS", "bone"], ["BURIAL CLOTHES", "clothes"]];
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Chip text="NOVEMBER 2008 · THE FORENSIC REPORT" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="NUCLEAR SCIENTISTS · POLICE FORENSICS · QING HISTORIANS" o={ramp(c.abs, wf(330, "nuclear"))} size={22} />
    </>}>
      <LabRoom />
      <LabBench x={760} y={860} s={0.9} sec={s} />
      <Fig x={240} y={960} scale={0.62} {...look("scientist")} rightArm={osc(s, 1.6, 60, 95)} />
      <Fig x={1240} y={960} scale={0.62} {...POLICE} facing={-1} holdR="clipboard" rightArm={osc(s, 2, 40, 70)} />
      <Fig x={1440} y={960} scale={0.6} {...HISTORIAN("#4a3a3a")} facing={-1} holdR="book" rightArm={60} />
      {items.map(([t, w], i) => {
        const k = popIn(c.abs, wf(330, w));
        return k > 0 ? (
          <g key={t} transform={`translate(${380 + i * 420} 170) scale(${k})`}>
            <rect x={-180} y={-50} width={360} height={100} rx={14} fill="#fbfaf6" stroke={INK} strokeWidth={5} />
            <text y={12} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={INK}>{t}</text>
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b331–b335: the innocent explanations, one by one
const innocent = (c: Ctx) => {
  const Box: React.FC<{ x: number; t: string; ask: string; no: string; children: React.ReactNode }> = ({ x, t, ask, no, children }) => {
    const k = popIn(c.abs, wf(ask.startsWith("3") ? 332 : 334, ask.slice(1)));
    const x0 = ramp(c.abs, wf(no.startsWith("3") ? 333 : 335, no.slice(1)), 0.3);
    return k > 0 ? (
      <g transform={`translate(${x} 450) scale(${k})`}>
        <rect x={-300} y={-260} width={600} height={480} rx={18} fill="#f4f1ea" stroke={INK} strokeWidth={6} />
        <g>{children}</g>
        <rect x={-260} y={140} width={520} height={60} rx={10} fill={INK} />
        <text y={182} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={t.length > 24 ? 22 : 28} fill={P.goldLight}>{t}</text>
        {x0 > 0 && <g opacity={x0} stroke={P.crimson} strokeWidth={24} strokeLinecap="round"><line x1={-200} y1={-200} x2={200} y2={120} /><line x1={200} y1={-200} x2={-200} y2={120} /></g>}
      </g>
    ) : null;
  };
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={760} y={110} text="THE INNOCENT EXPLANATIONS, ONE BY ONE" o={ramp(c.abs, c.from + 0.3)} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <LabRoom />
      <Box x={430} t="ARSENIC FROM THE TOMB?" ask="3tomb" no="3samples">
        {["#8a6a4a", "#6a4a32", "#a8845a"].map((col, i) => <rect key={col} x={-220} y={-200 + i * 100} width={440} height={100} fill={col} stroke={INK} strokeWidth={4} />)}
      </Box>
      <Box x={1110} t="A LIFETIME OF HERBAL REMEDIES?" ask="4herbal" no="4pattern">
        <path d="M -160 20 Q 0 150 160 20 Z" fill="#7a4a2a" stroke={INK} strokeWidth={5} />
        {[-90, -20, 50, 120].map((x, i) => <ellipse key={x} cx={x} cy={-60 - (i % 2) * 50} rx={40} ry={18} fill={i % 2 ? "#5a9a4a" : "#7aba5a"} stroke={INK} strokeWidth={4} />)}
      </Box>
    </Stage>
  );
};

// ---------------------------------------------------------------- b336: concentrated where his stomach had been — arsenic trioxide
const robe = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(336, "stomach"), 1);
  const pulse = 0.8 + 0.2 * Math.sin(s * 3);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[760, 540]} over={<>
      <Tag x={760} y={150} text="THE BURIAL CLOTHES OVER HIS STOMACH" o={ramp(c.abs, wf(336, "burial"))} size={26} />
      <Tag x={1450} y={640} text="ARSENIC TRIOXIDE · As₂O₃" o={ramp(c.abs, wf(336, "trioxide"))} size={26} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#1e2a3a" />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={i * 100} x2={1920} y2={i * 100} stroke="#2a3a4e" strokeWidth={2} />)}
      <g transform="translate(760 560)" stroke="#9fd6ff" strokeWidth={5} fill="none">
        <path d="M -120 -330 L 120 -330 L 330 -200 L 270 -120 L 160 -180 L 170 330 L -170 330 L -160 -180 L -270 -120 L -330 -200 Z" fill="#2a4a6a" />
        <circle cx={0} cy={-20} r={170 * k} fill="#ff4a3a" stroke="none" opacity={0.55 * k * pulse} />
        <circle cx={0} cy={-20} r={90 * k} fill="#ffb02e" stroke="none" opacity={0.7 * k * pulse} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b338–b339: the spike in his hair; the conclusion
const verdict = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, Math.max(0, (c.abs - wf(338, "Peak")) / 1.6));
  const stamp = popIn(c.abs, wf(339, "acute"));
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Tag x={760} y={1035} text="PEAK LEVELS IN HIS HAIR: MORE THAN 2,000 × NORMAL" o={ramp(c.abs, wf(338, "two"))} size={24} />}>
      <LabRoom />
      <SpikeChart x={760} y={420} w={1000} h={520} k={k} label="ARSENIC ALONG THE HAIR" />
      <Slide x={760} y={790} s={0.8} hi={k} />
      {stamp > 0 && (
        <g transform={`translate(1050 420) rotate(-12) scale(${stamp})`}>
          <rect x={-380} y={-80} width={760} height={160} rx={14} fill="#fff" fillOpacity={0.85} stroke={P.crimson} strokeWidth={12} />
          <text y={-6} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={50} fill={P.crimson}>ACUTE ARSENIC</text>
          <text y={50} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={50} fill={P.crimson}>POISONING</text>
        </g>
      )}
      <Fig x={1600} y={980} scale={0.62} {...look("scientist2")} facing={-1} mood="surprised" rightArm={osc(s, 2, 110, 140)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b342–b345: three prime suspects
const SUSPECTS: [string, string, Look][] = [
  ["YUAN SHIKAI", "afraid he'd be executed for 1898", look("yuan")],
  ["LI LIANYING / EUNUCHS", "afraid of a free Guangxu", look("liLianying")],
  ["CIXI HERSELF", "would not let him outlive her", look("cixiOld")],
];
export const lineup = (c: Ctx, hi: number, extra?: string, extraAt?: number) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.02} over={<>
      <Tag x={760} y={90} text="THREE PRIME SUSPECTS" size={30} />
      {extra && <Tag x={760} y={1035} text={extra} o={ramp(c.abs, extraAt ?? c.from + 1)} size={24} dark={false} />}
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#2a2a32" />
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={80} y1={250 + i * 110} x2={1440} y2={250 + i * 110} stroke="#4a4a56" strokeWidth={4} />)}
      {SUSPECTS.map(([name, motive, lk], i) => {
        const on = i === hi;
        const x = 300 + i * 460;
        const shown = hi >= i;
        return (
          <g key={name} opacity={shown ? (on ? 1 : 0.45) : 0.6}>
            <rect x={x - 190} y={200} width={380} height={680} rx={14} fill={on ? "#3a3a48" : "#30303a"} stroke={on ? P.gold : "#5a5a66"} strokeWidth={on ? 8 : 4} />
            {shown ? <Fig x={x} y={820} scale={0.72} {...lk} holdR="none" mood={on ? "sly" : "calm"} rightArm={on ? osc(s, 2, 20, 50) : 14} /> : <text x={x} y={600} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={160} fill="#5a5a66">?</text>}
            <rect x={x - 180} y={890} width={360} height={56} rx={8} fill={on ? P.gold : "#5a5a66"} />
            <text x={x} y={928} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill={INK}>{`${i + 1} · ${name}`}</text>
            {on && <text x={x} y={175} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={24} fill="#f4ead2">{motive}</text>}
          </g>
        );
      })}
    </Stage>
  );
};

export const p17: Shot[] = [
  { b: 321, kind: "draw", note: "13 November 1908, night: a sedan reaches the palace gate; a eunuch carries the two-year-old Puyi in; PUYI · AGED TWO · THE NEXT EMPEROR; LOCKING DOWN THE SUCCESSION", draw: puyiFetched },
  { b: 323, kind: "draw", note: "14 November 1908, afternoon: a physician with his medicine case and a eunuch hurry across the bridge to the island pavilion", draw: rushing },
  { b: 324, kind: "close", note: "Host: according to one of his doctors, he was in terrible pain, clutching his stomach", heading: "ONE DOCTOR: TERRIBLE STOMACH PAIN", mood: "grumpy" },
  { b: 325, kind: "text", note: "Candle card: 14 November 1908 — the Guangxu Emperor dies that evening, aged 37 (told, not shown)", lines: ["14 November 1908 · evening", "The Guangxu Emperor dies, aged thirty-seven"] },
  { b: 326, kind: "text", note: "Candle card: 15 November 1908 — Empress Dowager Cixi dies, aged 72, in the Hall of Ceremonial Phoenixes (told, not shown)", lines: ["15 November 1908 · afternoon", "Empress Dowager Cixi dies, aged seventy-two", "in the Hall of Ceremonial Phoenixes"] },
  { b: 327, kind: "card", note: "Host card: her reported final admonition", title: "HER REPORTED LAST WORDS", host: "r", mood: "smug", body: { quote: "Never again allow a woman to hold supreme power in the state." } },
  { b: 328, kind: "draw", note: "Historians argue for a century (1908 → 2008 counts up): AN EERIE COINCIDENCE? vs A CALCULATED MURDER?", draw: debate },
  { b: 329, kind: "draw", note: "November 2008, the lab: a scientist, a forensic police officer and a historian; TWO STRANDS OF HAIR / BONE FRAGMENTS / BURIAL CLOTHES pop up", draw: report, sfx: [[0.45, "card"], [0.6, "card"], [0.75, "card"]] },
  { b: 331, kind: "draw", note: "Two panels: ARSENIC FROM THE TOMB? ✗ — A LIFETIME OF HERBAL REMEDIES? ✗; host", draw: innocent, sfx: [[0.2, "card"], [0.55, "card"]] },
  { b: 336, kind: "draw", note: "Dark diagram of the burial robe; a red-orange hot spot grows over the stomach; ARSENIC TRIOXIDE · As₂O₃", draw: robe },
  { b: 337, kind: "card", note: "Host card: about 200 mg in the samples alone — the team's estimate", title: "THE TEAM'S ESTIMATE", host: "r", mood: "surprised", body: { num: "≈ 200 mg", caption: "of arsenic in the samples alone", note: "far more than enough to kill" } },
  { b: 338, kind: "draw", note: "A chart of arsenic along the hair draws a huge spike; the slide's segment glows red; stamp ACUTE ARSENIC POISONING; PEAK LEVELS: MORE THAN 2,000 × NORMAL", draw: verdict, sfx: [[0.75, "close"]] },
  { b: 340, kind: "close", note: "Host: science settled how he died — it could not stamp a signature on the cup", heading: "HOW: SETTLED. WHO: UNSIGNED.", mood: "smug" },
  { b: 342, kind: "draw", note: "A police-style line-up: three frames with '?' — THREE PRIME SUSPECTS; host", draw: (c) => lineup(c, -1) },
  { b: 343, kind: "draw", note: "Line-up: 1 · YUAN SHIKAI lit (afraid he'd be executed for 1898); YET HE COULD NOT REACH THE ISLAND ALONE", draw: (c) => lineup(c, 0, "YET HE COULD NOT REACH THE GUARDED ISLAND ALONE", wf(344, "reach")) },
  { b: 345, kind: "draw", note: "Line-up: 2 · LI LIANYING / EUNUCHS lit (afraid of a free Guangxu)", draw: (c) => lineup(c, 1) },
];

void React; void Desk; void Edict; void Interior;
