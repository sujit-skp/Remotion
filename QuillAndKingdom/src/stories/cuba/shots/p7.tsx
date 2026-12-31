// Part 7 (15:00–17:30) = chapter 7 "The Playground": Batista, the rebels, 1959, the quarrel step by step (b192–b219).
import type { Ctx, Shot } from "../../../kit/film";
import { CaneField, Casino, Chip, Cloth, Cloud, F, House, INK, Lectern, NUM, Narrator, P, Photo, Pics, S, Stage, TITLE, Tag, Water, lerp, osc, popIn, ramp, wf } from "../draw";
import { Room, Table } from "./p2";
import { Harbour, Hills } from "./p3";

// ---------------------------------------------------------------- b192–b197: Batista's Havana
const coup = (c: Ctx) => {
  const k = ramp(c.abs, wf(192, "skipped") - 0.2, 0.5), r = ramp(c.abs, wf(193, "Washington") - 0.3, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Chip text="HAVANA · MARCH 1952" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1300} y={92} text="RECOGNIZED WITHIN WEEKS" o={r} size={38} /></>}>
      <Room c="#7a5a3a" c2="#866646" /><g transform="translate(180 210)"><Cloth k="cu" h={130} /></g>
      <g transform={`translate(${lerp(960, 1010, k)} ${lerp(640, 960, k)}) rotate(${96 * k})`} {...S}><rect x={-120} y={-150} width={240} height={220} rx={10} fill="#8fbce6" /><rect x={-56} y={-168} width={112} height={24} fill={INK} /><text y={-20} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={INK} stroke="none">VOTES</text></g>
      <F k="cubSoldier" x={200} y={1080} s={1.32} /><F k="cubSoldier" x={480} y={1085} s={1.32} rightArm={20} />
      <F k="batista" holdR="none" x={760} y={1080} s={1.46} mood="smug" rightArm={k < 1 ? lerp(40, 100, k) : osc(c.sec, 1.4, 60, 90)} />
      <F k="washington" x={lerp(2320, 1500, r)} y={1080} s={1.42} facing={-1} coat="#3a4a6a" beard="none" rightArm={osc(c.sec, 0.9, 70, 96)} walk={r > 0 && r < 1 ? c.sec * 6 : undefined} />
    </Stage>
  );
};
const casinoNight = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={92} text="HAVANA BECOMES A PLAYGROUND" o={ramp(c.abs, wf(194, "playground") - 0.4)} size={42} />}>
    <Casino /><F k="guest" x={760} y={1085} s={1.34} rightArm={osc(c.sec, 0.7, 110, 150)} /><F k="crowd" x={1160} y={1085} s={1.36} hat="fedora" hatColor="#f3ead2" coat="#f3ead2" trim="#1f1a3a" mood="happy" facing={-1} rightArm={osc(c.sec, 0.8, 80, 130)} />
  </Stage>
);
const gangsters = (c: Ctx) => (
  <Pics c={c} title="HOTELS, CASINOS AND GANGSTERS" host="smug" items={[
    { n: "casino57.jpg", x: 440, y: 420, w: 740, h: 480, rot: -1, cap: "A HAVANA CASINO, 1957", at: c.from + 0.05 },
    { n: "nacional.jpg", x: 420, y: 860, w: 480, h: 290, rot: 1, cap: "HOTEL NACIONAL, 2010", at: wf(194, "nightclubs") - 0.1 },
    { n: "lansky.jpg", x: 1130, y: 590, w: 540, h: 720, rot: 1.5, cap: "MEYER LANSKY, 1958", at: wf(194, "gangsters") - 0.1, focus: "50% 25%" },
  ]} />
);
const deadSeason = (c: Ctx) => {
  const k = ramp(c.abs, wf(195, "dead") - 0.8, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<><Tag x={560} y={92} text="HARVEST: A FEW MONTHS’ WAGES" o={ramp(c.abs, wf(195, "months") - 0.4)} size={36} /><Tag x={1420} y={92} text="THEN THE DEAD SEASON" o={k} size={40} /></>}>
      <CaneField /><rect x={-60} y={-60} width={2040} height={1200} fill="#5a4a2a" opacity={0.34 * k} />
      <F k="mambi" x={560} y={1085} s={1.38} holdR={k > 0.5 ? "none" : "sack"} mood={k > 0.5 ? "worried" : "calm"} rightArm={k > 0.5 ? 14 : osc(c.sec, 1, 30, 60)} nod={9 * k} /><F k="campesina" x={1000} y={1085} s={1.32} holdR="none" mood="worried" rightArm={20} nod={6 * k} /><F k="mambi" x={1430} y={1085} s={1.34} hat="none" hair="curly" hairColor="#2a211b" holdR="none" facing={-1} mood={k > 0.5 ? "worried" : "calm"} rightArm={osc(c.sec, 2, 16, 26)} />
    </Stage>
  );
};
const goldPhone = (c: Ctx) => <Photo c={c} n="gold_phone.jpg" cap="A GOLD-PLATED TELEPHONE" sub="a gift to Batista from the American company ITT · Museum of the Revolution, Havana" w={960} h={840} focus={[0.5, 0.4]} zoom={1.14} mood="surprised" />;
const palace = (c: Ctx) => <Photo c={c} n="palace57.jpg" cap="THE ATTACK ON THE PRESIDENTIAL PALACE" sub="Havana, 13 March 1957" w={1200} h={830} focus={[0.6, 0.6]} zoom={1.12} mood="grumpy" />;

// ---------------------------------------------------------------- b199–b205: the rebels
const moncada = (c: Ctx) => <Photo c={c} n="moncada_arrest.jpg" cap="FIDEL CASTRO UNDER ARREST" sub="July 1953, after the attack on the Moncada barracks" w={1200} h={830} focus={[0.4, 0.45]} zoom={1.14} mood="surprised" />;
const yacht = (c: Ctx) => {
  const b = osc(c.sec, 0.9, -7, 7);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 660]} over={<Tag x={960} y={92} text="BADLY OVERLOADED" o={ramp(c.abs, wf(199, "badly") - 0.3)} size={42} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#8fb4d4" /><Cloud x={420} y={240} s={1.3} /><Cloud x={1500} y={210} /><Water y={720} c="#1f7f9a" />
      <g transform={`translate(${lerp(900, 1010, c.t)} ${800 + b}) rotate(${osc(c.sec, 1.3, -4, 4)})`}>
        {[-330, -200, 200, 330].map((x, i) => <F key={x} k={i % 2 ? "raul" : "mambi"} x={x} y={-20} s={0.92} holdR="none" hat={i % 2 ? "beret" : "none"} coat="#5a6a3a" mood="worried" rightArm={osc(c.sec, 1, 20, 60, i)} />)}
        <g {...S}><rect x={-130} y={-230} width={260} height={150} rx={14} fill="#fdf6e2" /><rect x={-100} y={-200} width={86} height={64} fill="#cfeefb" /><rect x={14} y={-200} width={86} height={64} fill="#cfeefb" /></g>
        <F k="fidel" x={-60} y={-60} s={1.02} rightArm={osc(c.sec, 1, 90, 130)} /><F k="che" x={90} y={-55} s={0.98} mood="worried" rightArm={30} />
        <path d="M -480 -110 H 470 L 540 -140 Q 500 30 400 60 H -400 Q -470 20 -480 -110 Z" fill="#fdf6e2" {...S} strokeWidth={8} /><path d="M -474 -60 H 510" stroke="#26508f" strokeWidth={14} />
      </g>
      <path d="M -60 868 Q 200 838 460 868 T 980 868 T 1500 868 T 2020 868 V 1200 H -60 Z" fill="#1a6f8a" stroke={INK} strokeWidth={5} />
    </Stage>
  );
};
const sierra = (c: Ctx) => <Photo c={c} n="sierra.jpg" cap="THE REBELS IN THE MOUNTAINS" sub="standing: Fidel Castro · second from left: Che Guevara · kneeling: Raúl Castro" w={1200} h={830} focus={[0.4, 0.4]} zoom={1.12} />;
const raul = (c: Ctx) => <Photo c={c} n="raul_vilma.jpg" cap="REMEMBER RAÚL CASTRO" sub="1958, third from the left; beside him, his brother Fidel" w={1000} h={840} focus={[0.6, 0.4]} zoom={1.18} mood="happy" />;
const noArms = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={92} text="1958: NO MORE WEAPONS" o={ramp(c.abs, wf(202, "stopped") - 0.2)} size={44} />}>
    <Harbour />
    <F k="washington" x={560} y={1085} s={1.44} coat="#3a4a6a" beard="none" mood="stern" rightArm={osc(c.sec, 1.4, 84, 96)} /><g transform="translate(960 1040)" {...S}><rect x={-170} y={-190} width={340} height={190} fill="#a9804a" /><path d="M -170 -190 L 170 0 M 170 -190 L -170 0" /><rect x={-120} y={-126} width={240} height={62} fill="#fdf6e2" /><text y={-80} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={INK} stroke="none">WEAPONS</text></g>
    <F k="batista" holdR="none" x={1420} y={1085} s={1.44} facing={-1} mood="angry" rightArm={osc(c.sec, 0.9, 60, 96)} />
  </Stage>
);
const flight = (c: Ctx) => {
  const k = ramp(c.abs, wf(203, "got") - 0.1, 1.2), f = ramp(c.abs, wf(203, "fled") - 0.6, 5), px = lerp(1180, 2300, f), py = lerp(800, 420, f);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Chip text="1 JANUARY 1959 · THE FIRST HOURS" o={ramp(c.abs, c.from + 0.1)} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#141c3e" />{Array.from({ length: 46 }, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 131) % 560} r={2 + (i % 3)} fill="#fff" />)}
      {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${40 + i * 340} 830) scale(0.46)`}><House x={0} y={0} w={240} h={360 + (i % 2) * 80} c="#3a486c" dark lit={0.6} /></g>)}
      <rect x={-60} y={830} width={2040} height={370} fill="#3a3f52" {...S} /><path d="M -40 1010 H 1960" stroke="#fdf6e2" strokeWidth={10} strokeDasharray="90 60" />
      <g transform={`translate(${px} ${py}) rotate(${-14 * f})`} {...S}><path d="M -330 -40 Q -340 -110 -240 -110 H 230 Q 330 -100 370 -40 Q 330 10 230 14 H -240 Q -320 6 -330 -40 Z" fill="#dfe4ea" /><path d="M -330 -70 L -400 -210 L -320 -210 L -230 -110 Z" fill="#b8332a" /><path d="M -60 -10 L -150 120 L -60 120 L 90 -10 Z" fill="#aab2be" /><rect x={-190} y={-86} width={380} height={34} fill="#ffe28a" strokeWidth={3} /><circle cx={10} cy={62} r={26} fill="#4a5260" /></g>
      <g opacity={1 - ramp(k, 0.85, 0.15)}><F k="batista" holdR="none" x={lerp(330, 960, k)} y={1070} s={1.36} holdL="suitcase" mood="worried" walk={k > 0 && k < 1 ? c.sec * 9 : undefined} rightArm={40} /></g>
    </Stage>
  );
};
const entry = (c: Ctx) => (
  <Pics c={c} title="JANUARY 1959" host="happy" items={[
    { n: "fidel_entry.jpg", x: 400, y: 600, w: 560, h: 780, rot: -1.5, cap: "HAVANA, 8 JANUARY 1959", at: c.from + 0.05, focus: "60% 30%" },
    { n: "hilton_rebels.jpg", x: 1130, y: 600, w: 740, h: 560, rot: 1.5, cap: "REBELS IN THE HAVANA HILTON", at: wf(204, "crowds") - 0.4 },
  ]} />
);

// ---------------------------------------------------------------- b206–b210: Nixon
const inWashington = (c: Ctx) => <Photo c={c} n="fidel_washington.jpg" cap="FIDEL CASTRO ARRIVES IN WASHINGTON" sub="15 April 1959" w={720} h={850} focus={[0.5, 0.25]} zoom={1.12} mood="surprised" />;
const nixon = (c: Ctx) => {
  const h = c.sec * 1.6, a = ramp(c.abs, wf(208, "very") - 0.4), b = ramp(c.abs, wf(208, "discipline") - 0.9), l = ramp(c.abs, wf(210, "lead") - 0.5);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<>
      <g opacity={1 - l}><Tag x={1420} y={92} text="VERY NAIVE ABOUT COMMUNISM?" o={a} size={32} /><Tag x={1420} y={176} text="OR ALREADY UNDER ITS DISCIPLINE?" o={b} size={32} /></g>
      <Tag x={1420} y={120} text="HE KNOWS HOW TO LEAD" o={l} size={42} />
    </>}>
      <Room c="#3a5a4a" c2="#446654" /><g transform="translate(330 180)"><Cloth k="us48" h={140} /></g>
      <g transform="translate(940 390)" {...S}><circle r={96} fill="#fdf6e2" strokeWidth={9} /><path d={`M 0 0 L ${64 * Math.sin(h * 2)} ${-64 * Math.cos(h * 2)}`} strokeWidth={8} /><path d={`M 0 0 L ${42 * Math.sin(h / 6)} ${-42 * Math.cos(h / 6)}`} strokeWidth={12} /></g>
      <F k="fidel" x={560} y={1060} s={1.48} rightArm={osc(c.sec, 0.7, 60, 130)} leftArm={osc(c.sec, 0.9, 30, 80)} /><F k="nixon" x={1420} y={1060} s={1.46} facing={-1} mood={l > 0.5 ? "surprised" : "stern"} rightArm={osc(c.sec, 1.8, 44, 60)} nod={5} />
      <Table y={890} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b211–b219: one step harder every time
const stairs = (c: Ctx) => {
  const n = Math.min(4, Math.floor(c.t * 5.2));
  const L = [330, 470, 610, 750, 890], Y = (i: number) => 1010 - i * 88;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Tag x={960} y={92} text="ONE STEP HARDER EVERY TIME" o={ramp(c.abs, wf(211, "harder") - 0.6)} size={44} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#f0b48a" /><rect x={-60} y={1010} width={2040} height={200} fill="#8a5a3a" {...S} />
      {[1, 2, 3, 4].map((i) => <g key={i} {...S}><rect x={L[i] - 70} y={Y(i)} width={140} height={1010 - Y(i) + 4} fill="#fdf6e2" /><rect x={1920 - L[i] - 70} y={Y(i)} width={140} height={1010 - Y(i) + 4} fill="#fdf6e2" /></g>)}
      <F k="fidel" x={L[Math.min(4, n)]} y={Y(Math.min(4, n)) + 4} s={0.98} mood="angry" rightArm={osc(c.sec, 0.7, 80, 130)} /><F k="eisenhower" x={1920 - L[Math.max(0, n - 1)]} y={Y(Math.max(0, n - 1)) + 4} s={0.98} facing={-1} mood="angry" rightArm={osc(c.sec, 0.8, 80, 130)} />
    </Stage>
  );
};
const estates = (c: Ctx) => {
  const k = ramp(c.abs, wf(212, "broke") - 0.2, 0.8), b = popIn(c.abs, wf(212, "bonds") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={560} y={92} text="THE BIG ESTATES: BROKEN UP" o={k} size={38} /><Tag x={1420} y={92} text="PAID IN BONDS, NOT CASH" o={ramp(c.abs, wf(212, "bonds") - 0.2)} size={36} /></>}>
      <Hills />{[0, 1, 2].map((r) => [0, 1, 2, 3].map((q) => <rect key={`${r}${q}`} x={470 + q * 250 + (q - 1.5) * 26 * k} y={650 + r * 110 + r * 14 * k} width={250} height={110} fill={["#a9d66b", "#8cc552", "#c4dd6a"][(r + q) % 3]} stroke={INK} strokeWidth={lerp(0.01, 5, k)} />))}
      <F k="fidel" x={250} y={1085} s={1.44} rightArm={osc(c.sec, 1.1, 80, 110)} /><F k="planter" x={1660} y={1085} s={1.42} facing={-1} mood="angry" rightArm={osc(c.sec, 0.8, 60, 110)} />
      <g transform={`translate(1360 560) scale(${b}) rotate(5)`}><rect x={-150} y={-90} width={300} height={180} rx={8} fill="#dff0cf" {...S} /><text y={0} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={62} fill={INK}>BOND</text><text y={50} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={30} fill={INK}>pays later</text></g>
    </Stage>
  );
};
const Barrel: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`} {...S}><rect x={-62} y={-150} width={124} height={150} rx={12} fill="#3a4048" /><path d="M -62 -104 H 62 M -62 -48 H 62" /><text y={-64} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill={P.goldLight} stroke="none">OIL</text></g>;
const Bag: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`} {...S}><path d="M -66 0 Q -84 -80 -46 -140 L -56 -166 H 56 L 46 -140 Q 84 -80 66 0 Z" fill="#fdf6e2" /><text y={-54} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK} stroke="none">SUGAR</text></g>;
const deal = (c: Ctx) => {
  const k = ramp(c.abs, wf(213, "sugar") - 0.4, 1.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={92} text="SUGAR FOR OIL" o={ramp(c.abs, wf(213, "sugar") - 0.2)} size={46} />}>
      <Harbour /><g transform="translate(110 330)"><Cloth k="cu" h={130} /></g><g transform="translate(1550 330)"><Cloth k="su" h={130} /></g>
      <F k="fidel" x={330} y={1085} s={1.42} rightArm={osc(c.sec, 1, 70, 96)} /><F k="khrushchev" x={1590} y={1085} s={1.42} facing={-1} mood="happy" rightArm={osc(c.sec, 1.1, 70, 96)} />
      {[0, 1].map((i) => <Bag key={i} x={lerp(600, 1180, k) + i * 140} y={1080 - Math.sin(k * Math.PI) * 60} />)}{[0, 1].map((i) => <Barrel key={i} x={lerp(1320, 640, k) - i * 140 + 20} y={900 - Math.sin(k * Math.PI) * 60} />)}
    </Stage>
  );
};
const refinery = (c: Ctx) => {
  const k = ramp(c.abs, wf(214, "took") - 0.2, 0.4), s = ramp(c.abs, wf(215, "cut") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={580} y={92} text="CASTRO TAKES THE REFINERIES" o={k} size={36} /><Tag x={1440} y={92} text="WASHINGTON CUTS THE SUGAR" o={s} size={36} /></>}>
      <Hills sky="#f3c9a0" c="#b8a05a" />
      <g transform="translate(960 930)" {...S}><rect x={-430} y={-240} width={200} height={240} rx={16} fill="#dfe4ea" /><rect x={-200} y={-300} width={180} height={300} rx={16} fill="#c4cad4" /><rect x={60} y={-520} width={70} height={520} fill="#aab2be" /><rect x={170} y={-430} width={70} height={430} fill="#dfe4ea" /><path d="M -330 -240 V -280 H -110 M -20 -160 H 60 M 130 -220 H 170" fill="none" strokeWidth={16} /><path d={`M 95 -520 Q ${95 + osc(c.sec, 0.5, -22, 22)} -590 100 -640 Q 140 -580 118 -520 Z`} fill="#ff9a3c" /><rect x={280} y={-190} width={190} height={190} fill="#c9563f" /></g>
      <g transform="translate(860 700)"><line x1={0} y1={0} x2={0} y2={-330} {...S} strokeWidth={10} opacity={k} /><g transform={`translate(4 ${lerp(-100, -330, k)})`} opacity={k}><Cloth k="cu" h={110} /></g></g>
      <F k="fidel" x={330} y={1085} s={1.44} rightArm={osc(c.sec, 0.9, 96, 140)} /><F k="eisenhower" x={1620} y={1085} s={1.42} facing={-1} mood="angry" rightArm={osc(c.sec, 1, 60, 96)} />
    </Stage>
  );
};
const elMundo = (c: Ctx) => <Photo c={c} n="expropriation.jpg" cap="“FORCED EXPROPRIATION OF INDUSTRIES AND BUSINESSES”" sub="El Mundo, Havana, October 1960" w={1060} h={828} focus={[0.5, 0.5]} zoom={1} mood="surprised" />;
const broken = (c: Ctx) => {
  const a = ramp(c.abs, wf(217, "banned") - 0.2, 0.4), b = ramp(c.abs, wf(218, "broke") - 0.2, 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={520} y={92} text="OCT 1960: EXPORTS BANNED" o={a} size={36} /><Tag x={1420} y={92} text="JAN 1961: RELATIONS BROKEN" o={b} size={36} /></>}>
      <Harbour /><g {...S}><rect x={860} y={330} width={200} height={760} fill="#c9563f" opacity={a} />{a > 0.5 && [0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M 860 ${430 + i * 100} H 1060 M ${900 + (i % 2) * 60} ${330 + i * 100} V ${430 + i * 100}`} strokeWidth={4} />)}</g>
      <F k="fidel" x={400} y={1085} s={1.44} facing={b > 0.5 ? -1 : 1} mood="angry" rightArm={osc(c.sec, 1, 60, 100)} /><F k="eisenhower" x={1500} y={1085} s={1.44} facing={b > 0.5 ? 1 : -1} mood="angry" rightArm={osc(c.sec, 1.1, 60, 100)} />
    </Stage>
  );
};
const claims = (c: Ctx) => {
  const n = Math.round(5900 * ramp(c.abs, wf(219, "six") - 0.6, 1.2)), v = ramp(c.abs, wf(219, "worth") - 0.1), u = ramp(c.abs, wf(220, "never") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[860, 600]} over={<Narrator c={c} mood="surprised" />}>
      <Room c="#4a5a6a" c2="#546676" /><Table y={880} />
      {Array.from({ length: 5 }, (_, q) => Array.from({ length: Math.round(9 * ramp(c.abs, c.from + 0.2 + q * 0.2, 1)) }, (_, i) => <rect key={`${q}${i}`} x={180 + q * 260 + ((i * 7) % 12)} y={846 - i * 30} width={210} height={38} rx={4} fill={i % 2 ? "#fdf6e2" : "#efe2c0"} {...S} strokeWidth={4} />))}
      <g transform="translate(760 250)"><rect x={-460} y={-130} width={920} height={250} rx={22} fill={INK} stroke={P.goldLight} strokeWidth={8} /><text y={-20} textAnchor="middle" fontFamily={NUM} fontSize={86} fill={P.goldLight}>{n > 5880 ? "ALMOST 6,000 CLAIMS" : `${n.toLocaleString("en-US")} CLAIMS`}</text><text y={80} textAnchor="middle" fontFamily={NUM} fontSize={76} fill="#fdf6e2" opacity={v}>MORE THAN $1.8 BILLION</text></g>
      <g opacity={u} transform={`translate(760 650) rotate(-7) scale(${lerp(1.6, 1, u)})`}><rect x={-330} y={-80} width={660} height={160} rx={16} fill="#fdf6e2" fillOpacity={0.92} stroke={P.crimson} strokeWidth={12} /><text y={34} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={96} fill={P.crimson}>NEVER PAID</text></g>
    </Stage>
  );
};

export const p7: Shot[] = [
  { b: 192, kind: "draw", note: "Batista kicks over the ballot box, soldiers behind him; a Washington man shakes hands; March 1952", draw: coup, sfx: [[0.25, "stamp"], [0.6, "card"]] },
  { b: 194, kind: "draw", note: "A neon casino, dancing guests; HAVANA BECOMES A PLAYGROUND", draw: casinoNight, sfx: [[0.3, "card"]] },
  { b: 194, at: wf(194, "There") - 0.3, kind: "draw", note: "Archive wall: a casino in 1957, the Hotel Nacional, Meyer Lansky; host", draw: gangsters, sfx: [[0.03, "archive"], [0.25, "archive"], [0.5, "archive"]] },
  { b: 195, kind: "draw", note: "Cane workers: the light goes brown; THE DEAD SEASON", draw: deadSeason, sfx: [[0.35, "card"], [0.85, "card"]] },
  { b: 196, kind: "draw", note: "Archive: the gold telephone that ITT gave Batista; host", draw: goldPhone, sfx: [[0.02, "archive"]] },
  { b: 197, kind: "draw", note: "Archive: the attack on the Presidential Palace, March 1957; host", draw: palace, sfx: [[0.02, "archive"]] },
  {
    b: 198, kind: "map", map: "carib", note: "Map: the Sierra Maestra in eastern Cuba", c0: [-78.8, 21.4], z0: 1.8, c1: [-77.0, 20.4], z1: 2.6,
    layers: [{ text: [-80.4, 22.3], label: "CUBA", size: 56, at: 0.05 }, { pulse: [-76.9, 20.0], color: P.gold, at: 0.15 }, { text: [-76.9, 19.35], label: "SIERRA MAESTRA", size: 40, at: 0.2 }],
  },
  { b: 199, kind: "draw", note: "Archive: Castro under arrest, July 1953; host", draw: moncada, sfx: [[0.02, "archive"]] },
  { b: 199, at: wf(199, "sailed") - 0.4, kind: "draw", note: "The overloaded yacht rolls through the waves", draw: yacht, sfx: [[0.05, "sea"], [0.6, "card"]] },
  { b: 200, kind: "draw", note: "Archive: the rebels in the mountains: Fidel, Che, Raúl; host", draw: sierra, sfx: [[0.02, "archive"]] },
  { b: 201, kind: "draw", note: "Archive: Raúl Castro in 1958; host", draw: raul, sfx: [[0.02, "archive"]] },
  { b: 202, kind: "draw", note: "The Washington man keeps the crate of weapons from Batista", draw: noArms, sfx: [[0.6, "stamp"]] },
  { b: 203, kind: "draw", note: "Night airfield: Batista runs with a suitcase, the plane takes off", draw: flight, sfx: [[0.85, "jet"]] },
  { b: 204, kind: "draw", note: "Archive wall: Castro enters Havana, rebels in the Hilton lobby; host", draw: entry, sfx: [[0.04, "archive"], [0.6, "archive"]] },
  { b: 205, kind: "close", note: "Host close-up: SO WHAT WAS HE?", heading: "SO WHAT WAS HE?", mood: "smug" },
  { b: 206, kind: "draw", note: "Archive: Castro arrives in Washington, 15 April 1959; host", draw: inWashington, sfx: [[0.02, "archive"]] },
  { b: 207, kind: "draw", note: "Castro talks, Nixon listens, the clock races; NAIVE? / UNDER ITS DISCIPLINE? / HE KNOWS HOW TO LEAD", draw: nixon, sfx: [[0.35, "card"], [0.55, "card"], [0.9, "card"]] },
  { b: 211, kind: "draw", note: "Two flights of steps: Castro and Eisenhower climb in turn", draw: stairs, sfx: [[0.2, "pin"], [0.4, "pin"], [0.6, "pin"], [0.8, "pin"]] },
  { b: 212, kind: "draw", note: "Big estates split into plots, an angry landowner gets a BOND", draw: estates, sfx: [[0.15, "card"], [0.75, "paper"]] },
  { b: 213, kind: "draw", note: "Sugar bags and oil barrels change hands between Castro and Khrushchev", draw: deal, sfx: [[0.6, "card"]] },
  { b: 214, kind: "draw", note: "The refinery gets a Cuban flag; Washington cuts the sugar", draw: refinery, sfx: [[0.5, "stamp"], [0.78, "stamp"]] },
  { b: 216, kind: "draw", note: "Archive: El Mundo front page, October 1960; host", draw: elMundo, sfx: [[0.02, "archive"]] },
  { b: 217, kind: "draw", note: "A wall rises on the shore between Castro and Eisenhower, who turn away", draw: broken, sfx: [[0.3, "stamp"], [0.75, "stamp"]] },
  { b: 219, kind: "draw", note: "Piles of claims: ALMOST 6,000 · MORE THAN $1.8 BILLION · NEVER PAID; host", draw: claims, sfx: [[0.15, "paper"], [0.6, "card"], [0.92, "stamp"]] },
];
void Lectern;
