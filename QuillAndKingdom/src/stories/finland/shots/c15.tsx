// Chapter 15 "The Third Door" (32:50–35:21, b405–b433).
import type { Ctx, LL, Shot } from "../../../kit/film";
import { city, name, reg } from "../kit";
import { BallotBox, Banquet, Big, Border, Bureau, Cabinet, Chip, Cloth, Country, Door, DoorHall, F, Flag, Frame, Helsinki, INK, Lecture, Letter, P, Panel, Parliament, Photo, Pres, Reading, S, Say, Score, SecretFile, Stage, Stamp, TITLE, Table, Tag, Talk, Words, lerp, osc, popIn, ramp, wf } from "../draw";

// the Finnish delegation of 1948: nobody by name (Paasikivi himself stayed in Helsinki)
const D1 = { k: "balt", coat: "#2f3f5a", trim: "#26508f", beard: "none", hairColor: "#8a7f72", holdR: "none" } as const;
const D2 = { k: "swede", coat: "#3a4a42", trim: "#26508f", hairColor: "#6a4a2a", holdR: "none" } as const;
const proposal = (c: Ctx) => {
  const k = popIn(c.abs, wf(405, "treaty") - 0.4), h = c.abs > wf(405, "Hungary") - 0.3;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<Tag x={960} y={82} text={h ? "LIKE HUNGARY AND ROMANIA" : "A TREATY OF FRIENDSHIP"} o={ramp(c.abs, wf(405, "friendship") - 0.3)} size={46} />}>
      <Talk map={false}><F k="stalin48" x={560} y={1010} s={1.52} holdR="pen" rightArm={osc(c.sec, 1.2, 60, 92)} mood="happy" /></Talk>{k > 0 && <g transform={`translate(1240 470) scale(${1.45 * k})`}><Letter x={0} y={0} from="STALIN TO PAASIKIVI, IN SHORT" lines={["Let us sign a treaty", "of friendship."]} rot={3} /></g>}
    </Stage>
  );
};
const told = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<Tag x={960} y={76} text="NOBODY NEEDED TO BE TOLD" o={ramp(c.abs, wf(406, "told") - 0.5)} size={42} />}>
    <DoorHall />{[["HUNGARY", 620], ["ROMANIA", 1300]].map(([t, x]) => <g key={t} transform={`translate(${x} 905)`}><Door x={0} y={0} s={1.3} year={t as string} c="#b8332a" open={0} /><g transform="translate(110 -300)" {...S}><path d="M -30 0 V -34 Q -30 -70 0 -70 Q 30 -70 30 -34 V 0" fill="none" strokeWidth={14} stroke="#8a929c" /><rect x={-46} y={-4} width={92} height={78} rx={10} fill="#e8b84a" /><circle cy={30} r={10} fill={INK} /></g></g>)}
    <F k="editor" x={230} y={1056} s={1.36} holdR="none" rightArm={osc(c.sec, 1.4, 50, 80)} mood="worried" /><F {...D1} x={960} y={1056} s={1.34} rightArm={24} mood="worried" look={osc(c.sec, 2.4, -1, 1)} /><F k="mother" x={1680} y={1056} s={1.34} facing={-1} holdR="none" rightArm={osc(c.sec, 1.6, 40, 66)} mood="worried" />
  </Stage>
);
const slow = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[960, 600]} over={<Tag x={960} y={82} text={c.abs > wf(407, "hurry") - 0.7 ? "BUT HE DID NOT HURRY" : "HE DID NOT SAY NO"} o={ramp(c.abs, c.from + 0.2)} size={46} />}>
    <Pres noflag front={<path d="M 1040 850 l 190 -10 l 14 36 l -198 10 Z" fill="#fdf6e2" {...S} strokeWidth={4} />}><F k="paasikivi46" x={960} y={1024} s={1.48} rightArm={30} leftArm={30} mood="calm" nod={osc(c.sec, 3, 0, 6)} /></Pres>
    <g transform="translate(330 340)"><circle r={170} fill={P.cream} {...S} strokeWidth={12} />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M 0 -150 V -126" {...S} strokeWidth={8} />)}<path transform={`rotate(${40 + c.sec * 22})`} d="M 0 14 V -80" {...S} strokeWidth={15} /><path transform={`rotate(${c.sec * 264})`} d="M 0 20 V -122" {...S} strokeWidth={9} /><circle r={12} fill={INK} /></g>
  </Stage>
);
const own = (c: Ctx) => {
  const k = popIn(c.abs, wf(408, "defend") - 0.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={82} text={k > 0 ? "WE DEFEND OUR OWN LAND" : "THE FINNS WRITE THEIR OWN DRAFT"} o={ramp(c.abs, wf(408, "write") - 0.3)} size={44} />}>
      <Cabinet c="#2f5a7a" c2="#39688a" front={<g fill="#fdf6e2" {...S} strokeWidth={4}><path d="M 400 862 l 210 -8 l 14 36 l -216 8 Z M 690 856 l 190 6 l -4 36 l -196 -8 Z" /></g>}><F {...D1} x={330} y={1018} s={1.38} holdR="pen" rightArm={osc(c.sec, 0.5, 46, 60)} mood="stern" nod={8} /><F k="paasikivi46" x={720} y={1018} s={1.42} rightArm={osc(c.sec, 1.4, 56, 80)} mood="stern" /></Cabinet>
      <Frame x={1390} y={440} w={840} id="f15o" k={k} rot={1.5} cap="IF GERMANY OR ITS FRIENDS ATTACK"><Country t="summer" id="f15c" sec={c.sec} /><Flag x={1500} y={960} k="fi" h={190} pole={800} sec={c.sec} />{[420, 860, 1290].map((x, i) => <F key={x} k={i === 1 ? "reservist" : "fin"} x={x} y={1050} s={1.6} facing={-1} mood="stern" nod={osc(c.sec, 2, 0, 5, i)} />)}</Frame>
    </Stage>
  );
};
const terms = (c: Ctx) => {
  const L: [string, number][] = [["1  WE DEFEND FINLAND", c.from], ["2  WE FIGHT FOR NOBODY ELSE", wf(409, "anybody") - 0.7], ["3  SOVIET HELP ONLY", wf(410, "Soviet") - 0.2], ["IF BOTH SIDES AGREE", wf(410, "agree") - 0.5]];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 560]}>
      <Panel c="#2f5a7a" c2="#39688a" dado="#6a4228" floor="#8a4a3a" /><F k="paasikivi46" x={300} y={1056} s={1.44} rightArm={osc(c.sec, 1.5, 80, 98)} mood={c.abs > wf(410, "both") ? "smug" : "stern"} nod={osc(c.sec, 1.8, 0, 7)} />
      <g transform="translate(1190 530) rotate(1.2)"><rect x={-600} y={-390} width={1230} height={820} fill="#000" opacity={0.25} /><rect x={-620} y={-410} width={1230} height={820} rx={8} fill="#fdf6e2" {...S} /><g transform="translate(330 -372)"><Cloth k="fi" h={120} /></g><text x={-560} y={-290} fontFamily={TITLE} fontWeight={900} fontSize={50} fill="#26508f">THE FINNISH DRAFT, IN SHORT</text><path d="M -560 -250 H 280" stroke="#26508f" strokeWidth={6} />
        {L.map(([t, at], i) => <text key={t} x={i === 3 ? -490 : -560} y={-120 + i * 120 - (i === 3 ? 30 : 0)} fontFamily={TITLE} fontWeight={900} fontSize={58} fill={i > 1 ? "#c8262c" : INK} opacity={ramp(c.abs, at, 0.35)}>{t}</text>)}<path d="M -560 330 H -160" stroke="#8a7a5a" strokeWidth={5} /></g>
    </Stage>
  );
};
const waited = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[960, 640]} over={<><Chip text="MOSCOW · SPRING 1948" o={ramp(c.abs, c.from + 0.2)} /><Tag x={1290} y={82} text="WAITING FOR THE SHOUTING" o={ramp(c.abs, wf(411, "waited") - 0.3)} size={42} /></>}>
    <Talk map={false} front={<path d="M 850 850 l 220 -8 l 12 40 l -228 8 Z" fill="#fdf6e2" {...S} strokeWidth={4} />}><F {...D1} x={360} y={1010} s={1.4} rightArm={150} leftArm={150} lean={-6} mood="worried" /><F {...D2} x={680} y={1010} s={1.36} rightArm={152} leftArm={152} lean={-6} mood="worried" /><F k="molotov" x={1420} y={1010} s={1.5} facing={-1} rightArm={osc(c.sec, 2, 62, 74)} mood="stern" /></Talk>
  </Stage>
);
const none = (c: Ctx) => {
  const a = ramp(c.abs, wf(412, "agreed") - 0.1, 0.25);
  return (
    <Stage c={c} z0={1.02} z1={1.08} focus={[960, 640]} over={<Tag x={960} y={82} text="FROM THE FINNISH VERSION" o={ramp(c.abs, wf(412, "Finnish") - 0.3)} size={44} />}>
      <Talk map={false} front={<g><g transform="translate(1000 640) scale(0.92)"><Letter x={0} y={0} from="TREATY" lines={["The Finnish", "draft"]} rot={-2} /></g><Stamp x={1010} y={730} t="AGREED" k={a} size={54} rot={-10} c="#2f7a55" /></g>}><F {...D1} x={340} y={1010} s={1.4} rightArm={lerp(150, 24, a)} leftArm={lerp(150, 24, a)} mood="surprised" /><F {...D2} x={640} y={1010} s={1.36} rightArm={lerp(152, 24, a)} leftArm={lerp(152, 24, a)} mood="surprised" /><F k="molotov" x={1480} y={1010} s={1.5} facing={-1} rightArm={osc(c.sec, 1.2, 66, 88)} mood="calm" nod={osc(c.sec, 1, 0, 10)} /></Talk>
    </Stage>
  );
};
const signing = (c: Ctx) => <Photo c={c} n="yya1948.jpg" cap="MOSCOW, 6 APRIL 1948" sub="Molotov signs the treaty, Stalin stands behind him" w={1560} h={640} x={960} focus={[0.52, 0.4]} zoom={1.12} host={false} />;
const Dinner: React.FC<{ c: Ctx; toast?: number }> = ({ c, toast = 110 }) => <g><Banquet sec={c.sec} /><F k="molotov" x={300} y={1020} s={1.36} holdR="glass" rightArm={osc(c.sec, 2, 60, 84)} mood="calm" /><F {...D1} x={1330} y={1020} s={1.36} facing={-1} holdR="glass" rightArm={osc(c.sec, 2.2, 56, 80)} mood="calm" /><F {...D2} x={1640} y={1020} s={1.34} facing={-1} holdR="glass" rightArm={osc(c.sec, 1.9, 60, 84, 1)} mood="surprised" /><F k="stalin48" x={800} y={1020} s={1.52} rightArm={toast} mood="happy" /><Table y={920} x0={120} x1={1800} c="#fdfcf6" top="#fff" /></g>;
const dinner = (c: Ctx) => <Stage c={c} z0={1} z1={1.06} focus={[860, 640]} over={<Chip text="KREMLIN · 7 APRIL 1948" o={ramp(c.abs, wf(413, "dinner") - 0.2)} />}><Dinner c={c} toast={lerp(50, 128, ramp(c.abs, wf(413, "stood") - 0.2, 0.8))} /></Stage>;
const distrust = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[930, 640]} over={<Tag x={960} y={82} text="150 YEARS OF DISTRUST" o={ramp(c.abs, wf(414, "hundred") - 0.2)} size={48} />}>
    <Border sec={c.sec} /><F k="farmer" x={430} y={1056} s={1.48} holdR="none" rightArm={osc(c.sec, 1.4, 20, 40)} mood="angry" lean={osc(c.sec, 1.6, 0, 6)} /><F k="red39" outfit="peasant" coat="#8a6a3a" trim="#5a3a22" hat="fur" hatColor="#6a5a42" holdR="none" beard="full" beardColor="#6a4a2a" x={1480} y={1056} s={1.48} facing={-1} rightArm={osc(c.sec, 1.5, 20, 40, 1)} mood="angry" lean={osc(c.sec, 1.6, 0, 6, 1)} />
  </Stage>
);
const toast = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[860, 700]} over={<g>{c.abs < wf(415, "Most") - 0.5 ? <Words c={c} x={645} y={40} w={630} size={56} color="#8a2a2a" lines={["“FULL EQUALITY”"]} at={[wf(415, "full") - 0.1]} who="Stalin’s toast, 7 April 1948" /> : <Words c={c} x={300} y={40} w={1320} size={52} color="#8a2a2a" lines={["MOST GREAT-POWER POLITICIANS", "“LOOK DOWN UPON THE SMALL NATIONS.”"]} at={[wf(415, "Most"), wf(415, "look") - 0.1]} who="Stalin’s toast, 7 April 1948" />}</g>}><Dinner c={c} toast={osc(c.sec, 1.8, 112, 134)} /></Stage>
);
const eaten = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[960, 640]} over={<Tag x={960} y={82} text="ESTONIA, LATVIA, LITHUANIA" o={ramp(c.abs, wf(416, "eaten") - 0.3)} size={46} />}>
    <Panel c="#c8962e" c2="#d8a63e" dado="#b8332a" floor="#6a2a24" /><F k="stalin48" x={960} y={1000} s={1.6} holdR="none" rightArm={osc(c.sec, 1.2, 40, 64)} mood="smug" /><Table y={900} x0={120} x1={1800} c="#fdfcf6" top="#fff" />
    {(["ee", "lv", "lt"] as const).map((k, i) => { const p = popIn(c.abs, wf(416, "eaten") - 0.3 + i * 0.35); return p <= 0 ? null : <g key={k} transform={`translate(${430 + i * 530} 880) scale(${p})`}><ellipse rx={170} ry={36} fill="#e8eef4" {...S} /><ellipse rx={120} ry={22} fill="#fff" {...S} strokeWidth={3} /><clipPath id={`f15e${k}`}><path d="M -120 -150 H 40 Q 30 -120 60 -108 Q 44 -78 74 -66 Q 56 -40 84 -20 V 20 H -120 Z" /></clipPath><g clipPath={`url(#f15e${k})`}><g transform="translate(-92 -122)"><Cloth k={k} h={112} /></g></g></g>; })}
  </Stage>
);
const rumors = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Tag x={960} y={82} text="WILL IT HAPPEN HERE?" o={ramp(c.abs, wf(417, "People") - 0.2)} size={46} /><Say c={c} x={430} y={470} at={wf(417, "communists") - 0.2} lines={["Prague…"]} size={44} dx={40} /><Say c={c} x={1490} y={470} at={wf(417, "just") - 0.2} lines={["Helsinki?"]} size={44} dx={-30} /></>}>
    <Helsinki sec={c.sec} snow /><F k="mother" x={300} y={1056} s={1.38} holdR="none" rightArm={osc(c.sec, 1.3, 90, 120)} mood="worried" lean={8} /><F k="farmer" x={600} y={1056} s={1.38} facing={-1} holdR="none" rightArm={24} mood="surprised" /><F k="editor" x={1330} y={1056} s={1.36} rightArm={osc(c.sec, 1.5, 60, 84)} mood="worried" /><F k="passenger" x={1630} y={1056} s={1.36} facing={-1} rightArm={osc(c.sec, 1.2, 90, 118, 1)} mood="surprised" lean={8} />
  </Stage>
);
const noplan = (c: Ctx) => {
  const e = popIn(c.abs, wf(419, "never") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[960, 600]} over={<Big c={c} x={1480} y={250} at={wf(419, "never") - 0.3} text="NONE FOUND" sub="SAY MOST HISTORIANS" size={104} />}>
      <Reading front={<g transform="translate(860 560)"><SecretFile x={0} y={0} s={0.46} title={["THE PLAN?"]} year="1948" rot={e > 0 ? 6 : 0} /></g>}><F k="rieber" x={640} y={1016} s={1.42} holdR="none" rightArm={osc(c.sec, 1, 60, 96)} mood={e > 0 ? "surprised" : "calm"} nod={osc(c.sec, 1.6, 0, 10)} /><F k="editor" x={1330} y={1016} s={1.36} facing={-1} holdR="papers" rightArm={osc(c.sec, 1.3, 50, 80)} mood="calm" nod={osc(c.sec, 1.4, 2, 12)} /></Reading>
    </Stage>
  );
};
const phone = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.09} focus={[960, 680]} over={<Tag x={960} y={82} text="WAITING FOR A PUSH FROM MOSCOW" o={ramp(c.abs, wf(420, "waiting") - 0.2)} size={42} />}>
    <Cabinet c="#7a4a3a" c2="#885646" dado="#4f2f24" front={<g transform="translate(960 884)" {...S}><path d="M -130 0 Q -120 -90 -60 -100 H 60 Q 120 -90 130 0 Z" fill="#26242c" /><circle cy={-48} r={36} fill="#fdf6e2" /><circle cy={-48} r={12} fill="#26242c" /><path d="M -170 -108 Q -170 -160 -110 -160 H 110 Q 170 -160 170 -108 Q 130 -92 110 -118 H -110 Q -130 -92 -170 -108 Z" fill="#26242c" /></g>}>
      <F k="communist" x={430} y={1018} s={1.42} rightArm={osc(c.sec, 0.5, 40, 48)} mood="worried" nod={8} lean={8} /><F k="leino" x={1480} y={1018} s={1.42} facing={-1} holdR="none" rightArm={osc(c.sec, 0.6, 40, 50)} mood="worried" nod={8} lean={8} />
    </Cabinet>
  </Stage>
);
const protest = (c: Ctx) => <Photo c={c} n="leino_protest.jpg" cap="HELSINKI, 24 MAY 1948" sub="communists protest: Leino has been dismissed" w={1260} h={800} x={740} focus={[0.45, 0.45]} zoom={1.1} mood="surprised" />;
const out = (c: Ctx) => {
  const b = c.abs > wf(423, "eighteen") - 0.5;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={1016} text={b ? "OUT OF GOVERNMENT FOR 18 YEARS" : "ELEVEN SEATS LOST"} o={ramp(c.abs, wf(422, "eleven") - 0.2)} size={48} />}>
      <Parliament sec={c.sec} /><F k="paasikivi46" x={420} y={960} s={1.24} rightArm={osc(c.sec, 1.6, 84, 100)} mood="calm" />{[0, 1, 2].map((i) => <F key={i} k={i === 1 ? "leino" : "communist"} coat={["#7a4a3a", "#3a3a48", "#5a5a48"][i]} holdR="suitcase" rightArm={18} x={880 + i * 270 + 62 * c.sec} y={958 + (i % 2) * 8} s={1.16} walk={c.sec * 6 + i} mood="angry" />)}
    </Stage>
  );
};
const third = (c: Ctx) => {
  const k = ramp(c.abs, wf(424, "closed") - 0.4, 1);
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[1100, 640]} over={<Tag x={680} y={92} text={c.abs > wf(424, "inside") - 0.5 ? "CLOSED FROM THE INSIDE" : "THE THIRD DOOR CLOSES"} o={ramp(c.abs, wf(424, "third") - 0.2)} size={44} />}>
      <DoorHall /><g transform="translate(1290 905) scale(1.38)"><Door x={0} y={0} year="1948" c="#2f7a55" open={lerp(0.6, 0, k)} /></g><g opacity={ramp(c.abs, wf(424, "ballots") - 0.8, 0.3)}><BallotBox x={1290} y={1050} s={1.05} /></g>
      <F k="mother" x={300} y={1056} s={1.32} holdR="papers" rightArm={osc(c.sec, 1.4, 50, 76)} mood="happy" /><F k="farmer" x={590} y={1056} s={1.32} holdR="papers" rightArm={osc(c.sec, 1.5, 50, 76, 1)} mood="happy" /><F k="paasikivi46" x={940} y={1056} s={1.42} rightArm={k < 1 ? 92 : 30} lean={k < 1 ? 7 : 0} mood="stern" />
    </Stage>
  );
};
const sorry = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.1} focus={[900, 620]} over={<Tag x={960} y={82} text={c.abs > wf(425, "sorry") - 0.4 ? "SORRY HE HAD STOPPED IN 1944" : "DID HE MIND?"} o={ramp(c.abs, c.from + 0.1)} size={44} />}>
    <Talk night map={false} front={<g transform="translate(1010 560)"><SecretFile x={0} y={0} s={0.46} rot={3} title={["OCCUPY", "HELSINKI"]} year="1944" /><path d="M 30 50 L 270 330 M 270 50 L 30 330" stroke="#c8262c" strokeWidth={18} strokeLinecap="round" /></g>}><F k="stalin48" x={720} y={1010} s={1.54} holdR="none" rightArm={osc(c.sec, 2.4, 60, 76)} mood="worried" nod={osc(c.sec, 3, 4, 12)} /></Talk>
  </Stage>
);
const time = (c: Ctx) => {
  const f = Math.min(1, c.sec / 7);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<Tag x={960} y={82} text={c.abs > wf(427, "thought") - 0.3 ? "HE THOUGHT HE HAD TIME" : "NOT OUT OF KINDNESS"} o={ramp(c.abs, wf(426, "right") - 0.1)} size={46} />}>
      <Panel c="#3f7a62" c2="#4b8a70" dado="#8a4f2c" floor="#7a3a2a" /><F k="stalin48" x={540} y={1056} s={1.54} holdR="none" rightArm={osc(c.sec, 1.8, 74, 92)} mood="calm" /><g transform="translate(1290 600)" {...S}><path d="M -170 -330 Q -170 -90 -16 0 Q -170 90 -170 330 H 170 Q 170 90 16 0 Q 170 -90 170 -330 Z" fill="#dff0f8" /><clipPath id="f15h1"><path d="M -164 -330 Q -164 -90 -12 0 H 12 Q 164 -90 164 -330 Z" /></clipPath><clipPath id="f15h2"><path d="M -164 330 Q -164 90 -12 0 H 12 Q 164 90 164 330 Z" /></clipPath><g stroke="none" fill="#f0c23a"><g clipPath="url(#f15h1)"><rect x={-180} y={-250 + 130 * f} width={360} height={300} /></g><g clipPath="url(#f15h2)"><path d={`M -180 330 V ${300 - 70 * f} Q 0 ${230 - 150 * f} 180 ${300 - 70 * f} V 330 Z`} /><rect x={-5} y={0} width={10} height={320} /></g></g><rect x={-210} y={-372} width={420} height={48} rx={10} fill="#a8693c" /><rect x={-210} y={324} width={420} height={48} rx={10} fill="#a8693c" /></g>
    </Stage>
  );
};
const again = (c: Ctx) => <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<Tag x={960} y={82} text="MUSIC AGAIN" o={ramp(c.abs, wf(428, "music") - 0.3)} size={48} />}><Bureau winter><F k="zhdanov44" x={860} y={1010} s={1.5} holdR="pen" rightArm={osc(c.sec, 0.6, 72, 92)} mood="stern" /></Bureau><g transform={`translate(1300 640) rotate(${osc(c.sec, 2, 3, 7)})`}><g {...S}><rect x={-140} y={-190} width={300} height={400} fill="#000" opacity={0.22} stroke="none" /><rect x={-150} y={-200} width={300} height={400} rx={6} fill="#fdf6e2" /><text y={-140} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK} stroke="none">SYMPHONY</text>{[0, 1, 2, 3].map((r) => <g key={r} transform={`translate(0 ${-90 + r * 70})`}>{[0, 1, 2, 3, 4].map((l) => <path key={l} d={`M -124 ${l * 8} H 124`} strokeWidth={1.8} stroke="#6b5536" />)}{[-96, -52, -8, 36, 80].map((q, i) => <g key={q}><ellipse cx={q} cy={[8, 22, 14, 28, 10][(i + r) % 5]} rx={7} ry={5} fill={INK} stroke="none" /><path d={`M ${q + 6} ${[8, 22, 14, 28, 10][(i + r) % 5]} v -26`} strokeWidth={3} /></g>)}</g>)}<path d={`M -120 -70 L ${-120 + 240 * ramp(c.abs, c.from + 0.6, 0.5)} ${-70 + 130 * ramp(c.abs, c.from + 0.6, 0.5)}`} stroke="#c8262c" strokeWidth={10} fill="none" /><path d={`M -120 100 q 60 -40 120 0 t 120 0`} stroke="#c8262c" strokeWidth={8} fill="none" opacity={ramp(c.abs, c.from + 1.3, 0.4)} /></g></g></Stage>;
const lecture = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.09} focus={[960, 560]} over={<><Chip text="KREMLIN · JANUARY 1948" o={ramp(c.abs, wf(429, "January") - 0.2)} /><Tag x={1580} y={82} text="70 COMPOSERS, ONE LECTURE" o={ramp(c.abs, wf(429, "seventy") - 0.2)} size={29} /></>}>
    <Lecture /><F k="zhdanov44" x={960} y={960} s={1.12} rightArm={osc(c.sec, 0.8, 96, 142)} mood="angry" />
  </Stage>
);
const inroom = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[760, 620]} over={<Tag x={960} y={82} text="DMITRI SHOSTAKOVICH, IN THE ROOM" o={ramp(c.abs, wf(430, "Dmitri") - 0.3)} size={42} />}>
    <Panel c="#8a3a3a" c2="#9a4646" dado="#5a2a24" floor="#8a5a3a" />{[["editor", 250, "#4a5a4a"], ["swede", 1010, "#4a3a5a"]].map(([k, x, q], i) => <F key={k} k={k as string} coat={q as string} glasses={false} x={x as number} y={1050} s={1.24} holdR="none" rightArm={14} mood="worried" nod={osc(c.sec, 2.2, 4, 12, i)} />)}<F k="shosta48" x={630} y={1062} s={1.56} mood="stern" nod={osc(c.sec, 3, 0, 5)} /><F k="zhdanov44" x={1540} y={1056} s={1.5} facing={-1} rightArm={osc(c.sec, 0.7, 84, 122)} mood="angry" />
  </Stage>
);
const silence = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.08} focus={[960, 640]} over={<Tag x={960} y={82} text="NOBODY MENTIONS HELSINKI" o={ramp(c.abs, wf(431, "neither") - 0.2)} size={44} />}>
    <Panel c="#8a3a3a" c2="#9a4646" dado="#5a2a24" floor="#8a5a3a" /><F k="shosta48" x={420} y={1056} s={1.52} facing={-1} mood="worried" look={1} /><F k="zhdanov44" x={1500} y={1056} s={1.52} rightArm={18} leftArm={18} mood="calm" look={-1} /><g {...S}><path d="M 960 860 V 1040 M 960 1040 L 880 1064 M 960 1040 L 1040 1064" strokeWidth={14} fill="none" /></g><g transform={`translate(960 690) rotate(${osc(c.sec, 2.6, -1.5, 1.5)})`}><Score x={0} y={0} s={1.0} /></g>
  </Stage>
);
const emptydesk = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.09} focus={[960, 620]} over={<Tag x={960} y={82} text={c.abs > wf(433, "But") - 0.1 ? "BUT THERE WAS GOING TO BE ONE" : c.abs > wf(432, "never") - 0.7 ? "HE NEVER SAW HIS PARADE" : "AUGUST 1948"} o={ramp(c.abs, wf(432, "August") - 0.2)} size={44} />}>
    <Bureau front={<g><g transform="translate(980 684) rotate(-3)"><Score x={0} y={0} s={0.92} /></g><path d="M 1240 866 l 96 -26" stroke={INK} strokeWidth={12} strokeLinecap="round" /></g>}>{null}</Bureau>
  </Stage>
);

const A = (pts: number[][]) => pts as LL[];
export const c15: Shot[] = [
  { b: 405, kind: "draw", note: "Stalin proposes a treaty of friendship", draw: proposal, sfx: [[0.15, "paper"]] },
  { b: 406, kind: "draw", note: "Two locked doors: Hungary and Romania", draw: told },
  { b: 407, kind: "draw", note: "Paasikivi and the clock: he does not hurry", draw: slow, sfx: [[0.2, "clock"]] },
  { b: 408, kind: "draw", note: "The Finns write their own draft: we defend our own land", draw: own, sfx: [[0.45, "card"]] },
  { b: 409, kind: "draw", note: "The Finnish draft, line by line", draw: terms, sfx: [[0.15, "pin"], [0.45, "pin"], [0.8, "pin"]] },
  { b: 411, kind: "draw", note: "Moscow: the delegation covers its ears", draw: waited },
  { b: 412, kind: "draw", note: "No shouting: Molotov agrees to work from the Finnish version", draw: none, sfx: [[0.35, "stamp"]] },
  { b: 413, kind: "draw", note: "Archive photo: the signing, 6 April 1948", draw: signing, sfx: [[0.02, "archive"]] },
  { b: 413, w: 7, kind: "draw", note: "Kremlin dinner: Stalin stands up with a glass", draw: dinner },
  { b: 414, kind: "draw", note: "A Finn and a Russian glare across the border", draw: distrust },
  { b: 415, kind: "draw", note: "Stalin's toast: full equality, and the small nations", draw: toast, sfx: [[0.15, "paper"], [0.4, "paper"]] },
  { b: 416, kind: "draw", note: "Three plates with bitten flags: Estonia, Latvia, Lithuania", draw: eaten, sfx: [[0.5, "card"]] },
  { b: 417, kind: "draw", note: "Rumors in the streets of Helsinki", draw: rumors, sfx: [[0.4, "pin"], [0.7, "pin"]] },
  {
    b: 418, kind: "map", map: "gulf", note: "Map: army and navy units move close to Helsinki", c0: [24.9, 60.2], z0: 1.9, c1: [24.94, 60.18], z1: 2.3, date: "SPRING 1948",
    layers: [reg("fin44", "rgba(63,138,224,0.5)"), reg("porkkala", "rgba(214,38,44,0.8)"), city("helsinki", "Helsinki", -80, -30), { arrow: A([[25.2, 60.72], [25.12, 60.54], [25.04, 60.36]]), color: "#fff", w: 18, t: wf(418, "army") - 0.2, dur: 1 }, name([25.5, 60.56], "ARMY UNITS", 52, { t: wf(418, "army") }), { arrow: A([[25.75, 59.92], [25.4, 59.98], [25.08, 60.1]]), color: "#8fd0ff", w: 18, t: wf(418, "navy") - 0.2, dur: 1 }, name([25.6, 59.8], "NAVY UNITS", 52, { color: "#cfe9ff", t: wf(418, "navy") }), name([24.15, 59.88], "SOVIET BASE", 44, { color: "#ffd9d0" })],
  },
  { b: 419, kind: "draw", note: "Historians look for the plan: none found", draw: noplan, sfx: [[0.75, "card"]] },
  { b: 420, kind: "draw", note: "Finnish communists stare at a silent telephone", draw: phone },
  { b: 421, kind: "draw", note: "Archive photo: the protest after Leino's dismissal; host", draw: protest, sfx: [[0.02, "archive"]] },
  { b: 422, kind: "draw", note: "The communists leave with their suitcases", draw: out },
  { b: 424, kind: "draw", note: "The third door closes from the inside, a ballot box in front of it", draw: third, sfx: [[0.3, "stamp"], [0.85, "card"]] },
  { b: 425, kind: "draw", note: "Stalin at night with the crossed-out plan", draw: sorry },
  { b: 426, kind: "draw", note: "Stalin and an hourglass: he thought he had time", draw: time },
  { b: 428, kind: "draw", note: "Zhdanov corrects music", draw: again, sfx: [[0.3, "paper"]] },
  { b: 429, kind: "draw", note: "January 1948: Zhdanov lectures the composers", draw: lecture },
  { b: 430, kind: "draw", note: "Shostakovich in the room, Zhdanov wags a finger", draw: inroom },
  { b: 431, kind: "draw", note: "The old score hangs between the two; both look away", draw: silence, sfx: [[0.1, "paper"]] },
  { b: 432, kind: "draw", note: "Zhdanov's empty desk with the score on it", draw: emptydesk },
];
