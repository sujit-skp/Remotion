// Part 10 (22:30–25:00) = Baghdad 1638, the Koprulu revival, Vienna 1683 (Kara Mustafa, Starhemberg, Sobieski, the hussars),
// the croissant legend, the Holy League, Karlowitz 1699 (chapter 11 "The second road to Vienna" opens at 23:22).
// Archive: Kara Mustafa's portrait, the Sobieski memorial in Krakow, Altomonte's Battle of Vienna, the Karlowitz talks.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { Chip, CityWall, Fig, Flames, Hills, Horse, Narrator, Paving, Photo, Sky, Smoke, Stage, Tag, INK, lerp, look, osc, popIn, ramp, wf } from "../draw";

// ---------------------------------------------------------------- b265: 1656 — Koprulu Mehmed Pasha takes real power
const koprulu = (c: Ctx) => {
  const s = c.sec;
  const got = wf(265, "got");
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<>
      <Tag x={960} y={140} text="1656 · KOPRULU MEHMED PASHA · GRAND VIZIER" o={ramp(c.abs, wf(265, "Koprulu") - 0.3)} size={28} />
      <Tag x={960} y={210} text="HE DEMANDED REAL POWER — AND GOT IT" o={ramp(c.abs, got - 0.6)} size={26} dark={false} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#d8c6a0" />
      <rect x={-60} y={880} width={2040} height={300} fill="#b08860" stroke={INK} strokeWidth={5} />
      <path d="M 640 880 L 640 520 Q 760 430 880 520 L 880 880" fill="#7a2a2a" stroke={INK} strokeWidth={6} />
      <Fig x={760} y={1010} scale={0.5} {...look("ahmed3")} coat="#3a6a8a" beard="none" rightArm={c.abs > got ? 80 : 30} mood="worried" />
      <Fig x={1120} y={1012} scale={0.64} {...look("koprulu")} facing={-1} holdR={c.abs > got ? "seal" : "none"} rightArm={c.abs > got ? 120 : osc(s, 2, 50, 70)} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b271: trenches, tunnels, mines
const mines = (c: Ctx) => {
  const s = c.sec;
  const boom = wf(271, "mines");
  const f = Math.max(0, 1 - Math.abs(c.abs - boom - 0.4) / 0.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} pan={[f * 8, 0]} over={<>
      <Chip text="VIENNA · FROM 14 JULY 1683" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1240} y={160} text="TRENCHES · TUNNELS · MINES" o={ramp(c.abs, wf(271, "trenches") - 0.3)} size={30} />
    </>}>
      <Sky id="cxDusk" />
      <CityWall x={1400} y={760} w={1000} h={300} c="#c8b48a" crack={ramp(c.abs, boom + 0.3, 0.6)} seed={11} shake={f * 6} />
      <rect x={-60} y={760} width={2040} height={380} fill="#8a6a48" stroke={INK} strokeWidth={5} />
      <path d="M 120 760 L 120 900 L 1080 900 L 1080 820" fill="none" stroke="#3a2a1a" strokeWidth={34} strokeLinejoin="round" />
      <path d="M 200 760 Q 400 700 600 760" fill="none" stroke="#5a4028" strokeWidth={10} strokeDasharray="20 10" />
      <Fig x={lerp(200, 900, Math.min(1, s / 3))} y={918} scale={0.34} {...look("ghazi")} holdR="pickaxe" rightArm={osc(s, 0.6, 60, 160)} lean={20} />
      {f > 0 && <g opacity={f}><ellipse cx={1150} cy={780} rx={220} ry={100} fill="#ffb02e" /><ellipse cx={1150} cy={760} rx={130} ry={70} fill="#ffe27a" /></g>}
      {c.abs > boom && <Smoke x={1150} y={640} s={1.0} sec={s} />}
      <Fig x={420} y={760} scale={0.42} {...look("janissary")} holdR="musket" rightArm={15} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b272: Starhemberg's garrison
const starhemberg = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<>
      <Tag x={760} y={140} text="COUNT ERNST RUDIGER VON STARHEMBERG" o={ramp(c.abs, wf(272, "Starhemberg") - 0.4)} size={26} />
      <Tag x={760} y={210} text="PERHAPS 15,000 SOLDIERS + ARMED CITIZENS" o={ramp(c.abs, wf(272, "fifteen") - 0.3)} size={24} dark={false} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <Sky id="cxDay" />
      <CityWall x={960} y={900} w={1900} h={320} c="#d8c4a0" gate={false} />
      <Paving y={900} c="#c8b896" />
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={300 + i * 380} y={900 - 322} scale={0.36} {...look(i === 1 ? "viennese" : i === 3 ? "byzFarmer" : "viennese")} holdR="musket" rightArm={osc(s + i, 1.4, 20, 50)} mood="stern" />)}
      <Fig x={680} y={900 - 322} scale={0.42} {...look("viennese")} coat="#2a2a3a" hair="western" hairColor="#5a3a22" beard="moustache" holdR="sword" rightArm={osc(s, 1.6, 90, 130)} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b273–b275: mines, barricades, disease, hunger
const weeks = (c: Ctx) => {
  const s = c.sec;
  const sick = wf(274, "Disease");
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={760} y={130} text="WEEK AFTER WEEK · MINES · CRACKS · NEW BARRICADES" o={ramp(c.abs, c.from + 0.3)} size={24} />
      <Tag x={760} y={195} text="DISEASE · HUNGER · BY SEPTEMBER" o={ramp(c.abs, sick - 0.3)} size={24} dark={false} />
      <Tag x={760} y={260} text="ONE MORE ASSAULT MIGHT HAVE FINISHED IT" o={ramp(c.abs, wf(275, "assault") - 0.5)} size={24} />
    </>}>
      <Sky id="cxSmoke" />
      <CityWall x={960} y={880} w={1900} h={300} c="#b8a888" crack={1} seed={13} />
      <Paving y={880} c="#9a8a6a" />
      <g transform="translate(860 880)">{[0, 1, 2, 3].map((i) => <rect key={i} x={-120 + i * 60} y={-70 - (i % 2) * 30} width={56} height={70} rx={8} fill="#8a5a2a" stroke={INK} strokeWidth={4} />)}</g>
      <Fig x={560} y={1012} scale={0.52} {...look("viennese")} holdR="shovel" rightArm={osc(s, 1, 40, 130)} lean={osc(s, 1, 6, 20)} mood={c.abs > sick ? "worried" : "stern"} />
      {c.abs > sick && <Fig x={1240} y={1015} scale={0.5} {...look("villageMother")} pose="sit" nod={14} leftArm={20} rightArm={20} mood="worried" />}
      <Flames x={1600} y={860} s={0.45} sec={s} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b277: Sobieski (Krakow memorial)
const sobieski = (c: Ctx) => (
  <Photo c={c} img="sobieski.jpg" cap="JAN III SOBIESKI · MEMORIAL IN KRAKOW" sub="Photo: Jakub Hałun, CC BY 4.0" w={680} h={880} x={780} focus={[0.5, 0.6]} zoom={1.2} mood="happy">
    <Tag x={780} y={1050} text="GERMANS · AUSTRIANS · POLES" o={ramp(c.abs, wf(277, "Germans") - 0.3)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b279: the winged hussars charge
const hussars = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[960, 640]} over={<>
      <Chip text="12 SEPTEMBER 1683 · LATE AFTERNOON" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1240} y={160} text="THE POLISH WINGED HUSSARS" o={ramp(c.abs, wf(279, "hussars") - 0.3)} size={30} />
    </>}>
      <Sky id="cxDusk" />
      <Hills y={900} c="#8a9a5a" c2="#7a8a4a" />
      {[0, 1, 2].map((i) => {
        const x = lerp(-300 - i * 300, 900 + i * 360, Math.min(1, s / 3.2));
        return (
          <g key={i}>
            <path d={`M ${x - 30} ${990 + i * 10 - 300} q -40 -120 -10 -230 q 20 110 40 230 Z`} fill="#f2ead2" stroke={INK} strokeWidth={4} />
            <Horse x={x} y={990 + i * 10} s={0.62} c={["#f0ece0", "#3a2a2a", "#8a5a32"][i]} gait={s * 10 + i} cloth={P.crimson} />
            <Fig x={x + 6} y={990 + i * 10 - 155} scale={0.37} {...look("hussar")} pose="sit" holdR="spear" rightArm={60} />
          </g>
        );
      })}
      <g opacity={0.8}>{[0, 1, 2].map((i) => <Fig key={i} x={lerp(1500 + i * 120, 1900 + i * 150, ramp(c.abs, c.from + 2.5, 2))} y={1012} scale={0.44} {...look("janissary")} walk={s * 7} rightArm={120} mood="worried" />)}</g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b280: Altomonte's Battle of Vienna
const altomonte = (c: Ctx) => (
  <Photo c={c} img="vienna1683.jpg" cap="THE BATTLE OF VIENNA, 1683" sub="Martino Altomonte · public domain" w={760} h={880} x={780} focus={[0.5, 0.6]} zoom={1.12} mood="surprised">
    <Tag x={780} y={1050} text="KARA MUSTAFA'S ARMY BROKE AND RAN" o={ramp(c.abs, c.from + 0.3)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b283: the croissant story
const croissant = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Tag x={960} y={150} text="THE CROISSANT STORY" o={ramp(c.abs, wf(283, "croissant") - 0.3)} size={32} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#f2dcb8" />
      <rect x={-60} y={880} width={2040} height={300} fill="#a8703a" stroke={INK} strokeWidth={5} />
      <rect x={600} y={760} width={720} height={120} fill="#7a5232" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((i) => {
        const k = popIn(c.abs, c.from + 0.4 + i * 0.3);
        return k > 0 ? <path key={i} transform={`translate(${680 + i * 140} 740) scale(${k})`} d="M -50 10 Q -40 -40 0 -44 Q 40 -40 50 10 Q 30 -14 0 -16 Q -30 -14 -50 10 Z" fill="#e0a040" stroke={INK} strokeWidth={4} /> : null;
      })}
      <Fig x={480} y={1010} scale={0.6} {...look("viennese")} coat="#fbfaf6" hat="surgcap" holdR="none" rightArm={osc(s, 1.6, 80, 120)} mood="happy" />
      <path d="M 1500 300 a 120 120 0 1 0 90 210 a 95 95 0 1 1 -90 -210 Z" fill={P.crimson} opacity={ramp(c.abs, wf(283, "crescent") - 0.3)} />
    </Stage>
  );
};

export const p10: Shot[] = [
  {
    b: 262,
    kind: "terrain",
    note: "3D map: a red arrow east to Baghdad; BAGHDAD · 1638; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 41.0, lat: 35.5, dist: 1500, pitch: 58 },
      { at: 1, lon: 42.5, lat: 34.5, dist: 1300, pitch: 62 },
    ],
    date: "1638",
    host: "r",
    mood: "happy",
    layers: [
      { route: [[38.0, 37.5], [41.0, 36.0], [44.2, 33.4]], color: P.crimson, dash: false, w: 11, at: 0.05, dur: 1.4 },
      { pin: PL.baghdad, title: "BAGHDAD", sub: "taken back from the Safavids · 1638", t: wf(262, "Baghdad") - 0.2 },
    ],
  },
  { b: 263, kind: "close", note: "Host close-up: AN EMPIRE IN COLLAPSE?", heading: "AN EMPIRE IN COLLAPSE?", mood: "surprised" },
  { b: 264, kind: "card", note: "Host card: ADAPTED — what historians today stress", title: "IT WAS NOT", host: "r", mood: "smug", body: { num: "ADAPTED", caption: "what historians today stress about the Ottomans", still: true } },
  { b: 265, kind: "draw", note: "A young sultan hands the seal of office to old Koprulu Mehmed Pasha; 1656 · KOPRULU MEHMED PASHA · GRAND VIZIER / HE DEMANDED REAL POWER — AND GOT IT; host", draw: koprulu },
  { b: 266, kind: "card", note: "Host card: icons ORDER RESTORED · TREASURY REFILLED · CRETE TAKEN", title: "THE KOPRULU REVIVAL", host: "r", mood: "happy", body: { icons: [["shield", "ORDER RESTORED"], ["coin", "TREASURY REFILLED"], ["ship", "CRETE TAKEN"]] } },
  {
    b: 267,
    kind: "terrain",
    note: "3D map: the empire at its widest in the 1680s in red; a pulse on Vienna; STRONG AGAIN; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 25.0, lat: 38.0, dist: 3300, pitch: 58 },
      { at: 1, lon: 21.0, lat: 42.0, dist: 2700, pitch: 60 },
    ],
    date: "1680s",
    host: "r",
    mood: "happy",
    layers: [
      { region: "e1683", fill: "rgba(220,59,51,0.45)", at: 0 },
      { pulse: PL.vienna, color: P.gold, t: wf(268, "city") - 0.3 },
      { city: PL.vienna, text: "VIENNA", t: wf(268, "city") - 0.3 },
      { label: [33.0, 39.0], text: "STRONG AGAIN", size: 46, t: wf(267, "strong") - 0.2 },
    ],
  },
  { b: 269, kind: "draw", note: "Archive: portrait of Grand Vizier Kara Mustafa Pasha (PD), framed; host; SUMMER 1683 · ON TO VIENNA", draw: (c: Ctx) => (
    <Photo c={c} img="kara_mustafa.jpg" cap="GRAND VIZIER KARA MUSTAFA PASHA" sub="Unidentified painter · Commons, public domain" w={680} h={880} x={780} focus={[0.5, 0.4]} zoom={1.12} mood="surprised">
      <Tag x={780} y={1050} text="SUMMER 1683 · ON TO VIENNA" o={ramp(c.abs, wf(269, "Vienna") - 0.3)} size={26} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  {
    b: 270,
    kind: "terrain",
    note: "3D map: Vienna pinned; red arrows close around it; 14 JULY 1683; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 17.5, lat: 47.6, dist: 850, pitch: 60 },
      { at: 1, lon: 16.6, lat: 48.1, dist: 760, pitch: 62 },
    ],
    date: "14 JULY 1683",
    host: "r",
    mood: "surprised",
    layers: [
      { route: [[19.04, 47.5], [17.8, 47.9], [16.5, 48.18]], color: P.crimson, dash: false, w: 11, at: 0.05, dur: 1.2 },
      { pin: PL.vienna, title: "VIENNA", sub: "the siege begins · 14 July 1683", t: wf(270, "siege") - 0.4 },
    ],
  },
  { b: 271, kind: "draw", note: "Siege works: a zigzag trench and a tunnel under the wall; a miner digs; a mine flashes and the wall cracks; TRENCHES · TUNNELS · MINES", draw: mines },
  { b: 272, kind: "draw", note: "Vienna's walls: defenders with muskets along the top, Count Starhemberg waving his sword; COUNT ERNST RUDIGER VON STARHEMBERG / PERHAPS 15,000 SOLDIERS + ARMED CITIZENS; host", draw: starhemberg },
  { b: 273, kind: "draw", note: "Smoke sky: the cracked wall, new barricades of barrels; a defender shovels; a sick woman sits; WEEK AFTER WEEK… / DISEASE · HUNGER · BY SEPTEMBER / ONE MORE ASSAULT MIGHT HAVE FINISHED IT", draw: weeks },
  { b: 276, kind: "close", note: "Host close-up: BUT VIENNA WAS NOT ALONE", heading: "BUT VIENNA WAS NOT ALONE", mood: "happy" },
  { b: 277, kind: "draw", note: "Archive: the Sobieski memorial relief in Krakow (CC BY), framed; host; GERMANS · AUSTRIANS · POLES", draw: sobieski, sfx: [[0.02, "archive"]] },
  {
    b: 278,
    kind: "terrain",
    note: "3D map: the Kahlenberg hills above Vienna; a gold arrow sweeps down onto the Ottoman camp; 12 SEPTEMBER 1683; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 16.6, lat: 48.0, dist: 700, pitch: 60 },
      { at: 1, lon: 16.45, lat: 48.2, dist: 620, pitch: 62 },
    ],
    date: "12 SEPTEMBER 1683",
    host: "r",
    mood: "surprised",
    layers: [
      { city: PL.vienna, text: "VIENNA", dy: 46, at: 0.05 },
      { label: [15.9, 48.75], text: "KAHLENBERG", size: 34, small: true, t: wf(278, "Kahlenberg") - 0.3 },
      { route: [[16.25, 48.45], [16.32, 48.32], [16.4, 48.2]], color: P.gold, dash: false, w: 11, t: wf(278, "came") - 0.2, dur: 1.2 },
    ],
  },
  { b: 279, kind: "draw", note: "Late afternoon: three winged hussars charge across the field with lances, feather wings on their backs; Janissaries flee; THE POLISH WINGED HUSSARS", draw: hussars },
  { b: 280, kind: "draw", note: "Archive: Martino Altomonte's Battle of Vienna (PD), framed; host; KARA MUSTAFA'S ARMY BROKE AND RAN", draw: altomonte, sfx: [[0.02, "archive"]] },
  { b: 281, kind: "text", note: "Text card (grave): Belgrade, Christmas Day 1683 — Kara Mustafa executed, strangled with a silk cord", lines: ["Belgrade, Christmas Day 1683", "Kara Mustafa was executed by order of the sultan, strangled with a silk cord."] },
  { b: 283, kind: "draw", note: "A Viennese bakery: crescent pastries pop onto the counter; a baker smiles; a red crescent appears; THE CROISSANT STORY", draw: croissant },
  { b: 284, kind: "close", note: "Host close-up (wry): A LOVELY STORY · ALMOST CERTAINLY MADE UP", heading: "ALMOST CERTAINLY MADE UP", mood: "smug" },
  { b: 286, kind: "close", note: "Host close-up: WHAT IS REAL…", heading: "WHAT IS REAL…", mood: "grumpy" },
  {
    b: 287,
    kind: "terrain",
    note: "3D map: blue Holy League arrows push down the Danube toward Buda; the 1683 Ottoman lands in red; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 18.5, lat: 46.8, dist: 1100, pitch: 58 },
      { at: 1, lon: 19.5, lat: 46.2, dist: 1000, pitch: 62 },
    ],
    date: "1684 →",
    host: "r",
    mood: "grumpy",
    layers: [
      { route: [[16.4, 48.2], [17.9, 47.8], [19.0, 47.55]], color: "#4a8ae0", dash: false, w: 11, at: 0.05, dur: 1.4 },
      { route: [[19.05, 47.4], [19.0, 46.4], [19.6, 45.4]], color: "#4a8ae0", dash: false, w: 11, at: 0.35, dur: 1.4 },
      { label: [16.8, 47.0], text: "THE HOLY LEAGUE", size: 36, t: wf(287, "Holy") - 0.2 },
      { city: PL.buda, text: "BUDA", at: 0.2 },
    ],
  },
  { b: 288, kind: "draw", note: "Archive: engraving of the conference room at Karlowitz, 1699 (PD), framed; host; BUDA FALLS 1686 · KARLOWITZ 1699", draw: (c: Ctx) => (
    <Photo c={c} img="karlowitz.jpg" cap="THE PEACE TALKS AT KARLOWITZ, 1699" sub="Contemporary engraving · Commons, public domain" w={1000} h={680} x={800} focus={[0.5, 0.5]} zoom={1.1} mood="grumpy">
      <Tag x={800} y={1046} text="BUDA FELL 1686 · KARLOWITZ 1699" o={ramp(c.abs, c.from + 0.3)} size={26} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
];
