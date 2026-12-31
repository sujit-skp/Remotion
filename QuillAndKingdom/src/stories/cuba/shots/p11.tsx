// Part 11 (25:00–27:30) = the promise and the five demands, what each side learned; chapter 11 "The Drawer" (b320–b356).
import type { Ctx, Shot } from "../../../kit/film";
import { Cheque, Cloth, Cloud, Desk, F, Fence, INK, Lectern, Malecon, Narrator, P, Photo, Pics, S, Stage, TITLE, Tag, Water, lerp, osc, ramp, wf } from "../draw";
import { Room, Table } from "./p2";
import { Harbour } from "./p3";

// ---------------------------------------------------------------- b320–b333: what was promised
const deal = (c: Ctx) => {
  const k = ramp(c.abs, wf(321, "private") - 0.2, 0.5), q = ramp(c.abs, wf(321, "nobody") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={500} y={92} text="IN PUBLIC: NO INVASION" o={ramp(c.abs, wf(320, "public") - 0.1)} size={38} /><Tag x={1410} y={92} text="IN PRIVATE: TURKEY TOO" o={k} size={40} /><Tag x={960} y={1010} text="AS LONG AS NOBODY TALKS" o={q} size={38} dark={false} /></>}>
      <rect x={-60} y={-60} width={1020} height={1200} fill="#4a7aa8" /><rect x={960} y={-60} width={1020} height={1200} fill="#2a2f4a" /><rect x={-60} y={930} width={2040} height={270} fill="#6a4434" {...S} /><rect x={950} y={-60} width={20} height={1200} fill={INK} />
      <g transform="translate(110 190)"><Cloth k="us" h={140} /></g><F k="kennedy" x={480} y={1050} s={1.46} rightArm={osc(c.sec, 1, 60, 96)} leftArm={20} /><Lectern x={480} y={1205} />
      <g opacity={0.25 + 0.75 * k}><F k="kennedy" x={1240} y={1080} s={1.36} coat="#3a4a5a" trim="#b8332a" hairColor="#9a6a3a" mood={q > 0.5 ? "sly" : "worried"} rightArm={osc(c.sec, 1.2, 66, 92)} leftArm={q > 0.5 ? 152 : 24} /><F k="khrushchev" x={1660} y={1080} s={1.4} facing={-1} hair="western" hairColor="#8a8a8a" coat="#4a4a52" mood="sly" rightArm={osc(c.sec, 1.5, 40, 70)} />
        <g transform="translate(1450 440)" {...S}><path d="M -140 30 Q -170 -80 -60 -90 Q 0 -160 80 -100 Q 180 -100 150 0 Q 160 60 60 56 H -80 Q -130 60 -140 30 Z" fill="#fdf6e2" /><path d="M -12 34 V -40 Q -10 -66 0 -78 Q 10 -66 12 -40 V 34 Z" fill="#dfe3d8" strokeWidth={4} /><path d="M -12 20 L -28 36 H -12 M 12 20 L 28 36 H 12" fill={P.crimson} strokeWidth={4} /></g></g>
    </Stage>
  );
};
const notTreaty = (c: Ctx) => {
  const a = ramp(c.abs, wf(324, "treaty") - 0.3), b = ramp(c.abs, wf(325, "letters") - 0.3), d = ramp(c.abs, wf(325, "inspections") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[800, 560]} over={<><Tag x={960} y={92} text="THE PROMISE NOT TO INVADE" o={ramp(c.abs, wf(323, "promise") - 0.1)} size={40} /><Narrator c={c} mood="smug" /></>}>
      <Desk>
        <g transform="translate(430 560) rotate(-3)"><rect x={-270} y={-330} width={540} height={660} rx={8} fill="#fdf6e2" {...S} strokeWidth={7} /><text y={-230} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={70} fill={INK}>TREATY</text>{[-150, -90, -30, 30, 90, 150].map((y) => <path key={y} d={`M -210 ${y} H 210`} stroke="#c9b994" strokeWidth={7} />)}<path d="M -200 270 H 60" stroke={INK} strokeWidth={4} /><g opacity={a} stroke={P.crimson} strokeWidth={30} strokeLinecap="round"><path d="M -200 -170 L 200 220 M 200 -170 L -200 220" /></g></g>
        <g opacity={b}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${1010 + i * 64} ${430 + i * 90}) rotate(${[-6, 3, -2][i]})`} {...S}><rect x={-250} y={-120} width={500} height={250} fill={["#fdf6e2", "#f3e6c4", "#fffdf6"][i]} /><path d="M -250 -120 L 0 40 L 250 -120" fill="none" /></g>)}</g>
        <g opacity={d}><Tag x={1170} y={885} text="ONLY WITH INSPECTIONS IN CUBA" size={36} /></g>
      </Desk>
    </Stage>
  );
};
const refuse = (c: Ctx) => {
  const D: [string, number, string][] = [["END THE EMBARGO", 328, "embargo"], ["STOP THE RAIDS", 328, "raids"], ["GIVE BACK GUANTÁNAMO", 329, "Guantánamo"]];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 620]} over={<Tag x={480} y={92} text="NO INSPECTORS" o={ramp(c.abs, wf(326, "refused") - 0.2)} size={44} />}>
      <Room c="#4a5a3a" c2="#566644" /><F k="fidel" x={440} y={1080} s={1.54} mood="angry" rightArm={osc(c.sec, 0.8, 80, 140)} leftArm={osc(c.sec, 1, 30, 80)} />
      <g opacity={ramp(c.abs, wf(327, "five") - 0.4)} transform="translate(1290 540) rotate(1.5)"><rect x={-450} y={-400} width={900} height={800} rx={16} fill="#fdf6e2" {...S} strokeWidth={8} /><text y={-290} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={68} fill={P.crimson}>FIVE DEMANDS</text><path d="M -390 -250 H 390" stroke={INK} strokeWidth={6} />
        {D.map(([t, b, w], i) => <g key={t} opacity={ramp(c.abs, wf(b, w) - 0.4)} transform={`translate(-380 ${-150 + i * 130})`}><circle r={22} cy={-16} fill={P.crimson} {...S} /><text x={50} fontFamily={TITLE} fontWeight={900} fontSize={50} fill={INK}>{t}</text></g>)}
        {[3, 4].map((i) => <path key={i} d={`M -330 ${-166 + i * 130} H ${i === 3 ? 260 : 120}`} stroke="#c9b994" strokeWidth={12} strokeLinecap="round" />)}</g>
    </Stage>
  );
};
const bothSay = (c: Ctx) => {
  const a = ramp(c.abs, wf(330, "conditions") - 0.3), b = ramp(c.abs, wf(331, "promise") - 0.4), y = ramp(c.abs, wf(332, "sixty") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={470} y={92} text="WASHINGTON: NEVER FULLY MET" o={a} size={34} /><Tag x={1440} y={92} text="HAVANA: YOU PROMISED" o={b} size={38} /><Tag x={960} y={1010} text="MORE THAN 60 YEARS OF THIS" o={y} size={40} /></>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#8fd4f2" /><Cloud x={960} y={300} s={1.3} /><Water y={640} /><path d="M -60 700 Q 300 640 620 760 Q 700 900 560 1200 H -60 Z" fill="#a9c97a" {...S} /><path d="M 1980 700 Q 1600 640 1300 760 Q 1220 900 1360 1200 H 1980 Z" fill="#7dbb62" {...S} />
      <F k="washington" x={360} y={1060} s={1.42} mood="stern" rightArm={osc(c.sec, 0.9, 80, 130)} /><F k="fidel" x={1550} y={1060} s={1.4} facing={-1} mood="angry" rightArm={osc(c.sec, 0.8, 90, 150)} />
    </Stage>
  );
};
const chanting = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={92} text="WHAT YOU GIVE, YOU DON’T TAKE BACK" o={ramp(c.abs, wf(333, "what") - 0.3)} size={42} />}>
    <Malecon />{[180, 490, 800, 1110, 1420, 1720].map((x, i) => <F key={x} k={i % 2 ? "campesina" : "supporter"} x={x} y={1085 + (i % 2) * 5} s={1.24} holdR="none" mood="angry" coat={["#7fb0c8", "#e25a8a", "#8a9a5a", "#e8a33a", "#b8735a", "#5a8aa8"][i]} rightArm={osc(c.sec, 0.62, 116, 160, i)} leftArm={osc(c.sec, 0.62, 30, 60, i)} />)}
  </Stage>
);

// ---------------------------------------------------------------- b334–b338: two lessons
const range = (c: Ctx) => <Photo c={c} n="ranges_map.png" cap="WHAT THE MISSILES COULD REACH" sub="ranges of the Soviet weapons in Cuba, 1962" w={1120} h={840} zoom={1.08} mood="surprised" />;
const chair = (c: Ctx) => {
  const k = ramp(c.abs, wf(337, "chair") - 0.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={92} text="NO CHAIR AT THE TABLE" o={k} size={44} />}>
      <Room c="#5a4a6a" c2="#645476" /><g transform="translate(330 190)"><Cloth k="us" h={130} /></g><g transform="translate(1090 190)"><Cloth k="su" h={130} /></g>
      <F k="kennedy" x={420} y={1010} s={1.4} rightArm={osc(c.sec, 1.3, 60, 90)} /><F k="khrushchev" x={1180} y={1010} s={1.4} facing={-1} rightArm={osc(c.sec, 1.2, 60, 90)} />
      <Table y={860} x0={180} x1={1420} /><F k="fidel" x={1635} y={1085} s={1.38} facing={-1} mood={c.abs > wf(338, "never") - 0.2 ? "angry" : "worried"} rightArm={osc(c.sec, 1, 30, 60)} leftArm={osc(c.sec, 1.1, 30, 60)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b339–b346: the drawer
const arrives = (c: Ctx) => {
  const k = ramp(c.sec, 0.9);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]}>
      <Room c="#3a6a5a" c2="#447664" /><F k="teller" x={360} y={1080} s={1.46} rightArm={osc(c.sec, 1.4, 70, 92)} /><Table y={900} /><g transform={`translate(${lerp(1700, 760, k)} ${lerp(260, 470, k)}) rotate(${lerp(20, -3, k)})`}><Cheque x={0} y={0} s={1.15} year="1960" amount="$3,386" words="three thousand, three hundred and eighty-six" /></g>
    </Stage>
  );
};
const cashed = (c: Ctx) => {
  const m = ramp(c.abs, wf(341, "mistake") - 0.3), n = ramp(c.abs, wf(342, "none") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<><Tag x={500} y={92} text="CASHED BY MISTAKE: ONE" o={m} size={40} /><Tag x={1400} y={92} text="AFTER THAT: NONE" o={n} size={42} /></>}>
      <Room c="#3a6a5a" c2="#447664" /><F k="teller" x={420} y={1040} s={1.44} mood={m > 0.5 ? "surprised" : "happy"} rightArm={osc(c.sec, 1, 60, 90)} leftArm={osc(c.sec, 1.1, 40, 80)} /><F k="fidel" x={1500} y={1040} s={1.48} facing={-1} mood={m > 0.5 ? "angry" : "stern"} rightArm={osc(c.sec, 0.7, 80, 140)} />
      <Table y={890} /><g transform="translate(700 560) rotate(-3)"><Cheque x={0} y={0} s={0.68} year="1959" amount="$3,386" words="three thousand, three hundred and eighty-six" /><g opacity={ramp(c.abs, wf(340, "cashed") - 0.2)} transform="translate(260 120) rotate(-14)"><rect x={-150} y={-50} width={300} height={100} rx={12} fill="none" stroke={P.crimson} strokeWidth={12} /><text y={24} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={66} fill={P.crimson}>PAID</text></g></g>
    </Stage>
  );
};
const drawer = (c: Ctx) => {
  const o = ramp(c.abs, wf(343, "kept") - 0.4, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[1120, 700]} over={<Tag x={960} y={92} text="THE DRAWER" o={ramp(c.abs, wf(343, "kept") - 0.2)} size={52} />}>
      <Room c="#6a5a3a" c2="#766646" /><F k="fidel" x={440} y={1070} s={1.52} mood="smug" rightArm={osc(c.sec, 1.3, 76, 100)} /><F k="reporter" x={1700} y={1070} s={1.4} facing={-1} rightArm={osc(c.sec, 1.6, 66, 82)} />
      <g transform="translate(1080 560)" {...S}>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${-150 + i * 46} ${lerp(180, -60 - (i % 2) * 40, ramp(c.abs, wf(343, "kept") - 0.2 + i * 0.25, 0.6))}) rotate(${[-8, 4, -3, 7][i]})`} opacity={o}><Cheque x={-150} y={-60} s={0.52} year={String(1974 + i)} /></g>)}
        <rect x={-370} y={170} width={740} height={400} fill="#8a4f2c" strokeWidth={8} /><rect x={-330} y={200} width={660} height={150} fill="#a8693c" /><circle cy={276} r={20} fill="#e2b566" /><rect x={-330} y={380} width={660} height={150} fill="#a8693c" /><circle cy={456} r={20} fill="#e2b566" /></g>
    </Stage>
  );
};
const byPost = (c: Ctx) => {
  const a = ramp(c.abs, wf(344, "alive") - 0.4), b = ramp(c.abs, wf(345, "never") - 0.3), p = ramp(c.abs, wf(346, "post") - 0.6), q = (c.sec * 0.28) % 1;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={470} y={92} text="SENDING IT: THE LEASE LIVES" o={a} size={36} /><Tag x={1420} y={92} text="LEAVING IT: NO LEASE AT ALL" o={b} size={36} /><Tag x={960} y={1015} text="AN ARGUMENT BY MAIL" o={p} size={44} /></>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#9adcf2" /><Cloud x={700} y={240} /><Cloud x={1300} y={300} s={0.8} /><Water y={640} /><path d="M -60 690 Q 320 640 600 770 Q 660 900 560 1200 H -60 Z" fill="#a9c97a" {...S} /><path d="M 1980 690 Q 1600 640 1320 770 Q 1260 900 1360 1200 H 1980 Z" fill="#7dbb62" {...S} />
      <F k="washington" x={340} y={1060} s={1.42} rightArm={osc(c.sec, 1.2, 80, 110)} /><F k="fidel" x={1570} y={1060} s={1.42} facing={-1} rightArm={osc(c.sec, 1, 130, 156)} />
      <g transform={`translate(${lerp(560, 1220, q)} ${560 - Math.sin(q * Math.PI) * 190}) rotate(${lerp(-10, 10, q)})`} opacity={Math.min(1, q * 8, (1 - q) * 8)} {...S}><rect x={-110} y={-70} width={220} height={140} fill="#fdf6e2" /><path d="M -110 -70 L 0 16 L 110 -70" fill="none" /><rect x={56} y={16} width={40} height={38} fill={P.crimson} strokeWidth={4} /></g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b347–b350: around the base
const fence = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[640, 700]} over={<Tag x={960} y={70} text="FENCE · WATCHTOWERS · MINEFIELDS" o={ramp(c.abs, wf(347, "watchtowers") - 0.3)} size={40} />}><Fence /></Stage>
);
const inside = (c: Ctx) => (
  <Pics c={c} title="INSIDE THE FENCE" host="surprised" items={[
    { n: "gitmo_1952.jpg", x: 420, y: 590, w: 700, h: 620, rot: -1.5, cap: "THE BASE, ABOUT 1952", at: c.from + 0.05, focus: "50% 50%" },
    { n: "gitmo_mcd.png", x: 1180, y: 600, w: 720, h: 600, rot: 1.5, cap: "ITS MCDONALD’S, IN 2006", at: wf(348, "McDonald") - 0.4, focus: "50% 50%" },
  ]} />
);
const prison = (c: Ctx) => <Photo c={c} n="gitmo_delta.jpg" cap="CAMP DELTA, GUANTÁNAMO BAY" sub="the entrance to Camp 1, 2005" w={1240} h={760} focus={[0.06, 0.5]} zoom={1.05} mood="grumpy" />;

// ---------------------------------------------------------------- b351–b355: living on Moscow
const soviet = (c: Ctx) => {
  const s = ramp(c.abs, wf(352, "sugar") - 0.4), o = ramp(c.abs, wf(352, "oil") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 660]} over={<><Tag x={520} y={92} text="SUGAR OUT, AT A HIGH PRICE" o={s} size={38} /><Tag x={1420} y={92} text="CHEAP OIL IN" o={o} size={42} /></>}>
      <Harbour /><g transform={`translate(1120 ${760 + osc(c.sec, 1.6, -5, 5)})`} {...S}><path d="M -520 -60 H 480 L 560 -100 L 480 80 H -450 Z" fill="#b8332a" /><path d="M 270 -66 V -220 H 440 V -66 Z" fill="#fdf6e2" /><path d="M 320 -220 V -300 H 380 V -220 Z" fill="#3a3a40" />{[-380, -200, -20, 140].map((x) => <rect key={x} x={x - 74} y={-130} width={148} height={70} rx={24} fill="#d9d4ca" />)}</g>
      <g opacity={s} transform="translate(720 1040)" {...S}>{[[-110, 0], [0, 0], [110, 0], [-55, -96], [55, -96]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y})`} d="M -50 0 Q -62 -60 -34 -92 L 34 -92 Q 62 -60 50 0 Z" fill="#f3ead2" />)}</g>
      <g opacity={o} transform="translate(1480 1050)" {...S}>{[-120, 0, 120].map((x) => <g key={x} transform={`translate(${x} 0)`}><rect x={-50} y={-130} width={100} height={130} rx={8} fill="#2a2a30" /><path d="M -50 -90 H 50 M -50 -44 H 50" stroke="#6a6a74" /></g>)}</g>
      <F k="supporter" x={330} y={1085} s={1.4} rightArm={osc(c.sec, 1.1, 80, 110)} />
    </Stage>
  );
};
const good = (c: Ctx) => {
  const k = ramp(c.abs, wf(353, "health") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={480} y={92} text="ALMOST EVERYONE CAN READ" o={ramp(c.abs, wf(353, "read") - 0.4)} size={38} /><Tag x={1420} y={92} text="A HEALTH SYSTEM OTHERS ENVIED" o={k} size={36} /></>}>
      <Room c="#6a9aa8" c2="#76a6b4" /><g transform="translate(560 440)" {...S}><rect x={-330} y={-220} width={660} height={400} fill="#2a5a44" strokeWidth={14} stroke="#8a5a32" /><text y={10} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={150} fill="#fdf6e2" stroke="none">A B C</text></g>
      <F k="campesina" x={320} y={1085} s={1.34} holdR="book" mood="happy" rightArm={osc(c.sec, 1.4, 60, 76)} /><F k="boyFidel" x={760} y={1085} s={1.1} coat="#e2574a" mood="happy" rightArm={osc(c.sec, 0.8, 120, 160)} />
      <g opacity={0.2 + 0.8 * k}><F k="doctor" x={1260} y={1085} s={1.4} mood="happy" rightArm={osc(c.sec, 1.3, 70, 90)} /><F k="mother" x={1640} y={1085} s={1.32} facing={-1} holdR="none" mood="happy" rightArm={osc(c.sec, 1.4, 30, 60)} /></g>
    </Stage>
  );
};
const bad = (c: Ctx) => {
  const n = ramp(c.abs, wf(354, "newspapers") - 0.2), p = ramp(c.abs, wf(354, "parties") - 0.3), j = ramp(c.abs, wf(354, "critics") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>{([["NEWSPAPERS: CLOSED", 400, n], ["PARTIES: BANNED", 960, p], ["CRITICS: IN PRISON", 1530, j]] as [string, number, number][]).map(([t, x, o]) => <Tag key={t} x={x} y={92} text={t} o={o} size={36} />)}</>}>
      <Room c="#4a4652" c2="#54505e" />
      <g opacity={n} transform="translate(400 560) rotate(-3)" {...S}><rect x={-190} y={-240} width={380} height={480} fill="#fdf6e2" /><rect x={-160} y={-210} width={320} height={70} fill={INK} />{[-100, -50, 0, 50, 100, 150].map((y) => <path key={y} d={`M -160 ${y} H 160`} strokeWidth={6} />)}<path d="M -200 -200 L 200 200 M 200 -200 L -200 200" stroke={P.crimson} strokeWidth={26} /></g>
      <g opacity={p} transform="translate(960 560)" {...S}><rect x={-190} y={-170} width={380} height={340} rx={16} fill="#3a7ab0" /><text y={0} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={60} fill="#fdf6e2" stroke="none">OTHER</text><text y={76} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={60} fill="#fdf6e2" stroke="none">PARTIES</text><path d="M -200 -170 L 200 170 M 200 -170 L -200 170" stroke={P.crimson} strokeWidth={26} /></g>
      <g opacity={j}><F k="supporter" x={1530} y={1010} s={1.36} hat="none" hair="curly" hairColor="#2a211b" mood="worried" rightArm={24} /><g {...S}><rect x={1300} y={330} width={460} height={690} fill="none" strokeWidth={18} />{[1376, 1453, 1530, 1607, 1684].map((x) => <path key={x} d={`M ${x} 330 V 1020`} strokeWidth={15} stroke="#2a2a30" />)}</g></g>
    </Stage>
  );
};
const leave = (c: Ctx) => (
  <Pics c={c} title="MARIEL, 1980: ABOUT 125,000 PEOPLE" host="surprised" items={[
    { n: "freedom_flight.jpg", x: 325, y: 600, w: 520, h: 540, rot: -2, cap: "A FLIGHT TO MIAMI, 1971", at: wf(355, "More") + 0.05, focus: "50% 50%" },
    { n: "mariel_boat.jpg", x: 895, y: 600, w: 520, h: 600, rot: 1, cap: "KEY WEST, 1980", at: wf(356, "1980") - 0.1, focus: "50% 55%" },
    { n: "mariel_pier.jpg", x: 1430, y: 440, w: 430, h: 450, rot: -1, cap: "THE PIER, 1980", at: wf(356, "single") - 0.3, focus: "50% 50%" },
  ]} />
);

export const p11: Shot[] = [
  { b: 320, kind: "draw", note: "Split screen: Kennedy's public promise, his brother's private word to the Soviet ambassador", draw: deal, sfx: [[0.15, "card"], [0.45, "card"], [0.8, "paper"]] },
  { b: 323, kind: "draw", note: "A treaty crossed out, three letters instead; host", draw: notTreaty, sfx: [[0.1, "card"], [0.35, "stamp"], [0.55, "paper"]] },
  { b: 326, kind: "draw", note: "Castro refuses the inspectors and reads out his five demands", draw: refuse, sfx: [[0.1, "card"], [0.4, "paper"], [0.6, "card"]] },
  { b: 330, kind: "draw", note: "Washington and Havana shout across the straits; MORE THAN 60 YEARS OF THIS", draw: bothSay, sfx: [[0.2, "card"], [0.5, "card"], [0.8, "stamp"]] },
  { b: 333, kind: "draw", note: "A crowd chants on the Malecón", draw: chanting, sfx: [[0.5, "card"]] },
  { b: 334, kind: "close", note: "Host close-up: THE SAME THIRTEEN DAYS", heading: "THE SAME THIRTEEN DAYS", mood: "smug" },
  { b: 335, kind: "draw", note: "Archive: a map of the missile ranges; host", draw: range, sfx: [[0.02, "archive"]] },
  { b: 337, kind: "draw", note: "Kennedy and Khrushchev at a table, Castro standing outside it: NO CHAIR", draw: chair, sfx: [[0.55, "card"]] },
  { b: 339, kind: "draw", note: "Another rent check flies in", draw: arrives, sfx: [[0.1, "paper"]] },
  { b: 340, kind: "draw", note: "One check is stamped PAID; Castro is furious; CASHED BY MISTAKE: ONE / AFTER THAT: NONE", draw: cashed, sfx: [[0.35, "stamp"], [0.65, "card"], [0.9, "card"]] },
  { b: 343, kind: "draw", note: "Castro shows a visitor the drawer full of checks", draw: drawer, sfx: [[0.15, "paper"], [0.5, "paper"]] },
  { b: 344, kind: "draw", note: "Envelopes fly over the straits between Washington and Castro: AN ARGUMENT BY MAIL", draw: byPost, sfx: [[0.25, "card"], [0.6, "card"], [0.85, "paper"]] },
  { b: 347, kind: "draw", note: "The Guantánamo fence with its watchtower and mines", draw: fence, sfx: [[0.4, "card"]] },
  { b: 348, kind: "draw", note: "Archive wall: the base in 1952, its McDonald's; host", draw: inside, sfx: [[0.04, "archive"], [0.8, "archive"]] },
  { b: 349, kind: "draw", note: "Archive: Camp Delta; host", draw: prison, sfx: [[0.02, "archive"]] },
  { b: 351, kind: "draw", note: "A Soviet tanker in the harbor: sugar out, cheap oil in", draw: soviet, sfx: [[0.05, "sea"], [0.5, "card"], [0.85, "card"]] },
  { b: 353, kind: "draw", note: "A class learns to read, a doctor and a patient", draw: good, sfx: [[0.3, "card"], [0.6, "card"]] },
  { b: 354, kind: "draw", note: "Newspapers, parties and critics are crossed out and locked up", draw: bad, sfx: [[0.3, "stamp"], [0.55, "stamp"], [0.85, "stamp"]] },
  { b: 355, kind: "draw", note: "Archive wall: a freedom flight, Mariel boats at Key West; host", draw: leave, sfx: [[0.04, "archive"], [0.35, "archive"], [0.75, "archive"]] },
];
