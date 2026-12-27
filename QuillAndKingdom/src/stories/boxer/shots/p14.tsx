// Part 14 (32:30–35:00): the Water Gate — Sikhs and Rajputs first in (14 August); the absurd welcome; Beitang relieved
// (16 August); "now Beijing would pay" (b292–b304) + chapter 8 "Ashes, loot, and the road to Xi'an": the court's flight in
// carts, the "western tour of inspection", Xi'an; a city of a million left defenceless; occupation zones; plunder (b305–b313).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  Cathedral, Chip, Fig, Flag, Gate, Legation, MuleCart, Narrator, Paving, Photo, Sky, Smoke, Stage, Tag, TartarWall,
  INK, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// the Water Gate: the Jade Canal's barred arch under the Tartar Wall (bars lift with `open`)
const WaterGate: React.FC<{ open: number }> = ({ open }) => (
  <g>
    <TartarWall y={860} h={560} />
    <path d="M 760 860 L 760 640 Q 960 520 1160 640 L 1160 860 Z" fill="#1a1612" stroke={INK} strokeWidth={6} />
    <clipPath id="bxArch"><path d="M 760 860 L 760 640 Q 960 520 1160 640 L 1160 860 Z" /></clipPath>
    <g clipPath="url(#bxArch)">
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={790 + i * 52} y={560 - open * 230} width={14} height={300} fill="#5a5e66" stroke={INK} strokeWidth={3} />)}
    </g>
    <rect x={760} y={820} width={400} height={40} fill="#5a6a4a" />
  </g>
);

// ---------------------------------------------------------------- b292–b293: the British shortcut — the Water Gate
const waterGate = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
    <Tag x={960} y={150} text="THE WATER GATE" o={ramp(c.abs, wf(293, "Water") - 0.3)} size={34} />
    <Tag x={960} y={1035} text="WHERE THE JADE CANAL PASSED UNDER THE TARTAR WALL" o={ramp(c.abs, wf(293, "drainage") - 0.3)} size={24} />
    <Narrator c={c} mood="smug" />
  </>}>
    <Sky id="cxDay" />
    <WaterGate open={0} />
    <rect x={-60} y={860} width={2040} height={260} fill="#c9b88a" stroke={INK} strokeWidth={5} />
    <path d="M 760 860 L 1160 860 L 1260 1120 L 660 1120 Z" fill="#6a7a5a" stroke={INK} strokeWidth={4} />
  </Stage>
);

// ---------------------------------------------------------------- b294–b295: 14 August, afternoon — Sikhs, Rajputs, Gaselee; the bars forced
const forceBars = (c: Ctx) => {
  const s = c.sec;
  const open = ramp(c.abs, wf(295, "forced") - 0.3, 1);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Chip text="14 AUGUST 1900 · AFTERNOON" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={180} text="1ST SIKH INFANTRY · 7TH RAJPUTS · GEN. GASELEE CLOSE BEHIND" o={ramp(c.abs, wf(294, "Sikh") - 0.3)} size={24} />
    </>}>
      <Sky id="cxDay" />
      <WaterGate open={open} />
      <rect x={-60} y={860} width={2040} height={260} fill="#c9b88a" stroke={INK} strokeWidth={5} />
      <path d="M 760 860 L 1160 860 L 1260 1120 L 660 1120 Z" fill="#6a7a5a" stroke={INK} strokeWidth={4} />
      <Fig x={lerp(300, 820, Math.min(1, s / 4))} y={990} scale={0.5} {...look("sikh")} walk={s < 4 ? s * 6 : undefined} holdR="rifle" rightArm={open > 0 ? 140 : 40} />
      <Fig x={lerp(160, 1000, Math.min(1, s / 4.5))} y={1000} scale={0.5} {...look("rajput")} walk={s < 4.5 ? s * 6 : undefined} holdR="rifle" rightArm={open > 0 ? 140 : 40} />
      <Fig x={lerp(-100, 480, Math.min(1, s / 5))} y={1010} scale={0.52} {...look("gaselee")} walk={s < 5 ? s * 5 : undefined} holdR="sword" rightArm={60} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b296: through mud and sewage onto the British Legation's lawn
const emerge = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={150} text="THE VERY FIRST RESCUERS TO BREAK THE 55-DAY SIEGE" o={ramp(c.abs, wf(296, "first") - 0.3)} size={28} />}>
      <Sky id="cxDay" />
      <rect x={-60} y={820} width={2040} height={300} fill="#8ac06a" stroke={INK} strokeWidth={5} />
      <Legation x={1400} y={820} s={0.7} flag={["#2a3a7a", "#c0392b", "#2a3a7a"]} />
      <ellipse cx={360} cy={900} rx={300} ry={50} fill="#5a4a32" stroke={INK} strokeWidth={4} />
      {(["sikh", "rajput", "sikh"] as const).map((k, i) => (
        <g key={i}>
          <Fig x={lerp(200 + i * 120, 620 + i * 170, Math.min(1, Math.max(0, s - (2 - i) * 0.6) / 4))} y={1000 + (i % 2) * 18} scale={0.5} {...look(k)} walk={s - (2 - i) * 0.6 < 4 ? s * 5 : undefined} holdR="rifle" rightArm={12} />
          <rect x={lerp(200 + i * 120, 620 + i * 170, Math.min(1, Math.max(0, s - (2 - i) * 0.6) / 4)) - 34} y={950 + (i % 2) * 18} width={68} height={50} fill="#5a4a32" opacity={0.75} />
        </g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b297–b300: the welcome, by some accounts — cleanest clothes, cheers, hugs
const welcome = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="BY SOME ACCOUNTS: THEIR CLEANEST CLOTHES" o={ramp(c.abs, wf(298, "cleanest") - 0.3)} size={28} />
      <Tag x={960} y={240} text="FIFTY-FIVE DAYS WERE OVER" o={ramp(c.abs, wf(300, "Fifty") - 0.3)} size={30} />
    </>}>
      <Sky id="cxDay" />
      <rect x={-60} y={820} width={2040} height={300} fill="#8ac06a" stroke={INK} strokeWidth={5} />
      <Fig x={400} y={1000} scale={0.52} {...look("lady")} coat="#f2f0e8" trim="#e0567a" holdR="none" rightArm={osc(s, 0.6, 120, 165)} leftArm={osc(s, 0.6, 100, 150, 0.3)} mood="happy" />
      <Fig x={620} y={1000} scale={0.52} {...look("sikh")} facing={-1} holdR="none" leftArm={80} rightArm={80} mood="happy" />
      <Fig x={900} y={1000} scale={0.5} {...look("lady")} coat="#cfe6f6" trim={P.royal} holdR="none" leftArm={osc(s, 0.8, 130, 165)} rightArm={osc(s, 0.8, 130, 165, 0.4)} mood="happy" />
      <Fig x={1140} y={1000} scale={0.52} {...look("macdonald")} coat="#f2f0e8" holdR="none" rightArm={osc(s, 1, 90, 130)} mood="happy" />
      <Fig x={1360} y={1000} scale={0.52} {...look("rajput")} facing={-1} holdR="rifle" rightArm={12} mood="surprised" />
      <Fig x={1580} y={1000} scale={0.48} {...look("convertW")} holdR="none" leftArm={osc(s, 0.7, 120, 160)} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b301: two miles away — Beitang hears the distant guns
const beitangWaits = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<Tag x={520} y={120} text="DID THE ALLIES EVEN KNOW THEY WERE ALIVE?" o={ramp(c.abs, wf(301, "wondering") - 0.3)} size={28} />}>
      <Sky id="cxSmoke" />
      <rect x={-60} y={860} width={2040} height={300} fill="#7a6a5a" stroke={INK} strokeWidth={5} />
      <Cathedral x={1300} y={860} s={0.7} hit={1} />
      {[0, 1, 2].map((i) => <text key={i} x={300 + i * 120} y={300 - ((s * 40 + i * 30) % 80)} fontFamily={TITLE} fontWeight={900} fontSize={30} fill={P.cream} opacity={0.5}>boom</text>)}
      <Fig x={620} y={1010} scale={0.54} {...look("favier")} holdR="none" rightArm={osc(s, 2, 60, 80)} nod={-6} mood="worried" />
      <Fig x={820} y={1010} scale={0.46} {...look("nun")} leftArm={osc(s, 1.8, 30, 50)} mood="worried" />
      <Fig x={980} y={1010} scale={0.46} {...look("convertW")} leftArm={osc(s, 1.6, 20, 40)} mood="worried" />
      <Fig x={420} y={1010} scale={0.36} {...look("convert")} coat="#5a8ac8" holdR="none" mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b302–b303: 16 August — Japanese and French troops open Beitang's gates
const beitangOpened = (c: Ctx) => {
  const s = c.sec;
  const open = ramp(c.abs, wf(302, "opened") - 0.3, 1);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Chip text="MORNING OF 16 AUGUST 1900" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={175} text="GAUNT, HOLLOW-EYED FAMILIES · CRATERED WALLS · FRESH GRAVES" o={ramp(c.abs, wf(303, "gaunt") - 0.3)} size={24} />
    </>}>
      <Sky id="cxDay" />
      <Paving y={880} c="#9a8a7a" />
      <Gate x={960} y={880} s={0.85} open={open} label="北堂" />
      <Fig x={lerp(1900, 1340, Math.min(1, s / 3))} y={1000} scale={0.48} {...look("jpSoldier")} facing={-1} walk={s < 3 ? s * 6 : undefined} holdR="rifle" rightArm={12} />
      <Fig x={lerp(2050, 1520, Math.min(1, s / 3.4))} y={1010} scale={0.48} {...look("frSailor")} facing={-1} walk={s < 3.4 ? s * 6 : undefined} holdR="rifle" rightArm={12} />
      <g opacity={open}>
        <Fig x={620} y={1000} scale={0.46} {...look("convertW")} leftArm={osc(s, 1.4, 60, 100)} mood="worried" />
        <Fig x={460} y={1010} scale={0.34} {...look("convert")} coat="#7a6ab0" mood="worried" />
        <Fig x={300} y={1000} scale={0.46} {...look("nun")} leftArm={osc(s, 1.6, 50, 90)} mood="worried" />
      </g>
      {[1660, 1780].map((x) => <path key={x} d={`M ${x - 50} 900 Q ${x} 860 ${x + 50} 900 Z`} fill="#6a5a4a" stroke={INK} strokeWidth={3} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b304: "now Beijing would pay" — the fall of Peking (archive print)
const pekingPrint = (c: Ctx) => (
  <Photo c={c} img="peking_print.jpg" cap="'THE FALL OF THE PEKIN CASTLE'" sub="Japanese print, 1900 · Commons, public domain" w={1000} h={720} x={760} focus={[0.5, 0.5]} zoom={1.1} mood="grumpy" />
);

// ---------------------------------------------------------------- b305–b306: chapter 8 — before sunrise, 15 August, the court slips away
const slipAway = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1200, 520]} over={<Tag x={1240} y={90} text="BEFORE SUNRISE · 15 AUGUST 1900" o={ramp(c.abs, c.from + 0.5)} size={30} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#2a2f4a" />
      <rect x={-60} y={500} width={2040} height={300} fill="#5a4a6a" opacity={0.35} />
      <Gate x={1500} y={860} s={0.9} open={1} />
      <rect x={-60} y={860} width={2040} height={260} fill="#4a4a54" stroke={INK} strokeWidth={5} />
      {[0, 1].map((i) => <MuleCart key={i} x={lerp(1330 + i * 460, 960 + i * 460, Math.min(1, s / 12))} y={980} s={0.62} sec={s} facing={1} />)}
      <Fig x={lerp(2060, 1690, Math.min(1, s / 12))} y={1010} scale={0.46} {...look("banner")} facing={-1} walk={s * 4} holdR="rifle" rightArm={12} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b307: by later accounts — a plain blue cotton jacket; ordinary carts
const disguise = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Tag x={760} y={150} text="BY LATER ACCOUNTS: A PLAIN BLUE COTTON JACKET" o={ramp(c.abs, wf(307, "blue") - 0.3)} size={26} />
      <Tag x={760} y={235} text="THE GUANGXU EMPEROR · A FEW PRINCES · AN ESCORT · ORDINARY CARTS" o={ramp(c.abs, wf(307, "Guangxu") - 0.3)} size={22} />
    </>}>
      <Sky id="cxDusk" />
      <Paving y={880} c="#b8a888" />
      <MuleCart x={1280} y={1000} s={0.8} sec={s} facing={-1} />
      <Fig x={720} y={1010} scale={0.56} {...look("cixiFlight")} holdR="none" leftArm={osc(s, 2, 20, 40)} mood="stern" />
      <Fig x={520} y={1010} scale={0.52} {...look("guangxu")} holdR="none" leftArm={20} mood="worried" />
      <Fig x={300} y={1010} scale={0.5} {...look("banner")} holdR="rifle" rightArm={12} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b310: a defenceless city of perhaps a million
const defenceless = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.02} z1={1.08} focus={[960, 600]} over={<Tag x={960} y={150} text="A DEFENSELESS CITY OF PERHAPS A MILLION PEOPLE" o={ramp(c.abs, wf(310, "defenseless") - 0.3)} size={28} />}>
      <Sky id="cxSmoke" />
      <TartarWall y={860} h={360} />
      {[0, 1, 2].map((i) => <Smoke key={i} x={400 + i * 560} y={420} s={0.8} sec={s + i} c="#5a5250" />)}
      <Paving y={860} />
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={360 + i * 380} y={1000 + (i % 2) * 18} scale={0.46} {...look((["farmer", "farmWife", "boatman", "convertW"] as const)[i])} facing={i % 2 ? -1 : 1} holdR="none" leftArm={osc(s, 2, 20, 50, i)} mood="worried" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b311: occupation zones (archive: Indian troops at the Temple of Heaven)
const templeOfHeaven = (c: Ctx) => (
  <Photo c={c} img="indian_temple.jpg" cap="INDIAN TROOPS AT THE TEMPLE OF HEAVEN · 1900" sub="the allies divided Beijing into occupation zones · Commons, public domain" w={1000} h={720} x={760} focus={[0.5, 0.5]} mood="grumpy" />
);

// ---------------------------------------------------------------- b312–b313: organized, months-long plunder
const plunder = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Tag x={960} y={150} text="NOT JUST LOOTING IN THE HEAT OF BATTLE" o={ramp(c.abs, wf(312, "looting") - 0.3)} size={28} />
    </>}>
      <Sky id="cxDusk" />
      <Paving y={880} />
      <g transform="translate(960 880)" stroke={INK} strokeWidth={5}>
        <rect x={-320} y={-320} width={640} height={320} fill="#c8452e" />
        <path d="M -360 -316 L 0 -420 L 360 -316 Z" fill="#f2b632" />
        <rect x={-90} y={-200} width={180} height={200} fill="#2a1d12" />
      </g>
      {(["looter", "deSoldier", "ruSailor"] as const).map((k, i) => (
        <Fig key={k} x={lerp(860, 300 + i * 620, Math.min(1, Math.max(0, s - i * 0.8) / 3))} y={1010} scale={0.5} {...look(k)} facing={i === 0 ? -1 : 1} walk={s * 5} holdR={i === 1 ? "none" : "suitcase"} rightArm={i === 1 ? 150 : 15} />
      ))}
    </Stage>
  );
};

const gaseleePhoto = (c: Ctx) => (
  <Photo c={c} img="gaselee.png" cap="GENERAL SIR ALFRED GASELEE" sub="British commander · 'Black & White Budget', 1900 · Commons, public domain" w={620} h={820} x={760} focus={[0.5, 0.35]} zoom={1.02} mood="smug" />
);
const sikhsPhoto = (c: Ctx) => (
  <Photo c={c} img="sikhs_summer.jpg" cap="SIKH TROOPS ON GUARD AT THE SUMMER PALACE" sub="the occupation lasted for months · H. C. White Co. · Commons, public domain" w={640} h={820} x={760} focus={[0.5, 0.55]} mood="grumpy">
    <Tag x={1480} y={300} text="ORGANIZED, MONTHS-LONG PLUNDER" o={ramp(c.abs, wf(313, "organized") - 0.3)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- the shot list (Part 14)
export const p14: Shot[] = [
  { b: 292, kind: "draw", note: "The Tartar Wall with a dark barred arch where a muddy canal runs under it; host; THE WATER GATE; WHERE THE JADE CANAL PASSED UNDER THE TARTAR WALL", draw: waterGate },
  { b: 294, w: 16, kind: "draw", note: "Archive: General Sir Alfred Gaselee ('Black & White Budget', Commons PD), framed; host", draw: gaseleePhoto, sfx: [[0.02, "archive"]] },
  { b: 294, w: 23, kind: "draw", note: "14 August, afternoon: a Sikh and a Rajput soldier reach the arch, Gaselee behind with a sword; on 'forced' the bars lift; 1ST SIKH INFANTRY · 7TH RAJPUTS · GEN. GASELEE CLOSE BEHIND", draw: forceBars },
  { b: 296, kind: "draw", note: "Mud-caked Sikh and Rajput soldiers wade out of a muddy channel onto the green lawn of the British Legation; THE VERY FIRST RESCUERS TO BREAK THE 55-DAY SIEGE", draw: emerge },
  { b: 297, kind: "draw", note: "The welcome: women in summer dresses cheer and wave, MacDonald in a pale suit, a Sikh soldier is hugged; BY SOME ACCOUNTS: THEIR CLEANEST CLOTHES; FIFTY-FIVE DAYS WERE OVER", draw: welcome },
  { b: 301, kind: "draw", note: "Beitang's battered cathedral; Favier, a nun and refugees listen to distant 'boom's; DID THE ALLIES EVEN KNOW THEY WERE ALIVE?", draw: beitangWaits },
  { b: 302, kind: "draw", note: "Morning of 16 August: Japanese and French soldiers arrive; Beitang's gate (北堂) opens on gaunt families, a nun, fresh graves; GAUNT, HOLLOW-EYED FAMILIES · CRATERED WALLS · FRESH GRAVES", draw: beitangOpened },
  { b: 304, kind: "draw", note: "Archive: Japanese print 'The Fall of the Pekin Castle', 1900 (Commons PD), framed; host — now Beijing would pay", draw: pekingPrint, sfx: [[0.02, "archive"]] },
  { b: 305, kind: "draw", note: "Chapter 8 opens: before sunrise, two plain carts and an escort slip out of a palace gate; BEFORE SUNRISE · 15 AUGUST 1900 (bottom-left kept clear for the chapter label)", draw: slipAway },
  { b: 307, kind: "draw", note: "Cixi in a plain blue cotton jacket beside an ordinary cart, the Guangxu Emperor and a soldier; BY LATER ACCOUNTS: A PLAIN BLUE COTTON JACKET", draw: disguise },
  { b: 308, kind: "card", note: "Host card: the court's polite name for it — 'a western tour of inspection'", title: "THE OFFICIAL NAME", host: "r", mood: "smug", body: { quote: "A western tour of inspection.", who: "the court's name for its flight" } },
  {
    b: 309,
    kind: "terrain",
    note: "3D map: the flight — Beijing west through Taiyuan to Xi'an, hundreds of miles inland; pin XI'AN · MORE THAN A YEAR; host",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 113.0, lat: 37.6, dist: 2600, pitch: 60 },
      { at: 1, lon: 111.5, lat: 36.4, dist: 2500, pitch: 56 },
    ],
    host: "r",
    mood: "grumpy",
    layers: [
      { city: PL.beijing, text: "BEIJING", capital: true, at: 0.02 },
      { route: [PL.beijing, [114.5, 38.6], PL.taiyuan, [111.2, 35.6], PL.xian], color: P.gold, dur: 3.5, w: 10, at: 0.08 },
      { city: PL.taiyuan, text: "TAIYUAN", at: 0.35 },
      { pin: PL.xian, title: "XI'AN", sub: "THE COURT STAYS MORE THAN A YEAR", t: wf(309, "year") - 0.6, box: [104.8, 37.8] },
    ],
  },
  { b: 310, kind: "draw", note: "Beijing's wall under smoke; ordinary people stand unprotected in the street; A DEFENSELESS CITY OF PERHAPS A MILLION PEOPLE", draw: defenceless },
  { b: 311, kind: "draw", note: "Archive: Indian troops at the Temple of Heaven, Peking, 1900 (Commons PD), framed — the allies divided Beijing into occupation zones; host", draw: templeOfHeaven, sfx: [[0.02, "archive"]] },
  { b: 312, kind: "draw", note: "A prince's red mansion with its door broken; three allied soldiers carry off cases and bundles; NOT JUST LOOTING IN THE HEAT OF BATTLE; ORGANIZED, MONTHS-LONG PLUNDER", draw: plunder },
  { b: 313, kind: "draw", note: "Archive: the Queen's Indian troops (Sikhs) on guard at the Summer Palace near Peking (Commons PD), framed; host", draw: sikhsPhoto, sfx: [[0.02, "archive"]] },
];

void Flag; void popIn; void React;
