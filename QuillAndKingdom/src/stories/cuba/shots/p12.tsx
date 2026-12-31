// Part 12 (27:30–30:00) = the Special Period and the rafts; chapter 12 "Two Small Planes", to the Helms-Burton Act (b357–b391).
import type { Ctx, Shot } from "../../../kit/film";
import { Blackout, Cessna, Chip, Cloth, Cloud, F, Fence, Glow, INK, Island, Lectern, LittleHavana, NUM, Narrator, P, Pics, Raft, Row, S, Stage, TITLE, Tag, Water, Words, lerp, osc, ramp, wf } from "../draw";
import { Room, Table } from "./p2";
import { Harbour } from "./p3";

// ---------------------------------------------------------------- b357–b361: the special period
const gone = (c: Ctx) => {
  const k = ramp(c.abs, wf(357, "disappeared") - 0.6, 1.6), t = ramp(c.abs, wf(358, "trade") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Chip text="DECEMBER 1991" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1200} y={92} text="MOST OF CUBA’S TRADE: GONE" o={t} size={40} /></>}>
      <Harbour />
      <g opacity={1 - k} transform={`translate(${lerp(1180, 2100, k)} ${760 + osc(c.sec, 1.6, -5, 5)})`} {...S}><path d="M -470 -60 H 440 L 510 -100 L 440 80 H -400 Z" fill="#b8332a" /><path d="M 230 -66 V -220 H 400 V -66 Z" fill="#fdf6e2" />{[-340, -170, 0].map((x) => <rect key={x} x={x - 70} y={-130} width={140} height={70} fill="#c98f52" />)}<g transform="translate(-440 -250)"><path d="M 0 0 V 190" strokeWidth={9} /><Cloth k="su" h={90} /></g></g>
      <path d="M -60 960 H 1980 V 1200 H -60 Z" fill="#b9b2a4" {...S} /><F k="supporter" x={420} y={1090} s={1.42} mood="worried" rightArm={osc(c.sec, 1.4, 70, 100)} leftArm={24} /><F k="campesina" x={800} y={1090} s={1.34} holdR="none" mood="worried" rightArm={20} />
    </Stage>
  );
};
const special = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Words c={c} x={800} y={170} w={1040} size={58} lines={["“SPECIAL PERIOD", "IN TIME OF PEACE”"]} at={[wf(359, "special") - 0.1, wf(359, "time") - 0.1]} who="what Castro called it" />}>
    <Room c="#4a5a3a" c2="#566644" /><g transform="translate(130 190)"><Cloth k="cu" h={140} /></g><F k="fidel" x={460} y={1040} s={1.52} beardColor="#6a6058" rightArm={osc(c.sec, 0.9, 80, 130)} leftArm={24} /><Lectern x={460} y={1205} />
  </Stage>
);
const oxen = (c: Ctx) => (
  <Pics c={c} title="THE SPECIAL PERIOD, 1994" host="surprised" items={[
    { n: "transport94.jpg", x: 450, y: 590, w: 760, h: 640, rot: -1.5, cap: "ANIMALS INSTEAD OF ENGINES", at: c.from + 0.05, focus: "50% 55%" },
    { n: "bici94.jpg", x: 1200, y: 600, w: 600, h: 700, rot: 1.5, cap: "THREE ON ONE BICYCLE", at: wf(361, "lights") - 0.3, focus: "50% 45%" },
  ]} />
);

// ---------------------------------------------------------------- b362–b370: the rafts
const rafts = (c: Ctx) => {
  const d = ramp(c.abs, wf(363, "Nobody") - 0.1);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[960, 700]} over={<><Chip text="SUMMER 1994" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1130} y={92} text="MORE THAN 30,000 PEOPLE" o={ramp(c.abs, wf(362, "thirty") - 0.2) * (1 - d)} size={42} /><Tag x={1130} y={92} text="NOBODY KNOWS HOW MANY DROWNED" o={d} size={38} /></>}>
      <Raft /><F k="rafter" x={770} y={880} s={1.0} rightArm={osc(c.sec, 1, 110, 150)} /><F k="mother" x={1180} y={880} s={0.96} holdR="none" facing={-1} rightArm={osc(c.sec, 1.6, 20, 40)} />
    </Stage>
  );
};
const picked = (c: Ctx) => (
  <Pics c={c} title="PICKED UP AT SEA, BUT NOT TAKEN TO FLORIDA" host="surprised" items={[
    { n: "rafters94_ship.jpg", x: 430, y: 580, w: 740, h: 600, rot: -1.5, cap: "ABOUT 2,000 CUBANS ON ONE US SHIP, 1994", at: c.from + 0.05, focus: "50% 50%" },
    { n: "gitmo_camp94.jpg", x: 1190, y: 600, w: 700, h: 600, rot: 1.5, cap: "THE CAMP AT GUANTÁNAMO, 1994", at: wf(365, "camp") - 0.4, focus: "45% 50%" },
  ]} />
);
/** the raft's way: off the north coast, out to sea, round the eastern tip, into Guantánamo Bay (always on water) */
const ROUTE: [number, number][] = [[540, 395], [800, 330], [1120, 420], [1400, 590], [1560, 760], [1530, 900], [1400, 945], [1290, 915]];
const along = (p: [number, number][], q: number): [number, number] => { const f = Math.min(p.length - 1.0001, q * (p.length - 1)), i = Math.floor(f), t = f - i; return [lerp(p[i][0], p[i + 1][0], t), lerp(p[i][1], p[i + 1][1], t)]; };
const circle = (c: Ctx) => {
  const a = ramp(c.abs, wf(367, "out") - 0.3), b = ramp(c.abs, wf(367, "fence") - 0.4), q = ramp(c.abs, wf(367, "out"), 3.6), [x, y] = along(ROUTE, q);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[860, 560]} over={<><Tag x={480} y={92} text="OUT OF CUBA …" o={a} size={44} /><Tag x={1320} y={92} text="… AND BACK INTO CUBA" o={b} size={44} /><Narrator c={c} mood="surprised" /></>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#1f8fa8" /><Island x={800} y={640} s={1.45} />
      <g opacity={b} transform="translate(1290 800)"><circle r={56 + 6 * Math.sin(c.sec * 5)} fill="none" stroke={P.crimson} strokeWidth={12} /><g {...S} strokeWidth={6} stroke="#4a5260">{[-34, -12, 12, 34].map((v) => <path key={v} d={`M ${v} -30 V 30`} />)}<path d="M -44 -12 H 44 M -44 12 H 44" /></g></g>
      <g transform={`translate(${x} ${y})`} {...S}><ellipse cx={-34} cy={10} rx={26} ry={13} fill="#2f3036" /><ellipse cx={34} cy={10} rx={26} ry={13} fill="#2f3036" /><rect x={-62} y={-10} width={124} height={16} fill="#b98a55" /><path d="M 0 -10 V -110 Q 50 -70 54 -22 H 0" fill="#f4e3c1" /></g>
    </Stage>
  );
};
const lastPlane = (c: Ctx) => {
  const k = ramp(c.abs, wf(369, "flew") - 0.4, 4), s = ramp(c.abs, wf(370, "four") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Chip text="31 JANUARY 1996" o={ramp(c.abs, wf(369, "January") - 0.2)} /><Tag x={1200} y={92} text="LESS THAN FOUR WEEKS LATER …" o={s} size={40} /></>}>
      <Fence />
      <g transform={`translate(${lerp(1560, 2400, k)} ${lerp(330, 170, k)}) rotate(-9)`} {...S}><path d="M -260 -20 Q -240 -44 -180 -44 H 180 Q 250 -40 280 0 Q 250 30 180 34 H -180 Q -240 30 -260 -20 Z" fill="#fbfaf6" /><path d="M -240 -30 L -290 -130 H -230 L -160 -44 Z" fill="#26508f" /><path d="M 30 10 L -90 110 H -40 L 110 14 Z" fill="#c9d2dc" />{[-120, -70, -20, 30, 80, 130].map((x) => <circle key={x} cx={x} cy={-12} r={11} fill="#9fd4ee" strokeWidth={3} />)}</g>
    </Stage>
  );
};
const lightsOut = (c: Ctx) => {
  const off = c.abs > wf(371, "lights") ? 1 : 0;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={400} y={92} text="NO FRIEND WITH OIL …" o={ramp(c.abs, wf(371, "friend") - 0.2)} size={42} /><Tag x={1120} y={92} text="… NO LIGHT IN HAVANA" o={off} size={36} /><Narrator c={c} mood="smug" /></>}>
      <Blackout lamp={90} /><g opacity={1 - off}><Row y={800} dark lit={0.95} /></g><Glow x={640} y={860} r={330} /><F k="mother" x={560} y={1085} s={1.44} rightArm={osc(c.sec, 1.6, 56, 70)} /><F k="boyFidel" x={900} y={1090} s={1.08} coat="#4fa3b8" mood="worried" rightArm={20} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b373–b378: Brothers to the Rescue
const Sea: React.FC = () => <g><rect x={-60} y={-60} width={2040} height={1200} fill="#8fd4f2" /><Cloud x={360} y={250} s={1.2} /><Cloud x={1560} y={330} /><Water y={640} /></g>;
const rescue = (c: Ctx) => {
  const r = ramp(c.abs, wf(374, "1995") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<><Tag x={560} y={92} text="BROTHERS TO THE RESCUE" o={ramp(c.abs, wf(373, "Brothers") - 0.2)} size={42} /><Tag x={1420} y={92} text="1995: RAFTERS SENT BACK" o={r} size={38} /></>}>
      <Sea /><Cessna x={lerp(420, 1330, c.t)} y={330 + osc(c.sec, 1.7, -14, 14)} s={1.15} />
      <g transform={`translate(${lerp(1000, 900, c.t)} ${880 + osc(c.sec, 1.5, -8, 8)})`} {...S}>{[-190, -64, 64, 190].map((x) => <ellipse key={x} cx={x} cy={22} rx={74} ry={32} fill="#2f3036" />)}<rect x={-260} y={-26} width={520} height={34} fill="#b98a55" /></g>
      <F k="rafter" x={lerp(900, 800, c.t)} y={862} s={0.92} mood="happy" rightArm={osc(c.sec, 0.7, 130, 165)} leftArm={osc(c.sec, 0.7, 130, 160)} /><F k="mother" x={lerp(1110, 1010, c.t)} y={862} s={0.88} holdR="none" mood="happy" rightArm={osc(c.sec, 0.8, 120, 160)} />
    </Stage>
  );
};
const basulto = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={1080} y={300} text="“A SECOND BAY OF PIGS”" o={ramp(c.abs, wf(375, "second") - 0.2)} size={50} />}>
    <LittleHavana /><F k="pilot" x={620} y={1085} s={1.5} mood="angry" rightArm={osc(c.sec, 0.8, 80, 140)} leftArm={osc(c.sec, 1, 30, 70)} /><g opacity={ramp(c.abs, c.from + 0.2)}><rect x={350} y={955} width={540} height={70} rx={10} fill={P.cream} {...S} strokeWidth={5} /><text x={620} y={1003} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={INK}>JOSÉ BASULTO</text></g><F k="miami" x={1500} y={1085} s={1.4} facing={-1} mood="worried" rightArm={24} />
  </Stage>
);
const leaflets = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={520} y={92} text="LEAFLETS OVER HAVANA" o={ramp(c.abs, wf(377, "leaflets") - 0.2)} size={42} /><Tag x={1420} y={92} text="CUBA: WE WILL ACT" o={ramp(c.abs, wf(378, "warned") - 0.2)} size={42} /></>}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#8fd4f2" /><Cloud x={300} y={260} /><Row y={800} /><rect x={-60} y={800} width={2040} height={400} fill="#b9b2a4" {...S} />
    <Cessna x={lerp(300, 1500, c.t)} y={270} s={0.9} />{Array.from({ length: 16 }, (_, i) => { const q = Math.max(0, c.sec * 0.17 - i * 0.045); return q > 0 && q < 1 ? <g key={i} transform={`translate(${380 + i * 62 + 30 * Math.sin(c.sec * 2 + i)} ${300 + q * 640}) rotate(${40 * Math.sin(c.sec * 2.4 + i)})`} opacity={Math.min(1, (1 - q) * 6)}><rect x={-20} y={-13} width={40} height={26} fill="#fffdf6" {...S} strokeWidth={3} /></g> : null; })}
    <F k="raul" x={1540} y={1090} s={1.44} facing={-1} mood="angry" rightArm={osc(c.sec, 0.9, 110, 150)} /><F k="supporter" x={420} y={1090} s={1.32} mood="surprised" rightArm={osc(c.sec, 1, 90, 130)} />
  </Stage>
);

// ---------------------------------------------------------------- b379–b384: 24 February 1996
const Mig: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}><path d="M -200 -20 L -240 -120 H -190 L -110 -34 Z" fill="#6a7a6a" /><path d="M -220 -8 Q -100 -40 60 -40 Q 180 -34 250 0 Q 170 26 60 28 H -220 Z" fill="#8a9a86" /><path d="M 60 -40 Q 90 -68 130 -58 Q 156 -48 166 -28 Z" fill="#bfe6f5" /><path d="M 20 4 L -130 70 H -170 L -90 6 Z" fill="#6a7a6a" /></g>
);
const shot = (c: Ctx) => {
  const j = ramp(c.abs, wf(380, "jets") - 0.6, 1.6), a = wf(380, "shot"), b = wf(380, "missiles"), one = ramp(c.abs, a, 0.5), two = ramp(c.abs, b + 0.3, 0.5), home = ramp(c.abs, wf(381, "third") - 0.3, 1.8);
  const puff = (x: number, y: number, k: number) => k > 0 ? <g transform={`translate(${x} ${y})`} opacity={1 - 0.55 * ramp(c.abs, a + 2.4, 3)}>{[[-60, 10, 60], [10, -40, 78], [70, 14, 58], [6, 36, 64]].map(([dx, dy, r], i) => <circle key={i} cx={dx} cy={dy} r={r * k} fill={["#8a8794", "#a5a2ae", "#77747f", "#96939f"][i]} {...S} strokeWidth={4} />)}</g> : null;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<><Chip text="24 FEBRUARY 1996" o={ramp(c.abs, wf(379, "February") - 0.2)} /><Tag x={1300} y={92} text="THREE PLANES, UNARMED" o={ramp(c.abs, wf(379, "three") - 0.2) * (1 - one)} size={40} /><Tag x={1300} y={92} text="TWO SHOT DOWN" o={one} size={46} /></>}>
      <Sea />
      <g opacity={1 - one}><Cessna x={lerp(300, 760, ramp(c.sec, 8))} y={360} s={0.8} /></g><g opacity={1 - two}><Cessna x={lerp(560, 1080, ramp(c.sec, 9))} y={560} s={0.8} /></g><Cessna x={lerp(260, 560, ramp(c.sec, 9)) - 900 * home} y={740 - 160 * home} s={0.72} flip={home > 0} />
      {puff(760, 360, one)}{puff(1080, 560, two)}
      <g opacity={j}><g transform="scale(-1 1)"><Mig x={-lerp(2200, 1560, j)} y={300} s={0.9} /></g></g>
    </Stage>
  );
};
const four = (c: Ctx) => {
  const N: [string, string][] = [["CARLOS COSTA", "Carlos"], ["ARMANDO ALEJANDRE", "Armando"], ["MARIO DE LA PEÑA", "Mario"], ["PABLO MORALES", "Pablo"]];
  return (
    <Stage c={c} z0={1} z1={1.03} focus={[960, 560]}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#26304a" /><rect x={420} y={130} width={1080} height={820} rx={18} fill="#e9e4da" {...S} strokeWidth={8} /><rect x={450} y={160} width={1020} height={760} rx={12} fill="none" stroke="#a59a84" strokeWidth={5} />
      <text x={960} y={270} textAnchor="middle" fontFamily={NUM} fontSize={76} fill="#6b5f48">24 · II · 1996</text>
      {N.map(([t, w], i) => <text key={t} x={960} y={420 + i * 130} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={72} fill={INK} opacity={ramp(c.abs, wf(382, w) - 0.2)}>{t}</text>)}
      {[250, 1670].map((x, i) => <g key={x}><Glow x={x} y={560} r={240} /><g transform={`translate(${x} 900)`} {...S}><rect x={-34} y={-260} width={68} height={260} fill="#fdf6e2" /><path d={`M 0 -272 Q -26 -306 0 ${-356 + osc(c.sec, 0.5, -8, 8, i)} Q 26 -306 0 -272 Z`} fill="#ffb03a" /></g></g>)}
    </Stage>
  );
};
const where = (c: Ctx) => {
  const a = ramp(c.abs, wf(383, "airspace") - 0.4), b = ramp(c.abs, wf(384, "international") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[900, 560]} over={<><Tag x={480} y={92} text="CUBA: OUR AIRSPACE" o={a} size={40} /><Tag x={1360} y={92} text="UN AVIATION AGENCY: INTERNATIONAL WATERS" o={b} size={30} /><Narrator c={c} mood="surprised" /></>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#1f8fa8" /><Island x={820} y={755} s={1.45} />
      <path d="M 40 600 Q 340 370 720 410 Q 1140 460 1500 740" fill="none" stroke="#fdf6e2" strokeWidth={8} strokeDasharray="30 20" /><text x={330} y={520} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill="#fdf6e2" transform="rotate(-22 330 520)" stroke={INK} strokeWidth={8} paintOrder="stroke">EDGE OF CUBA’S AIRSPACE</text>
      {[[740, 280], [900, 250]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={30 + 5 * Math.sin(c.sec * 5 + i)} fill="none" stroke={P.goldLight} strokeWidth={8} /><path d="M -18 -18 L 18 18 M 18 -18 L -18 18" stroke={P.crimson} strokeWidth={14} strokeLinecap="round" /></g>)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b385–b391: Helms-Burton
const signs = (c: Ctx) => {
  const k = ramp(c.abs, wf(387, "signed") - 0.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={520} y={92} text="CLINTON HAD RESISTED IT" o={ramp(c.abs, wf(386, "resisting") - 0.3)} size={40} /><Tag x={1400} y={92} text="MARCH 1996: SIGNED" o={k} size={42} /></>}>
      <Room c="#3a5a8a" c2="#446696" /><g transform="translate(220 200)"><Cloth k="us" h={150} /></g><F k="kennedy" x={900} y={1040} s={1.5} hair="western" hairColor="#b9b4aa" trim="#2a6ab0" holdR="pen" mood={k > 0.5 ? "stern" : "worried"} rightArm={lerp(osc(c.sec, 1.2, 80, 100), osc(c.sec, 0.5, 54, 62), k)} leftArm={30} /><F k="congressman" x={1500} y={1040} s={1.38} facing={-1} holdR="papers" mood="stern" rightArm={osc(c.sec, 1.2, 70, 90)} />
      <Table y={870} /><path d="M 940 912 L 980 856 L 1260 856 L 1240 912 Z" fill="#fdf6e2" {...S} />
    </Stage>
  );
};
const intoLaw = (c: Ctx) => {
  const o = ramp(c.abs, wf(389, "orders") - 0.4), l = ramp(c.abs, wf(390, "law") - 0.5), n = ramp(c.abs, wf(391, "simply") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[860, 560]} over={<><Tag x={480} y={92} text="BEFORE: A PRESIDENT’S ORDER" o={o * (1 - l)} size={36} /><Tag x={860} y={92} text="NOW: A LAW" o={l} size={50} /><Tag x={760} y={1010} text="ONE PRESIDENT CAN’T SIMPLY END IT" o={n} size={36} /><Narrator c={c} mood="surprised" /></>}>
      <Room c="#6a5a3a" c2="#766646" />
      <g opacity={1 - 0.85 * l} transform={`translate(${lerp(760, 330, l)} 520) rotate(-3)`} {...S}><rect x={-210} y={-250} width={420} height={500} fill="#fdf6e2" /><text y={-160} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={48} fill={INK} stroke="none">ORDER</text>{[-90, -40, 10, 60, 110].map((y) => <path key={y} d={`M -160 ${y} H 160`} stroke="#c9b994" />)}<path d="M -20 190 q 20 -40 40 -4 t 40 -8 t 50 8" fill="none" stroke="#26508f" strokeWidth={6} /></g>
      <g opacity={l} transform={`translate(900 ${lerp(300, 540, l)})`} {...S}><path d="M -330 -290 H 290 Q 330 -290 330 -250 V 330 H -290 Q -330 330 -330 290 Z" fill="#26508f" strokeWidth={9} /><path d="M -330 290 Q -330 250 -290 250 H 330 V 330 H -290 Q -330 330 -330 290 Z" fill="#fdf6e2" /><text y={-110} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={76} fill={P.goldLight} stroke="none">HELMS-</text><text y={-24} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={76} fill={P.goldLight} stroke="none">BURTON</text><text y={62} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={76} fill={P.goldLight} stroke="none">ACT</text><text y={180} textAnchor="middle" fontFamily={NUM} fontSize={84} fill="#fdf6e2" stroke="none">1996</text>
        <g opacity={n} transform="translate(330 60)"><path d="M -50 -40 V -90 Q -50 -140 0 -140 Q 50 -140 50 -90 V -40" fill="none" strokeWidth={34} /><path d="M -50 -40 V -90 Q -50 -140 0 -140 Q 50 -140 50 -90 V -40" fill="none" stroke="#b9bcc4" strokeWidth={20} /><rect x={-90} y={-44} width={180} height={150} rx={16} fill={P.goldLight} strokeWidth={8} /><circle cy={20} r={18} fill={INK} /><path d="M 0 26 V 62" strokeWidth={14} /></g></g>
    </Stage>
  );
};

export const p12: Shot[] = [
  { b: 357, kind: "draw", note: "The last Soviet freighter sails away and fades; worried Cubans on the quay; DECEMBER 1991", draw: gone, sfx: [[0.05, "sea"], [0.6, "card"]] },
  { b: 359, kind: "draw", note: "Castro at the lectern: SPECIAL PERIOD IN TIME OF PEACE", draw: special, sfx: [[0.35, "card"]] },
  { b: 361, kind: "draw", note: "Archive wall: horse transport and a family bicycle, 1994; host", draw: oxen, sfx: [[0.04, "archive"], [0.45, "archive"]] },
  { b: 362, kind: "draw", note: "Rafters at sea; MORE THAN 30,000 PEOPLE; NOBODY KNOWS HOW MANY DROWNED", draw: rafts, sfx: [[0.05, "sea"], [0.4, "card"], [0.8, "card"]] },
  { b: 364, kind: "draw", note: "Archive wall: 2,000 Cubans on a US ship, the camp at Guantánamo; host", draw: picked, sfx: [[0.04, "archive"], [0.7, "archive"]] },
  { b: 366, kind: "draw", note: "A raft leaves the island on a map and ends behind a fence in Cuba; host", draw: circle, sfx: [[0.35, "card"], [0.65, "stamp"]] },
  { b: 368, kind: "draw", note: "The last plane leaves Guantánamo, 31 JANUARY 1996", draw: lastPlane, sfx: [[0.4, "card"], [0.8, "card"]] },
  { b: 371, kind: "draw", note: "The lights go out in Havana; a mother with a lantern; host", draw: lightsOut, sfx: [[0.35, "card"], [0.6, "stamp"]] },
  { b: 373, kind: "draw", note: "A small plane circles above a raft, people wave; 1995: RAFTERS SENT BACK", draw: rescue, sfx: [[0.15, "card"], [0.6, "card"]] },
  { b: 375, kind: "draw", note: "José Basulto in Little Havana: “A SECOND BAY OF PIGS”", draw: basulto, sfx: [[0.6, "card"]] },
  { b: 376, kind: "draw", note: "Leaflets fall on Havana; a Cuban commander shakes his fist", draw: leaflets, sfx: [[0.3, "paper"], [0.8, "card"]] },
  { b: 379, kind: "draw", note: "Three small planes over the sea; a jet; two are gone in smoke, the third turns home", draw: shot, sfx: [[0.1, "card"], [0.6, "boom"]] },
  { b: 382, kind: "draw", note: "A memorial stone with the four names between two candles", draw: four },
  { b: 383, kind: "draw", note: "A map: two crosses outside the edge of Cuba's airspace; both claims; host", draw: where, sfx: [[0.25, "card"], [0.85, "card"]] },
  { b: 385, kind: "draw", note: "Clinton signs at his desk; MARCH 1996: SIGNED", draw: signs, sfx: [[0.35, "card"], [0.8, "stamp"]] },
  { b: 388, kind: "draw", note: "A one-page order turns into a law book with a padlock: HELMS-BURTON ACT 1996; host", draw: intoLaw, sfx: [[0.4, "paper"], [0.65, "stamp"], [0.85, "card"]] },
];
