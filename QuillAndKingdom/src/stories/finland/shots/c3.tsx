// Chapter 3 "The Shopping List" (3:54–6:12, b46–b73).
import type { Ctx, LL, Shot } from "../../../kit/film";
import { DEMAND, FI, GOLD, MLINE, PL, SU, city, name, reg, sreg } from "../kit";
import { Big, Cabinet, Chip, Country, F, Fir, Gun, INK, Narrator, P, Panel, Photo, S, Scale, Snow, Stage, Station, TITLE, Tag, Talk, lerp, osc, ramp, wf } from "../draw";

const callup = (c: Ctx) => <Photo c={c} n="reservists1939.jpg" cap="A CALL-UP ORDER, HELSINKI, DECEMBER 1939" sub="in October, the first call-ups were still named extra training" w={1240} h={840} x={740} focus={[0.55, 0.4]} zoom={1.14} mood="smug" />;
const train = (c: Ctx) => {
  const st = Math.min(1, c.sec / 3.4);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[860, 640]} over={<><Tag x={480} y={92} text="AGED 68" o={ramp(c.abs, wf(48, "sixty") - 0.2)} size={44} /><Tag x={1330} y={92} text="ALLOWED TO AGREE TO: VERY LITTLE" o={ramp(c.abs, wf(48, "very") - 0.3)} size={34} /></>}>
      <Station sec={c.sec} /><F k="paasikivi" x={lerp(330, 860, st)} y={1056} s={1.4} walk={st < 1 ? c.sec * 7 : undefined} rightArm={osc(c.sec, 1.4, 14, 22)} /><F k="javelin" x={210} y={1050} s={1.24} coat="#5a4a3a" rightArm={osc(c.sec, 0.7, 120, 155)} /><F k="passenger" x={1560} y={1056} s={1.24} facing={-1} coat="#3f6a8a" rightArm={osc(c.sec, 0.8, 110, 150)} mood="worried" />
    </Stage>
  );
};
const list = (c: Ctx) => {
  const k = ramp(c.abs, wf(49, "then") - 0.1, 0.9);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[1080, 600]} over={<Tag x={960} y={82} text={k > 0.2 ? "AND THEN CAME THE LIST" : "STALIN, IN PERSON"} o={ramp(c.abs, wf(49, "Stalin") - 0.2)} size={42} />}>
      <Talk front={k > 0 && <g {...S}><path d={`M 1010 600 H 1230 V ${600 + 460 * k} H 1010 Z`} fill={P.cream} /><rect x={994} y={586} width={252} height={26} rx={13} fill="#8a5a2b" /><rect x={994} y={588 + 460 * k} width={252} height={26} rx={13} fill="#8a5a2b" />{["BORDER", "FORTS", "ISLANDS", "HANKO"].map((t, i) => 690 + i * 96 < 600 + 460 * k && <text key={t} x={1120} y={682 + i * 96} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK} stroke="none">{`${i + 1}. ${t}`}</text>)}</g>}>
        <F k="paasikivi" x={420} y={1010} s={1.42} holdR="none" rightArm={osc(c.sec, 1.5, 40, 66)} mood={k > 0.3 ? "surprised" : "stern"} /><F k="stalin" x={1430} y={1010} s={1.46} facing={-1} rightArm={osc(c.sec, 1.4, 84, 96)} mood="smug" />
      </Talk>
    </Stage>
  );
};
const weigh = (c: Ctx) => {
  const g = ramp(c.abs, wf(53, "ground") - 0.4, 1), t = lerp(9, -8, g);
  const a = (t * Math.PI) / 180, L = [960 - 312 * Math.cos(a), 692 + 312 * Math.sin(a)], Rr = [960 + 312 * Math.cos(a), 692 - 312 * Math.sin(a)];
  const e = ramp(c.abs, wf(54, "empty") - 0.2), f = ramp(c.abs, wf(54, "forts") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<><Tag x={430} y={140} text={e > 0 ? "AN EMPTY FOREST" : "TWICE AS MUCH LAND"} o={1 - ramp(c.abs, wf(54, "empty") - 0.6, 0.3) + e} size={38} /><Tag x={1420} y={140} text={f > 0 ? "THE FRONT DOOR" : "THE LAND HE WANTED"} o={1 - ramp(c.abs, wf(54, "forts") - 0.6, 0.3) + f} size={38} /><Narrator c={c} mood="smug" scale={0.5} /></>}>
      <Panel c="#3f6a8a" c2="#4a7898" dado="#2f5068" floor="#a8693c" /><Scale x={960} y={1040} s={1.2} tilt={-t} l="ON OFFER" r="GIVEN UP" />
      <g transform={`translate(${L[0]} ${L[1]})`}>{[-86, -28, 34, 92].map((x, i) => <Fir key={x} x={x} y={2 - 6 * (i % 2)} s={0.62} />)}</g>
      <g transform={`translate(${Rr[0]} ${Rr[1]})`} {...S}><path d="M -110 0 L -92 -84 Q 0 -124 92 -84 L 110 0 Z" fill="#9aa3ad" /><rect x={-58} y={-58} width={116} height={20} fill={INK} /><path d="M 0 -50 L 60 -62" strokeWidth={9} /></g>
    </Stage>
  );
};
const argue = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<><Chip text="HELSINKI · OCTOBER 1939" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1330} y={82} text="MANNERHEIM: TAKE THE DEAL" o={ramp(c.abs, wf(56, "take") - 0.2)} size={38} /></>}>
    <Cabinet><F k="mannerheim" x={960} y={1015} s={1.4} rightArm={osc(c.sec, 1.1, 60, 104)} /><F k="erkko" x={400} y={1015} s={1.32} rightArm={osc(c.sec, 1.6, 30, 60)} mood="smug" /><F k="tanner" x={1520} y={1015} s={1.32} facing={-1} rightArm={osc(c.sec, 1.4, 56, 80)} mood="worried" /></Cabinet>
  </Stage>
);
/* rendered in Part 2 with a still camera: never give it a zoom */
const bluff = (c: Ctx) => {
  const q = c.abs > wf(58, "others") - 0.2;
  return (
    <Stage c={c} z0={1} z1={1} focus={[960, 620]} over={<><Tag x={420} y={92} text="PAASIKIVI: YES" o={ramp(c.abs, wf(57, "Paasikivi") - 0.1) * (1 - ramp(c.abs, wf(58, "And") - 0.2, 0.3))} size={38} /><Tag x={1380} y={92} text="FOREIGN MINISTER: IT’S A BLUFF" o={ramp(c.abs, wf(57, "foreign") - 0.1) * (1 - ramp(c.abs, wf(58, "And") - 0.2, 0.3))} size={36} /></>}>
      <Cabinet><F k="paasikivi" x={420} y={1015} s={1.42} holdR="papers" rightArm={osc(c.sec, 1.5, 54, 84)} nod={osc(c.sec, 1, 0, 8)} /><F k="erkko" x={1500} y={1015} s={1.42} facing={-1} rightArm={osc(c.sec, 0.9, 96, 140)} mood="smug" />{q && <g opacity={ramp(c.abs, wf(58, "others") - 0.2)}><F k="editor" x={960} y={1015} s={1.36} holdR="none" rightArm={osc(c.sec, 1.2, 60, 96)} mood="worried" /></g>}</Cabinet>
      <Big c={c} x={960} y={260} at={wf(58, "what") - 0.2} text="AND NEXT?" sub="IF WE GIVE HIM THIS" size={128} />
    </Stage>
  );
};
const haggle = (c: Ctx) => {
  const a = 0.12 + 0.12 * ramp(c.abs, wf(59, "little") - 0.2) + 0.12 * ramp(c.abs, wf(59, "little", 1) - 0.2), b = 1 - 0.3 * ramp(c.abs, wf(60, "came") - 0.1, 0.8) - 0.1 * ramp(c.abs, wf(60, "smaller") - 0.1, 0.6) - 0.1 * ramp(c.abs, wf(60, "fewer") - 0.1, 0.6);
  const Bar = ({ y, t, v, col }: { y: number; t: string; v: number; col: string }) => <g><text x={470} y={y - 18} fontFamily={TITLE} fontWeight={900} fontSize={36} fill={P.cream} stroke={INK} strokeWidth={7} paintOrder="stroke">{t}</text><rect x={470} y={y} width={900} height={70} rx={14} fill={P.cream} {...S} /><rect x={478} y={y + 8} width={884 * v} height={54} rx={8} fill={col} /></g>;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<Tag x={960} y={76} text="STALIN COMES DOWN" o={ramp(c.abs, wf(60, "came") - 0.2)} size={42} />}>
      <Talk map={false}><Bar y={190} t="WHAT FINLAND OFFERS" v={a} col="#2f62a8" /><Bar y={350} t="WHAT STALIN ASKS" v={b} col="#c8262c" /><F k="paasikivi" x={360} y={1010} s={1.36} holdR="papers" rightArm={osc(c.sec, 1.3, 50, 86)} /><F k="stalin" x={1540} y={1010} s={1.36} facing={-1} rightArm={osc(c.sec, 1.5, 40, 74)} mood={c.abs > wf(60, "came") ? "calm" : "sly"} /></Talk>
    </Stage>
  );
};
const votes = (c: Ctx) => {
  const a = ramp(c.abs, wf(63, "his") - 0.2, 0.4), b = ramp(c.abs, wf(63, "Molotov") - 0.2, 0.4);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[960, 600]} over={<Tag x={960} y={82} text="PLUS TWO VOTES, FROM MOSCOW" o={ramp(c.abs, wf(63, "count") - 0.1)} size={42} />}>
      <Talk><F k="stalin" x={620} y={1010} s={1.46} rightArm={lerp(40, 158, a)} mood="smug" /><F k="molotov" x={1230} y={1010} s={1.4} holdR="none" rightArm={lerp(20, 158, b)} mood="stern" /></Talk>
    </Stage>
  );
};
const answer = (c: Ctx) => {
  const n = c.abs > wf(64, "no") - 0.1;
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[1180, 620]} over={<><Chip text="NOVEMBER 9, 1939" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1300} y={92} text="THEIR EYES “OPENED WIDE”" o={ramp(c.abs, wf(65, "eyes") - 0.2)} size={38} /></>}>
      <Talk map={false}><F k="tanner" x={330} y={1010} s={1.3} holdR="none" rightArm={osc(c.sec, 1.7, 48, 66)} mood="worried" /><F k="paasikivi" x={620} y={1010} s={1.42} holdR="papers" rightArm={osc(c.sec, 1.4, 70, 92)} mood="stern" /><F k="stalin" x={1230} y={1010} s={1.42} facing={-1} mood={n ? "surprised" : "calm"} rightArm={n ? 30 : 60} /><F k="molotov" x={1520} y={1010} s={1.36} facing={-1} holdR="none" mood={n ? "surprised" : "stern"} /></Talk>
      <Big c={c} x={900} y={300} at={wf(64, "no") - 0.12} text="NO" size={210} />
    </Stage>
  );
};
const nobody = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[860, 640]} over={<Tag x={960} y={92} text="NOBODY CAME TO SAY GOODBYE" o={ramp(c.abs, wf(69, "official") - 0.2)} size={42} />}>
    <Station sec={c.sec} snow sign="MOSCOW" /><F k="tanner" x={Math.min(560, 90 + 100 * c.sec)} y={1050} s={1.32} holdR="suitcase" rightArm={18} walk={c.sec < 4.7 ? c.sec * 7 + 2 : undefined} mood={c.sec > 4.2 ? "worried" : "calm"} /><F k="paasikivi" x={Math.min(880, 410 + 100 * c.sec)} y={1056} s={1.4} walk={c.sec < 4.7 ? c.sec * 7 : undefined} facing={c.abs > wf(69, "No") ? -1 : 1} nod={osc(c.sec, 2, 0, 6)} />
  </Stage>
);
export const Hand: React.FC<{ x: number; y: number; rot?: number; col: string; flip?: boolean }> = ({ x, y, rot = 0, col, flip }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -1 : 1} 1)`} {...S}>{[-26, 0, 26].map((a) => <g key={a} transform={`rotate(${a})`}><rect x={-44} y={-170} width={88} height={130} rx={10} fill={col} /><rect x={-32} y={-158} width={64} height={106} rx={5} fill="none" stroke="#fdf6e2" strokeWidth={4} /></g>)}</g>;
const poker = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.08} focus={[960, 640]} over={<Tag x={960} y={82} text="BOTH THINK THE OTHER IS BLUFFING" o={ramp(c.abs, wf(70, "bluffing") - 0.5)} size={42} />}>
    <Panel c="#3a4a7a" c2="#455688" dado="#2a3560" floor="#7a4a34" /><F k="paasikivi" x={440} y={1010} s={1.46} holdR="none" rightArm={osc(c.sec, 2, 84, 92)} mood="sly" /><F k="stalin" x={1480} y={1010} s={1.46} facing={-1} rightArm={osc(c.sec, 2.3, 84, 92)} mood="sly" /><Hand x={690} y={800} rot={osc(c.sec, 2, 6, 14)} col="#2f62a8" /><Hand x={1230} y={800} rot={-osc(c.sec, 2.3, 6, 14)} col="#c8262c" />
    <g {...S}><ellipse cx={960} cy={960} rx={820} ry={120} fill="#8a5230" /><ellipse cx={960} cy={944} rx={780} ry={104} fill="#2f7a4a" /></g><g {...S} strokeWidth={4}>{[[860, 930, "#f7bd2f"], [930, 950, "#dc3b33"], [1010, 926, "#2552c4"], [1070, 950, "#f7bd2f"]].map(([x, y, q]) => <g key={x as number}>{[0, 1, 2].map((i) => <ellipse key={i} cx={x as number} cy={(y as number) - i * 12} rx={34} ry={13} fill={q as string} />)}</g>)}</g>
  </Stage>
);
const cannon = (c: Ctx) => {
  const f = wf(73, "cannon") - 0.05, b = c.abs > f ? Math.max(0, 1 - (c.abs - f) / 0.7) : 0;
  return (
    <Stage c={c} z0={1} z1={1.1} focus={[900, 760]}>
      <Country t="snow" sec={c.sec} id="f3c" /><g transform={`translate(${-34 * b} 0)`}><Gun x={860} y={1000} s={1.9} boom={b > 0 ? 0.7 + b * 0.6 : 0} c="#5a6270" /></g>{b > 0 && <rect width={1920} height={1080} fill="#fff" opacity={0.45 * b * b} />}<Snow sec={c.sec} n={70} wind={110} />
      <Big c={c} x={480} y={230} at={wf(73, "two") - 0.15} text="2½ WEEKS" size={130} />
    </Stage>
  );
};

const ISL: LL[] = [[26.98, 60.05], [27.18, 59.85], [27.8, 60.0], [28.37, 60.03]];
export const c3: Shot[] = [
  { b: 46, kind: "draw", note: "Archive photo: a call-up order of 1939; host", draw: callup, sfx: [[0.02, "archive"]] },
  { b: 47, kind: "draw", note: "Helsinki station at night: Paasikivi walks to the Moscow train", draw: train },
  { b: 49, kind: "draw", note: "Kremlin: Stalin in person, then the list rolls down", draw: list, sfx: [[0.55, "paper"]] },
  {
    b: 50, kind: "map", map: "isthmus", note: "Map: the border Moscow asked for, and the forts to pull down", c0: [29.6, 60.4], z0: 1.2, c1: [29.5, 60.42], z1: 1.3, date: "OCTOBER 1939",
    layers: [sreg("ussr39", "rgba(200,38,44,0.36)"), sreg("fin39", "rgba(63,138,224,0.55)"), city("leningrad", "Leningrad", -170, 40), { route: DEMAND, color: P.gold, t: wf(50, "border") - 0.2, dur: 1 }, name([29.5, 60.44], "MOVE THE BORDER HERE", 42, { color: P.goldLight, t: wf(50, "border") }), { line: MLINE, color: "#fff", t: wf(50, "forts") - 0.4, dur: 0.8 }, name([29.72, 60.68], "PULL DOWN THE FORTS", 42, { t: wf(50, "forts") - 0.1 })],
  },
  {
    b: 51, kind: "map", map: "gulf", note: "Map: islands in the Gulf, then Hanko at the far corner; host", c0: [26.4, 60.1], z0: 1.2, c1: [25.3, 60.1], z1: 1.28, date: "OCTOBER 1939", host: "r", mood: "surprised",
    layers: [reg("ussr39", "rgba(200,38,44,0.4)"), reg("fin39", "rgba(63,138,224,0.55)"), ...ISL.map((p, i) => ({ pulse: p, color: P.gold, t: wf(51, "islands") - 0.3 + i * 0.15 })), name([27.6, 60.2], "ISLANDS", 46, { color: P.goldLight, t: wf(51, "islands") }), city("helsinki", "Helsinki", 14, -18), { pin: PL.hanko, title: "HANKO", sub: "NAVAL BASE, RENTED", t: wf(51, "Hanko") - 0.1 }],
  },
  {
    b: 52, kind: "map", map: "nord", note: "Map: the Soviet forest offered in return", c0: [28, 63.6], z0: 1.45, c1: [29.5, 63.8], z1: 1.7, date: "OCTOBER 1939",
    layers: [reg("ussr39", SU), reg("fin39", FI), reg("promised", GOLD, { t: wf(52, "Soviet") - 0.3 }), name([25.6, 63.4], "FINLAND", 60), name([35.4, 63.1], "SOVIET FOREST", 50, { color: P.goldLight, t: wf(52, "forest") - 0.2 })],
  },
  { b: 53, kind: "draw", note: "A scale: firs against a fort, the balance tips over; host", draw: weigh, sfx: [[0.4, "close"], [0.62, "pin"]] },
  {
    b: 55, kind: "map", map: "gulf", note: "Map: Hanko lies behind the capital", c0: [25.4, 60.2], z0: 1.12, c1: [24.6, 60.15], z1: 1.24, date: "OCTOBER 1939",
    layers: [reg("ussr39", "rgba(200,38,44,0.4)"), reg("fin39", "rgba(63,138,224,0.55)"), { pulse: PL.hanko, color: P.crimson, at: 0 }, city("hanko", "Hanko", -40, 52), city("helsinki", "Helsinki", 14, -18, { t: wf(55, "capital") - 0.2 }), name([25.4, 60.75], "FINLAND", 56), { route: [PL.hanko, [23.9, 59.85], PL.helsinki], color: "#fff", t: wf(55, "other") - 0.2, dur: 1 }],
  },
  { b: 56, kind: "draw", note: "Helsinki cabinet: Mannerheim argues for the deal", draw: argue, sfx: [[0.45, "pin"]] },
  { b: 57, kind: "draw", note: "Paasikivi agrees, the foreign minister calls it a bluff, and someone asks: and next?", draw: bluff, sfx: [[0.1, "pin"], [0.33, "pin"], [0.85, "card"]] },
  { b: 59, kind: "draw", note: "Kremlin: the Finnish offer grows a little, Stalin's demand shrinks", draw: haggle, sfx: [[0.08, "pin"], [0.2, "pin"], [0.42, "pin"]] },
  { b: 61, kind: "close", note: "Host close-up: SIX OF SEVEN MEETINGS, IN PERSON", heading: "SIX OF SEVEN, IN PERSON", mood: "surprised" },
  { b: 62, kind: "card", note: "Host card: five of six votes light up", title: "TO GIVE AWAY LAND", host: "l", mood: "smug", body: { dots: { n: 6, hi: 5, big: "5 OUT OF 6", caption: "votes needed in parliament" } } },
  { b: 63, kind: "draw", note: "Stalin and Molotov raise their hands to vote", draw: votes, sfx: [[0.35, "pin"], [0.75, "pin"]] },
  { b: 64, kind: "draw", note: "9 November: Paasikivi says no; the eyes across the table open wide", draw: answer, sfx: [[0.4, "stamp"]] },
  {
    b: 66, kind: "map", map: "isthmus", note: "Map: Ino, the fort on the coast; Stalin's question", c0: [29.5, 60.25], z0: 1.4, c1: [29.45, 60.22], z1: 1.65, date: "NOVEMBER 1939", host: "l", mood: "smug",
    layers: [sreg("ussr39", "rgba(200,38,44,0.36)"), sreg("fin39", "rgba(63,138,224,0.55)"), { pulse: PL.ino, color: P.crimson, t: wf(66, "one") - 0.2 }, { pin: PL.ino, title: "INO", sub: "ONE FORT", t: wf(66, "fort") - 0.2 }, name([29.6, 60.5], "“YOU DON’T EVEN OFFER INO?”", 62, { color: P.goldLight, t: wf(67, "You") - 0.1 })],
  },
  { b: 68, kind: "draw", note: "Moscow station in the snow: the Finns walk to their train, nobody sees them off", draw: nobody },
  { b: 70, kind: "draw", note: "Paasikivi and Stalin play cards, both sure of a bluff", draw: poker },
  { b: 71, kind: "card", note: "Host card: what each side thought", title: "TWO MISTAKES", host: "r", mood: "grumpy", body: { vs: [{ h: "FINLAND THOUGHT", lines: ["Nobody starts a war", "over some islands"], c: "#2f62a8" }, { h: "STALIN THOUGHT", lines: ["Nobody that small", "says no"], c: "#c8262c" }] } },
  { b: 73, kind: "draw", note: "Two and a half weeks later a gun fires in the snow", draw: cannon, sfx: [[0.9, "boom"]] },
];
