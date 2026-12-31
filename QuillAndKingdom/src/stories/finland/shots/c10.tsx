// Chapter 10 "The Hand" (20:17–22:04, b250–b272).
import type { Ctx, LL, Shot } from "../../../kit/film";
import { BALT, FI, PL, SU, city, name, reg } from "../kit";
import { Big, Chip, Cloth, Exodus, F, Flag, Helsinki, INK, KallioStation, NUM, P, Panel, Photo, Pics, Pres, S, Sled, Snap, Stage, TITLE, Tag, Trench, Water, Sky, Words, lerp, osc, popIn, ramp, wf } from "../draw";

const eleven = (c: Ctx) => {
  const e = wf(250, "eleven"), on = c.abs < e, m = lerp(-150, 0, Math.min(1, Math.max(0, (c.abs - c.from) / (e - c.from))));
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<><Chip text="MARCH 13, 1940" o={ramp(c.abs, wf(250, "March") - 0.2)} /><g transform="translate(1560 260)"><circle r={176} fill={P.cream} {...S} strokeWidth={12} />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M 0 -156 V -134" {...S} strokeWidth={7} />)}<text y={-98} x={-56} textAnchor="middle" fontFamily={NUM} fontWeight={700} fontSize={40} fill="#c8262c">11</text><path transform={`rotate(${330 + m / 12})`} d="M 0 16 V -84" {...S} strokeWidth={15} /><path transform={`rotate(${m * 6})`} d="M 0 22 V -130" {...S} strokeWidth={9} /><circle r={12} fill={INK} /></g><Tag x={760} y={92} text={on ? "STILL SHOOTING" : "SILENCE"} o={ramp(c.abs, wf(250, "shooting") - 0.2)} size={44} /></>}>
      <Trench sec={c.sec} fire={on} />{[380, 820, 1280].map((x, i) => <F key={x} k={i === 1 ? "reservist" : "fin"} x={x} y={1056} s={1.34} pose={on ? "kneel" : "stand"} rightArm={18} mood={on ? "worried" : "calm"} nod={on ? 8 : 16} />)}
    </Stage>
  );
};
const consent = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.08} focus={[960, 620]} over={<Tag x={1300} y={82} text="THE PRESIDENT MUST GIVE CONSENT" o={ramp(c.abs, wf(251, "consent") - 0.4)} size={38} />}>
    <Pres front={<path d="M 1010 850 l 190 -10 l 14 36 l -198 10 Z" fill="#fdf6e2" {...S} strokeWidth={4} />}><F k="kallio" x={940} y={1025} s={1.5} rightArm={c.abs > wf(252, "signed") - 1 ? osc(c.sec, 0.5, 44, 56) : 62} nod={osc(c.sec, 2.4, 4, 12)} /></Pres>
  </Stage>
);
const oath = (c: Ctx) => (
  <Stage c={c} z0={1.08} z1={1.12} focus={[960, 620]} over={<><Words c={c} x={760} y={52} w={1080} size={54} color="#26508f" lines={["LET THE HAND WITHER", "THAT SIGNS THIS", "MONSTROUS TREATY."]} at={[wf(253, "Let"), wf(253, "signs") - 0.2, wf(253, "monstrous")]} who="President Kyösti Kallio, March 1940" /><Snap n="kallio.jpg" ar={1920 / 2646} x={390} y={470} w={500} h={640} cx={0.5} cy={0.35} rot={-2} cap="KYÖSTI KALLIO" /></>}>
    <Pres><F k="kallio" x={940} y={1025} s={1.5} rightArm={50} nod={12} /></Pres>
  </Stage>
);
const withered = (c: Ctx) => {
  const d = c.abs > wf(255, "December") - 0.3;
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[960, 640]} over={<><Chip text={d ? "DECEMBER 1940" : "SUMMER 1940"} o={ramp(c.abs, c.from + 0.1)} /><Tag x={1300} y={82} text={d ? "HE STEPS DOWN" : "HIS RIGHT ARM, PARALYZED"} o={ramp(c.abs, wf(254, "right") - 0.2)} size={42} /></>}>
      <Pres front={<g transform="translate(1130 862) rotate(12)" {...S}><path d="M -90 -6 H 60 L 96 0 L 60 6 H -90 Z" fill="#c98f52" strokeWidth={4} /></g>}><F k="kallio" x={940} y={1025} s={1.5} holdR="none" rightArm={3} leftArm={osc(c.sec, 2.2, 34, 48)} nod={osc(c.sec, 3, 8, 14)} mood="worried" /></Pres>
    </Stage>
  );
};
const farewell = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.08} focus={[960, 640]} over={<Tag x={960} y={92} text="THE MARCH OF THE MEN OF PORI" o={ramp(c.abs, wf(256, "march") - 0.3)} size={40} />}>
    <KallioStation sec={c.sec} /><F k="guard" x={210} y={1040} s={1.16} /><F k="guard" x={520} y={1044} s={1.16} /><F k="bandFin" x={1400} y={1040} s={1.16} facing={-1} rightArm={osc(c.sec, 0.9, 78, 92)} /><F k="bandFin" x={1730} y={1044} s={1.16} facing={-1} rightArm={osc(c.sec, 0.9, 78, 92, 2)} /><F k="kallio" x={960} y={1000 + 7 * c.sec} s={1.3 + 0.012 * c.sec} holdR="none" rightArm={4} walk={c.sec * 4} mood="worried" />
  </Stage>
);
const last = (c: Ctx) => <Photo c={c} n="kallio_last_evening.jpg" cap="KALLIO AND MANNERHEIM, HELSINKI STATION" sub="19 December 1940, the evening Kallio died there" w={1360} h={800} x={960} focus={[0.45, 0.4]} zoom={1.14} host={false} />;
const homes = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[760, 700]} over={<Big c={c} x={960} y={190} at={wf(258, "four") - 0.2} text="400,000+" sub="PEOPLE WITHOUT A HOME" size={130} color="#26508f" />}>
    <Exodus sec={c.sec} /><g transform={`translate(${160 - 34 * c.sec} 0)`}><Sled x={1360} y={1034} s={1.2} /><path d="M 1022 892 Q 1040 960 1082 980" fill="none" stroke="#6a4228" strokeWidth={7} strokeLinecap="round" /><F k="farmer" x={920} y={1046} s={1.34} facing={-1} walk={c.sec * 6} holdR="none" mood="worried" /><F k="mother" x={560} y={1052} s={1.34} facing={-1} walk={c.sec * 6 + 2} /><F k="child" x={300} y={1054} s={1.3} facing={-1} walk={c.sec * 8} /></g>
  </Stage>
);
const taken = (c: Ctx) => (
  <Pics c={c} title="THE REST OF FINLAND TOOK THEM IN" host="happy" items={[
    { n: "evacuation1.jpg", x: 500, y: 600, w: 860, h: 640, rot: -2, cap: "LEAVING, MARCH 1940", at: c.from + 0.1, focus: "45% 50%" },
    { n: "settlers.jpg", x: 1290, y: 600, w: 560, h: 640, rot: 2, cap: "NEW LAND, ABOUT 1945", at: wf(260, "gave") - 0.3, focus: "60% 60%" },
  ]}><Big c={c} x={960} y={205} at={wf(261, "one") - 0.2} text="1 FINN IN 8" size={82} color="#26508f" /></Pics>
);
const paris = (c: Ctx) => {
  const g = ramp(c.abs, wf(264, "Soviet") - 0.3, 3.4);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={82} text={g > 0.1 ? "NOBODY IS LOOKING NORTH" : "JUNE 1940: PARIS FALLS"} o={ramp(c.abs, wf(264, "June") - 0.1)} size={44} />}>
      <Sky id="f10p" a="#4fb0ec" b="#e6f7fd" /><Water y={620} sec={c.sec} h={150} /><rect x={-60} y={740} width={2040} height={460} fill="#a8c86a" {...S} />{(["ee", "lv", "lt"] as const).map((k, i) => <Flag key={k} x={300 + i * 420} y={800} k={g > (i + 1) * 0.3 ? "su" : k} h={92} pole={440} sec={c.sec + i} />)}
      {g > 0 && <g>{[0, 1, 2, 3, 4].map((i) => <F key={i} k="red39" x={-200 + i * 170 + 640 * g} y={850} s={0.9} walk={c.sec * 7 + i} mood="stern" />)}</g>}
      {[["journalist", 980], ["swede", 1290], ["passenger", 1590]].map(([k, x], i) => <F key={k as string} k={k as string} x={x as number} y={1062} s={1.36} glass={i === 1 ? undefined : "eyes"} holdR="none" rightArm={i === 1 ? osc(c.sec, 1, 80, 104) : 20} mood="surprised" lean={5} />)}
    </Stage>
  );
};
const prisoners = (c: Ctx) => {
  const e = ramp(c.abs, wf(265, "died") - 0.3, 0.8), z = ramp(c.abs, wf(266, "man") - 0.3, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Tag x={560} y={82} text="TWO PRESIDENTS DIED AS PRISONERS" o={ramp(c.abs, wf(265, "died") - 0.4) * (1 - ramp(c.abs, wf(266, "man") - 0.3, 0.4))} size={36} /><Tag x={1250} y={82} text="SENT TO MANAGE ESTONIA: ZHDANOV" o={ramp(c.abs, wf(266, "Andrei") - 0.3)} size={38} /></>}>
      <Panel c="#4a4438" c2="#565040" dado="#332e26" floor="#5a4a3a" /><g transform="translate(1240 130)"><Cloth k="su" h={210} /></g>
      {[330, 660].map((x, i) => <g key={x}><g opacity={1 - e}><F k="balt" x={x} y={1050} s={1.34} coat={i ? "#5a3a4a" : "#3a4a5a"} beard={i ? "none" : "goatee"} hairColor={i ? "#8a8a8a" : "#c9c4ba"} holdR="none" rightArm={8} nod={10} mood="worried" /></g>{e > 0 && <g opacity={e * 0.7}><F k="balt" x={x} y={1050} s={1.34} ghost="#26221c" /></g>}</g>)}
      <g stroke="#1d1712" strokeWidth={14}>{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${170 + i * 92} 330 V 1060`} />)}<path d="M 150 336 H 836 M 150 700 H 836" /></g>
      {z > 0 && <F k="zhdanov" x={lerp(2100, 1340, z)} y={1056} s={1.5} facing={-1} walk={z < 1 ? c.sec * 8 : undefined} holdR="scroll" rightArm={osc(c.sec, 1.4, 60, 84)} mood="smug" />}
    </Stage>
  );
};
const alone = (c: Ctx) => {
  const b = ramp(c.abs, wf(270, "both") - 0.3, 0.7);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={82} text={b > 0.3 ? "MOSCOW: NO. BERLIN: NO." : c.abs > wf(270, "asked") - 0.2 ? "AN ALLIANCE WITH SWEDEN?" : "ANGRY, FRIGHTENED, ALONE"} o={ramp(c.abs, wf(270, "angry") - 0.1)} size={46} />}>
      <Helsinki sec={c.sec} flag /><F k="ryti" x={760} y={1056} s={1.36} holdR="none" rightArm={c.abs > wf(270, "asked") - 0.3 ? 92 : 16} mood="worried" />{c.abs > wf(270, "asked") - 0.4 && <g opacity={ramp(c.abs, wf(270, "asked") - 0.4)}><F k="swede" x={1130} y={1056} s={1.36} facing={-1} flag="se" holdR="none" rightArm={56} leftArm={20} mood="worried" /></g>}
      {b > 0 && <><F k="molotov" x={lerp(-200, 330, b)} y={1056} s={1.42} rightArm={osc(c.sec, 0.8, 84, 112)} holdR="none" mood="angry" /><F k="ribbentrop" x={lerp(2120, 1590, b)} y={1056} s={1.42} facing={-1} rightArm={osc(c.sec, 0.8, 84, 112, 2)} holdR="none" mood="angry" /></>}
    </Stage>
  );
};
const crates = (c: Ctx) => {
  const w = c.abs > wf(272, "began") - 1;
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[960, 660]} over={<><Chip text="SUMMER 1940" o={ramp(c.abs, wf(272, "summer") - 0.2)} /><Tag x={1290} y={82} text={w ? "WEAPONS FOR FINLAND" : "ONE COUNTRY COULD FRIGHTEN STALIN"} o={ramp(c.abs, wf(271, "one") - 0.2)} size={38} /></>}>
      <Sky id="f10c" a="#5a86c0" b="#f6e2c8" /><Water y={560} sec={c.sec} h={300} /><g transform={`translate(${1500 - 26 * c.sec} 770)`} {...S}><path d="M -420 -60 H 420 L 350 70 H -340 Z" fill="#4a5058" /><rect x={-60} y={-190} width={300} height={130} fill="#d8d4cc" /><rect x={40} y={-290} width={80} height={104} fill="#26304a" />{[0, 1, 2].map((i) => <ellipse key={i} cx={100 + i * 50} cy={-330 - i * 46} rx={50 + i * 14} ry={30 + i * 6} fill="#fff" stroke="none" opacity={0.7} />)}</g><rect x={-60} y={840} width={2040} height={380} fill="#b8a890" {...S} />
      {w && [[260, 0], [560, 0], [410, -150]].map(([x, y], i) => { const k = popIn(c.abs, wf(272, "began") - 0.9 + i * 0.35); return <g key={i} transform={`translate(${x} ${1050 + y}) scale(${k})`} {...S}><rect x={-140} y={-146} width={280} height={146} rx={4} fill="#c98f52" /><path d="M -140 -146 L 140 0 M 140 -146 L -140 0" strokeWidth={5} stroke="#8a5a2b" /><rect x={-110} y={-104} width={220} height={62} rx={7} fill={P.cream} /><text y={-60} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill={INK} stroke="none">FINLAND</text></g>; })}
      <F k="ribbentrop" x={960} y={1056} s={1.46} facing={-1} rightArm={osc(c.sec, 1.4, 66, 100)} /><F k="ryti" x={1420} y={1056} s={1.36} facing={-1} holdR="none" rightArm={osc(c.sec, 1.6, 30, 56)} mood="worried" />
    </Stage>
  );
};


const A = (pts: number[][]) => pts as LL[];
export const c10: Shot[] = [
  { b: 250, kind: "draw", note: "The clock runs to eleven, then the guns stop", draw: eleven, sfx: [[0.2, "boom"], [0.45, "boom"], [0.68, "pin"]] },
  { b: 251, kind: "draw", note: "Kallio at his desk signs his consent", draw: consent, sfx: [[0.9, "paper"]] },
  { b: 253, kind: "draw", note: "Kallio's words and his photograph", draw: oath, sfx: [[0.05, "archive"]] },
  { b: 254, kind: "draw", note: "Kallio at the desk, his right arm hangs still", draw: withered },
  { b: 256, kind: "draw", note: "Helsinki station: the honor guard, the band, Kallio walks the carpet", draw: farewell },
  { b: 257, kind: "draw", note: "Archive photo: Kallio and Mannerheim at the station on 19 December 1940", draw: last, sfx: [[0.02, "archive"]] },
  { b: 258, kind: "draw", note: "Families leave Karelia; 400,000 people", draw: homes, sfx: [[0.1, "card"]] },
  { b: 260, kind: "draw", note: "Archive photos: evacuation 1940, a family clearing new land; one Finn in eight; host", draw: taken, sfx: [[0.02, "archive"], [0.45, "archive"], [0.72, "card"]] },
  {
    b: 262, kind: "map", map: "pact", note: "Map: next door, the three countries that said yes; host", c0: [26, 58], z0: 1.7, c1: [25.6, 57.6], z1: 1.95, date: "SPRING 1940", host: "l", mood: "grumpy",
    layers: [reg("ussr39", SU), reg("fin40", FI), reg("est", BALT), reg("lat", BALT), reg("lit", BALT), ...([["est", "Estonia", [25.8, 58.6]], ["lat", "Latvia", [25.6, 56.85]], ["lit", "Lithuania", [23.7, 55.2]]] as const).map(([, w, p]) => name([p[0], p[1]], `${w.toUpperCase()}: YES`, 42, { t: wf(263, w) - 0.1 }))],
  },
  { b: 264, kind: "draw", note: "June 1940: the world watches Paris while Soviet troops take the Baltic states", draw: paris, sfx: [[0.62, "pin"], [0.76, "pin"], [0.9, "pin"]] },
  { b: 265, kind: "draw", note: "Two Baltic presidents behind bars, then only outlines; Zhdanov arrives", draw: prisoners },
  { b: 267, kind: "card", note: "Host card: would Finland have shared that fate? Not proven", title: "THE SAME FATE FOR FINLAND?", host: "l", mood: "grumpy", body: { vs: [{ h: "NOT PROVEN", lines: ["Finland was offered", "land in return"], c: "#2f62a8" }, { h: "EASY TO FEAR", lines: ["It had just happened", "next door"], c: "#c8262c" }] } },
  {
    b: 269, kind: "map", map: "gulf", note: "Map: across the water, Tallinn", c0: [25, 59.95], z0: 1.5, c1: [25, 59.8], z1: 1.8, date: "AUGUST 1940",
    layers: [reg("ussr40", "rgba(200,38,44,0.6)"), reg("fin40", "rgba(63,138,224,0.55)"), { pulse: PL.helsinki, color: "#fff", at: 0 }, city("helsinki", "Helsinki", 18, -18), city("tallinn", "Tallinn", 18, 40), { route: A([PL.helsinki, PL.tallinn]), color: P.gold, t: wf(269, "across") - 0.3, dur: 0.7 }],
  },
  { b: 270, kind: "draw", note: "Finland asks Sweden; Moscow and Berlin both say no", draw: alone, sfx: [[0.75, "stamp"]] },
  { b: 271, kind: "draw", note: "Harbor, summer 1940: crates of German weapons", draw: crates, sfx: [[0.7, "card"], [0.78, "card"]] },
];
