// Part 15 (35:00–37:30): the end of chapter 7 (b285–b288: the Protocol, the rebrand) + chapter 8 "The glass plate
// empress" to b303 (Katharine Carl's portrait). The Guanyin photograph has no free copy: it is a labelled drawn recreation.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import {
  Camera, Chip, Desk, Edict, Fig, Gate, INK, Interior, Lake, Lotus, Narrator, PalaceWall, Pavilion, Paving, Photo, SealMark, Sky, Smoke, Stage, Tag, Tree, Cloud,
  lerp, look, osc, popIn, ramp, wf,
} from "../draw";
import type { Look } from "../draw";

const DIPLOMAT = (coat: string, hair = "#6a4a2a"): Look => ({ outfit: "frock", coat, trim: "#7a2a2a", hair: "western", hairColor: hair, beard: "moustache", beardColor: hair, mood: "stern" });
const WIFE = (coat: string, hair: string): Look => ({ outfit: "dress", coat, trim: P.gold, hair: "bun", hairColor: hair, mood: "happy" });
const GUANYIN: Look = { outfit: "manchu", coat: "#f1ede2", trim: "#c9a24a", hat: "manchu", hatColor: "#fbfaf6", hair: "bun", hairColor: "#3a3430", mood: "calm" };
const SEPIA = "#d8c09a";

// ---------------------------------------------------------------- b285: September 1901 — the Boxer Protocol
const protocol = (c: Ctx) => {
  const s = c.sec;
  const items: [string, string][] = [["450,000,000 TAELS", "four"], ["≈ 1 TAEL PER PERSON", "every"], ["FOREIGN TROOPS IN BEIJING", "foreign"]];
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Chip text="SEPTEMBER 1901 · THE BOXER PROTOCOL" o={ramp(c.abs, c.from + 0.3)} />}>
      <Interior lamp={false} />
      <rect x={260} y={780} width={980} height={40} rx={8} fill="#7a4a2a" stroke={INK} strokeWidth={5} />
      <Edict x={750} y={730} w={380} h={90} lines={2} />
      <Fig x={380} y={990} scale={0.64} {...look("liHongzhang")} facing={1} holdR="brush" rightArm={osc(s, 1, 70, 95)} mood="worried" nod={10} />
      {[0, 1, 2].map((i) => <Fig key={i} x={900 + i * 150} y={990} scale={0.58} {...DIPLOMAT(["#2a2a3a", "#3a2a2a", "#2a3a2a"][i], ["#6a4a2a", "#9a948a", "#3a2a1c"][i])} facing={-1} rightArm={osc(s, 2, 20, 50, i)} />)}
      {items.map(([t, w], i) => {
        const k = popIn(c.abs, wf(285, w));
        return k > 0 ? (
          <g key={t} transform={`translate(1560 ${260 + i * 170}) scale(${k})`}>
            <rect x={-280} y={-56} width={560} height={112} rx={14} fill={i === 0 ? P.crimson : "#fbfaf6"} stroke={INK} strokeWidth={5} />
            <text y={14} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={i === 0 ? 40 : 30} fill={i === 0 ? "#fff" : INK}>{t}</text>
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b286–b287: it should have ended — foreign voices demand punishment
const Paper: React.FC<{ x: number; y: number; k: number; city: string; rot: number }> = ({ x, y, k, city, rot }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} stroke={INK} strokeWidth={4}>
      <rect x={-200} y={-140} width={400} height={280} fill="#f2ead6" />
      <text y={-80} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={30} fill={INK} stroke="none">{city}</text>
      <line x1={-180} y1={-60} x2={180} y2={-60} strokeWidth={3} />
      <text y={-10} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={P.crimson} stroke="none">PUNISH HER!</text>
      {[30, 60, 90, 120].map((yy) => <line key={yy} x1={-170} y1={yy} x2={170 - (yy % 60)} y2={yy} strokeWidth={2.5} stroke="#7a6a5a" />)}
    </g>
  );
const outrage = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.03} over={<Narrator c={c} mood="surprised" />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#3a3038" />
    <Tag x={760} y={140} text="HER REIGN SHOULD HAVE ENDED IN DISGRACE" o={ramp(c.abs, c.from + 0.4)} size={26} />
    <Paper x={400} y={520} k={popIn(c.abs, wf(287, "London"))} city="LONDON" rot={-8} />
    <Paper x={820} y={600} k={popIn(c.abs, wf(287, "Berlin"))} city="BERLIN" rot={5} />
    <Paper x={1240} y={500} k={popIn(c.abs, wf(287, "New"))} city="NEW YORK" rot={-4} />
  </Stage>
);

// ---------------------------------------------------------------- b289–b291: the Guanyin photograph — a drawn recreation
const guanyin = (c: Ctx, o: { li?: boolean }) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={o.li ? 1.05 : 1} z1={o.li ? 1.25 : 1.06} focus={o.li ? [1450, 520] : [1150, 540]} over={<>
      <Tag x={1150} y={70} text="A DRAWN RECREATION OF YU XUNLING'S 1903 PHOTOGRAPH" o={ramp(c.abs, c.from + 0.3)} size={20} dark={false} />
      {!o.li && <Tag x={1150} y={1030} text="AS GUANYIN · GODDESS OF COMPASSION" o={ramp(c.abs, wf(290, "Guanyin"))} size={24} />}
      {o.li && <Tag x={1150} y={1030} text="LI LIANYING · CHIEF EUNUCH" o={ramp(c.abs, wf(291, "Li"))} size={24} />}
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#2a2420" />
      <g transform="translate(130 0)">
      <rect x={610} y={120} width={1080} height={860} fill="#8a7a62" stroke="#c9b48a" strokeWidth={14} />
      <g opacity={0.92}>
        <rect x={630} y={140} width={1040} height={820} fill={SEPIA} />
        {[700, 820, 1540, 1620].map((x, i) => (
          <g key={x} stroke="#6a5a42" strokeWidth={6}>
            <line x1={x} y1={960} x2={x + 10} y2={300 + (i % 2) * 60} />
            {[0, 1, 2].map((k) => <ellipse key={k} cx={x + 20} cy={360 + k * 120 + (i % 2) * 40} rx={34} ry={12} fill="#9a8a6a" transform={`rotate(-30 ${x + 20} ${360 + k * 120})`} />)}
          </g>
        ))}
        <path d="M 860 900 Q 1150 980 1440 900 L 1400 850 L 900 850 Z" fill="#a89070" stroke="#5a4a32" strokeWidth={5} />
        {[920, 1010, 1300, 1390].map((x) => <Lotus key={x} x={x} y={860} s={0.8} />)}
        <Fig x={1150} y={850} scale={0.62} {...GUANYIN} pose="sit" leftArm={100} rightArm={osc(s, 4, 60, 70)} holdR="cane" />
        <Fig x={1450} y={900} scale={0.6} {...look("liLianying")} coat="#a8987a" trim="#6a5a42" facing={-1} holdR="flag" rightArm={30} />
      </g>
      <rect x={630} y={140} width={1040} height={820} fill="#704a20" opacity={0.12} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b292–b293: nothing accidental — she directs the scene
const directing = (c: Ctx) => {
  const s = c.sec;
  const flash = Math.max(0, 1 - Math.abs(c.abs - wf(293, "wanted")) * 2);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={150} text="NOTHING ABOUT THIS IMAGE WAS ACCIDENTAL" o={ramp(c.abs, wf(292, "accidental"))} size={26} />}>
      <Sky />
      <Lake y={760} sec={s} h={420} />
      <rect x={-60} y={880} width={2040} height={300} fill="#c9c2b0" stroke={INK} strokeWidth={5} />
      <Fig x={360} y={1000} scale={0.64} {...look("cixiOld")} facing={1} rightArm={osc(s, 1.1, 90, 140)} mood="stern" />
      <Fig x={lerp(1300, 820, (s % 4) / 4)} y={1000} scale={0.52} {...look("eunuch")} facing={-1} holdR="pole" rightArm={160} walk={s * 5} />
      <Fig x={1120} y={1000} scale={0.52} {...look("eunuch")} coat="#4a3a6a" facing={1} rightArm={osc(s, 1.4, 60, 120)} lean={8} />
      <Camera x={1650} y={1000} s={0.85} facing={-1} flash={flash} />
      <Fig x={1820} y={1000} scale={0.56} {...look("yuXunling")} facing={-1} rightArm={100} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b294: January 1902 — back by train, bowing to the foreigners on the walls
const Train: React.FC<{ x: number; y: number; sec: number }> = ({ x, y, sec }) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5}>
    <rect x={-480} y={-150} width={260} height={130} rx={10} fill="#3a3a40" />
    <rect x={-440} y={-210} width={50} height={60} fill="#3a3a40" />
    <circle cx={-415} cy={-240} r={30 + 10 * Math.sin(sec * 3)} fill="#c9c2b0" opacity={0.7} />
    {[-200, 80].map((cx) => (
      <g key={cx}>
        <rect x={cx} y={-150} width={260} height={130} rx={8} fill={P.gold} />
        {[0, 1, 2].map((w) => <rect key={w} x={cx + 25 + w * 80} y={-125} width={50} height={50} fill="#fff2c4" />)}
      </g>
    ))}
    {[-430, -290, -150, 0, 130, 280].map((cx) => <circle key={cx} cx={cx} cy={-12} r={22} fill="#2a2a2e" />)}
  </g>
);
const returnTrain = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / 4);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="JANUARY 1902 · BACK TO BEIJING" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="BY EYEWITNESS ACCOUNTS: SHE BOWED TO THE FOREIGNERS" o={ramp(c.abs, wf(294, "bowing"))} size={22} />
    </>}>
      <Sky id="cxLab" />
      <PalaceWall y={300} h={420} />
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={500 + i * 300} y={300} scale={0.34} {...(i % 2 ? WIFE("#7a3a5a", "#9a948a") : DIPLOMAT("#2a2a3a"))} leftArm={osc(s, 1.2, 60, 150, i)} />)}
      <rect x={-60} y={720} width={2040} height={460} fill="#9a9a90" stroke={INK} strokeWidth={5} />
      <rect x={-60} y={880} width={2040} height={20} fill="#5a4a3a" />
      <Train x={lerp(-300, 1000, k)} y={890} sec={s} />
      <g transform={`translate(${lerp(-300, 1000, k)} 0)`}>
        <clipPath id="cxTrainWin"><rect x={-95} y={765} width={50} height={50} /></clipPath>
        <g clipPath="url(#cxTrainWin)">
          <rect x={-95} y={765} width={50} height={50} fill="#fff2c4" />
          <Fig x={-70} y={862} scale={0.25} {...look("cixiOld")} nod={k >= 1 ? osc(s, 1.8, 0, 14) : 0} />
        </g>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b297: the New Policies
const newPolicies = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={760} y={150} text="新政 · THE NEW POLICIES" o={ramp(c.abs, wf(297, "New"))} size={30} />}>
      <Interior />
      <Desk x={760} y={980} w={480} />
      <Edict x={760} y={600} w={560} h={300} lines={6} title="NEW POLICIES" />
      <SealMark x={940} y={680} s={0.8} text="慈禧" k={ramp(c.abs, wf(297, "enacted"), 0.3)} />
      <Fig x={1150} y={1000} scale={0.66} {...look("cixiOld")} facing={-1} holdR="brush" rightArm={osc(s, 0.9, 70, 100)} mood="smug" />
      <Fig x={360} y={1000} scale={0.58} {...look("minister")} facing={1} holdR="papers" rightArm={60} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b298: 1905 — the examination system abolished
const examsEnd = (c: Ctx) => {
  const s = c.sec;
  const stamp = popIn(c.abs, wf(298, "abolished"));
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Chip text="1905" o={ramp(c.abs, c.from + 0.3)} />}>
      <Sky />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i} stroke={INK} strokeWidth={4}>
              <rect x={120 + i * 190} y={340 + r * 200} width={160} height={170} fill="#c9a86a" />
              <rect x={140 + i * 190} y={380 + r * 200} width={120} height={130} fill="#4a3a2a" />
            </g>
          ))}
        </g>
      ))}
      {stamp > 0 && (
        <g transform={`translate(960 560) rotate(-10) scale(${stamp})`}>
          <rect x={-420} y={-90} width={840} height={180} rx={16} fill="none" stroke={P.crimson} strokeWidth={14} />
          <text y={34} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={90} fill={P.crimson}>ABOLISHED</text>
        </g>
      )}
      <Tag x={960} y={1035} text="1,300 YEARS OF CIVIL-SERVICE EXAMS — ENDED" o={ramp(c.abs, wf(298, "thirteen-hundred-year-old"))} size={24} />
      <Fig x={1800} y={1010} scale={0.5} outfit="gown" coat="#3a5a8a" trim={P.crimson} hat="skullcap" hair="queue" facing={-1} mood="surprised" leftArm={osc(s, 1.4, 100, 150)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b300–b301: winning over the West — Sarah Conger's hands
const teaParty = (c: Ctx) => {
  const s = c.sec;
  const hold = ramp(c.abs, wf(301, "holding"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="SECOND: WIN OVER THE WEST" o={ramp(c.abs, c.from + 0.3)} size={28} />
      <Tag x={760} y={1035} text="SARAH CONGER · BY HER OWN ACCOUNT" o={ramp(c.abs, wf(301, "Conger"))} size={24} />
    </>}>
      <Sky />
      <Tree x={200} y={880} s={1.1} c="#5aa04a" />
      <Pavilion x={1650} y={880} s={0.7} />
      <Paving y={880} />
      <Fig x={lerp(900, 840, hold)} y={1000} scale={0.66} {...look("cixiOld")} facing={1} rightArm={lerp(30, 95, hold)} leftArm={lerp(20, 95, hold)} mood="happy" />
      <Fig x={lerp(1120, 1060, hold)} y={1000} scale={0.66} {...look("conger")} facing={-1} rightArm={lerp(30, 95, hold)} leftArm={lerp(20, 95, hold)} />
      <Fig x={1340} y={1000} scale={0.58} {...WIFE("#3a6a8a", "#c9a24a")} facing={-1} rightArm={osc(s, 1.6, 60, 100)} />
      <Fig x={540} y={1000} scale={0.56} {...look("eunuch")} facing={1} holdR="lantern" rightArm={40} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b302–b303: Katharine Carl's portrait (real image)
const carlPortrait = (c: Ctx) => (
  <Photo c={c} img="carl.jpg" cap="KATHARINE CARL'S PORTRAIT OF CIXI · 1904" sub="painted for the St. Louis World's Fair · photo: Commons, CC BY-SA 4.0" w={600} h={900} x={760} focus={[0.5, 0.35]} zoom={1.12} mood="happy">
    <Tag x={1330} y={600} text="ABOUT 9 MONTHS AT COURT" o={ramp(c.abs, wf(302, "nine"))} size={22} />
    <Tag x={1330} y={700} text="THEN A GIFT TO THE U.S." o={ramp(c.abs, wf(303, "given"))} size={22} dark={false} />
  </Photo>
);

export const p15: Shot[] = [
  { b: 285, kind: "draw", note: "September 1901: Li Hongzhang signs the Boxer Protocol facing three foreign diplomats; 450,000,000 TAELS / ≈ 1 TAEL PER PERSON / FOREIGN TROOPS IN BEIJING", draw: protocol, sfx: [[0.3, "card"], [0.55, "card"], [0.8, "card"]] },
  { b: 286, kind: "draw", note: "Newspapers from LONDON, BERLIN, NEW YORK fly in: PUNISH HER!; HER REIGN SHOULD HAVE ENDED IN DISGRACE; host", draw: outrage, sfx: [[0.5, "card"], [0.65, "card"], [0.8, "card"]] },
  { b: 288, kind: "close", note: "Host: instead she engineered the most extraordinary political rebrand of the early 20th century", heading: "THE REBRAND OF THE CENTURY", mood: "smug" },
  { b: 289, kind: "draw", note: "Chapter 8 opens: a sepia glass-plate frame — a drawn recreation of Yu Xunling's 1903 photo: Cixi as Guanyin on a lotus boat among bamboo, Li Lianying beside her (labelled as a recreation; bottom-left clear)", draw: (c) => guanyin(c, {}) },
  { b: 291, kind: "draw", note: "The same recreation, pushing in on Li Lianying dressed as an attendant; LI LIANYING · CHIEF EUNUCH", draw: (c) => guanyin(c, { li: true }) },
  { b: 292, kind: "draw", note: "Behind the scenes: Cixi directs, eunuchs carry and arrange bamboo, Yu Xunling's camera flashes; NOTHING ABOUT THIS IMAGE WAS ACCIDENTAL", draw: directing },
  { b: 294, kind: "draw", note: "January 1902: the court's train pulls in below the city wall; foreigners wave from the wall; Cixi bows at the window; BY EYEWITNESS ACCOUNTS", draw: returnTrain },
  { b: 295, kind: "card", note: "Host card: the powers' calculation — toppling her would only bring chaos", title: "WHY THEY LET HER STAY", host: "r", mood: "grumpy", body: { quote: "Toppling her would only bring chaos.", who: "the foreign powers' calculation" } },
  { b: 296, kind: "close", note: "Host: in return, Cixi reinvented herself completely", heading: "SHE REINVENTED HERSELF", mood: "happy" },
  { b: 297, kind: "draw", note: "Cixi signs a NEW POLICIES edict; her seal lands; a minister gapes; 新政 · THE NEW POLICIES", draw: newPolicies, sfx: [[0.5, "pin"]] },
  { b: 298, kind: "draw", note: "1905: rows of examination cells; a huge red ABOLISHED stamp; 1,300 YEARS OF CIVIL-SERVICE EXAMS — ENDED", draw: examsEnd, sfx: [[0.55, "close"]] },
  { b: 299, kind: "card", note: "Host card: the other New Policies", title: "THE NEW POLICIES", host: "r", mood: "happy", body: { list: ["an edict urging an end to foot-binding", "Manchu–Han marriage legalized", "the army reorganized", "thousands of students abroad", "a nine-year path to a constitution"] } },
  { b: 300, kind: "draw", note: "Garden tea party: Cixi takes Sarah Conger's hands; another diplomat's wife chats; SECOND: WIN OVER THE WEST; SARAH CONGER · BY HER OWN ACCOUNT", draw: teaParty },
  { b: 302, kind: "draw", note: "Real image: Katharine Carl's 1904 portrait of Cixi (Commons, CC BY-SA 4.0), framed; host; ABOUT 9 MONTHS AT COURT → THEN A GIFT TO THE U.S.", draw: carlPortrait, sfx: [[0.02, "archive"]] },
];

void React; void Gate; void Smoke; void Cloud;
