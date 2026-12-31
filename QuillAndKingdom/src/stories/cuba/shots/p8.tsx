// Part 8 (17:30–20:00) = the end of chapter 7 and chapter 8 "The Plane with the Wrong Nose" (b221–b254).
import type { Ctx, Shot } from "../../../kit/film";
import { PL } from "../kit";
import { B26, CaneField, Chip, Cloth, Cloud, Council, Desk, F, House, INK, Island, Lectern, LittleHavana, NUM, Narrator, P, Palm, Photo, Pics, ReasonFile, S, Stage, TITLE, Tag, Water, lerp, osc, popIn, ramp, wf } from "../draw";
import { Room, Table } from "./p2";

// ---------------------------------------------------------------- b221–b224: two families
const families = (c: Ctx) => {
  const r = ramp(c.abs, wf(222, "Ask") - 0.2, 0.7), t = ramp(c.abs, wf(223, "truth") - 0.4);
  const L: [string, number][] = [["A STOLEN HOME", wf(221, "home") - 0.3], ["A STOLEN BUSINESS", wf(221, "business") - 0.3], ["A FATHER IN PRISON", wf(221, "father") - 0.2]];
  return (
    <Stage c={c} z0={1} z1={1.03} focus={[960, 640]} over={<>
      <Chip text="MIAMI" o={1} />{L.map(([s, at], i) => <Tag key={s} x={330} y={180 + i * 84} text={s} o={ramp(c.abs, at)} size={34} />)}
      <Tag x={1500} y={92} text="HAVANA" o={r} size={34} dark={false} /><Tag x={1440} y={200} text="CUBA BELONGS TO CUBANS" o={ramp(c.abs, wf(222, "belonged") - 0.3)} size={36} />
      <Tag x={960} y={1020} text="BOTH ARE TELLING THE TRUTH ABOUT THEIR OWN LIVES" o={t} size={36} dark={false} />
    </>}>
      <clipPath id="cu8l"><rect x={-60} y={-60} width={1016} height={1200} /></clipPath><clipPath id="cu8r"><rect x={964} y={-60} width={1016} height={1200} /></clipPath>
      <g clipPath="url(#cu8l)"><LittleHavana /><F k="miami" x={640} y={1010} s={1.36} mood="worried" rightArm={osc(c.sec, 1.4, 40, 80)} /><F k="mother" holdR="none" x={250} y={1015} s={1.26} coat="#a8436a" mood="worried" rightArm={24} /></g>
      <g clipPath="url(#cu8r)"><CaneField /><g transform="translate(1040 330)"><line x1={0} y1={0} x2={0} y2={600} {...S} strokeWidth={12} /><Cloth k="cu" h={104} /></g><F k="supporter" x={1300} y={1010} s={1.38} rightArm={osc(c.sec, 1, 100, 145)} /><F k="campesina" x={1660} y={1015} s={1.28} holdR="none" mood="happy" rightArm={osc(c.sec, 1.2, 40, 90)} />
        <rect x={964} y={-60} width={1016} height={1200} fill="#1d2433" opacity={0.6 * (1 - r)} /></g>
      <rect x={950} y={-60} width={20} height={1200} fill="#fdf6e2" stroke={INK} strokeWidth={5} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b225–b234: the secret army
const order = (c: Ctx) => (
  <Pics c={c} title="MARCH 1960: A SECRET ORDER" host="surprised" items={[
    { n: "eisenhower.jpg", x: 420, y: 600, w: 580, h: 760, rot: -1.5, cap: "PRESIDENT EISENHOWER", at: c.from + 0.1, focus: "50% 20%" },
    { n: "dulles.jpg", x: 1130, y: 600, w: 580, h: 760, rot: 1.5, cap: "ALLEN DULLES, HEAD OF THE CIA", at: wf(225, "CIA") - 0.2, focus: "50% 20%" },
  ]} />
);
export const Jungle: React.FC = () => <g><rect x={-60} y={-60} width={2040} height={1200} fill="#a9d6a0" /><path d="M -60 560 Q 240 380 520 500 Q 760 330 1040 470 Q 1400 310 1980 520 L 1980 1200 L -60 1200 Z" fill="#5a9a5a" {...S} />{[90, 430, 1500, 1830].map((x, i) => <Palm key={x} x={x} y={880} s={1.35 + (i % 2) * 0.25} />)}<path d="M -60 850 Q 900 800 1980 860 L 1980 1200 L -60 1200 Z" fill="#8a9a4a" {...S} /></g>;
const drill = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 660]} over={<><Tag x={560} y={92} text="ABOUT 1,400 CUBAN EXILES" o={ramp(c.abs, wf(226, "fourteen") - 0.3)} size={36} /><Tag x={1300} y={92} text="TRAINED IN GUATEMALA" o={ramp(c.abs, wf(226, "trained") - 0.2)} size={36} /><g opacity={ramp(c.abs, wf(227, "Brigade") - 0.2)} transform="translate(960 300)"><rect x={-330} y={-78} width={660} height={140} rx={16} fill="#fdf6e2" {...S} strokeWidth={8} /><text y={28} textAnchor="middle" fontFamily={NUM} fontSize={104} fill="#26508f">BRIGADE 2506</text></g></>}>
    <Jungle />{[300, 740, 1180, 1620].map((x, i) => <F key={x} k="exile" x={x + 40 * c.t} y={1080 + (i % 2) * 6} s={1.36} walk={c.sec * 5.5 + i * 0.4} rightArm={osc(c.sec, 1.1, 14, 26)} beard={i === 1 ? "moustache" : undefined} beardColor="#2a211b" />)}
  </Stage>
);
const goingHome = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[1100, 620]} over={<Tag x={960} y={92} text="GOING HOME TO FREE THEIR COUNTRY" o={ramp(c.abs, wf(228, "home") - 0.4)} size={42} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#ffcf9a" /><circle cx={1240} cy={470} r={110} fill="#fff1b8" /><Water y={560} c="#2f8fae" /><Island x={1240} y={520} s={0.56} c="#5a9a5a" />
    <path d="M -60 900 Q 700 840 1980 920 L 1980 1200 L -60 1200 Z" fill="#f0d9a0" {...S} /><F k="exile" x={420} y={1080} s={1.46} holdR="none" rightArm={osc(c.sec, 1.6, 80, 100)} mood="calm" /><F k="exile" x={780} y={1085} s={1.36} holdR="none" beard="moustache" beardColor="#2a211b" mood="happy" rightArm={osc(c.sec, 1.4, 24, 50)} />
  </Stage>
);
const handover = (c: Ctx) => <Photo c={c} n="ike_kennedy.jpg" cap="EISENHOWER AND PRESIDENT-ELECT KENNEDY" sub="the White House, 6 December 1960" w={1160} h={840} focus={[0.45, 0.5]} zoom={1.14} />;
const smaller = (c: Ctx) => {
  const k = ramp(c.abs, wf(232, "smaller") - 0.2, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<><Tag x={480} y={92} text="NOT CANCELED" o={ramp(c.abs, wf(230, "cancel") - 0.4)} size={38} /><Tag x={1000} y={92} text="NOT HIS" o={ramp(c.abs, wf(231, "his") - 0.4)} size={38} /><Tag x={1480} y={92} text="SMALLER AND QUIETER" o={k} size={38} /></>}>
      <Room c="#4a6a8a" c2="#547696" /><g transform="translate(1610 190)"><Cloth k="us" h={130} /></g>
      <F k="kennedy" x={430} y={1060} s={1.46} rightArm={osc(c.sec, 1.2, 66, 90)} leftArm={osc(c.sec, 1.6, 20, 44)} />
      <Table y={880} />
      <g transform={`translate(1130 860) scale(${lerp(1, 0.5, k)})`}><g {...S}><path d="M -330 -80 H 320 L 370 -110 L 310 0 H -290 Z" fill="#8a94a4" /><rect x={-140} y={-170} width={190} height={92} fill="#c4cad4" /><rect x={-70} y={-240} width={46} height={72} fill="#6a7480" /></g>{[-200, 130, 230].map((x) => <F key={x} k="exile" x={x} y={-76} s={0.5} />)}<g transform="translate(0 -330)"><B26 x={-150} y={0} s={0.62} /><B26 x={190} y={-60} s={0.62} /></g></g>
    </Stage>
  );
};
const eight = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<><Chip text="15 APRIL 1961" o={ramp(c.abs, c.from + 0.1)} /><Tag x={960} y={92} text="EIGHT OLD B-26 BOMBERS" o={ramp(c.abs, wf(235, "eight") - 0.2)} size={42} /><Tag x={520} y={1010} text="FROM NICARAGUA" o={ramp(c.abs, wf(236, "Nicaragua") - 0.3)} size={36} /><Tag x={1330} y={1010} text="PAINTED WITH CUBAN MARKINGS" o={ramp(c.abs, wf(236, "painted") - 0.2)} size={36} /></>}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#8fd0f0" /><Cloud x={300} y={250} s={1.3} /><Cloud x={1560} y={210} /><path d="M -60 830 Q 700 780 1980 850 L 1980 1200 L -60 1200 Z" fill="#7dbb62" {...S} /><path d="M 300 1200 L 860 850 H 980 L 1700 1200 Z" fill="#8d8f96" {...S} />
    {Array.from({ length: 8 }, (_, i) => { const col = i % 4, row = Math.floor(i / 4); return <B26 key={i} x={190 + col * 400 + row * 110 + c.sec * 11} y={300 + row * 230 + osc(c.sec, 1.3, -10, 10, i)} s={0.62} />; })}
  </Stage>
);

// ---------------------------------------------------------------- b237–b242: Miami and the UN
const Holes: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[[-130, -20], [-96, 6], [-40, -26], [10, -10], [110, -24], [-10, 16]].map(([a, b]) => <g key={`${a}${b}`} transform={`translate(${a} ${b})`}><circle r={8} fill="#1d1712" /><path d="M 0 -15 L 5 -7 M 14 4 L 7 5 M -13 7 L -6 4" stroke="#1d1712" strokeWidth={3} /></g>)}</g>;
const Tarmac: React.FC<{ sky?: string }> = ({ sky = "#9adcf2" }) => <g><rect x={-60} y={-60} width={2040} height={1200} fill={sky} /><Cloud x={360} y={230} s={1.2} /><Cloud x={1600} y={200} />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${100 + i * 680} 720) scale(0.5)`}><House x={0} y={0} w={620} h={250} c={["#f3ead2", "#dfe4ea", "#f6d7a8"][i]} /></g>)}<rect x={-60} y={720} width={2040} height={480} fill="#a4a8b0" {...S} /><path d="M -40 930 H 1960" stroke="#fdf6e2" strokeWidth={10} strokeDasharray="90 60" /></g>;
const miamiPlane = (c: Ctx) => {
  const k = ramp(c.sec, 0, 1.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Chip text="MIAMI · THE SAME DAY" o={ramp(c.abs, c.from + 0.1)} /><Tag x={960} y={92} text="HOLES ADDED BEFORE TAKEOFF" o={ramp(c.abs, wf(237, "bullet") - 0.2)} size={29} /><Tag x={1600} y={92} text="HE SAYS HE DESERTED" o={ramp(c.abs, wf(238, "deserted") - 0.4)} size={32} /></>}>
      <Tarmac /><B26 x={lerp(420, 700, k)} y={lerp(500, 640, k)} s={2} /><Holes x={lerp(420, 700, k)} y={lerp(500, 640, k)} s={2} />
      <F k="exile" x={1330} y={1080} s={1.38} holdR="none" hat="peaked" mood="smug" rightArm={osc(c.sec, 1.1, 60, 100)} /><F k="reporter" x={1660} y={1085} s={1.36} facing={-1} rightArm={osc(c.sec, 0.9, 58, 80)} />
    </Stage>
  );
};
const file61 = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[760, 560]} over={<Narrator c={c} scale={0.62} mood="happy" />}>
    <Desk><ReasonFile x={90} y={110} s={1.3} year="1961" place="BAY OF PIGS" lines={[null, null, null]} /></Desk>
  </Stage>
);
const stevensonPhoto = (c: Ctx) => <Photo c={c} n="stevenson.jpg" cap="ADLAI STEVENSON" sub="American ambassador to the United Nations · 1961" w={690} h={850} focus={[0.5, 0.25]} zoom={1.12} />;
const unShow = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[1700, 600]} over={<><Chip text="BOX ONE · THE REASON" o={1} /><Tag x={1540} y={92} text="CASTRO’S OWN PILOTS, HE SAID" o={ramp(c.abs, wf(241, "Castro") - 0.2)} size={34} /><Tag x={1600} y={176} text="NO AMERICANS TOOK PART" o={ramp(c.abs, wf(242, "American") - 0.3)} size={34} /></>}>
    <Council board="none" plates={false} /><B26 x={1735} y={515} s={0.5} />
    <F k="stevenson" x={1270} y={1085} s={1.44} rightArm={osc(c.sec, 1.6, 96, 118)} leftArm={osc(c.sec, 2, 14, 30)} /><F k="pundit" x={360} y={1085} s={1.3} coat="#7a5a3a" hair="western" hairColor="#c9c4ba" mood="calm" rightArm={osc(c.sec, 1.5, 20, 40)} /><F k="pundit2" x={720} y={1085} s={1.3} coat="#3f6a8a" hair="bun" mood="surprised" rightArm={osc(c.sec, 1.3, 30, 60)} />
  </Stage>
);

// ---------------------------------------------------------------- b243–b245: Havana answers
const roa = (c: Ctx) => <Photo c={c} n="roa.jpg" cap="RAÚL ROA, CUBA’S FOREIGN MINISTER" sub="at a press conference, June 1961" w={1080} h={840} focus={[0.5, 0.35]} zoom={1.12} mood="surprised" />;
const funeral = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<><Chip text="HAVANA · 16 APRIL 1961" o={ramp(c.abs, c.from + 0.1)} /><Tag x={970} y={92} text="AN INVASION IS COMING" o={ramp(c.abs, wf(244, "invasion") - 0.4)} size={31} /><Tag x={1590} y={92} text="A SOCIALIST REVOLUTION" o={ramp(c.abs, wf(245, "socialist") - 0.4)} size={31} /></>}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#f0c79a" />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${20 + i * 330} 800) scale(0.8)`}><House x={0} y={0} w={300} h={500 + (i % 3) * 70} c={["#f6a57a", "#f9d56e", "#7fcfc0"][i % 3]} /></g>)}<rect x={-60} y={800} width={2040} height={400} fill="#a89a84" {...S} />
    {[180, 1700].map((x) => <g key={x} transform={`translate(${x} 270)`}><line x1={0} y1={0} x2={0} y2={540} {...S} strokeWidth={11} /><g transform={x > 900 ? "translate(-4 0) scale(-1 1)" : "translate(4 0)"}><Cloth k="cu" h={110} /></g></g>)}
    <F k="fidel" x={960} y={870} s={1.4} rightArm={osc(c.sec, 0.9, 110, 160)} leftArm={osc(c.sec, 1.2, 40, 90)} /><Lectern x={960} y={975} s={0.9} />
    {Array.from({ length: 8 }, (_, i) => <F key={i} k={i % 3 === 0 ? "campesina" : i % 3 === 1 ? "supporter" : "mambi"} x={130 + i * 238} y={1230} s={1.02} holdR="none" mood="angry" facing={i < 4 ? 1 : -1} rightArm={osc(c.sec, 0.8, 120, 165, i)} />)}
  </Stage>
);

// ---------------------------------------------------------------- b246–b254: the nose
const box3 = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.08} focus={[1180, 560]} over={<Narrator c={c} scale={0.62} mood="smug" />}>
    <Desk><ReasonFile x={90} y={110} s={1.3} year="1961" place="BAY OF PIGS" lines={[["Castro’s own", "pilots"], ["An American", "attack"], null]} stamp={c.abs > wf(246, "hours") - 0.15 ? "IN HOURS" : undefined} stampColor="#2f7a55" /></Desk>
  </Stage>
);
const noses = (c: Ctx) => {
  const a = ramp(c.abs, wf(248, "nose") - 0.3), b = ramp(c.abs, wf(249, "bombers") - 0.4, 0.7), w = popIn(c.abs, wf(250, "wrong") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Tag x={500} y={92} text="IN MIAMI: A SOLID METAL NOSE" o={a} size={34} /><Tag x={1430} y={92} text="CUBA’S OWN: CLEAR PLASTIC" o={b} size={34} />
      <g transform={`translate(945 690) rotate(-6) scale(${w})`}><rect x={-300} y={-66} width={600} height={130} rx={16} fill="#fdf6e2" stroke={P.crimson} strokeWidth={12} /><text y={26} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={62} fill={P.crimson}>WRONG MODEL</text></g>
    </>}>
      <Tarmac />
      <B26 x={450} y={345} s={1.5} /><g opacity={b}><B26 x={1400} y={345} s={1.5} solid={false} /></g>
      <circle cx={728} cy={345} r={98} fill="none" stroke={P.crimson} strokeWidth={11} opacity={a} /><circle cx={1678} cy={345} r={98} fill="none" stroke="#2f7a55" strokeWidth={11} opacity={b} />
      <F k="reporter" x={330} y={1085} s={1.3} rightArm={osc(c.sec, 1.2, 70, 96)} /><F k="reporter" x={1560} y={1085} s={1.3} coat="#4a6a8a" hatColor="#2a3a4a" facing={-1} holdR="papers" rightArm={osc(c.sec, 1, 70, 96)} />
    </Stage>
  );
};
const humiliated = (c: Ctx) => {
  const k = ramp(c.abs, wf(252, "humiliated") - 0.5);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[1700, 640]} over={<><Tag x={600} y={92} text="NOBODY TOLD HIM THE WHOLE TRUTH" o={ramp(c.abs, wf(251, "whole") - 0.4)} size={34} /><Tag x={1480} y={92} text="HUMILIATED" o={k} size={42} /></>}>
      <Council board="none" plates={false} /><g transform={`rotate(${9 * k} 1735 600)`}><B26 x={1735} y={515} s={0.5} /></g>
      <F k="stevenson" x={1000} y={1085} s={1.48} holdR="none" mood="worried" rightArm={lerp(40, 16, k)} leftArm={16} nod={14 * k} />
      <F k="pundit" x={330} y={1085} s={1.3} coat="#7a5a3a" hair="western" hairColor="#c9c4ba" mood="angry" rightArm={osc(c.sec, 1, 70, 100)} /><F k="pundit2" x={1540} y={1085} s={1.3} coat="#3f6a8a" hair="bun" facing={-1} mood="angry" rightArm={osc(c.sec, 1.1, 60, 96)} />
    </Stage>
  );
};
const allAmerican = (c: Ctx) => {
  const T: [string, string][] = [["PLANNING", "planning"], ["TRAINING", "training"], ["MONEY", "money"], ["SHIPS", "ships"], ["PLANES", "planes"]];
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[860, 560]} over={<><Tag x={700} y={92} text="FROM THE CIA’S OWN RECORDS" o={ramp(c.abs, wf(253, "records") - 0.4)} size={40} /><Narrator c={c} mood="surprised" /></>}>
      <Desk>
        <g transform="translate(700 560)"><rect x={-430} y={-380} width={860} height={740} rx={10} fill="#fdf6e2" {...S} strokeWidth={7} /><text y={-300} textAnchor="middle" fontFamily={NUM} fontSize={50} fill={INK}>THE BAY OF PIGS OPERATION</text><path d="M -380 -270 H 380" stroke={INK} strokeWidth={5} />
          {T.map(([t, w], i) => { const o = ramp(c.abs, wf(254, w) - 0.15, 0.25); return <g key={t} transform={`translate(0 ${-196 + i * 112})`}><text x={-370} y={24} fontFamily={TITLE} fontWeight={900} fontSize={58} fill={INK}>{t}</text><g opacity={o} transform="translate(250 -26)"><Cloth k="us" h={62} /></g><path d="M 40 6 H 220" stroke={INK} strokeWidth={5} strokeDasharray="8 12" opacity={o} /></g>; })}</g>
      </Desk>
    </Stage>
  );
};

export const p8: Shot[] = [
  { b: 221, kind: "draw", note: "Split picture: an exile family in Miami and supporters in Havana, both telling the truth", draw: families, sfx: [[0.18, "card"], [0.28, "card"], [0.38, "card"], [0.7, "card"], [0.92, "card"]] },
  { b: 224, kind: "close", note: "Host close-up: NOT JUST ABOUT SUGAR ANYMORE", heading: "NOT JUST ABOUT SUGAR ANYMORE", mood: "smug" },
  { b: 225, kind: "draw", note: "Archive wall: Eisenhower and Allen Dulles; MARCH 1960: A SECRET ORDER; host", draw: order, sfx: [[0.05, "archive"], [0.6, "archive"]] },
  { b: 226, kind: "draw", note: "Exiles drill in the jungle; ABOUT 1,400 / GUATEMALA / BRIGADE 2506", draw: drill, sfx: [[0.35, "card"], [0.5, "card"], [0.8, "stamp"]] },
  { b: 228, kind: "draw", note: "Two exiles look over the sea at Cuba", draw: goingHome, sfx: [[0.6, "card"]] },
  { b: 229, kind: "draw", note: "Archive: Eisenhower and Kennedy, December 1960; host", draw: handover, sfx: [[0.02, "archive"]] },
  { b: 230, at: wf(230, "He") - 0.3, kind: "draw", note: "Kennedy at his desk: the model of the plan shrinks; NOT CANCELLED / NOT HIS / SMALLER AND QUIETER", draw: smaller, sfx: [[0.3, "card"], [0.6, "card"], [0.8, "card"]] },
  {
    b: 233, kind: "map", map: "carib", note: "Map: the Bay of Pigs on Cuba's south coast", c0: [-81.6, 22.8], z0: 2.1, c1: [-81.2, 22.3], z1: 3.0, date: "April 1961",
    layers: [{ city: PL.havana, label: "Havana", dx: -150, dy: -20, at: 0.05 }, { pulse: PL.pigs, color: P.crimson, t: wf(233, "Bay") - 0.2 }, { city: PL.pigs, label: "Bay of Pigs", dx: 30, dy: 50, t: wf(233, "Bay") - 0.2 }, { text: [-81.2, 21.1], label: "AIR STRIKES: CUT BACK", size: 40, t: wf(234, "air") - 0.2 }],
  },
  { b: 235, kind: "draw", note: "Eight B-26 bombers over a Cuban airfield; 15 APRIL 1961", draw: eight, sfx: [[0.05, "jet"], [0.35, "card"], [0.7, "card"], [0.88, "card"]] },
  { b: 237, kind: "draw", note: "Miami: a B-26 with bullet holes lands; the pilot tells a reporter he deserted", draw: miamiPlane, sfx: [[0.2, "card"], [0.8, "card"]] },
  { b: 239, kind: "draw", note: "The 1961 file, three empty boxes; host", draw: file61, sfx: [[0.1, "paper"]] },
  { b: 240, kind: "draw", note: "Archive: Adlai Stevenson; host", draw: stevensonPhoto, sfx: [[0.02, "archive"]] },
  { b: 240, at: wf(240, "held") - 0.4, kind: "draw", note: "Stevenson at the UN shows the picture of the plane; “CASTRO'S OWN PILOTS” / NO AMERICANS TOOK PART", draw: unShow, sfx: [[0.4, "card"], [0.8, "card"]] },
  { b: 243, kind: "draw", note: "Archive: Raúl Roa, 1961; host", draw: roa, sfx: [[0.02, "archive"]] },
  { b: 244, kind: "draw", note: "Castro speaks to a crowd in Havana; AN INVASION IS COMING / A SOCIALIST REVOLUTION", draw: funeral, sfx: [[0.55, "card"], [0.9, "card"]] },
  { b: 246, kind: "draw", note: "The 1961 file, box three gets a stamp: IN HOURS; host", draw: box3, sfx: [[0.65, "stamp"]] },
  { b: 247, kind: "draw", note: "Two B-26s: a metal nose in Miami, a clear nose in Cuba; WRONG MODEL", draw: noses, sfx: [[0.3, "card"], [0.6, "card"], [0.85, "stamp"]] },
  { b: 251, kind: "draw", note: "Stevenson hangs his head at the UN, the picture hangs crooked; HUMILIATED", draw: humiliated, sfx: [[0.3, "card"], [0.92, "card"]] },
  { b: 253, kind: "draw", note: "A list from the CIA's own records: planning, training, money, ships, planes, all American; host", draw: allAmerican, sfx: [[0.45, "pin"], [0.55, "pin"], [0.65, "pin"], [0.75, "pin"], [0.88, "pin"]] },
];
