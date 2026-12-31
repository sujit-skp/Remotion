// Chapter 8 "Three Hundred Thousand Shells" (14:55–18:08, b185–b218).
import type { Ctx, LL, Shot } from "../../../kit/film";
import { FI, MLINE, ORE, PALE, PL, SU, SWE, city, name, reg, sreg } from "../kit";
import { Big, Cabinet, Calendar, Chip, Cloth, Country, Door, DoorHall, F, Gun, Helsinki, Hotel, INK, Letter, P, Panel, Photo, Pics, Pres, PriceTag, S, Shelf, Snap, Snow, Stage, Stamp, TITLE, Tag, Talk, Trench, Words, lerp, osc, popIn, ramp, wf } from "../draw";

const furious = (c: Ctx) => {
  const k = popIn(c.abs, wf(185, "Voroshilov") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[900, 640]} over={<><Chip text="MOSCOW · JANUARY 1940" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1240} y={82} text="WHO IS TO BLAME?" o={ramp(c.abs, wf(185, "blame") - 0.3)} size={44} /></>}>
      <Talk map={false}><F k="stalin" x={480 + 4 * Math.sin(c.sec * 22)} y={1010} s={1.48} rightArm={osc(c.sec, 0.5, 84, 124)} mood="angry" lean={osc(c.sec, 0.5, -2, 6)} /><F k="voroshilov" x={980} y={1010} s={1.4} facing={-1} rightArm={lerp(18, 40, ramp(c.abs, wf(185, "blame"), 0.5))} mood="worried" /></Talk>
      <Snap n="voroshilov.jpg" ar={1920 / 2647} x={1560} y={430} w={400} h={500} cx={0.5} cy={0.3} rot={3} cap="KLIMENT VOROSHILOV" k={k} />
    </Stage>
  );
};
const shout = (c: Ctx) => {
  const k = ramp(c.abs, wf(186, "He") - 0.25, 0.3);
  return (
    <Stage c={c} z0={1.02} z1={1.12} focus={[1000, 600]} over={<Tag x={960} y={82} text="HE SHOUTED BACK" o={ramp(c.abs, wf(186, "shouted") - 0.2)} size={52} />}>
      <Talk map={false}><F k="stalin" x={520} y={1010} s={1.46} rightArm={lerp(70, 20, k)} mood={k > 0.5 ? "surprised" : "angry"} lean={-6 * k} /><F k="voroshilov" x={1220 + 4 * k * Math.sin(c.sec * 26)} y={1010} s={1.5} facing={-1} rightArm={k > 0 ? osc(c.sec, 0.45, 90, 126) : 20} mood={k > 0.4 ? "angry" : "worried"} lean={8 * k} /></Talk>
    </Stage>
  );
};
const guardQ = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Words c={c} x={90} y={110} w={1150} size={62} color="#c8262c" lines={["YOU ARE THE ONE WHO", "ANNIHILATED THE OLD GUARD", "OF THE ARMY."]} at={[wf(188, "You"), wf(188, "annihilated"), wf(188, "of")]} who="Voroshilov to Stalin, by one account" />}>
    <Talk map={false}><F k="stalin" x={420} y={1010} s={1.36} rightArm={16} mood="surprised" lean={-5} /><F k="voroshilov" x={1500} y={1010} s={1.5} facing={-1} rightArm={osc(c.sec, 0.5, 86, 120)} mood="angry" lean={6} /></Talk>
  </Stage>
);
const jobless = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Tag x={560} y={92} text="LOST: ONE JOB" o={ramp(c.abs, wf(190, "job") - 0.2)} size={44} /><Tag x={1360} y={92} text="KEPT: ONE HEAD" o={ramp(c.abs, wf(190, "head") - 0.2)} size={44} /></>}>
    <Panel c="#8a4a3a" c2="#985646" dado="#5a2e24" floor="#7a4a34" /><g {...S}><rect x={150} y={270} width={330} height={660} fill="#5a3222" /><rect x={178} y={300} width={274} height={630} fill="#8a5230" /><circle cx={420} cy={620} r={14} fill="#e8b84a" /></g>
    <F k="voroshilov" x={Math.min(1130, 560 + 95 * c.sec)} y={1056} s={1.5} walk={c.sec < 6 ? c.sec * 7 : undefined} holdNode={(x, y) => <g {...S}><rect x={x - 30} y={y - 120} width={190} height={120} rx={5} fill="#c98f52" /><path d={`M ${x + 10} ${y - 120} V ${y - 190} H ${x + 60} V ${y - 120}`} fill="#fdf6e2" /><rect x={x + 90} y={y - 176} width={40} height={56} fill="#c8262c" /></g>} rightArm={70} leftArm={c.abs > wf(190, "head") - 0.2 ? 150 : 20} mood="worried" />
    {(() => { const k = popIn(c.abs, wf(190, "1944") - 0.3); return k > 0 ? <g transform={`translate(1610 420) scale(${k * 1.1})`}><Calendar x={0} y={0} m="SEE YOU IN" d="’44" /></g> : null; })()}
  </Stage>
);
const learned = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.09} focus={[960, 640]} over={<Tag x={960} y={82} text="HE LEARNED" o={ramp(c.abs, wf(191, "learned") - 0.2)} size={64} />}>
    <Talk map front={<g transform="translate(1180 858)" {...S}><path d="M -120 0 Q -60 -34 0 0 Q 60 -34 120 0 V 26 Q 60 -8 0 26 Q -60 -8 -120 26 Z" fill="#fdf6e2" /></g>}><F k="stalin" x={960} y={1010} s={1.56} holdR="pen" rightArm={osc(c.sec, 0.8, 44, 60)} nod={osc(c.sec, 2, 4, 12)} mood="calm" /></Talk>
  </Stage>
);
const oldplan = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={82} text={c.abs > wf(192, "He", 1) - 0.1 ? "BACK TO THE SLOW OLD PLAN" : "STOP THE ATTACKS"} o={ramp(c.abs, wf(192, "stopped") - 0.2)} size={46} />}>
    <Talk><F k="stalin" x={460} y={1010} s={1.44} rightArm={osc(c.sec, 1.4, 66, 92)} mood="calm" /><F k="shaposhnikov" x={lerp(2100, 1300, ramp(c.abs, wf(192, "brought") - 0.4, 1.2))} y={1010} s={1.44} facing={-1} rightArm={osc(c.sec, 1.6, 60, 84)} mood="smug" /></Talk>
  </Stage>
);
const timo = (c: Ctx) => <Photo c={c} n="timoshenko.jpg" cap="SEMYON TIMOSHENKO" sub="photographed in 1938" w={680} h={860} x={760} focus={[0.5, 0.3]} zoom={1.1} mood="surprised" />;
const hammer = (c: Ctx) => {
  const t = (c.sec * 0.9) % 1, a = t < 0.35 ? lerp(150, 40, t / 0.35) : lerp(40, 150, (t - 0.35) / 0.65);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[960, 660]} over={<Tag x={960} y={82} text={c.abs > wf(194, "They") - 0.1 ? "PRACTICE ON A COPY" : "ONE HAMMER, ONE SPOT"} o={ramp(c.abs, wf(194, "one") - 0.2)} size={46} />}>
      <Country t="snow" sec={c.sec} id="f8h" /><g transform="translate(1330 1010)" {...S}><path d="M -330 0 L -270 -250 Q 0 -350 270 -250 L 330 0 Z" fill="#9aa3ad" /><rect x={-170} y={-190} width={340} height={56} fill={INK} /><path d="M 0 -164 L 150 -186" strokeWidth={18} /><rect x={-104} y={-110} width={208} height={70} rx={8} fill={P.cream} /><text y={-60} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={46} fill="#c8262c" stroke="none">COPY</text>{t < 0.4 && t > 0.3 && <path d="M -330 -230 l -50 -50 m 20 80 l -70 -10 m 60 50 l -60 40" strokeWidth={9} stroke="#f7bd2f" />}</g>
      <F k="timoshenko" x={720} y={1056} s={1.6} rightArm={a} holdNode={(x, y) => <g transform={`rotate(${90 - a} ${x} ${y})`} {...S}><rect x={x - 10} y={y - 250} width={20} height={290} fill="#8a5a34" /><rect x={x - 76} y={y - 320} width={152} height={92} rx={5} fill="#5a6270" /></g>} /><F k="red39" x={240} y={1050} s={1.24} rightArm={18} nod={osc(c.sec, 1.1, 0, 8)} mood="stern" /><Snow sec={c.sec} n={40} wind={70} />
    </Stage>
  );
};
const message = (c: Ctx) => {
  const k = popIn(c.abs, wf(195, "message") - 0.3), w = ramp(c.abs, wf(195, "willing") - 0.1, 0.25);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<Chip text="HELSINKI · JANUARY 29, 1940" o={ramp(c.abs, wf(195, "January") - 0.2)} />}>
      <Pres><F k="ryti" x={800} y={1020} s={1.42} holdR="papers" rightArm={osc(c.sec, 1.5, 60, 80)} mood={k > 0 ? "surprised" : "worried"} /></Pres>
      {k > 0 && <g transform={`translate(1290 420) scale(${k * 1.24})`}><Letter x={0} y={0} from="MOSCOW TO HELSINKI" lines={["About peace:"]} rot={3} /></g>}<Stamp x={1290} y={480} t="WILLING TO TALK" k={w} size={46} rot={-5} c="#2f7a55" />
    </Stage>
  );
};
const reshelve = (c: Ctx) => {
  const p = ramp(c.abs, wf(196, "gone") - 0.4, 0.9);
  return <Stage c={c} z0={1.02} z1={1.1} focus={[1180, 540]} over={<Tag x={1300} y={92} text="BACK ON THE SHELF" o={ramp(c.abs, wf(196, "shelf") - 0.4)} size={46} />}><Shelf><F k="stalin" x={820} y={1060} s={1.36} rightArm={lerp(60, 146, p)} mood="calm" /><F k="kuusinen" x={lerp(1360, 1210, p)} y={lerp(1040, 560, p)} s={lerp(1.25, 0.72, p)} rightArm={20} mood="worried" pose={p > 0.9 ? "sit" : "stand"} /></Shelf></Stage>;
};
const hotel = (c: Ctx) => {
  const k = popIn(c.abs, wf(197, "Hella") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[960, 640]} over={<><Chip text="STOCKHOLM" o={ramp(c.abs, wf(197, "Stockholm") - 0.6)} /><Tag x={1370} y={82} text="AN ODD CHANNEL" o={ramp(c.abs, wf(197, "odd") - 0.2)} size={42} /></>}>
      <Hotel /><F k="wuolijoki" x={440} y={1030} s={1.34} pose="sit" holdR="none" rightArm={osc(c.sec, 1.3, 60, 100)} /><F k="kollontai" x={1480} y={1030} s={1.34} pose="sit" facing={-1} rightArm={osc(c.sec, 1.7, 50, 84, 2)} />
      <Snap n="wuolijoki.jpg" ar={1920 / 1949} x={960} y={420} w={420} h={430} cx={0.45} cy={0.45} z={1.25} rot={-2} cap="HELLA WUOLIJOKI" k={k} />
    </Stage>
  );
};
const cheap = (c: Ctx) => {
  const e = c.abs > wf(199, "expensive") - 0.25;
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[1150, 620]} over={<Tag x={960} y={92} text={e ? "IT TURNED OUT TO BE EXPENSIVE" : c.abs > wf(199, "cheap") - 0.3 ? "THE CHEAP WAY" : "CRUEL, BUT NOT STUBBORN"} o={ramp(c.abs, wf(198, "cruel") - 0.1)} size={44} />}>
      <DoorHall /><g transform="translate(1290 905) scale(1.3)"><Door x={0} y={0} year="FINLAND" open={0.05} c="#2f62a8" /></g><g transform={`rotate(${osc(c.sec, 1.6, -5, 5)} 1400 500)`}><PriceTag x={1400} y={480} s={1.35} t={e ? "COSTLY" : "CHEAP"} c={e ? "#e88a7a" : "#f7bd2f"} /></g>
      <F k="stalin" x={700} y={1056} s={1.5} rightArm={e ? 24 : osc(c.sec, 1.3, 70, 98)} mood={e ? "surprised" : "calm"} lean={e ? -5 : 0} nod={osc(c.sec, 2, 0, 5)} />
    </Stage>
  );
};
const barrage = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[900, 700]} over={<><Chip text="FEBRUARY 1, 1940" o={ramp(c.abs, wf(201, "February") - 0.1)} /><Big c={c} x={1240} y={210} at={wf(202, "three") - 0.2} text="300,000 SHELLS" sub="ON THE FIRST DAY, ABOUT" size={120} /></>}>
    <Country t="snow" sec={c.sec} id="f8b" trees={false} />{[[260, 850, 0.72], [800, 850, 0.72], [1340, 850, 0.72], [420, 1040, 1.15], [1180, 1040, 1.15]].map(([x, y, s], i) => { const t = (c.sec * 0.8 + i * 0.37) % 1, b = t < 0.22 ? 1 - t / 0.22 : 0; return <g key={i} transform={`translate(${-26 * b * s} 0)`}><Gun x={x} y={y} s={s} boom={b > 0 ? 0.5 + 0.7 * b : 0} /></g>; })}
    <F k="red39" x={1700} y={1064} s={1.2} facing={-1} holdR="none" rightArm={osc(c.sec, 1.25, 60, 140)} mood="stern" /><Snow sec={c.sec} n={40} wind={130} />
  </Stage>
);
const dugout = (c: Ctx) => {
  const j = 5 * Math.sin(c.sec * 31) * (0.4 + 0.6 * Math.abs(Math.sin(c.sec * 2.3)));
  return (
    <Stage c={c} z0={1.02} z1={1.08} focus={[960, 640]} over={<Tag x={960} y={82} text="BY DAY: SIT AND WAIT" o={ramp(c.abs, wf(203, "day") - 0.2)} size={44} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#4a3222" /><g transform={`translate(0 ${j})`}>{[0, 1, 2, 3].map((r) => <rect key={r} x={-60} y={r * 62 - 40} width={2040} height={56} rx={5} fill={r % 2 ? "#9a6c3e" : "#8a5f3c"} {...S} />)}{[130, 660, 1260, 1780].map((x) => <rect key={x} x={x - 32} y={200} width={64} height={760} fill="#7a5030" {...S} />)}<g transform="translate(960 206)"><circle cy={90} r={210} fill="#ffd77a" opacity={0.2} /><path d="M 0 0 V 50" {...S} /><path d="M -30 50 H 30 L 22 120 H -22 Z" fill="#ffe9a8" {...S} /></g></g><rect x={-60} y={940} width={2040} height={300} fill="#3a2618" {...S} />
      {Array.from({ length: 34 }, (_, i) => { const x = (i * 571) % 1920, y = 210 + ((i * 113 + c.sec * 420) % 740); return <circle key={i} cx={x} cy={y} r={3 + (i % 3) * 2} fill="#c9a068" opacity={0.75} />; })}
      {[400, 960, 1520].map((x, i) => <F key={x} k={i === 1 ? "reservist" : "fin"} x={x} y={1040 + j} s={1.36} pose="sit" facing={i === 2 ? -1 : 1} holdR="none" rightArm={i === 1 ? 24 : 40} leftArm={i === 1 ? 24 : 14} mood="worried" nod={8} />)}
    </Stage>
  );
};
const dig = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[960, 680]} over={<Tag x={960} y={82} text={c.abs > wf(204, "ten") - 0.5 ? "TEN DAYS LIKE THIS" : "BY NIGHT: DIG IT OUT AGAIN"} o={ramp(c.abs, wf(204, "night") - 0.2)} size={44} />}>
    <Trench sec={c.sec} fire /><rect x={-60} y={-60} width={2040} height={1200} fill="#0c1840" opacity={0.34} />{[430, 960, 1480].map((x, i) => <F key={x} k={i === 1 ? "reservist" : "fin"} x={x} y={1060} s={1.36} facing={i === 2 ? -1 : 1} holdR="shovel" rightArm={osc(c.sec, 1.1, 20, 74, i * 1.4)} lean={osc(c.sec, 1.1, 18, 2, i * 1.4)} mood="worried" />)}
  </Stage>
);
const cheer = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={82} text="THE WHOLE WORLD IS CHEERING" o={ramp(c.abs, wf(208, "cheering") - 0.4)} size={44} />}>
    <Helsinki sec={c.sec} snow />{([["journalist", 260, "uk"], ["swede", 620, "se"], ["passenger", 980, "fr"], ["javelin", 1340, "no"], ["erkko", 1690, "uk"]] as const).map(([k, x, f], i) => <F key={k} k={k} x={x} y={1056 + (i % 2) * 10 - 16 * Math.abs(Math.sin(c.sec * 5 + i))} s={1.26} flag={f} holdR="none" rightArm={osc(c.sec, 0.8, 52, 70, i)} leftArm={osc(c.sec, 0.6, 120, 155, i)} mood="happy" />)}
  </Stage>
);
const volunteers = (c: Ctx) => <Photo c={c} n="swedish_volunteer.jpg" cap="A SWEDISH VOLUNTEER, ABOUT 1940" sub="most of the foreign volunteers were Swedes" w={1120} h={760} x={680} focus={[0.45, 0.4]} zoom={1.08} mood="smug"><Big c={c} x={1530} y={330} at={wf(209, "twelve") - 0.2} text="12,000" sub="VOLUNTEERS, ABOUT" size={130} color="#26508f" /></Photo>;
const lee = (c: Ctx) => (
  <Pics c={c} title="VOLUNTEER, TWO WEEKS" host="smug" items={[
    { n: "lee1944.jpg", x: 420, y: 600, w: 600, h: 840, rot: -2, cap: "CHRISTOPHER LEE, 1944", at: wf(210, "Christopher") - 0.5, focus: "50% 25%" },
    { n: "lee_dracula.jpg", x: 1170, y: 600, w: 800, h: 700, rot: 2, cap: "DRACULA, 1958", at: wf(211, "Dracula") - 0.25, focus: "70% 40%" },
  ]} />
);
const excuse = (c: Ctx) => {
  const a = popIn(c.abs, wf(214, "iron") - 0.25), b = popIn(c.abs, wf(214, "Finland") - 0.25);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<><Tag x={1330} y={620} text="THE REAL PRIZE" o={ramp(c.abs, wf(214, "prize") - 0.2)} size={42} /><Tag x={440} y={330} text="THE EXCUSE" o={ramp(c.abs, wf(214, "excuse") - 0.2)} size={42} /></>}>
      <Panel c="#4a5a3a" c2="#566846" dado="#3a4a2e" floor="#7a5a44" />{b > 0 && <g transform={`translate(440 230) scale(${b})`}><g transform="translate(-164 -120)"><Cloth k="fi" h={200} /></g></g>}
      {a > 0 && <g transform={`translate(1330 440) scale(${a})`} {...S}><path d="M -240 110 L -190 -10 L -110 20 L -60 -110 L 30 -60 L 90 -130 L 170 -10 L 240 110 Z" fill="#8a4a34" /><path d="M -110 20 L -80 110 M 30 -60 L 10 110 M 90 -130 L 130 110" strokeWidth={4} /><text y={86} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={70} fill={P.cream} strokeWidth={10} paintOrder="stroke">IRON</text></g>}
      <F k="british" x={820} y={1056} s={1.52} rightArm={osc(c.sec, 1.3, 78, 104)} mood="smug" look={0.8} />
    </Stage>
  );
};

const nothanks = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[1100, 640]} over={<Tag x={960} y={82} text="NORWAY AND SWEDEN: NO" o={ramp(c.abs, wf(215, "said") - 0.3)} size={48} />}>
    <Country t="snow" sec={c.sec} id="f8n" /><F k="british" x={360} y={1056} s={1.4} rightArm={osc(c.sec, 1.2, 60, 84)} mood={c.abs > wf(215, "said") ? "surprised" : "smug"} />{[[1050, "no"], [1500, "se"]].map(([x, f], i) => <F key={f} k="swede" x={x as number} y={1056} s={1.4} facing={-1} flag={f as "no"} holdR="none" coat={i ? "#2f5a8a" : "#5a3a4a"} hairColor={i ? "#c8a05a" : "#8a5a32"} rightArm={56} leftArm={c.abs > wf(215, "said") - 0.3 ? osc(c.sec, 0.5, 80, 110, i) : 14} mood="stern" />)}
  </Stage>
);
const manner40 = (c: Ctx) => <Photo c={c} n="mannerheim1940.jpg" cap="MANNERHEIM IN 1940" sub="he had asked for a deal before the war, too" w={700} h={860} x={560} focus={[0.5, 0.35]} zoom={1.08} mood="grumpy"><Big c={c} x={1290} y={420} at={wf(218, "shells") - 0.4} text="SHELLS" sub="ALMOST NONE LEFT" size={130} /></Photo>;
const peace = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[960, 620]} over={<Tag x={960} y={82} text="WHILE THERE IS STILL AN ARMY" o={ramp(c.abs, wf(219, "while") - 0.2)} size={44} />}>
    <Cabinet><F k="ryti" x={420} y={1015} s={1.36} rightArm={osc(c.sec, 0.7, 48, 62)} /><F k="mannerheim" x={980} y={1015} s={1.46} rightArm={osc(c.sec, 0.9, 74, 112)} mood="stern" /><F k="tanner" x={1530} y={1015} s={1.36} facing={-1} rightArm={osc(c.sec, 1.6, 50, 70)} mood="worried" /></Cabinet>
  </Stage>
);
const door1 = (c: Ctx) => {
  const g = ramp(c.abs, wf(221, "Some") - 0.3, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.12} focus={[1050, 620]} over={<Tag x={760} y={92} text={c.abs > wf(222, "Why") - 0.1 ? "WHY DIDN’T THEY?" : g > 0.3 ? "SOME COMMANDERS WANT TO GO ON" : "THE FIRST DOOR IS OPEN"} o={ramp(c.abs, wf(220, "first") - 0.2)} size={44} />}>
      <DoorHall /><g transform="translate(1390 905) scale(1.35)"><Door x={0} y={0} year="1940" open={0.62} /><g transform="translate(40 0)"><path d="M -30 0 L 6 -250 H 26 L 74 0 Z" fill="#c8b894" {...S} strokeWidth={4} /><path d="M 18 -20 V -60 M 17 -96 V -130 M 16 -160 V -186" stroke="#fff" strokeWidth={5} /></g></g>
      <F k="stalin" x={980} y={1056} s={1.46} rightArm={18} mood="calm" nod={osc(c.sec, 2, 0, 8)} />{g > 0 && <><F k="meretskov" x={lerp(-160, 330, g)} y={1050} s={1.34} walk={g < 1 ? c.sec * 9 : undefined} rightArm={osc(c.sec, 0.8, 78, 112)} mood="angry" /><F k="red39" x={lerp(-420, 620, g)} y={1062} s={1.3} walk={g < 1 ? c.sec * 9 : undefined} holdR="none" rightArm={osc(c.sec, 0.9, 74, 100)} mood="stern" /></>}
    </Stage>
  );
};

const A = (pts: number[][]) => pts as LL[];
export const c8: Shot[] = [
  { b: 185, kind: "draw", note: "Moscow: Stalin rages at Voroshilov; his photograph", draw: furious, sfx: [[0.6, "archive"]] },
  { b: 186, kind: "draw", note: "Voroshilov shouts back, Stalin is stunned", draw: shout, sfx: [[0.55, "stamp"]] },
  { b: 187, kind: "draw", note: "Voroshilov's words, by one account", draw: guardQ, sfx: [[0.45, "paper"]] },
  { b: 189, kind: "close", note: "Host close-up: TRUE, BUT SAID ONLY ONCE", heading: "TRUE. AND SAID ONLY ONCE.", mood: "smug" },
  { b: 190, kind: "draw", note: "Voroshilov carries his box out and checks that his head is still on; see you in '44", draw: jobless, sfx: [[0.8, "card"]] },
  { b: 191, kind: "draw", note: "Stalin at his desk, writing down lessons", draw: learned },
  { b: 192, kind: "draw", note: "Shaposhnikov comes back in with his old plan", draw: oldplan, sfx: [[0.4, "paper"]] },
  { b: 193, kind: "draw", note: "Archive photo: Semyon Timoshenko; host", draw: timo, sfx: [[0.02, "archive"]] },
  { b: 194, kind: "draw", note: "Timoshenko hammers at a copy of a Finnish bunker", draw: hammer, sfx: [[0.12, "stamp"], [0.5, "stamp"]] },
  { b: 195, kind: "draw", note: "Helsinki, 29 January: a message to the real government", draw: message, sfx: [[0.4, "paper"], [0.92, "stamp"]] },
  { b: 196, kind: "draw", note: "Kuusinen goes back on the shelf", draw: reshelve, sfx: [[0.6, "card"]] },
  { b: 197, kind: "draw", note: "Stockholm hotel: Hella Wuolijoki talks with the Soviet ambassador; her photograph", draw: hotel, sfx: [[0.45, "archive"]] },
  { b: 198, kind: "draw", note: "The price tag on Finland's door turns from CHEAP to COSTLY", draw: cheap, sfx: [[0.9, "stamp"]] },
  { b: 200, kind: "close", note: "Host close-up: HE ALWAYS ASKED THE PRICE", heading: "HE ALWAYS ASKED THE PRICE", mood: "smug" },
  { b: 201, kind: "draw", note: "1 February 1940: rows of guns fire; 300,000 shells", draw: barrage, sfx: [[0.05, "boom"], [0.3, "boom"], [0.6, "card"], [0.8, "boom"]] },
  { b: 203, kind: "draw", note: "The dugout shakes, dust falls, the men wait", draw: dugout, sfx: [[0.4, "boom"], [0.75, "boom"]] },
  { b: 204, kind: "draw", note: "Night: the men dig the trench out again", draw: dig, sfx: [[0.3, "boom"]] },
  {
    b: 205, kind: "map", map: "isthmus", note: "Map: the line breaks at Summa on 11 February", c0: [29.4, 60.45], z0: 1.25, c1: [29.15, 60.5], z1: 1.6, date: "11 FEBRUARY 1940",
    layers: [sreg("ussr39", "rgba(200,38,44,0.4)"), sreg("fin39", "rgba(63,138,224,0.55)"), { line: MLINE, color: "#fff", w: 11, at: 0, dur: 0.3 }, { arrow: A([[29.5, 60.3], [29.2, 60.43], [28.9, 60.58]]), color: "#ffd24a", w: 18, t: wf(205, "broke") - 0.2, dur: 0.9 }, { pulse: PL.summa, color: "#c8262c", t: wf(205, "broke") }, city("summa", "Summa", 22, 44, { t: wf(205, "Summa") - 0.5 }), city("viipuri", "Viipuri", -140, 0)],
  },
  { b: 206, kind: "card", note: "Host card: 460,000 against 150,000", title: "ON ONE NECK OF LAND", host: "r", mood: "surprised", body: { bars: [{ label: "Soviet soldiers", v: 460, shown: "460,000", c: "#c8262c" }, { label: "Finnish soldiers", v: 150, shown: "150,000", c: "#2f62a8" }], caption: "and 3,000 tanks on one side" } },
  { b: 208, kind: "draw", note: "People from many countries cheer with flags", draw: cheer },
  { b: 209, kind: "draw", note: "Archive photo: a Swedish volunteer; about 12,000 came; host", draw: volunteers, sfx: [[0.02, "archive"], [0.45, "card"]] },
  { b: 210, kind: "draw", note: "Archive photos: Christopher Lee, and later as Dracula; host", draw: lee, sfx: [[0.2, "archive"], [0.78, "archive"]] },
  {
    b: 212, kind: "map", map: "nord", note: "Map: the Allied plan, through Norway and Sweden to Finland", c0: [21.5, 66], z0: 1.12, c1: [21.5, 66.3], z1: 1.24, date: "EARLY 1940",
    layers: [reg("ussr39", SU), reg("fin39", FI), reg("swe", SWE), reg("nor", PALE), name([26.6, 63.6], "FINLAND", 56), name([15.8, 63.7], "SWEDEN", 50), { arrow: A([[11, 67.6], [14.5, 68.3], [17, 68.42]]), color: "#8fd0ff", w: 16, t: wf(212, "They") - 0.1, dur: 1 }, { arrow: A([[17.6, 68.35], [20.6, 67.4], [22.4, 65.9], [25.2, 65.7]]), color: "#8fd0ff", w: 14, t: wf(212, "through") - 0.2, dur: 2 }, name([12.6, 66.6], "100,000+ MEN", 56, { color: P.goldLight, t: wf(212, "hundred") - 0.2 })],
  },
  {
    b: 213, kind: "map", map: "nord", note: "Map: the railway runs past the Swedish iron mines", c0: [21.5, 66.9], z0: 1.45, c1: [20.8, 67.2], z1: 1.8, date: "EARLY 1940",
    layers: [reg("ussr39", SU), reg("fin39", FI), reg("swe", SWE), reg("nor", PALE), { route: ORE, color: "#fff", t: wf(213, "railway") - 0.3, dur: 1.5 }, city("narvik", "Narvik", -120, -16), city("lulea", "Luleå", 16, 34), { pulse: PL.kiruna, color: P.crimson, t: wf(213, "iron") - 0.2 }, { pin: PL.kiruna, title: "IRON MINES", sub: "FOR HITLER’S FACTORIES", t: wf(213, "iron") - 0.1 }],
  },
  { b: 214, kind: "draw", note: "A British general between the excuse and the real prize", draw: excuse, sfx: [[0.15, "card"], [0.6, "card"]] },
  { b: 215, kind: "draw", note: "Norway and Sweden turn the British general down", draw: nothanks, sfx: [[0.75, "stamp"]] },
  {
    b: 216, kind: "map", map: "isthmus", note: "Map: Soviet troops at the edge of Viipuri, others over the frozen bay", c0: [28.9, 60.55], z0: 1.5, c1: [28.7, 60.62], z1: 1.9, date: "EARLY MARCH 1940",
    layers: [sreg("ussr39", "rgba(200,38,44,0.4)"), sreg("fin39", "rgba(63,138,224,0.55)"), { arrow: A([[29.25, 60.45], [29.0, 60.58], [28.82, 60.67]]), color: "#ffd24a", w: 18, t: wf(216, "edge") - 0.6, dur: 1 }, { arrow: A([[28.6, 60.36], [28.42, 60.5], [28.5, 60.64]]), color: "#ffd24a", w: 16, t: wf(217, "Others") - 0.1, dur: 1.4 }, { pin: PL.viipuri, title: "VIIPURI", sub: "A BIG FINNISH CITY", t: wf(216, "Viipuri") - 0.3 }, name([28.24, 60.5], "OVER THE ICE", 44, { color: P.goldLight, t: wf(217, "frozen") - 0.2 })],
  },
  { b: 218, kind: "draw", note: "Archive photo: Mannerheim in 1940; shells almost gone; host", draw: manner40, sfx: [[0.02, "archive"], [0.3, "card"]] },
  { b: 219, kind: "draw", note: "Mannerheim tells the government to make peace", draw: peace },
  { b: 220, kind: "draw", note: "The first door stands open; commanders push, Stalin does not move", draw: door1, sfx: [[0.1, "card"], [0.9, "pin"]] },
];
