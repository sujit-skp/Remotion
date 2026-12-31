// Part 4 (7:30–10:00) = boxes two and three of 1898, the short war, "one country is missing", the wrong flag (b99–b130).
import type { Ctx, Shot } from "../../../kit/film";
import { PL } from "../kit";
import { Chip, Cloth, Cloud, Desk, F, INK, Island, Lectern, Maine, Narrator, NUM, P, Photo, Pics, ReasonFile, S, Stage, TITLE, Tag, Water, lerp, osc, popIn, ramp, wf } from "../draw";
import { Room, Table } from "./p2";
import { Harbour, Hills } from "./p3";

/** the side of the ship cut open: coal bunker | thin steel wall | powder; heat 0–1 */
const CutAway: React.FC<{ heat: number; sec: number; labels: [number, number, number] }> = ({ heat, sec, labels }) => (
  <g>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#26405c" />
    <path d="M 120 230 H 1800 V 880 Q 1800 960 1700 960 H 220 Q 120 960 120 880 Z" fill="#8a94a4" {...S} strokeWidth={9} />
    <rect x={180} y={290} width={690} height={610} fill="#3a4048" {...S} /><rect x={930} y={290} width={810} height={610} fill="#d9b98a" {...S} />
    <rect x={870} y={290} width={60} height={610} fill={`rgb(${Math.round(lerp(106, 255, heat))},${Math.round(lerp(116, 110, heat))},${Math.round(lerp(128, 40, heat))})`} {...S} />
    <path d="M 180 900 L 180 600 Q 300 500 430 560 Q 580 470 700 560 Q 800 540 870 620 L 870 900 Z" fill="#1d2026" {...S} />
    {Array.from({ length: 16 }, (_, i) => <path key={i} transform={`translate(${220 + ((i * 97) % 620)} ${660 + ((i * 53) % 210)})`} d="M -26 -14 L 6 -26 L 28 -4 L 14 20 L -20 18 Z" fill="#34383f" {...S} strokeWidth={3} />)}
    {heat > 0.05 && [0, 1, 2, 3].map((i) => { const f = 1 + 0.14 * Math.sin(sec * 9 + i * 2); return <path key={i} transform={`translate(${620 + i * 66} ${640 + (i % 2) * 34}) scale(${heat * (0.9 + (i % 2) * 0.3)} ${heat * f * (0.9 + (i % 2) * 0.3)})`} d="M 0 0 Q -46 -40 -20 -96 Q -8 -70 6 -130 Q 46 -70 34 -30 Q 28 0 0 0 Z" fill={i % 2 ? "#ffc24a" : "#ff8a3c"} {...S} strokeWidth={4} />; })}
    {[0, 1, 2].map((r) => [0, 1, 2, 3].map((q) => <g key={`${r}${q}`} transform={`translate(${1040 + q * 190} ${800 - r * 190})`}><rect x={-72} y={-66} width={144} height={150} rx={16} fill="#b8783f" {...S} /><path d="M -72 -24 H 72 M -72 44 H 72" stroke={INK} strokeWidth={6} /><text y={26} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill="#fdf6e2">POWDER</text></g>))}
    <Tag x={525} y={360} text="COAL BUNKER" o={labels[0]} size={36} /><Tag x={900} y={180} text="THIN STEEL WALL" o={labels[1]} size={36} /><Tag x={1335} y={1015} text="GUNPOWDER" o={labels[2]} size={36} />
  </g>
);

// ---------------------------------------------------------------- b99–b104: Spain's case, and the war
const inside = (c: Ctx) => {
  const k = ramp(c.abs, wf(99, "inside") - 0.4, 0.5);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[1060, 700]} over={<Tag x={960} y={92} text="SPAIN’S INVESTIGATORS: FROM INSIDE" o={ramp(c.abs, wf(99, "blast") - 0.3)} size={40} />}>
      <Harbour><Maine x={1080} y={810} s={1.3} />
        <g transform={`translate(1360 730) scale(${k})`}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`rotate(${a + 30})`} d="M 50 -16 H 130 V -40 L 190 0 L 130 40 V 16 H 50 Z" fill="#ff9a3c" {...S} />)}<circle r={52} fill="#ffe08a" {...S} /></g></Harbour>
      <F k="spOfficer" x={330} y={1085} s={1.42} rightArm={osc(c.sec, 1.3, 84, 104)} holdR="none" />
    </Stage>
  );
};
const noFish = (c: Ctx) => {
  const w = ramp(c.abs, wf(100, "column") - 0.5), f = ramp(c.abs, wf(100, "fish") - 0.4), m = ramp(c.abs, wf(100, "mine") - 0.5);
  const cross = (x: number, y: number, o: number, s = 1) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M -60 -60 L 60 60 M 60 -60 L -60 60" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M -60 -60 L 60 60 M 60 -60 L -60 60" stroke={P.crimson} strokeWidth={22} strokeLinecap="round" /></g>;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<>
      <Tag x={560} y={92} text="NO TALL COLUMN OF WATER" o={w} size={36} /><Tag x={1380} y={92} text="NO DEAD FISH" o={f} size={36} /><Tag x={960} y={1025} text="BOTH ARE WHAT A MINE SHOULD LEAVE" o={m} size={34} />
    </>}>
      <Harbour>
        <g opacity={w}><path d="M 470 720 Q 500 480 440 300 Q 480 210 560 250 Q 640 190 690 290 Q 640 480 670 720 Z" fill="#d9f4fb" opacity={0.85} stroke={INK} strokeWidth={6} strokeDasharray="22 16" />{cross(570, 460, ramp(c.abs, wf(100, "column") + 0.4))}</g>
        <g opacity={f}>{[[1190, 800], [1420, 850], [1640, 790]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + osc(c.sec, 1.6, -6, 6, i)}) rotate(${[-6, 5, -3][i]})`}><path d="M -84 0 Q -10 -56 70 0 Q -10 56 -84 0 Z M 60 0 L 116 -36 L 116 36 Z" fill="#f3ead2" stroke={INK} strokeWidth={5} strokeDasharray="16 12" /><path d="M -52 -12 l 16 16 m 0 -16 l -16 16" stroke={INK} strokeWidth={5} /></g>)}{cross(1420, 820, ramp(c.abs, wf(100, "fish") + 0.4))}</g>
      </Harbour>
    </Stage>
  );
};
const alsoStarving = (c: Ctx) => <Photo c={c} n="maine_starving.jpg" cap="“REMEMBER THE MAINE! AND DON’T FORGET THE STARVING CUBANS!”" sub="Judge magazine, 7 May 1898" w={1060} h={816} focus={[0.5, 0.5]} zoom={1} />;
const alsoReasons = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
    <Tag x={330} y={250} text="THE STARVING" o={ramp(c.abs, wf(102, "starving") - 0.3)} size={38} /><Tag x={1590} y={250} text="AMERICAN LIVES" o={ramp(c.abs, wf(102, "lives") - 0.4)} size={38} /><Tag x={1590} y={400} text="AMERICAN TRADE" o={ramp(c.abs, wf(102, "trade") - 0.3)} size={38} />
  </>}>
    <Room c="#4a6a5a" c2="#547664" />
    <g transform="translate(170 420)"><Cloth k="us45" h={190} /></g>
    <F k="mckinley" x={960} y={1060} s={1.5} rightArm={osc(c.sec, 1.4, 60, 96)} leftArm={osc(c.sec, 1.7, 30, 60)} /><Lectern x={960} y={1205} s={1} mics={false} />
  </Stage>
);
const warStarts = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<><Chip text="APRIL 1898" o={ramp(c.abs, wf(104, "April") - 0.2)} /><g transform={`translate(960 330) scale(${popIn(c.abs, wf(104, "war") - 0.2)}) rotate(-3)`}><rect x={-210} y={-100} width={420} height={180} rx={18} fill={P.crimson} {...S} strokeWidth={9} /><text y={42} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={140} fill="#fdf6e2">WAR</text></g></>}>
    <Hills sky="#ffb98a" c="#a89a5a" />
    <g transform="translate(80 250)"><line x1={0} y1={0} x2={0} y2={810} {...S} strokeWidth={12} /><Cloth k="us45" h={170} /></g><g transform="translate(1840 250) scale(-1 1)"><line x1={0} y1={0} x2={0} y2={760} {...S} strokeWidth={12} /><Cloth k="es" h={190} /></g>
    <F k="regular" x={520} y={1080} s={1.4} rightArm={osc(c.sec, 1.3, 20, 34)} walk={c.sec * 4} /><F k="regular" x={790} y={1085} s={1.32} coat="#8a7a4a" rightArm={osc(c.sec, 1.3, 20, 34, 1)} walk={c.sec * 4 + 1} />
    <F k="spSoldier" x={1420} y={1080} s={1.4} facing={-1} rightArm={osc(c.sec, 1.2, 18, 32)} /><F k="spSoldier" x={1150} y={1085} s={1.32} facing={-1} beard="none" rightArm={osc(c.sec, 1.2, 18, 32, 1)} />
  </Stage>
);

// ---------------------------------------------------------------- b105–b115: box three
const raising = (c: Ctx) => <Photo c={c} n="maine_raising.jpg" cap="THE WRECK, INSIDE THE DAM" sub="Havana, 18 June 1911 · US Navy photograph" w={1100} h={840} focus={[0.55, 0.5]} zoom={1.12} />;
const lookedAgain = (c: Ctx) => (
  <Pics c={c} title="1911: THE WATER COMES OUT" host="surprised" items={[
    { n: "maine_1910.jpg", x: 360, y: 600, w: 540, h: 760, rot: -1.5, cap: "THE WRECK, HAVANA", at: c.from + 0.05, focus: "50% 45%" },
    { n: "maine_panorama.jpg", x: 1130, y: 560, w: 860, h: 440, rot: 1, cap: "THE WRECK FROM THE STERN, 1912", at: wf(105, "looked") - 0.5, focus: "40% 50%" },
  ]} />
);
const years = (c: Ctx) => {
  const t0 = wf(106, "1976") - 0.6, y = Math.round(lerp(1911, 1976, ramp(c.abs, t0, 1.2)));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<><Tag x={480} y={92} text="1911: STILL A MINE" o={ramp(c.abs, wf(106, "mine") - 0.3)} size={38} /><Tag x={1400} y={92} text="78 YEARS AFTER THE EXPLOSION" o={ramp(c.abs, wf(106, "after") - 0.4)} size={34} /></>}>
      <Room c="#6a5a8a" c2="#746496" />
      <g transform="translate(960 400)" {...S}><rect x={-330} y={-180} width={660} height={380} rx={26} fill="#fdf6e2" /><rect x={-330} y={-180} width={660} height={80} rx={26} fill={P.crimson} /><text y={120} textAnchor="middle" fontFamily={NUM} fontSize={220} fill={INK} stroke="none">{y}</text></g>
      <F k="usOfficer" x={400} y={1060} s={1.36} rightArm={osc(c.sec, 1.6, 60, 82)} /><F k="engineer" x={1520} y={1060} s={1.36} facing={-1} rightArm={osc(c.sec, 1.4, 60, 84)} />
      <Table y={900} />
    </Stage>
  );
};
const rickover = (c: Ctx) => (
  <Pics c={c} title="ADMIRAL HYMAN RICKOVER" host="happy" items={[
    { n: "rickover.jpg", x: 420, y: 600, w: 600, h: 780, rot: -1.5, cap: "PHOTOGRAPHED IN 1955", at: c.from + 0.05, focus: "50% 20%" },
    { n: "rickover_nautilus.jpg", x: 1150, y: 600, w: 600, h: 780, rot: 1.5, cap: "INSPECTING USS NAUTILUS", at: wf(107, "nuclear") - 0.4, focus: "50% 20%" },
  ]} />
);
const herself = (c: Ctx) => {
  const k = ramp(c.abs, wf(108, "destroyed") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.1} focus={[1060, 700]} over={<Tag x={960} y={92} text="MOST LIKELY: SHE DESTROYED HERSELF" o={k} size={42} />}>
      <Harbour night><Maine x={960} y={810} s={1.42} /><g opacity={k * osc(c.sec, 0.7, 0.75, 1)}><circle cx={1300} cy={730} r={120} fill="#ff9a3c" opacity={0.35} /><circle cx={1300} cy={730} r={62} fill="#ffe08a" opacity={0.85} /></g></Harbour>
    </Stage>
  );
};
const bunker = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[900, 620]}>
    <CutAway heat={ramp(c.abs, wf(109, "heated") - 0.6, 2.4)} sec={c.sec} labels={[ramp(c.abs, wf(109, "coal") - 0.2), ramp(c.abs, wf(109, "thin") - 0.2), ramp(c.abs, wf(109, "gunpowder") - 0.3)]} />
  </Stage>
);
const either = (c: Ctx) => {
  const a = popIn(c.abs, wf(110, "coal") - 0.2), b = popIn(c.abs, wf(110, "small") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[860, 600]} over={<><Chip text="A SECOND STUDY · 1998" o={ramp(c.abs, wf(110, "study") - 0.2)} /><Narrator c={c} mood="surprised" /></>}>
      <Room c="#3a6a6a" c2="#447676" />
      <g transform={`translate(760 330) rotate(${osc(c.sec, 2.4, -3, 3)})`} {...S}><rect x={-450} y={-14} width={900} height={28} rx={14} fill={P.gold} />{[-400, 400].map((x) => <path key={x} d={`M ${x} 10 L ${x - 120} 220 M ${x} 10 L ${x + 120} 220 M ${x - 150} 220 H ${x + 150} Q ${x + 120} 290 ${x} 290 Q ${x - 120} 290 ${x - 150} 220`} fill={P.goldLight} />)}</g>
      <path d="M 740 340 H 780 V 890 H 860 V 940 H 660 V 890 H 740 Z" fill={P.gold} {...S} />
      <g transform={`translate(360 470) scale(${a})`}><path d="M 0 60 Q -70 10 -34 -70 Q -14 -34 6 -120 Q 74 -44 54 20 Q 44 60 0 60 Z" fill="#ff8a3c" {...S} /></g>
      <g transform={`translate(1160 480) scale(${0.62 * b})`} {...S}>{[0, 45, 90, 135, 180, 225, 270, 315].map((q) => <path key={q} transform={`rotate(${q})`} d="M -10 -84 L 0 -122 L 10 -84 Z" fill="#8a94a4" />)}<circle r={90} fill="#3a4048" /></g>
      <Tag x={360} y={730} text="A COAL FIRE COULD" o={a} size={32} /><Tag x={1160} y={730} text="A SMALL MINE COULD" o={b} size={32} />
    </Stage>
  );
};
const witnesses = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={960} y={92} text="NO WITNESS EVER REPORTED A FIRE" o={ramp(c.abs, wf(112, "None") - 0.1)} size={42} /><Tag x={960} y={190} text="THE ARGUMENT IS STILL ALIVE" o={ramp(c.abs, wf(113, "argument") - 0.1)} size={32} dark={false} /></>}>
    <Harbour />
    <F k="usSailor" x={390} y={1085} s={1.36} mood="surprised" rightArm={osc(c.sec, 1.1, 66, 100)} leftArm={osc(c.sec, 1.1, 66, 100)} /><F k="usSailor" x={860} y={1080} s={1.4} rightArm={osc(c.sec, 1.3, 40, 70)} leftArm={osc(c.sec, 1.3, 60, 90)} mood="worried" /><F k="engineer2" x={1450} y={1085} s={1.4} facing={-1} rightArm={osc(c.sec, 1.5, 58, 76)} />
  </Stage>
);
const box3 = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[760, 560]} over={<Narrator c={c} scale={0.62} />}>
    <Desk><ReasonFile x={90} y={110} s={1.3} year="1898" place="HAVANA" lines={[["Sunk by", "a mine"], ["Spain:", "it wasn’t us"], c.abs > wf(114, "probably") - 0.1 ? ["Probably an", "accident.", ...(c.abs > wf(114, "never") - 0.1 ? ["Never proven."] : []), ...(c.abs > wf(114, "nobody") - 0.1 ? ["No order from", "Spain shown."] : [])] : null]} /></Desk>
  </Stage>
);

// ---------------------------------------------------------------- b116–b122: the promise and the war
const teller = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={92} text="THE TELLER AMENDMENT · 1898" o={ramp(c.abs, wf(116, "Teller") - 0.3)} size={42} />}>
    <Room c="#8a6a4a" c2="#967654" />
    <g transform="translate(200 200)"><Cloth k="us45" h={210} /></g>
    <F k="congressman" x={960} y={1060} s={1.48} rightArm={osc(c.sec, 1.5, 70, 100)} leftArm={osc(c.sec, 1.8, 24, 50)} /><Lectern x={960} y={1205} mics={false} label="CONGRESS" />
    <F k="congressman" x={1560} y={1085} s={1.32} facing={-1} coat="#5a3a2a" beard="none" hairColor="#5a4632" holdR="none" rightArm={osc(c.sec, 0.5, 74, 92)} leftArm={osc(c.sec, 0.5, 74, 92)} />
  </Stage>
);
const promise = (c: Ctx) => {
  const k = ramp(c.abs, wf(118, "leave") - 0.3, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={560} y={92} text="WE WON’T KEEP IT" o={ramp(c.abs, wf(117, "no") - 0.2)} size={42} /><Tag x={1380} y={92} text="IT GOES TO ITS PEOPLE" o={k} size={42} /></>}>
      <Hills />
      <F k="congressman" x={390} y={1080} s={1.42} holdR="none" rightArm={lerp(78, 92, k)} leftArm={osc(c.sec, 1.6, 20, 40)} />
      <F k="mambi" x={1360} y={1080} s={1.4} facing={-1} holdR="none" rightArm={osc(c.sec, 1.1, 80, 100)} mood="happy" /><F k="campesina" x={1690} y={1085} s={1.28} facing={-1} holdR="none" mood="happy" rightArm={osc(c.sec, 1, 100, 140)} />
      <g transform={`translate(${lerp(640, 890, k)} ${430 - Math.sin(k * Math.PI) * 120 + osc(c.sec, 1.6, -6, 6)})`}><Island x={0} y={0} s={0.56} c="#f2c14e" /></g>
    </Stage>
  );
};
const three = (c: Ctx) => (
  <Pics c={c} title="THE HILLS OUTSIDE SANTIAGO, 1898" host="happy" items={[
    { n: "roosevelt.jpg", x: 280, y: 600, w: 420, h: 760, rot: -1.5, cap: "THEODORE ROOSEVELT", at: c.from + 0.1, focus: "50% 25%" },
    { n: "riders.jpg", x: 850, y: 600, w: 620, h: 560, rot: 1, cap: "HIS ROUGH RIDERS", at: wf(120, "Rough") - 0.2, focus: "50% 60%" },
    { n: "berry_10th.jpg", x: 1400, y: 440, w: 400, h: 500, rot: -1, cap: "BERRY, 10TH CAVALRY", at: wf(120, "Black") - 0.2, focus: "50% 40%" },
  ]} />
);
const cubans = (c: Ctx) => <Photo c={c} n="cuban_soldiers.jpg" cap="SOLDIERS OF THE CUBAN ARMY" sub="1898 · from Harper’s Pictorial History of the War with Spain" w={1000} h={850} focus={[0.5, 0.4]} zoom={1.12} mood="happy" />;
const missing = (c: Ctx) => {
  const k = ramp(c.abs, wf(123, "missing") - 0.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[860, 560]} over={<Narrator c={c} mood="smug" />}>
      <Room c="#7a4a4a" c2="#865454" />
      <g transform="translate(800 440)"><rect x={-660} y={-230} width={1320} height={460} rx={24} fill="#fdf6e2" {...S} strokeWidth={9} /><text y={-110} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={54} fill="#6b5536">THE</text>
        <text y={20} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={112} fill={INK}>SPANISH-AMERICAN</text><text y={150} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={112} fill={INK}>WAR</text></g>
      <g opacity={k} transform={`translate(800 800) rotate(${osc(c.sec, 1.4, -2, 2)})`}><rect x={-240} y={-76} width={480} height={140} rx={16} fill="none" stroke={P.goldLight} strokeWidth={9} strokeDasharray="26 18" /><text y={26} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={84} fill={P.goldLight}>CUBA?</text></g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b124–b130: left out
const surrender = (c: Ctx) => <Photo c={c} n="toral_surrender.jpg" cap="THE SURRENDER OF SANTIAGO" sub="July 1898 · painted in 1899" w={1240} h={840} focus={[0.5, 0.6]} zoom={1.12} />;
const garciaPhoto = (c: Ctx) => <Photo c={c} n="garcia.jpg" cap="GENERAL CALIXTO GARCÍA" sub="photographed in 1898" w={690} h={850} focus={[0.5, 0.3]} zoom={1.12} mood="grumpy" />;
const letter = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[860, 640]} over={<Tag x={960} y={92} text="A LETTER OF PROTEST" o={ramp(c.abs, wf(125, "letter") - 0.2)} size={42} />}>
    <Hills sky="#ffd9a0" c="#8fc46a" />
    <path d="M 160 300 L 960 130 L 1760 300 L 1720 330 L 200 330 Z" fill="#d9c99a" {...S} />{[230, 1690].map((x) => <path key={x} d={`M ${x} 330 V 1000`} {...S} strokeWidth={16} />)}
    <F k="garcia" x={760} y={1050} s={1.46} holdR="pen" mood="angry" rightArm={osc(c.sec, 0.7, 50, 66)} nod={5} /><F k="mambi" x={1420} y={1060} s={1.34} facing={-1} mood="angry" rightArm={osc(c.sec, 1.6, 70, 92)} />
    <Table y={880} /><path d="M 860 906 L 900 852 L 1130 852 L 1110 906 Z" fill="#fdf6e2" {...S} />{[0, 1, 2].map((i) => <path key={i} d={`M ${912 - i * 9} ${866 + i * 12} H ${1108 - i * 5}`} stroke={INK} strokeWidth={4} strokeDasharray={`${220 * ramp(c.sec, 0.3 + i * 0.6, 0.6)} 400`} />)}
  </Stage>
);
const treaty = (c: Ctx) => <Photo c={c} n="hay_paris.jpg" cap="JOHN HAY SIGNS FOR THE UNITED STATES" sub="the treaty is ratified in Washington, 11 April 1899" w={1080} h={840} focus={[0.6, 0.55]} zoom={1.14} />;
const flags = (c: Ctx) => {
  const dn = ramp(c.abs, wf(127, "came") - 0.3, 1.8), up = ramp(c.abs, wf(128, "went") - 0.4, 1.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<Chip text="HAVANA · 1 JANUARY 1899" o={ramp(c.abs, c.from + 0.1)} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#9adcf2" /><Cloud x={400} y={260} s={1.3} /><Cloud x={1560} y={220} />
      <Water y={860} />
      <path d="M 420 1200 L 520 760 L 700 740 L 740 640 L 1240 640 L 1290 740 L 1500 770 L 1620 1200 Z" fill="#d9b98a" {...S} />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={746 + i * 56} y={606} width={34} height={36} fill="#d9b98a" {...S} />)}<path d="M 560 900 H 1530 M 520 1010 H 1570" stroke="#b98a5a" strokeWidth={7} />
      <line x1={960} y1={130} x2={960} y2={640} {...S} strokeWidth={14} /><circle cx={960} cy={126} r={14} fill={P.gold} {...S} />
      {dn < 1 && <g transform={`translate(966 ${lerp(150, 440, dn)})`} opacity={1 - ramp(dn, 0.86, 0.14)}><Cloth k="es" h={180} /></g>}
      {up > 0 && <g transform={`translate(966 ${lerp(440, 150, up)})`} opacity={ramp(up, 0, 0.12)}><Cloth k="us45" h={180} /></g>}
      <F k="spSoldier" x={300} y={1085} s={1.36} mood="worried" rightArm={16} nod={10 * dn} /><F k="regular" x={1640} y={1085} s={1.36} facing={-1} mood="happy" rightArm={osc(c.sec, 1.6, 18, 30)} />
      <F k="mambi" x={1330} y={1090} s={1.24} holdR="none" mood={up > 0.5 ? "surprised" : "happy"} rightArm={lerp(130, 30, up)} />
    </Stage>
  );
};
const rescue = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Tag x={960} y={92} text="AMERICAN MEMORY: A RESCUE" o={ramp(c.abs, wf(129, "rescue") - 0.4)} size={42} />}>
    <Hills />
    <g transform="translate(140 330)"><line x1={0} y1={0} x2={0} y2={750} {...S} strokeWidth={12} /><Cloth k="us45" h={150} /></g>
    <F k="rider" x={760} y={1080} s={1.44} holdR="none" mood="happy" rightArm={osc(c.sec, 1.2, 82, 100)} /><F k="campesina" x={1170} y={1080} s={1.38} facing={-1} holdR="none" mood="happy" rightArm={osc(c.sec, 1.2, 82, 100)} />
    <F k="mambi" x={1580} y={1085} s={1.32} facing={-1} mood="happy" rightArm={osc(c.sec, 0.9, 120, 150)} />
  </Stage>
);

export const p4: Shot[] = [
  { b: 99, kind: "draw", note: "A Spanish officer points at the Maine: arrows push out from inside the bow", draw: inside, sfx: [[0.75, "card"]] },
  { b: 100, kind: "draw", note: "Harbour: a dashed column of water and dashed dead fish, both crossed out", draw: noFish, sfx: [[0.4, "card"], [0.6, "card"], [0.85, "card"]] },
  { b: 101, kind: "draw", note: "Archive: Judge, 7 May 1898: Remember the Maine! And don't forget the starving Cubans!; host", draw: alsoStarving, sfx: [[0.02, "archive"]] },
  { b: 102, at: wf(102, "President") - 0.3, kind: "draw", note: "McKinley speaks; THE STARVING / AMERICAN LIVES / AMERICAN TRADE", draw: alsoReasons, sfx: [[0.4, "card"], [0.65, "card"], [0.8, "card"]] },
  { b: 103, kind: "close", note: "Host close-up: BUT THEY SHOUTED ABOUT THE SHIP", heading: "BUT PEOPLE SHOUTED ABOUT THE SHIP", mood: "smug" },
  { b: 104, kind: "draw", note: "Two Americans and two Spaniards face each other; APRIL 1898; WAR", draw: warStarts, sfx: [[0.7, "stamp"]] },
  { b: 105, kind: "draw", note: "Archive: the wreck inside the dam, 18 June 1911; host", draw: raising, sfx: [[0.02, "archive"]] },
  { b: 105, at: wf(105, "pumped") - 0.2, kind: "draw", note: "Archive wall: two more pictures of the uncovered wreck; host", draw: lookedAgain, sfx: [[0.05, "archive"], [0.5, "archive"]] },
  { b: 106, kind: "draw", note: "A calendar runs 1911 → 1976 between a navy officer and an engineer", draw: years, sfx: [[0.2, "card"], [0.55, "stamp"]] },
  { b: 107, kind: "draw", note: "Archive wall: Admiral Rickover, twice; host", draw: rickover, sfx: [[0.05, "archive"], [0.45, "archive"]] },
  { b: 108, kind: "draw", note: "The Maine at night, a glow inside her; MOST LIKELY: SHE DESTROYED HERSELF", draw: herself, sfx: [[0.7, "card"]] },
  { b: 109, kind: "draw", note: "Cut-away: coal bunker on fire, the steel wall turns red, gunpowder behind it", draw: bunker, sfx: [[0.2, "card"], [0.5, "card"], [0.9, "stamp"]] },
  { b: 110, kind: "draw", note: "A balance: A COAL FIRE COULD / A SMALL MINE COULD; 1998; host", draw: either, sfx: [[0.55, "card"], [0.8, "card"]] },
  { b: 111, kind: "draw", note: "Two sailors shrug, a researcher takes notes; NO WITNESS EVER REPORTED A FIRE", draw: witnesses, sfx: [[0.4, "card"], [0.75, "card"]] },
  { b: 114, kind: "draw", note: "The 1898 file: box three is filled in; host", draw: box3, sfx: [[0.3, "card"], [0.55, "card"], [0.72, "card"]] },
  { b: 115, kind: "close", note: "Host close-up: A WAR OVER A QUESTION NOBODY HAD ANSWERED", heading: "A WAR OVER AN UNANSWERED QUESTION", mood: "grumpy" },
  { b: 116, kind: "draw", note: "A senator reads the promise in Congress; THE TELLER AMENDMENT", draw: teller, sfx: [[0.8, "card"]] },
  { b: 117, kind: "draw", note: "The senator hands the island over to a Cuban fighter and a countrywoman", draw: promise, sfx: [[0.2, "card"], [0.75, "card"]] },
  {
    b: 119, kind: "map", map: "carib", note: "Map: Santiago in the east of Cuba, the Spanish fleet destroyed", c0: [-77.6, 21.4], z0: 2.1, c1: [-76.4, 20.4], z1: 2.7, date: "July 1898",
    layers: [{ text: [-78.6, 21.9], label: "CUBA", size: 56, at: 0.05 }, { city: PL.santiago, label: "Santiago", dx: -200, dy: -30, at: 0.1 }, { pulse: [-75.95, 19.75], color: P.crimson, t: wf(119, "destroyed") - 0.2 }, { text: [-76.0, 19.3], label: "THE SPANISH FLEET", size: 34, t: wf(119, "fleet") - 0.2 }],
  },
  { b: 120, kind: "draw", note: "Archive wall: Roosevelt, the Rough Riders, Sgt. Berry of the 10th Cavalry; host", draw: three, sfx: [[0.3, "archive"], [0.45, "archive"], [0.6, "archive"]] },
  { b: 121, kind: "draw", note: "Archive: soldiers of the Cuban army, 1898; host", draw: cubans, sfx: [[0.02, "archive"]] },
  { b: 122, kind: "draw", note: "A big sign: THE SPANISH-AMERICAN WAR; below it, empty and dashed: CUBA?; host", draw: missing, sfx: [[0.7, "stamp"]] },
  { b: 124, kind: "draw", note: "Archive painting: the surrender of Santiago; host", draw: surrender, sfx: [[0.02, "archive"]] },
  { b: 124, at: wf(124, "Cuban") - 0.3, kind: "draw", note: "Archive: General Calixto García; host", draw: garciaPhoto, sfx: [[0.02, "archive"]] },
  { b: 125, kind: "draw", note: "García writes under a palm roof; A LETTER OF PROTEST", draw: letter, sfx: [[0.1, "paper"]] },
  { b: 126, kind: "draw", note: "Archive: John Hay signs the ratified treaty, Washington, April 1899; host", draw: treaty, sfx: [[0.02, "archive"]] },
  { b: 127, kind: "draw", note: "Havana, 1 January 1899: Spain's flag comes down, the American flag goes up; a Cuban watches", draw: flags, sfx: [[0.3, "paper"], [0.75, "paper"]] },
  { b: 129, kind: "draw", note: "A Rough Rider and Cubans shake hands; AMERICAN MEMORY: A RESCUE", draw: rescue, sfx: [[0.5, "card"]] },
];
