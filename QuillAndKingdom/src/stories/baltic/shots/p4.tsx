// Part 4 (7:30–10:00) = Rozhestvensky, then chapter 3 "A Fleet Built on Paper": the logbook, the ships by name, too
// heavy, too raw (b75–b100).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Chip, Deck, F, HullSection, INK, Letter, Log, Merchant, Narrator, Photo, Rail, Sea, SeaFront, SeaSky, Stage, Tag, Warship, lerp, osc, ramp, wf } from "../draw";
import { Shipyard } from "../sets2";
import { kit } from "../kit";

const rozhPhoto = (c: Ctx) => (
  <Photo c={c} img="rozhestvensky.jpg" cap="ADMIRAL ZINOVY ROZHESTVENSKY" sub="public domain" w={700} h={860} x={600} focus={[0.5, 0.3]} zoom={1.08} mood="smug">
    <Tag x={1370} y={250} text="GUNNERY EXPERT" o={ramp(c.abs, wf(75, "gunnery") - 0.2)} size={30} />
    <Tag x={1370} y={335} text="CHIEF OF THE NAVAL STAFF" o={ramp(c.abs, wf(75, "chief") - 0.2)} size={30} />
    <Tag x={1370} y={420} text="THE TSAR'S FAVOURITE" o={ramp(c.abs, wf(75, "favourite") - 0.2)} size={30} />
  </Photo>
);

// ---------------------------------------------------------------- b76–b77: the temper; he drags the fleet by a rope
const drag = (c: Ctx) => {
  const pull = ramp(c.abs, wf(77, "set") - 0.2, 5);
  const rage = 1 - ramp(c.abs, wf(77, "obeyed") - 0.3, 0.6);
  // the rope lies on the rock until he takes it; then its end stays in his left hand (Bean leans about a point 106 above the feet)
  const L = pull > 0.02 ? 22 + 4 * Math.sin(c.sec * 4) : 0, g = Math.min(1, Math.max(0, pull - 0.02) * 40), rad = (L * Math.PI) / 180;
  const rx = lerp(1250, lerp(1390, 1450, pull) - 160 * Math.cos(rad) + 115 * Math.sin(rad), g), ry = lerp(960, 939 - 160 * Math.sin(rad) - 115 * Math.cos(rad), g);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<>
      <Tag x={960} y={130} text="CLEVER · HONEST · FEARED FOR HIS TEMPER" o={ramp(c.abs, wf(76, "clever") - 0.2) * rage} size={32} />
      <Tag x={960} y={130} text="EAST, BY FORCE OF WILL" o={ramp(c.abs, wf(77, "force") - 0.4)} size={38} />
    </>}>
      <SeaSky mood="north" hy={540} />
      {[[180, 610, 0.3], [470, 680, 0.42]].map(([x, y, s], i) => <Warship key={x} x={x + pull * 60} y={y} s={s} kind={i ? "oslyabya" : "oldbb"} sec={c.sec + i} smoke={0.4} />)}
      <Warship x={lerp(560, 640, pull)} y={830} s={0.86} kind="borodino" sec={c.sec} smoke={0.4} />
      <SeaFront mood="north" y0={850} sec={c.sec} />
      <path d="M 1120 1200 L 1150 930 Q 1500 900 1980 920 L 1980 1200 Z" fill="#a8946a" stroke={INK} strokeWidth={6} />
      {["#1a1512", "#d8b47a"].map((col, i) => <path key={col} d={`M ${lerp(560, 640, pull) + 372} 770 Q 1160 ${lerp(960, 805, pull)} ${rx} ${ry}`} fill="none" stroke={i ? col : INK} strokeWidth={i ? 9 : 16} strokeLinecap="round" />)}
      <F k="rozh" x={lerp(1390, 1450, pull)} y={1045} s={1.02} facing={pull > 0.02 ? 1 : -1} mood="angry" leftArm={pull > 0.02 ? 96 : osc(c.sec, 0.5, 110, 150)} rightArm={pull > 0.02 ? 30 : osc(c.sec, 0.5, 150, 110)} lean={L} walk={pull > 0.02 ? c.sec * 4 : undefined} />
      {pull > 0.02 && <circle cx={rx} cy={ry} r={13} fill="#fff" stroke={INK} strokeWidth={5} />}
    </Stage>
  );
};

const oct = (c: Ctx) => <Log c={c} date="OCTOBER 1904" rows={[
  ["MILES TO GO", "about 18,000", wf(79, "about")],
  ["SPEED", "18 knots, on paper", wf(80, "eighteen")],
  ["COAL", "promised by contract", wf(81, "promised")],
  ["READINESS", "untested", wf(81, "untested")],
]} />;

const suvorovPhoto = (c: Ctx) => <Photo c={c} img="suvorov.jpg" cap="KNYAZ SUVOROV · REVAL, 1904" sub="Rozhestvensky's flagship · public domain" w={1160} h={800} x={760} focus={[0.45, 0.55]} zoom={1.12} mood="surprised" />;

// ---------------------------------------------------------------- b83: the four Borodinos, by name
const four = (c: Ctx) => {
  const N: [string, number, number, number][] = [["KNYAZ SUVOROV", wf(83, "Knyaz"), 520, 612], ["ALEKSANDR III", wf(83, "Imperator"), 1400, 612], ["BORODINO", wf(83, "Borodino", 1), 520, 940], ["ORYOL", wf(83, "Oryol"), 1400, 940]];
  return (
    <Sea c={c} mood="day" hy={400} y0={965} z1={1.02} over={<>
      <Tag x={960} y={110} text="FOUR NEW BATTLESHIPS · BORODINO CLASS" o={ramp(c.abs, wf(83, "four") - 0.2)} size={36} />
      {N.map(([t, at, x, y]) => <Tag key={t} x={x} y={y + 52} text={t} o={ramp(c.abs, at - 0.15, 0.3)} size={27} dark={false} />)}
    </>}>
      {N.map(([t, at, x, y], i) => <g key={t} opacity={0.45 + 0.55 * ramp(c.abs, at - 0.2, 0.4)}><Warship x={x + c.sec * 3} y={y} s={0.66} kind="borodino" sec={c.sec + i} /></g>)}
    </Sea>
  );
};
// ---------------------------------------------------------------- b84: the guns
const guns = (c: Ctx) => (
  <Sea c={c} mood="day" hy={560} y0={900} z0={1.02} z1={1.05} focus={[960, 700]} over={<>
    <Tag x={1420} y={985} text="4 × TWELVE-INCH GUNS" o={ramp(c.abs, wf(84, "four") - 0.2)} size={34} />
    <Tag x={500} y={985} text="12 × SIX-INCH GUNS" o={ramp(c.abs, wf(84, "twelve", 1) - 0.2)} size={34} />
  </>}>
    <Warship x={960} y={860} s={1.7} kind="borodino" sec={c.sec} elev={6 + 6 * Math.sin(c.sec * 1.5)} />
  </Sea>
);

// ---------------------------------------------------------------- b85–b86: the long tail
const tail = (c: Ctx) => {
  const x0 = lerp(200, -3700, ramp(c.abs, wf(85, "Oslyabya") - 0.6, c.from + c.dur - wf(85, "Oslyabya") - 1.2));
  const L: [string, string, number][] = [["OSLYABYA", "oslyabya", 500], ["SISSOI VELIKY", "oldbb", 1180], ["NAVARIN", "oldbb", 1820], ["ADMIRAL NAKHIMOV", "coastal", 2440], ["AURORA", "aurora", 3080], ["OLEG", "aurora", 3760]];
  return (
    <Sea c={c} mood="day" hy={420} y0={700} z1={1.02} over={<>
      <Tag x={960} y={120} text="MORE THAN 40 SHIPS" o={ramp(c.abs, wf(86, "forty") - 0.4)} size={42} />
      <Narrator c={c} mood="happy" />
    </>} front={<g transform={`translate(${x0} 0)`}>
      {L.map(([t, , x]) => <g key={t} opacity={Math.min(1, Math.max(0, (x0 + x - 210) / 90)) * Math.min(1, Math.max(0, (1710 - x0 - x) / 90))}><rect x={x - t.length * 12 - 20} y={690} width={t.length * 24 + 40} height={52} rx={9} fill={P.cream} stroke={INK} strokeWidth={4} /><text x={x} y={726} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={29} fill={INK}>{t}</text></g>)}
    </g>}>
      <g transform={`translate(${x0 * 0.5} 0)`}>{[300, 760, 1220, 1680, 2140, 2600].map((x, i) => <Merchant key={x} x={x} y={445} s={0.26} sec={c.sec + i} flag="ru" />)}</g>
      <g transform={`translate(${x0} 0)`}>
        {L.map(([t, k, x], i) => <Warship key={t} x={x} y={655} s={0.66} kind={k as "aurora"} sec={c.sec + i} />)}
        <Warship x={4420} y={655} s={0.66} kind="repair" sec={c.sec} />
        <Merchant x={5020} y={655} s={0.7} sec={c.sec} flag="ru" />
      </g>
    </Sea>
  );
};

// ---------------------------------------------------------------- b88–b90: tumblehome
const tumblehome = (c: Ctx) => {
  const a = ramp(c.abs, wf(89, "tumblehome") - 0.2), b = ramp(c.abs, wf(90, "sensitive") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[700, 560]} over={<>
      <Narrator c={c} mood="smug" />
      <Tag x={700} y={90} text="FIRST: THE NEW BATTLESHIPS WERE HEAVY" o={ramp(c.abs, c.from + 0.1)} size={32} />
      <Tag x={1505} y={300} text="TUMBLEHOME · FRENCH DESIGN" o={a} size={28} />
      <Tag x={1505} y={385} text="SIDES CURVE INWARD" o={ramp(c.abs, wf(89, "curved") - 0.2)} size={28} />
      <Tag x={1505} y={470} text="ADD WEIGHT UP HIGH = TROUBLE" o={b} size={28} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill={P.parch} />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 150} -60 L ${i * 150} 1140 M -60 ${i * 100} L 1980 ${i * 100}`} stroke="#e6d6ae" strokeWidth={3} />)}
      <HullSection x={700} y={760} s={1.25} load={0.12 * b} flood={0.12 * b * Math.sin(c.sec * 1.4)} sec={c.sec} />
      <g opacity={a} fill="none" stroke={P.crimson} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round">
        <path d="M 290 640 Q 300 490 440 380 M 408 384 L 444 376 L 440 414" />
        <path d="M 1110 640 Q 1100 490 960 380 M 992 384 L 956 376 L 960 414" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b91–b93: weight goes on, she floats lower
const weights = (c: Ctx) => {
  const W: [string, number][] = [["FITTINGS", wf(91, "extra")], ["TALLER TOP", wf(91, "taller")], ["CHANGES", wf(91, "changes")]];
  const i = c.abs < W[1][1] ? 0 : c.abs < W[2][1] ? 1 : 2;
  const k = Math.min(1, Math.max(0, (c.abs - W[i][1] + 0.4) / 1.6));
  const sink = 8 * W.reduce((a, [, t]) => a + ramp(c.abs, t + 1.2, 0.8), 0);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 700]} over={<>
      <Chip text="THE SHIPYARDS · 1904" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={960} y={1035} text={c.abs < wf(93, "Oryol") - 0.3 ? "LOWER IN THE WATER THAN DESIGNED" : "ORYOL · RUSHED OUT, WORK UNFINISHED"} o={ramp(c.abs, wf(92, "lower") - 0.4)} size={32} />
    </>}>
      <SeaSky mood="north" hy={600} />
      <Warship x={960} y={850} s={1.2} kind="borodino" sec={0} smoke={0} sink={sink} />
      <SeaFront mood="north" y0={862} sec={c.sec} />
      <Shipyard hookX={960 + (i - 1) * 130} hookY={lerp(250, 520, k)} load={W[i][0]} sec={c.sec} />
      <g transform="translate(240 940)"><rect x={-190} y={0} width={420} height={26} fill="#a8733f" stroke={INK} strokeWidth={5} /></g>
      <F k="worker" x={150} y={942} s={0.62} holdR="hammer" rightArm={osc(c.sec, 0.5, 60, 140)} />
      <F k="worker" x={350} y={942} s={0.62} holdR="hammer" rightArm={osc(c.sec + 0.2, 0.5, 60, 140)} coat="#3f5a4a" hatColor="#2f4438" />
      <F k="worker" x={1650} y={945} s={0.62} holdR="none" facing={-1} rightArm={osc(c.sec, 1.2, 120, 160)} coat="#6a3f3a" />
      <rect x={1540} y={944} width={260} height={26} fill="#a8733f" stroke={INK} strokeWidth={5} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b94–b95: Politovsky at the yard
const yardman = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[760, 900]} over={<Tag x={960} y={120} text="HE HELPED BUILD THE BORODINO" o={ramp(c.abs, wf(95, "months") - 0.2)} size={34} />}>
    <SeaSky mood="north" hy={600} />
    <Warship x={1250} y={840} s={0.95} kind="borodino" sec={0} smoke={0} />
    <SeaFront mood="north" y0={850} sec={c.sec} />
    <Shipyard hookX={1500} hookY={330} load="PLATES" sec={c.sec} />
    <rect x={-60} y={930} width={2040} height={240} fill="#8f8a84" stroke={INK} strokeWidth={6} />
    <F k="politovsky" x={560} y={1035} s={1.06} holdR="papers" rightArm={osc(c.sec, 1.6, 66, 84)} nod={6} mood="calm" />
    <F k="worker" x={1020} y={1035} s={0.9} facing={-1} holdR="hammer" rightArm={osc(c.sec, 1.1, 40, 80)} nod={osc(c.sec, 0.9, -4, 5)} />
  </Stage>
);
const notReturn = (c: Ctx) => (
  <Letter c={c} chip="REVAL · SUMMER 1904" size={58} lines={["“It seems to me", "that I shall not return.”"]} at={[wf(97, "It"), wf(97, "that")]} />
);

// ---------------------------------------------------------------- b99–b100: the crews
const crews = (c: Ctx) => {
  const G: [string, number, number][] = [["RESERVISTS", wf(100, "reservists"), 330], ["FARM BOYS", wf(100, "conscripted"), 860], ["FACTORY WORKERS", wf(100, "factory"), 1430]];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 700]} over={<>
      <Tag x={960} y={110} text="12,000 MEN · FOR SHIPS MOST HAD NEVER SAILED" o={ramp(c.abs, wf(100, "twelve") - 0.2)} size={32} />
      {G.map(([t, at, x]) => <Tag key={t} x={x + 30} y={250} text={t} o={ramp(c.abs, at - 0.2)} size={30} />)}
    </>}>
      <SeaSky mood="north" hy={560} />
      <Warship x={960} y={600} s={0.5} kind="borodino" sec={c.sec} />
      <SeaFront mood="north" y0={612} sec={c.sec} rows={3} />
      <Rail y={890} />
      <Deck y={890} />
      <g >
        <F k="priboy" x={240} y={1040} s={0.92} beard="captain" beardColor="#b9b2a6" holdR="cane" rightArm={osc(c.sec, 1.4, 14, 26)} mood="worried" />
        <F k="ruSailor" x={470} y={1050} s={0.92} beard="captain" beardColor="#8a8278" holdR="none" rightArm={osc(c.sec, 1.2, 110, 140)} />
      </g>
      <g >
        <F k="worker" x={770} y={1040} s={0.92} beard="none" hat="fedora" hatColor="#d8b45a" coat="#8a6a3a" holdR="hoe" rightArm={osc(c.sec, 1.5, 16, 30)} mood="surprised" />
        <F k="gunner" x={1000} y={1050} s={0.92} mood="surprised" leftArm={osc(c.sec, 0.9, 50, 90)} rightArm={osc(c.sec, 0.9, 90, 50)} />
      </g>
      <g >
        <F k="worker" x={1340} y={1040} s={0.92} holdR="tracts" rightArm={osc(c.sec, 1, 70, 100)} mood="sly" />
        <F k="worker" x={1580} y={1050} s={0.92} facing={-1} coat="#3f5a4a" hatColor="#2f4438" holdR="tracts" rightArm={osc(c.sec, 1.2, 40, 60)} mood="angry" />
      </g>
    </Stage>
  );
};

export const p4: Shot[] = [
  { b: 75, kind: "draw", note: "Archive: Admiral Rozhestvensky (public domain); GUNNERY EXPERT / CHIEF OF THE NAVAL STAFF / THE TSAR'S FAVOURITE; host", draw: rozhPhoto, sfx: [[0.02, "archive"]] },
  { b: 76, kind: "draw", note: "Rozhestvensky rages, then takes a rope over his shoulder and drags the battleships along; EAST, BY FORCE OF WILL", draw: drag },
  { b: 78, kind: "close", note: "Host close-up: IN TROUBLE BEFORE IT SAILED", heading: "IN TROUBLE BEFORE IT SAILED", mood: "grumpy" },
  { b: 79, kind: "draw", note: "Logbook, October 1904: about 18,000 miles / 18 knots on paper / coal by contract / untested; host", draw: oct, sfx: [[0.35, "pin"], [0.5, "pin"], [0.75, "pin"], [0.92, "pin"]] },
  { b: 82, kind: "draw", note: "Archive: Knyaz Suvorov dressed with flags at Reval, 1904 (public domain); host", draw: suvorovPhoto, sfx: [[0.02, "archive"]] },
  { b: 83, kind: "draw", note: "The four Borodino-class battleships light up as they are named", draw: four, sfx: [[0.45, "pin"], [0.7, "pin"], [0.84, "pin"], [0.94, "pin"]] },
  { b: 84, kind: "draw", note: "A Borodino close up, her guns lift; 4 × TWELVE-INCH / 12 × SIX-INCH", draw: guns },
  { b: 85, kind: "draw", note: "The camera runs down the line: Oslyabya, Sissoi Veliky, Navarin, Nakhimov, Aurora, Oleg, transports; MORE THAN 40 SHIPS; host", draw: tail, sfx: [[0.02, "sea"]] },
  { b: 87, kind: "close", note: "Host close-up: NOW LOOK INSIDE", heading: "NOW LOOK INSIDE", mood: "smug" },
  { b: 88, kind: "draw", note: "Blueprint cross-section: the sides curve inward (red arrows); add weight up high and she sways; host", draw: tumblehome },
  { b: 91, kind: "draw", note: "Shipyard crane lowers FITTINGS, TALLER TOP, CHANGES onto the ship and she settles lower; ORYOL · RUSHED OUT, WORK UNFINISHED", draw: weights, sfx: [[0.15, "card"], [0.3, "card"], [0.45, "card"]] },
  { b: 94, kind: "draw", note: "Politovsky at the yard with his plans, a worker reports; HE HELPED BUILD THE BORODINO", draw: yardman },
  { b: 96, kind: "draw", note: "Politovsky writes: “It seems to me that I shall not return.”", draw: notReturn },
  { b: 98, kind: "card", note: "Host card: SECOND: RAW CREWS — the experienced sailors were dead or trapped at Port Arthur", title: "SECOND: RAW CREWS", host: "r", mood: "grumpy", body: { vs: [{ h: "EXPERIENCED", lines: ["dead, or trapped", "at Port Arthur"], c: P.crimson }, { h: "AVAILABLE", lines: ["whoever", "was left"], c: P.royal }] } },
  { b: 100, kind: "draw", note: "On deck: old reservists, farm boys with a hoe, factory workers with leaflets; 12,000 MEN", draw: crews, sfx: [[0.4, "pin"], [0.55, "pin"], [0.8, "pin"]] },
];
void kit;
