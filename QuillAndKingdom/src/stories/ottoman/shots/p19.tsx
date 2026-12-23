// Part 19 (45:00–46:25, the last) = Imamoglu's arrest (2025) and the turn of 2027, back under Hagia Sophia's dome (the
// seraphs, the great roundels), church–mosque–museum–mosque, whose building is it, the faces of the empire, the legacy.
// Archive: Ekrem Imamoglu 2022 (CC BY-SA 4.0), the seraph mosaic and Fossati's 1852 interior (reused), Hagia Sophia's
// exterior / Mehmed II / Ataturk 1928 / the 2020 prayer hall (reused), a face montage incl. Hurrem and Sokollu, the
// Istanbul skyline (CC BY 4.0).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { Img, staticFile } from "remotion";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { HagiaSophia, Narrator, Photo, Sky, Stage, Tag, INK, look, osc, popIn, ramp, wf, Fig } from "../draw";

const img = (f: string) => staticFile(`stories/14_OttomanEmpire/img/${f}`);

// a small gold-framed archive picture inside a drawn scene
const Frame: React.FC<{ x: number; y: number; w: number; h: number; f: string; k: number; cap?: string; pos?: string }> = ({ x, y, w, h, f, k, cap, pos = "50% 35%" }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k)}>
    <rect x={-w / 2 - 10} y={-h / 2 - 10} width={w + 20} height={h + 20} fill={P.gold} stroke={INK} strokeWidth={4} />
    <foreignObject x={-w / 2} y={-h / 2} width={w} height={h}>
      <Img src={img(f)} style={{ width: w, height: h, objectFit: "cover", objectPosition: pos }} />
    </foreignObject>
    {cap && (
      <g>
        <rect x={-w / 2 - 10} y={h / 2 + 16} width={w + 20} height={46} fill="#f7e8c6" stroke={INK} strokeWidth={3} />
        <text x={0} y={h / 2 + 47} textAnchor="middle" fontFamily="Cinzel" fontWeight={700} fontSize={19} fill={INK}>{cap}</text>
      </g>
    )}
  </g>
);

// ---------------------------------------------------------------- b506: a church, a mosque, a museum, and a mosque again
const fourLives = (c: Ctx) => {
  const s = c.sec;
  const steps: [string, number][] = [["537 · A CHURCH", wf(506, "church") - 0.2], ["1453 · A MOSQUE", wf(506, "mosque") - 0.2], ["1934 · A MUSEUM", wf(506, "museum") - 0.2], ["2020 · A MOSQUE AGAIN", wf(506, "again") - 0.4]];
  const mosque = c.abs > steps[1][1];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      {steps.map(([t, at], i) => {
        const next = steps[i + 1]?.[1] ?? 1e9;
        return <Tag key={t} x={960} y={150} text={t} o={ramp(c.abs, at, 0.25) * (1 - ramp(c.abs, next - 0.2, 0.2))} size={36} />;
      })}
      <Tag x={960} y={225} text="ALL IN THE SAME SPACE" o={ramp(c.abs, wf(506, "same") - 0.3)} size={24} dark={false} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDusk" />
      <HagiaSophia x={900} y={900} s={1.05} minarets={mosque ? 4 : 0} />
      <rect x={-60} y={900} width={2040} height={240} fill="#c8b48e" stroke={INK} strokeWidth={5} />
      <Fig x={360} y={1012} scale={0.46} {...look("worshipper")} holdR="none" rightArm={osc(s, 1.6, 110, 140)} leftArm={40} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b508–b511: whose building is it? four claims
const claims = (c: Ctx) => {
  const panels: [string, string, string, number, string][] = [
    ["hagia_ext.jpg", "THE GREEKS · BUILT IT", "Greeks", 330, "50% 50%"],
    ["mehmed_bellini.jpg", "THE OTTOMANS · KEPT IT", "Ottomans", 750, "50% 30%"],
    ["alphabet1928.jpg", "THE REPUBLIC · OPENED IT", "republic", 1170, "50% 30%"],
    ["hagia_2020.jpg", "THE WORSHIPPERS · 2020", "worshippers", 1590, "50% 50%"],
  ];
  return (
    <Stage c={c} z0={1} z1={1.03} focus={[960, 560]} over={<Tag x={960} y={150} text="SO WHOSE BUILDING IS IT?" o={ramp(c.abs, c.from + 0.1)} size={34} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#3a1f1a" />
      {panels.map(([f, cap, w, x, pos]) => (
        <Frame key={f} x={x} y={560} w={340} h={440} f={f} pos={pos} k={popIn(c.abs, wf(w === "Greeks" ? 508 : w === "Ottomans" ? 509 : w === "republic" ? 510 : 511, w) - 0.3)} cap={cap} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b512: every one of them has a story — the faces
const faces = (c: Ctx) => {
  const fs: [string, string][] = [["mehmed_bellini.jpg", "50% 30%"], ["suleiman_mini.jpg", "50% 30%"], ["hurrem_portrait.jpg", "50% 30%"], ["sokollu.png", "50% 18%"], ["kosem.jpg", "50% 25%"], ["selim3.jpg", "50% 25%"], ["abdulhamid2.jpg", "50% 30%"], ["mehmed6.jpg", "50% 25%"]];
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 580]} over={<Tag x={960} y={150} text="EVERY ONE OF THEM HAS A CLAIM · AND A STORY" o={ramp(c.abs, c.from + 0.1)} size={28} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#2a1712" />
      {fs.map(([f, pos], i) => (
        <Frame key={f} x={330 + (i % 4) * 420} y={460 + Math.floor(i / 4) * 360} w={240} h={290} f={f} pos={pos} k={popIn(c.abs, c.from + 0.1 + i * 0.3)} />
      ))}
    </Stage>
  );
};

export const p19: Shot[] = [
  { b: 500, kind: "draw", note: "Archive: Ekrem Imamoglu, mayor of Istanbul, June 2022 (CC BY-SA 4.0, Kurmanbek), framed; host; 2025 · ARRESTED ON CORRUPTION CHARGES → CHARGES HE DENIES", draw: (c: Ctx) => (
    <Photo c={c} img="imamoglu.jpg" cap="EKREM IMAMOGLU · MAYOR OF ISTANBUL" sub="June 2022 · Kurmanbek · CC BY-SA 4.0" w={640} h={890} x={760} focus={[0.5, 0.3]} zoom={1.06} mood="surprised">
      <Tag x={760} y={1050} text="THE PRESIDENT'S MOST PROMINENT RIVAL" o={ramp(c.abs, wf(500, "rival") - 0.4) * (1 - ramp(c.abs, wf(500, "arrested") - 0.5, 0.3))} size={24} />
      <Tag x={760} y={1050} text="2025 · ARRESTED ON CORRUPTION CHARGES HE DENIES" o={ramp(c.abs, wf(500, "arrested") - 0.3)} size={22} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 501, kind: "card", note: "Host card: AS THIS FILM IS MADE (turn of 2027) — his trial still going on; the argument over Turkey's future far from settled", title: "AT THE TURN OF 2027", host: "r", mood: "grumpy", body: { num: "UNSETTLED", caption: "his trial goes on · the argument over Turkey's future too", still: true } },
  { b: 502, kind: "close", note: "Host close-up: BACK TO THE BUILDING", heading: "BACK TO THE BUILDING", mood: "smug" },
  { b: 503, kind: "draw", note: "Archive: a Byzantine seraph mosaic in a pendentive under Hagia Sophia's dome (reused), framed; host; STAND UNDER THE DOME AND LOOK UP → BYZANTINE ANGELS · UNCOVERED AGAIN IN THE LAST CENTURY", draw: (c: Ctx) => (
    <Photo c={c} img="hagia_seraph.jpg" cap="UNDER THE DOME OF HAGIA SOPHIA" sub="A Byzantine seraph in a pendentive" w={680} h={880} x={760} focus={[0.5, 0.35]} zoom={1.06} mood="surprised">
      <Tag x={760} y={1050} text="STAND UNDER THE DOME · LOOK UP" o={ramp(c.abs, wf(503, "Stand") - 0.3) * (1 - ramp(c.abs, wf(504, "Byzantine") - 0.4, 0.3))} size={24} />
      <Tag x={760} y={1050} text="BYZANTINE ANGELS · UNCOVERED AGAIN LAST CENTURY" o={ramp(c.abs, wf(504, "Byzantine") - 0.2)} size={22} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 505, kind: "draw", note: "Archive: Gaspare Fossati's 1852 lithograph of Hagia Sophia's interior with the great round shields (reused), framed; host; ROUND SHIELDS · GOD · THE PROPHET · THE FIRST CALIPHS", draw: (c: Ctx) => (
    <Photo c={c} img="hagia_fossati.jpg" cap="THE GREAT ROUND SHIELDS" sub="Gaspare Fossati's lithograph, 1852 · public domain" w={680} h={890} x={760} focus={[0.5, 0.35]} zoom={1.06} mood="smug">
      <Tag x={760} y={1050} text="GOD · THE PROPHET · THE FIRST CALIPHS" o={ramp(c.abs, wf(505, "names") - 0.3)} size={26} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 506, kind: "draw", note: "Dusk: Hagia Sophia — no minarets as a church, then four minarets rise; tags step 537 · A CHURCH → 1453 · A MOSQUE → 1934 · A MUSEUM → 2020 · A MOSQUE AGAIN / ALL IN THE SAME SPACE; a visitor waves; host", draw: fourLives },
  { b: 507, kind: "close", note: "Host close-up: SO WHOSE BUILDING IS IT?", heading: "SO WHOSE BUILDING IS IT?", mood: "surprised" },
  { b: 508, kind: "draw", note: "Four gold-framed archive panels pop as each claim is spoken: Hagia Sophia's exterior (THE GREEKS WHO BUILT IT), Bellini's Mehmed II (THE OTTOMANS WHO KEPT IT), Ataturk 1928 (THE REPUBLIC THAT OPENED IT), the 2020 prayer hall (THE WORSHIPPERS OF 2020); SO WHOSE BUILDING IS IT?", draw: claims },
  { b: 512, kind: "draw", note: "A wall of eight framed portraits pops in: Mehmed II, Suleiman, Hurrem, Sokollu Mehmed Pasha, Kosem, Selim III, Abdul Hamid II, Mehmed VI; EVERY ONE OF THEM HAS A CLAIM · AND A STORY", draw: faces },
  { b: 513, kind: "text", note: "Text card (grave): The Ottoman Empire ended in 1922.", lines: ["c. 1300 – 1922", "The Ottoman Empire ended in 1922."] },
  {
    b: 514,
    kind: "terrain",
    note: "3D map, wide: the empire at its height faintly; gold pulses as each city is spoken — Istanbul, Cairo, Sarajevo, Baghdad, Jerusalem; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 31.0, lat: 37.0, dist: 3600, pitch: 56 },
      { at: 1, lon: 32.0, lat: 36.0, dist: 3300, pitch: 58 },
    ],
    date: "today",
    host: "r",
    mood: "smug",
    layers: [
      { region: "e1683", fill: "rgba(220,59,51,0.25)", at: 0 },
      { city: PL.istanbul, text: "ISTANBUL", capital: true, t: wf(514, "Istanbul") - 0.2 },
      { city: PL.cairo, text: "CAIRO", t: wf(514, "Cairo") - 0.2 },
      { city: [18.41, 43.86], text: "SARAJEVO", t: wf(514, "Sarajevo") - 0.2 },
      { city: PL.baghdad, text: "BAGHDAD", t: wf(514, "Baghdad") - 0.2 },
      { city: PL.jerusalem, text: "JERUSALEM", t: wf(514, "Jerusalem") - 0.2 },
    ],
  },
  { b: 514, w: 9, kind: "draw", note: "Archive: the Istanbul skyline across the Bosphorus (CC BY 4.0, SegLig), framed; host; ITS MOSQUES · ITS FOUNTAINS · ITS LAWS · ITS ARGUMENTS → WAITING FOR THE NEXT GENERATION TO DECIDE WHAT THEY MEAN; the film fades out", draw: (c: Ctx) => (
    <Photo c={c} img="istanbul_skyline.jpg" cap="ISTANBUL TODAY" sub="Across the Bosphorus · SegLig · CC BY 4.0" w={1120} h={722} x={800} focus={[0.5, 0.5]} zoom={1.06} mood="happy">
      <Tag x={800} y={1046} text="ITS MOSQUES · ITS FOUNTAINS · ITS LAWS · ITS ARGUMENTS" o={ramp(c.abs, wf(514, "mosques") - 0.3) * (1 - ramp(c.abs, wf(514, "waiting") - 0.4, 0.3))} size={24} />
      <Tag x={800} y={1046} text="WAITING FOR THE NEXT GENERATION TO DECIDE WHAT THEY MEAN" o={ramp(c.abs, wf(514, "waiting") - 0.2)} size={22} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
];
