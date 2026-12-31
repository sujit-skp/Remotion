// Part 10 (22:30–25:00) = October 1962 seen from Havana: the photographs, the three boxes, 27 October, Khrushchev's radio message (b289–b319).
import type { Ctx, Shot } from "../../../kit/film";
import { Beach, Chip, Cloth, Cloud, Desk, F, INK, Lectern, Malecon, NUM, Narrator, P, Palm, Photo, Pics, ReasonFile, S, Stage, TITLE, Tag, U2, Water, Words, lerp, osc, popIn, ramp, wf } from "../draw";
import { Room, Table } from "./p2";

const Radiation: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 40 }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 40})`}><circle r={40} fill="#ffd93a" stroke={INK} strokeWidth={5} />{[90, 210, 330].map((a) => <path key={a} transform={`rotate(${a})`} d="M 10 -6 L 32 -18 A 36 36 0 0 1 32 18 L 10 6 Z" fill={INK} />)}<circle r={7} fill={INK} /></g>
);
export const Radio: React.FC<{ x: number; y: number; s?: number; on?: number; sec?: number }> = ({ x, y, s = 1, on = 1, sec = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><g {...S}><path d="M -130 0 V -130 Q -130 -200 0 -200 Q 130 -200 130 -130 V 0 Z" fill="#a8693c" /><rect x={-96} y={-150} width={192} height={74} rx={10} fill="#f3dfae" /><path d="M -80 -112 H 80" /><circle cx={-60} cy={-36} r={22} fill="#fdf6e2" /><circle cx={60} cy={-36} r={22} fill="#fdf6e2" /></g>
    {[0, 1, 2].map((i) => { const q = (sec * 0.7 + i / 3) % 1; return <path key={i} d={`M ${-40 - q * 70} ${-226 - q * 60} Q 0 ${-270 - q * 90} ${40 + q * 70} ${-226 - q * 60}`} fill="none" stroke="#ffe28a" strokeWidth={9} strokeLinecap="round" opacity={on * (1 - q)} />; })}</g>
);

// ---------------------------------------------------------------- b289–b292: the photographs, and where to stand
const flight = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 560]} over={<><Chip text="14 OCTOBER 1962" o={ramp(c.abs, wf(289, "October") - 0.2)} /><Tag x={1280} y={92} text="A U-2 OVER WESTERN CUBA" o={ramp(c.abs, wf(289, "spy") - 0.3)} size={40} /></>}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#1f3f78" /><rect x={-60} y={300} width={2040} height={900} fill="#4f9ad0" /><path d="M -60 760 Q 380 690 900 740 Q 1400 690 1980 760 V 1200 H -60 Z" fill="#6fae5a" {...S} />{[180, 480, 820, 1160, 1500, 1780].map((x, i) => <Palm key={x} x={x} y={960 + (i % 2) * 60} s={0.62} />)}
    <g transform="translate(1000 960)" {...S}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 200 - 200} ${(i % 2) * 40})`}><rect x={-74} y={-16} width={148} height={18} fill="#5f7050" /><path d="M -66 -18 V -44 H 40 Q 70 -38 84 -30 Q 70 -22 40 -18 Z" fill="#dfe3d8" /></g>)}</g>
    <path d={`M ${lerp(330, 1500, c.t)} 330 L ${lerp(100, 1230, c.t)} 960 H ${lerp(560, 1770, c.t)} Z`} fill="#fff6c0" opacity={0.28 + 0.14 * Math.sin(c.sec * 7)} />
    <U2 x={lerp(300, 1470, c.t)} y={310} s={0.95} /><Cloud x={420} y={520} s={0.9} o={0.75} /><Cloud x={1640} y={560} s={0.8} o={0.75} />
  </Stage>
);
const film1 = (c: Ctx) => <Photo c={c} n="u2_photo.jpg" cap="ONE OF THE FIRST PICTURES OF THE SITES" sub="shown to President Kennedy on 16 October 1962" w={990} h={840} focus={[0.5, 0]} zoom={1.05} mood="surprised" />;
const stand = (c: Ctx) => {
  const f = ramp(c.abs, wf(292, "open") - 0.3, 0.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1290, 460]} over={<><Tag x={960} y={92} text="NOT THE WHITE HOUSE: HAVANA" o={ramp(c.abs, wf(292, "Havana") - 0.6)} size={42} /><Narrator c={c} mood="happy" /></>}>
      <Malecon />
      <F k="supporter" x={330} y={1085} s={1.36} mood="worried" rightArm={osc(c.sec, 1.6, 20, 50)} /><F k="campesina" x={690} y={1085} s={1.32} facing={-1} holdR="none" mood="worried" rightArm={osc(c.sec, 1.4, 30, 60)} />
      <g opacity={f} transform={`translate(1130 ${lerp(1050, 860, f)}) rotate(-4)`}><g transform="scale(0.85)" {...S}><path d="M -205 -110 V 150 H 205 V -110 H 10 L -10 -146 H -190 Z" fill="#e2b566" /><rect x={-140} y={-46} width={280} height={130} rx={8} fill="#fdf6e3" /><text y={52} textAnchor="middle" fontFamily={NUM} fontSize={104} fill={INK} stroke="none">1962</text></g></g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b293–b298: three boxes
const boxOne = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[760, 560]} over={<Narrator c={c} scale={0.62} mood="surprised" />}>
    <Desk><ReasonFile x={90} y={110} s={1.3} year="1962" place="CUBA" lines={[c.abs > wf(293, "nuclear") - 0.3 ? ["Nuclear missile", "bases in Cuba"] : null, null, null]} /></Desk>
  </Stage>
);
const sign = (c: Ctx) => <Photo c={c} n="quarantine.jpg" cap="KENNEDY SIGNS THE NAVAL “QUARANTINE”" sub="23 October 1962" w={1100} h={840} zoom={1.12} />;
const oval = (c: Ctx) => <Photo c={c} n="gromyko.jpg" cap="THE SOVIET FOREIGN MINISTER IN THE OVAL OFFICE" sub="Andrei Gromyko (with Kennedy), 18 October 1962" w={1200} h={830} zoom={1.12} mood="smug" />;
const arms = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={560} y={92} text="A RIGHT TO DEFEND ITSELF" o={ramp(c.abs, wf(296, "right") - 0.2)} size={40} /><Tag x={1380} y={92} text="THE COUNTRY IS CALLED UP" o={ramp(c.abs, wf(296, "called") - 0.3)} size={38} /></>}>
    <Room c="#4a5a3a" c2="#566644" /><g transform="translate(130 190)"><Cloth k="cu" h={150} /></g>
    <F k="fidel" x={480} y={1040} s={1.5} rightArm={osc(c.sec, 0.8, 90, 150)} leftArm={osc(c.sec, 1.1, 20, 60)} /><Lectern x={480} y={1205} />
    {[1020, 1300, 1580].map((x, i) => <F key={x} k={i === 1 ? "campesina" : "supporter"} x={x} y={1085} s={1.32} facing={-1} holdR="rifle" mood="stern" rightArm={osc(c.sec, 1.6, 16, 26, i)} coat={["#6a7a4a", "#8a9a5a", "#7fb0c8"][i]} />)}
  </Stage>
);
const real = (c: Ctx) => (
  <Pics c={c} title="THIS TIME, THE PHOTOGRAPHS WERE GENUINE" host="happy" items={[
    { n: "crisis_17.jpg", x: 430, y: 600, w: 700, h: 720, rot: -1.5, cap: "A LAUNCH SITE, 17 OCTOBER 1962", at: c.from + 0.05, focus: "50% 50%" },
    { n: "stevenson_un.jpg", x: 1180, y: 590, w: 720, h: 600, rot: 1.5, cap: "STEVENSON AT THE UN, 25 OCTOBER", at: wf(298, "Stevenson") - 0.2, focus: "50% 45%" },
  ]} />
);

// ---------------------------------------------------------------- b299–b303: worse than they knew
const warheads = (c: Ctx) => {
  const k = ramp(c.abs, wf(300, "warheads") - 0.4), m = ramp(c.abs, wf(301, "smaller") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 680]} over={<><Tag x={500} y={92} text="WARHEADS: ALREADY THERE" o={k} size={38} /><Tag x={1380} y={92} text="AND SMALLER ONES, FOR THE BEACHES" o={m} size={34} /></>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#8fd4a8" />{[90, 420, 760, 1120, 1480, 1830].map((x, i) => <Palm key={x} x={x} y={820} s={1.35 + (i % 2) * 0.2} />)}<path d="M -60 790 Q 900 750 1980 800 V 1200 H -60 Z" fill="#8a7a4a" {...S} />
      <g opacity={k} transform="translate(560 960)" {...S}>{[[-190, 0], [0, 0], [190, 0], [-95, -134], [95, -134]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-90} y={-126} width={180} height={126} fill="#7a8a5a" /><path d="M -90 -92 H 90 M -90 -34 H 90" strokeWidth={4} /><g><Radiation x={0} y={-63} r={30} /></g></g>)}</g>
      <g opacity={m} transform="translate(1400 960)" {...S}><rect x={-230} y={-90} width={460} height={60} fill="#5f7050" />{[-170, -80, 80, 170].map((q) => <circle key={q} cx={q} cy={-22} r={34} fill="#2a2a30" />)}<g transform="translate(-150 -120) rotate(-22)"><path d="M 0 -20 H 300 Q 350 -16 380 0 Q 350 16 300 20 H 0 L -30 40 V -40 Z" fill="#dfe3d8" /><Radiation x={250} y={0} r={17} /></g></g>
      <F k="sovSoldier" x={990} y={1090} s={1.3} holdR="none" mood="worried" rightArm={osc(c.sec, 1.3, 60, 90)} leftArm={osc(c.sec, 1.5, 60, 90)} />
    </Stage>
  );
};
const generals = (c: Ctx) => <Photo c={c} n="lemay.jpg" cap="KENNEDY WITH THE CHIEFS OF THE AIR FORCE" sub="Oval Office, 30 October 1962" w={1160} h={820} zoom={1.12} mood="grumpy" />;
const waiting = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.08} focus={[960, 700]} over={<Tag x={960} y={92} text="THEY DID NOT KNOW" o={ramp(c.abs, wf(303, "know") - 0.2)} size={46} />}>
    <Beach />{[270, 610, 1560, 1790].map((x, i) => <Radiation key={x} x={x} y={690 + (i % 2) * 30} r={44 + 5 * Math.sin(c.sec * 5 + i)} />)}
  </Stage>
);

// ---------------------------------------------------------------- b304–b309: Saturday 27 October
const saturday = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 540]} over={<Narrator c={c} mood="surprised" />}>
    <Room c="#5a2f3a" c2="#663844" />
    <g transform={`translate(860 520) rotate(-2) scale(${popIn(c.abs, c.from + 0.05)})`} {...S}><rect x={-330} y={-330} width={660} height={660} rx={20} fill="#fdf6e2" strokeWidth={8} /><rect x={-330} y={-330} width={660} height={150} rx={20} fill={P.crimson} /><text y={-232} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={70} fill="#fdf6e2" stroke="none">SATURDAY</text><text y={150} textAnchor="middle" fontFamily={NUM} fontSize={330} fill={INK} stroke="none">27</text><text y={262} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={56} fill={INK} stroke="none">OCTOBER 1962</text></g>
  </Stage>
);
const andersonPic = (c: Ctx) => (
  <Pics c={c} title="THE ORDER HAD NOT COME FROM MOSCOW" host="grumpy" items={[
    { n: "anderson.jpg", x: 420, y: 600, w: 580, h: 760, rot: -1.5, cap: "MAJOR RUDOLF ANDERSON", at: wf(305, "Over") + 0.05, focus: "50% 25%" },
    { n: "sa2_map.jpg", x: 1130, y: 590, w: 700, h: 620, rot: 1.5, cap: "SOVIET MISSILES OF THAT TYPE, CUBA", at: wf(305, "Soviet") - 0.2, focus: "50% 50%" },
  ]} />
);
const charges = (c: Ctx) => (
  <Pics c={c} title="FORCING A SUBMARINE UP" host="surprised" items={[
    { n: "neptune_ship.jpg", x: 420, y: 590, w: 700, h: 620, rot: -1.5, cap: "THE US NAVY ON PATROL, 1962", at: c.from + 0.05, focus: "50% 50%" },
    { n: "b59.jpg", x: 1180, y: 600, w: 720, h: 600, rot: 1.5, cap: "SOVIET SUBMARINE B-59, SURFACED", at: wf(307, "submarine") - 0.3, focus: "50% 50%" },
  ]} />
);
const torpedo = (c: Ctx) => {
  const k = ramp(c.abs, wf(308, "nuclear") - 0.3);
  return (
    <Stage c={c} z0={1.02} z1={1.08} focus={[960, 640]} over={<Tag x={560} y={92} text="ONE TORPEDO WAS NUCLEAR" o={k} size={44} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#0f3a5a" /><path d="M -60 300 Q 200 270 460 300 T 980 300 T 1500 300 T 2020 300 V -60 H -60 Z" fill="#8fd4f2" {...S} />
      <g transform="translate(1430 298) scale(0.8)" {...S}><path d="M -300 -40 H 290 L 330 -60 L 280 30 H -260 Z M -110 -40 V -120 H 90 V -40 Z M -30 -120 V -190 H 20 V -120 Z" fill="#8a94a4" /></g>
      {[0, 1, 2, 3].map((i) => { const q = (c.sec * 0.45 + i / 4) % 1; return <g key={i} transform={`translate(${1150 + i * 120} ${360 + q * 330})`} opacity={1 - q}><rect x={-14} y={-22} width={28} height={44} rx={8} fill="#c9a03a" {...S} strokeWidth={4} /></g>; })}
      <g transform={`translate(800 ${730 + osc(c.sec, 1.3, -8, 8)}) rotate(${osc(c.sec, 0.9, -1.4, 1.4)})`} {...S}><path d="M -640 0 Q -560 -130 -300 -130 H 380 Q 600 -120 660 0 Q 600 120 380 130 H -300 Q -560 130 -640 0 Z" fill="#4a5a6a" /><path d="M -40 -130 V -250 H 190 V -130 Z" fill="#59697a" /><path d="M 60 -250 V -310 M 110 -250 V -290" strokeWidth={10} /><rect x={-420} y={-88} width={780} height={176} rx={24} fill="#ffe9b0" /></g>
      <F k="sovSoldier" x={620} y={816} s={0.5} holdR="none" mood="angry" rightArm={osc(c.sec, 0.8, 90, 140)} coat="#26304a" /><F k="sovSoldier" x={800} y={816} s={0.5} facing={-1} holdR="none" mood="calm" rightArm={osc(c.sec, 1.4, 70, 90)} coat="#26304a" />
      <g opacity={k} transform={`translate(1035 ${742 + osc(c.sec, 1.3, -8, 8)})`} {...S}><path d="M -110 -26 H 80 Q 120 -20 120 0 Q 120 20 80 26 H -110 L -140 44 V -44 Z" fill="#d8392f" /><Radiation x={20} y={0} r={22} /></g>
    </Stage>
  );
};
const arkh = (c: Ctx) => <Photo c={c} n="arkhipov.jpg" cap="VASILY ARKHIPOV" sub="an officer aboard B-59 · photographed in later years" w={660} h={840} focus={[0.5, 0.3]} zoom={1.12} mood="happy" />;

// ---------------------------------------------------------------- b310–b315: the letter
const night = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[860, 620]} over={<><Chip text="HAVANA, THAT NIGHT" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1330} y={92} text="ATTACK EXPECTED: ONE TO THREE DAYS" o={ramp(c.abs, wf(311, "one") - 0.4)} size={34} /></>}>
    <Room c="#26304a" c2="#2e3a58" floor="#3a2a2a" /><g transform="translate(1180 190)" {...S}><rect width={420} height={420} fill="#101a3c" strokeWidth={14} stroke="#6a5a4a" /><circle cx={300} cy={110} r={46} fill="#fff1b8" /><path d="M 210 0 V 420 M 0 210 H 420" stroke="#6a5a4a" strokeWidth={10} /></g>
    <F k="fidel" x={640} y={1040} s={1.48} holdR="pen" mood="stern" rightArm={osc(c.sec, 0.7, 50, 64)} nod={5} /><Table y={870} c="#6a3f28" /><path d="M 730 906 L 770 852 L 1000 852 L 980 906 Z" fill="#fdf6e2" {...S} />
    <g transform="translate(1130 866)" {...S}><path d="M -60 0 H 60 M 0 0 V -150" strokeWidth={12} /><path d="M -90 -150 L -50 -230 H 50 L 90 -150 Z" fill="#2f7a55" /><path d="M -90 -146 L -240 0 H 240 L 90 -146 Z" fill="#fff1b8" opacity={0.25} stroke="none" /></g>
  </Stage>
);
const quote = (c: Ctx) => {
  const i = ramp(c.abs, wf(312, "invaded") - 0.6) * (1 - ramp(c.abs, wf(313, "eliminate") - 0.8));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <g opacity={i}><Tag x={1230} y={300} text="IF THE AMERICANS INVADE …" size={42} /><Tag x={1230} y={400} text="… NEVER LET THEM STRIKE FIRST" size={36} dark={false} /></g>
      <Words c={c} x={790} y={130} w={1060} size={48} color={P.crimson} lines={["“TO ELIMINATE THIS DANGER", "FOREVER, IN AN ACT OF", "THE MOST LEGITIMATE", "SELF-DEFENSE”"]} at={[wf(313, "eliminate") - 0.1, wf(313, "forever"), wf(313, "most"), wf(313, "self") - 0.1]} who="Fidel Castro to Khrushchev, 26 October 1962" />
    </>}>
      <Room c="#26304a" c2="#2e3a58" floor="#3a2a2a" /><F k="fidel" x={440} y={1080} s={1.54} holdR="papers" rightArm={osc(c.sec, 1.2, 70, 96)} leftArm={osc(c.sec, 1.4, 30, 70)} />
    </Stage>
  );
};
const frightened = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[840, 560]} over={<Tag x={960} y={92} text="HE READ IT AS: STRIKE FIRST" o={ramp(c.abs, wf(314, "strike") - 0.3)} size={42} />}>
    <Room c="#7a3a3a" c2="#864444" /><g transform="translate(1500 190)"><Cloth k="su" h={140} /></g><F k="khrushchev" x={840} y={1080} s={1.56} holdR="papers" mood="surprised" rightArm={osc(c.sec, 0.5, 84, 96)} leftArm={osc(c.sec, 0.5, 130, 146)} />
  </Stage>
);

// ---------------------------------------------------------------- b316–b319: the radio
const onAir = (c: Ctx) => {
  const k = ramp(c.abs, wf(316, "missiles") - 0.2, 1.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Chip text="SUNDAY, 28 OCTOBER" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1290} y={92} text="THE MISSILES WILL GO HOME" o={ramp(c.abs, wf(316, "missiles") - 0.2)} size={40} /></>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#8fd4f2" /><Cloud x={420} y={250} /><Cloud x={1600} y={260} s={0.9} /><Water y={760} />
      <g transform={`translate(${lerp(1400, 1180, k)} 800)`} {...S}><path d="M -420 -40 H 400 L 470 -76 L 400 70 H -360 Z" fill="#7a3a3a" /><path d="M 230 -46 V -170 H 370 V -46 Z" fill="#fdf6e2" /><path d="M 270 -170 V -240 H 320 V -170 Z" fill="#d8392f" />{[0, 1].map((i) => <path key={i} transform={`translate(${-370 + i * 280} ${-60})`} d="M 0 -50 H 170 Q 230 -40 250 -20 Q 230 0 170 10 H 0 Z" fill="#dfe3d8" />)}</g>
      <rect x={-60} y={940} width={2040} height={260} fill="#c9b07a" {...S} /><Radio x={330} y={945} s={1.35} sec={c.sec} />
    </Stage>
  );
};
const notTold = (c: Ctx) => {
  const k = ramp(c.abs, wf(319, "news") - 0.5, 0.4);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[860, 620]} over={<><Tag x={560} y={92} text="NOT ASKED. NOT TOLD." o={ramp(c.abs, wf(317, "asked") - 0.3)} size={42} /><Tag x={1380} y={92} text="HE HEARD IT ON THE NEWS" o={k} size={36} /></>}>
      <Room c="#4a5a3a" c2="#566644" /><g transform="translate(130 200)"><Cloth k="cu" h={140} /></g>
      <F k="fidel" x={740} y={1080} s={1.56} mood={k > 0.5 ? "angry" : "surprised"} rightArm={osc(c.sec, 0.7, 90, k > 0.5 ? 160 : 110)} leftArm={osc(c.sec, 0.8, 60, k > 0.5 ? 140 : 80)} />
      <Table y={900} x0={1090} x1={1700} /><Radio x={1390} y={900} s={1.25} sec={c.sec} />
    </Stage>
  );
};

export const p10: Shot[] = [
  { b: 289, kind: "draw", note: "A U-2 crosses western Cuba above the palms and photographs the sites; 14 OCTOBER 1962", draw: flight, sfx: [[0.1, "card"], [0.6, "card"]] },
  { b: 290, kind: "draw", note: "Archive: one of the first pictures of the sites; host", draw: film1, sfx: [[0.02, "archive"]] },
  { b: 291, kind: "draw", note: "Havana's seafront, worried Cubans, the 1962 file; NOT THE WHITE HOUSE: HAVANA; host", draw: stand, sfx: [[0.45, "card"], [0.8, "paper"]] },
  { b: 293, kind: "draw", note: "The 1962 file, box one: nuclear missile bases in Cuba; host", draw: boxOne, sfx: [[0.05, "paper"], [0.85, "card"]] },
  { b: 294, kind: "draw", note: "Archive: Kennedy signs the quarantine; host", draw: sign, sfx: [[0.02, "archive"]] },
  { b: 295, kind: "draw", note: "Archive: Gromyko in the Oval Office; host", draw: oval, sfx: [[0.02, "archive"]] },
  { b: 296, kind: "draw", note: "Castro at the lectern, the militia takes up rifles", draw: arms, sfx: [[0.15, "card"], [0.7, "card"]] },
  { b: 297, kind: "close", note: "Host close-up: THIS TIME, WASHINGTON WAS RIGHT", heading: "THIS TIME, WASHINGTON WAS RIGHT", mood: "surprised" },
  { b: 298, kind: "draw", note: "Archive wall: a launch site, Stevenson at the UN; host", draw: real, sfx: [[0.04, "archive"], [0.35, "archive"]] },
  { b: 299, kind: "draw", note: "Warhead crates and a short-range rocket under the palms, a worried Soviet soldier", draw: warheads, sfx: [[0.4, "stamp"], [0.75, "card"]] },
  { b: 302, kind: "draw", note: "Archive: Kennedy with the Air Force chiefs; host", draw: generals, sfx: [[0.02, "archive"]] },
  { b: 303, kind: "draw", note: "The beach with radiation signs hidden among the palms: THEY DID NOT KNOW", draw: waiting, sfx: [[0.05, "sea"], [0.25, "card"]] },
  { b: 304, kind: "draw", note: "A calendar page: SATURDAY 27 OCTOBER 1962; host", draw: saturday, sfx: [[0.05, "stamp"]] },
  { b: 305, kind: "draw", note: "Archive wall: Major Anderson, a Soviet SA-2 site; host", draw: andersonPic, sfx: [[0.04, "archive"], [0.35, "archive"]] },
  { b: 307, kind: "draw", note: "Archive wall: a US patrol, submarine B-59; host", draw: charges, sfx: [[0.04, "archive"], [0.7, "archive"]] },
  { b: 308, kind: "draw", note: "A cutaway submarine under practice charges, two officers argue beside a nuclear torpedo", draw: torpedo, sfx: [[0.05, "sea"], [0.6, "stamp"]] },
  { b: 309, kind: "draw", note: "Archive: Vasily Arkhipov; host", draw: arkh, sfx: [[0.02, "archive"]] },
  { b: 310, kind: "draw", note: "Castro writes through the night at a lamp", draw: night, sfx: [[0.1, "paper"], [0.7, "card"]] },
  { b: 312, kind: "draw", note: "Castro with the letter; the quote", draw: quote, sfx: [[0.1, "card"], [0.55, "card"]] },
  { b: 314, kind: "draw", note: "Khrushchev reads it and jumps: STRIKE FIRST", draw: frightened, sfx: [[0.05, "paper"], [0.5, "stamp"]] },
  { b: 316, kind: "draw", note: "A radio on the shore, a ship carries the missiles away; 28 OCTOBER", draw: onAir, sfx: [[0.05, "card"], [0.7, "sea"]] },
  { b: 317, kind: "draw", note: "Castro hears it on the radio; NOT ASKED. NOT TOLD.", draw: notTold, sfx: [[0.1, "card"], [0.7, "stamp"]] },
];
