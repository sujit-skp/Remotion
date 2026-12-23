// Part 18 (42:30–45:00) = "the last Ottoman" (2009), Harun Osman (2021), the empire back on screen (Resurrection: Ertugrul,
// Pakistan 2020, Turkish series exports), Erdogan and "neo-Ottoman", Hagia Sophia a mosque again (2020), Turkiye (2022),
// the 2023 earthquakes, the centenary, Syria (Dec 2024), the PKK (2025) (chapter 18 opens at 42:55).
// Archive: Ertugrul Osman's grave (CC BY-SA 4.0), Erdogan 2024 (CC BY 2.0), Hagia Sophia's prayer-hall entrance
// (CC BY-SA 4.0), the 2023 earthquake collage (CC BY-SA 4.0).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { Chip, Fig, Horse, Narrator, Photo, Stage, Tag, INK, lerp, look, osc, popIn, ramp, wf } from "../draw";

// a TV set with a galloping rider on screen
const TV: React.FC<{ x: number; y: number; s?: number; sec: number; label?: string }> = ({ x, y, s = 1, sec, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-210} y={-150} width={420} height={280} rx={18} fill="#2a2a2e" stroke={INK} strokeWidth={6} />
    <rect x={-185} y={-128} width={370} height={236} rx={8} fill="#e8c890" />
    <rect x={-185} y={40} width={370} height={68} fill="#c8a870" />
    <circle cx={110} cy={-80} r={26} fill="#f7d878" />
    <g transform="translate(0 0)">
      <Horse x={lerp(-80, 40, (sec * 0.25) % 1)} y={80} s={0.34} c="#6a4a2a" gait={sec * 9} cloth={P.crimson} />
    </g>
    {label && (
      <g>
        <rect x={-120} y={80} width={240} height={34} rx={6} fill="rgba(0,0,0,0.6)" />
        <text x={0} y={104} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={20} fill="#fff">{label}</text>
      </g>
    )}
    <rect x={-40} y={130} width={80} height={30} fill="#2a2a2e" stroke={INK} strokeWidth={4} />
  </g>
);

// ---------------------------------------------------------------- b479: the empire, only in history books
const books = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={150} text="FOR MOST OF THE 20TH CENTURY · ONLY IN HISTORY BOOKS" o={ramp(c.abs, c.from + 0.3)} size={26} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#d8c8a8" />
      <rect x={-60} y={880} width={2040} height={300} fill="#8a6a4a" stroke={INK} strokeWidth={5} />
      {[0, 1].map((r) => <rect key={r} x={460} y={440 + r * 220} width={1000} height={24} fill="#6a4426" stroke={INK} strokeWidth={4} />)}
      {Array.from({ length: 22 }, (_, i) => {
        const r = i < 11 ? 0 : 1;
        const j = i % 11;
        const h = 140 + ((i * 37) % 50);
        return <rect key={i} x={490 + j * 88} y={440 + r * 220 - h} width={70} height={h} fill={["#7a2a2a", "#2a4a7a", "#3a5a3a", "#6a5a3a", "#4a3a5a"][i % 5]} stroke={INK} strokeWidth={3} />;
      })}
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={500 + ((i * 131 + s * 30) % 960)} cy={300 + ((i * 53 + s * 20) % 360)} r={3} fill="#fbfaf6" opacity={0.5} />)}
      <Fig x={300} y={1012} scale={0.54} {...look("pupil")} holdR="book" rightArm={osc(s, 1.4, 50, 80)} mood="calm" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b481: Resurrection: Ertugrul on Turkish state TV
const tvShow = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Chip text="2014" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="'RESURRECTION: ERTUGRUL' · TURKISH STATE TELEVISION" o={ramp(c.abs, wf(481, "Resurrection") - 0.4)} size={26} />
      <Tag x={960} y={220} text="ABOUT ERTUGRUL · THE FATHER OF OSMAN" o={ramp(c.abs, wf(481, "father") - 0.4)} size={24} dark={false} />
      <Narrator c={c} mood="happy" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#efe0c8" />
      <rect x={-60} y={880} width={2040} height={300} fill="#a8805a" stroke={INK} strokeWidth={5} />
      <rect x={760} y={720} width={400} height={160} fill="#6a4426" stroke={INK} strokeWidth={5} />
      <TV x={960} y={560} s={1} sec={s} />
      <rect x={300} y={860} width={360} height={90} rx={24} fill="#3a5a8a" stroke={INK} strokeWidth={5} />
      {[0, 1].map((i) => <Fig key={i} x={400 + i * 160} y={950} scale={0.46} {...look(i ? "armenianW" : "official")} hat={i ? "none" : "none"} hair={i ? "bun" : "parted"} coat={i ? "#7a4a6a" : "#3a4a5a"} pose="sit" holdR="none" rightArm={osc(s + i, 1.4, 120, 150)} leftArm={40} mood="happy" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b482–b483: a huge success, dubbed into dozens of languages
const dubbed = (c: Ctx) => {
  const s = c.sec;
  const langs = ["ARABIC", "URDU", "SPANISH", "ENGLISH", "RUSSIAN", "AZERBAIJANI"];
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Tag x={960} y={150} text="A HUGE SUCCESS" o={ramp(c.abs, c.from + 0.2)} size={30} />
      <Tag x={960} y={220} text="DUBBED INTO DOZENS OF LANGUAGES" o={ramp(c.abs, wf(483, "dubbed") - 0.4)} size={24} dark={false} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#2a2a3a" />
      {langs.map((l, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        return (
          <g key={l} transform={`translate(${520 + col * 440} ${460 + row * 330}) scale(${popIn(c.abs, c.from + 0.2 + i * 0.35)})`}>
            <TV x={0} y={0} s={0.85} sec={s + i * 0.7} label={l} />
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b487–b488: heroes on screen
const heroes = (c: Ctx) => {
  const s = c.sec;
  const h = wf(488, "heroes");
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Tag x={960} y={150} text="NO LONGER A DUSTY EMPIRE" o={ramp(c.abs, c.from + 0.2) * (1 - ramp(c.abs, h - 0.5, 0.3))} size={30} />
      <Tag x={960} y={150} text="HEROES ON SCREEN" o={ramp(c.abs, h - 0.2)} size={34} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#1f1d2a" />
      <rect x={360} y={220} width={1200} height={560} fill="#e8c890" stroke="#6a5a4a" strokeWidth={16} />
      <rect x={376} y={560} width={1168} height={204} fill="#c8a870" />
      <Horse x={lerp(600, 1300, (s * 0.15) % 1)} y={740} s={0.8} c="#5a3a22" gait={s * 9} cloth={P.crimson} />
      <Fig x={lerp(600, 1300, (s * 0.15) % 1) - 6} y={740 - 200} scale={0.5} {...look("ertugrulOsman")} glasses={false} outfit="deel" coat="#6a3a2a" trim={P.gold} hat="bork" hatColor="#f6f2e6" hair="none" beard="full" beardColor="#2a211b" pose="sit" holdR="sword" rightArm={osc(s, 1, 110, 150)} mood="stern" />
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} cx={260 + i * 180} cy={1000 + (i % 2) * 20} r={70} fill="#0f0e16" stroke="#3a3850" strokeWidth={4} />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={`a${i}`} x={250 + i * 180} y={920 - osc(s + i, 0.8, 0, 50)} width={18} height={70} rx={8} fill="#0f0e16" opacity={c.abs > h - 0.3 ? 1 : 0} />
      ))}
    </Stage>
  );
};

export const p18: Shot[] = [
  { b: 477, kind: "draw", note: "Archive: the headstone of Ertugrul Osman (CC BY-SA 4.0, Tarih), framed; host; DIED IN ISTANBUL · 2009 · AGED 97 → TURKISH NEWSPAPERS: 'THE LAST OTTOMAN'", draw: (c: Ctx) => (
    <Photo c={c} img="ertugrul_osman.jpg" cap="THE GRAVE OF ERTUGRUL OSMAN" sub="Tarih · CC BY-SA 4.0" w={1160} h={652} x={800} focus={[0.3, 0.5]} zoom={1.06} mood="happy">
      <Tag x={800} y={1000} text="DIED IN ISTANBUL · 2009 · AGED 97" o={ramp(c.abs, wf(477, "died") - 0.3) * (1 - ramp(c.abs, wf(477, "newspapers") - 0.4, 0.3))} size={26} />
      <Tag x={800} y={1000} text="TURKISH NEWSPAPERS: 'THE LAST OTTOMAN'" o={ramp(c.abs, wf(477, "newspapers") - 0.2)} size={26} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 478, kind: "card", note: "Host card: HARUN OSMAN — head of the family since 2021, born in exile in Damascus in 1932", title: "2021 · HEAD OF THE FAMILY", host: "r", mood: "smug", body: { num: "HARUN OSMAN", caption: "born in exile in Damascus, 1932", still: true } },
  { b: 479, kind: "draw", note: "A dusty bookshelf of history books, dust motes drifting, a pupil holding a book; FOR MOST OF THE 20TH CENTURY · ONLY IN HISTORY BOOKS", draw: books },
  { b: 480, kind: "close", note: "Host close-up: THEN THE 21ST CENTURY BROUGHT IT BACK", heading: "THEN THE 21ST CENTURY BROUGHT IT BACK", mood: "surprised" },
  { b: 481, kind: "draw", note: "A living room: a couple on a sofa cheer at a TV showing a galloping horseman; 2014 / 'RESURRECTION: ERTUGRUL' · TURKISH STATE TELEVISION / ABOUT ERTUGRUL · THE FATHER OF OSMAN; host", draw: tvShow },
  { b: 482, kind: "draw", note: "A dark wall of six TV sets pops up, each with the horseman and a subtitle — ARABIC, URDU, SPANISH, ENGLISH, RUSSIAN, AZERBAIJANI; A HUGE SUCCESS / DUBBED INTO DOZENS OF LANGUAGES", draw: dubbed },
  { b: 484, kind: "card", note: "Host card: 130 MILLION+ — viewers in its first weeks in Pakistan (April 2020, in Urdu), as reported by the state broadcaster", title: "PAKISTAN · APRIL 2020", host: "r", mood: "surprised", body: { num: "130 MILLION+", caption: "viewers in its first weeks · as reported by Pakistan's state broadcaster", still: true } },
  { b: 485, kind: "close", note: "Host close-up: A SEQUEL ABOUT OSMAN HIMSELF", heading: "THEN A SEQUEL ABOUT OSMAN HIMSELF", mood: "happy" },
  { b: 486, kind: "card", note: "Host card: #2 — Turkey, second only to the US as an exporter of TV series (by several estimates)", title: "TV SERIES EXPORTERS", host: "r", mood: "smug", body: { num: "No. 2", caption: "Turkey · after only the United States · by several estimates", still: true } },
  { b: 487, kind: "draw", note: "A dark cinema: an Ottoman horseman gallops across the screen, the audience's arms go up; NO LONGER A DUSTY EMPIRE → HEROES ON SCREEN", draw: heroes },
  { b: 489, kind: "close", note: "Host close-up: IN POLITICS, THE PAST CAME BACK TOO", heading: "IN POLITICS, THE PAST CAME BACK TOO", mood: "smug" },
  { b: 490, kind: "draw", note: "Archive: President Recep Tayyip Erdogan, January 2024 (CC BY 2.0, Rory Arnold), framed; host; LEADING TURKEY SINCE 2003 · PRIME MINISTER, THEN PRESIDENT → OFTEN SPEAKS OF THE OTTOMAN CENTURIES WITH PRIDE", draw: (c: Ctx) => (
    <Photo c={c} img="erdogan.jpg" cap="RECEP TAYYIP ERDOGAN" sub="January 2024 · Rory Arnold · CC BY 2.0" w={680} h={880} x={760} focus={[0.5, 0.3]} zoom={1.06} mood="smug">
      <Tag x={760} y={1050} text="LEADING TURKEY SINCE 2003 · PM, THEN PRESIDENT" o={ramp(c.abs, wf(490, "2003") - 0.4) * (1 - ramp(c.abs, wf(490, "speaks") - 0.5, 0.3))} size={24} />
      <Tag x={760} y={1050} text="OFTEN SPEAKS OF THE OTTOMAN CENTURIES WITH PRIDE" o={ramp(c.abs, wf(490, "speaks") - 0.3)} size={22} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 491, kind: "card", note: "Host card vs: HIS CRITICS — 'neo-Ottoman', rebuilding influence in lands the empire ruled | HIS SUPPORTERS — a regional power acting like one", title: "'NEO-OTTOMAN'?", host: "r", mood: "smug", body: { vs: [{ h: "HIS CRITICS", lines: ["'neo-Ottoman'", "rebuilding influence", "in old Ottoman lands"], c: P.crimson }, { h: "HIS SUPPORTERS", lines: ["a regional power", "acting like one"] }] } },
  { b: 493, kind: "draw", note: "Archive: the entrance to Hagia Sophia's prayer hall (CC BY-SA 4.0, Mustafa-trit20), framed; host; JULY 2020 · THE 1934 DECREE ANNULLED → A MOSQUE ONCE MORE", draw: (c: Ctx) => (
    <Photo c={c} img="hagia_2020.jpg" cap="HAGIA SOPHIA" sub="The entrance to its prayer hall · Mustafa-trit20 · CC BY-SA 4.0" w={1100} h={772} x={800} focus={[0.5, 0.5]} zoom={1.06} mood="surprised">
      <Tag x={800} y={1050} text="JULY 2020 · THE 1934 DECREE ANNULLED · A MOSQUE ONCE MORE" o={ramp(c.abs, wf(493, "annulled") - 0.4)} size={22} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 494, kind: "card", note: "Host card: TURKIYE — 2022, the name the country asked the United Nations to use", title: "2022", host: "r", mood: "smug", body: { num: "TURKIYE", caption: "the name the country asked the United Nations to use", still: true } },
  { b: 495, kind: "draw", note: "Archive: a collage of the February 2023 Turkey–Syria earthquakes (CC BY-SA 4.0, Adem), framed; host; FEBRUARY 2023 · MORE THAN 50,000 KILLED IN TURKEY ALONE", draw: (c: Ctx) => (
    <Photo c={c} img="earthquake2023.jpg" cap="THE EARTHQUAKES OF FEBRUARY 2023" sub="Collage · Adem · CC BY-SA 4.0" w={860} h={860} x={760} focus={[0.5, 0.5]} zoom={1.04} mood="grumpy">
      <Tag x={760} y={1050} text="MORE THAN 50,000 KILLED IN TURKEY ALONE" o={ramp(c.abs, wf(495, "killing") - 0.3)} size={26} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 496, kind: "card", note: "Host card: 100 — October 2023, the republic's hundredth birthday", title: "OCTOBER 2023", host: "r", mood: "happy", body: { num: "100", caption: "the republic's hundredth birthday", still: true } },
  { b: 497, kind: "close", note: "Host close-up: THE OLD LANDS KEPT MAKING HEADLINES", heading: "THE OLD LANDS KEPT MAKING HEADLINES", mood: "surprised" },
  {
    b: 498,
    kind: "terrain",
    note: "3D map of Syria: Damascus pinned — DECEMBER 2024 · THE ASSAD GOVERNMENT FALLS; northern Syria labelled — TURKEY BACKED THE REBELS IN THE NORTH; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 38.0, lat: 35.5, dist: 1500, pitch: 58 },
      { at: 1, lon: 37.6, lat: 35.0, dist: 1400, pitch: 60 },
    ],
    date: "Dec 2024",
    host: "r",
    mood: "surprised",
    layers: [
      { pin: PL.damascus, title: "DAMASCUS", sub: "the Assad government falls · Dec 2024", box: [33.6, 33.4], t: wf(498, "fell") - 0.6 },
      { label: [38.0, 36.7], text: "TURKISH-BACKED REBELS IN THE NORTH", size: 26, small: true, t: wf(498, "rebels") - 0.4 },
      { label: [38.4, 32.4], text: "TURKEY: A LEADING POWER IN DAMASCUS", size: 26, small: true, t: wf(498, "influential") - 0.4 },
    ],
  },
  { b: 499, kind: "card", note: "Host card timeline: 1984 the PKK's armed campaign begins → 2025 announces it will disband, begins handing over weapons", title: "THE PKK", host: "r", mood: "surprised", body: { timeline: [["1984", "armed campaign begins"], ["2025", "announces it will disband · hands over weapons"]] } },
];

void Narrator;
