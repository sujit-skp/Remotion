// Part 6 (12:30–15:00): late May–June 1900 — Fengtai burned, Yongqing, Baoding, Boxers pour into Beijing; ~400 guards
// arrive; Seymour's relief column stalls at Langfang and is driven back by Dong Fuxiang's Gansu troops; Sugiyama killed;
// churches burn; the court splits — the four councils, the moderates (b114–b136).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  Chapel, Chip, Cracks, Fig, Flag, Flames, Gate, Hall, Interior, Legation, Loco, MuleCart, Narrator, Paving, Photo, Pole, Sky,
  Smoke, Stage, Tag, TartarWall, Throne, Track, INK, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b114: the Belgian-built railway (archive)
const belgianPhoto = (c: Ctx) => (
  <Photo c={c} img="belgian_rail.jpg" cap="BELGIAN RAILWAY STAFF AFTER ESCAPING THE BOXERS" sub="Belgian consulate, Tianjin, 1900 · R. H. Chandless · Commons, public domain" w={1060} h={720} x={760} focus={[0.5, 0.45]} mood="surprised" />
);

// ---------------------------------------------------------------- b114: Fengtai junction torched; sleepers ripped up
const fengtai = (c: Ctx) => {
  const s = c.sec;
  const fire = ramp(c.abs, wf(114, "torching") - 0.3, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1000, 620]} over={<>
      <Chip text="FENGTAI JUNCTION · LATE MAY 1900" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="RIPPING UP SLEEPERS · BURNING BRIDGES" o={ramp(c.abs, wf(114, "ripping") - 0.3)} size={26} />
    </>}>
      <Sky id="cxSmoke" />
      <g transform="translate(1340 640)" stroke={INK} strokeWidth={5}>
        <rect x={-260} y={-200} width={520} height={200} fill="#c9b08a" />
        <path d="M -300 -200 L 0 -300 L 300 -200 Z" fill="#7a4a3a" />
        {[-180, -60, 60, 180].map((x) => <rect key={x} x={x - 30} y={-150} width={60} height={80} fill="#5a6a7a" />)}
        <rect x={-120} y={-270} width={240} height={50} fill={P.cream} />
        <text x={0} y={-234} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK} stroke="none">FENGTAI</text>
      </g>
      {fire > 0 && <Flames x={1340} y={470} s={1.1 * fire} sec={s} />}
      {fire > 0 && <Smoke x={1340} y={300} s={1.2 * fire} sec={s} />}
      <rect x={-60} y={800} width={2040} height={320} fill="#c9b88a" stroke={INK} strokeWidth={5} />
      <Track y={880} torn={ramp(c.abs, wf(114, "ripping") - 0.2, 1.4)} />
      <Fig x={360} y={1010} scale={0.54} {...look("boxer")} holdR="pickaxe" rightArm={osc(s, 0.8, 100, 160)} lean={6} />
      <Fig x={620} y={1010} scale={0.54} {...look("boxerYoung")} holdR="none" rightArm={osc(s, 1, 120, 160)} leftArm={osc(s, 1, 120, 160)} lean={8} />
      <Fig x={900} y={1020} scale={0.54} {...look("boxerSpear")} holdR="torch" rightArm={osc(s, 1.3, 110, 150)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b116 (from "and red-sashed…"): Boxers pour into Beijing; police stand aside
const pourIn = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={150} text="QING POLICE STOOD ASIDE" o={ramp(c.abs, wf(116, "police") - 0.3)} size={30} />}>
      <Sky id="cxDusk" />
      <Paving y={880} />
      <Gate x={600} y={880} s={0.95} open={1} label="永定門" />
      {[0, 1, 2, 3, 4].map((i) => {
        const x = lerp(1900 + i * 170, 700 + i * 170, Math.min(1, Math.max(0, s - i * 0.3) / 5));
        return <Fig key={i} x={x} y={1000 + (i % 2) * 20} scale={0.5} {...look(i % 3 === 1 ? "boxerSpear" : i % 3 === 2 ? "redLantern" : "boxer")} facing={-1} walk={s * 6} rightArm={i % 3 === 0 ? 120 : 30} />;
      })}
      <Fig x={1100} y={860} scale={0.46} {...look("banner")} coat="#2a3a5a" badge="捕" holdR="none" leftArm={20} rightArm={20} facing={-1} nod={-4} mood="worried" />
      <Fig x={1250} y={860} scale={0.46} {...look("banner")} coat="#2a3a5a" badge="捕" holdR="none" leftArm={20} rightArm={osc(s, 2, 10, 30)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b117: the ministers call for guards from the warships at Dagu
const callGuards = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Chip text="THE LEGATION QUARTER" o={ramp(c.abs, c.from + 0.3)} />
      {(() => {
        const k = popIn(c.abs, wf(117, "guards") - 0.2);
        return k > 0 ? (
          <g transform={`translate(1480 230) scale(${k})`}>
            <rect x={-250} y={-70} width={500} height={130} rx={14} fill={P.cream} stroke={INK} strokeWidth={5} />
            <text x={0} y={-8} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={P.crimson}>SEND GUARDS</text>
            <text x={0} y={36} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={INK}>FROM THE SHIPS AT DAGU</text>
          </g>
        ) : null;
      })()}
    </>}>
      <Sky id="cxDay" />
      <Paving y={880} />
      <Legation x={620} y={880} s={0.9} flag={["#1f3a6a", "#fbfaf6", P.crimson]} />
      <Pole x={1220} y={880} s={0.85} />
      <Fig x={980} y={1010} scale={0.54} {...look("macdonald")} holdR="papers" rightArm={osc(s, 1.2, 80, 120)} />
      <Fig x={1180} y={1010} scale={0.52} {...look("diplomat")} facing={-1} holdR="papers" rightArm={osc(s, 1.6, 60, 90)} mood="worried" />
      <Fig x={1400} y={1010} scale={0.54} {...look("ketteler")} facing={-1} holdR="cane" rightArm={osc(s, 1.1, 30, 70)} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b117: the German Legation (archive) + the call for guards
const deLegation = (c: Ctx) => (
  <Photo c={c} img="de_legation.jpg" cap="THE GERMAN LEGATION, PEKING" sub="Bundesarchiv Bild 183-H28572 · CC BY-SA 3.0 de" w={560} h={760} x={640} focus={[0.5, 0.4]} mood="grumpy">
    {(() => {
      const k = popIn(c.abs, wf(117, "guards") - 0.2);
      return k > 0 ? (
        <g transform={`translate(1300 330) scale(${k})`}>
          <rect x={-250} y={-70} width={500} height={130} rx={14} fill={P.cream} stroke={INK} strokeWidth={5} />
          <text x={0} y={-8} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={P.crimson}>SEND GUARDS</text>
          <text x={0} y={36} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={INK}>FROM THE SHIPS AT DAGU</text>
        </g>
      ) : null;
    })()}
  </Photo>
);
void callGuards;

// ---------------------------------------------------------------- b118: ~400 guards from eight nations — just before the trains stop
const NATIONS: [string, string][] = [["usMarine", "us"], ["brSailor", "uk"], ["ruSailor", "ru"], ["jpSoldier", "jp"], ["deSoldier", "de"], ["frSailor", "fr"], ["olivieri", "it"], ["frSailor", "at"]];
const guardsArrive = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Tag x={960} y={150} text="~400 MARINES AND SAILORS · EIGHT NATIONS" o={ramp(c.abs, wf(118, "four") - 0.3)} size={30} />}>
      <Sky id="cxDay" />
      <rect x={-60} y={820} width={2040} height={300} fill="#c9b88a" stroke={INK} strokeWidth={5} />
      <Track y={840} />
      <Loco x={lerp(2300, 1760, Math.min(1, s / 2.5))} y={840} s={0.6} sec={s < 2.5 ? s : 2.5} />
      {NATIONS.map(([k, f], i) => {
        const t0 = 2.2 + i * 0.35;
        const x = lerp(1560, 150 + i * 185, Math.min(1, Math.max(0, s - t0) / 2.2));
        return s > t0 ? (
          <g key={i}>
            <Fig x={x} y={1010} scale={0.46} {...look(k as "usMarine")} {...(f === "at" ? { coat: "#2a3a5a", hatBand: "#f2f0e8" } : {})} facing={-1} walk={s * 6} holdR="rifle" rightArm={12} />
            <Flag x={x + 46} y={880} k={f} s={0.32} sec={s} />
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b119: Admiral Seymour (archive)
const seymourPhoto = (c: Ctx) => (
  <Photo c={c} img="seymour.jpg" cap="VICE ADMIRAL SIR EDWARD SEYMOUR" sub="sets out from Tianjin by train · 10 June 1900 · Library of Congress, public domain" w={640} h={860} x={760} focus={[0.5, 0.3]} mood="smug" />
);

// ---------------------------------------------------------------- b121–b122: Langfang — trains stop before missing rails; Boxers tear up the track behind
const stuck = (c: Ctx) => {
  const s = c.sec;
  const behind = ramp(c.abs, wf(122, "Behind") - 0.2, 1.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="NEAR LANGFANG · JUNE 1900" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="MILES OF MISSING RAILS" o={ramp(c.abs, wf(121, "missing") - 0.3)} size={28} />
      <Tag x={1500} y={150} text="BEHIND THEM: TRACK TORN UP" o={behind} size={26} />
    </>}>
      <Sky id="cxDay" />
      <rect x={-60} y={800} width={2040} height={320} fill="#c9b88a" stroke={INK} strokeWidth={5} />
      <Track y={860} x0={-60} x1={820} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={900 + i * 110} y={878 + (i % 2) * 14} width={40} height={14} fill="#7a5a3a" stroke={INK} strokeWidth={3} transform={`rotate(${i * 17 - 20} ${920 + i * 110} 885)`} />)}
      <Loco x={560} y={860} s={0.7} sec={0} />
      <Fig x={900} y={1010} scale={0.52} {...look("brSailor")} facing={-1} holdR="none" rightArm={osc(s, 1.4, 80, 120)} mood="surprised" />
      <Fig x={1060} y={1010} scale={0.5} {...look("deSoldier")} facing={-1} holdR="rifle" rightArm={12} lean={4} mood="worried" />
      <g opacity={behind}>
        <Fig x={160} y={1020} scale={0.46} {...look("boxer")} facing={1} holdR="pickaxe" rightArm={osc(s, 0.8, 100, 160)} lean={6} />
        <Fig x={320} y={1030} scale={0.44} {...look("boxerYoung")} facing={1} holdR="none" rightArm={osc(s, 1, 120, 160)} lean={8} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b122 tail / b123: the Illustrated London News drew the attack at Langfang (archive)
const langfangPrint = (c: Ctx) => (
  <Photo c={c} img="seymour_exp.jpg" cap="'ATTACK ON THE TRAIN AT LANGFANG'" sub="Illustrated London News, 1900 · Commons, public domain" w={1060} h={720} x={760} focus={[0.5, 0.5]} zoom={1.1} mood="surprised" />
);

// ---------------------------------------------------------------- b124: Dong Fuxiang (archive) and his Gansu troops with modern rifles
const dongPhoto = (c: Ctx) => (
  <Photo c={c} img="dong_fuxiang.jpg" cap="GENERAL DONG FUXIANG" sub="commander of the Gansu troops · Commons, public domain" w={640} h={820} x={760} focus={[0.5, 0.4]} mood="grumpy" />
);
const gansuAttack = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={150} text="18 JUNE · REGULAR QING TROOPS WITH MODERN RIFLES" o={ramp(c.abs, c.from + 0.3)} size={28} />}>
      <Sky id="cxSmoke" />
      <rect x={-60} y={820} width={2040} height={300} fill="#b8a878" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => {
        const fire = (s * 1.3 + i * 0.37) % 1.6 < 0.12;
        return (
          <g key={i}>
            <Fig x={240 + i * 190} y={990 + (i % 2) * 24} scale={0.5} {...look("gansu")} holdR="rifle" rightArm={85} lean={4} />
            {fire && <circle cx={240 + i * 190 + 150} cy={990 + (i % 2) * 24 - 150} r={22} fill="#ffe08a" />}
          </g>
        );
      })}
      {[0, 1, 2].map((i) => <Smoke key={i} x={1060 + i * 60} y={760} s={0.5} sec={s + i} c="#d8d0c0" />)}
      <Fig x={1420} y={1000} scale={0.5} {...look("brSailor")} facing={-1} holdR="rifle" rightArm={85} mood="surprised" />
      <Fig x={1600} y={1020} scale={0.5} {...look("ruSailor")} facing={-1} holdR="rifle" rightArm={lerp(85, 20, ramp(c.abs, c.from + 4, 1))} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b125: the fighting retreat to Tianjin — 62 killed, 200+ wounded
const retreat = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="A FIGHTING RETREAT TOWARD TIANJIN" o={ramp(c.abs, c.from + 0.3)} size={28} />
      {(() => {
        const k = popIn(c.abs, wf(125, "sixty") - 0.2);
        return k > 0 ? (
          <g transform={`translate(1480 300) scale(${k})`}>
            <rect x={-230} y={-80} width={460} height={170} rx={16} fill={P.cream} stroke={INK} strokeWidth={5} />
            <text x={0} y={-10} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={54} fill={P.crimson}>62 KILLED</text>
            <text x={0} y={50} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK}>200+ WOUNDED</text>
          </g>
        ) : null;
      })()}
    </>}>
      <Sky id="cxDusk" />
      <Cracks y={860} />
      {[0, 1, 2, 3].map((i) => (
        <Fig key={i} x={lerp(1300 - i * 190, 500 - i * 190, Math.min(1, s / 9))} y={1000 + (i % 2) * 20} scale={0.5} {...look(["brSailor", "deSoldier", "ruSailor", "usMarine"][i] as "brSailor")} facing={-1} walk={s * 4} holdR={i === 1 ? "none" : "rifle"} rightArm={i === 1 ? 60 : 12} mood="worried" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b126–b127: Beijing — Sugiyama Akira pulled from his cart near the Yongding Gate
const sugiyama = (c: Ctx) => {
  const s = c.sec;
  const stop = ramp(c.abs, wf(127, "pulled") - 0.4, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Chip text="BEIJING · 11 JUNE 1900" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={150} text="SUGIYAMA AKIRA · JAPANESE LEGATION · KILLED" o={ramp(c.abs, wf(127, "killed") - 0.3)} size={28} />
    </>}>
      <Sky id="cxDusk" />
      <TartarWall y={760} h={360} />
      <Paving y={880} />
      <MuleCart x={lerp(1500, 1100, Math.min(1, s / 3) * (1 - stop * 0.2))} y={1000} s={0.7} sec={s < 3 ? s : 3} facing={-1} />
      <Fig x={lerp(1500, 1100, Math.min(1, s / 3))} y={900} scale={0.42} {...look("diplomat")} beard="moustache" hair="parted" coat="#2a2a30" mood="surprised" leftArm={lerp(20, 110, stop)} />
      <Fig x={lerp(300, 720, stop)} y={1010} scale={0.52} {...look("gansu")} walk={stop < 1 ? s * 5 : undefined} holdR="rifle" rightArm={30} />
      <Fig x={lerp(160, 560, stop)} y={1030} scale={0.5} {...look("gansu")} walk={stop < 1 ? s * 5 : undefined} holdR="rifle" rightArm={60} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b128: two nights later — torches, burning churches, orange sky over the palace roofs
const burningNight = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={1035} text="CHURCHES AND CHRISTIAN HOMES BURNED" o={ramp(c.abs, wf(128, "churches") - 0.3)} size={28} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#3a1e2a" />
      <rect x={-60} y={300} width={2040} height={500} fill="#c8602a" opacity={0.55} />
      <Hall x={480} y={640} s={0.55} w={900} roof="#a87a2a" doors={false} />
      <Chapel x={1380} y={820} s={0.95} />
      <Flames x={1380} y={600} s={1.3} sec={s} />
      <Smoke x={1380} y={380} s={1.4} sec={s} c="#2a2228" />
      <MudHouseRow s={s} />
      <rect x={-60} y={840} width={2040} height={300} fill="#5a3a2a" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={lerp(200 + i * 200, 700 + i * 200, Math.min(1, s / 8))} y={1000 + (i % 2) * 20} scale={0.5} {...look(i === 1 ? "boxerSpear" : "boxer")} holdR="torch" rightArm={osc(s, 1.1, 110, 150, i)} walk={s * 5} />
      ))}
    </Stage>
  );
};
const MudHouseRow: React.FC<{ s: number }> = ({ s }) => (
  <g>
    <rect x={960} y={730} width={180} height={110} fill="#8a6a4a" stroke={INK} strokeWidth={4} />
    <Flames x={1050} y={720} s={0.6} sec={s + 0.5} />
  </g>
);

// ---------------------------------------------------------------- b129: inside the Forbidden City, the court tears itself apart
const courtSplit = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<Tag x={960} y={150} text="THE COURT TEARING ITSELF APART" o={ramp(c.abs, wf(129, "tearing") - 0.3)} size={30} />}>
      <Interior lamp />
      <Throne x={960} y={760} s={0.75} />
      <Fig x={560} y={1010} scale={0.54} {...look("moderate")} holdR="papers" rightArm={osc(s, 1, 80, 130)} mood="worried" />
      <Fig x={760} y={1010} scale={0.52} {...look("moderate")} coat="#3a5a5a" pose="kneel" leftArm={osc(s, 1.4, 60, 100)} mood="worried" />
      <Fig x={1180} y={1010} scale={0.56} {...look("duan")} facing={-1} rightArm={osc(s, 0.8, 80, 140)} mood="angry" />
      <Fig x={1380} y={1010} scale={0.52} {...look("duan")} coat="#4a2a3a" hatColor="#2a55b8" holdR="none" facing={-1} leftArm={osc(s, 0.9, 60, 120)} mood="angry" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b132–b133: 16–19 June — four imperial councils; the room splits down the middle
const councils = (c: Ctx) => {
  const s = c.sec;
  const split = ramp(c.abs, wf(133, "split") - 0.3, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Chip text="16–19 JUNE 1900 · FOUR IMPERIAL COUNCILS" o={ramp(c.abs, c.from + 0.3)} />
      {split > 0 && <line x1={960} y1={820} x2={960} y2={1080} stroke={P.crimson} strokeWidth={8} strokeDasharray="22 14" opacity={split} />}
      <Tag x={480} y={1045} text="MODERATES" o={split} size={26} dark={false} />
      <Tag x={1440} y={1045} text="HARDLINERS" o={split} size={26} />
    </>}>
      <Interior lamp />
      <Throne x={960} y={720} s={0.7} />
      <Fig x={960} y={690} scale={0.44} {...look("cixi")} pose="sit" holdR="none" rightArm={osc(s, 2, 30, 50)} />
      {[0, 1, 2].map((i) => <Fig key={`m${i}`} x={lerp(700 + i * 120, 300 + i * 170, split)} y={960 + (i % 2) * 24} scale={0.46} {...look("moderate")} coat={["#2a4a6a", "#3a5a5a", "#2c3a5a"][i]} holdR={i === 1 ? "none" : "papers"} rightArm={osc(s, 1.3, 40, 80, i)} mood="worried" />)}
      {[0, 1, 2].map((i) => <Fig key={`d${i}`} x={lerp(1220 - i * 120, 1620 - i * 170, split)} y={960 + (i % 2) * 24} scale={0.46} {...look("duan")} coat={["#5a1e1e", "#4a2a3a", "#6a2a2a"][i]} facing={-1} holdR={i === 0 ? "sword" : "none"} rightArm={osc(s, 1.1, 60, 110, i)} mood="angry" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b134–b135: the moderates beg the throne
const moderatesBeg = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[860, 640]} over={<>
      <Tag x={760} y={150} text="YUAN CHANG · XU JINGCHENG" o={ramp(c.abs, wf(134, "Yuan") - 0.3)} size={30} />
      <Tag x={760} y={1035} text="'DO NOT COMMIT SUICIDE'" o={ramp(c.abs, wf(135, "suicide") - 0.4)} size={28} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <Interior lamp />
      <Throne x={760} y={720} s={0.7} />
      <Fig x={760} y={690} scale={0.44} {...look("cixi")} pose="sit" holdR="none" rightArm={osc(s, 2.4, 20, 40)} nod={osc(s, 3, -3, 3)} />
      <Fig x={500} y={1010} scale={0.52} {...look("moderate")} pose="kneel" holdR="none" rightArm={osc(s, 1.2, 70, 120)} leftArm={osc(s, 1.2, 70, 120, 0.4)} lean={6} />
      <Fig x={1040} y={1010} scale={0.52} {...look("moderate")} coat="#3a5a5a" beard="moustache" facing={-1} pose="kneel" holdR="papers" rightArm={osc(s, 1.4, 70, 110)} lean={6} />
    </Stage>
  );
};

// ---------------------------------------------------------------- the shot list (Part 6)
export const p6: Shot[] = [
  { b: 114, kind: "draw", note: "Archive: Belgian railway employees after their escape from the Boxers, Belgian consulate, Tianjin, 1900 (Chandless, Commons PD), framed; host", draw: belgianPhoto, sfx: [[0.02, "archive"]] },
  { b: 114, w: 16, kind: "draw", note: "Fengtai junction, late May 1900: the station burns; Boxers rip up sleepers with pickaxes and torch it; RIPPING UP SLEEPERS · BURNING BRIDGES", draw: fengtai },
  {
    b: 115,
    kind: "terrain",
    note: "3D map around Beijing: Yongqing pin (early June, two British missionaries killed); the telegraph line to the coast cut (route fades); Baoding pin (Christian villages attacked); Beijing pulse; host",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 116.5, lat: 39.4, dist: 900, pitch: 62 },
      { at: 1, lon: 116.3, lat: 39.3, dist: 820, pitch: 58 },
    ],
    host: "r",
    mood: "grumpy",
    layers: [
      { city: PL.beijing, text: "BEIJING", capital: true, at: 0.02 },
      { route: [PL.beijing, PL.tianjin, PL.dagu], color: P.gold, dur: 1.2, w: 6, dash: true, at: 0.05, out: 0.55 },
      { pin: PL.yongqing, title: "EARLY JUNE", sub: "TWO BRITISH MISSIONARIES KILLED", t: wf(115, "Yongqing"), box: [118.0, 38.9] },
      { city: PL.tianjin, text: "TIANJIN", t: wf(115, "coast") },
      { pin: PL.baoding, title: "BAODING", sub: "CHRISTIAN VILLAGES ATTACKED", t: wf(116, "Baoding"), box: [114.6, 39.9] },
      { pulse: PL.beijing, color: P.crimson, t: wf(116, "Beijing") },
    ],
  },
  { b: 116, w: 16, kind: "draw", note: "A Beijing gate (永定門) open: Boxers and a Red Lantern stream in; two Qing police (捕) stand aside, arms down; QING POLICE STOOD ASIDE", draw: pourIn },
  { b: 117, kind: "draw", note: "Archive: the German Legation, Peking (Bundesarchiv, CC BY-SA 3.0 de), framed; card SEND GUARDS · FROM THE SHIPS AT DAGU pops; host", draw: deLegation, sfx: [[0.02, "archive"], [0.5, "card"]] },
  { b: 118, kind: "draw", note: "A train pulls in; eight guards step off one by one and march left, each with his flag (US, Britain, Russia, Japan, Germany, France, Italy, Austria); ~400 MARINES AND SAILORS · EIGHT NATIONS", draw: guardsArrive },
  { b: 119, kind: "draw", note: "Archive: Vice Admiral Sir Edward Seymour (LoC, PD), framed; host", draw: seymourPhoto, sfx: [[0.02, "archive"]] },
  {
    b: 119,
    w: 20,
    kind: "terrain",
    note: "3D map: Seymour's column by train from Tianjin toward Beijing (~2,000 sailors and marines) — the route stops short at Langfang: HE NEVER GOT CLOSE; host",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 116.9, lat: 39.4, dist: 760, pitch: 62 },
      { at: 1, lon: 116.8, lat: 39.5, dist: 700, pitch: 58 },
    ],
    host: "r",
    mood: "smug",
    layers: [
      { city: PL.tianjin, text: "TIANJIN", at: 0.02 },
      { city: PL.beijing, text: "BEIJING", capital: true, at: 0.02 },
      { pin: PL.tianjin, title: "10 JUNE", sub: "SEYMOUR · ~2,000 SAILORS AND MARINES", at: 0.08, box: [118.0, 38.6] },
      { route: [PL.tianjin, [116.95, 39.3], PL.langfang], color: P.royal, dur: 2.5, w: 10, at: 0.2 },
      { city: PL.langfang, text: "LANGFANG", t: wf(121, "Langfang") },
    ],
  },
  { b: 121, kind: "draw", note: "Near Langfang: the train stops before a gap — sleepers scattered, rails gone; a British sailor gestures; behind, Boxers tear up the track just crossed; MILES OF MISSING RAILS", draw: stuck },
  { b: 123, kind: "draw", note: "Archive: 'Attack on the train at Langfang', Illustrated London News 1900 (Commons PD), framed; host", draw: langfangPrint, sfx: [[0.02, "archive"]] },
  { b: 124, kind: "draw", note: "Archive: General Dong Fuxiang (Commons PD), framed; host", draw: dongPhoto, sfx: [[0.02, "archive"]] },
  { b: 124, w: 15, kind: "draw", note: "Gansu soldiers in a line fire modern rifles (muzzle flashes), smoke drifts; a British and a Russian sailor fall back; 18 JUNE · REGULAR QING TROOPS WITH MODERN RIFLES", draw: gansuAttack },
  { b: 125, kind: "draw", note: "Seymour's men walk back to the left, rifles low, one man helped along; 62 KILLED · 200+ WOUNDED pops; A FIGHTING RETREAT TOWARD TIANJIN", draw: retreat, sfx: [[0.6, "card"]] },
  { b: 126, kind: "draw", note: "Beijing, 11 June: under the grey city wall a cart carries Sugiyama (Japanese legation chancellor); two Gansu soldiers stride out and stop it (no killing shown); SUGIYAMA AKIRA · KILLED", draw: sugiyama },
  { b: 128, kind: "draw", note: "Night: orange sky over palace roofs; a church and a house burn; Boxers with torches walk; CHURCHES AND CHRISTIAN HOMES BURNED", draw: burningNight },
  { b: 129, kind: "draw", note: "Inside the Forbidden City: an empty throne; moderates plead on the left, princes shout on the right; THE COURT TEARING ITSELF APART", draw: courtSplit },
  { b: 130, kind: "close", note: "Host: Cixi's own story is in our previous film — here, only the decision on her desk", heading: "ONLY THE DECISION ON HER DESK", mood: "smug" },
  { b: 132, kind: "draw", note: "Council hall: Cixi seated before the throne screen; ministers and princes; on 'split' they move apart, a red dashed line: MODERATES | HARDLINERS; 16–19 JUNE 1900 · FOUR IMPERIAL COUNCILS", draw: councils },
  { b: 134, kind: "draw", note: "Two moderates (Yuan Chang, Xu Jingcheng) kneel before Cixi pleading; host; 'DO NOT COMMIT SUICIDE'", draw: moderatesBeg },
  { b: 136, kind: "card", note: "Host card: 1895 lost to Japan alone vs 1900 fight all the powers at once", title: "THE MODERATES' ARGUMENT", host: "r", mood: "grumpy", body: { vs: [{ h: "1895", lines: ["lost to Japan", "alone"], c: P.royal }, { h: "1900?", lines: ["fight all the powers", "at once"], c: P.crimson }] } },
];

void Pole; void popIn; void Narrator; void Flag;
