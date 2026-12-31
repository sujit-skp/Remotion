// Chapter 12 "A Letter to Hitler" (23:57–27:19, b295–b339).
import type { Ctx, LL, Shot } from "../../../kit/film";
import { PL, SAT, SU, city, name, reg, sreg } from "../kit";
import { Big, Bomber, Chip, Decoy, Door, DoorHall, F, Fields, Gun, Helsinki, INK, Letter, Narrator, P, Panel, Parliament, Photo, Pics, Pres, PriceTag, S, SecretFile, Sky, Snap, Stage, TITLE, Tag, Tank, lerp, osc, popIn, ramp, wf } from "../draw";

const nights = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<><Chip text="HELSINKI · FEBRUARY 1944" o={ramp(c.abs, wf(296, "February") - 0.2)} /><Tag x={1330} y={82} text="THREE NIGHTS" o={ramp(c.abs, wf(296, "three") - 0.2)} size={46} /></>}>
    <Helsinki sec={c.sec} snow /><rect x={-60} y={-60} width={2040} height={1200} fill="#0a1436" opacity={0.66} />{[[0, 210, 0.7], [420, 330, 0.55], [820, 190, 0.6], [1250, 300, 0.7], [1700, 220, 0.55]].map(([x, y, s], i) => <Bomber key={i} x={2050 + x - 260 * c.sec} y={y} s={s} night />)}
    {[420, 1500].map((x, i) => <path key={x} d={`M ${x} 880 L ${x - 260 + 180 * Math.sin(c.sec * 0.9 + i * 2)} -60 H ${x - 90 + 180 * Math.sin(c.sec * 0.9 + i * 2)} Z`} fill="#fff6c8" opacity={0.22} />)}<F k="fin" x={960} y={1056} s={1.36} holdR="none" glass="eyes" mood="worried" lean={osc(c.sec, 2, -5, 0)} />
  </Stage>
);
const fire44 = (c: Ctx) => <Photo c={c} n="helsinki_feb1944_fire.jpg" cap="HELSINKI, 7 FEBRUARY 1944" sub="color photograph" w={1060} h={800} x={620} focus={[0.6, 0.6]} zoom={1.1} host={false}><Big c={c} x={1530} y={350} at={wf(297, "two") - 0.2} text="2,000+" sub="PLANES COUNTED" size={130} /><Big c={c} x={1530} y={680} at={wf(297, "sixteen") - 0.2} text="16,000" sub="BOMBS, ABOUT" size={130} /></Photo>;
const decoy = (c: Ctx) => {
  const k = ramp(c.abs, wf(298, "big") - 0.3, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[820, 700]} over={<Tag x={960} y={82} text={c.abs > wf(298, "false") - 0.2 ? "FIRES AND FALSE SEARCHLIGHTS" : "PRACTICE MAKES PERFECT"} o={ramp(c.abs, wf(298, "practicing") - 0.3)} size={42} />}>
      <Decoy sec={c.sec} />{k < 1 && <rect x={-60} y={-60} width={1500} height={1260} fill="#0c1a42" opacity={0.85 * (1 - k)} />}{[0, 1, 2].map((i) => <Bomber key={i} x={-300 - i * 420 + 210 * Math.max(0, c.abs - wf(298, "pull") + 3.4)} y={180 + (i % 2) * 90} s={0.55} night flip />)}
      <F k="fin" x={1690} y={1060} s={1.34} facing={-1} holdR="torch" rightArm={osc(c.sec, 1.2, 80, 120)} mood="sly" /><F k="reservist" x={1440} y={1062} s={1.26} facing={-1} holdR="none" rightArm={osc(c.sec, 1.4, 40, 80)} mood="sly" />
    </Stage>
  );
};
const wiped = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[960, 600]} over={<Tag x={960} y={1010} text="AS PRINTED IN SWEDEN" o={ramp(c.abs, wf(300, "Sweden") - 0.2)} size={38} />}>
    <Panel c="#3f6a8a" c2="#4a7898" dado="#2f5068" floor="#a8693c" /><g transform={`translate(1130 470) rotate(-3) scale(${popIn(c.abs, c.from + 0.3)})`}><rect x={-392} y={-352} width={800} height={720} fill="#000" opacity={0.25} /><rect x={-400} y={-360} width={800} height={720} rx={6} fill="#fdf6e2" {...S} /><text y={-276} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>THE NEWS</text><path d="M -360 -250 H 360 M -360 -238 H 360" stroke={INK} strokeWidth={4} /><text y={-150} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={82} fill="#c8262c" opacity={ramp(c.abs, wf(300, "Helsinki") - 0.3)}>HELSINKI</text><text y={-58} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={82} fill="#c8262c" opacity={ramp(c.abs, wf(300, "wiped") - 0.2)}>WIPED OUT</text>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M -350 ${20 + i * 50} H -20 M 20 ${20 + i * 50} H ${i === 5 ? 200 : 350}`} stroke="#8a7a5a" strokeWidth={9} />)}</g>
    <F k="swede" x={420} y={1056} s={1.46} holdR="newspaper" rightArm={osc(c.sec, 1.2, 62, 84)} mood="surprised" />
  </Stage>
);
const standing = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<><Chip text="AUTUMN 1944" o={ramp(c.abs, wf(301, "When") - 0.1)} /><Tag x={1250} y={82} text="SO MANY BUILDINGS" o={ramp(c.abs, wf(301, "surprised") - 0.2)} size={44} /></>}>
    <Helsinki sec={c.sec} flag /><F k="official" x={Math.min(1010, 380 + 158 * c.sec)} y={1056} s={1.42} walk={c.sec < 4 ? c.sec * 8 : undefined} rightArm={c.sec < 4 ? 50 : osc(c.sec, 1.4, 90, 120)} mood={c.sec > 4 ? "surprised" : "smug"} /><F k="official" x={Math.min(330, -190 + 130 * c.sec)} y={1050} s={1.34} coat="#4a5648" walk={c.sec < 4 ? c.sec * 8 + 2 : undefined} mood={c.sec > 4 ? "surprised" : "calm"} rightArm={60} /><F k="fin" x={1500} y={1056} s={1.38} facing={-1} mood="sly" nod={osc(c.sec, 1.6, 0, 6)} />
  </Stage>
);
const newarmy = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 680]} over={<><Tag x={960} y={82} text="NOT THE ARMY OF 1939" o={ramp(c.abs, wf(304, "not") - 0.2)} size={48} /><Big c={c} x={960} y={270} at={wf(304, "three") - 0.2} text="3,000 GUNS" sub="ABOUT" size={110} /></>}>
    <Fields sec={c.sec} />{[0, 1, 2].map((i) => <Tank key={i} x={-300 + i * 620 + 60 * c.sec} y={850} s={0.86} heavy />)}{[0, 1].map((i) => <Gun key={i} x={300 + i * 900 + 26 * c.sec} y={905} s={0.62} />)}{[0, 1, 2, 3, 4, 5].map((i) => <F key={i} k={i % 3 === 1 ? "gunner44" : "red44"} x={-160 + i * 340 + 56 * c.sec} y={1060 + (i % 2) * 8} s={1.3} walk={c.sec * 7.5 + i} mood="stern" />)}
  </Stage>
);
const terms = (c: Ctx) => {
  const k = popIn(c.abs, wf(309, "answer") - 0.3), a = ramp(c.abs, wf(310, "surrender") - 0.3, 0.25);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<Tag x={700} y={82} text="WHAT ARE THE TERMS?" o={ramp(c.abs, wf(309, "asked") - 0.2)} size={42} />}>
      <Pres><F k="ryti" x={800} y={1022} s={1.44} holdR="none" rightArm={osc(c.sec, 1.4, 40, 80)} mood={a > 0.5 ? "surprised" : "worried"} /></Pres>
      {k > 0 && <g transform={`translate(1330 420) scale(${k * 1.24})`}><Letter x={0} y={0} from="THE ANSWER FROM MOSCOW" lines={["Surrender first.", "Terms afterwards."]} rot={3} /></g>}
    </Stage>
  );
};
const landing = (c: Ctx) => {
  const p = ramp(c.abs, c.from, 2.2), w = ramp(c.abs, c.from + 2.4, 1.6);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Chip text="HELSINKI · JUNE 22, 1944" o={ramp(c.abs, c.from + 0.2)} /><Tag x={1350} y={82} text="NOT INVITED" o={ramp(c.abs, wf(311, "without") - 0.2)} size={50} /></>}>
      <Sky id="f12a" a="#5cbcec" b="#fdf3cf" /><path d="M -60 760 Q 500 690 1000 750 Q 1500 690 1980 760 V 1200 H -60 Z" fill="#7cc05a" {...S} /><rect x={-60} y={880} width={2040} height={340} fill="#a8a498" {...S} /><path d="M -60 960 H 1980" stroke="#fff" strokeWidth={10} strokeDasharray="90 60" />
      <g transform={`translate(${lerp(2400, 1180, p)} ${lerp(330, 860, p)})`} {...S}><path d="M -330 -110 Q -320 -170 -210 -176 L 250 -170 L 330 -270 H 372 L 350 -120 Q 340 -60 250 -56 L -230 -50 Q -330 -56 -330 -110 Z" fill="#8a929c" /><path d="M -60 -70 H 130 L 210 14 H 60 Z" fill="#7a828c" />{[-200, -130, -60, 10, 80, 150].map((q) => <rect key={q} x={q} y={-146} width={38} height={34} rx={5} fill="#bfe6f5" strokeWidth={4} />)}<circle cx={-120} cy={-22} r={32} fill="#33353a" /><circle cx={260} cy={-22} r={20} fill="#33353a" /><path d="M -344 -166 V -50" strokeWidth={8} /></g>
      {w > 0 && <F k="ribbentrop" x={lerp(1000, 690, w)} y={1056} s={1.46} facing={-1} walk={w < 1 ? c.sec * 8 : undefined} rightArm={osc(c.sec, 1.4, 60, 84)} />}<F k="fin" x={210} y={1050} s={1.3} mood="surprised" rightArm={18} />
    </Stage>
  );
};
const ribb = (c: Ctx) => (
  <Pics c={c} title="THE MAN WHO GAVE FINLAND AWAY" host="grumpy" items={[
    { n: "ribbentrop.jpg", x: 420, y: 600, w: 580, h: 840, rot: -2, cap: "RIBBENTROP, 1938", at: c.from + 0.1, focus: "50% 15%" },
    { n: "pact_signing.jpg", x: 1130, y: 600, w: 700, h: 840, rot: 2, cap: "MOSCOW, 1939", at: wf(312, "Five") - 0.2, focus: "50% 75%" },
  ]} />
);
const Fausts: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...S}><rect x={-190} y={-130} width={380} height={130} rx={4} fill="#c98f52" />{[-120, -40, 40, 120].map((q, i) => <g key={q} transform={`translate(${q} -124) rotate(${-10 + i * 6})`}><rect x={-11} y={-190} width={22} height={200} fill="#8a9a6a" /><path d="M -11 -190 Q -48 -214 -40 -262 Q 0 -322 40 -262 Q 48 -214 11 -190 Z" fill="#8a9a6a" /></g>)}<path d="M -190 -130 H 190 V 0 H -190 Z" fill="#c98f52" /><path d="M -190 -66 H 190" strokeWidth={4} /></g>;
const offer = (c: Ctx) => {
  const w = c.abs > wf(314, "writing") - 0.6;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={82} text={w ? "IN WRITING, PLEASE" : "ANTI-TANK WEAPONS"} o={ramp(c.abs, wf(313, "weapons") - 0.5)} size={46} />}>
      <Panel c="#2f5a7a" c2="#39688a" dado="#6a4228" floor="#8a4a3a" /><Fausts x={960} y={1050} s={1.25} /><F k="ribbentrop" x={470} y={1056} s={1.5} rightArm={w ? osc(c.sec, 0.9, 90, 116) : osc(c.sec, 1.4, 62, 86)} holdR={w ? "papers" : "none"} /><F k="ryti" x={1480} y={1056} s={1.42} facing={-1} holdR="none" rightArm={osc(c.sec, 1.6, 30, 56)} mood="worried" />
    </Stage>
  );
};
const price = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[1200, 600]} over={<><Tag x={1290} y={300} text="NO PEACE WITH MOSCOW" o={ramp(c.abs, wf(315, "No") - 0.1)} size={46} /><Tag x={1290} y={400} text="UNLESS BERLIN AGREES" o={ramp(c.abs, wf(315, "unless") - 0.1)} size={46} /></>}>
    <Panel c="#4a4438" c2="#565040" dado="#332e26" floor="#5a4a3a" /><F k="ribbentrop" x={560} y={1056} s={1.56} holdR="none" rightArm={88} /><g transform={`rotate(${osc(c.sec, 1.8, -5, 5)} 760 640)`}><PriceTag x={762} y={650} s={1.35} t="PROMISE" /></g>
  </Stage>
);
const trap = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[900, 700]} over={<Tag x={960} y={82} text="IT WAS A TRAP. BUT…" o={ramp(c.abs, wf(316, "trap") - 0.2)} size={50} />}>
    <Fields sec={c.sec} /><Tank x={1980 - 74 * c.sec} y={905} s={0.95} heavy flip /><Tank x={2460 - 74 * c.sec} y={880} s={0.8} heavy flip />
    <g transform="translate(980 1050)" {...S}><path d="M -330 0 L -290 -46 H 330 L 370 0 Z" fill="#c98f52" /><path d="M -240 -46 Q -250 -240 -60 -300" fill="none" strokeWidth={14} stroke="#8a929c" /><path d="M -240 -46 L 100 -60" strokeWidth={8} stroke="#8a929c" /><circle cx={-240} cy={-52} r={24} fill="#8a929c" /><Fausts x={150} y={-46} s={0.52} /></g><F k="fin" x={360} y={1060} s={1.42} holdR="none" rightArm={osc(c.sec, 1, 74, 92)} lean={10} mood="worried" />
  </Stage>
);
const notasked = (c: Ctx) => <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<Tag x={960} y={1010} text="PARLIAMENT WAS NOT ASKED" o={ramp(c.abs, wf(317, "Parliament") - 0.1)} size={46} />}><Parliament sec={c.sec} /><F k="ryti" x={520 + 40 * c.sec} y={1040} s={1.34} holdR="papers" rightArm={40} walk={c.sec * 6} mood="sly" look={1} /><F k="editor" x={1420} y={1046} s={1.3} facing={-1} mood="surprised" rightArm={osc(c.sec, 1, 50, 80)} /></Stage>;
const writes = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<Snap n="ryti.jpg" ar={1920 / 2409} x={330} y={470} w={440} h={580} cx={0.5} cy={0.25} rot={-2} cap="PRESIDENT RISTO RYTI" k={popIn(c.abs, wf(318, "Risto") - 0.4)} />}>
    <Pres noflag front={<path d="M 1010 850 l 190 -10 l 14 36 l -198 10 Z" fill="#fdf6e2" {...S} strokeWidth={4} />}><F k="ryti" x={940} y={1025} s={1.5} rightArm={osc(c.sec, 0.5, 44, 58)} nod={osc(c.sec, 2, 4, 10)} /></Pres>
    <g transform={`translate(1450 400) scale(${1.1 * popIn(c.abs, wf(319, "As") - 0.3)})`}><Letter x={0} y={0} from="TO HITLER, IN SHORT" lines={["While he is president:", "no separate peace"]} rot={3} /></g>
  </Stage>
);
const he = (c: Ctx) => {
  const k = ramp(c.abs, wf(322, "word") - 0.1, 0.5);
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[860, 540]} over={<Narrator c={c} mood={k > 0.4 ? "smug" : "surprised"} scale={0.62} point={76} />}>
      <Panel c="#3f6a8a" c2="#4a7898" dado="#2f5068" floor="#a8693c" /><g transform="translate(860 540) rotate(-1.5)"><rect x={-670} y={-300} width={1360} height={640} fill="#000" opacity={0.25} /><rect x={-690} y={-320} width={1360} height={640} rx={8} fill="#fdf6e2" {...S} /><text y={-236} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill="#8a6a3a">THE PROMISE, IN SHORT</text>
        <g fontFamily={TITLE} fontWeight={900} fontSize={96} fill={INK}><text x={-610} y={-70}>AS LONG AS</text><text x={106} y={-70} fill={k > 0.4 ? "#c8262c" : INK}>HE</text><text x={-610} y={76}>IS PRESIDENT,</text><text x={-610} y={222}>NO SEPARATE PEACE.</text></g>
        <path transform="translate(-70 0)" d="M 150 -108 Q 160 -186 262 -180 Q 380 -170 372 -100 Q 360 -30 250 -34 Q 140 -40 150 -108 Z" fill="none" stroke="#c8262c" strokeWidth={13} strokeDasharray={760} strokeDashoffset={760 * (1 - k)} /></g>
    </Stage>
  );
};
const stug = (c: Ctx) => <Photo c={c} n="stug.jpg" cap="GERMAN ASSAULT GUNS IN THE FINNISH ARMY" sub="4 June 1944, three weeks before the letter" w={1280} h={800} x={740} focus={[0.45, 0.45]} zoom={1.1} mood="smug" />;
const tali = (c: Ctx) => <Photo c={c} n="tali.jpg" cap="NORTH OF VIIPURI, 30 JUNE 1944" sub="Finnish anti-tank men pass a destroyed tank" w={1220} h={830} x={960} focus={[0.4, 0.5]} zoom={1.1} host={false} />;
const guns = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 700]} over={<Big c={c} x={960} y={200} at={wf(326, "two") - 0.2} text="250 GUNS" sub="BEHIND ONE SMALL PIECE OF GROUND" size={120} color="#26508f" />}>
    <Fields sec={c.sec} />{[[130, 850, 0.6], [520, 850, 0.6], [910, 850, 0.6], [1300, 850, 0.6], [1690, 850, 0.6], [300, 1020, 1.0], [900, 1020, 1.0], [1500, 1020, 1.0]].map(([x, y, s], i) => { const t = (c.sec * 1.1 + i * 0.29) % 1, b = t < 0.24 ? 1 - t / 0.24 : 0; return <Gun key={i} x={x} y={y} s={s} c="#8b98a8" boom={b > 0 ? 0.5 + 0.6 * b : 0} />; })}
    <F k="fin" x={620} y={1064} s={1.14} holdR="shell" rightArm={osc(c.sec, 0.9, 40, 90)} /><F k="fin" x={1220} y={1064} s={1.14} holdR="shell" rightArm={osc(c.sec, 0.9, 40, 90, 2)} />
  </Stage>
);
const stopped = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 680]} over={<><Big c={c} x={960} y={210} at={wf(327, "five") - 0.3} text="MORE THAN 5,000" sub="SOVIET MEN LOST ON ONE JUNE DAY, AS REPORTED" size={110} /><Tag x={960} y={400} text="THE FRONT STOPS" o={ramp(c.abs, wf(328, "stopped") - 0.3)} size={50} /></>}>
    <Fields sec={c.sec} />{[[330, 930, 0.95], [1130, 910, 0.85], [1640, 960, 1.05]].map(([x, y, s], i) => <g key={x}><Tank x={x} y={y} s={s} heavy flip={i !== 1} c="#5a6248" />{[0, 1, 2].map((q) => <ellipse key={q} cx={x + 24 * q + 12 * Math.sin(c.sec + q)} cy={y - 270 * s - q * 58} rx={48 + q * 16} ry={32 + q * 9} fill="#5a5560" opacity={0.55 - q * 0.13} />)}</g>)}
  </Stage>
);
const leaving = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[900, 660]} over={<><Tag x={960} y={82} text="THEY ARE LEAVING" o={ramp(c.abs, wf(330, "leaving") - 0.2)} size={48} /><Chip text="JULY 12, 1944" o={ramp(c.abs, wf(330, "July") - 0.2) * (c.abs > wf(330, "July") - 0.2 ? 1 : 0)} /></>}>
    <Fields sec={c.sec} quiet />{[0, 1].map((i) => <Tank key={i} x={900 + i * 560 + 95 * c.sec} y={840} s={0.7} heavy />)}{[0, 1, 2, 3, 4, 5].map((i) => <F key={i} k="red44" x={760 + i * 190 + 95 * c.sec} y={905} s={0.84} walk={c.sec * 8 + i} mood="calm" />)}
    <F k="fin" x={330} y={1060} s={1.46} holdR="none" glass="eyes" mood="surprised" /><F k="reservist" x={690} y={1062} s={1.4} holdR="none" rightArm={osc(c.sec, 1, 80, 104)} mood="surprised" />
  </Stage>
);
const resigns = (c: Ctx) => {
  const m = ramp(c.abs, wf(332, "Mannerheim") - 0.5, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Chip text="AUGUST 1944" o={ramp(c.abs, wf(332, "August") - 0.1)} /><Tag x={1290} y={82} text={m > 0.3 ? "PRESIDENT MANNERHEIM, 77" : "RYTI RESIGNS"} o={ramp(c.abs, wf(332, "resigned") - 0.4)} size={44} /></>}>
      <Panel c="#2f5a7a" c2="#39688a" dado="#6a4228" floor="#8a4a3a" /><F k="ryti" x={760 - 120 * Math.max(0, c.sec - 1.2)} y={1056} s={1.44} facing={-1} holdR="suitcase" rightArm={18} walk={c.sec > 1.2 ? c.sec * 7 : undefined} mood="calm" />{m > 0 && <F k="mannerheim" x={lerp(2100, 1260, m)} y={1056} s={1.5} facing={-1} walk={m < 1 ? c.sec * 8 : undefined} rightArm={osc(c.sec, 1.5, 40, 66)} />}
    </Stage>
  );
};
const nolonger = (c: Ctx) => {
  const t = ramp(c.abs, wf(333, "five") - 0.4, 0.6), p = c.abs > wf(334, "asked") - 0.3;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<Tag x={960} y={82} text={p ? "THEN HE ASKED STALIN FOR PEACE" : t > 0.2 ? "IT LASTED FIVE WEEKS" : "HE NO LONGER HAS THE JOB"} o={ramp(c.abs, wf(332, "personal") - 0.2)} size={44} />}>
      <Panel c="#2f5a7a" c2="#39688a" dado="#6a4228" floor="#8a4a3a" /><F k="mannerheim" x={1330} y={1056} s={1.52} facing={-1} rightArm={osc(c.sec, 1.3, 60, 92)} mood="stern" /><F k="british" coat="#76827a" trim="#2f3f36" hatColor="#76827a" hatBand="#2f3f36" x={420} y={1056} s={1.4} holdR="none" rightArm={osc(c.sec, 0.8, 30, 70)} mood={t > 0.1 ? "angry" : "surprised"} />
      {[-1, 1].map((q) => <g key={q} transform={`translate(${860 + q * 70 * t} ${430 + 60 * t}) rotate(${q * 11 * t})`}><clipPath id={`f12t${q}`}><path d={q < 0 ? "M -260 -200 H 0 L -18 -120 L 20 -40 L -14 50 L 12 130 L 0 220 H -260 Z" : "M 0 -200 H 280 V 220 H 0 L 12 130 L -14 50 L 20 -40 L -18 -120 Z"} /></clipPath><g clipPath={`url(#f12t${q})`}><Letter x={0} y={0} s={1.08} from="TO HITLER, IN SHORT" lines={["While he is president:", "no separate peace"]} /></g></g>)}
    </Stage>
  );
};
const door2 = (c: Ctx) => {
  const k = ramp(c.abs, wf(335, "file") - 0.5, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.14} focus={[1200, 620]} over={<Tag x={620} y={92} text={c.abs > wf(336, "second") - 0.3 ? "THE SECOND DOOR" : "A FILE IS WAITING"} o={ramp(c.abs, wf(335, "waiting") - 0.3)} size={50} />}>
      <DoorHall /><g transform="translate(1270 905) scale(1.42)"><Door x={0} y={0} year="1944" c="#b8332a" open={0.05 + 0.62 * k} />{k > 0.3 && <g opacity={ramp(k, 0.3, 0.4)}><SecretFile x={-14} y={-206} s={0.23} title={["FINLAND"]} year="1944" /></g>}</g>
      <F k="stalin" x={620} y={1056} s={1.5} rightArm={osc(c.sec, 1.5, 60, 92)} mood="sly" />
    </Stage>
  );
};

const A = (pts: number[][]) => pts as LL[];
export const c12: Shot[] = [
  { b: 295, kind: "draw", note: "Night bombers over Helsinki, February 1944", draw: nights, sfx: [[0.45, "boom"], [0.8, "boom"]] },
  { b: 297, kind: "draw", note: "Archive color photo: Helsinki burning on 7 February 1944; planes and bombs", draw: fire44, sfx: [[0.02, "archive"], [0.15, "card"], [0.6, "card"]] },
  { b: 298, kind: "draw", note: "Decoy fires on empty islands, false searchlights, the bombers turn away", draw: decoy, sfx: [[0.35, "close"]] },
  { b: 299, kind: "card", note: "Host card: one bomb in twenty", title: "INSIDE THE CITY", host: "l", mood: "happy", body: { num: "1 BOMB IN 20", caption: "fell inside the city, or about that", still: true } },
  { b: 300, kind: "draw", note: "A Swedish newspaper: Helsinki wiped out", draw: wiped, sfx: [[0.06, "paper"]] },
  { b: 301, kind: "draw", note: "Autumn 1944: Soviet officials find the city still standing", draw: standing },
  { b: 302, kind: "close", note: "Host close-up: YOU CANNOT FOOL AN ARMY", heading: "YOU CANNOT FOOL AN ARMY", mood: "grumpy" },
  {
    b: 303, kind: "map", map: "isthmus", note: "Map: 9 June 1944, the Red Army attacks on the isthmus", c0: [29.8, 60.35], z0: 1.1, c1: [29.7, 60.29], z1: 1.2, date: "9 JUNE 1944",
    layers: [sreg("ussr39", "rgba(200,38,44,0.45)"), sreg("fin39", "rgba(63,138,224,0.55)"), city("leningrad", "Leningrad", -180, 0), city("viipuri", "Viipuri", 16, 40), ...[[[30.0, 60.05], [29.75, 60.24], [29.45, 60.38]], [[30.25, 60.1], [30.0, 60.34], [29.8, 60.48]]].map((a, i) => ({ arrow: A(a), color: "#ffd24a", w: 22, t: wf(303, "Red") - 0.1 + i * 0.2, dur: 1.4 })), name([29.05, 60.2], "3 DAYS AFTER NORMANDY", 48, { color: "#fff", t: wf(303, "three") - 0.1 })],
  },
  { b: 304, kind: "draw", note: "The new Red Army rolls in: T-34s, guns, soldiers of 1944", draw: newarmy, sfx: [[0.2, "boom"], [0.85, "card"]] },
  {
    b: 305, kind: "map", map: "isthmus", note: "Map: the first line, the second line, Viipuri", c0: [29.5, 60.42], z0: 1.1, c1: [29.2, 60.5], z1: 1.3, date: "JUNE 1944", tape: "LINES APPROXIMATE",
    layers: [sreg("ussr39", "rgba(200,38,44,0.45)"), sreg("fin39", "rgba(63,138,224,0.55)"), { line: A([[29.72, 60.19], [29.85, 60.3], [30.15, 60.38], [30.45, 60.44]]), color: "#fff", w: 11, at: 0, dur: 0.3 }, { line: A([[29.42, 60.17], [29.55, 60.34], [29.9, 60.48], [30.35, 60.58]]), color: "#fff", w: 11, at: 0, dur: 0.3 }, name([30.15, 60.28], "1 DAY", 50, { color: P.goldLight, t: wf(305, "day") - 0.2 }), { arrow: A([[29.98, 60.2], [29.8, 60.3], [29.62, 60.36]]), color: "#ffd24a", w: 18, t: wf(305, "fell") - 0.2, dur: 0.7 }, name([29.75, 60.56], "UNDER A WEEK", 50, { color: P.goldLight, t: wf(305, "week") - 0.3 }), { arrow: A([[29.58, 60.37], [29.35, 60.46], [29.1, 60.56]]), color: "#ffd24a", w: 18, t: wf(305, "fell", 1) - 0.1, dur: 0.8 }, { arrow: A([[29.08, 60.57], [28.95, 60.63], [28.82, 60.68]]), color: "#ffd24a", w: 18, t: wf(306, "Viipuri") - 0.3, dur: 0.6 }, { pin: PL.viipuri, title: "20 JUNE", t: wf(306, "June") - 0.2 }],
  },
  { b: 307, kind: "card", note: "Host card: the same road in 1940 and 1944", title: "THE ROAD TO VIIPURI", host: "l", mood: "surprised", body: { bars: [{ label: "The winter of 1939–40", v: 104, shown: "3 months +", c: "#c8962e" }, { label: "June 1944", v: 11, shown: "11 days", c: "#c8262c" }] } },
  { b: 309, kind: "draw", note: "Helsinki asks for terms; Moscow answers: surrender first", draw: terms, sfx: [[0.25, "paper"]] },
  { b: 311, kind: "draw", note: "A German plane lands, Ribbentrop climbs out uninvited", draw: landing },
  { b: 312, kind: "draw", note: "Archive photos: Ribbentrop in 1938, Moscow in 1939; host", draw: ribb, sfx: [[0.02, "archive"], [0.45, "archive"]] },
  { b: 313, kind: "draw", note: "Ribbentrop offers a crate of anti-tank weapons and wants something in writing", draw: offer, sfx: [[0.75, "paper"]] },
  { b: 315, kind: "draw", note: "The price tag says PROMISE", draw: price, sfx: [[0.5, "pin"], [0.75, "pin"]] },
  { b: 316, kind: "draw", note: "A mousetrap baited with weapons, tanks coming closer", draw: trap },
  { b: 317, kind: "draw", note: "Ryti walks past parliament with his papers", draw: notasked },
  { b: 318, kind: "draw", note: "Ryti writes to Hitler; his photograph; the letter in short", draw: writes, sfx: [[0.15, "archive"], [0.5, "paper"]] },
  { b: 320, kind: "draw", note: "The promise up close: the word HE gets circled; host", draw: he, sfx: [[0.02, "paper"], [0.72, "pin"]] },
  { b: 323, kind: "draw", note: "Archive photo: assault guns in Finnish service, 4 June 1944; host", draw: stug, sfx: [[0.02, "archive"]] },
  {
    b: 324, kind: "map", map: "isthmus", note: "Map: Tali and Ihantala, northeast of Viipuri", c0: [28.95, 60.72], z0: 1.7, c1: [28.9, 60.76], z1: 2.3, date: "LATE JUNE 1944",
    layers: [sreg("ussr39", "rgba(200,38,44,0.45)"), sreg("fin39", "rgba(63,138,224,0.55)"), city("viipuri", "Viipuri", -130, 40), { arrow: A([[28.82, 60.64], [28.86, 60.7], [28.88, 60.745]]), color: "#ffd24a", w: 20, t: wf(324, "northeast") - 0.1, dur: 1 }, { line: A([[28.6, 60.81], [28.78, 60.845], [28.98, 60.85], [29.2, 60.82]]), color: "#8fd0ff", w: 16, t: wf(324, "turned") - 0.4, dur: 0.8 }, city("tali", "Tali", 20, 34, { t: wf(324, "square") - 0.2 }), city("ihantala", "Ihantala", 22, 40, { t: wf(324, "square") }), name([28.9, 60.9], "THE FINNS TURN AROUND", 52, { t: wf(324, "turned") - 0.1 })],
  },
  { b: 325, kind: "draw", note: "Archive photo: north of Viipuri, 30 June 1944", draw: tali, sfx: [[0.02, "archive"]] },
  { b: 326, kind: "draw", note: "Rows of Finnish guns fire", draw: guns, sfx: [[0.15, "boom"], [0.5, "boom"], [0.8, "boom"]] },
  { b: 327, kind: "draw", note: "Burnt-out tanks in the fields; the front stops", draw: stopped, sfx: [[0.4, "card"]] },
  { b: 329, kind: "draw", note: "Two Finns watch Soviet divisions march away", draw: leaving, sfx: [[0.6, "card"]] },
  {
    b: 331, kind: "map", map: "east", note: "Map: the road to Berlin, from both sides", c0: [21, 51.5], z0: 1.06, c1: [18, 51.8], z1: 1.3, date: "JULY 1944", tape: "BORDERS SIMPLIFIED",
    layers: [reg("ussr45", SU), ...["pol45", "csr", "hun", "rom", "bul"].map((r) => reg(r, SAT)), reg("egermany", "rgba(74,80,92,0.85)"), { arrow: A([[30.5, 54.4], [24.6, 53.2], [17, 52.6]]), color: "#ffd24a", w: 20, t: wf(331, "south") - 0.2, dur: 1.4 }, { arrow: A([[5.5, 49.6], [8.6, 50.8], [11.4, 52]]), color: "#8fd0ff", w: 20, t: wf(331, "Allies") - 0.1, dur: 1.2 }, { pin: PL.berlin, title: "BERLIN", t: wf(331, "Berlin") - 0.2 }],
  },
  { b: 332, kind: "draw", note: "Ryti walks out, Mannerheim walks in", draw: resigns },
  { b: 332, w: 10, kind: "draw", note: "The letter tears in two; Mannerheim turns to Moscow", draw: nolonger, sfx: [[0.68, "paper"]] },
  { b: 335, kind: "draw", note: "The second door, 1944: a file waits behind it", draw: door2, sfx: [[0.3, "close"]] },
];
