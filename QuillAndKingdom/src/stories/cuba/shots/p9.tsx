// Part 9 (20:00–22:30) = the landing, the prisoners, two box threes compared; chapter 9 "The View from Havana" begins (b255–b288).
import type { Ctx, Shot } from "../../../kit/film";
import { Beach, Chip, Cloth, Cloud, Desk, F, INK, Lectern, MissileSite, NUM, Narrator, P, Palm, Photo, Pics, S, Stage, TITLE, Tag, Water, Words, lerp, osc, ramp, wf } from "../draw";
import { Room, Table } from "./p2";
import { Harbour } from "./p3";

// ---------------------------------------------------------------- b255–b263: the landing
const landing = (c: Ctx) => <Photo c={c} n="pigs_landing.jpg" cap="BRIGADE 2506 LANDING CRAFT" sub="the Bay of Pigs, April 1961" w={1200} h={830} zoom={1.12} />;
const reef = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[1060, 820]} over={<Tag x={960} y={92} text="CORAL REEFS" o={ramp(c.abs, wf(256, "coral") - 0.3)} size={46} />}>
    <Beach /><g transform={`rotate(${osc(c.sec, 0.9, -3, 3)} 1060 900)`}>{[960, 1070, 1170].map((x, i) => <F key={x} k="exile" x={x} y={858} s={0.8} mood="surprised" rightArm={osc(c.sec, 0.8, 70, 140, i)} />)}<path d="M 868 850 L 1232 806 L 1262 774 L 1276 890 L 900 934 Z" fill="#6f7a4a" {...S} /></g>
  </Stage>
);
const seaweed = (c: Ctx) => {
  const k = ramp(c.abs, wf(257, "seaweed") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1000, 560]} over={<Tag x={960} y={92} text="“IT’S ONLY SEAWEED”" o={k} size={44} />}>
      <Room c="#4a5a6a" c2="#546676" />
      <g transform="translate(1210 480) rotate(2)" {...S}><rect x={-440} y={-300} width={880} height={600} fill="#fbfaf6" /><rect x={-410} y={-270} width={820} height={540} fill="#8a9298" />{[[-250, -90], [30, 40], [240, -120], [-90, 160]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y})`} d="M -90 26 Q -100 -36 -58 -44 Q -52 -14 -30 -18 Q -36 -70 0 -72 Q 8 -24 30 -28 Q 36 -60 64 -42 Q 92 -10 84 26 Z" fill="#4a5258" strokeWidth={4} />)}</g>
      <F k="analyst" x={400} y={1075} s={1.46} rightArm={osc(c.sec, 1.4, 84, 106)} leftArm={osc(c.sec, 1.8, 16, 36)} />
    </Stage>
  );
};
const houston = (c: Ctx) => <Photo c={c} n="pigs_houston.jpg" cap="THE SUPPLY SHIP HOUSTON" sub="hit by Castro’s planes, April 1961" w={1240} h={820} focus={[0.5, 0.55]} zoom={1.12} mood="surprised" />;
const nobody = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={92} text="THE GREAT UPRISING NEVER CAME" o={ramp(c.abs, wf(259, "never") - 0.3)} size={42} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#ffd9a0" /><Cloud x={420} y={240} /><path d="M -60 640 Q 500 520 1000 610 Q 1500 510 1980 640 V 900 H -60 Z" fill="#5a9a5a" {...S} />{[1120, 1380, 1650, 1850].map((x, i) => <Palm key={x} x={x} y={860} s={1.1 + (i % 2) * 0.25} />)}<path d="M -60 840 Q 900 800 1980 850 V 1200 H -60 Z" fill="#f0d9a0" {...S} />
    <F k="exile" x={380} y={1080} s={1.42} mood="worried" rightArm={20} leftArm={osc(c.sec, 1.4, 120, 150)} /><F k="exile" x={760} y={1085} s={1.36} beard="moustache" beardColor="#2a211b" mood="worried" facing={Math.sin(c.sec * 1.5) > 0 ? 1 : -1} rightArm={22} />
    <g transform="translate(1420 1010)" opacity={0.9}><path d="M -190 30 Q 0 10 190 30" stroke="#c9b07a" strokeWidth={9} fill="none" /><text y={0} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={120} fill="#c9a860">?</text></g>
  </Stage>
);
const wreckage = (c: Ctx) => <Photo c={c} n="pigs_b26.jpg" cap="A BRIGADE PLANE, SHOT DOWN" sub="April 1961" w={1180} h={830} zoom={1.12} mood="grumpy" />;
const losses = (c: Ctx) => {
  const R: [string, string, number, string, number][] = [["EXILES", "MORE THAN 100", wf(261, "More") - 0.1, "#26508f", 480], ["AMERICAN AIRMEN", "4", wf(261, "four") - 0.2, "#26508f", 480], ["CUBAN ARMY", "176", wf(262, "one") - 0.2, P.crimson, 1440], ["CUBAN MILITIA", "MORE, DISPUTED", wf(262, "militia") - 0.2, P.crimson, 1440]];
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<Chip text="KILLED, APRIL 1961" o={1} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#2a3550" /><rect x={955} y={170} width={10} height={600} fill="#fdf6e2" opacity={0.5} />
      {R.map(([a, b, at, col, x], i) => <g key={a} opacity={ramp(c.abs, at)} transform={`translate(${x} ${255 + (i % 2) * 250})`}><rect x={-390} y={-100} width={780} height={220} rx={18} fill="#fdf6e2" {...S} strokeWidth={7} /><text y={-40} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>{a}</text><text y={76} textAnchor="middle" fontFamily={NUM} fontSize={b.length > 5 ? 86 : 116} fill={col}>{b}</text></g>)}
      <F k="exile" x={480} y={1092} s={0.84} holdR="none" mood="worried" nod={10} rightArm={14} /><F k="mambi" x={1440} y={1092} s={0.82} holdR="none" mood="worried" nod={10} rightArm={14} coat="#6a7a4a" />
    </Stage>
  );
};
const prisoners = (c: Ctx) => <Photo c={c} n="pigs_prisoners.jpg" cap="PRISONERS OF BRIGADE 2506" sub="April 1961" w={1200} h={830} focus={[0.4, 0.4]} zoom={1.12} mood="grumpy" />;

// ---------------------------------------------------------------- b264–b272: the lawyer, the blame, two files
const lawyer = (c: Ctx) => {
  const k = ramp(c.abs, wf(265, "exchanged") - 0.2, 1);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={480} y={92} text="JAMES DONOVAN, LAWYER" o={ramp(c.abs, wf(264, "James") - 0.2)} size={38} /><Tag x={1380} y={92} text="$53 MILLION IN FOOD AND MEDICINE" o={ramp(c.abs, wf(265, "fifty-three") - 0.2)} size={34} /></>}>
      <Room c="#6a5a3a" c2="#766646" /><g transform="translate(1560 190)"><Cloth k="cu" h={130} /></g>
      <F k="donovan" x={400} y={1060} s={1.46} rightArm={osc(c.sec, 1.1, 60, 96)} leftArm={osc(c.sec, 1.4, 20, 50)} /><F k="fidel" x={1500} y={1060} s={1.46} facing={-1} rightArm={osc(c.sec, 0.9, 60, 110)} />
      <Table y={890} />
      <g opacity={k} transform={`translate(960 ${lerp(700, 880, k)})`} {...S}>{[-170, 0, 170].map((x, i) => <g key={x} transform={`translate(${x} ${i === 1 ? -110 : 0})`}><rect x={-78} y={-110} width={156} height={110} fill={i === 1 ? "#fdf6e2" : "#c98f52"} />{i === 1 ? <path d="M -12 -90 H 12 V -66 H 36 V -42 H 12 V -18 H -12 V -42 H -36 V -66 H -12 Z" fill={P.crimson} /> : <text y={-42} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK} stroke="none">FOOD</text>}</g>)}</g>
    </Stage>
  );
};
const orphan = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Words c={c} x={780} y={150} w={1080} size={54} lines={["“VICTORY HAS A", "HUNDRED FATHERS,", "AND DEFEAT IS", "AN ORPHAN”"]} at={[wf(267, "Victory"), wf(267, "hundred"), wf(267, "defeat") - 0.2, wf(267, "orphan") - 0.2]} who="President Kennedy, April 1961" />}>
    <Room c="#3a5a8a" c2="#446696" /><g transform="translate(120 200)"><Cloth k="us" h={150} /></g>
    <F k="kennedy" x={440} y={1050} s={1.5} rightArm={osc(c.sec, 1.3, 50, 80)} leftArm={osc(c.sec, 1.6, 20, 44)} /><Lectern x={440} y={1205} />
  </Stage>
);
const twoFiles = (c: Ctx) => {
  const card = (x: number, year: string, col: string, a: string, b: string, o: number, rot: number) => (
    <g transform={`translate(${x} 540) rotate(${rot})`}><rect x={-330} y={-330} width={660} height={660} rx={18} fill="#fffdf6" {...S} strokeWidth={8} /><rect x={-330} y={-330} width={660} height={130} rx={18} fill="#2f7a55" {...S} /><text y={-238} textAnchor="middle" fontFamily={NUM} fontSize={90} fill="#fff">{year}</text>
      <text y={-120} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill="#6b5536">BOX THREE</text><g opacity={o}><text y={10} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={76} fill={col}>{a}</text><text y={100} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={76} fill={col}>{b}</text></g></g>
  );
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[860, 560]} over={<Narrator c={c} mood="smug" />}>
      <Desk>{card(430, "1898", "#26508f", "HONESTLY", "WRONG?", ramp(c.abs, wf(269, "honestly") - 0.2), -2)}{card(1160, "1961", P.crimson, "KNEW", "THE TRUTH", ramp(c.abs, wf(270, "knew") - 0.2), 2)}</Desk>
    </Stage>
  );
};

// ---------------------------------------------------------------- b273–b280: they would be back
const lookout = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[960, 620]} over={<Tag x={960} y={92} text="THEY WOULD BE BACK" o={ramp(c.abs, wf(274, "back") - 0.4)} size={46} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#f7b27a" /><circle cx={1500} cy={430} r={100} fill="#fff1b8" /><Water y={620} c="#2a7f9a" />
    {[1180, 1440, 1720].map((x, i) => <g key={x} transform={`translate(${x} ${640 + (i % 2) * 16}) scale(0.32)`} opacity={0.55}><path d="M -300 -40 H 290 L 330 -60 L 290 20 H -270 Z M -110 -40 V -130 H 90 V -40 Z M -30 -130 V -220 H 20 V -130 Z" fill="#26304a" /></g>)}
    <path d="M -60 860 Q 500 760 1000 900 Q 1500 980 1980 960 L 1980 1200 L -60 1200 Z" fill="#8a9a4a" {...S} /><F k="fidel" x={650} y={1070} s={1.5} glass="eyes" rightArm={osc(c.sec, 2, 20, 26)} /><F k="supporter" x={280} y={1085} s={1.26} hat="campaign" coat="#6a7a4a" holdR="rifle" mood="stern" rightArm={18} />
  </Stage>
);
const mongoose = (c: Ctx) => (
  <Pics c={c} title="OPERATION MONGOOSE" host="surprised" items={[
    { n: "mongoose_doc.jpg", x: 420, y: 600, w: 580, h: 780, rot: -1.5, cap: "MINUTES, 4 OCTOBER 1962", at: c.from + 0.05, focus: "50% 0%" },
    { n: "lansdale.jpg", x: 1130, y: 600, w: 560, h: 740, rot: 1.5, cap: "EDWARD LANSDALE, WHO RAN IT", at: wf(276, "Operation") - 0.3, focus: "50% 20%" },
  ]} />
);
const suit = (c: Ctx) => {
  const n = ramp(c.abs, wf(278, "never") - 0.2), d = ramp(c.abs, wf(279, "James") - 0.3, 0.7), p = ramp(c.abs, wf(278, "poisoned") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<><Tag x={480} y={92} text="SABOTAGE · PLOTS TO KILL HIM" o={ramp(c.abs, wf(277, "plots") - 0.4)} size={36} /><Tag x={1420} y={92} text="AN IDEA NEVER CARRIED OUT" o={n} size={36} /><Tag x={960} y={1025} text="A POISONED DIVING SUIT" o={p} size={42} /></>}>
      <Room c="#2f4a4a" c2="#385656" />
      <g transform="translate(960 560)" {...S}><path d="M -230 -330 H 230 M 0 -330 V -372 M -20 -372 Q 0 -410 20 -372" fill="none" strokeWidth={12} /><path d="M -110 -300 Q -190 -290 -220 -200 L -260 40 L -200 56 L -150 -110 L -140 100 L -160 370 H -40 L 0 130 L 40 370 H 160 L 140 100 L 150 -110 L 200 56 L 260 40 L 220 -200 Q 190 -290 110 -300 Q 0 -250 -110 -300 Z" fill="#26304a" /><path d="M 0 -270 V 110" stroke={P.gold} strokeWidth={8} /><path d="M -150 -110 Q -60 -80 0 -80 M 150 -110 Q 60 -80 0 -80" fill="none" stroke="#4a5a8a" />
        <g opacity={p} transform="translate(0 0)"><circle cy={-20} r={64} fill="#dff57a" /><circle cx={-22} cy={-30} r={14} fill={INK} /><circle cx={22} cy={-30} r={14} fill={INK} /><path d="M -26 14 H 26 M -12 4 V 24 M 12 4 V 24" /></g></g>
      <g opacity={d}><F k="donovan" x={lerp(150, 400, d)} y={1080} s={1.42} mood="surprised" rightArm={osc(c.sec, 1, 60, 90)} leftArm={osc(c.sec, 1.1, 60, 90)} /></g><F k="analyst" x={1540} y={1080} s={1.42} facing={-1} mood="sly" rightArm={osc(c.sec, 1.3, 80, 104)} />
    </Stage>
  );
};
const embargo = (c: Ctx) => {
  const k = ramp(c.abs, wf(280, "embargo") - 0.4, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Chip text="FEBRUARY 1962" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1100} y={92} text="THE EMBARGO: NEARLY ALL TRADE" o={k} size={40} /></>}>
      <Harbour /><F k="kennedy" x={360} y={1085} s={1.42} rightArm={osc(c.sec, 1.4, 80, 96)} />
      {[900, 1150, 1400].map((x, i) => <g key={x} transform={`translate(${x} ${1040 - (i % 2) * 6})`} {...S}><rect x={-105} y={-170} width={210} height={170} fill={["#c98f52", "#8fbce6", "#f0c25a"][i]} /><text y={i === 1 ? -122 : -70} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK} stroke="none">{["CARS", "FOOD", "CIGARS"][i]}</text></g>)}
      <g opacity={k} fill="none" stroke="#4a5260" strokeWidth={20} strokeLinecap="round" strokeDasharray="34 16"><path d="M 740 850 L 1560 1050 M 1560 850 L 740 1050" /></g>
      <F k="fidel" x={1720} y={1085} s={1.38} facing={-1} mood="angry" rightArm={osc(c.sec, 1, 50, 90)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b281–b288: Moscow
const khrush = (c: Ctx) => <Photo c={c} n="khrushchev.jpg" cap="NIKITA KHRUSHCHEV" sub="the Soviet leader, 1959" w={690} h={850} focus={[0.5, 0.25]} zoom={1.12} />;
const turkey = (c: Ctx) => <Photo c={c} n="jupiter_turkey.jpg" cap="AMERICAN JUPITER MISSILES IN TURKEY" sub="a US briefing chart from the 1960s: one squadron, 15 missiles" w={1060} h={840} focus={[0.5, 0.5]} zoom={1} mood="surprised" />;
const Rocket: React.FC<{ x: number; y: number; s?: number; rot?: number; c?: string }> = ({ x, y, s = 1, rot = 0, c = "#dfe4ea" }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...S}><path d="M -26 0 V -170 Q -24 -230 0 -262 Q 24 -230 26 -170 V 0 Z" fill={c} /><path d="M -26 -50 L -58 0 H -26 M 26 -50 L 58 0 H 26" fill={P.crimson} /><path d="M -26 -160 H 26" /></g>;
const oneMove = (c: Ctx) => {
  const k = ramp(c.abs, wf(283, "missiles") - 0.3, 1.6), x = lerp(560, 1420, k), y = 700 - Math.sin(k * Math.PI) * 330;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<><Tag x={560} y={92} text="PROTECT CUBA" o={ramp(c.abs, wf(284, "protect") - 0.2)} size={40} /><Tag x={1330} y={92} text="EVEN UP THE BALANCE" o={ramp(c.abs, wf(284, "even") - 0.2)} size={40} /></>}>
      <Room c="#7a3a3a" c2="#864444" /><g transform="translate(170 200)"><Cloth k="su" h={130} /></g>
      <F k="khrushchev" x={330} y={1075} s={1.5} rightArm={osc(c.sec, 1.2, 80, 110)} />
      <Table y={890} /><g transform="translate(1130 850)"><path d="M -470 0 L -400 -190 L 540 -190 L 620 0 Z" fill="#7cc8ec" {...S} /><path d="M -330 -110 Q -200 -170 -40 -140 L 60 -178 L -350 -178 Z" fill="#a9c97a" stroke={INK} strokeWidth={4} /><path d="M 120 -70 Q 220 -110 330 -70 Q 420 -50 470 -24 Q 340 -30 240 -46 Q 170 -46 120 -70 Z" fill="#7dbb62" stroke={INK} strokeWidth={4} /><text x={280} y={-10} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>CUBA</text></g>
      <Rocket x={x} y={y + 90} s={0.78} rot={lerp(0, 0, k) + 28 * Math.sin(k * Math.PI)} />
    </Stage>
  );
};
const openOrSecret = (c: Ctx) => {
  const a = ramp(c.abs, wf(285, "openly") - 0.3), b = ramp(c.abs, wf(286, "secrecy") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={480} y={92} text="CASTRO: DO IT OPENLY" o={a} size={40} /><Tag x={1420} y={92} text="KHRUSHCHEV: IN SECRET" o={b} size={40} /></>}>
      <Room c="#5a4a6a" c2="#645476" /><g transform="translate(180 210)"><Cloth k="cu" h={120} /></g><g transform="translate(1530 210)"><Cloth k="su" h={120} /></g>
      <F k="fidel" x={560} y={1065} s={1.5} rightArm={osc(c.sec, 0.9, 80, 130)} /><F k="khrushchev" x={1380} y={1065} s={1.5} facing={-1} mood="sly" rightArm={b > 0.5 ? osc(c.sec, 1.4, 146, 156) : osc(c.sec, 1.2, 60, 80)} />
      <Table y={890} /><g opacity={a} transform="translate(960 862)"><path d="M -150 24 L -110 -26 H 150 L 120 24 Z" fill="#fdf6e2" {...S} /><text x={6} y={12} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill={INK}>TREATY</text></g>
    </Stage>
  );
};
const hide = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[960, 640]} over={<><Tag x={480} y={92} text="ABOUT 40,000 TROOPS" o={ramp(c.abs, wf(287, "forty") - 0.3)} size={38} /><Tag x={1330} y={92} text="MISSILES OVER 65 FEET LONG" o={ramp(c.abs, wf(287, "missiles") - 0.2)} size={36} /></>}>
    <MissileSite /><F k="sovSoldier" x={225} y={1085} s={1.4} mood="worried" rightArm={osc(c.sec, 1.2, 60, 120)} /><F k="sovSoldier" x={1640} y={1085} s={1.4} facing={-1} mood="surprised" rightArm={osc(c.sec, 1, 90, 140)} />
  </Stage>
);

export const p9: Shot[] = [
  { b: 255, kind: "draw", note: "Archive: Brigade 2506 landing craft; host", draw: landing, sfx: [[0.02, "archive"]] },
  { b: 256, kind: "draw", note: "A landing craft stuck on the coral, exiles startled", draw: reef, sfx: [[0.05, "sea"], [0.75, "stamp"]] },
  { b: 257, kind: "draw", note: "A CIA analyst explains the dark patches in an aerial photo: “IT'S ONLY SEAWEED”", draw: seaweed, sfx: [[0.8, "card"]] },
  { b: 258, kind: "draw", note: "Archive: the Houston burning; host", draw: houston, sfx: [[0.02, "archive"]] },
  { b: 259, kind: "draw", note: "Two exiles look around an empty beach; THE GREAT UPRISING NEVER CAME", draw: nobody, sfx: [[0.8, "card"]] },
  { b: 260, kind: "draw", note: "Archive: the wreck of a brigade plane; host", draw: wreckage, sfx: [[0.02, "archive"]] },
  { b: 261, kind: "draw", note: "Four counters: exiles, American airmen, Cuban army, Cuban militia", draw: losses },
  { b: 263, kind: "draw", note: "Archive: prisoners of the brigade; host", draw: prisoners, sfx: [[0.02, "archive"]] },
  { b: 264, kind: "draw", note: "Donovan bargains with Castro; $53 MILLION IN FOOD AND MEDICINE", draw: lawyer, sfx: [[0.25, "card"], [0.7, "card"]] },
  { b: 266, kind: "draw", note: "Kennedy at the lectern; quote: victory has a hundred fathers", draw: orphan, sfx: [[0.3, "card"]] },
  { b: 268, kind: "draw", note: "Two box threes: 1898 HONESTLY WRONG? / 1961 KNEW THE TRUTH; host", draw: twoFiles, sfx: [[0.05, "paper"], [0.55, "card"], [0.8, "stamp"]] },
  { b: 271, kind: "close", note: "Host close-up: WHICH ONE DID MORE DAMAGE?", heading: "WHICH ONE DID MORE DAMAGE?", mood: "surprised" },
  { b: 273, kind: "draw", note: "Castro watches the sea through field glasses, grey ships on the horizon", draw: lookout, sfx: [[0.6, "card"]] },
  { b: 276, kind: "draw", note: "Archive wall: minutes of a Mongoose meeting, Edward Lansdale; host", draw: mongoose, sfx: [[0.04, "archive"], [0.7, "archive"]] },
  { b: 277, kind: "draw", note: "A diving suit on a hanger with a skull; Donovan is startled; NEVER CARRIED OUT", draw: suit, sfx: [[0.15, "card"], [0.4, "card"], [0.5, "stamp"]] },
  { b: 280, kind: "draw", note: "Crates on the quay are crossed out with a chain: THE EMBARGO", draw: embargo, sfx: [[0.5, "stamp"]] },
  { b: 281, kind: "draw", note: "Archive: Khrushchev; host", draw: khrush, sfx: [[0.02, "archive"]] },
  { b: 282, kind: "draw", note: "Archive: a US chart of the Jupiter missiles in Turkey; host", draw: turkey, sfx: [[0.02, "archive"]] },
  { b: 283, kind: "draw", note: "Khrushchev over a map: a missile hops to Cuba; PROTECT CUBA / EVEN UP THE BALANCE", draw: oneMove, sfx: [[0.35, "pin"], [0.55, "card"], [0.8, "card"]] },
  { b: 285, kind: "draw", note: "Castro wants a treaty, Khrushchev puts a finger to his lips; OPENLY / IN SECRET", draw: openOrSecret, sfx: [[0.35, "card"], [0.85, "card"]] },
  { b: 287, kind: "draw", note: "Soviet soldiers and a long missile among the palms", draw: hide, sfx: [[0.3, "card"], [0.5, "card"]] },
];
