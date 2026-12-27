// Part 13 (30:00–32:30): General Nie Shicheng; Tianjin falls (14 July); the march on Beijing (4 August, ~20,000 men)
// through heat and sorghum; the false massacre report; Tongzhou; the generals' race; the Russians at the Dongbian Gate;
// the US 14th Infantry and Calvin Titus — "I'll try, sir" (b268–b291).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  Chip, Fig, Flag, Flames, Gate, MudHouse, Narrator, Paving, Photo, Sky, Smoke, Stage, Tag, TartarWall, Track,
  INK, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b268–b269: General Nie Shicheng — branded a traitor by the Boxers
const nie = (c: Ctx) => {
  const s = c.sec;
  const traitor = ramp(c.abs, wf(269, "traitor") - 0.3, 0.5);
  return (
    <Stage c={c} z0={1.2} z1={1.27} focus={[930, 990]} over={<>
      <Tag x={760} y={150} text="GENERAL NIE SHICHENG · COMMANDER OF A MODERN ARMY" o={ramp(c.abs, wf(268, "Nie") - 0.3)} size={26} />
      <Tag x={760} y={240} text="HE HAD STOPPED BOXERS WRECKING THE RAILWAYS" o={ramp(c.abs, wf(269, "obeyed") - 0.3)} size={24} />
    </>}>
      <Sky id="cxDay" />
      <rect x={-60} y={820} width={2040} height={300} fill="#c9b88a" stroke={INK} strokeWidth={5} />
      <Track y={860} />
      <Fig x={560} y={1000} scale={0.58} {...look("nie")} holdR="sword" rightArm={osc(s, 1.4, 60, 90)} mood="stern" />
      <Fig x={360} y={1000} scale={0.5} {...look("banner")} coat="#2a4a5a" badge="武" holdR="rifle" rightArm={12} />
      <Fig x={1320} y={1000} scale={0.52} {...look("boxer")} facing={-1} holdR="none" rightArm={lerp(30, 95, traitor)} mood="angry" />
      <Fig x={1500} y={1010} scale={0.5} {...look("boxerSpear")} facing={-1} rightArm={lerp(20, 120, traitor)} mood="angry" />
      {traitor > 0 && <text x={1420} y={660} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={60} fill={P.crimson} stroke={P.cream} strokeWidth={6} paintOrder="stroke" opacity={traitor}>"TRAITOR!"</text>}
    </Stage>
  );
};

// ---------------------------------------------------------------- b270–b271: Nie fought the allies anyway — killed on 9 July
const nieFalls = (c: Ctx) => {
  const s = c.sec;
  const gone = ramp(c.abs, wf(271, "killed") - 0.1, 1.2);
  return (
    <Stage c={c} z0={1.18} z1={1.24} focus={[760, 990]} over={<>
      <Tag x={860} y={150} text="HE FOUGHT THE ALLIES ANYWAY — HARD AND WELL" o={ramp(c.abs, wf(270, "fought") - 0.3)} size={28} />
      <Tag x={860} y={240} text="9 JULY · KILLED BY ALLIED FIRE OUTSIDE TIANJIN" o={ramp(c.abs, wf(271, "killed") - 0.2)} size={26} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <Sky id="cxSmoke" />
      <rect x={-60} y={820} width={2040} height={300} fill="#b8a878" stroke={INK} strokeWidth={5} />
      <Smoke x={1300} y={640} s={1} sec={s} c="#8a8480" />
      <g opacity={1 - gone}>
        <Fig x={760} y={1000} scale={0.56} {...look("nie")} holdR="sword" rightArm={osc(s, 0.8, 110, 150)} mood="angry" />
      </g>
      <g opacity={gone}>
        <line x1={760} y1={1000} x2={760} y2={720} stroke="#6a4a2a" strokeWidth={10} />
        <path d="M 760 720 L 900 750 L 760 790 Z" fill={P.gold} stroke={INK} strokeWidth={4} />
      </g>
      {[0, 1].map((i) => <Fig key={i} x={420 + i * 160} y={1000 + i * 16} scale={0.5} {...look("banner")} coat="#2a4a5a" badge="武" holdR="rifle" rightArm={gone > 0.5 ? 20 : 85} nod={gone * 8} mood={gone > 0.5 ? "worried" : "angry"} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b272: 14 July — Japanese troops blow the South Gate; Tianjin falls
const southGate = (c: Ctx) => {
  const s = c.sec;
  const blow = ramp(c.abs, wf(272, "blowing") - 0.2, 0.5);
  const fade = 1 - ramp(c.abs, wf(272, "blowing") + 0.8, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Chip text="TIANJIN · 14 JULY 1900" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={1100} y={180} text="THE SOUTH GATE BLOWN OPEN — CHAOS AND LOOTING" o={ramp(c.abs, wf(272, "blowing") + 0.3)} size={26} />
    </>}>
      <Sky id="cxSmoke" />
      <Paving y={880} />
      <Gate x={960} y={880} s={1} open={blow} label="南門" />
      {blow > 0 && fade > 0 && <circle cx={960} cy={720} r={240 * blow} fill="#ffb02e" opacity={0.75 * fade} />}
      {blow > 0 && <Smoke x={960} y={480} s={1.4} sec={s} c="#5a5250" />}
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={lerp(1700 + i * 140, 1250 + i * 140, Math.min(1, Math.max(0, c.abs - wf(272, "blowing") - 0.6) / 2))} y={1000 + (i % 2) * 18} scale={0.48} {...look("jpSoldier")} facing={-1} walk={s * 6} holdR="rifle" rightArm={70} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b272 tail: a captured artillery flag (archive)
const flagPhoto = (c: Ctx) => (
  <Photo c={c} img="boxer_flag.png" cap="A CHINESE ARTILLERY FLAG (炮) · CAPTURED JULY 1900" sub="as printed in the Burlington Weekly Free Press · Commons, public domain" w={900} h={700} x={760} focus={[0.5, 0.45]} mood="surprised" />
);

// ---------------------------------------------------------------- b274–b277: a march through a furnace — sorghum and heatstroke
const furnace = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, c.t * 1.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={960} y={70} text="A MARCH THROUGH A FURNACE" o={ramp(c.abs, c.from + 0.3)} size={32} />
      <Tag x={960} y={150} text="SORGHUM TALLER THAN A MAN · SNIPERS · HEATSTROKE" o={ramp(c.abs, wf(276, "sorghum") - 0.3)} size={24} />
      <g transform="translate(1700 50)" stroke={INK} strokeWidth={5}>
        <rect x={-24} y={0} width={48} height={260} rx={24} fill={P.cream} />
        <rect x={-11} y={240 - 220 * k} width={22} height={220 * k + 20} fill={P.crimson} stroke="none" />
        <circle cx={0} cy={290} r={40} fill={P.crimson} />
      </g>
    </>}>
      <Sky id="cxDusk" />
      <circle cx={230} cy={240} r={100} fill="#fff6c0" />
      <rect x={-60} y={800} width={2040} height={320} fill="#c9a86a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 22 }, (_, i) => {
        const x = -40 + i * 92;
        const sway = osc(s, 3, -6, 6, i * 0.4);
        return (
          <g key={i} stroke="#3a5a1e" strokeWidth={6}>
            <path d={`M ${x} 880 Q ${x + sway} 640 ${x + sway * 2} 440`} fill="none" />
            <ellipse cx={x + sway * 2} cy={430} rx={16} ry={34} fill="#a8432a" stroke={INK} strokeWidth={3} />
            <path d={`M ${x} 700 q 40 -30 60 -10`} fill="none" />
          </g>
        );
      })}
      {(["sikh", "usSoldier", "jpSoldier", "brSailor"] as const).map((kk, i) => (
        <Fig key={kk} x={lerp(260 + i * 300, 460 + i * 300, c.t)} y={1000 + (i % 2) * 16} scale={0.5} {...look(kk)} walk={i === 1 ? undefined : s * 4} pose={i === 1 ? "kneel" : undefined} holdR="rifle" rightArm={i === 1 ? 20 : 12} nod={i === 1 ? 12 : 0} mood="worried" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b279: the false report — "everyone in the legations massacred"
const falseReport = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 560]} over={<>
      <Tag x={960} y={1035} text="WEEKS EARLIER · LONDON NEWSPAPERS · A FALSE REPORT" o={ramp(c.abs, c.from + 0.4)} size={26} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#5a6270" />
      <g transform={`translate(960 500) rotate(${osc(s, 4, -2, 2)})`} stroke={INK} strokeWidth={5}>
        <rect x={-460} y={-330} width={920} height={620} fill="#f2ecd8" />
        <text x={0} y={-240} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={56} fill={INK} stroke="none">LONDON · JULY 1900</text>
        <line x1={-420} y1={-200} x2={420} y2={-200} strokeWidth={4} />
        <text x={0} y={-100} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={56} fill={INK} stroke="none">"THE PEKING MASSACRE"</text>
        <text x={0} y={-30} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={34} fill={INK} stroke="none">reports said everyone in the legations was dead</text>
        {Array.from({ length: 6 }, (_, i) => <line key={i} x1={-400} y1={40 + i * 36} x2={i % 2 ? 380 : 300} y2={40 + i * 36} stroke="#8a8478" strokeWidth={8} />)}
      </g>
      {(() => {
        const k = popIn(c.abs, wf(279, "falsely") - 0.1);
        return k > 0 ? (
          <g transform={`translate(1190 660) rotate(-14) scale(${k})`}>
            <rect x={-190} y={-60} width={380} height={120} rx={10} fill="none" stroke={P.crimson} strokeWidth={10} />
            <text x={0} y={24} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={66} fill={P.crimson}>FALSE</text>
          </g>
        ) : null;
      })()}
    </Stage>
  );
};

// ---------------------------------------------------------------- b280–b281: Tongzhou — terrible brutality (shown as burning homes and the river only)
const tongzhou = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Chip text="TONGZHOU · AUGUST 1900" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="CIVILIANS KILLED · HOMES BURNED · WOMEN ASSAULTED" o={ramp(c.abs, wf(281, "Civilians") - 0.3)} size={26} />
    </>}>
      <Sky id="cxSmoke" />
      {[[300, 0.7], [700, 0.8], [1120, 0.7], [1520, 0.75]].map(([x, sc], i) => (
        <g key={i}>
          <MudHouse x={x} y={760} s={sc} />
          {i % 2 === 0 && <Flames x={x} y={760 - 200 * sc} s={sc * 0.9} sec={s + i} />}
        </g>
      ))}
      <Smoke x={500} y={420} s={1.2} sec={s} c="#4a4448" />
      <rect x={-60} y={760} width={2040} height={120} fill="#b8a878" stroke={INK} strokeWidth={5} />
      <rect x={-60} y={880} width={2040} height={240} fill="#5f7f98" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${((s * 60 + i * 600) % 2200) - 200} ${940 + i * 50} q 40 -14 80 0 t 80 0`} fill="none" stroke="#c8dceb" strokeWidth={4} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b282–b283: the allied generals race each other
const race = (c: Ctx) => {
  const s = c.sec;
  const runners: [string, string][] = [["ruSailor", "ru"], ["jpSoldier", "jp"], ["gaselee", "uk"], ["usSoldier", "us"]];
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Chip text="BEICANG · YANGCUN · AUGUST 1900" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={180} text="NOBODY WANTED A RIVAL TO REACH BEIJING FIRST" o={ramp(c.abs, wf(283, "Nobody") - 0.3)} size={28} />
    </>}>
      <Sky id="cxDay" />
      <rect x={-60} y={700} width={2040} height={420} fill="#c9b88a" stroke={INK} strokeWidth={5} />
      <g transform="translate(1660 700)" stroke={INK} strokeWidth={5}>
        <rect x={-10} y={-260} width={20} height={420} fill="#6a4a2a" />
        <rect x={-150} y={-260} width={300} height={80} rx={10} fill={P.cream} />
        <text x={0} y={-206} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={P.crimson} stroke="none">BEIJING</text>
      </g>
      {runners.map(([k, f], i) => {
        const x = lerp(700 - i * 250, 1430 - i * 250, Math.min(1, s / 9));
        return (
          <g key={k}>
            <Fig x={x} y={820 + i * 70} scale={0.42} {...look(k as "gaselee")} walk={s * 9} holdR="none" rightArm={osc(s, 0.4, 30, 120, i)} leftArm={osc(s, 0.4, 120, 30, i)} lean={10} mood="angry" />
            <Flag x={x - 70} y={820 + i * 70} k={f} s={0.28} sec={s + i} />
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b284–b285: night of 13 August — the Russians jump the plan at the Dongbian Gate
const dongbian = (c: Ctx) => {
  const s = c.sec;
  const pinned = c.abs >= wf(285, "pinned") - 0.3;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Chip text="NIGHT OF 13 AUGUST · THE DONGBIAN GATE" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="THE SURPRISE BACKFIRED — PINNED DOWN BY QING DEFENDERS" o={ramp(c.abs, wf(285, "backfired") - 0.3)} size={24} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#1f2438" />
      <TartarWall y={780} h={420} />
      <Gate x={1240} y={780} s={0.8} open={0} label="東便門" />
      {[0, 1, 2].map((i) => ((s * 1.6 + i * 0.33) % 1 < 0.14 ? <circle key={i} cx={[620, 800, 1720][i] - 80} cy={305} r={20} fill="#ffe08a" /> : null))}
      {[0, 1, 2].map((i) => <Fig key={`q${i}`} x={[620, 800, 1720][i]} y={372} scale={0.4} {...look("banner")} facing={-1} holdR="rifle" rightArm={85} />)}
      <rect x={-60} y={780} width={2040} height={340} fill="#3a3a44" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={lerp(-100 + i * 160, 420 + i * 170, Math.min(1, s / 3))} y={940 + (i % 2) * 20} scale={0.5} {...look("ruSailor")} coat="#e8e4d8" walk={!pinned && s < 3 ? s * 6 : undefined} pose={pinned ? "kneel" : undefined} holdR="rifle" rightArm={pinned ? 60 : 12} mood={pinned ? "worried" : "angry"} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b287–b288: the US 14th Infantry beneath a sheer wall — no ladders
const sheerWall = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Chip text="14 AUGUST · SOUTHEAST CORNER OF THE CITY" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="THE US 14TH INFANTRY · A SHEER WALL · NO LADDERS" o={ramp(c.abs, wf(287, "sheer") - 0.3)} size={24} />
      <Tag x={440} y={610} text="'A VOLUNTEER?'" o={ramp(c.abs, wf(288, "volunteer") - 0.3)} size={34} dark={false} />
    </>}>
      <Sky id="cxDay" />
      <TartarWall y={880} h={540} x0={900} />
      <Paving y={880} />
      <Fig x={420} y={960} scale={0.52} {...look("usSoldier")} beard="moustache" hat="campaign" holdR="sword" rightArm={osc(s, 1.2, 120, 150)} mood="stern" />
      {[0, 1, 2].map((i) => <Fig key={i} x={600 + i * 120} y={956 + (i % 2) * 14} scale={0.48} {...look("usSoldier")} holdR="rifle" rightArm={12} nod={-8} mood="worried" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b289: Calvin Titus — "I'll try, sir." (archive)
const titusPhoto = (c: Ctx) => (
  <Photo c={c} img="titus.jpg" cap="CALVIN P. TITUS" sub="bugler, 14th US Infantry · Medal of Honor · Library of Congress, public domain" w={620} h={820} x={700} focus={[0.5, 0.35]} mood="happy">
    <g opacity={ramp(c.abs, wf(289, "try") - 0.4)}>
      <rect x={1120} y={320} width={440} height={140} rx={16} fill={P.cream} stroke={INK} strokeWidth={5} />
      <text x={1340} y={410} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={54} fill={P.crimson}>"I'LL TRY, SIR."</text>
    </g>
  </Photo>
);

// ---------------------------------------------------------------- b290–b291: hand over hand up the brick — the US flag on the wall
const climb = (c: Ctx) => {
  const s = c.sec;
  const up = Math.min(1, Math.max(0, c.abs - c.from - 0.4) / 4.5);
  const flag = ramp(c.abs, wf(291, "flag") - 0.3, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1200, 560]} over={<Tag x={760} y={1035} text="THE AMERICANS STILL HAD STREETS TO FIGHT THROUGH" o={ramp(c.abs, wf(291, "streets") - 0.3)} size={24} />}>
      <Sky id="cxDay" />
      <TartarWall y={880} h={540} x0={900} />
      <Paving y={880} />
      <Fig x={1070} y={lerp(960, 352, up)} scale={0.46} {...look("titus")} holdR="none" leftArm={osc(s, 0.5, 140, 175)} rightArm={osc(s, 0.5, 175, 140)} />
      <Fig x={970} y={lerp(960, 610, Math.max(0, up - 0.35) / 0.65)} scale={0.44} {...look("usSoldier")} holdR="none" leftArm={osc(s, 0.6, 140, 175)} rightArm={osc(s, 0.6, 175, 140)} />
      {[0, 1].map((i) => <Fig key={i} x={600 + i * 150} y={960} scale={0.48} {...look("usSoldier")} holdR="rifle" rightArm={12} nod={-10} mood="surprised" />)}
      <g opacity={flag}>
        <Flag x={1260} y={345} k="us" s={0.62} sec={s} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- the shot list (Part 13)
export const p13: Shot[] = [
  { b: 268, kind: "draw", note: "General Nie Shicheng with his modern troops by the railway; Boxers point and shout 'TRAITOR!'; GENERAL NIE SHICHENG · COMMANDER OF A MODERN ARMY; HE HAD STOPPED BOXERS WRECKING THE RAILWAYS", draw: nie },
  { b: 270, kind: "draw", note: "Nie fights in the smoke, sword raised; on 'killed' he fades and a Qing banner stands in his place; his soldiers lower their rifles; host; 9 JULY · KILLED BY ALLIED FIRE OUTSIDE TIANJIN (nothing graphic)", draw: nieFalls },
  { b: 272, kind: "draw", note: "Tianjin, 14 July: the South Gate (南門) bursts open in a blast; Japanese troops advance; THE SOUTH GATE BLOWN OPEN — CHAOS AND LOOTING", draw: southGate },
  { b: 272, w: 20, kind: "draw", note: "Archive: a Chinese artillery flag (炮) captured in July 1900, as printed in a US newspaper (Commons PD), framed; host", draw: flagPhoto, sfx: [[0.02, "archive"]] },
  {
    b: 273,
    kind: "terrain",
    note: "3D map: 4 August — the relief force (~20,000: Japanese and Russian the largest, British, Indian, American, French) marches from Tianjin ~80 miles to Beijing; host",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 116.9, lat: 39.4, dist: 760, pitch: 62 },
      { at: 1, lon: 116.6, lat: 39.6, dist: 700, pitch: 58 },
    ],
    host: "r",
    mood: "smug",
    layers: [
      { city: PL.tianjin, text: "TIANJIN", at: 0.02 },
      { city: PL.beijing, text: "BEIJING", capital: true, at: 0.02 },
      { pin: PL.tianjin, title: "4 AUGUST 1900", sub: "~20,000 MEN · ~80 MILES TO BEIJING", t: wf(273, "August"), box: [118.2, 38.6] },
      { route: [PL.tianjin, [117.0, 39.45], PL.tongzhou, PL.beijing], color: P.crimson, dur: 4, w: 12, t: wf(273, "marched") },
      { label: [117.65, 39.98], text: "TONGZHOU", size: 30, t: wf(273, "marched") + 3 },
    ],
  },
  { b: 274, kind: "draw", note: "A blazing sun, a field of sorghum taller than a man swaying; Sikh, US, Japanese and British soldiers trudge; the US soldier kneels, exhausted; a thermometer climbs; A MARCH THROUGH A FURNACE; SORGHUM TALLER THAN A MAN · SNIPERS · HEATSTROKE", draw: furnace },
  { b: 278, kind: "close", note: "Host: any illusion of chivalry died in the dust", heading: "NO CHIVALRY LEFT", mood: "grumpy" },
  { b: 279, kind: "draw", note: "A drawn London newspaper, July 1900: 'THE PEKING MASSACRE' — reports said everyone in the legations was dead; a red FALSE stamp slams on; WEEKS EARLIER · LONDON NEWSPAPERS · A FALSE REPORT", draw: falseReport, sfx: [[0.4, "card"]] },
  { b: 280, kind: "draw", note: "Tongzhou: houses burning, smoke, the river flowing past (no bodies or people shown); CIVILIANS KILLED · HOMES BURNED · WOMEN ASSAULTED", draw: tongzhou },
  { b: 282, kind: "draw", note: "A race: Russian, Japanese, British and American soldiers each with his flag sprint toward a BEIJING signpost; BEICANG · YANGCUN; NOBODY WANTED A RIVAL TO REACH BEIJING FIRST", draw: race },
  { b: 284, kind: "draw", note: "Night of 13 August: Russian troops rush the Dongbian Gate (東便門); Qing defenders fire from the wall (muzzle flashes); the Russians drop to their knees, pinned; THE SURPRISE BACKFIRED", draw: dongbian },
  {
    b: 286,
    kind: "terrain",
    note: "3D map close on Beijing: 14 August — Japanese, American and British columns scramble forward toward their own sectors (three routes); host",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 116.55, lat: 39.85, dist: 260, pitch: 60 },
      { at: 1, lon: 116.48, lat: 39.88, dist: 230, pitch: 56 },
    ],
    host: "r",
    mood: "surprised",
    layers: [
      { city: PL.beijing, text: "BEIJING", capital: true, at: 0.02 },
      { route: [[116.85, 40.03], [116.62, 39.97], [116.44, 39.93]], color: P.crimson, dur: 1.6, w: 8, t: wf(286, "Japanese") },
      { label: [117.0, 40.07], text: "JAPAN", size: 34, t: wf(286, "Japanese") },
      { route: [[116.9, 39.85], [116.64, 39.87], [116.44, 39.9]], color: P.royal, dur: 1.6, w: 8, t: wf(286, "Americans") },
      { label: [117.04, 39.85], text: "USA", size: 34, t: wf(286, "Americans") },
      { route: [[116.84, 39.7], [116.6, 39.79], [116.42, 39.89]], color: P.gold, dur: 1.6, w: 8, t: wf(286, "British") },
      { label: [117.02, 39.66], text: "BRITAIN", size: 34, t: wf(286, "British") },
    ],
  },
  { b: 287, kind: "draw", note: "14 August, the southeast corner: a sheer brick wall; a US officer looks up, his men stand below with rifles; THE US 14TH INFANTRY · A SHEER WALL · NO LADDERS; 'A VOLUNTEER?'", draw: sheerWall },
  { b: 289, kind: "draw", note: "Archive: Calvin P. Titus (LoC, PD), framed; card \"I'LL TRY, SIR.\"; host", draw: titusPhoto, sfx: [[0.02, "archive"], [0.6, "card"]] },
  { b: 290, kind: "draw", note: "Titus climbs the brick wall hand over hand; a comrade follows; men watch below; the US flag rises on top; THE AMERICANS STILL HAD STREETS TO FIGHT THROUGH", draw: climb },
];

void Narrator; void Flames; void popIn; void React;
