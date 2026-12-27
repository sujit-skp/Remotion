// Part 16 (37:30–40:00): Article Six — 450 million taels, one per person; several years' revenue; 39 years at 4%,
// 982 million with interest (~37,000 tonnes); the court returns; Wuchang 1911 and the end of the Qing; the shares; the
// American over-claim; Liang Cheng and Edmund James; James's memorandum (b338–b362).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  Desk, Fig, Ingot, IngotPile, Interior, Narrator, Paving, Photo, Sky, Stage, Tag, Vault,
  INK, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b340–b342: 450 million taels — about one tael per person
const perPerson = (c: Ctx) => {
  const k = ramp(c.abs, wf(342, "tael") - 0.3, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Tag x={480} y={150} text="450,000,000 TAELS" o={ramp(c.abs, c.from + 0.3)} size={32} />
      <Tag x={1440} y={150} text="≈ 450,000,000 PEOPLE" o={ramp(c.abs, wf(341, "population") - 0.3)} size={32} dark={false} />
      <Tag x={960} y={250} text="ABOUT ONE TAEL FOR EVERY MAN, WOMAN AND CHILD" o={k} size={28} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <Sky id="cxDay" />
      <Paving y={880} c="#d8c8a2" />
      <IngotPile x={480} y={860} s={1} rows={5} />
      {(["farmer", "farmWife", "boatman", "convertW", "convert"] as const).map((kk, i) => (
        <g key={i}>
          <Fig x={1080 + i * 130} y={1000 + (i % 2) * 18} scale={i === 4 ? 0.34 : 0.44} {...look(kk)} {...(i === 4 ? { coat: "#5a8ac8" } : {})} holdR="none" rightArm={lerp(20, 80, k)} mood="worried" />
          {k > 0 && <Ingot x={1080 + i * 130 + 36} y={(i === 4 ? 985 : 965) + (i % 2) * 18 - 25 * k} s={0.35 * k} />}
        </g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b343–b344: no silver in the vault — several times the yearly revenue
const emptyVault = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Tag x={960} y={150} text="NOT SITTING IN A VAULT" o={ramp(c.abs, c.from + 0.3)} size={32} />
      <Tag x={960} y={240} text="SEVERAL TIMES THE GOVERNMENT'S YEARLY REVENUE" o={ramp(c.abs, wf(344, "several") - 0.3)} size={28} />
    </>}>
      <Vault blown={0.9} dark={0.25} />
      <Fig x={760} y={1010} scale={0.56} {...look("liHongzhang")} holdR="none" rightArm={osc(s, 1.2, 60, 100)} leftArm={osc(s, 1.6, 60, 100)} mood="worried" />
      <Fig x={1180} y={1010} scale={0.52} {...look("moderate")} facing={-1} holdR="none" rightArm={osc(s, 2, 140, 160)} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b347: the court returns from Xi'an, January 1902 (archive)
const courtReturn = (c: Ctx) => (
  <Photo c={c} img="court_return.jpg" cap="THE COURT RETURNS FROM XI'AN · JANUARY 1902" sub="'the advance pennons' · photo by G. E. Morrison · Commons, public domain" w={1060} h={720} x={760} focus={[0.5, 0.5]} mood="grumpy">
    <g opacity={ramp(c.abs, wf(347, "taxes") - 0.3)}>
      <rect x={260} y={950} width={1000} height={70} rx={10} fill={INK} stroke={P.goldLight} strokeWidth={3} />
      <text x={760} y={996} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={P.goldLight}>TO KEEP PAYING, THE QING RAISED TAXES EVERYWHERE</text>
    </g>
  </Photo>
);

// ---------------------------------------------------------------- b348: a US cartoon on the Empress Dowager's return (archive)
const bartCartoon = (c: Ctx) => (
  <Photo c={c} img="bart_cartoon.jpg" cap="'PREPARED FOR THE WORST'" sub="Minneapolis Journal, 7 January 1902 · on the Empress Dowager's return · public domain" w={620} h={820} x={760} focus={[0.5, 0.4]} mood="smug" />
);

// ---------------------------------------------------------------- b350: a quiet accounting problem (archive cartoon)
const labyrinth = (c: Ctx) => (
  <Photo c={c} img="labyrinth.jpg" cap="'IN THE CHINESE LABYRINTH'" sub="Udo J. Keppler, Puck · Library of Congress, public domain" w={1100} h={680} x={760} focus={[0.5, 0.5]} mood="smug" />
);

// ---------------------------------------------------------------- b355–b356: the American claim — far larger than America's real costs
const overClaim = (c: Ctx) => {
  const s = c.sec;
  const tilt = ramp(c.abs, wf(355, "larger") - 0.3, 1);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Tag x={960} y={150} text="THE AMERICAN CLAIM WAS FAR LARGER THAN ITS REAL COSTS" o={ramp(c.abs, wf(355, "larger") - 0.3)} size={26} />
      <Tag x={960} y={1035} text="ROUGHLY $11 MILLION MORE THAN NEEDED" o={ramp(c.abs, wf(356, "eleven") - 0.3)} size={30} />
    </>}>
      <Interior lamp />
      <g transform="translate(960 940)" stroke={INK} strokeWidth={6}>
        <line x1={0} y1={0} x2={0} y2={-360} strokeWidth={12} />
        <g transform={`rotate(${-12 * tilt} 0 -340)`}>
          <line x1={-340} y1={-340} x2={340} y2={-340} strokeWidth={10} />
          <path d="M -420 -200 L -260 -200 L -300 -150 L -380 -150 Z" fill="#c9a23a" />
          <line x1={-340} y1={-340} x2={-400} y2={-200} strokeWidth={3} /><line x1={-340} y1={-340} x2={-280} y2={-200} strokeWidth={3} />
          <path d="M 260 -200 L 420 -200 L 380 -150 L 300 -150 Z" fill="#c9a23a" />
          <line x1={340} y1={-340} x2={280} y2={-200} strokeWidth={3} /><line x1={340} y1={-340} x2={400} y2={-200} strokeWidth={3} />
          <text x={-340} y={-105} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.cream} stroke="none">$24M CLAIM</text>
          <text x={340} y={-105} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.cream} stroke="none">REAL COSTS</text>
        </g>
        <rect x={-120} y={-10} width={240} height={30} fill="#7a4a22" />
      </g>
      <Fig x={400} y={1010} scale={0.5} {...look("diplomat")} beard="moustache" coat="#2a2a30" holdR="papers" rightArm={osc(s, 1.4, 60, 90)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b358: Liang Cheng presses John Hay, then Elihu Root
const liangCheng = (c: Ctx) => {
  const s = c.sec;
  const root = c.abs >= wf(358, "Root") - 0.3;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Tag x={960} y={150} text="LIANG CHENG · CHINESE MINISTER IN WASHINGTON" o={ramp(c.abs, wf(358, "Liang") - 0.3)} size={28} />
      <Tag x={1380} y={1035} text={root ? "ELIHU ROOT" : "SECRETARY OF STATE JOHN HAY"} o={ramp(c.abs, wf(358, "Hay") - 0.3)} size={24} dark={false} />
      <Tag x={620} y={250} text="'RETURN THE EXCESS'" o={ramp(c.abs, wf(358, "excess") - 0.3)} size={26} />
    </>}>
      <Interior lamp={false} />
      <Fig x={1380} y={835} scale={0.5} {...look("roosevelt")} glasses={false} beard={root ? "moustache" : "full"} hairColor={root ? "#9a948a" : "#cfc8bc"} beardColor={root ? "#9a948a" : "#cfc8bc"} facing={-1} holdR="none" rightArm={osc(s, 2, 30, 60)} mood="calm" />
      <Desk x={1380} y={960} w={460} />
      <Fig x={620} y={1010} scale={0.56} {...look("liangCheng")} holdR="papers" rightArm={osc(s, 1, 70, 110)} lean={4} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b359–b361: Edmund James writes to Roosevelt — not charity alone; influence
const jamesMemo = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Tag x={960} y={150} text="EDMUND JAMES · PRESIDENT, UNIVERSITY OF ILLINOIS" o={ramp(c.abs, wf(359, "Edmund") - 0.3)} size={26} />
      <Tag x={960} y={240} text="NOT CHARITY ALONE — INFLUENCE" o={ramp(c.abs, wf(361, "influence") - 0.3)} size={30} />
    </>}>
      <Interior lamp />
      <Fig x={560} y={835} scale={0.5} {...look("james")} holdR="brush" rightArm={osc(s, 0.6, 70, 95)} />
      <Desk x={560} y={960} w={420} />
      <g transform="translate(650 802)" stroke={INK} strokeWidth={4}>
        <path d="M -70 0 L -50 -34 L 70 -34 L 90 0 Z" fill="#f7ecc8" />
        {[0, 1].map((i) => <line key={i} x1={-46 - i * 7} y1={-24 + i * 11} x2={62 + i * 7} y2={-24 + i * 11} stroke="#a99a6a" strokeWidth={3} />)}
      </g>
      <Fig x={lerp(1900, 1420, Math.min(1, s / 3))} y={1010} scale={0.56} {...look("roosevelt")} facing={-1} walk={s < 3 ? s * 5 : undefined} holdR="papers" rightArm={60} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- the shot list (Part 16)
export const p16: Shot[] = [
  { b: 338, kind: "close", note: "Host: and then came Article Six — the indemnity", heading: "ARTICLE SIX: THE INDEMNITY", mood: "grumpy" },
  { b: 339, kind: "card", note: "Host card: 450,000,000 taels of silver", title: "THE POWERS DEMANDED", host: "r", mood: "surprised", body: { num: "450,000,000", caption: "TAELS OF SILVER" } },
  { b: 340, kind: "draw", note: "A pile of silver ingots (450,000,000 TAELS) beside a crowd of villagers (≈ 450,000,000 PEOPLE); one ingot rises over each head; host; ABOUT ONE TAEL FOR EVERY MAN, WOMAN AND CHILD", draw: perPerson },
  { b: 343, kind: "draw", note: "An empty treasury vault; Li Hongzhang and a minister throw up their hands; NOT SITTING IN A VAULT; SEVERAL TIMES THE GOVERNMENT'S YEARLY REVENUE", draw: emptyVault },
  { b: 345, kind: "card", note: "Host card: the terms — spread over 39 years to 1940, 4% interest, secured on customs and salt revenues", title: "THE TERMS", host: "r", mood: "grumpy", body: { list: ["spread over 39 years, to 1940", "4 percent interest", "secured on China's customs and salt revenues"] } },
  { b: 346, kind: "card", note: "Host card: with interest, 982,000,000+ taels — roughly 37,000 tonnes of silver", title: "WITH INTEREST", host: "r", mood: "surprised", body: { num: "982 MILLION+", caption: "TAELS · ROUGHLY 37,000 TONNES OF SILVER" } },
  { b: 347, kind: "draw", note: "Archive: the court returns from Xi'an, January 1902 — 'the advance pennons' (G. E. Morrison, Commons PD), framed; TO KEEP PAYING, THE QING RAISED TAXES EVERYWHERE; host", draw: courtReturn, sfx: [[0.02, "archive"]] },
  { b: 348, kind: "draw", note: "Archive: Bart's cartoon 'Prepared for the worst', Minneapolis Journal, 7 January 1902, on the Empress Dowager's return (PD), framed; host", draw: bartCartoon, sfx: [[0.02, "archive"]] },
  {
    b: 349,
    kind: "terrain",
    note: "3D map of China: Wuchang pin — 10 October 1911, the Wuchang Uprising, ten years and one month after the Protocol; THE QING DYNASTY ENDS (1912) AFTER 268 YEARS; host",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 114.3, lat: 31.4, dist: 2600, pitch: 60 },
      { at: 1, lon: 114.5, lat: 32.6, dist: 3400, pitch: 56 },
    ],
    host: "r",
    mood: "surprised",
    layers: [
      { pulse: PL.wuchang, color: P.crimson, t: wf(349, "Wuchang") },
      { pin: PL.wuchang, title: "OCTOBER 1911", sub: "THE WUCHANG UPRISING", t: wf(349, "Wuchang"), box: [108.5, 33.2] },
      { label: [118.5, 36.6], text: "THE QING: GONE AFTER 268 YEARS", size: 40, t: wf(349, "gone") },
    ],
  },
  { b: 350, kind: "draw", note: "Archive: Udo Keppler's Puck cartoon 'In the Chinese labyrinth' (LoC, PD), framed; host — a quiet accounting problem", draw: labyrinth, sfx: [[0.02, "archive"]] },
  { b: 351, kind: "card", note: "Host card: the shares of the indemnity — Russia ~29%, Germany ~20%, France ~16%, Britain ~11%, US ~7% (~$24 million)", title: "WHO GOT WHAT", host: "r", mood: "smug", body: { bars: [{ label: "Russia", v: 29, shown: "~29%" }, { label: "Germany", v: 20, shown: "~20%" }, { label: "France", v: 16, shown: "~16%" }, { label: "Britain", v: 11, shown: "~11%" }, { label: "United States", v: 7, shown: "~7% · ~$24M", c: P.crimson }], caption: "SHARES OF THE 450 MILLION TAELS" } },
  { b: 355, kind: "draw", note: "A balance scale tips: $24M CLAIM outweighs REAL COSTS; an American official frets with papers; THE AMERICAN CLAIM WAS FAR LARGER THAN ITS REAL COSTS; ROUGHLY $11 MILLION MORE THAN NEEDED", draw: overClaim },
  { b: 357, kind: "close", note: "Host: enter two lobbyists from opposite sides of the Pacific", heading: "ENTER TWO LOBBYISTS", mood: "smug" },
  { b: 358, kind: "draw", note: "Washington: Liang Cheng presses his case with papers at a desk — first John Hay, then Elihu Root; 'RETURN THE EXCESS'", draw: liangCheng },
  { b: 359, kind: "draw", note: "Edmund James writes a memo at his desk; Theodore Roosevelt walks in holding papers; EDMUND JAMES · PRESIDENT, UNIVERSITY OF ILLINOIS; NOT CHARITY ALONE — INFLUENCE", draw: jamesMemo },
  { b: 362, kind: "card", note: "Host card: James's memorandum, as he wrote it", title: "JAMES'S MEMO TO ROOSEVELT", host: "r", mood: "smug", body: { quote: "The nation which succeeds in educating the young Chinese of the present generation will be the nation which … will reap the largest possible returns in moral, intellectual, and commercial influence." } },
];

void popIn; void React;
