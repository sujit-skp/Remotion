// Part 15 (35:00–37:30) = chapter 9 "The Shockwave": Potemkin, Sasebo, the Treaty of Portsmouth, the riot in Tokyo, the
// October strike, the admirals on trial (b356–b385).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { Deck, F, INK, Merchant, PeaceRoom, PeaceTable, Photo, Rail, Sea, SeaFront, SeaSky, Stage, Tag, Tags, Warship, lerp, osc, ramp, wf } from "../draw";
import { PalaceRoom, Train } from "../sets2";
import { Factory } from "../sets4";
import { Bandage } from "../sets6";
import { Bed, Court, CourtDesk, Dock, Fire, Medal, PoliceBox, RailYard, TokyoStreet, Ward } from "../sets7";

const photo = (img: string, cap: string, sub: string, w: number, h: number, o: { x?: number; mood?: "grumpy" | "surprised" | "smug" | "happy"; focus?: [number, number]; zoom?: number; tags?: (c: Ctx) => React.ReactNode } = {}) => (c: Ctx) => (
  <Photo c={c} img={img} cap={cap} sub={sub} w={w} h={h} x={o.x ?? 760} focus={o.focus ?? [0.5, 0.5]} zoom={o.zoom ?? 1.06} mood={o.mood ?? "smug"}>{o.tags?.(c)}</Photo>
);

const telegram = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[900, 640]} over={<Tag x={960} y={120} text="AN EMPIRE ALREADY SHAKING" o={ramp(c.abs, wf(358, "already") - 0.2)} size={38} />}>
    <PalaceRoom sec={c.sec} snow={false} />
    <F k="nicholas" x={760} y={930} s={1.25} mood="worried" rightArm={osc(c.sec, 2.4, 66, 82)} nod={osc(c.sec, 2.4, 4, 12)} />
    <F k="guard" x={1330} y={930} s={1.1} facing={-1} holdR="none" mood="worried" rightArm={osc(c.sec, 1.8, 20, 60)} lean={8} />
  </Stage>
);
const mutiny = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Tags c={c} t={[[960, 120, "THE BATTLESHIP POTEMKIN · BLACK SEA", c.from + 0.5, 36], [960, 205, "MUTINY", wf(359, "mutinied") - 0.1, 44]]} />}>
    <SeaSky mood="day" hy={600} /><SeaFront mood="day" y0={680} sec={c.sec} rows={3} /><Rail /><Deck y={860} />
    {[360, 620, 880].map((x, i) => <F key={x} k="mutineer" x={x + 10 * Math.sin(c.sec * 2 + i)} y={1040 - (i % 2) * 18} s={1.05} beard={i === 1 ? "none" : "moustache"} holdR={i === 1 ? "none" : "rifle"} leftArm={osc(c.sec, 0.8 + i * 0.1, 110, 160, i)} rightArm={i === 1 ? osc(c.sec, 0.7, 100, 150) : 60} />)}
    <F k="folk" x={1330 + 40 * ramp(c.abs, wf(359, "mutinied"), 1)} y={1040} s={1.08} facing={-1} beardColor="#6a4a2a" holdR="none" mood="surprised" leftArm={150} rightArm={150} lean={-8} />
    <F k="rozh" x={1690} y={1040} s={1.02} facing={-1} beard="moustache" glass={undefined} mood="worried" leftArm={osc(c.sec, 0.9, 130, 155)} rightArm={osc(c.sec, 0.9, 155, 130)} />
  </Stage>
);
const redFlag = (c: Ctx) => (
  <Sea c={c} mood="day" hy={560} y0={905} z1={1.05} over={<Tag x={960} y={120} text="TO SEA UNDER A RED FLAG" o={ramp(c.abs, wf(359, "red") - 0.2)} size={40} />}>
    <Warship x={860 + c.sec * 22} y={870} s={1.1} kind="oslyabya" flag="red" sec={c.sec} smoke={1.2} />
  </Sea>
);
const strikes = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.03} over={<Tag x={960} y={130} text="STRIKES" o={ramp(c.abs, c.from + 0.2)} size={46} />}>
    <Factory y={860} /><rect x={-60} y={860} width={2040} height={340} fill="#b8a27a" stroke={INK} strokeWidth={5} />
    {[420, 740, 1060, 1380].map((x, i) => <F key={x} k="worker" x={x} y={1040} s={1.02} coat={["#5a4a3a", "#3a4a5a", "#6a3a34", "#4a5a3a"][i]} beard={i % 2 ? "none" : "captain"} holdR={i === 1 ? "flag" : "none"} mood="angry" facing={i > 1 ? -1 : 1} rightArm={osc(c.sec, 0.7 + i * 0.07, 100, 155, i)} leftArm={20} />)}
  </Stage>
);
const sasebo = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tags c={c} t={[[960, 78, "NAVAL HOSPITAL, SASEBO", wf(362, "naval") - 0.2, 36], [640, 1035, "COURTESY AND RESPECT", wf(362, "courtesy") - 0.2, 38]]} />}>
    <Ward /><Bed x={330} y={800} />
    <g transform={`rotate(-90 860 780) translate(0 ${osc(c.sec, 2.8, 0, 3)})`}><F k="rozh" x={860} y={780} s={0.98} outfit="gown" coat="#e8eef2" trim="#a9c0cc" boards={undefined} hat="none" glass={undefined} mood="calm" leftArm={10} rightArm={12} /><Bandage x={860} y={780} s={0.98} /></g>
    <path d="M 640 800 L 640 716 Q 780 690 1088 712 L 1088 850 L 640 850 Z" fill="#4a78c0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <F k="togo" x={1335} y={1000} s={1.18} facing={-1} hat="none" hair="parted" hairColor="#5a544e" holdL="none" glass={undefined} mood="calm" lean={osc(c.sec, 3.2, 2, 16)} rightArm={osc(c.sec, 3.2, 30, 60)} />
    <F k="narukawa" x={1670} y={1000} s={1.05} facing={-1} glass={undefined} mood="calm" nod={osc(c.sec, 2.8, 0, 10)} />
  </Stage>
);
const cheer = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={120} text="THE GREATEST SEA BATTLE SINCE TRAFALGAR" o={ramp(c.abs, wf(363, "greatest") - 0.2)} size={34} />}>
    <TokyoStreet sec={c.sec} />
    {[300, 610, 930, 1260, 1590].map((x, i) => (i % 2
      ? <F key={x} k="wife" x={x} y={1040} s={0.98} outfit="gown" coat={i === 1 ? "#c8506a" : "#5a78b8"} trim="#f7eeda" hairColor="#1f1a17" holdR="flagJP" mood="happy" rightArm={osc(c.sec, 0.7, 110, 145, i)} leftArm={osc(c.sec, 0.9, 30, 70)} />
      : <F key={x} k="komura" x={x} y={1040 - i * 3} s={1} outfit="gown" coat={["#3a4a5a", "", "#4a6a4a", "", "#6a4a3a"][i]} beard="none" holdR={i === 2 ? "none" : "flagJP"} mood="happy" rightArm={osc(c.sec, 0.6, 110, 150, i)} leftArm={i === 2 ? osc(c.sec, 0.6, 150, 110) : 20} />))}
  </Stage>
);
const wittePier = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Tag x={960} y={120} text="SERGEI WITTE" o={ramp(c.abs, wf(367, "Witte") - 0.2)} size={44} />}>
    <SeaSky mood="day" hy={600} /><Merchant x={1330} y={770} s={0.9} kind="liner" flag="de" sec={c.sec} /><SeaFront mood="day" y0={790} sec={c.sec} rows={2} /><Deck y={880} c="#b89a70" />
    <F k="witte" x={lerp(360, 640, c.t)} y={1045} s={1.28} walk={c.sec * 6} rightArm={36} leftArm={osc(c.sec, 0.9, 10, 40)} />
    <F k="ballin" x={1420} y={1040} s={1.05} facing={-1} coat="#5a4a3a" hatColor="#5a4a3a" holdR="clipboard" mood="happy" rightArm={osc(c.sec, 0.5, 60, 74)} />
  </Stage>
);
const press = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Tag x={960} y={120} text="HE WINS OVER THE AMERICAN PRESS" o={ramp(c.abs, wf(369, "American") - 0.4)} size={36} />}>
    <PeaceRoom />
    <F k="witte" x={620} y={1040} s={1.3} mood="smug" holdR="none" rightArm={osc(c.sec, 1.2, 60, 110)} leftArm={osc(c.sec, 1.6, 20, 50)} />
    {[1080, 1350, 1620].map((x, i) => <F key={x} k="ballin" x={x} y={1040} s={1.02} facing={-1} coat={["#4a5a7a", "#6a4a3a", "#4a6a5a"][i]} hatColor={["#4a5a7a", "#6a4a3a", "#4a6a5a"][i]} beard={i === 1 ? "moustache" : "none"} holdR="clipboard" mood={i === 2 ? "surprised" : "happy"} rightArm={osc(c.sec, 0.45 + i * 0.05, 58, 74, i)} />)}
  </Stage>
);
const table = (signed: boolean) => (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={signed
    ? <Tags c={c} t={[[960, 110, "THE TREATY OF PORTSMOUTH", wf(370, "Treaty") - 0.2, 42], [960, 1010, "5 SEPTEMBER 1905", c.from + 0.3, 36]]} />
    : <Tag x={960} y={110} text="NOT A SINGLE ROUBLE" o={ramp(c.abs, wf(369, "single") - 0.2)} size={46} />}>
    <PeaceRoom />
    <F k="witte" x={640} y={990} s={1.25} holdR={signed ? "pen" : "none"} mood={signed ? "calm" : "stern"} rightArm={signed ? 62 + 5 * Math.sin(c.sec * 6) : osc(c.sec, 1, 80, 120)} nod={signed ? 10 : osc(c.sec, 0.9, -6, 6)} />
    <F k="komura" x={1300} y={990} s={1.12} facing={-1} holdR={signed ? "pen" : "papers"} mood="stern" rightArm={signed ? 62 + 5 * Math.sin(c.sec * 5 + 1) : osc(c.sec, 1.8, 50, 66)} nod={signed ? 10 : 2} />
    <PeaceTable signed={signed} />
  </Stage>
);
const riot = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 660]} over={<Tags c={c} t={[[960, 110, "NO MONEY FROM RUSSIA", wf(372, "money") - 0.2, 38], [960, 195, "RIOT IN TOKYO", wf(372, "rioted") - 0.3, 42]]} />}>
    <TokyoStreet night lanterns={false} sec={c.sec} />
    <PoliceBox x={1330} y={900} s={1.1} /><Fire x={1290} y={900} s={0.9} sec={c.sec} /><Fire x={1390} y={905} s={0.7} sec={c.sec + 1} /><Fire x={1335} y={600} s={0.8} sec={c.sec + 2} />
    {[260, 520, 790, 1050, 1640].map((x, i) => <F key={x} k="komura" x={x + 8 * Math.sin(c.sec * 3 + i)} y={1045 - (i % 2) * 22} s={1} outfit="gown" coat={["#3a4a5a", "#6a3a34", "#4a5a3a", "#5a4a6a", "#7a5a3a"][i]} beard="none" facing={i === 4 ? -1 : 1} holdR={i % 2 ? "none" : "torch"} mood="angry" rightArm={osc(c.sec, 0.7, 105, 150, i)} leftArm={osc(c.sec, 0.8, 100, 145, i)} />)}
  </Stage>
);
const martial = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.03} focus={[960, 660]} over={<Tag x={960} y={120} text="MARTIAL LAW" o={ramp(c.abs, c.from + 0.1)} size={46} />}>
    <TokyoStreet night lanterns={false} sec={c.sec} />
    {[0, 1, 2, 3, 4].map((i) => <F key={i} k="jpSoldier" x={250 + i * 300 + c.sec * 60} y={1040} s={1.02} walk={c.sec * 6 + (i % 2) * 3} />)}
  </Stage>
);
const nobel = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={120} text="THE NOBEL PEACE PRIZE" o={ramp(c.abs, wf(374, "Nobel") - 0.2)} size={42} />}>
    <PeaceRoom /><F k="roosevelt" x={680} y={1040} s={1.35} rightArm={osc(c.sec, 1.4, 84, 100)} leftArm={osc(c.sec, 1, 20, 60)} />
    <Medal x={1260} y={600} r={190} sec={c.sec} />
  </Stage>
);
const yard = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[900, 640]} over={<Tag x={960} y={120} text="OCTOBER 1905: GENERAL STRIKE" o={ramp(c.abs, wf(377, "general") - 0.4)} size={40} />}>
    <RailYard y={800} /><Train x={880} y={804} s={0.86} sec={0} n={2} />
    {[320, 640, 1230, 1560].map((x, i) => <F key={x} k="worker" x={x} y={1040} s={1.05} coat={["#5a4a3a", "#3a4a5a", "#6a3a34", "#4a5a3a"][i]} beard={i % 2 ? "none" : "captain"} holdR={i === 2 ? "newspaper" : "none"} mood={i % 2 ? "angry" : "stern"} facing={i > 1 ? -1 : 1} rightArm={i === 2 ? 60 : osc(c.sec, 0.9 + i * 0.1, 90, 140, i)} leftArm={24} />)}
  </Stage>
);
const manifesto = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[860, 640]} over={<Tag x={960} y={1025} text="THE OCTOBER MANIFESTO" o={ramp(c.abs, wf(378, "October") - 0.2)} size={42} />}>
    <PalaceRoom sec={c.sec} />
    <F k="nicholas" x={860} y={930} s={1.3} mood="worried" hat="none" holdR="pen" rightArm={62 + 5 * Math.sin(c.sec * 6)} nod={12} />
    <F k="witte" x={1390} y={930} s={1.2} facing={-1} mood="stern" rightArm={osc(c.sec, 1.8, 50, 80)} />
    <g stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M 560 790 L 1180 790 L 1220 850 L 520 850 Z" fill="#a8733f" /><rect x={540} y={850} width={660} height={110} fill="#7a4c2a" /><path d="M 850 838 L 862 802 L 1010 802 L 1020 838 Z" fill="#fbfaf6" strokeWidth={3} /></g>
  </Stage>
);
const trial = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tags c={c} t={[[960, 110, "THE ADMIRALS ON TRIAL", wf(381, "admirals") - 0.2, 38], [960, 195, "ROZHESTVENSKY: ACQUITTED", wf(382, "acquitted") - 0.3, 40]]} />}>
    <Court />
    {[720, 970, 1220].map((x, i) => <F key={x} k={i === 1 ? "makarov" : "vitgeft"} x={x} y={830} s={0.98} hat="none" hair={i === 0 ? "parted" : "none"} hairColor="#8a8078" beard={i === 2 ? "moustache" : "captain"} beardColor={["#8a8078", "#d8d2c6", "#6a5a4a"][i]} holdR="none" mood="stern" rightArm={i === 1 ? osc(c.sec, 1.6, 40, 80) : 46} leftArm={20} nod={osc(c.sec, 2 + i * 0.4, -3, 7)} />)}
    <CourtDesk />
    <F k="rozh" x={420} y={1040} s={1.18} hat="none" glass={undefined} mood="stern" rightArm={osc(c.sec, 2.2, 24, 70)} /><Dock x={420} y={1050} />
    <F k="guard" x={1610} y={1040} s={1.08} facing={-1} nod={osc(c.sec, 2.6, 0, 6)} />
  </Stage>
);

export const p15: Shot[] = [
  { b: 356, kind: "card", note: "Host card: JAPAN 3 torpedo boats, 117 men / RUSSIA a navy", title: "THE PRICE OF TSUSHIMA", host: "r", mood: "surprised", body: { vs: [{ h: "JAPAN LOST", lines: ["3 torpedo boats", "117 men"], c: P.royal }, { h: "RUSSIA LOST", lines: ["a navy"], c: P.crimson }] } },
  { b: 358, kind: "draw", note: "Nicholas II reads the telegram in the Winter Palace; AN EMPIRE ALREADY SHAKING", draw: telegram },
  { b: 359, kind: "draw", note: "Mutiny on the battleship Potemkin, June 1905", draw: mutiny },
  { b: 359, at: wf(359, "took") - 0.4, kind: "draw", note: "Potemkin puts to sea under a red flag", draw: redFlag, sfx: [[0.1, "horn"]] },
  {
    b: 360, kind: "terrain", map: "ot-med", note: "3D map: Potemkin's eleven days in the Black Sea; host",
    cam: [{ at: 0, lon: 32.6, lat: 44.6, dist: 1150, pitch: 62 }, { at: 1, lon: 32.0, lat: 44.4, dist: 1050, pitch: 60 }], date: "June – July 1905", host: "r", mood: "surprised",
    layers: [{ label: [34.4, 43.2], text: "BLACK SEA", at: 0.03 }, { city: PL.odessa, text: "ODESSA", at: 0.05 }, { route: [[31.6, 46.0], [30.9, 46.2], [30.3, 45.2], [29.0, 44.15], [31.6, 43.9], [34.2, 44.2], [35.6, 44.9], [34.0, 43.9], [31.2, 43.7], [28.95, 44.1]], color: P.crimson, at: 0.08, dur: 2.8 }],
  },
  { b: 360, at: wf(360, "until") - 0.4, kind: "draw", note: "Archive: the Potemkin's crew ashore in Constanța (public domain); host", draw: photo("potemkin_crew.jpg", "THE CREW ASHORE IN CONSTANȚA", "Romania, 1905 · public domain", 1080, 800), sfx: [[0.02, "archive"]] },
  { b: 361, kind: "draw", note: "Workers on strike in front of a dead factory; STRIKES", draw: strikes },
  { b: 362, kind: "draw", note: "Togo bows at the bedside of the bandaged Rozhestvensky; NAVAL HOSPITAL, SASEBO / COURTESY AND RESPECT", draw: sasebo },
  { b: 363, kind: "draw", note: "A Tokyo street celebrates with flags and lanterns", draw: cheer, sfx: [[0.3, "pin"]] },
  { b: 364, kind: "card", note: "Host card: JAPAN, SUMMER 1905 — money and men close to exhausted", title: "JAPAN, AFTER 18 MONTHS OF WAR", host: "r", mood: "grumpy", body: { list: ["money: nearly gone", "men: nearly gone"] } },
  { b: 365, kind: "close", note: "Host close-up: READY TO TALK", heading: "BOTH SIDES: READY TO TALK", mood: "smug" },
  { b: 366, kind: "draw", note: "Archive: Theodore Roosevelt, engraving by S. L. Smith (Library of Congress, public domain); host", draw: photo("roosevelt.jpg", "PRESIDENT THEODORE ROOSEVELT", "engraving, S. L. Smith · Library of Congress", 630, 820, { mood: "happy", focus: [0.5, 0.4] }), sfx: [[0.02, "archive"]] },
  { b: 367, kind: "draw", note: "Sergei Witte lands from a German liner, a reporter waits", draw: wittePier, sfx: [[0.1, "horn"]] },
  { b: 368, kind: "draw", note: "Archive: Komura Jutaro, 1905 (public domain); host", draw: photo("komura.jpg", "KOMURA JUTARO, FOREIGN MINISTER", "1905 · public domain", 630, 820, { focus: [0.5, 0.3] }), sfx: [[0.02, "archive"]] },
  { b: 369, kind: "draw", note: "Witte charms American reporters", draw: press },
  { b: 369, at: wf(369, "held") - 0.4, kind: "draw", note: "Across the table from Komura, Witte refuses to pay; NOT A SINGLE ROUBLE", draw: table(false) },
  { b: 370, kind: "draw", note: "Both delegates sign; 5 SEPTEMBER 1905 / THE TREATY OF PORTSMOUTH", draw: table(true), sfx: [[0.3, "pin"]] },
  {
    b: 371, kind: "terrain", map: "bf-east", note: "3D map: what Japan gained — Port Arthur's lease, southern Sakhalin, a free hand in Korea; host",
    cam: [{ at: 0, lon: 130.6, lat: 40.9, dist: 2090, pitch: 74 }, { at: 1, lon: 130.6, lat: 41.0, dist: 2040, pitch: 74 }], date: "September 1905", host: "r", mood: "surprised",
    layers: [{ pin: PL.portarthur, title: "PORT ARTHUR", sub: "the lease", t: wf(371, "lease") }, { pin: [142.6, 47.0], title: "SAKHALIN", sub: "the southern half", t: wf(371, "southern") }, { pin: [127.6, 37.2], title: "KOREA", sub: "a free hand", t: wf(371, "free") }],
  },
  { b: 372, kind: "draw", note: "Night riot in Tokyo: a police box burns, the crowd carries torches", draw: riot, sfx: [[0.35, "coal"]] },
  { b: 373, kind: "draw", note: "Soldiers march through the street; MARTIAL LAW", draw: martial },
  { b: 374, kind: "draw", note: "Roosevelt beside the Nobel Peace Prize medal (1906)", draw: nobel, sfx: [[0.3, "pin"]] },
  { b: 375, kind: "close", note: "Host close-up: FOR KOREA: A SENTENCE", heading: "FOR KOREA: A SENTENCE", mood: "grumpy" },
  { b: 376, kind: "card", note: "Host card, timeline: 1905 protectorate, 1910 annexed", title: "KOREA", host: "r", mood: "grumpy", body: { timeline: [["1905", "a Japanese\nprotectorate"], ["1910", "annexed\noutright"]] } },
  { b: 377, kind: "draw", note: "A train stands still, railwaymen on strike; OCTOBER 1905: GENERAL STRIKE", draw: yard },
  { b: 378, kind: "draw", note: "Nicholas II signs, Witte stands by; THE OCTOBER MANIFESTO", draw: manifesto },
  { b: 378, at: wf(378, "promising") - 0.4, kind: "draw", note: "Painting: Ilya Repin, 17 October 1905 (sketch, 1906, public domain); host", draw: photo("october.jpg", "“17 OCTOBER 1905”", "Ilya Repin, sketch, 1906 · public domain", 1140, 778, { mood: "happy" }), sfx: [[0.02, "archive"]] },
  { b: 379, kind: "close", note: "Host close-up: THE FIRST GREAT CRACK", heading: "THE FIRST GREAT CRACK", mood: "surprised" },
  { b: 381, kind: "draw", note: "The court: Rozhestvensky before the judges; ACQUITTED", draw: trial },
  { b: 383, kind: "draw", note: "Archive: the trial of Admiral Nebogatov, press drawing (public domain); DEATH, COMMUTED TO PRISON; host", draw: photo("nebogatov_trial.jpg", "NEBOGATOV ON TRIAL", "press drawing · public domain", 610, 820, { x: 560, mood: "surprised", tags: (c) => <Tags c={c} t={[[1290, 330, "SENTENCED TO DEATH", wf(383, "sentenced"), 36], [1290, 420, "COMMUTED TO PRISON", wf(383, "commuted") - 0.1, 36]]} /> }), sfx: [[0.02, "archive"]] },
  { b: 384, kind: "draw", note: "Archive: Rozhestvensky (public domain); DIED 1909; host", draw: photo("rozhestvensky.jpg", "ZINOVY ROZHESTVENSKY", "public domain", 638, 820, { x: 560, mood: "grumpy", focus: [0.5, 0.25], tags: (c) => <Tags c={c} t={[[1290, 380, "DIED IN 1909", wf(384, "died") - 0.1, 42]]} /> }), sfx: [[0.02, "archive"]] },
  { b: 385, kind: "close", note: "Host close-up: THE WORLD DRAWS ITS LESSONS", heading: "THE WORLD DRAWS ITS LESSONS", mood: "smug" },
];
