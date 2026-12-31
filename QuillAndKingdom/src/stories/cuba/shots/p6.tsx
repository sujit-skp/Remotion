// Part 6 (12:30–15:00) = chapter 6 "The Rent" (Guantánamo, 1903–1974) and the start of "The Playground" (b163–b191).
import type { Ctx, Shot } from "../../../kit/film";
import { PL } from "../kit";
import { Car, Cheque, Chip, Cloth, Desk, F, Fence, INK, Malecon, NUM, Narrator, P, Photo, Pics, S, Stage, TITLE, Tag, Words, lerp, osc, ramp, wf } from "../draw";
import { Room, Table } from "./p2";
import { Hills } from "./p3";
import { Key } from "./p5";

const Money: React.FC<{ x: number; y: number; text: string; s?: number; sub?: string }> = ({ x, y, text, s = 1, sub }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-330} y={-110} width={660} height={210} rx={22} fill={INK} stroke={P.goldLight} strokeWidth={8} /><text y={sub ? 32 : 50} textAnchor="middle" fontFamily={NUM} fontSize={sub ? 128 : 150} fill={P.goldLight}>{text}</text>{sub && <text y={80} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill="#fdf6e2">{sub}</text>}</g>
);
const Coins: React.FC<{ x: number; y: number; n: number }> = ({ x, y, n }) => <g transform={`translate(${x} ${y})`}>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${(i % 3) * 3 - 3} ${-i * 26})`} {...S}><path d="M -76 0 V 22 Q 0 52 76 22 V 0 Z" fill="#d9a030" /><ellipse rx={76} ry={24} fill={P.goldLight} /></g>)}</g>;
/** the lease: a big page with lines and a gold seal */
const Lease: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-346} y={-296} width={700} height={620} rx={10} fill="#000" opacity={0.2} /><rect x={-360} y={-310} width={700} height={620} rx={10} fill="#fdf6e2" {...S} strokeWidth={7} /><text x={-10} y={-226} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={56} fill={INK}>THE LEASE · 1934</text><path d="M -310 -196 H 290" stroke={INK} strokeWidth={5} />{children}</g>
);

// ---------------------------------------------------------------- b164–b169: the bay
const gitmo16 = (c: Ctx) => <Photo c={c} n="gitmo_1916.jpg" cap="THE NAVAL BASE AT GUANTÁNAMO" sub="photographed in 1916" w={1200} h={830} focus={[0.5, 0.6]} zoom={1.12} />;
const wording = (c: Ctx) => {
  const u = wf(168, "ultimate"), j = wf(168, "complete"), l = ramp(c.abs, wf(168, "Cuban") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<>
      <Words c={c} x={60} y={90} w={820} size={62} lines={["CUBA: “ULTIMATE", "SOVEREIGNTY”"]} at={[u - 0.2, u + 0.3]} who="the lease of 1903" />
      <Words c={c} x={1030} y={90} w={830} size={54} color={P.crimson} lines={["USA: “COMPLETE JURIS-", "DICTION AND CONTROL”"]} at={[j - 0.2, j + 0.4]} who="the same lease" />
      <Tag x={960} y={1020} text="CUBAN LAND · NO CUBAN SAY" o={l} size={44} />
    </>}>
      <rect x={-60} y={-200} width={2040} height={500} fill="#6cc7ea" /><g transform="translate(0 125)"><Fence /></g>
    </Stage>
  );
};
const gold = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={92} text="THE RENT, IN GOLD COIN" o={ramp(c.abs, wf(169, "rent") - 0.1)} size={42} />}>
    <Room c="#4a6a5a" c2="#547664" />
    <F k="washington" x={330} y={1060} s={1.42} rightArm={osc(c.sec, 1.3, 76, 92)} /><F k="delegate" x={1590} y={1060} s={1.42} facing={-1} rightArm={osc(c.sec, 1.6, 60, 74)} />
    <Table y={880} />{[0, 1, 2, 3].map((i) => <Coins key={i} x={700 + i * 175} y={850} n={Math.round((3 + (i % 2) * 2) * ramp(c.abs, c.from + 0.3 + i * 0.25, 0.6))} />)}
    <g opacity={ramp(c.abs, wf(169, "two") - 0.2)}><Money x={960} y={400} text="$2,000" sub="A YEAR" /></g>
  </Stage>
);

// ---------------------------------------------------------------- b170–b178: 1933 and 1934
const rev33 = (c: Ctx) => (
  <Pics c={c} title="1933: MACHADO FALLS" host="surprised" items={[
    { n: "machado.jpg", x: 440, y: 590, w: 720, h: 600, rot: -1.5, cap: "MACHADO IN WASHINGTON, 1925", at: c.from + 0.05, focus: "55% 45%" },
    { n: "sergeants33.jpg", x: 1180, y: 600, w: 700, h: 560, rot: 1.5, cap: "LEADERS OF THE 1933 REVOLT", at: wf(170, "revolution") - 0.1, focus: "50% 40%" },
  ]} />
);
const goodNeighbour = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={92} text="THE “GOOD NEIGHBOR”" o={ramp(c.abs, wf(171, "good") - 0.3)} size={44} />}>
    <Hills />
    <F k="fdr" x={470} y={1050} s={1.46} rightArm={osc(c.sec, 0.8, 120, 152)} leftArm={20} /><F k="delegate" x={1450} y={1050} s={1.42} facing={-1} mood="calm" rightArm={osc(c.sec, 1.2, 60, 100)} />
    <g {...S}>{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M ${-30 + i * 160} 1200 V 870 L ${20 + i * 160} 820 L ${70 + i * 160} 870 V 1200 Z`} fill="#fdf6e2" />)}<rect x={-60} y={930} width={2040} height={34} fill="#fdf6e2" /></g>
  </Stage>
);
const plattGone = (c: Ctx) => {
  const k = ramp(c.abs, wf(172, "gone") - 0.3, 0.4), t = ramp(c.abs, wf(173, "key") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[860, 560]} over={<><Chip text="MAY 1934 · A NEW TREATY" o={ramp(c.abs, c.from + 0.1)} /><Narrator c={c} mood="happy" /></>}>
      <Desk>
        <g transform="translate(520 470) rotate(-3)"><rect x={-300} y={-300} width={600} height={580} rx={8} fill="#fdf6e2" {...S} strokeWidth={7} /><text y={-210} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={50} fill={INK}>THE PLATT</text><text y={-150} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={50} fill={INK}>AMENDMENT</text>{[-90, -40, 10, 60, 110, 160, 210].map((y) => <path key={y} d={`M -240 ${y} H 240`} stroke="#8a7a5a" strokeWidth={6} />)}
          <g opacity={k} transform={`rotate(-14) scale(${lerp(1.7, 1, k)})`}><rect x={-240} y={-66} width={480} height={136} rx={14} fill="#fdf6e2" fillOpacity={0.85} stroke={P.crimson} strokeWidth={11} /><text y={34} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={96} fill={P.crimson}>GONE</text></g></g>
        <g opacity={t}><Key x={1010} y={480} s={1.05} rot={8} /><path d="M 930 380 L 1330 620 M 1330 380 L 930 620" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M 930 380 L 1330 620 M 1330 380 L 930 620" stroke={P.crimson} strokeWidth={21} strokeLinecap="round" /></g>
      </Desk>
    </Stage>
  );
};
const lease34 = (c: Ctx) => {
  const a = ramp(c.abs, wf(176, "both") - 0.3), b = ramp(c.abs, wf(176, "Americans") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[860, 560]} over={<Narrator c={c} mood="surprised" />}>
      <Desk><Lease x={700} y={520} s={1.35}>
        <text x={-10} y={-130} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={42} fill={INK}>stays in force until…</text>
        <g opacity={a}><rect x={-335} y={-80} width={650} height={110} rx={12} fill="#dcebf7" {...S} /><text x={-10} y={-10} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={37} fill="#26508f">BOTH AGREE TO CHANGE IT</text></g>
        <text x={-10} y={86} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={38} fill={INK} opacity={b}>or</text>
        <g opacity={b}><rect x={-335} y={116} width={650} height={110} rx={12} fill="#f9dcd6" {...S} /><text x={-10} y={186} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={42} fill={P.crimson}>THE AMERICANS LEAVE</text></g>
      </Lease></Desk>
    </Stage>
  );
};
const tenant = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[1100, 640]} over={<><Tag x={380} y={92} text="ONE TENANT" o={ramp(c.abs, wf(177, "tenant") - 0.4)} size={38} /><Tag x={860} y={92} text="NO END DATE" o={ramp(c.abs, wf(178, "end") - 0.4)} size={38} /><Tag x={1450} y={92} text="THE LANDLORD CAN’T SAY NO" o={ramp(c.abs, wf(178, "cannot") - 0.4)} size={34} /></>}>
    <Fence />
    <F k="delegate" x={360} y={1085} s={1.42} mood="angry" rightArm={osc(c.sec, 0.9, 80, 130)} /><F k="usSailor" x={1420} y={1085} s={1.42} facing={-1} mood="smug" rightArm={osc(c.sec, 1.8, 24, 44)} />
  </Stage>
);

// ---------------------------------------------------------------- b179–b186: the price of gold, the cheque, the boy
const usd = (v: number) => "$" + Math.round(v).toLocaleString("en-US");
const rises = (c: Ctx) => {
  const a = ramp(c.abs, wf(180, "three", 0) - 0.3, 1.4), b = ramp(c.abs, wf(181, "adjusted") - 0.1, 1), d = ramp(c.abs, wf(181, "four") - 0.4, 0.9);
  const v = 2000 + 1386 * a + 290 * b + 409 * d, y = d > 0 ? 1974 : Math.round(lerp(1934, 1973, ramp(c.abs, wf(181, "In"), 1.4))); // $2,000 → $3,386 (1934) → $3,676 (1973) → $4,085 (1974)
  const H = 520, bar = (v / 4600) * H;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<><Chip text="THE RENT FOLLOWS THE PRICE OF GOLD" o={ramp(c.abs, c.from + 0.1)} /><Narrator c={c} mood={d > 0.5 ? "smug" : "happy"} /></>}>
      <Room c="#3a4a6a" c2="#445676" />
      <g {...S}><path d="M 260 240 V 880 H 900" fill="none" stroke="#fdf6e2" strokeWidth={9} /><rect x={400} y={880 - bar} width={340} height={bar} fill={P.goldLight} /></g>{Array.from({ length: Math.floor(bar / 46) }, (_, i) => <path key={i} d={`M 404 ${868 - i * 46} H 736`} stroke="#c9972f" strokeWidth={5} />)}
      <Money x={1190} y={430} text={usd(v)} s={1.05} sub="A YEAR" /><g transform="translate(1190 690)"><rect x={-150} y={-70} width={300} height={130} rx={16} fill="#fdf6e2" {...S} /><text y={36} textAnchor="middle" fontFamily={NUM} fontSize={104} fill={INK}>{y}</text></g>
    </Stage>
  );
};
const parking = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={560} y={92} text="ABOUT $11 A DAY" o={ramp(c.abs, wf(182, "eleven") - 0.3)} size={46} /><Tag x={1380} y={92} text="FOR 45 SQUARE MILES" o={ramp(c.abs, wf(182, "forty-five") - 0.3)} size={42} /></>}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#8fc4e6" />{Array.from({ length: 9 }, (_, i) => <g key={i} {...S}><rect x={-30 + i * 225} y={190 + ((i * 83) % 170)} width={205} height={800} fill={["#8a7a9a", "#a86a54", "#6a8aa8", "#b8a07a"][i % 4]} />{[0, 1, 2, 3, 4].map((r) => [0, 1, 2].map((q) => <rect key={`${r}${q}`} x={-6 + i * 225 + q * 62} y={240 + ((i * 83) % 170) + r * 84} width={36} height={48} fill="#ffe8a0" strokeWidth={3} />))}</g>)}
    <rect x={-60} y={770} width={2040} height={430} fill="#6a6e78" {...S} />{[180, 700, 1220, 1740].map((x) => <path key={x} d={`M ${x} 800 L ${x - 60} 1120`} stroke="#fdf6e2" strokeWidth={14} />)}
    <Car x={970} y={1000} s={1.35} c="#4fb3c4" />
    <g transform="translate(420 1010)" {...S}><rect x={-12} y={-250} width={24} height={250} fill="#4a5260" /><rect x={-150} y={-440} width={300} height={200} rx={20} fill="#26508f" /><text y={-326} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={110} fill="#fff" stroke="none">P</text><text y={-270} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill="#fff" stroke="none">MANHATTAN</text></g>
    <F k="crowd" x={1500} y={1085} s={1.36} facing={-1} hat="fedora" mood="surprised" coat="#8a5a3a" rightArm={osc(c.sec, 1, 80, 120)} leftArm={osc(c.sec, 1, 60, 90)} />
  </Stage>
);
const cashing = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={92} text="FOR NOW, CUBA CASHES IT" o={ramp(c.abs, wf(184, "cashing") - 0.6)} size={42} />}>
    <Room c="#5a7a6a" c2="#648674" /><g transform="translate(200 190)"><Cloth k="cu" h={140} /></g>
    <F k="delegate" x={400} y={1060} s={1.42} holdR="none" rightArm={osc(c.sec, 1.4, 70, 84)} mood="calm" /><F k="teller" x={1560} y={1060} s={1.42} facing={-1} rightArm={osc(c.sec, 0.9, 60, 90)} />
    <Table y={890} /><Cheque x={700} y={470} s={0.62} rot={-3} year="1934" amount="$3,386" words="three thousand, three hundred and eighty-six" />
  </Stage>
);
const boy = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[960, 760]} over={<><Tag x={560} y={92} text="SEVEN YEARS OLD IN 1934" o={ramp(c.abs, wf(185, "seven") - 0.2)} size={38} /><Tag x={1420} y={92} text="FIDEL CASTRO" o={ramp(c.abs, wf(186, "Fidel") - 0.3)} size={48} /></>}>
    <Hills />
    <g transform="translate(1420 930)" {...S}><rect x={-330} y={-330} width={660} height={330} fill="#f9d56e" /><path d="M -380 -320 L 0 -500 L 380 -320 Z" fill="#c9563f" />{[-250, -90, 170].map((x) => <rect key={x} x={x} y={-240} width={90} height={120} fill="#cfeefb" />)}<rect x={40} y={-210} width={96} height={210} fill="#7a4a28" />{[-300, -150, 20, 160, 300].map((x) => <path key={x} d={`M ${x} -320 V 0`} stroke="#fdf6e2" strokeWidth={15} />)}</g>
    <F k="landowner" x={420} y={1085} s={1.42} rightArm={osc(c.sec, 1.8, 24, 40)} /><F k="boyFidel" x={880} y={1080} s={0.98} rightArm={osc(c.sec, 1, 70, 120)} mood="smug" />
  </Stage>
);

// ---------------------------------------------------------------- b187–b191: Havana in the fifties
const malecon55 = (c: Ctx) => <Photo c={c} n="malecon55.png" cap="HAVANA, THE MALECÓN" sub="about 1955" w={1240} h={790} focus={[0.4, 0.5]} zoom={1.12} mood="happy" />;
const richer = (c: Ctx) => {
  const T: [string, number][] = [["ONE OF THE RICHER COUNTRIES", wf(188, "richer") - 0.4], ["HIGHWAYS · TELEVISION", wf(189, "highways") - 0.2], ["A LARGE MIDDLE CLASS", wf(189, "middle") - 0.3]];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>{T.map(([t, at], i) => <Tag key={t} x={960} y={90 + i * 88} text={t} o={ramp(c.abs, at)} size={i ? 34 : 42} dark={i === 0} />)}</>}>
      <Malecon />
      <F k="canel" x={420} y={1085} s={1.36} coat="#f3ead2" trim="#b8332a" hairColor="#2a211b" glasses={false} mood="happy" rightArm={osc(c.sec, 1, 110, 145)} /><F k="mother" x={760} y={1085} s={1.32} holdR="none" mood="happy" rightArm={osc(c.sec, 1.2, 40, 70)} />
      <g transform="translate(1440 1010)" {...S}><rect x={-150} y={-210} width={300} height={210} rx={18} fill="#7a4a28" /><rect x={-122} y={-184} width={190} height={156} rx={22} fill="#cfeefb" /><circle cx={108} cy={-150} r={16} fill={P.gold} /><circle cx={108} cy={-100} r={16} fill={P.gold} /><path d="M -40 -210 L -110 -300 M 20 -210 L 90 -300" /><g transform="translate(-28 -44) scale(0.36)"><F k="mother" x={0} y={40} s={1} holdR="none" mood="happy" rightArm={osc(c.sec, 0.8, 90, 140)} /></g></g>
    </Stage>
  );
};
const slums = (c: Ctx) => <Photo c={c} n="slums54.jpg" cap="BESIDE HAVANA’S BASEBALL STADIUM, 1954" sub="the tower behind the shacks advertises a casino" w={880} h={850} focus={[0.45, 0.4]} zoom={1.12} mood="grumpy" />;
const batista = (c: Ctx) => <Photo c={c} n="batista.jpg" cap="FULGENCIO BATISTA" sub="visiting Washington, November 1938" w={1010} h={840} focus={[0.6, 0.35]} zoom={1.12} mood="smug" />;

export const p6: Shot[] = [
  { b: 163, kind: "close", note: "Host close-up: SOMETHING OUTLIVED THEM ALL", heading: "SOMETHING OUTLIVED THEM ALL", mood: "smug" },
  {
    b: 164, kind: "map", map: "carib", note: "Map: eastern Cuba, Guantánamo Bay", c0: [-77.8, 21.2], z0: 1.9, c1: [-75.8, 20.4], z1: 2.7,
    layers: [{ text: [-79.0, 22.0], label: "CUBA", size: 56, at: 0.05 }, { pulse: PL.guantanamo, color: P.gold, at: 0.35 }, { city: PL.guantanamo, label: "Guantánamo Bay", dx: -130, dy: 70, t: wf(165, "Guantánamo") - 0.2 }],
  },
  { b: 166, kind: "draw", note: "Archive: the base in 1916; host", draw: gitmo16, sfx: [[0.02, "archive"]] },
  { b: 167, kind: "draw", note: "The fence, Cuba's flag and the American flag; two quote cards from the lease; CUBAN LAND · NO CUBAN SAY", draw: wording, sfx: [[0.25, "card"], [0.5, "card"], [0.75, "stamp"]] },
  { b: 169, kind: "draw", note: "Gold coins stack on the table; $2,000 A YEAR", draw: gold, sfx: [[0.3, "pin"], [0.45, "card"]] },
  { b: 170, kind: "draw", note: "Archive wall: Machado in Washington, the leaders of the 1933 revolt; host", draw: rev33, sfx: [[0.04, "archive"], [0.35, "archive"]] },
  { b: 171, kind: "draw", note: "Roosevelt and a Cuban wave over a white garden fence; THE “GOOD NEIGHBOR”", draw: goodNeighbour, sfx: [[0.85, "card"]] },
  { b: 172, kind: "draw", note: "The Platt Amendment is stamped GONE, the key is crossed out; May 1934; host", draw: plattGone, sfx: [[0.38, "stamp"], [0.75, "stamp"]] },
  { b: 174, kind: "close", note: "Host close-up: SO NOT THAT ARGUMENT", heading: "SO IT ISN'T THAT ARGUMENT", mood: "smug" },
  { b: 175, kind: "draw", note: "The lease of 1934: until both agree, or the Americans leave; host", draw: lease34, sfx: [[0.55, "card"], [0.85, "card"]] },
  { b: 177, kind: "draw", note: "At the fence: an angry landlord, a relaxed sailor; ONE TENANT / NO END DATE / CAN'T SAY NO", draw: tenant, sfx: [[0.3, "card"], [0.5, "card"], [0.8, "card"]] },
  { b: 179, kind: "draw", note: "A bar of gold grows: $2,000 → $3,386 → $4,085, 1934 → 1974; host", draw: rises, sfx: [[0.5, "card"], [0.92, "stamp"]] },
  { b: 182, kind: "draw", note: "A Manhattan parking space; ABOUT $11 A DAY / FOR 45 SQUARE MILES", draw: parking, sfx: [[0.15, "card"], [0.4, "card"]] },
  { b: 184, kind: "draw", note: "A Cuban official cashes the cheque at a bank desk", draw: cashing, sfx: [[0.3, "paper"]] },
  { b: 185, kind: "draw", note: "Little Fidel beside his father's big country house", draw: boy, sfx: [[0.3, "card"], [0.85, "card"]] },
  { b: 187, kind: "draw", note: "Archive: the Malecón about 1955; host", draw: malecon55, sfx: [[0.02, "archive"]] },
  { b: 188, kind: "draw", note: "Colourful Havana with cars, a couple, a television; three tags", draw: richer, sfx: [[0.3, "card"], [0.6, "card"], [0.8, "card"]] },
  { b: 190, kind: "draw", note: "Archive: shacks beside the stadium, 1954; host", draw: slums, sfx: [[0.02, "archive"]] },
  { b: 191, kind: "draw", note: "Archive: Batista in Washington, 1938; host", draw: batista, sfx: [[0.02, "archive"]] },
];
