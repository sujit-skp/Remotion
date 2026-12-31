// Part 3 (5:00–7:30) = chapter 3 "The Ship in the Harbour": Martí, Weyler, the newspapers, the Maine, box one (b65–b98).
import type { Ctx, Shot } from "../../../kit/film";
import { Chip, Cloth, Cloud, Desk, F, House, INK, Island, Maine, NUM, Narrator, P, Photo, Pics, ReasonFile, S, Stage, TITLE, Tag, Water, lerp, osc, popIn, ramp, wf } from "../draw";
import { Room, Table } from "./p2";

export const Hills: React.FC<{ sky?: string; c?: string; y?: number }> = ({ sky = "#8fd4f2", c = "#7dbb62", y = 640 }) => (
  <g><rect x={-60} y={-60} width={2040} height={1200} fill={sky} /><Cloud x={330} y={250} s={1.2} /><Cloud x={1540} y={210} /><path d={`M -60 ${y + 60} Q 400 ${y - 120} 900 ${y + 10} Q 1500 ${y - 140} 1980 ${y + 50} L 1980 1200 L -60 1200 Z`} fill={c} {...S} /></g>
);
/** Havana harbour, by day or night, the waterline at y = 700 */
export const Harbour: React.FC<{ night?: boolean; children?: React.ReactNode }> = ({ night, children }) => (
  <g>
    <rect x={-60} y={-60} width={2040} height={1200} fill={night ? "#101a3c" : "#9adcf2"} />
    {night ? Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 389) % 1920} cy={(i * 151) % 420} r={2 + (i % 3)} fill="#fff" />) : <><Cloud x={420} y={190} s={1.3} /><Cloud x={1500} y={150} /></>}
    <path d="M -60 640 Q 300 540 700 590 Q 1200 520 1980 610 L 1980 760 L -60 760 Z" fill={night ? "#26365c" : "#8fbf7a"} {...S} />
    {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${60 + i * 330} 700) scale(0.42)`}><House x={0} y={0} w={230} h={390 + (i % 2) * 60} c={night ? "#3a486c" : ["#f6a57a", "#f9d56e", "#7fcfc0"][i % 3]} dark={night} lit={night ? 0.5 : 0} /></g>)}
    <Water y={700} c={night ? "#17305c" : "#1fa3b8"} l={night ? "#5a7ab8" : "#8fe0e6"} />
    {children}
  </g>
);

// ---------------------------------------------------------------- b66–b67: 1868
const ten = (c: Ctx) => {
  const y = Math.round(lerp(1868, 1878, ramp(c.abs, wf(67, "lasted") - 0.2, 1)));
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<>
      <g transform="translate(960 150)"><rect x={-190} y={-94} width={380} height={160} rx={20} fill={INK} stroke={P.goldLight} strokeWidth={6} /><text y={34} textAnchor="middle" fontFamily={NUM} fontSize={122} fill={P.goldLight}>{y}</text></g>
      <Tag x={960} y={290} text="TEN YEARS · THE WAR FAILS" o={ramp(c.abs, wf(67, "failed") - 0.5)} size={36} />
    </>}>
      <Hills /><g transform="translate(1050 380)"><line x1={0} y1={0} x2={0} y2={560} {...S} strokeWidth={12} /><Cloth k="cu" h={150} /></g>
      <F k="spSoldier" x={1620} y={1075} s={1.3} facing={-1} rightArm={osc(c.sec, 1.4, 14, 30)} />
      <F k="mambi" x={330} y={1080} s={1.38} rightArm={osc(c.sec, 1.1, 96, 134)} walk={c.sec * 5} /><F k="mambi" x={760} y={1085} s={1.3} rightArm={osc(c.sec, 1.2, 100, 130, 1)} beard="droopy" beardColor="#2a211b" walk={c.sec * 5 + 1} />
    </Stage>
  );
};
const martiPhoto = (c: Ctx) => <Photo c={c} n="marti.jpg" cap="JOSÉ MARTÍ" sub="poet, journalist, organiser · photographed in 1885" w={700} h={850} focus={[0.5, 0.3]} zoom={1.14} mood="happy" />;
const exile = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[860, 640]} over={<Chip text="NEW YORK · YEARS IN EXILE" o={ramp(c.abs, c.from + 0.1)} />}>
    <Room c="#4a6a8a" c2="#547696" />
    <g transform="translate(1120 170)" {...S}><rect width={560} height={460} fill="#cfe6f2" strokeWidth={14} stroke="#fdf6e2" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={14 + i * 90} y={180 + ((i * 67) % 140)} width={80} height={280 - ((i * 67) % 140)} fill={["#9a6a54", "#b8846a", "#8a7a8a"][i % 3]} strokeWidth={4} />)}<path d="M 280 0 V 460" stroke="#fdf6e2" strokeWidth={11} /></g>
    <F k="marti" x={640} y={1040} s={1.42} holdR="pen" rightArm={osc(c.sec, 0.8, 52, 66)} nod={5} />
    <Table y={860} />{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${1050 + i * 34} ${846 - i * 14}) rotate(${[-3, 2, -1, 3][i]})`}><rect x={-170} y={-10} width={340} height={26} fill="#fdf6e2" {...S} strokeWidth={4} /></g>)}
    <path d="M 740 896 L 780 846 L 1000 846 L 980 896 Z" fill="#fdf6e2" {...S} />
  </Stage>
);
const warned = (c: Ctx) => {
  const a = ramp(c.abs, wf(69, "out") - 0.3, 0.8), k = ramp(c.abs, wf(69, "warned") - 0.2, 1);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={440} y={92} text="SPAIN OUT" o={a} size={42} /><Tag x={1400} y={92} text="AND WHO COMES IN AFTER?" o={k} size={38} /></>}>
      <Hills sky="#ffd9a0" c="#8fc46a" />
      <g opacity={1 - 0.2 * a} transform={`translate(${lerp(330, -420, a)} 330)`}><line x1={0} y1={0} x2={0} y2={700} {...S} strokeWidth={12} /><Cloth k="es" h={170} /></g>
      <g opacity={k} transform={`translate(${lerp(1990, 1480, k)} 250)`}><line x1={0} y1={0} x2={0} y2={790} {...S} strokeWidth={12} /><Cloth k="us45" h={190} /></g>
      <F k="marti" x={880} y={1080} s={1.44} mood="worried" rightArm={osc(c.sec, 1.5, 74, 104)} leftArm={osc(c.sec, 1.7, 20, 44)} />
    </Stage>
  );
};
const martiDies = (c: Ctx) => <Photo c={c} n="marti_death.jpg" cap="THE DEATH OF MARTÍ" sub="Dos Ríos, 19 May 1895 · as an artist imagined it" w={1240} h={770} mood="grumpy" />;

// ---------------------------------------------------------------- b71–b75: reconcentration
const weylerPhoto = (c: Ctx) => <Photo c={c} n="weyler.jpg" cap="GENERAL VALERIANO WEYLER" sub="Spain’s commander in Cuba, 1896–97" w={690} h={850} focus={[0.5, 0.25]} zoom={1.14} mood="grumpy" />;
const driven = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 660]} over={<><Tag x={620} y={92} text="OFF THEIR LAND" o={ramp(c.abs, wf(72, "land") - 0.4)} size={38} /><Tag x={1380} y={92} text="INTO GUARDED TOWNS" o={ramp(c.abs, wf(72, "guarded") - 0.3)} size={38} /></>}>
    <Hills sky="#f3d9a8" c="#c2a25a" />
    <g transform="translate(1480 860)" {...S}><rect x={-60} y={-330} width={560} height={330} fill="#d9b98a" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M ${-60 + i * 82} -330 L ${-19 + i * 82} -400 L ${22 + i * 82} -330 Z`} fill="#b98a5a" />)}<rect x={90} y={-220} width={170} height={220} fill="#5a3f33" /></g>
    {[260, 620, 960].map((x, i) => <F key={x} k={i === 1 ? "mambi" : "campesina"} x={x + (c.sec * 22) % 200} y={1070 + i * 5} s={1.3} hat={i === 1 ? "campaign" : "scarf"} coat={["#b98a6a", "#f3ead2", "#8a9a7a"][i]} holdR="sack" mood="worried" rightArm={osc(c.sec, 1.4, 20, 32, i)} walk={c.sec * 5 + i} lean={5} />)}
    <F k="spSoldier" x={1640} y={1080} s={1.38} facing={-1} rightArm={osc(c.sec, 2, 14, 26)} />
  </Stage>
);
const hunger = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.07} focus={[960, 700]} over={<><Tag x={620} y={92} text="NOT ENOUGH FOOD" o={ramp(c.abs, wf(73, "food") - 0.5)} size={36} /><Tag x={1330} y={92} text="HARDLY ANY MEDICINE" o={ramp(c.abs, wf(73, "medicine") - 0.6)} size={36} /></>}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#8a94a4" /><rect x={-60} y={250} width={2040} height={720} fill="#b09a7c" {...S} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 150 - 40} 250 V 970`} stroke="#947f64" strokeWidth={6} />)}
    <rect x={-60} y={960} width={2040} height={240} fill="#8a7458" {...S} />
    <F k="campesina" x={520} y={1075} s={1.36} holdR="none" rightArm={osc(c.sec, 2.4, 30, 42)} nod={8} /><F k="mambi" x={960} y={1080} s={1.3} holdR="none" hat="none" hair="curly" hairColor="#2a211b" mood="worried" rightArm={14} nod={12} /><F k="campesina" x={1400} y={1075} s={1.32} coat="#7a8a9a" holdR="none" rightArm={20} leftArm={osc(c.sec, 2, 30, 44)} nod={9} />
  </Stage>
);
const dead = (c: Ctx) => {
  const one = ramp(c.abs, wf(75, "one") - 0.2, 0.4);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<>
      <Tag x={960} y={110} text="MORE THAN 100,000 DEAD" o={ramp(c.abs, wf(74, "one") - 0.2)} size={54} /><Tag x={960} y={210} text="MANY ESTIMATES GO HIGHER" o={ramp(c.abs, wf(74, "many") - 0.2)} size={30} dark={false} />
      <Tag x={960} y={1030} text="JOHN TONE’S ESTIMATE: ABOUT ONE CUBAN IN TEN" o={one} size={34} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#2a3550" />
      {Array.from({ length: 10 }, (_, i) => <g key={i} opacity={i === 7 ? 1 - 0.78 * one : 1}><F k={i % 2 ? "campesina" : "mambi"} x={186 + i * 172} y={910} s={0.93} holdR="none" mood="worried" rightArm={14} coat={["#f3ead2", "#b98a6a", "#e2cf9a", "#8a9a7a", "#d9cdb0"][i % 5]} nod={i === 7 ? 0 : 6 * one} /></g>)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b76–b79: the newspaper war
const pressPhotos = (c: Ctx) => (
  <Pics c={c} title="TWO NEWSPAPERS AT WAR IN NEW YORK" host="smug" items={[
    { n: "hearst.jpg", x: 330, y: 590, w: 500, h: 760, rot: -2, cap: "HEARST · THE JOURNAL", at: Math.max(c.from + 0.1, wf(76, "two") - 0.3), focus: "50% 20%" },
    { n: "pulitzer.jpg", x: 900, y: 590, w: 500, h: 760, rot: 1.5, cap: "PULITZER · THE WORLD", at: wf(76, "owners") - 0.1, focus: "50% 30%" },
    { n: "yellow_kids.jpg", x: 1400, y: 390, w: 440, h: 420, rot: -1, cap: "A CARTOON, 1898", at: wf(76, "war") - 0.2 },
  ]} />
);
const presses = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<><Tag x={620} y={92} text="SOME OF IT: TRUE" o={ramp(c.abs, wf(78, "true") - 0.5)} size={38} /><Tag x={1330} y={92} text="SOME OF IT: “IMPROVED”" o={ramp(c.abs, wf(79, "improved") - 0.4)} size={38} /></>}>
    <Room c="#8a7a3a" c2="#968648" />
    <g transform="translate(960 560)" {...S}><rect x={-330} y={-250} width={660} height={500} rx={20} fill="#4a5260" />{[-150, 150].map((x) => <g key={x} transform={`translate(${x} -60) rotate(${c.sec * 160})`}><circle r={110} fill="#8a94a4" /><path d="M -110 0 H 110 M 0 -110 V 110" /></g>)}<rect x={-280} y={110} width={560} height={90} fill="#2a2f3a" /></g>
    {Array.from({ length: 7 }, (_, i) => { const q = ((c.sec * 0.5 + i / 7) % 1); return <g key={i} opacity={Math.min(1, (1 - q) * 6)} transform={`translate(${960 + (i % 2 ? 1 : -1) * q * 340} ${700 - Math.sin(q * Math.PI) * 330 + q * 260}) rotate(${q * 300 * (i % 2 ? 1 : -1)})`}><rect x={-74} y={-50} width={148} height={100} fill="#fdf6e2" {...S} strokeWidth={4} /><rect x={-60} y={-38} width={120} height={22} fill={INK} /><path d="M -60 0 H 60 M -60 18 H 60 M -60 36 H 20" stroke={INK} strokeWidth={4} /></g>; })}
    <F k="hearst" x={330} y={1080} s={1.42} rightArm={osc(c.sec, 1.1, 80, 116)} mood="happy" /><F k="pulitzer" x={1590} y={1080} s={1.42} facing={-1} rightArm={osc(c.sec, 1.2, 80, 116, 1)} />
  </Stage>
);
const money = (c: Ctx) => {
  const T: [string, string, string][] = [["SUGAR", "sugar", "#7fcf8a"], ["MINES", "mines", "#c9a878"], ["RAILWAYS", "railways", "#8fbce6"]];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<><Tag x={960} y={92} text="AMERICAN MONEY IN CUBA" o={ramp(c.abs, wf(80, "American") - 0.1)} size={42} /><Narrator c={c} /></>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#1f8fa8" /><Island x={860} y={620} s={1.55} />
      {T.map(([t, w, col], i) => { const k = popIn(c.abs, wf(80, w) - 0.15); return k > 0 ? <g key={t} transform={`translate(${[430, 880, 1310][i]} ${[470, 560, 700][i]}) scale(${k})`}><circle r={112} fill={col} {...S} /><circle r={92} fill="none" stroke="#fdf8ea" strokeWidth={5} /><text y={10} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={t.length > 6 ? 30 : 40} fill={INK}>{t}</text><text y={62} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>$</text></g> : null; })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b81–b88: the Maine
const mckinleyPhoto = (c: Ctx) => <Photo c={c} n="mckinley.jpg" cap="PRESIDENT WILLIAM McKINLEY" sub="photographed about 1900" w={690} h={850} focus={[0.5, 0.25]} zoom={1.12} />;
const friendly = (c: Ctx) => {
  const g = ramp(c.abs, wf(83, "ten") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.12} focus={[1200, 700]} over={<><Tag x={640} y={92} text="A FRIENDLY VISIT" o={ramp(c.abs, wf(82, "friendly") - 0.2)} size={42} /><Tag x={1390} y={92} text="TEN-INCH GUNS" o={g} size={42} /></>}>
      <Harbour>
        <Maine x={lerp(1080, 1010, c.t)} y={800} s={1.32} />
      </Harbour>
      <F k="usSailor" x={330} y={1085} s={1.42} rightArm={osc(c.sec, 0.7, 128, 160)} />
    </Stage>
  );
};
const nameShot = (c: Ctx) => <Photo c={c} n="maine_bow.jpg" cap="USS MAINE" sub="US Navy photograph" w={1240} h={830} focus={[0.55, 0.6]} zoom={1.12} />;
const night = (c: Ctx) => {
  const b = wf(85, "exploded"), k = ramp(c.abs, b - 0.05, 0.3), fade = 1 - ramp(c.abs, b + 0.7, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[1180, 700]} over={<Tag x={960} y={92} text="15 FEBRUARY 1898 · ABOUT 9:40 P.M." o={ramp(c.abs, wf(85, "February") - 0.2)} size={40} />}>
      <Harbour night>
        <Maine x={1000} y={820} s={1.2} />
        <rect x={-60} y={700} width={2040} height={500} fill="#101a3c" opacity={0.12} />
        <g opacity={k} transform={`translate(1390 740) scale(${0.4 + 0.75 * k})`}><path d="M 0 -330 L 60 -170 L 220 -240 L 150 -80 L 300 0 L 130 40 L 160 170 L 0 90 L -160 170 L -130 40 L -300 0 L -150 -80 L -220 -240 L -60 -170 Z" fill="#ff9a3c" {...S} /><path d="M 0 -190 L 40 -90 L 130 -130 L 86 -40 L 170 10 L 70 30 L 0 70 L -70 30 L -170 10 L -86 -40 L -130 -130 L -40 -90 Z" fill="#ffe08a" /></g>
      </Harbour>
      <rect width={1920} height={1080} fill="#fff3d0" opacity={k * fade * 0.55} />
    </Stage>
  );
};
const settled = (c: Ctx) => <Photo c={c} n="maine_wreck98.jpg" cap="THE MAINE, HAVANA HARBOR" sub="1898 · US National Archives" focus={[0.45, 0.62]} zoom={1.2} mood="grumpy" />;
const crew = (c: Ctx) => <Photo c={c} n="maine_crew.jpg" cap="MEN OF THE MAINE" sub="more than 260 of her crew died" w={1100} h={840} focus={[0.45, 0.6]} zoom={1.12} mood="grumpy" />;

// ---------------------------------------------------------------- b89–b91: nobody knew
const papers = (c: Ctx) => (
  <Pics c={c} title="NOBODY KNEW WHY" host="surprised" items={[
    { n: "world_maine.jpg", x: 420, y: 600, w: 600, h: 780, rot: -2, cap: "THE WORLD, 17 FEBRUARY 1898", at: c.from + 0.2, focus: "50% 0%" },
    { n: "times_maine.jpg", x: 1160, y: 600, w: 740, h: 700, rot: 1.5, cap: "THE EVENING TIMES, 16 FEBRUARY", at: wf(89, "slow") - 0.4, focus: "50% 0%" },
  ]} />
);
const secret = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[900, 620]} over={<Tag x={960} y={92} text="“AN ENEMY’S SECRET INFERNAL MACHINE” · THE JOURNAL" o={ramp(c.abs, wf(90, "enemy") - 0.3)} size={34} />}>
    <Room c="#5a4a6a" c2="#645476" />
    <F k="hearst" x={470} y={1080} s={1.46} mood="smug" rightArm={osc(c.sec, 1.3, 84, 112)} leftArm={osc(c.sec, 1.6, 20, 40)} />
    <g transform="translate(1290 560) rotate(2)" {...S}><rect x={-420} y={-340} width={840} height={700} fill="#fdf6e2" /><rect x={-380} y={-300} width={760} height={90} fill={INK} /><text y={-236} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={58} fill="#fdf6e2" stroke="none">WAR FEVER</text><rect x={-380} y={-180} width={500} height={340} fill="#a9dcec" /><rect x={-380} y={60} width={500} height={100} fill="#1fa3b8" /><g transform="translate(-130 80)"><Maine x={0} y={0} s={0.42} wreck /></g>{[-150, -110, -70, -30, 10, 50, 90, 130].map((y) => <path key={y} d={`M 150 ${y} H 380`} strokeWidth={6} />)}{[200, 240, 280, 320].map((y) => <path key={y} d={`M -380 ${y} H 380`} strokeWidth={6} />)}</g>
  </Stage>
);
const chant = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
    <Tag x={960} y={100} text="“REMEMBER THE MAINE!”" o={ramp(c.abs, wf(91, "Remember") - 0.1)} size={56} /><Tag x={960} y={206} text="“TO HELL WITH SPAIN!”" o={ramp(c.abs, wf(91, "hell") - 0.3)} size={44} />
  </>}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#c9b0a0" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i} {...S}><rect x={-40 + i * 290} y={260 + (i % 3) * 50} width={280} height={760} fill={["#a86a54", "#8a7a8a", "#b8846a"][i % 3]} />{[0, 1, 2, 3].map((r) => [0, 1, 2].map((q) => <rect key={`${r}${q}`} x={-10 + i * 290 + q * 84} y={320 + (i % 3) * 50 + r * 110} width={50} height={66} fill="#ffe28a" strokeWidth={4} />))}</g>)}
    <rect x={-60} y={940} width={2040} height={260} fill="#8d8f96" {...S} />
    {[180, 560, 960, 1360, 1740].map((x, i) => <F key={x} k="crowd" x={x} y={1085} s={1.3} outfit={i % 2 ? "dress" : "suit"} hat={i % 2 ? "none" : "fedora"} hair={i % 2 ? "bun" : "none"} hairColor="#5a3a22" coat={["#6a5a4a", "#a8436a", "#3a5a7a", "#4a7a5a", "#5a4a6a"][i]} rightArm={osc(c.sec, 0.62, 118, 164, i)} leftArm={osc(c.sec, 0.62, 30, 60, i)} />)}
  </Stage>
);

// ---------------------------------------------------------------- b92–b98: the file, box one
const fileOpen = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[760, 560]} over={<Narrator c={c} scale={0.62} mood="happy" />}>
    <Desk><ReasonFile x={90} y={110} s={1.3} year="1898" place="HAVANA" lines={[c.abs > wf(93, "reason") - 0.1 ? ["Sunk by", "a mine"] : null, null, null]} /></Desk>
  </Stage>
);
const board = (c: Ctx) => <Photo c={c} n="maine_board.jpg" cap="THE NAVY’S BOARD OF INQUIRY" sub="1898" w={1060} h={850} zoom={1.12} />;
const divers = (c: Ctx) => {
  const k = ramp(c.abs, wf(94, "bent") - 0.2, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[1100, 640]} over={<Tag x={960} y={92} text="PLATES BENT INWARD AND UP" o={k} size={40} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#1f6f8a" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${200 + i * 380} -60 L ${60 + i * 380} 1100 L ${240 + i * 380} 1100 L ${330 + i * 380} -60 Z`} fill="#3f9ab4" opacity={0.35} />)}
      <path d="M -60 980 Q 500 930 1100 970 Q 1600 940 1980 980 L 1980 1200 L -60 1200 Z" fill="#8a7a5a" {...S} />
      <g {...S}><path d={`M 760 250 L 1980 250 L 1980 520 L 1500 520 Q 1430 520 1400 ${520 - 130 * k} L 1330 ${520 - 170 * k} L 1270 ${520 - 110 * k} Q 1240 520 1170 520 L 760 520 Z`} fill="#5a6470" />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={800 + i * 100} cy={300} r={8} fill="#8a94a4" strokeWidth={3} />)}<path d="M 760 380 H 1980" strokeWidth={4} /></g>
      <F k="usSailor" x={620} y={1010} s={1.34} outfit="uniform" coat="#c9a86a" trim="#8a6a3a" hat="none" mood="surprised" rightArm={osc(c.sec, 1.7, 104, 124)} leftArm={osc(c.sec, 2, 20, 40)} />
      <g {...S}><path d="M 610 430 Q 600 200 700 -60" fill="none" strokeWidth={26} /><path d="M 610 430 Q 600 200 700 -60" fill="none" stroke="#c9b07a" strokeWidth={14} /><path fillRule="evenodd" d="M 620 432 A 156 156 0 1 0 620.1 432 Z M 620 478 A 112 112 0 1 1 619.9 478 Z" fill="#d9a45a" /><path d="M 520 716 H 720 L 744 756 H 496 Z" fill="#c08a42" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <circle key={a} cx={620 + 134 * Math.cos((a * Math.PI) / 180)} cy={590 + 134 * Math.sin((a * Math.PI) / 180)} r={9} fill="#8a5a2a" strokeWidth={3} />)}</g>
      {Array.from({ length: 9 }, (_, i) => { const q = (c.sec * 0.35 + i / 9) % 1; return <circle key={i} cx={620 + 26 * Math.sin(i * 2 + c.sec * 2)} cy={420 - q * 440} r={9 + (i % 3) * 6} fill="none" stroke="#d9f4fb" strokeWidth={4} opacity={1 - q} />; })}
    </Stage>
  );
};
const verdict = (c: Ctx) => {
  const m = ramp(c.abs, wf(95, "mine") - 0.3), w = ramp(c.abs, wf(96, "who") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<><Tag x={510} y={92} text="VERDICT: A MINE, OUTSIDE THE HULL" o={m} size={34} /><Tag x={1490} y={92} text="WHO PUT IT THERE? “CAN’T SAY”" o={w} size={30} /></>}>
      <Room c="#3a5a7a" c2="#446686" />
      <F k="usOfficer" x={400} y={1060} s={1.36} holdR="none" rightArm={osc(c.sec, 1.5, 50, 64)} /><F k="usOfficer" x={960} y={1060} s={1.42} beard="full" beardColor="#e9e4da" rightArm={osc(c.sec, 1.3, 84, 100)} /><F k="usOfficer" x={1520} y={1060} s={1.36} facing={-1} beard="none" holdR="none" mood="worried" rightArm={lerp(20, osc(c.sec, 0.9, 60, 90), w)} leftArm={lerp(20, osc(c.sec, 0.9, 60, 90), w)} />
      <Table y={900} />
      <g opacity={m} transform="translate(730 850) scale(0.62)" {...S}>{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} transform={`rotate(${a})`} d="M -10 -84 L 0 -122 L 10 -84 Z" fill="#8a94a4" />)}<circle r={90} fill="#3a4048" /><circle cx={-30} cy={-32} r={20} fill="#6a7480" stroke="none" /></g>
    </Stage>
  );
};
const helpers = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={92} text="NEWSPAPERS FILL IN THE BLANK" o={ramp(c.abs, wf(97, "happy") - 0.3)} size={40} />}>
    <Room c="#8a7a3a" c2="#968648" />
    <F k="hearst" x={420} y={1080} s={1.42} mood="happy" rightArm={osc(c.sec, 0.9, 96, 130)} /><F k="crowd" x={960} y={1080} s={1.38} hat="none" hair="western" hairColor="#c9c4ba" outfit="frock" coat="#26304a" rightArm={osc(c.sec, 0.8, 90, 140)} mood="angry" /><F k="pulitzer" x={1500} y={1080} s={1.42} facing={-1} mood="happy" rightArm={osc(c.sec, 1, 96, 130, 1)} />
    <g transform="translate(960 260) rotate(-3)"><rect x={-330} y={-74} width={660} height={140} rx={14} fill="#fdf8ea" {...S} /><text y={26} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={72} fill={P.crimson}>IT WAS SPAIN!</text></g>
  </Stage>
);
const answer = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={92} text="BOX TWO · SPAIN: IT WASN’T US" o={ramp(c.abs, wf(98, "Spain") - 0.1)} size={42} />}>
    <Room c="#8a4a3a" c2="#965646" />
    <g transform="translate(200 170)"><Cloth k="es" h={230} /></g>
    <F k="spainMin" x={960} y={1080} s={1.46} coat="#26304a" trim="#e8b84a" mood="worried" rightArm={osc(c.sec, 1.1, 70, 110)} leftArm={osc(c.sec, 1.1, 70, 110)} nod={osc(c.sec, 0.8, -5, 5)} />
    <F k="weyler" x={1520} y={1080} s={1.3} beard="full" beardColor="#5a5046" holdR="papers" mood="stern" facing={-1} rightArm={osc(c.sec, 1.6, 50, 70)} />
  </Stage>
);

export const p3: Shot[] = [
  { b: 65, kind: "close", note: "Host close-up: AND THEY WERE ABOUT TO GO TO WAR", heading: "AND THEY WERE ABOUT TO GO TO WAR", mood: "surprised" },
  { b: 66, kind: "draw", note: "Cuban fighters charge at a Spanish soldier; the year runs 1868 → 1878; TEN YEARS · THE WAR FAILS", draw: ten, sfx: [[0.7, "stamp"]] },
  { b: 68, kind: "draw", note: "Archive: José Martí, 1885; host", draw: martiPhoto, sfx: [[0.02, "archive"]] },
  { b: 68, at: wf(68, "spent") - 0.5, kind: "draw", note: "Martí writes at a table in New York, the city in the window", draw: exile },
  { b: 69, kind: "draw", note: "Spain's flag slides out; the US flag arrives behind Martí; AND WHO COMES IN AFTER?", draw: warned, sfx: [[0.3, "paper"], [0.55, "paper"]] },
  { b: 70, kind: "draw", note: "Archive: an artist's view of Martí's death at Dos Ríos, 1895; host", draw: martiDies, sfx: [[0.02, "archive"]] },
  { b: 71, kind: "draw", note: "Archive: General Weyler; host", draw: weylerPhoto, sfx: [[0.02, "archive"]] },
  { b: 72, at: wf(72, "ordered") - 0.3, kind: "draw", note: "Country people with sacks walk to a walled town, a soldier watches", draw: driven, sfx: [[0.3, "card"], [0.5, "card"]] },
  { b: 73, kind: "draw", note: "Three hungry people in a bare room; NOT ENOUGH FOOD / HARDLY ANY MEDICINE", draw: hunger },
  { b: 74, kind: "draw", note: "Ten figures; MORE THAN 100,000 DEAD; one of the ten fades: John Tone's estimate", draw: dead },
  { b: 76, kind: "draw", note: "Archive wall: Hearst, Pulitzer, the Yellow Kids cartoon; host", draw: pressPhotos, sfx: [[0.1, "archive"], [0.4, "archive"], [0.7, "archive"]] },
  { b: 77, kind: "draw", note: "A printing press throws out papers between Hearst and Pulitzer; TRUE / “IMPROVED”", draw: presses, sfx: [[0.1, "paper"], [0.35, "paper"], [0.7, "card"]] },
  { b: 80, kind: "draw", note: "Cuba with three coins: SUGAR, MINES, RAILWAYS; host", draw: money, sfx: [[0.55, "card"], [0.7, "card"], [0.85, "card"]] },
  { b: 81, kind: "draw", note: "Archive: President McKinley; host", draw: mckinleyPhoto, sfx: [[0.02, "archive"]] },
  { b: 82, at: wf(81, "sent") - 0.3, kind: "draw", note: "The Maine in Havana harbour, a sailor waves; A FRIENDLY VISIT / TEN-INCH GUNS", draw: friendly, sfx: [[0.05, "sea"], [0.6, "card"]] },
  { b: 84, kind: "draw", note: "Archive: USS Maine; host", draw: nameShot, sfx: [[0.02, "archive"]] },
  { b: 85, kind: "draw", note: "Night harbour; at 'exploded' the bow bursts; 15 FEBRUARY 1898", draw: night, sfx: [[0.86, "boom"]] },
  { b: 86, kind: "draw", note: "Archive: the crew of the Maine; host", draw: crew, sfx: [[0.02, "archive"]] },
  { b: 87, kind: "draw", note: "Archive: the wreck standing out of the water; host", draw: settled, sfx: [[0.02, "archive"]] },
  { b: 89, kind: "draw", note: "Archive wall: two real front pages; NOBODY KNEW WHY; host", draw: papers, sfx: [[0.08, "archive"], [0.5, "archive"]] },
  { b: 90, kind: "draw", note: "Hearst shows a drawn front page; “AN ENEMY'S SECRET MACHINE”", draw: secret, sfx: [[0.1, "paper"]] },
  { b: 91, kind: "draw", note: "A New York crowd shakes its fists; the two chants", draw: chant, sfx: [[0.45, "card"], [0.7, "card"]] },
  { b: 92, kind: "draw", note: "The 1898 file opens; box one fills: Sunk by a mine; host", draw: fileOpen, sfx: [[0.1, "paper"], [0.75, "card"]] },
  { b: 93, at: wf(93, "American") - 0.4, kind: "draw", note: "Archive: the Navy's board of inquiry in session; host", draw: board, sfx: [[0.02, "archive"]] },
  { b: 94, kind: "draw", note: "Under water: a helmet diver finds the bottom plates bent inward and up", draw: divers, sfx: [[0.7, "stamp"]] },
  { b: 95, kind: "draw", note: "Three officers at a table, a mine on it; A MINE, OUTSIDE THE HULL / “CAN'T SAY”", draw: verdict, sfx: [[0.55, "stamp"]] },
  { b: 97, kind: "draw", note: "Hearst, a politician and Pulitzer under a sign: IT WAS SPAIN!", draw: helpers, sfx: [[0.3, "card"]] },
  { b: 98, kind: "draw", note: "Spain's minister spreads his hands beside a general; IT WASN'T US", draw: answer },
];
