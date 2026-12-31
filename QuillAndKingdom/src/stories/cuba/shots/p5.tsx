// Part 5 (10:00–12:30) = the end of "The Wrong Flag" and chapter 5 "The Key to the Front Door": Platt, 1906–1922 (b130–b162).
import type { Ctx, Shot } from "../../../kit/film";
import { Chip, Cloth, Cloud, F, INK, Island, Narrator, NUM, P, Photo, S, Stage, TITLE, Tag, Words, lerp, osc, popIn, ramp, wf } from "../draw";
import { Room, Table } from "./p2";
import { Harbour, Hills } from "./p3";

/** the big door key; the bow at (0,0), the bit to the right */
export const Key: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...S}>
    <path d="M 60 -16 H 330 V 16 H 60 Z M 250 14 V 74 H 282 V 14 Z M 296 14 V 60 H 326 V 14 Z" fill={P.gold} /><circle r={72} fill={P.gold} /><circle r={36} fill="#fdf6e2" />
  </g>
);
/** Cuba's house: a pastel front with one big door at x = 960, floor y = 1000 */
export const HouseFront: React.FC<{ open?: number; night?: boolean }> = ({ open = 0 }) => (
  <g>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#9adcf2" /><Cloud x={260} y={190} s={1.1} /><Cloud x={1690} y={170} />
    <g transform="translate(960 1000) scale(0.96 0.86) translate(-960 -1000)"><rect x={500} y={210} width={920} height={790} fill="#f9d56e" {...S} strokeWidth={8} /><path d="M 440 230 L 960 40 L 1480 230 Z" fill="#d9694a" {...S} strokeWidth={8} />
    {[620, 1190].map((x) => <g key={x} {...S}><rect x={x} y={400} width={120} height={190} fill="#cfeefb" /><path d={`M ${x + 60} 400 V 590 M ${x} 495 H ${x + 120}`} /><rect x={x - 44} y={394} width={40} height={204} fill="#3f8fa8" /><rect x={x + 124} y={394} width={40} height={204} fill="#3f8fa8" /></g>)}
    <rect x={820} y={480} width={280} height={520} fill="#3a2a24" {...S} strokeWidth={8} /><g transform={`translate(820 480) scale(${1 - 0.8 * open} 1)`}><rect width={280} height={520} fill="#3f8a6a" {...S} strokeWidth={8} /><rect x={34} y={40} width={212} height={190} fill="#4fa37e" {...S} /><rect x={34} y={270} width={212} height={210} fill="#4fa37e" {...S} /><circle cx={246} cy={256} r={15} fill={P.gold} {...S} /></g></g>
    <rect x={-60} y={1000} width={2040} height={200} fill="#c9b48c" {...S} />
  </g>
);
/** a grey US battleship of about 1920, waterline at (0,0) */
export const Battleship: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <path d="M -430 -80 H 400 L 450 -96 L 410 10 H -390 Z" fill="#8a94a4" /><path d="M -400 -8 H 414" stroke="#b8332a" strokeWidth={10} />
    <rect x={-150} y={-150} width={300} height={72} fill="#aab2be" /><rect x={-70} y={-206} width={150} height={58} fill="#c4cad4" />{[-34, 44].map((q) => <rect key={q} x={q - 18} y={-292} width={36} height={90} fill="#6a7480" />)}
    {[-120, 128].map((q) => <g key={q}><path d={`M ${q - 16} -150 L ${q} -330 L ${q + 16} -150`} fill="none" /><rect x={q - 24} y={-350} width={48} height={24} fill="#aab2be" /></g>)}
    <path d="M 176 -80 V -120 H 270 V -80 Z M 262 -108 H 372 M 262 -94 H 372" fill="#6a7480" strokeWidth={9} /><path d="M -186 -80 V -120 H -280 V -80 Z M -272 -108 H -384 M -272 -94 H -384" fill="#6a7480" strokeWidth={9} />
  </g>
);

// ---------------------------------------------------------------- b130–b134: rescue or theft
const finlay = (c: Ctx) => <Photo c={c} n="finlay.jpg" cap="DR CARLOS FINLAY" sub="the Cuban doctor who said mosquitoes carry yellow fever" w={680} h={850} focus={[0.5, 0.3]} zoom={1.12} mood="happy" />;
const fever = (c: Ctx) => {
  const k = ramp(c.abs, wf(130, "yellow") - 0.2), sc = popIn(c.abs, wf(131, "Schools") - 0.25);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<><Tag x={560} y={92} text="YELLOW FEVER: DRIVEN OUT" o={k} size={38} /><Tag x={1420} y={92} text="SCHOOLS OPENED" o={sc} size={38} /></>}>
      <Hills />
      <F k="doctor" x={330} y={1080} s={1.42} rightArm={osc(c.sec, 1.2, 60, 90)} />
      <g transform={`translate(${780 + osc(c.sec, 0.5, -14, 14)} ${500 + osc(c.sec, 0.37, -12, 12)}) rotate(-12)`} {...S}><ellipse cx={-20} cy={-60} rx={90} ry={26} transform="rotate(-24)" fill="#e8f6fb" opacity={0.9} /><ellipse cx={30} cy={-66} rx={86} ry={24} transform="rotate(-50)" fill="#e8f6fb" opacity={0.9} /><ellipse cx={-60} cy={16} rx={110} ry={24} fill="#5a4a4a" /><circle cx={62} cy={0} r={32} fill="#5a4a4a" /><path d="M 88 12 L 160 58 M -20 34 L -50 110 M 20 34 L 20 114 M -80 36 L -130 100" fill="none" /></g>
      <g opacity={k} transform="translate(780 500)"><circle r={170} fill="none" stroke={INK} strokeWidth={34} /><path d="M -120 -120 L 120 120" stroke={INK} strokeWidth={34} /><circle r={170} fill="none" stroke={P.crimson} strokeWidth={22} /><path d="M -120 -120 L 120 120" stroke={P.crimson} strokeWidth={22} /></g>
      <g transform={`translate(1430 1000) scale(${sc})`} {...S}><rect x={-280} y={-330} width={560} height={330} fill="#fdf6e2" /><path d="M -320 -320 L 0 -480 L 320 -320 Z" fill="#d9694a" /><rect x={-50} y={-170} width={100} height={170} fill="#3f8a6a" />{[-210, 120].map((q) => <rect key={q} x={q} y={-240} width={90} height={110} fill="#cfeefb" />)}<text y={-200} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={42} fill={INK} stroke="none">ESCUELA</text></g>
    </Stage>
  );
};
const theft = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[900, 640]} over={<Tag x={960} y={92} text="CUBAN MEMORY: A THEFT" o={ramp(c.abs, wf(132, "theft") - 0.5)} size={44} />}>
    <Hills sky="#ffc9a0" c="#8fb45a" />
    <F k="mambi" x={480} y={1080} s={1.44} holdR="none" mood="angry" rightArm={osc(c.sec, 1, 70, 100)} /><F k="campesina" x={860} y={1085} s={1.32} holdR="none" mood="worried" rightArm={20} />
    <g transform={`translate(${lerp(1180, 1300, c.t)} 520)`}><Island x={0} y={0} s={0.52} c="#f2c14e" /></g><F k="washington" x={lerp(1590, 1700, c.t)} y={1085} s={1.42} facing={-1} rightArm={86} walk={c.sec * 5} />
  </Stage>
);
const landlord = (c: Ctx) => {
  const w = ramp(c.abs, wf(134, "lease") - 0.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={480} y={92} text="THIRTY YEARS OF STRUGGLE" o={ramp(c.abs, wf(133, "Thirty") - 0.1)} size={36} /><Tag x={1440} y={92} text="A NEW LANDLORD" o={ramp(c.abs, wf(133, "landlord") - 0.4)} size={40} /></>}>
      <HouseFront />
      <F k="mambi" x={300} y={1085} s={1.42} holdR="none" mood="worried" rightArm={osc(c.sec, 1.6, 24, 44)} />
      <F k="washington" x={1590} y={1085} s={1.46} facing={-1} holdR="pen" rightArm={osc(c.sec, 0.7, 60, 76)} />
      <g opacity={w} transform="translate(1290 700) rotate(-4)"><rect x={-110} y={-140} width={220} height={280} fill="#fdf6e2" {...S} /><text y={-84} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={P.crimson}>LEASE</text>{[-40, 0, 40, 80].map((y) => <path key={y} d={`M -80 ${y} H 80`} stroke={INK} strokeWidth={5} />)}</g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b135–b147: the Platt Amendment
const convention = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Chip text="HAVANA · 1901" o={ramp(c.abs, c.from + 0.1)} />}>
    <Room c="#4a7a6a" c2="#548674" /><g transform="translate(860 170)"><Cloth k="cu" h={150} /></g>
    <F k="delegate" x={420} y={1060} s={1.36} rightArm={osc(c.sec, 1.4, 56, 78)} /><F k="delegate" x={960} y={1060} s={1.42} coat="#3a3f52" holdR="pen" beard="full" beardColor="#c9c4ba" hairColor="#c9c4ba" rightArm={osc(c.sec, 0.7, 48, 62)} nod={5} /><F k="delegate" x={1500} y={1060} s={1.36} facing={-1} coat="#8a6a4a" beard="none" holdR="none" rightArm={osc(c.sec, 1.1, 70, 110)} />
    <Table y={900} /><g transform="translate(1080 880)"><rect x={-190} y={-14} width={380} height={34} fill="#fdf6e2" {...S} /></g>
    <Tag x={1400} y={92} text="WRITING A CONSTITUTION" o={ramp(c.abs, wf(135, "constitution") - 0.5)} size={36} />
  </Stage>
);
const leaving = (c: Ctx) => {
  const k = ramp(c.abs, wf(137, "condition") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={560} y={92} text="PROMISE KEPT: IT WOULD LEAVE" o={ramp(c.abs, wf(136, "kept") - 0.2)} size={36} /><Tag x={1440} y={92} text="ON ONE CONDITION" o={k} size={40} /></>}>
      <Harbour><Battleship x={1420} y={800} s={0.86} /></Harbour>
      <F k="washington" x={820} y={1085} s={1.44} holdL="suitcase" holdR="none" rightArm={lerp(24, osc(c.sec, 1.1, 118, 136), k)} /><F k="delegate" x={330} y={1085} s={1.38} holdR="none" mood={k > 0.5 ? "worried" : "happy"} rightArm={osc(c.sec, 1.3, 40, 60)} />
    </Stage>
  );
};
const platt = (c: Ctx) => <Photo c={c} n="platt.jpg" cap="SENATOR ORVILLE PLATT" sub="his name went on the condition · photographed in 1902" w={690} h={850} focus={[0.5, 0.25]} zoom={1.12} />;
const page = (c: Ctx) => <Photo c={c} n="platt_p1.jpg" cap="THE PLATT AMENDMENT, PAGE ONE" sub="as written into the treaty of 1903, in English and Spanish" w={760} h={850} focus={[0.5, 0.45]} zoom={1.2} mood="surprised" />;
const article3 = (c: Ctx) => {
  const T: [string, string][] = [["LIFE", "life"], ["PROPERTY", "property"], ["LIBERTY", "liberty"]];
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Words c={c} x={330} y={80} w={1260} size={64} lines={["“EXERCISE THE RIGHT", "TO INTERVENE”"]} at={[wf(140, "exercise"), wf(140, "intervene") - 0.3]} who="the Platt Amendment, article three" color={P.crimson} />
      {T.map(([t, w], i) => <Tag key={t} x={960 + (i - 1) * 330} y={1005} text={t} o={ramp(c.abs, wf(140, w) - 0.2)} size={42} />)}
    </>}>
      <Room c="#3a4a7a" c2="#445686" />
      <F k="washington" x={250} y={1085} s={1.42} rightArm={osc(c.sec, 1.4, 70, 96)} /><F k="delegate" x={1680} y={1085} s={1.42} facing={-1} mood="worried" rightArm={osc(c.sec, 1.8, 54, 66)} />
      <g opacity={ramp(c.abs, wf(140, "intervene") - 0.2)}><Key x={760} y={690} s={1.3} rot={osc(c.sec, 2, -4, 4)} /></g>
    </Stage>
  );
};
const frontDoor = (c: Ctx) => {
  const k = ramp(c.abs, wf(142, "key") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[1000, 700]} over={<><Tag x={480} y={92} text="CUBA WOULD BE FREE" o={ramp(c.abs, wf(141, "free") - 0.4)} size={40} /><Tag x={1420} y={92} text="SOMEBODY ELSE HOLDS A KEY" o={k} size={36} /></>}>
      <HouseFront open={0.75 * ramp(c.abs, wf(142, "use") - 0.5, 0.8)} />
      <F k="campesina" x={250} y={1085} s={1.34} holdR="none" mood="happy" rightArm={osc(c.sec, 1.2, 30, 60)} /><F k="delegate" x={600} y={1085} s={1.38} holdR="none" mood={k > 0.5 ? "worried" : "happy"} rightArm={osc(c.sec, 1.4, 30, 50)} />
      <F k="washington" x={1610} y={1085} s={1.46} facing={-1} rightArm={lerp(24, 82, k)} /><g opacity={k}><Key x={1420} y={842} s={0.72} rot={180 + osc(c.sec, 1.8, -5, 5)} /></g>
    </Stage>
  );
};
const stations = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[900, 640]} over={<><Tag x={760} y={92} text="ARTICLE SEVEN: SELL OR LEASE LAND" o={ramp(c.abs, wf(143, "sell") - 0.2)} size={38} /><Narrator c={c} mood="smug" /></>}>
    <Harbour />
    <g transform="translate(1130 1010)" {...S}><path d="M -330 0 Q -250 -110 0 -120 Q 260 -110 330 0 Z" fill="#7dbb62" /><path d="M 0 -110 V -420" strokeWidth={14} /><rect x={-190} y={-430} width={380} height={150} rx={12} fill="#fdf6e2" /><text y={-368} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={42} fill={INK} stroke="none">FOR A US</text><text y={-314} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={42} fill={P.crimson} stroke="none">NAVAL STATION</text></g>
    <F k="washington" x={560} y={1085} s={1.42} rightArm={osc(c.sec, 1.2, 80, 104)} />
  </Stage>
);
const mission = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={520} y={92} text="THE DELEGATES ARGUE" o={ramp(c.abs, wf(144, "argued") - 0.4)} size={38} /><Tag x={1400} y={92} text="POLITE. AND NO." o={ramp(c.abs, wf(145, "polite") - 0.3)} size={42} /></>}>
    <Room c="#6a5a3a" c2="#766646" /><g transform="translate(1500 180)"><Cloth k="us45" h={150} /></g>
    <F k="delegate" x={330} y={1075} s={1.36} mood="angry" rightArm={osc(c.sec, 0.8, 70, 110)} /><F k="delegate" x={690} y={1080} s={1.4} coat="#3a3f52" beard="full" beardColor="#c9c4ba" hairColor="#c9c4ba" mood="angry" holdR="none" rightArm={osc(c.sec, 0.9, 60, 104)} />
    <F k="washington" x={1450} y={1060} s={1.46} facing={-1} mood="happy" rightArm={osc(c.sec, 1.8, 30, 44)} leftArm={osc(c.sec, 1.8, 30, 44)} nod={osc(c.sec, 0.9, -6, 6)} /><rect x={1130} y={880} width={640} height={300} rx={14} fill="#7a4a28" {...S} strokeWidth={7} />
  </Stage>
);
const iron = (c: Ctx) => <Photo c={c} n="platt_cuban.jpg" cap="A CUBAN CARTOON: THE PLATT AMENDMENT AS A BRANDING IRON" sub="“El hierro de la casa”, 1901" w={1140} h={833} focus={[0.5, 0.5]} zoom={1} mood="grumpy" />;
const vote = (c: Ctx) => {
  const a = Math.round(16 * ramp(c.abs, wf(146, "sixteen") - 0.2, 0.7)), b = Math.round(11 * ramp(c.abs, wf(146, "eleven") - 0.2, 0.5));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Chip text="THE CONVENTION VOTES · JUNE 1901" o={1} />}>
      <Room c="#4a7a6a" c2="#548674" />
      {([[480, a, "YES", "#2f7a55"], [1440, b, "NO", P.crimson]] as const).map(([x, n, t, col]) => <g key={t} transform={`translate(${x} 400)`}><rect x={-230} y={-190} width={460} height={350} rx={22} fill="#fdf6e2" {...S} strokeWidth={8} /><text y={56} textAnchor="middle" fontFamily={NUM} fontSize={220} fill={col}>{n}</text><text y={130} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={56} fill={INK}>{t}</text></g>)}
      {[240, 600, 960, 1320, 1680].map((x, i) => <F key={x} k="delegate" x={x} y={1085} s={1.18} holdR="none" coat={["#e9dcc0", "#3a3f52", "#8a6a4a", "#4a6a8a", "#6a4a5a"][i]} mood={i < 3 ? "worried" : "angry"} rightArm={i < 3 ? 150 : osc(c.sec, 1, 20, 40)} />)}
    </Stage>
  );
};
const born = (c: Ctx) => <Photo c={c} n="estrada_palma.jpg" cap="TOMÁS ESTRADA PALMA" sub="first president of the Republic of Cuba, from May 1902" w={690} h={850} focus={[0.5, 0.3]} zoom={1.12} mood="happy" />;

// ---------------------------------------------------------------- b149–b159: the key gets used
const y1906 = (c: Ctx) => {
  const y = Math.round(lerp(1906, 1909, ramp(c.abs, wf(150, "governor"), 1.6))), k = ramp(c.abs, wf(150, "American") - 0.3, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 660]} over={<><g transform="translate(330 170)"><rect x={-190} y={-94} width={380} height={160} rx={20} fill={INK} stroke={P.goldLight} strokeWidth={6} /><text y={34} textAnchor="middle" fontFamily={NUM} fontSize={122} fill={P.goldLight}>{y}</text></g><Tag x={1330} y={92} text="AN AMERICAN GOVERNOR" o={ramp(c.abs, wf(150, "governor") - 0.4)} size={40} /></>}>
      <HouseFront open={0.8 * k} />
      <F k="loser" x={230} y={1085} s={1.32} rightArm={osc(c.sec, 0.8, 90, 140)} /><F k="winner" x={560} y={1085} s={1.32} facing={-1} mood="angry" rightArm={osc(c.sec, 0.9, 80, 130)} />
      <F k="washington" x={lerp(2400, 1290, k)} y={1085} s={1.44} facing={-1} rightArm={70} walk={k < 1 ? c.sec * 6 : undefined} /><F k="marine" x={lerp(2700, 1640, k)} y={1085} s={1.36} facing={-1} walk={k < 1 ? c.sec * 6 : undefined} />
    </Stage>
  );
};
const y1912 = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 660]} over={<><Chip text="1912" o={ramp(c.abs, c.from + 0.1)} /><Tag x={960} y={210} text="VETERANS OF THE WAR FOR INDEPENDENCE" o={ramp(c.abs, wf(151, "veterans") - 0.2)} size={36} /></>}>
    <Hills sky="#ffd9a0" c="#8fb45a" />
    {[260, 620, 980].map((x, i) => <F key={x} k="mambi" x={x + 30 * c.t} y={1080 + (i % 2) * 6} s={1.36} holdR="none" mood="angry" rightArm={osc(c.sec, 1, 110, 145, i)} beard={i === 1 ? "full" : "none"} beardColor="#6a6058" coat={["#f3ead2", "#d9cdb0", "#e2cf9a"][i]} />)}
    <g transform="translate(1540 640)" opacity={ramp(c.abs, wf(151, "party") - 0.3)}><path d="M 0 0 V 420" {...S} strokeWidth={14} /><rect x={-250} y={-150} width={500} height={220} rx={14} fill="#fdf6e2" {...S} strokeWidth={7} /><text y={-70} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={INK}>THEIR PARTY</text><g opacity={ramp(c.abs, wf(151, "banned") - 0.2)}><text y={26} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={74} fill={P.crimson}>BANNED</text></g></g>
  </Stage>
);
const crushed = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 700]} over={<><Tag x={470} y={92} text="MARINES GUARD PROPERTY" o={ramp(c.abs, wf(152, "marines") - 0.2)} size={36} /><Tag x={1400} y={92} text="THOUSANDS KILLED, BY MANY ESTIMATES" o={ramp(c.abs, wf(153, "thousands") - 0.3)} size={32} /></>}>
    <Hills sky="#e0a884" c="#8a9a5a" />
    <g transform="translate(620 880) scale(1.25)" {...S}><rect x={-260} y={-260} width={470} height={260} fill="#d9b98a" /><path d="M -290 -250 L -30 -370 L 240 -250 Z" fill="#8a5a3a" /><rect x={130} y={-520} width={60} height={270} fill="#a86a54" /><text x={-26} y={-120} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={42} fill={INK} stroke="none">SUGAR MILL</text></g>
    <F k="marine" x={250} y={1085} s={1.34} rightArm={osc(c.sec, 2, 16, 22)} /><F k="marine" x={1000} y={1085} s={1.34} facing={-1} rightArm={osc(c.sec, 2, 16, 22, 1)} />
    {[[1290, 830], [1460, 915], [1590, 805], [1740, 900], [1290, 985], [1620, 990]].map(([x, y], i) => <g key={i} opacity={ramp(c.abs, wf(153, "killed") - 0.8 + i * 0.15)} transform={`translate(${x} ${y}) rotate(${[-6, 8, -3, 5, 4, -8][i]})`} {...S}><ellipse rx={92} ry={24} fill="#e2cf9a" /><path d="M -46 -6 Q -40 -62 0 -62 Q 40 -62 46 -6 Q 0 10 -46 -6 Z" fill="#e2cf9a" /><path d="M -46 -10 Q 0 8 46 -10" fill="none" stroke="#6a4a2a" strokeWidth={9} /></g>)}
  </Stage>
);
const y1917 = (c: Ctx) => {
  const y = Math.round(lerp(1917, 1922, ramp(c.abs, wf(155, "until") - 0.2, 0.9)));
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 680]} over={<><g transform="translate(960 170)"><rect x={-190} y={-94} width={380} height={160} rx={20} fill={INK} stroke={P.goldLight} strokeWidth={6} /><text y={34} textAnchor="middle" fontFamily={NUM} fontSize={122} fill={P.goldLight}>{y}</text></g></>}>
      <Harbour><Battleship x={1300} y={790} s={0.8} /></Harbour>
      {[0, 1, 2, 3].map((i) => <F key={i} k="marine" x={240 + i * 330 + 60 * c.t} y={1085} s={1.36} walk={c.sec * 5 + i} rightArm={osc(c.sec, 1.2, 16, 24, i)} />)}
    </Stage>
  );
};
const crowder = (c: Ctx) => <Photo c={c} n="crowder.jpg" cap="GENERAL ENOCH CROWDER" sub="sent to Cuba after the election of 1920" w={690} h={850} focus={[0.5, 0.3]} zoom={1.12} mood="smug" />;
const notOne = (c: Ctx) => {
  const k = popIn(c.abs, wf(157, "intervention") - 0.3), v = ramp(c.abs, wf(159, "comfort") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 640]} over={<><Tag x={620} y={92} text="A GENERAL. ON A BATTLESHIP." o={ramp(c.abs, wf(158, "battleship") - 0.4)} size={38} /><Tag x={1420} y={92} text="A COMFORT TO THE VOTERS" o={v} size={32} dark={false} /></>}>
      <Harbour><Battleship x={880} y={800} s={1.24} /><g transform={`translate(960 270) scale(${k})`}><rect x={-470} y={-64} width={940} height={118} rx={12} fill="#fdf6e2" {...S} strokeWidth={8} /><text y={20} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={68} fill={P.crimson}>NOT AN INTERVENTION</text></g></Harbour>
      <F k="usOfficer" x={300} y={1085} s={1.42} coat="#b8a06a" trim="#6a5a34" hatColor="#b8a06a" beard="none" holdR="none" rightArm={osc(c.sec, 1.4, 70, 96)} /><F k="winner" x={1300} y={1085} s={1.32} facing={-1} mood="worried" rightArm={osc(c.sec, 1.3, 40, 70)} leftArm={osc(c.sec, 1.3, 40, 70)} /><F k="campesina" x={1640} y={1085} s={1.28} facing={-1} holdR="none" mood="surprised" rightArm={osc(c.sec, 1.6, 20, 40)} />
    </Stage>
  );
};
const lesson = (c: Ctx) => {
  const a = ramp(c.abs, wf(161, "lost") - 0.4), b = ramp(c.abs, wf(162, "trouble") - 0.4), d = ramp(c.abs, wf(162, "bring") - 0.3, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 660]} over={<><Tag x={300} y={92} text="1 · LOSE" o={a} size={38} /><Tag x={840} y={92} text="2 · MAKE TROUBLE" o={b} size={38} /><Tag x={1510} y={92} text="3 · CALL THE AMERICANS" o={d} size={36} /></>}>
      <Room c="#7a5a3a" c2="#866646" />
      <g transform="translate(610 400)" opacity={1 - 0.5 * b} {...S}><rect x={-150} y={-120} width={300} height={260} rx={10} fill="#8fbce6" /><rect x={-70} y={-140} width={140} height={28} fill={INK} /><text y={40} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={54} fill={INK} stroke="none">VOTES</text></g>
      <F k="winner" x={270} y={1080} s={1.38} rightArm={osc(c.sec, 1, 120, 150)} mood={d > 0.5 ? "worried" : "happy"} />
      <F k="loser" x={920} y={1080} s={1.44} rightArm={b > 0.3 ? osc(c.sec, 0.5, 110, 160) : 40} leftArm={b > 0.3 ? osc(c.sec, 0.55, 100, 150) : 20} mood={d > 0.5 ? "sly" : "angry"} />
      <F k="marine" x={lerp(2120, 1370, d)} y={1085} s={1.34} facing={-1} walk={d < 1 ? c.sec * 6 : undefined} /><F k="marine" x={lerp(2420, 1680, d)} y={1085} s={1.34} facing={-1} walk={d < 1 ? c.sec * 6 : undefined} />
    </Stage>
  );
};

export const p5: Shot[] = [
  { b: 130, kind: "draw", note: "Archive: Dr Carlos Finlay; host", draw: finlay, sfx: [[0.02, "archive"]] },
  { b: 130, at: wf(130, "helped") - 0.3, kind: "draw", note: "A doctor, a mosquito crossed out, a schoolhouse pops up", draw: fever, sfx: [[0.3, "stamp"], [0.75, "card"]] },
  { b: 132, kind: "draw", note: "The Washington man walks off with the island; CUBAN MEMORY: A THEFT", draw: theft },
  { b: 133, kind: "draw", note: "Cuba's house: the new landlord outside writes a LEASE", draw: landlord, sfx: [[0.4, "card"], [0.8, "paper"]] },
  { b: 135, kind: "draw", note: "Three Cuban delegates write a constitution, Havana 1901", draw: convention, sfx: [[0.5, "paper"]] },
  { b: 136, kind: "draw", note: "The Washington man, suitcase in hand by his ship, raises a finger: ON ONE CONDITION", draw: leaving, sfx: [[0.5, "card"], [0.85, "stamp"]] },
  { b: 138, kind: "draw", note: "Archive: Senator Orville Platt; host", draw: platt, sfx: [[0.02, "archive"]] },
  { b: 139, kind: "draw", note: "Archive: the first page of the Platt Amendment in the treaty of 1903; host", draw: page, sfx: [[0.02, "archive"]] },
  { b: 140, kind: "draw", note: "Quote card: “exercise the right to intervene”; a big key; LIFE, PROPERTY, LIBERTY", draw: article3, sfx: [[0.25, "stamp"], [0.8, "card"], [0.87, "card"], [0.94, "card"]] },
  { b: 141, kind: "draw", note: "Cuba's house: Cubans in front of it, the Washington man holds the key to the door", draw: frontDoor, sfx: [[0.25, "card"], [0.6, "card"]] },
  { b: 143, kind: "draw", note: "A plot on the shore with a sign: FOR A US NAVAL STATION; host", draw: stations, sfx: [[0.4, "card"]] },
  { b: 144, kind: "draw", note: "Cuban delegates argue at a Washington desk; POLITE. AND NO.", draw: mission, sfx: [[0.6, "card"]] },
  { b: 146, kind: "draw", note: "Archive: the Cuban cartoon of the Platt Amendment as a branding iron; host", draw: iron, sfx: [[0.02, "archive"]] },
  { b: 146, at: wf(146, "June") - 0.6, kind: "draw", note: "The vote: 16 yes, 11 no", draw: vote, sfx: [[0.6, "card"], [0.8, "card"]] },
  { b: 147, kind: "draw", note: "Archive: Tomás Estrada Palma, first president; host", draw: born, sfx: [[0.02, "archive"]] },
  { b: 148, kind: "close", note: "Host close-up: AND THE KEY GOT USED", heading: "AND THE KEY GOT USED", mood: "smug" },
  { b: 149, kind: "draw", note: "Two politicians quarrel; an American governor and a marine walk into Cuba's house; 1906 → 1909", draw: y1906, sfx: [[0.55, "card"], [0.8, "stamp"]] },
  { b: 151, kind: "draw", note: "1912: Black Cuban veterans protest; THEIR PARTY: BANNED", draw: y1912, sfx: [[0.1, "card"], [0.85, "stamp"]] },
  { b: 152, kind: "draw", note: "Marines guard a sugar mill; hats left lying on the field; THOUSANDS KILLED, BY MANY ESTIMATES", draw: crushed },
  { b: 154, kind: "draw", note: "Marines march past a warship; 1917 → 1922", draw: y1917, sfx: [[0.1, "card"], [0.8, "stamp"]] },
  { b: 156, kind: "draw", note: "Archive: General Enoch Crowder; host", draw: crowder, sfx: [[0.02, "archive"]] },
  { b: 157, kind: "draw", note: "A battleship in Havana with a banner: NOT AN INTERVENTION; puzzled Cubans", draw: notOne, sfx: [[0.05, "sea"], [0.25, "stamp"]] },
  { b: 160, kind: "draw", note: "The bad lesson: 1 LOSE, 2 MAKE TROUBLE, 3 CALL THE AMERICANS", draw: lesson, sfx: [[0.35, "card"], [0.65, "card"], [0.85, "card"]] },
];
