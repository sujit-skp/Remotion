// Chapter 2 "The First Letter" (1:06–4:22, b18–b60).
import type { Ctx, Shot } from "../../../kit/film";
import { CA, NEW, PL, US, reg } from "../kit";
import { Big, Chip, Country, Envelope, F, Fir, Hall, INK, March, Mailbox, Narrator, P, Photo, QuebecWalls, Room, S, Say, Sheet, Snow, Stage, TITLE, Table, Tag, Water, Words, lerp, osc, popIn, ramp, wf } from "../draw";

const congress = (c: Ctx) => <Photo c={c} n="am_congress.jpg" cap="CARPENTERS’ HALL, PHILADELPHIA" sub="where the First Continental Congress met in 1774" focus={[0.5, 0.4]} w={1180} />;
const Church: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...S}><rect x={-150} y={-230} width={300} height={230} fill="#f3ead2" /><path d="M -176 -226 L 0 -350 L 176 -226 Z" fill="#c8322c" /><rect x={-46} y={-420} width={92} height={150} fill="#f3ead2" /><path d="M -58 -416 L 0 -580 L 58 -416 Z" fill="#8a9aa8" /><path d="M 0 -640 V -576 M -20 -618 H 20" strokeWidth={8} /><path d="M -36 0 V -96 Q 0 -140 36 -96 V 0 Z" fill="#6a3f2a" />{[-104, 104].map((q) => <path key={q} d={`M ${q - 22} -90 V -150 Q ${q} -180 ${q + 22} -150 V -90 Z`} fill="#8fc4e0" strokeWidth={4} />)}</g>;
const british = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[1000, 560]} over={<><Tag x={960} y={86} text="QUEBEC: BRITISH, BUT ONLY JUST" o={ramp(c.abs, wf(20, "British") - 0.3)} size={40} /></>}>
    <QuebecWalls sec={c.sec} /><F k="habitant" x={420} y={1070} s={1.4} mood="stern" rightArm={osc(c.sec, 1.8, 90, 122)} /><F k="habitante" x={760} y={1080} s={1.34} rightArm={osc(c.sec, 1.6, 30, 60)} />
    <F k="redcoat" x={1500 - 60 * c.sec} y={1050} s={1.3} facing={-1} walk={c.sec * 7} />
  </Stage>
);
const church = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.09} focus={[1100, 620]} over={<Tag x={960} y={92} text="FRENCH-SPEAKING · CATHOLIC" o={ramp(c.abs, wf(22, "French") - 0.3)} size={40} />}>
    <Country sec={c.sec} id="c2ch" /><Church x={1230} y={900} s={1.05} /><F k="cure" x={1560} y={1060} s={1.3} mood="calm" facing={-1} rightArm={osc(c.sec, 1.8, 40, 70)} />
    <F k="habitante" x={330 + 50 * c.sec} y={1070} s={1.34} walk={c.sec * 6} /><F k="habitant" x={640 + 50 * c.sec} y={1080} s={1.34} mood="calm" walk={c.sec * 6 + 1} />
  </Stage>
);
const write = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Chip text="PHILADELPHIA · OCTOBER 26, 1774" o={ramp(c.abs, c.from + 0.1)} /></>}>
    <Hall c="#d8e0e4" /><F k="delegate" x={470} y={1010} s={1.4} rightArm={osc(c.sec, 0.8, 52, 66)} nod={5} /><F k="delegate2" x={1010} y={1010} s={1.34} mood="happy" rightArm={osc(c.sec, 1.4, 60, 90)} /><F k="delegate" x={1500} y={1010} s={1.34} facing={-1} coat="#26508f" hairColor="#5a3a22" mood="happy" holdR="none" rightArm={osc(c.sec, 1.7, 50, 100)} />
    <Table y={930} /><path d="M 560 960 L 600 896 L 880 896 L 868 960 Z" fill="#fdf6e2" {...S} /><path d="M 624 916 H 850 M 612 936 H 780" stroke="#24407a" strokeWidth={4} />
  </Stage>
);
const pamphlet = (c: Ctx) => <Photo c={c} n="letters.jpg" cap="THE LETTER, IN FRENCH" sub="“Lettre adressée aux habitans de la province de Québec”, 1774" w={530} h={850} focus={[0.5, 0]} zoom={1.08}><Big c={c} x={1460} y={330} at={wf(25, "eighteen") - 0.2} text="18" sub="PAGES" size={190} /></Photo>;
const small = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[420, 640]} over={<Words c={c} x={740} y={140} w={1120} size={58} color={P.crimson} lines={["“YOU ARE A SMALL PEOPLE,", "COMPARED TO THOSE WHO", "WITH OPEN ARMS INVITE YOU", "INTO A FELLOWSHIP.”"]} at={[wf(28, "You"), wf(28, "compared"), wf(28, "with"), wf(28, "into")]} who="Congress to the inhabitants of Quebec, October 1774" />}>
    <Room c="#7a6a4a" c2="#867656" /><F k="habitant" x={400} y={1070} s={1.5} holdR="papers" rightArm={osc(c.sec, 1.5, 62, 76)} mood={c.abs > wf(28, "small") ? "angry" : "surprised"} />
  </Stage>
);
const choice = (c: Ctx) => {
  const a = ramp(c.abs, wf(28, "friends") - 0.5), b = ramp(c.abs, wf(28, "inveterate") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={420} y={92} text="“UNALTERABLE FRIENDS”" o={a} size={38} /><Tag x={1460} y={92} text="“INVETERATE ENEMIES”" o={b} size={38} /></>}>
      <Country sec={c.sec} id="c2x" trees={false} /><rect x={960} y={-60} width={1100} height={1200} fill="#4a1f24" opacity={0.42 * b} />
      <F k="delegate" x={330} y={1060} s={1.4} holdR="none" mood="happy" rightArm={osc(c.sec, 1.4, 92, 112)} leftArm={osc(c.sec, 1.4, 92, 112)} />
      <F k="habitant" x={960} y={1075} s={1.4} holdR="papers" rightArm={70} mood="worried" look={b > 0.5 ? 1 : -1} nod={osc(c.sec, 2, -4, 4)} />
      {b > 0 && <g opacity={b}><F k="continental" x={1440} y={1055} s={1.3} facing={-1} mood="angry" /><F k="continental" x={1720} y={1075} s={1.36} facing={-1} mood="stern" coat="#5a6a7a" /></g>}
    </Stage>
  );
};
const two = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Tag x={480} y={92} text="OCTOBER 21 · TO BRITAIN" o={ramp(c.abs, c.from + 0.3)} size={34} /><Tag x={1440} y={92} text="OCTOBER 26 · TO QUEBEC" o={ramp(c.abs, wf(31, "Quebec") - 0.5)} size={34} /></>}>
    <Hall c="#d8e0e4" /><F k="delegate" x={960} y={1010} s={1.46} holdR="none" mood="smug" rightArm={osc(c.sec, 1.6, 78, 96)} leftArm={osc(c.sec, 1.6, 78, 96, 1)} /><Table y={940} />
    <Envelope x={440} y={690} s={0.78} rot={-5} year="1774" from="CONGRESS" to="The British" seal="#26508f" /><g opacity={ramp(c.abs, wf(31, "Quebec") - 0.5)}><Envelope x={1480} y={690} s={0.78} rot={5} year="1774" from="CONGRESS" to="The Canadians" /></g>
  </Stage>
);
const dinner = (c: Ctx) => {
  const o = c.abs > wf(32, "insult");
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 700]} over={<Words c={c} x={330} y={36} w={1260} size={46} color={P.crimson} lines={["“MURDER, AND REBELLION,", "THROUGH EVERY PART OF THE WORLD”"]} at={[wf(32, "murder"), wf(32, "through")]} who="Congress to the people of Great Britain, on the Catholic religion, October 21, 1774" />}>
      <Room c="#8a4a3a" c2="#965644" /><F k="delegate2" x={400} y={1000} s={1.34} mood="happy" rightArm={osc(c.sec, 1.4, 70, 100)} /><F k="habitant" x={960} y={1000} s={1.34} mood={o ? "angry" : "calm"} leftArm={o ? 80 : 20} rightArm={o ? osc(c.sec, 0.7, 60, 110) : 30} /><F k="cure" x={1500} y={1000} s={1.34} facing={-1} holdR="none" mood={o ? "angry" : "surprised"} rightArm={o ? osc(c.sec, 0.8, 60, 100) : 40} />
      <Table y={900} top="#fbf6e6" />{[480, 960, 1420].map((x) => <g key={x} transform={`translate(${x} 908)`} {...S}><ellipse rx={96} ry={20} fill="#dfe6ee" /><ellipse cy={-16} rx={54} ry={24} fill="#c98f52" /></g>)}{[720, 1200].map((x) => <g key={x} transform={`translate(${x} 900)`} {...S}><rect x={-14} y={-120} width={28} height={120} fill="#fdf6e2" /><path d="M 0 -178 Q 22 -140 0 -122 Q -22 -140 0 -178 Z" fill="#ffc23a" strokeWidth={4} /></g>)}
    </Stage>
  );
};
const army = (c: Ctx) => {
  const g = ramp(c.abs, wf(33, "army") - 2.6, 0.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={960} y={92} text={g > 0.4 ? "1775: SO AMERICA SENT AN ARMY" : "NO REAL ANSWER CAME"} o={ramp(c.sec, 0.2)} size={42} /></>}>
      <Country t="autumn" sec={c.sec} id="c2a" /><Mailbox x={1640} y={1010} s={1.1} />
      {g < 1 && <g opacity={1 - g}><F k="delegate" x={1230} y={1060} s={1.4} holdR="none" mood="worried" rightArm={osc(c.sec, 1, 80, 100)} nod={osc(c.sec, 1.2, -4, 10)} /></g>}
      {c.abs > wf(33, "army") - 3 && <g transform={`translate(${-1000 + 330 * (c.abs - wf(33, "army") + 3)} 0)`}><March c={{ ...c }} k="continental" n={4} x={0} y={1060} gap={250} s={1.3} v={0} o={{ walk: c.sec * 7, mood: "stern" }} /></g>}
    </Stage>
  );
};
const arnoldP = (c: Ctx) => <Photo c={c} n="arnold.jpg" cap="BENEDICT ARNOLD" sub="still on the American side, leading the other force" w={700} h={850} focus={[0.5, 0.3]} zoom={1.12} />;
const maine = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.08} focus={[960, 700]} over={<><Big c={c} x={480} y={200} at={wf(36, "eleven") - 0.2} text="1,100" sub="SET OUT" /><Big c={c} x={1400} y={200} at={wf(37, "six") - 0.2} text="600" sub="CAME OUT, STARVING" /></>}>
    <Country t="snow" sec={c.sec} id="c2m" /><Snow sec={c.sec} n={50} />{[430, 820, 1180, 1500].map((x, i) => <Fir key={x} x={x} y={830 - (i % 2) * 40} s={1.1} snow />)}
    <F k="arnold" x={1180 + 24 * c.sec} y={1060} s={1.36} walk={c.sec * 5} lean={12} mood="worried" />{[840, 540, 250].map((x, i) => <F key={x} k="continental" x={x + 24 * c.sec} y={1070 - i * 8} s={1.28} walk={c.sec * 4.4 + i} lean={18 + i * 3} holdR={i === 1 ? "cane" : "musket"} nod={10} mood="worried" />)}
  </Stage>
);
const canoe = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={92} text="FARMERS HELPED THEM ACROSS" o={ramp(c.abs, wf(38, "helped") - 0.3)} size={40} />}>
    <QuebecWalls sec={c.sec} night /><Water y={780} c="#27477f" l="#6f93d0" sec={c.sec} />
    <g transform={`translate(${620 + 40 * c.sec} ${900 + 5 * Math.sin(c.sec * 2)})`}>{[-280, 0, 270].map((x, i) => <F key={x} k={i === 1 ? "habitant" : "continental"} x={x} y={90} s={1.22} mood={i === 1 ? "calm" : "worried"} holdR={i === 1 ? "pole" : "none"} rightArm={i === 1 ? osc(c.sec, 1.4, 60, 110) : 20} />)}<path d="M -470 -20 Q -440 60 -360 90 H 360 Q 440 60 470 -20 Q 300 24 0 24 Q -300 24 -470 -20 Z" fill="#c98f52" {...S} /><path d="M -400 26 Q 0 66 400 26" fill="none" {...S} strokeWidth={4} /></g>
  </Stage>
);
const cliff = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.14} focus={[1200, 420]} over={<><Chip text="QUEBEC CITY · DECEMBER 1775" o={ramp(c.abs, c.from + 0.2)} /></>}>
    <QuebecWalls sec={c.sec} /><Snow sec={c.sec} n={40} wind={80} /><F k="continental" x={330} y={1060} s={1.28} rightArm={18} nod={-10} mood="worried" /><F k="arnold" x={620} y={1075} s={1.32} rightArm={osc(c.sec, 1.6, 100, 126)} nod={-8} />
  </Stage>
);
const papers = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={92} text="SIGNED UP UNTIL: DECEMBER 31" o={ramp(c.abs, wf(41, "until") - 0.4)} size={42} />}>
    <Country t="snow" sec={c.sec} id="c2p" /><Snow sec={c.sec} n={40} wind={90} />{[250, 1660].map((x) => <g key={x} transform={`translate(${x} 900)`} {...S}><path d="M -200 0 L 0 -280 L 200 0 Z" fill="#f3ead2" /><path d="M -40 0 L 0 -150 L 40 0 Z" fill="#6b5536" /></g>)}
    <F k="montgomery" x={960} y={1060} s={1.44} holdR="none" mood="worried" rightArm={osc(c.sec, 1.3, 40, 80)} leftArm={osc(c.sec, 1.5, 30, 60)} />{[520, 1420].map((x, i) => <F key={x} k="continental" x={x} y={1070} s={1.32} facing={i ? -1 : 1} holdR="papers" rightArm={osc(c.sec, 1.2, 60, 90, i)} mood={i ? "stern" : "worried"} />)}
  </Stage>
);
const storm = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.1} focus={[1000, 700]} over={<Tag x={520} y={92} text="THE LAST NIGHT OF 1775" o={ramp(c.abs, wf(42, "December") - 0.4)} size={42} />}>
    <QuebecWalls sec={c.sec} night /><g transform={`translate(${30 * c.sec} 0)`}><F k="montgomery" x={960} y={1060} s={1.4} walk={c.sec * 6} lean={14} rightArm={osc(c.sec, 1, 110, 130)} />{[640, 380, 130].map((x, i) => <F key={x} k="continental" x={x} y={1075 - i * 6} s={1.3} walk={c.sec * 6 + i} lean={16} mood="stern" />)}</g><Snow sec={c.sec} n={150} wind={900} />
  </Stage>
);
const death = (c: Ctx) => <Photo c={c} n="quebec1775.jpg" cap="THE DEATH OF GENERAL MONTGOMERY" sub="John Trumbull, painted 1786" focus={[0.45, 0.6]} w={1240} zoom={1.2} mood="surprised" />;
const captured = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 660]} over={<><Tag x={420} y={92} text="ARNOLD: HIT IN THE LEG" o={ramp(c.abs, wf(44, "hit") - 0.3)} size={32} /><Big c={c} x={1712} y={170} at={wf(45, "four") - 0.2} text="400+" sub="TAKEN PRISONER" size={110} /></>}>
    <QuebecWalls sec={c.sec} night /><Snow sec={c.sec} n={90} wind={400} /><F k="arnold" x={330} y={1075} s={1.36} pose="kneel" mood="worried" rightArm={30} leftArm={40} nod={8} />
    {[800, 1060].map((x, i) => <F key={x} k="continental" x={x} y={1065} s={1.28} holdR="none" leftArm={140} rightArm={140} mood="worried" nod={osc(c.sec, 1.4, 0, 8, i)} />)}<F k="redcoat" x={1400} y={1070} s={1.32} facing={-1} mood="stern" rightArm={osc(c.sec, 1.6, 16, 26)} /><F k="habitant" x={1690} y={1070} s={1.3} facing={-1} mood="stern" holdR="musket" rightArm={18} />
  </Stage>
);
const camp = (c: Ctx) => (
  <Stage c={c} z0={1.03} z1={1.1} focus={[1000, 640]} over={<Tag x={520} y={92} text="ALL WINTER, WITH SMALLPOX" o={ramp(c.abs, wf(46, "smallpox") - 0.6)} size={40} />}>
    <QuebecWalls sec={c.sec} />{[170, 560, 950, 1340, 1720].map((x, i) => <g key={x} transform={`translate(${x} ${960 - (i % 2) * 40})`} {...S}><path d="M -170 0 L 0 -240 L 170 0 Z" fill="#f3ead2" /><path d="M -34 0 L 0 -130 L 34 0 Z" fill="#6b5536" /></g>)}
    <F k="continental" x={400} y={1070} s={1.24} pose="sit" holdR="none" nod={14} mood="worried" /><F k="continental" x={1140} y={1075} s={1.26} holdR="none" leftArm={60} lean={12} nod={10} mood="worried" coat="#6a7a8a" /><g transform="translate(760 1040)" {...S}><path d="M -60 0 L 60 -20 M -60 -20 L 60 0" strokeWidth={14} stroke="#5a3a22" /><path d={`M 0 -${110 + 10 * Math.sin(c.sec * 9)} Q 50 -50 26 -14 H -26 Q -50 -50 0 -${110 + 10 * Math.sin(c.sec * 9)} Z`} fill="#ff9a3c" /></g><Snow sec={c.sec} n={50} wind={120} />
  </Stage>
);
const franklinP = (c: Ctx) => <Photo c={c} n="am_franklin.jpg" cap="BENJAMIN FRANKLIN" sub="aged 70 when he rode north, spring 1776" w={700} h={850} focus={[0.5, 0.3]} zoom={1.12} />;
const montreal = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Tag x={480} y={92} text="ARRESTS" o={ramp(c.abs, wf(49, "arresting") - 0.3)} size={38} /><Tag x={1380} y={92} text="PAPER MONEY NOBODY TRUSTED" o={ramp(c.abs, wf(49, "paper") - 0.3)} size={34} /></>}>
    <Country sec={c.sec} id="c2mo" trees={false} /><g transform="translate(960 880)" {...S}>{[-560, -190, 180, 550].map((x, i) => <g key={x} transform={`translate(${x} 0)`}><rect x={-180} y={-300 - 40 * (i % 2)} width={350} height={300 + 40 * (i % 2)} fill={["#d8d0c0", "#cfc4ac"][i % 2]} /><path d={`M -196 ${-296 - 40 * (i % 2)} L -5 ${-420 - 40 * (i % 2)} L 186 ${-296 - 40 * (i % 2)} Z`} fill="#8a4a3a" />{[-110, 60].map((q) => <rect key={q} x={q} y={-230} width={56} height={74} fill="#5f86a0" strokeWidth={4} />)}</g>)}</g>
    <F k="continental" x={320} y={1070} s={1.3} mood="stern" rightArm={18} /><F k="cure" x={560} y={1070} s={1.3} holdR="none" leftArm={70} rightArm={osc(c.sec, 1, 60, 90)} /><F k="continental" x={1180} y={1070} s={1.32} holdR="papers" rightArm={osc(c.sec, 1.2, 80, 96)} mood="smug" coat="#6a7a8a" /><F k="habitant" x={1560} y={1070} s={1.36} facing={-1} mood="angry" rightArm={osc(c.sec, 0.8, 60, 110)} />
  </Stage>
);
const noGold = (c: Ctx) => {
  const g = ramp(c.abs, wf(51, "left") - 0.2, 0.4), h = c.abs - wf(51, "left");
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Tag x={960} y={92} text={g > 0.5 ? "HOME AFTER ABOUT TWO WEEKS" : "NO GOLD"} o={1} size={42} /></>}>
      <Country sec={c.sec} id="c2ng" /><F k="franklin" x={h > 0 ? 960 - 180 * h : 960} y={1060} s={1.46} facing={h > 0 ? -1 : 1} walk={h > 0 ? h * 7 : undefined} mood="worried" leftArm={h > 0 ? 20 : osc(c.sec, 1.4, 70, 96)} rightArm={h > 0 ? 20 : osc(c.sec, 1.4, 70, 96)} />
      <F k="habitante" x={1450} y={1060} s={1.36} facing={-1} mood="stern" rightArm={osc(c.sec, 1.8, 20, 40)} /><F k="habitant" x={1720} y={1070} s={1.36} facing={-1} mood="stern" rightArm={osc(c.sec, 1.2, 70, 110)} />
    </Stage>
  );
};
const door = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[620, 600]} over={<Words c={c} x={960} y={210} w={890} size={50} color="#26508f" lines={["“CANADA, ACCEDING TO", "THIS CONFEDERATION…", "SHALL BE ADMITTED INTO…", "THIS UNION”"]} at={[wf(54, "constitution"), wf(54, "Canada"), wf(54, "join"), wf(54, "Union")]} who="Articles of Confederation, Article XI" />}>
    <Room c="#3f6a86" c2="#4a7896" /><rect x={330} y={190} width={420} height={760} fill="#fff2b8" {...S} /><path d="M 330 190 L 170 130 V 1010 L 330 950 Z" fill="#7a4a28" {...S} /><circle cx={200} cy={590} r={13} fill="#e3b54a" {...S} /><path d="M 290 950 V 150 H 790 V 950 H 750 V 190 H 330 V 950 Z" fill="#a8693c" {...S} /><rect x={400} y={966} width={280} height={56} rx={8} fill="#26508f" {...S} /><text x={540} y={1006} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill="#fff">WELCOME</text>
    <F k="delegate2" x={560} y={952} s={1.2} mood="happy" facing={-1} rightArm={osc(c.sec, 1.5, 80, 110)} />
  </Stage>
);
const loyalists = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.08} focus={[960, 680]} over={<Tag x={960} y={92} text="LOYALISTS: TENS OF THOUSANDS GO NORTH" o={ramp(c.abs, wf(57, "loyal") - 0.4)} size={36} />}>
    <Country t="autumn" sec={c.sec} id="c2l" /><g transform={`translate(${26 * c.sec} 0)`}>
      <g transform="translate(300 1010)" {...S}><path d="M -210 -200 Q 0 -330 210 -200 V -110 H -210 Z" fill="#fbf3df" /><rect x={-220} y={-116} width={440} height={56} fill="#a8693c" />{[-140, 140].map((x) => <g key={x}><circle cx={x} cy={-40} r={62} fill="#c98f52" /><circle cx={x} cy={-40} r={44} fill="none" />{[0, 45, 90, 135].map((a) => <path key={a} transform={`rotate(${a + c.sec * 40} ${x} -40)`} d={`M ${x} -98 V 18`} strokeWidth={5} />)}</g>)}</g>
      <F k="loyalist" x={760} y={1065} s={1.34} walk={c.sec * 6} /><F k="loyalistW" x={1080} y={1070} s={1.34} walk={c.sec * 6 + 1} /><F k="loyalist" x={1400} y={1065} s={1.3} walk={c.sec * 6 + 2} coat="#3f6a5a" hat="none" hair="western" hairColor="#c9c4ba" holdR="suitcase" />
    </g>
  </Stage>
);
void Say; void Sheet; void INK; void lerp; void popIn; void Narrator;

export const c2: Shot[] = [
  { b: 18, kind: "draw", note: "Archive: the First Continental Congress; host", draw: congress, sfx: [[0.02, "archive"]] },
  {
    b: 19, kind: "map", map: "east", note: "Map 1774: the thirteen colonies in blue, the big Province of Quebec in red to the north", c0: [-77, 43.5], z0: 1.25, c1: [-77.5, 44.5], z1: 1.35, date: "October 1774",
    layers: [reg("c13", US, { t: wf(19, "colonies") - 0.3 }), reg("ns", "rgba(232,120,110,0.45)"), reg("nb", "rgba(232,120,110,0.45)"), reg("q1774", CA, { t: wf(19, "very") - 0.3 }), { text: [-78.6, 40.6], label: "ANGRY COLONIES", size: 60, t: wf(19, "angry") }, { city: PL.philadelphia, label: "Philadelphia", dx: 18, dy: 34, t: wf(19, "Philadelphia") - 0.2 }, { text: [-78.5, 47.6], label: "PROVINCE OF QUEBEC", size: 76, color: "#fff", t: wf(19, "Province") - 0.2 }],
  },
  { b: 20, kind: "draw", note: "Quebec under the British flag of the time; a redcoat walks past two unimpressed French Canadians", draw: british, sfx: [[0.2, "card"]] },
  { b: 22, kind: "draw", note: "Farm families walk to a village church; the priest greets them", draw: church, sfx: [[0.3, "card"]] },
  { b: 24, kind: "draw", note: "Congress writes to Quebec, pleased with itself", draw: write, sfx: [[0.3, "paper"]] },
  { b: 25, at: wf(25, "translated") - 0.2, kind: "draw", note: "Archive: the French edition of the letter; 18 PAGES; host", draw: pamphlet, sfx: [[0.02, "archive"], [0.35, "card"]] },
  { b: 27, kind: "close", note: "Host close-up: WARM. CLEVER. AND THEN…", heading: "WARM. CLEVER. AND THEN…", mood: "smug" },
  { b: 28, kind: "draw", note: "A Quebec farmer reads the “small people” line and does not like it", draw: small, sfx: [[0.1, "card"]] },
  { b: 28, at: wf(28, "And") - 0.1, kind: "draw", note: "The choice: open arms on one side, muskets on the other, the farmer in the middle", draw: choice, sfx: [[0.6, "card"], [0.82, "stamp"]] },
  { b: 29, kind: "close", note: "Host close-up: QUITE AN INVITATION", heading: "QUITE AN INVITATION", mood: "grumpy" },
  { b: 30, kind: "draw", note: "Two envelopes from the same Congress in the same week: to Britain and to Quebec", draw: two, sfx: [[0.25, "paper"], [0.75, "paper"]] },
  { b: 32, kind: "draw", note: "A dinner table: the host quotes the other letter, the guests are furious", draw: dinner, sfx: [[0.22, "card"], [0.8, "stamp"]] },
  { b: 33, kind: "draw", note: "The empty mailbox; then an army marches past it", draw: army, sfx: [[0.6, "map"]] },
  {
    b: 34, kind: "map", map: "east", note: "Map 1775: two arrows, one to Montreal, one through Maine to Quebec", c0: [-72.8, 44.3], z0: 2.1, c1: [-72.4, 44.9], z1: 2.35, date: "Autumn 1775",
    layers: [reg("c13", US), reg("q1774", CA), { arrow: [[-73.76, 42.75], [-73.4, 43.9], [-73.45, 45.25]], t: wf(34, "One") - 0.2, color: "#4f8fff", w: 15 }, { city: PL.montreal, label: "Montreal", dx: -150, dy: -20, t: wf(34, "Montreal") - 0.2 }, { arrow: [[-70.9, 42.5], [-69.7, 43.6], [-69.9, 44.9], [-70.7, 45.8], [-71.1, 46.65]], t: wf(35, "other") - 0.2, color: "#4f8fff", w: 15, dur: 1.2 }, { city: PL.quebec, label: "Quebec City", dx: 20, dy: -14, at: 0.1 }, { text: [-68.3, 45.4], label: "MAINE", size: 46, at: 0.1 }],
  },
  { b: 35, at: wf(35, "led") + 0.1, kind: "draw", note: "Archive: Benedict Arnold; host", draw: arnoldP, sfx: [[0.05, "archive"]] },
  { b: 36, kind: "draw", note: "Arnold's starving men lean through the snow: 1,100 set out, 600 came out", draw: maine, sfx: [[0.15, "card"], [0.45, "card"]] },
  { b: 38, kind: "draw", note: "Night on the Saint Lawrence: a farmer poles two soldiers across", draw: canoe, sfx: [[0.1, "sea"]] },
  { b: 40, kind: "draw", note: "Quebec City on its cliff; two Americans look up", draw: cliff },
  { b: 41, kind: "draw", note: "Two soldiers hold up their papers to General Montgomery: signed up until December 31", draw: papers, sfx: [[0.6, "card"]] },
  { b: 42, kind: "draw", note: "The attack in the blinding snowstorm", draw: storm, sfx: [[0.05, "map"]] },
  { b: 43, kind: "draw", note: "Archive: Trumbull's painting of Montgomery's death; host", draw: death, sfx: [[0.03, "archive"], [0.6, "boom"]] },
  { b: 44, kind: "draw", note: "Arnold wounded, his men with their hands up; 400+ taken prisoner", draw: captured, sfx: [[0.5, "card"]] },
  { b: 46, kind: "draw", note: "The winter camp under the walls: tents, a fire, sick men", draw: camp },
  { b: 47, kind: "draw", note: "Archive: Benjamin Franklin; host", draw: franklinP, sfx: [[0.03, "archive"]] },
  { b: 49, kind: "draw", note: "Montreal: a priest under arrest, a farmer refuses paper money", draw: montreal, sfx: [[0.3, "card"], [0.7, "card"]] },
  { b: 50, kind: "draw", note: "Franklin shows empty hands and walks home", draw: noGold, sfx: [[0.55, "map"]] },
  { b: 53, kind: "draw", note: "An open door with a WELCOME mat; Article XI appears line by line", draw: door, sfx: [[0.25, "paper"], [0.6, "pin"]] },
  { b: 56, kind: "close", note: "Host close-up: SOMETHING ELSE CAME THROUGH THE DOOR", heading: "SOMETHING ELSE CAME THROUGH", mood: "smug" },
  { b: 57, kind: "draw", note: "Loyalist families walk north beside a covered wagon", draw: loyalists, sfx: [[0.4, "card"]] },
  {
    b: 58, kind: "map", map: "east", note: "THE MAP GROWS, 1: New Brunswick 1784, Upper Canada 1791", c0: [-75.5, 46], z0: 1.2, c1: [-76, 45.8], z1: 1.32, date: "1791",
    layers: [reg("c13", US), reg("qc", CA), reg("ns", CA), reg("pe", CA), reg("nb", NEW, { t: wf(58, "Brunswick") - 0.3 }), reg("on", NEW, { t: wf(58, "Upper") - 0.3 }), { text: [-63.2, 48.9], label: "NEW BRUNSWICK · 1784", size: 44, t: wf(58, "Brunswick") }, { text: [-84.6, 47.3], label: "UPPER CANADA · 1791", size: 48, color: "#fff", t: wf(58, "Upper") }, { arrow: [[-74.5, 41.5], [-75.8, 43.3], [-77.4, 44.5]], t: wf(59, "filled") - 0.3, color: "#ffd84a", w: 13 }, { arrow: [[-71.3, 42.6], [-68.6, 43.6], [-66.4, 45.4]], t: wf(59, "filled"), color: "#ffd84a", w: 13 }],
  },
  { b: 60, kind: "close", note: "Host close-up: NOT IN A HURRY TO DO IT AGAIN", heading: "NOT IN A HURRY TO DO IT AGAIN", mood: "smug" },
];
