// Part 2 (2:30–5:00) = chapter 2 "The Apple": the two doors, Adams's letter, Polk's offer, the Ostend paper (b35–b64).
import type { Ctx, Shot } from "../../../kit/film";
import { PL } from "../kit";
import { Apple, CaneField, Chip, Cloth, Cloud, Desk, F, Folder, INK, Island, Narrator, P, Photo, S, Stage, TITLE, Tag, Water, Words, lerp, osc, popIn, ramp, wf } from "../draw";

export const Room: React.FC<{ c?: string; c2?: string; floor?: string }> = ({ c = "#4f7a6a", c2 = "#5a8876", floor = "#7a4a34" }) => (
  <g><rect x={-60} y={-60} width={2040} height={1200} fill={c} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 170 - 40} y={-60} width={80} height={1000} fill={c2} />)}<rect x={-60} y={930} width={2040} height={260} fill={floor} {...S} /></g>
);
export const Table: React.FC<{ y: number; x0?: number; x1?: number; c?: string }> = ({ y, x0 = -60, x1 = 1980, c = "#8a4f2c" }) => (
  <g {...S}><rect x={x0 + 20} y={y + 40} width={x1 - x0 - 40} height={400} fill={c} /><rect x={x0} y={y - 24} width={x1 - x0} height={70} rx={8} fill="#b0703e" /></g>
);
const Tree: React.FC<{ x: number; y: number; sway?: number; apple?: boolean }> = ({ x, y, sway = 0, apple = true }) => (
  <g transform={`translate(${x} ${y})`} {...S}>
    <path d="M -50 0 Q -26 -200 -34 -380 L 40 -380 Q 30 -200 60 0 Z" fill="#8a5a34" />
    <g transform={`rotate(${sway} 0 -380)`}><path d="M -330 -430 Q -400 -560 -260 -620 Q -220 -780 -40 -760 Q 120 -830 230 -700 Q 380 -680 350 -520 Q 380 -400 220 -390 Q 100 -330 0 -380 Q -160 -320 -330 -430 Z" fill="#5fae52" />{apple && [[-200, -500], [-60, -640], [120, -480], [230, -590], [-110, -430]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={27} fill="#d8392f" strokeWidth={4} />)}</g>
  </g>
);

// ---------------------------------------------------------------- b37: whoever holds Havana stands in the doorway
const doorway = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.08} focus={[960, 560]} over={<Tag x={960} y={92} text="HAVANA = AMERICA’S DOORWAY" o={ramp(c.abs, wf(37, "doorway") - 0.6)} size={40} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#c9956a" />{Array.from({ length: 9 }, (_, r) => <path key={r} d={`M -60 ${r * 130} H 1980`} stroke="#b07f56" strokeWidth={6} />)}
    <rect x={560} y={170} width={800} height={790} fill="#7fd0ee" {...S} /><svg x={560} y={170} width={800} height={790} viewBox="560 170 800 790"><Cloud x={760 + c.sec * 10} y={320} s={0.9} /><Water y={640} /></svg>
    <path d="M 500 960 L 500 110 L 1420 110 L 1420 960 L 1350 960 L 1350 180 L 570 180 L 570 960 Z" fill="#7a4a28" {...S} />
    <rect x={-60} y={950} width={2040} height={240} fill="#8a5a3a" {...S} />
    <F k="usSailor" x={250} y={1080} s={1.25} mood="worried" rightArm={osc(c.sec, 1.6, 60, 85)} />
    <F k="usSailor" x={960} y={1050} s={1.4} hat="none" ghost="#26304a" holdR="none" rightArm={osc(c.sec, 2, 96, 104)} leftArm={osc(c.sec, 2, 96, 104)} />
    <text x={960} y={560} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={130} fill={P.goldLight} stroke={INK} strokeWidth={4}>?</text>
  </Stage>
);
const adamsPhoto = (c: Ctx) => <Photo c={c} n="adams.jpg" cap="JOHN QUINCY ADAMS" sub="Secretary of State in 1823 · photographed twenty years later" w={720} h={850} focus={[0.5, 0.25]} zoom={1.14} />;

// ---------------------------------------------------------------- b40: Spain weakens, Britain reaches
const reach = (c: Ctx) => {
  const f = ramp(c.abs, wf(40, "breaking") - 0.2, 1.4), g = ramp(c.abs, wf(40, "Britain") - 0.4, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 660]} over={<>
      <Tag x={330} y={92} text="SPAIN’S EMPIRE BREAKS UP" o={f} size={30} /><Tag x={1500} y={92} text="WOULD BRITAIN TAKE CUBA?" o={g} size={32} />
    </>}>
      <Room c="#3f6a86" c2="#4a7896" />
      <g transform={`translate(190 ${lerp(170, 560, f)}) rotate(${22 * f})`} opacity={1 - 0.35 * f}><Cloth k="es" h={190} /></g>
      <F k="britain" x={lerp(2150, 1480, g)} y={1040} s={1.36} facing={-1} rightArm={osc(c.sec, 1.4, 62, 78)} lean={8} />
      <F k="adams" x={560} y={1040} s={1.36} holdR="none" mood="worried" rightArm={osc(c.sec, 1.5, 60, 85)} leftArm={osc(c.sec, 1.8, 20, 40)} />
      <Table y={880} /><Island x={1000} y={900} s={0.62} label="CUBA" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b41–b42: the letter
const letter = (c: Ctx) => (
  <Stage c={c} z0={1.01} z1={1.05} focus={[700, 700]} over={<>
    <Words c={c} x={880} y={150} w={960} size={56} lines={["“THERE ARE LAWS OF", "POLITICAL AS WELL AS OF", "PHYSICAL GRAVITATION”"]} at={[wf(42, "There"), wf(42, "political"), wf(42, "physical")]} who="John Quincy Adams, letter to the US minister in Spain, April 1823" />
    <Chip text="WASHINGTON · 1823" o={ramp(c.abs, c.from + 0.1)} />
  </>}>
    <Room /><F k="adams" x={470} y={1030} s={1.42} rightArm={osc(c.sec, 0.9, 58, 70)} nod={5} />
    <Table y={840} /><path d="M 640 878 L 690 822 L 1080 822 L 1060 878 Z" fill="#fdf6e2" {...S} /><path d="M 720 840 H 1030 M 706 858 H 960" stroke="#24407a" strokeWidth={4} /><Apple x={1500} y={868} s={1.05} />
  </Stage>
);

// ---------------------------------------------------------------- b43–b44: the storm, the fall
const storm = (c: Ctx) => {
  const f = ramp(c.abs, wf(43, "no") - 0.1, 0.8), y = lerp(520, 962, f * f);
  return (
    <Stage c={c} z0={1.02} z1={1.08} focus={[960, 640]} over={<Tag x={960} y={92} text="NO CHOICE BUT TO FALL" o={ramp(c.abs, wf(43, "no") - 0.2)} size={42} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#5a7f96" /><g opacity={0.9}><Cloud x={400 + c.sec * 40} y={190} s={2} /><Cloud x={1400 + c.sec * 30} y={170} s={1.8} /></g>
      <path d="M -60 940 Q 600 880 1100 930 Q 1600 890 1980 940 L 1980 1200 L -60 1200 Z" fill="#7dbb62" {...S} />
      <Tree x={700} y={960} sway={osc(c.sec, 0.7, -5, 9)} />
      {Array.from({ length: 46 }, (_, i) => { const x = ((i * 173 + c.sec * 900) % 2100) - 80, q = ((i * 97 + c.sec * 1300) % 1000) - 20; return <path key={i} d={`M ${x} ${q} l 22 52`} stroke="#d9effa" strokeWidth={5} strokeLinecap="round" opacity={0.7} />; })}
      <Apple x={1130 + 90 * f} y={y} s={0.95} rot={f * 160} />
    </Stage>
  );
};
const toUnion = (c: Ctx) => {
  const a = wf(44, "gravitate") - 0.2, k = ramp(c.abs, a, 2.4), x = lerp(520, 1330, k), hop = Math.abs(Math.sin(k * Math.PI * 2.5)) * 90 * (1 - k);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1100, 640]} over={<Words c={c} x={300} y={70} w={1320} size={52} lines={["“CAN GRAVITATE ONLY TOWARDS", "THE NORTH AMERICAN UNION”"]} at={[wf(44, "can"), wf(44, "North")]} who="Adams on Cuba, 1823" />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#7cc8ec" /><Cloud x={250} y={440} s={1.1} /><path d="M -60 760 Q 600 780 1100 880 Q 1500 940 1980 930 L 1980 1200 L -60 1200 Z" fill="#7dbb62" {...S} />
      <g transform="translate(170 770)"><Cloth k="es" h={0.1} /></g>
      <Apple x={x} y={lerp(800, 905, k) - hop} s={1.1} rot={k * 720} label={k > 0.98 || k === 0 ? "CUBA" : undefined} />
      <F k="adams" x={1690} y={1070} s={1.36} holdR="none" facing={-1} mood="happy" rightArm={osc(c.sec, 1.4, 66, 88)} leftArm={30} />
      <g transform="translate(1330 950)" {...S}><path d="M -190 -60 L 190 -60 L 150 80 L -150 80 Z" fill="#c98f52" /><path d="M -178 -14 H 178 M -156 60 H 156" strokeWidth={4} /><rect x={-206} y={-80} width={412} height={34} rx={12} fill="#e2b566" /><text y={40} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK} stroke="none">THE UNION</text></g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b45–b46: patience, not invasion
const patience = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[900, 640]} over={<>
    <Tag x={620} y={92} text="NOT AN INVASION" o={ramp(c.abs, wf(45, "invasion") - 0.5)} size={38} /><Tag x={1300} y={92} text="PATIENCE" o={ramp(c.abs, wf(46, "patience") - 0.2)} size={38} />
  </>}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#8fd4f2" /><Cloud x={300 + c.sec * 8} y={260} s={1.2} /><Cloud x={1650} y={230} />
    <path d="M -60 940 Q 600 880 1100 930 Q 1600 890 1980 940 L 1980 1200 L -60 1200 Z" fill="#7dbb62" {...S} />
    <Tree x={1360} y={970} sway={osc(c.sec, 3, -1, 1)} />
    <F k="adams" x={700} y={1070} s={1.4} holdR="none" mood="calm" rightArm={osc(c.sec, 2.6, 78, 84)} leftArm={16} nod={osc(c.sec, 2, 2, 8)} />
    <g transform={`translate(${900} ${790})`} {...S}><circle r={62} fill="#f0c25a" /><circle r={46} fill="#fffdf6" strokeWidth={4} /><path d={`M 0 0 L 0 -32`} strokeWidth={6} /><path d={`M 0 0 L ${28 * Math.cos(c.sec * 2)} ${28 * Math.sin(c.sec * 2)}`} strokeWidth={4} /><rect x={-10} y={-82} width={20} height={20} fill="#f0c25a" /></g>
  </Stage>
);

// ---------------------------------------------------------------- b47–b48: what he left out
const leftOut = (c: Ctx) => {
  const R: [string, number][] = [["SPAIN", c.from + 0.2], ["BRITAIN", c.from + 0.5], ["THE UNITED STATES", c.from + 0.8], ["CUBA ITSELF?", wf(48, "own") - 0.7]];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[760, 540]} over={<Narrator c={c} scale={0.62} mood="grumpy" />}>
      <Room c="#6a5a86" c2="#766694" />
      <rect x={180} y={110} width={1180} height={800} rx={14} fill="#8a5a34" {...S} /><rect x={210} y={140} width={1120} height={740} fill="#24483c" {...S} strokeWidth={4} />
      <text x={770} y={230} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={56} fill="#fdf8ea">WHO SHOULD HAVE CUBA?</text>
      {R.map(([t, at], i) => { const o = ramp(c.abs, at, 0.3), last = i === 3; return <g key={t} opacity={o} transform={`translate(330 ${340 + i * 138})`}><rect x={0} y={-50} width={70} height={70} fill="none" stroke="#fdf8ea" strokeWidth={6} />{!last && <path d="M 12 -18 L 32 6 L 66 -56" fill="none" stroke="#8fe08a" strokeWidth={11} strokeLinecap="round" />}<text x={120} y={8} fontFamily={TITLE} fontWeight={900} fontSize={60} fill={last ? P.goldLight : "#fdf8ea"}>{t}</text>{last && <ellipse cx={400} cy={-14} rx={360} ry={62} fill="none" stroke={P.goldLight} strokeWidth={7} strokeDasharray="1900" strokeDashoffset={1900 * (1 - ramp(c.abs, at + 0.4, 0.6))} />}</g>; })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b50–b51: Polk's offer
const polkPhoto = (c: Ctx) => <Photo c={c} n="polk.jpg" cap="PRESIDENT JAMES K. POLK" sub="in office 1845–49" w={690} h={850} focus={[0.5, 0.3]} zoom={1.12} />;
const offer = (c: Ctx) => {
  const k = ramp(c.abs, wf(50, "one") - 0.2, 0.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={96} text="1848 · POLK OFFERS $100 MILLION" o={k} size={44} />}>
      <Room c="#3f7a7a" c2="#4a8888" />
      <F k="polk" x={360} y={1040} s={1.38} rightArm={osc(c.sec, 1.4, 80, 104)} holdR="none" mood="smug" />
      <F k="spainMin" x={1560} y={1040} s={1.38} facing={-1} rightArm={30} leftArm={20} mood="stern" nod={osc(c.sec, 1, -4, 4)} />
      <Table y={880} />
      {Array.from({ length: 6 }, (_, i) => <g key={i} opacity={k} transform={`translate(${660 + (i % 3) * 190 + (i > 2 ? 95 : 0)} ${(i > 2 ? 720 : 862) + (1 - k) * -200})`} {...S}><path d="M -70 0 Q -96 -90 -30 -126 L 30 -126 Q 96 -90 70 0 Z" fill="#e2c07a" /><path d="M -34 -126 Q 0 -108 34 -126 L 46 -156 L -46 -156 Z" fill="#cfa860" /><text y={-34} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={66} fill={INK} stroke="none">$</text></g>).filter((_, i) => i < 5)}
    </Stage>
  );
};
const sunk = (c: Ctx) => {
  const k = ramp(c.abs, wf(51, "sunk") - 0.4, 1.4);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[1000, 640]} over={<>
      <Tag x={420} y={96} text="SPAIN SAID NO" o={ramp(c.abs, wf(51, "no") - 0.2)} size={42} /><Tag x={1330} y={96} text="“SUNK IN THE OCEAN” FIRST, AS REPORTED" o={k} size={30} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#8fd4f2" /><Cloud x={900} y={270} s={1.2} /><Cloud x={1650} y={330} s={0.9} />
      <Island x={1250} y={lerp(640, 850, k)} s={1.05} rot={10 * k} />
      <Water y={760} c="#1fa3b8" />
      <rect x={-60} y={960} width={2040} height={240} fill="#d9c49a" {...S} />
      <F k="spainMin" x={400} y={1080} s={1.42} rightArm={osc(c.sec, 1.1, 86, 122)} leftArm={osc(c.sec, 1.3, 20, 50)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b53–b54: sugar and slavery
const cane = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.08} focus={[960, 700]} over={<Tag x={960} y={92} text="HUNDREDS OF THOUSANDS, ENSLAVED ON CUBA’S SUGAR LAND" o={ramp(c.abs, wf(53, "enslaved") - 0.2)} size={32} />}>
    <CaneField />
    <F k="cutter" x={430} y={1080} s={1.3} holdR="sack" rightArm={osc(c.sec, 1.8, 22, 34)} lean={6} />
    <F k="cutter" x={960} y={1085} s={1.34} coat="#c9a878" rightArm={osc(c.sec, 1.3, 40, 110)} lean={8} />
    <F k="cutter" x={1480} y={1080} s={1.28} coat="#e9dcc0" hat="scarf" hatColor="#b8433a" outfit="dress" hair="none" rightArm={osc(c.sec, 1.6, 30, 80)} />
  </Stage>
);
const planters = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<>
    <Tag x={960} y={92} text="WANTED: NEW SLAVE TERRITORY" o={ramp(c.abs, wf(54, "slave") - 0.3)} size={38} /><Tag x={960} y={176} text="FEARED: SPAIN MIGHT SET PEOPLE FREE" o={ramp(c.abs, wf(54, "free") - 0.6)} size={30} dark={false} />
  </>}>
    <Room c="#8a5a4a" c2="#966654" />
    <rect x={520} y={250} width={880} height={400} rx={10} fill="#fdf6e2" {...S} strokeWidth={9} /><Island x={960} y={450} s={0.78} c="#e2b566" label="CUBA" />
    <F k="planter" x={330} y={1060} s={1.4} rightArm={osc(c.sec, 1.5, 92, 112)} /><F k="planter" x={1590} y={1060} s={1.4} facing={-1} coat="#4a4a5a" hat="none" hair="western" hairColor="#8a5a32" beard="full" beardColor="#8a5a32" rightArm={osc(c.sec, 1.2, 80, 106, 1)} mood="worried" />
    <Table y={930} x0={620} x1={1300} />
  </Stage>
);

// ---------------------------------------------------------------- b55–b57: Ostend
const three = (c: Ctx) => (
  <Stage c={c} z0={1.01} z1={1.06} focus={[960, 680]} over={<>
    <Chip text="OSTEND, BELGIUM · OCTOBER 1854" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1380} y={84} text="STEP ONE: BUY CUBA" o={ramp(c.abs, wf(56, "Buy") - 0.2)} size={38} />
  </>}>
    <Room c="#5a4a3a" c2="#64543f" />
    <F k="planter" x={420} y={1040} s={1.34} hat="none" hair="parted" hairColor="#5a3a22" coat="#3f5f4a" beard="none" rightArm={osc(c.sec, 1.5, 40, 62)} />
    <F k="buchanan" x={960} y={1040} s={1.4} rightArm={osc(c.sec, 0.8, 50, 64)} nod={5} />
    <F k="planter" x={1500} y={1040} s={1.34} facing={-1} hat="none" hair="western" hairColor="#8a6a3a" coat="#6a3a4a" beard="full" beardColor="#8a6a3a" rightArm={osc(c.sec, 1.7, 40, 66, 1)} />
    <Table y={860} /><path d="M 950 902 L 990 846 L 1330 846 L 1310 902 Z" fill="#fdf6e2" {...S} /><path d="M 1016 864 H 1290 M 1004 882 H 1220" stroke="#24407a" strokeWidth={4} />
    <g transform="translate(700 846)" {...S}><rect x={-18} y={-120} width={36} height={120} fill="#fdf6e2" /><path d={`M 0 -${186 + 6 * Math.sin(c.sec * 9)} Q 26 -140 0 -124 Q -26 -140 0 -${186 + 6 * Math.sin(c.sec * 9)} Z`} fill="#ffc23a" strokeWidth={4} /></g>
  </Stage>
);
const wrest = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[700, 600]} over={<>
    <Tag x={1290} y={92} text="AND IF SPAIN REFUSES TO SELL?" o={ramp(c.abs, wf(57, "refuses") - 0.3)} size={36} />
    <Words c={c} x={740} y={180} w={1100} size={64} color={P.crimson} lines={["“BY EVERY LAW,", "HUMAN AND DIVINE,", "WE SHALL BE JUSTIFIED IN", "WRESTING IT FROM SPAIN”"]} at={[wf(57, "by"), wf(57, "human"), wf(57, "we"), wf(57, "wresting")]} who="The Ostend Manifesto, October 1854" />
  </>}>
    <Room c="#5a4a3a" c2="#64543f" />
    <F k="buchanan" x={370} y={1080} s={1.44} holdR="scroll" rightArm={osc(c.sec, 1.6, 74, 96)} leftArm={osc(c.sec, 1.9, 16, 36)} nod={osc(c.sec, 1.2, -3, 3)} />
    <g opacity={1 - ramp(c.abs, wf(57, "by") - 0.7, 0.3)}><g transform="translate(1560 260)"><Cloth k="es" h={170} /></g><F k="spainMin" x={1290} y={1080} s={1.44} facing={-1} rightArm={osc(c.sec, 1.1, 60, 84)} nod={osc(c.sec, 0.7, -8, 8)} /></g>
  </Stage>
);
const cartoon = (c: Ctx) => <Photo c={c} n="ostend_cartoon.jpg" cap="“THE OSTEND DOCTRINE”" sub="a cartoon from the 1856 election: robbers quote the paper back at Buchanan" w={1130} h={840} focus={[0.5, 0.5]} zoom={1.08} mood="surprised" />;
const buchananPhoto = (c: Ctx) => <Photo c={c} n="buchanan.jpg" cap="JAMES BUCHANAN" sub="co-author of the Ostend paper · President 1857–61" w={690} h={850} focus={[0.5, 0.3]} zoom={1.12} mood="surprised" />;

// ---------------------------------------------------------------- b62–b64: the pattern
const Door: React.FC = () => <g {...S}><rect x={-86} y={-140} width={172} height={280} fill="#7a4a28" /><path d="M -60 -114 L 30 -90 L 30 128 L -60 114 Z" fill="#e2b566" /><circle cx={12} cy={16} r={9} fill={INK} /></g>;
const Prize: React.FC = () => <g {...S}><path d="M -84 -120 H 84 Q 84 30 0 44 Q -84 30 -84 -120 Z" fill="#f0c25a" /><path d="M -84 -90 Q -146 -80 -120 -20 Q -104 10 -62 4 M 84 -90 Q 146 -80 120 -20 Q 104 10 62 4" fill="none" strokeWidth={12} /><rect x={-16} y={42} width={32} height={48} fill="#d9a45a" /><rect x={-66} y={88} width={132} height={42} fill="#7a4a28" /></g>;
const Danger: React.FC = () => <g {...S}><path d="M 0 -140 L 150 120 L -150 120 Z" fill="#f2c230" strokeWidth={9} /><path d="M 0 -56 V 34" strokeWidth={26} /><circle cy={80} r={11} fill={INK} /></g>;
const pattern = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<><Tag x={960} y={92} text="WHAT WASHINGTON SAW" o={ramp(c.abs, wf(63, "Washington") - 0.2)} size={42} /><Narrator c={c} mood="smug" /></>}>
    <Desk>
      {([["A DOOR", <Door key="d" />, "door"], ["A PRIZE", <Prize key="p" />, "prize"], ["A DANGER", <Danger key="g" />, "danger"]] as [string, React.ReactNode, string][]).map(([t, el, w], i) => { const k = popIn(c.abs, wf(63, w) - 0.15); return k > 0 ? <g key={t} transform={`translate(${330 + i * 520} 560) rotate(${[-2, 1, -1][i]}) scale(${k})`}><rect x={-212} y={-292} width={440} height={620} rx={16} fill="#000" opacity={0.2} /><rect x={-220} y={-300} width={440} height={620} rx={16} fill="#fdf8ea" {...S} /><g transform="translate(0 -50) scale(1.15)">{el}</g><text y={250} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={58} fill={INK}>{t}</text></g> : null; })}
      {c.abs < wf(63, "door") && <Folder x={850} y={620} s={1.5 * popIn(c.abs, c.from + 0.1)} year="1854" />}
    </Desk>
  </Stage>
);
export const people = (c: Ctx) => (
  <Stage c={c} z0={1.01} z1={1.07} focus={[960, 640]} over={<Tag x={960} y={92} text="A PEOPLE WITH PLANS OF THEIR OWN" o={ramp(c.abs, wf(64, "people") - 0.2)} size={42} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#ffcf8a" /><circle cx={960} cy={560} r={300} fill="#ffe9a8" /><path d="M -60 700 Q 400 520 900 650 Q 1500 500 1980 690 L 1980 1200 L -60 1200 Z" fill="#6fae4a" {...S} />
    <F k="cutter" x={560} y={960} s={0.98} mood="stern" /><F k="mambi" x={1360} y={960} s={0.98} holdR="none" beard="moustache" beardColor="#2a211b" rightArm={30} />
    <F k="mambi" x={250} y={1080} s={1.3} rightArm={osc(c.sec, 1.6, 104, 126)} /><F k="cutter" x={740} y={1085} s={1.34} outfit="dress" coat="#e8785a" trim="#fbe3b0" hat="scarf" hatColor="#4fa3b8" hair="none" mood="stern" rightArm={osc(c.sec, 1.9, 20, 40)} />
    <F k="marti" x={1210} y={1085} s={1.34} rightArm={osc(c.sec, 1.7, 56, 74)} mood="stern" /><F k="mambi" x={1680} y={1080} s={1.3} facing={-1} rightArm={osc(c.sec, 1.5, 100, 124, 1)} />
  </Stage>
);

export const p2: Shot[] = [
  {
    b: 35, kind: "map", map: "carib", note: "Map: the Gulf's two doors glow, Cuba lies across both, nearly 800 miles long", c0: [-84, 24.6], z0: 1.4, c1: [-83, 23.6], z1: 1.55,
    layers: [{ text: [-88.0, 26.6], label: "GULF OF MEXICO", size: 44, italic: true, at: 0 }, { pulse: [-81.4, 23.9], color: P.gold, t: wf(36, "two") - 0.2 }, { pulse: [-85.7, 21.8], color: P.gold, t: wf(36, "doors") - 0.1 }, { text: [-79.6, 24.5], label: "DOOR ONE", size: 44, color: P.goldLight, t: wf(36, "two") - 0.1 }, { text: [-87.6, 22.6], label: "DOOR TWO", size: 44, color: P.goldLight, t: wf(36, "doors") }, { line: [[-84.9, 21.5], [-79.5, 21.1], [-74.2, 19.6]], color: P.crimson, w: 7, t: wf(36, "nearly") - 0.2, dur: 1.2 }, { text: [-81.0, 19.7], label: "NEARLY 800 MILES", size: 50, color: P.goldLight, t: wf(36, "eight") }],
  },
  { b: 37, kind: "draw", note: "A big door on the Gulf: a dark figure with a ? stands in it, arms wide; an American sailor can't get past", draw: doorway, sfx: [[0.6, "card"]] },
  { b: 38, kind: "draw", note: "Archive: John Quincy Adams, photographed c. 1843; host", draw: adamsPhoto, sfx: [[0.02, "archive"]] },
  { b: 40, kind: "draw", note: "Spain's flag falls; a British officer leans in over a table for Cuba, Adams worries", draw: reach, sfx: [[0.22, "paper"], [0.42, "card"]] },
  { b: 41, kind: "draw", note: "Adams writes the letter; the gravitation quote appears word by word; the apple on the desk", draw: letter, sfx: [[0.55, "card"]] },
  { b: 43, kind: "draw", note: "Storm: the tree thrashes, the apple tears loose and falls", draw: storm, sfx: [[0.68, "stamp"]] },
  { b: 44, kind: "draw", note: "The apple, marked CUBA, rolls downhill to a basket marked THE UNION; Adams waits; quote card", draw: toUnion, sfx: [[0.45, "card"]] },
  { b: 45, kind: "draw", note: "Adams waits under the tree with a watch; NOT AN INVASION / PATIENCE", draw: patience, sfx: [[0.7, "pin"]] },
  { b: 47, kind: "draw", note: "Blackboard WHO SHOULD HAVE CUBA?: Spain, Britain, the United States ticked; CUBA ITSELF? unticked, circled; host", draw: leftOut, sfx: [[0.05, "card"], [0.12, "card"], [0.18, "card"], [0.75, "card"]] },
  { b: 49, kind: "close", note: "Host close-up: OTHER MEN HAD LESS PATIENCE", heading: "OTHER MEN HAD LESS PATIENCE", mood: "smug" },
  { b: 50, kind: "draw", note: "Archive: President James K. Polk; host", draw: polkPhoto, sfx: [[0.02, "archive"]] },
  { b: 50, at: wf(50, "offered") - 0.3, kind: "draw", note: "Polk pushes sacks of dollars over the table; Spain's minister shakes his head; 1848 · $100 MILLION", draw: offer, sfx: [[0.3, "stamp"]] },
  { b: 51, kind: "draw", note: "Spain's minister points: Cuba tips into the sea; SPAIN SAID NO; AS REPORTED", draw: sunk, sfx: [[0.75, "sea"]] },
  { b: 52, kind: "close", note: "Host close-up: 1854: UGLIER CLOTHES", heading: "1854: THE IDEA COMES BACK", mood: "grumpy" },
  { b: 53, kind: "draw", note: "The cane fields: three enslaved workers cut and carry; no violence shown", draw: cane },
  { b: 54, kind: "draw", note: "Two Southern politicians point at a wall map of Cuba; WANTED / FEARED", draw: planters, sfx: [[0.35, "card"], [0.8, "card"]] },
  {
    b: 55, kind: "map", map: "europe", note: "Map: Ostend on the Belgian coast", c0: [1.5, 49.5], z0: 2.1, c1: [2.4, 50.8], z1: 2.7, date: "October 1854",
    layers: [{ city: PL.london, label: "London", dx: -140, dy: -10, at: 0.05 }, { pulse: PL.ostend, color: P.crimson, t: wf(55, "Ostend") - 0.2 }, { city: PL.ostend, label: "Ostend", dx: 22, dy: -12, t: wf(55, "Ostend") - 0.2 }],
  },
  { b: 55, at: wf(55, "wrote") - 0.4, kind: "draw", note: "Three diplomats by candlelight write the paper; STEP ONE: BUY CUBA", draw: three, sfx: [[0.1, "paper"], [0.5, "card"]] },
  { b: 57, kind: "draw", note: "Buchanan holds the scroll; the Ostend quote appears line by line", draw: wrest, sfx: [[0.12, "card"], [0.5, "card"]] },
  { b: 58, kind: "draw", note: "Archive: the 1856 cartoon “The Ostend Doctrine”; host", draw: cartoon, sfx: [[0.02, "archive"]] },
  { b: 60, kind: "draw", note: "Archive: James Buchanan; host", draw: buchananPhoto, sfx: [[0.02, "archive"]] },
  { b: 62, kind: "draw", note: "A folder, then three cards: A DOOR, A PRIZE, A DANGER; host", draw: pattern, sfx: [[0.6, "card"], [0.7, "card"], [0.82, "card"]] },
  { b: 64, kind: "draw", note: "Cubans in front of a sunrise: fighters, a woman, a cane worker, Martí; A PEOPLE WITH PLANS OF THEIR OWN", draw: people, sfx: [[0.55, "card"]] },
];
