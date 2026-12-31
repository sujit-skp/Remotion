// Chapter 13 "The Plan on the Desk" (27:19–30:22, b337–b376).
import type { Ctx, LL, Shot } from "../../../kit/film";
import { FI, GOLD, PL, SAT, SU, city, name, reg } from "../kit";
import { Balance, Big, Cabinet, Chip, Commission, Country, F, Fence, Fields, Flag, Frame, Helsinki, INK, Letter, NUM, Narrator, P, Panel, Photo, Pres, Reading, S, SecretFile, Stage, Stamp, TITLE, Tag, Talk, lerp, osc, popIn, ramp, wf } from "../draw";

const fifty = (c: Ctx) => {
  const y = Math.round(lerp(1944, 1994, ramp(c.abs, wf(337, "fifty") - 0.1, 2.6)));
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[960, 600]} over={<Tag x={960} y={1010} text="ALMOST NOBODY KNEW" o={ramp(c.abs, wf(337, "nobody") - 0.4)} size={42} />}>
      <Reading front={<SecretFile x={740} y={300} s={0.72} rot={2} title={["FINLAND"]} year="1944" />}>{null}</Reading><g stroke="#e8eef4" strokeWidth={3} fill="none" opacity={0.75 * ramp(c.abs, c.from + 1, 2)}><path d="M 742 320 Q 820 360 840 450 M 742 320 Q 860 330 960 306 M 760 380 Q 812 372 850 316 M 776 430 Q 850 410 912 312" /></g>
      <g transform="translate(430 230)"><rect x={-190} y={-94} width={380} height={170} rx={18} fill={P.cream} stroke="#1d1712" strokeWidth={6} /><text y={46} textAnchor="middle" fontFamily={NUM} fontWeight={700} fontSize={128} fill="#b8332a">{y}</text></g>
    </Stage>
  );
};
const rieber = (c: Ctx) => {
  const o = ramp(c.abs, wf(338, "read") - 0.3, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[960, 620]} over={<Tag x={960} y={82} text="ALFRED RIEBER, HISTORIAN" o={ramp(c.abs, wf(338, "Alfred") - 0.2)} size={44} />}>
      <Reading front={<g><g transform={`translate(${lerp(0, 70, o)} 0)`}><SecretFile x={1130} y={500} s={0.48} rot={4} title={["FINLAND"]} year="1944" /></g>{o > 0 && <path d="M 880 850 l 230 -10 l 14 36 l -238 10 Z" fill="#fdf6e2" stroke="#1d1712" strokeWidth={4} opacity={o} />}</g>}><F k="rieber" x={800} y={1020} s={1.46} holdR={o > 0.5 ? "papers" : "none"} rightArm={osc(c.sec, 1.4, 56, 88)} nod={osc(c.sec, 2, 0, 9)} mood={o > 0.5 ? "surprised" : "calm"} /></Reading>
    </Stage>
  );
};
// marshals of 1943–44 wear shoulder boards again
const B = "#e3b54a";
const commission = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Chip text="MOSCOW · 1943" o={ramp(c.abs, wf(339, "1943") - 0.2)} /><Tag x={1120} y={82} text="HOW SHOULD THEY SURRENDER?" o={ramp(c.abs, wf(339, "how") - 0.2)} size={42} /></>}>
    <Talk front={<g>{[["ROMANIA", 480], ["HUNGARY", 900], ["FINLAND", 1320]].map(([t, x], i) => { const k = popIn(c.abs, wf(339, "allies") - 0.5 + i * 0.22); return k <= 0 ? null : <g key={t} transform={`translate(${x} 860) scale(${k})`}><path d="M -150 -40 H -50 L -34 -62 H 150 V 0 Z" fill="#b8925a" {...S} /><rect x={-150} y={-44} width={300} height={84} rx={6} fill="#c9a368" {...S} /><text y={12} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={31} fill={INK}>{t}</text></g>; })}</g>}>
      <F k="shaposhnikov" boards={B} x={420} y={1010} s={1.4} rightArm={osc(c.sec, 1.5, 54, 76)} /><F k="stalin" x={960} y={1010} s={1.48} rightArm={osc(c.sec, 1.2, 60, 96)} mood="stern" /><F k="voroshilov" boards={B} x={1500} y={1010} s={1.44} facing={-1} rightArm={osc(c.sec, 1.7, 40, 70)} mood="calm" nod={osc(c.sec, 1.7, 0, 9)} />
    </Talk>
  </Stage>
);
const chairman = (c: Ctx) => <Photo c={c} n="voroshilov.jpg" cap="THE CHAIRMAN: KLIMENT VOROSHILOV" sub="the one who shouted back" w={680} h={850} x={760} focus={[0.5, 0.25]} zoom={1.08} mood="surprised" />;
const next = (c: Ctx) => {
  const k = ramp(c.abs, wf(341, "came") - 0.4, 0.7), b = Math.max(0, Math.sin(c.sec * 5.2)) ** 6;
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[960, 680]} over={<><Chip text="JUNE 1944" o={ramp(c.abs, wf(341, "June") - 0.2)} /><Tag x={1110} y={82} text="NEXT ON THE LIST: FINLAND" o={ramp(c.abs, wf(341, "came") - 0.1)} size={42} /></>}>
      <Talk night map front={<g><g opacity={1 - k}><SecretFile x={830} y={520} s={0.5} rot={-3} title={["ROMANIA"]} year="1944" /></g><g transform={`translate(0 ${lerp(-420, 0, k)})`} opacity={Math.min(1, k * 2)}><SecretFile x={830} y={520} s={0.5} rot={2} title={["FINLAND"]} year="1944" /></g></g>}>
        <F k="voroshilov" boards={B} x={440} y={1010} s={1.42} rightArm={lerp(40, 88, k)} mood="stern" /><F k="shaposhnikov" boards={B} x={1450} y={1010} s={1.42} facing={-1} rightArm={osc(c.sec, 1.6, 50, 70)} />
      </Talk><rect x={-60} y={-60} width={2040} height={1200} fill="#ffcf7a" opacity={0.1 * b} />
    </Stage>
  );
};
const prisoners = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[1100, 600]} over={<Tag x={960} y={82} text="MAKE THE WHOLE ARMY PRISONERS" o={ramp(c.abs, wf(342, "whole") - 0.3)} size={44} />}>
    <Panel c="#3f7a62" c2="#4b8a70" dado="#8a4f2c" floor="#7a3a2a" />
    <Frame x={1250} y={490} w={1060} id="f13p" k={popIn(c.abs, wf(342, "make") - 0.3)} cap="THE PROPOSAL"><Country t="summer" id="f13c" sec={c.sec} />{Array.from({ length: 6 }, (_, i) => <F key={i} k={i % 2 ? "reservist" : "fin"} x={190 + i * 310} y={1040} s={1.36} holdR="none" rightArm={osc(c.sec, 2, 12, 24, i)} mood="worried" nod={8} />)}<Fence y={1070} h={420} /></Frame>
    <F k="shaposhnikov" boards={B} x={360} y={1056} s={1.5} rightArm={osc(c.sec, 1.3, 78, 98)} holdR="scroll" mood="stern" />
  </Stage>
);
const toofar = (c: Ctx) => {
  const a = popIn(c.abs, wf(343, "days") - 0.4), b = popIn(c.abs, wf(343, "still") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={82} text="VOROSHILOV: THIS GOES TOO FAR" o={ramp(c.abs, wf(343, "far") - 0.4)} size={42} />}>
      <Panel c="#3f7a62" c2="#4b8a70" dado="#8a4f2c" floor="#7a3a2a" />
      <Frame x={480} y={400} w={700} id="f13a" k={a} rot={-1.5} cap="UNDER THE TSAR"><Country t="autumn" id="f13d" sec={c.sec} /><Flag x={1500} y={960} k="ruE" h={210} pole={820} sec={c.sec} /><F k="farmer" x={560} y={1050} s={1.7} hat="fur" hatColor="#6a5a42" holdR="none" rightArm={osc(c.sec, 0.5, 118, 150)} mood="angry" /><F k="mother" x={1080} y={1050} s={1.62} holdR="none" rightArm={osc(c.sec, 0.6, 110, 140, 1)} mood="angry" /></Frame>
      {b < 1 && <g opacity={1 - Math.min(1, b)}><Frame x={1440} y={400} w={700} id="f13q" rot={1.5} cap="THE PROPOSAL"><Country t="summer" id="f13r" sec={c.sec} />{[430, 960, 1490].map((x, i) => <F key={x} k={i === 1 ? "reservist" : "fin"} x={x} y={1040} s={1.6} holdR="none" rightArm={16} mood="worried" nod={8} />)}<Fence y={1070} h={420} /></Frame><Stamp x={1440} y={400} t="TOO FAR" k={ramp(c.abs, wf(343, "far") - 0.1, 0.25)} size={84} /></g>}
      <Frame x={1440} y={400} w={700} id="f13b" k={b} rot={1.5} cap="AND STILL"><Country t="summer" id="f13e" sec={c.sec} />{[430, 960, 1490].map((x, i) => <F key={x} k={i === 1 ? "reservist" : "fin"} x={x} y={1050} s={1.66} holdR="none" rightArm={osc(c.sec, 0.5, 116, 150, i)} mood="angry" />)}</Frame>
      <F k="voroshilov" boards={B} x={960} y={1060} s={1.24} rightArm={osc(c.sec, 0.9, 60, 104)} leftArm={b > 0 ? 30 : 60} mood="worried" />
    </Stage>
  );
};
const agreed = (c: Ctx) => {
  const k = ramp(c.abs, wf(345, "occupied") - 0.25, 0.25);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={82} text="BUT THEY ALL AGREED ON ONE THING" o={ramp(c.abs, wf(345, "agreed") - 0.2)} size={42} />}>
      <Talk map={false} front={<g><SecretFile x={790} y={470} s={0.54} rot={0} title={["PART OF", "FINLAND"]} year="1944" stamp="OCCUPY" k={k} /></g>}><F k="voroshilov" boards={B} x={470} y={1010} s={1.44} rightArm={osc(c.sec, 1, 74, 96)} mood="stern" nod={osc(c.sec, 1, 0, 10)} /><F k="shaposhnikov" boards={B} x={1470} y={1010} s={1.44} facing={-1} rightArm={osc(c.sec, 1.2, 60, 80)} mood="calm" nod={osc(c.sec, 1.2, 0, 10, 1)} /></Talk>
    </Stage>
  );
};
const molotov = (c: Ctx) => {
  const k = popIn(c.abs, wf(346, "wrote") - 0.3), t = ramp(c.abs, wf(347, "cities") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<><Chip text="JULY 1944" o={ramp(c.abs, wf(346, "July") - 0.2)} /><Tag x={1250} y={82} text="THE CITIES: UP TO THE ARMY" o={t} size={42} /></>}>
      <Talk map={false}><F k="molotov" x={560} y={1010} s={1.5} rightArm={osc(c.sec, 1.5, 64, 88)} nod={osc(c.sec, 1.8, 0, 8)} /></Talk>
      {k > 0 && <g transform={`translate(1260 480) scale(${1.4 * k})`}><Letter x={0} y={0} from="TO MOLOTOV, IN SHORT" lines={["We still want", "the main", "strategic points."]} rot={3} /></g>}
    </Stage>
  );
};
const blackwhite = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 560]} over={<Tag x={960} y={1026} text="THE PLAN: SOVIET SOLDIERS IN HELSINKI" o={ramp(c.abs, wf(348, "real") - 0.2)} size={42} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#4a3426" /><Frame x={960} y={496} w={1560} id="f13w" grey><Helsinki sec={c.sec} />{[0, 1, 2, 3, 4, 5].map((i) => <F key={i} k={i % 2 ? "gunner44" : "red44"} holdR="smg" x={-340 + i * 330 + 62 * c.sec} y={1040 + (i % 2) * 10} s={1.36} walk={c.sec * 7.5 + i} mood="stern" />)}</Frame>
  </Stage>
);
const crossed = (c: Ctx) => {
  const k = ramp(c.abs, wf(349, "crossed") - 0.25, 0.5), k2 = ramp(c.abs, wf(349, "crossed") + 0.25, 0.4);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[960, 640]} over={<Tag x={960} y={82} text={c.abs > wf(349, "occupation") - 0.3 ? "NO OCCUPATION" : "STALIN AND MOLOTOV"} o={ramp(c.abs, wf(349, "Stalin") - 0.2)} size={50} />}>
      <Talk map={false} front={<g><SecretFile x={760} y={330} s={0.7} rot={0} title={["OCCUPY", "HELSINKI"]} year="1944" /><g stroke="#c8262c" strokeWidth={26} fill="none" strokeLinecap="round"><path d="M 800 400 L 1170 820" strokeDasharray={600} strokeDashoffset={600 * (1 - k)} /><path d="M 1170 400 L 800 820" strokeDasharray={600} strokeDashoffset={600 * (1 - k2)} opacity={k2 > 0 ? 1 : 0} /></g></g>}>
        <F k="stalin" x={500} y={1010} s={1.52} holdR="pen" rightArm={k > 0 && k2 < 1 ? osc(c.sec, 0.4, 82, 110) : 70} mood="stern" /><F k="molotov" x={1470} y={1010} s={1.46} facing={-1} rightArm={osc(c.sec, 1.4, 50, 70)} nod={osc(c.sec, 1.4, 0, 9)} />
      </Talk>
    </Stage>
  );
};
const why = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[900, 620]} over={<Big c={c} x={1420} y={330} at={wf(350, "Why") - 0.15} text="WHY?" size={190} />}>
    <Reading front={<g><path d="M 820 850 l 200 -8 l 14 36 l -206 8 Z M 1080 846 l 190 6 l -4 36 l -196 -8 Z" fill="#fdf6e2" {...S} strokeWidth={4} /></g>}><F k="rieber" x={760} y={1020} s={1.5} holdR="papers" rightArm={osc(c.sec, 1, 52, 92)} nod={osc(c.sec, 1, -4, 12)} mood="surprised" look={1} /></Reading>
  </Stage>
);
const weigh = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={960} y={82} text="FOUR THINGS ON THE SCALE" o={ramp(c.abs, wf(354, "four") - 0.2)} size={46} /><Narrator c={c} mood="smug" scale={0.62} point={70} x={1780} /></>}>
    <Panel c="#2f4a7a" c2="#37558a" dado="#26406a" floor="#a8693c" /><Balance n={0} />
  </Stage>
);
const farms = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 680]} over={<><Chip text="2 · THE WINTER OF 1940" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1330} y={82} text={c.abs > wf(357, "fight") - 0.3 ? "A FIGHT FOR EVERY FARM" : "TIRED, BUT STILL STANDING"} o={ramp(c.abs, wf(357, "tired") - 0.2)} size={42} /></>}>
    <Fields sec={c.sec} quiet /><g transform="translate(1040 830)" {...S}><rect x={-190} y={-190} width={380} height={190} fill="#c8322c" />{[1, 2, 3].map((i) => <path key={i} d={`M -190 ${-i * 47} H 190`} strokeWidth={3} stroke="#8a1f1c" />)}<path d="M -224 -186 L 0 -310 L 224 -186 Z" fill="#4a4f5a" /><rect x={-34} y={-120} width={68} height={120} fill="#fdf6e2" />{[-140, 78].map((q) => <rect key={q} x={q} y={-136} width={62} height={62} fill="#bfe6f5" />)}<rect x={90} y={-330} width={40} height={90} fill="#8a4a3a" /></g>
    <F k="fin" x={300} y={1060} s={1.44} lean={osc(c.sec, 2.2, 4, 11)} mood="worried" nod={8} /><F k="reservist" x={700} y={1062} s={1.42} lean={osc(c.sec, 2.6, 0, 6, 1)} mood="stern" rightArm={24} /><F k="fin" x={1350} y={1060} s={1.42} pose="kneel" rightArm={30} mood="stern" /><F k="farmer" x={1650} y={1060} s={1.4} facing={-1} rightArm={osc(c.sec, 1.6, 30, 56)} mood="stern" />
  </Stage>
);
const rentola = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[1000, 560]} over={<><Tag x={1010} y={1010} text={c.abs > wf(358, "memory") - 0.6 ? "THE MEMORY OF 1940 COUNTED" : "KIMMO RENTOLA, HISTORIAN"} o={ramp(c.abs, wf(358, "Kimmo") - 0.2)} size={42} /><Narrator c={c} mood="smug" scale={0.66} side="l" x={260} point={74} /></>}>
    <Panel c="#6a4a7a" c2="#76558a" dado="#4f3560" floor="#a8693c" /><g transform={`translate(1010 500) rotate(${osc(c.sec, 5, -3, -1)}) scale(${popIn(c.abs, c.from + 0.25)})`} {...S}><rect x={-270} y={-370} width={600} height={760} rx={8} fill="#000" opacity={0.22} stroke="none" /><path d="M -290 -380 H 260 L 300 -350 V 390 H -250 L -290 360 Z" fill="#fdf6e2" /><rect x={-290} y={-380} width={550} height={740} rx={6} fill="#26508f" /><path d="M -250 -380 V 360" strokeWidth={4} stroke="#16325e" /><rect x={-210} y={-320} width={430} height={420} rx={6} fill="#fdf6e2" />
      {["HOW", "FINLAND", "SURVIVED", "STALIN"].map((t, i) => <text key={t} x={5} y={-236 + i * 92} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={i === 0 ? 56 : 74} fill={i === 3 ? "#c8262c" : INK} stroke="none">{t}</text>)}<text x={5} y={210} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill="#fdf6e2" stroke="none">KIMMO RENTOLA</text></g>
  </Stage>
);
const charge = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<><Chip text="4 · A GOVERNMENT" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1290} y={82} text="STILL IN CHARGE OF ITS COUNTRY" o={ramp(c.abs, wf(360, "still") - 0.2)} size={42} /></>}>
    <Pres front={<path d="M 1000 850 l 190 -10 l 14 36 l -198 10 Z" fill="#fdf6e2" {...S} strokeWidth={4} />}><F k="mannerheim" x={930} y={1024} s={1.44} holdR="pen" rightArm={osc(c.sec, 0.5, 44, 58)} mood="stern" nod={osc(c.sec, 2, 2, 8)} /></Pres><F k="tanner" x={1640} y={1056} s={1.4} facing={-1} coat="#4a5a6a" beard="none" rightArm={osc(c.sec, 1.5, 56, 80)} mood="stern" />
  </Stage>
);
const chosen = (c: Ctx) => {
  const f = ramp(c.abs, wf(361, "fell") - 0.3, 0.8), p = ramp(c.abs, wf(361, "choose") - 0.3, 1);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Chip text="ROMANIA, BULGARIA" o={ramp(c.abs, wf(361, "Romania") - 0.2)} /><Tag x={1290} y={82} text={p > 0.2 ? "NEW LEADERS, CHOSEN" : "THE OLD LEADERS FALL"} o={ramp(c.abs, wf(361, "old") - 0.2)} size={42} /></>}>
      <Cabinet c="#6a5a4a" c2="#766656" dado="#4a3a2e">{f < 1 && [600, 980].map((x, i) => <g key={x} transform={`translate(0 ${560 * f}) rotate(${(i ? 40 : -40) * f} ${x} 900)`}><F k="balt" x={x} y={1015} s={1.36} coat={i ? "#5a4a3a" : "#3a3f5a"} holdR="none" beard={i ? "moustache" : "none"} rightArm={30 + 90 * f} mood="surprised" /></g>)}
        {p > 0 && [600, 980].map((x, i) => <F key={x} k="communist" x={x} y={1015 + 340 * (1 - p)} s={1.36} facing={i ? -1 : 1} holdR="none" rightArm={osc(c.sec, 1.4, 40, 80, i)} mood="smug" />)}</Cabinet>
      <F k="red44" x={170} y={1060} s={1.4} mood="stern" nod={osc(c.sec, 2, 0, 5)} /><F k="red44" x={1760} y={1060} s={1.4} facing={-1} mood="stern" nod={osc(c.sec, 2, 0, 5, 1)} /><F k="official" x={1380} y={1056} s={1.3} facing={-1} rightArm={osc(c.sec, 0.8, 76, 100)} mood="smug" />
    </Stage>
  );
};
const signed = (c: Ctx) => {
  const w = ramp(c.abs, c.from + 0.1, 1.6), k = c.abs > wf(362, "signed") - 0.4;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={82} text="THE SAME PEOPLE SIGN THE PEACE" o={ramp(c.abs, wf(362, "same") - 0.2)} size={42} />}>
      <Talk front={<path d="M 760 850 l 260 -8 l 12 40 l -268 8 Z" fill="#fdf6e2" {...S} strokeWidth={4} />}><F k="tanner" x={lerp(-160, 330, w)} y={1010} s={1.38} coat="#4a5a6a" beard="none" walk={w < 1 ? c.sec * 9 : undefined} rightArm={40} mood="stern" /><F k="fin" hat="none" hair="western" hairColor="#8a7f72" boards={B} x={lerp(140, 690, w)} y={1010} s={1.44} holdR={k ? "pen" : "none"} walk={w < 1 ? c.sec * 9 : undefined} rightArm={k ? osc(c.sec, 0.45, 48, 62) : 30} nod={k ? 12 : 0} /><F k="zhdanov44" x={1450} y={1010} s={1.4} facing={-1} rightArm={osc(c.sec, 1.4, 60, 84)} mood="smug" /></Talk>
    </Stage>
  );
};
const tipped = (c: Ctx) => {
  const n = Math.min(4, Math.max(0, (c.abs - c.from - 0.15) / 0.42));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={82} text="NO NEED TO REPLACE IT" o={ramp(c.abs, wf(363, "don't") - 0.3)} size={46} />}>
      <Panel c="#2f4a7a" c2="#37558a" dado="#26406a" floor="#a8693c" /><Balance n={n} /><F k="stalin" x={160} y={1060} s={1.2} rightArm={osc(c.sec, 1.8, 90, 112)} mood="sly" />
    </Stage>
  );
};
const bill = (c: Ctx) => {
  const k = ramp(c.abs, wf(364, "bill") - 0.4, 2.4), h = lerp(120, 700, k);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<Chip text="SEPTEMBER 1944" o={ramp(c.abs, wf(365, "September") - 0.2)} />}>
      <Panel c="#2f5a7a" c2="#39688a" dado="#6a4228" floor="#8a4a3a" /><F k="stalin" x={440} y={1056} s={1.54} rightArm={96} mood="smug" /><F k="mannerheim" x={1520} y={1056} s={1.44} facing={-1} rightArm={osc(c.sec, 1.4, 40, 66)} mood="surprised" nod={osc(c.sec, 2, 0, 12)} />
      <g transform="translate(960 230)" {...S}><path d={`M -230 0 H 230 V ${h} q -23 26 -46 0 t -46 0 t -46 0 t -46 0 t -46 0 t -46 0 t -46 0 t -46 0 t -46 0 t -46 0 Z`} fill="#fdf6e2" /><rect x={-260} y={-30} width={520} height={60} rx={28} fill="#c98f52" /><clipPath id="f13bill"><rect x={-230} y={20} width={460} height={Math.max(1, h - 40)} /></clipPath><g clipPath="url(#f13bill)" stroke="none"><text y={116} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={62} fill="#c8262c">THE BILL</text>{["LAND", "MONEY", "A WAR IN LAPLAND", "A NAVAL BASE"].map((t, i) => <g key={t}><text y={218 + i * 104} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={INK}>{t}</text><path d={`M -180 ${244 + i * 104} H 180`} stroke="#b8a888" strokeWidth={4} /></g>)}</g></g>
    </Stage>
  );
};
const lapland = (c: Ctx) => <Photo c={c} n="rovaniemi.jpg" cap="ROVANIEMI, THE CAPITAL OF LAPLAND, 1944" sub="after the German army left" w={960} h={840} x={960} focus={[0.5, 0.5]} zoom={1.1} host={false} />;

const checkers = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Tag x={960} y={82} text={c.abs > wf(371, "promised") - 0.5 ? "TO CHECK THE PROMISES" : "NO RED ARMY IN THE CAPITAL"} o={ramp(c.abs, wf(370, "no") - 0.2)} size={44} /><Big c={c} x={960} y={262} at={wf(371, "two") - 0.2} text="200" sub="OFFICIALS, ABOUT" size={122} /></>}>
    <Commission sec={c.sec} />{[0, 1, 2, 3].map((i) => <F key={i} k="official" coat={["#5a5648", "#4a5648", "#5a4a44", "#4a4a5a"][i]} x={Math.min(300 + i * 330, -760 + i * 330 + 230 * c.sec)} y={1052 + (i % 2) * 10} s={1.12} walk={c.sec < 4.6 ? c.sec * 8 + i : undefined} rightArm={osc(c.sec, 1.1, 52, 78, i)} nod={osc(c.sec, 1.4, 0, 9, i)} mood={i % 2 ? "stern" : "calm"} />)}
  </Stage>
);
const guess = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.08} focus={[1100, 620]} over={<Tag x={960} y={82} text="YOU HAVE MET HIM" o={ramp(c.abs, wf(372, "met") - 0.4)} size={48} />}>
    <Panel c="#8a3a3a" c2="#9a4646" dado="#5a2a24" floor="#8a5a3a" /><F k="stalin" x={520} y={1056} s={1.5} rightArm={osc(c.sec, 1.4, 86, 104)} mood="sly" /><path d="M 1090 940 V 330 Q 1090 170 1320 170 Q 1550 170 1550 330 V 940 Z" fill="#f7d98a" {...S} /><g style={{ filter: "brightness(0)" }}><F k="zhdanov44" x={1320} y={1000} s={1.44} rightArm={30} /></g><text x={1320} y={790} textAnchor="middle" fontFamily={NUM} fontWeight={700} fontSize={230} fill="#f7d98a">?</text>
  </Stage>
);

const A = (pts: number[][]) => pts as LL[];
export const c13: Shot[] = [
  { b: 337, kind: "draw", note: "Moscow archive: the file gathers cobwebs for fifty years", draw: fifty },
  { b: 338, kind: "draw", note: "Alfred Rieber opens the file", draw: rieber, sfx: [[0.7, "paper"]] },
  { b: 339, kind: "draw", note: "Moscow 1943: how should Hitler's allies surrender? Three folders on the table", draw: commission, sfx: [[0.55, "paper"]] },
  { b: 340, kind: "draw", note: "Archive photo: Voroshilov, the chairman; host", draw: chairman, sfx: [[0.02, "archive"]] },
  { b: 341, kind: "draw", note: "June 1944: the Finland file slides in front of the marshals", draw: next, sfx: [[0.35, "boom"], [0.7, "paper"]] },
  { b: 342, kind: "draw", note: "Shaposhnikov's proposal: the whole Finnish army behind wire", draw: prisoners, sfx: [[0.35, "card"]] },
  { b: 343, kind: "draw", note: "Voroshilov objects: angry Finns under the tsar, angry Finns now", draw: toofar, sfx: [[0.5, "card"], [0.85, "card"]] },
  { b: 344, kind: "close", note: "Host close-up: HE HAD LEARNED SOMETHING", heading: "HE HAD LEARNED SOMETHING", mood: "smug" },
  { b: 345, kind: "draw", note: "The marshals agree: occupy part of Finland", draw: agreed, sfx: [[0.85, "stamp"]] },
  {
    b: 346, kind: "map", map: "nord", note: "Map: the places they named: Helsinki, Turku, Tampere", c0: [25, 61.2], z0: 1.9, c1: [24.6, 61], z1: 2.1, date: "SUMMER 1944",
    layers: [reg("ussr40", SU), reg("fin40", FI), name([26.4, 62.2], "FINLAND", 60), ...(["helsinki", "turku", "tampere"] as const).map((k) => ({ pulse: PL[k], color: P.gold, t: wf(346, k) - 0.1 })), city("helsinki", "Helsinki", 22, -14, { t: wf(346, "Helsinki") - 0.2 }), city("turku", "Turku", -120, -14, { t: wf(346, "Turku") - 0.2 }), city("tampere", "Tampere", -160, -14, { t: wf(346, "Tampere") - 0.2 })],
  },
  { b: 346, w: 7, kind: "draw", note: "The letter to Molotov, July 1944, in short", draw: molotov, sfx: [[0.15, "paper"]] },
  { b: 348, kind: "draw", note: "The plan in black and white: Soviet soldiers march through Helsinki", draw: blackwhite },
  { b: 349, kind: "draw", note: "Stalin crosses out the plan", draw: crossed, sfx: [[0.3, "paper"]] },
  { b: 350, kind: "draw", note: "Rieber looks through the papers: WHY?", draw: why, sfx: [[0.04, "card"]] },
  { b: 352, kind: "card", note: "Host card: Rieber's sentence", host: "l", mood: "smug", body: { quote: "For reasons that the archives do not make clear.", who: "Alfred Rieber, Zhdanov in Finland" } },
  { b: 353, kind: "draw", note: "The scale: four things to weigh; host", draw: weigh },
  {
    b: 355, kind: "map", map: "pact", note: "Map: the road to Berlin does not go through Helsinki", c0: [22, 56.9], z0: 1, c1: [21.6, 56.9], z1: 1.07, date: "1 · THE MAP", tape: "BORDERS SIMPLIFIED",
    layers: [reg("ussr45", SU), reg("fin40", FI), ...["pol45", "csr", "hun"].map((r) => reg(r, SAT)), reg("egermany", "rgba(74,80,92,0.85)"), { arrow: A([[33, 55.2], [26, 53.8], [16, 52.7]]), color: "#ffd24a", w: 22, t: wf(355, "war") - 0.2, dur: 1.4 }, { pin: PL.berlin, title: "BERLIN", t: wf(355, "Germany") - 0.2 }, city("helsinki", "Helsinki", -150, -16, { t: wf(356, "Finland") - 0.2 }), { arrow: A([[31.4, 59.4], [28.6, 60.3], [26, 60.4]]), color: "#fff", w: 14, t: wf(356, "division") - 0.2, dur: 0.9 }, name([32, 61.5], "THE WRONG WAY", 52, { t: wf(356, "division", 1) - 0.2 })],
  },
  { b: 357, kind: "draw", note: "Tired Finns still stand in front of a red farmhouse", draw: farms },
  { b: 358, kind: "draw", note: "Kimmo Rentola's book, How Finland Survived Stalin; host", draw: rentola, sfx: [[0.05, "paper"]] },
  {
    b: 359, kind: "map", map: "nord", note: "Map: Sweden might turn to the West", c0: [22, 61.7], z0: 1.3, c1: [21.3, 61.6], z1: 1.4, date: "3 · THE NEIGHBORS",
    layers: [reg("ussr40", SU), reg("fin40", FI), reg("fin40", "rgba(200,38,44,0.62)", { t: wf(359, "crushed") - 0.2 }), reg("swe", "rgba(247,200,60,0.62)", { t: wf(359, "Sweden") - 0.3 }), name([15.6, 62.2], "SWEDEN", 58, { t: wf(359, "Sweden") - 0.1 }), name([26, 63.2], "FINLAND", 54), { arrow: A([[17, 60.6], [14.4, 59.9], [12, 59.7]]), color: "#8fd0ff", w: 18, t: wf(359, "run") - 0.2, dur: 1 }, name([14, 60.9], "TO THE WEST?", 50, { color: "#cfe9ff", t: wf(359, "West") - 0.2 })],
  },
  { b: 360, kind: "draw", note: "Mannerheim at the president's desk: a government in charge", draw: charge },
  { b: 361, kind: "draw", note: "Romania and Bulgaria: the old leaders fall, new ones are chosen", draw: chosen },
  { b: 362, kind: "draw", note: "Moscow: the Finns walk in and sign the peace themselves", draw: signed, sfx: [[0.75, "paper"]] },
  { b: 363, kind: "draw", note: "Four reasons tip the scale; Stalin watches", draw: tipped, sfx: [[0.05, "pin"], [0.15, "pin"], [0.25, "pin"], [0.35, "pin"]] },
  { b: 364, kind: "draw", note: "Stalin unrolls the bill", draw: bill, sfx: [[0.1, "paper"]] },
  {
    b: 366, kind: "map", map: "pact", note: "Map: what Finland lost in 1944", c0: [26, 64.9], z0: 1, c1: [27, 64.9], z1: 1.06, date: "SEPTEMBER 1944",
    layers: [reg("ussr45", SU), reg("fin44", FI), reg("ceded44", GOLD, { t: wf(366, "lost") - 0.3 }), city("viipuri", "Viipuri", 22, 44, { t: wf(366, "Viipuri") - 0.2 }), name([25.6, 63.6], "FINLAND", 54), name([38, 69.7], "THE ROAD TO THE ARCTIC", 46, { t: wf(366, "road") - 0.2 })],
  },
  { b: 367, kind: "card", note: "Host card: three hundred million dollars in goods", title: "THE BILL", host: "l", mood: "surprised", body: { num: "$300,000,000", caption: "to be paid in goods", still: true } },
  { b: 368, kind: "draw", note: "Archive photo: burned Rovaniemi, 1944", draw: lapland, sfx: [[0.02, "archive"]] },
  {
    b: 369, kind: "map", map: "gulf", note: "Map: the Soviet base at Porkkala, next door to Helsinki", c0: [24.7, 60.12], z0: 2.7, c1: [24.7, 60.1], z1: 3.1, date: "SEPTEMBER 1944",
    layers: [reg("fin44", "rgba(63,138,224,0.5)"), reg("porkkala", "rgba(214,38,44,0.8)", { t: wf(369, "base") - 0.3 }), city("helsinki", "Helsinki", 18, -14), name([24.2, 59.88], "SOVIET BASE", 54, { color: "#ffd9d0", t: wf(369, "Porkkala") - 0.2 }), { line: A([[24.42, 60.07], [24.94, 60.17]]), color: "#ffd24a", w: 9, t: wf(369, "less") - 0.2, dur: 0.8 }, name([25.08, 59.98], "LESS THAN 20 MILES", 50, { color: P.goldLight, t: wf(369, "twenty") - 0.3 })],
  },
  { b: 370, kind: "draw", note: "Helsinki: no Red Army, about 200 officials with clipboards", draw: checkers, sfx: [[0.4, "card"]] },
  { b: 372, kind: "draw", note: "Stalin points at a dark figure in a doorway: you have met him", draw: guess },
];
