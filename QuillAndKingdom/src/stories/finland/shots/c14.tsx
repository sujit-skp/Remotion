// Chapter 14 "The Man Who Ordered the Music" (30:22–32:50, b373–b404).
import type { Ctx, Shot } from "../../../kit/film";
import { PL, SAT, SU, reg } from "../kit";
import { Horse } from "../../ottoman/setsOtt";
import { Archive, BallotBox, Big, Bureau, Cabinet, Chip, Cloth, Commission, Country, F, Frame, Helsinki, INK, Letter, Panel, Photo, Pres, S, Say, Score, Shelf, Stage, TITLE, Tag, Talk, Tank, Words, lerp, osc, popIn, ramp, wf } from "../draw";

const arrives = (c: Ctx) => {
  const w = ramp(c.abs, c.from + 0.1, 3.4);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[960, 640]} over={<><Chip text="HELSINKI · AUTUMN 1944" o={ramp(c.abs, wf(373, "autumn") - 0.2)} /><Tag x={1310} y={82} text="ZHDANOV, IN HELSINKI AT LAST" o={ramp(c.abs, wf(373, "Zhdanov") - 0.2)} size={42} /></>}>
      <Helsinki sec={c.sec} flag /><F k="zhdanov44" x={lerp(-180, 990, w)} y={1056} s={1.54} walk={w < 1 ? c.sec * 8 : undefined} rightArm={w < 1 ? 40 : osc(c.sec, 1.3, 80, 110)} />{[0, 1].map((i) => <F key={i} k="official" x={lerp(-480, 500, w) - i * 260} y={1050} s={1.24} holdR="suitcase" rightArm={18} walk={w < 1 ? c.sec * 8 + i + 1 : undefined} mood="calm" />)}<F k="editor" x={1560} y={1054} s={1.34} facing={-1} mood="surprised" rightArm={osc(c.sec, 1.2, 50, 74)} />
    </Stage>
  );
};
const guardOf = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={82} text="HE GREETS THEM IN FINNISH" o={ramp(c.abs, wf(375, "greeted") - 0.2)} size={44} />}>
    <Commission sec={c.sec} />{[900, 1180, 1460, 1740].map((x, i) => <F key={x} k="guard" x={x} y={1050} s={1.12} facing={-1} mood={i === 0 ? "surprised" : "calm"} nod={osc(c.sec, 2, 0, 4, i)} />)}<F k="zhdanov44" x={Math.min(430, 200 + 90 * c.sec)} y={1058} s={1.32} walk={c.sec < 2.55 ? c.sec * 7 : undefined} rightArm={c.sec < 2.4 ? 40 : 150} mood="happy" /><Say c={c} x={440} y={498} at={wf(375, "greeted") - 0.1} lines={["(in Finnish)"]} size={40} />
  </Stage>
);
const polite = (c: Ctx) => <Photo c={c} n="zhdanov_tass.jpg" cap="ANDREI ZHDANOV" sub="he had helped to run Stalin’s Great Terror" w={700} h={850} x={960} focus={[0.5, 0.35]} zoom={1.1} host={false} />;
const giant = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.08} focus={[1000, 700]} over={<Tag x={960} y={82} text="PERHAPS THE MOST POWERFUL MAN IN THE COUNTRY" o={ramp(c.abs, wf(377, "most") - 0.4)} size={40} />}>
    <Helsinki sec={c.sec} /><F k="zhdanov44" x={1380} y={1560} s={2.9} facing={-1} rightArm={osc(c.sec, 2.4, 40, 60)} mood="smug" />{[["farmer", 200], ["mother", 430], ["editor", 660]].map(([k, x], i) => <F key={k} k={k as string} x={x as number} y={960} s={0.78} holdR="none" rightArm={osc(c.sec, 1.2, 20, 60, i)} mood="surprised" nod={-8} />)}
  </Stage>
);
const books = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={82} text="BOOKS OUT OF THE LIBRARIES" o={ramp(c.abs, wf(378, "books") - 0.2)} size={44} />}>
    <Archive /><rect x={-60} y={840} width={2040} height={360} fill="#8a7a6a" {...S} />{[0, 1, 2].map((i) => <F key={i} k="official" coat={["#5a5648", "#4a5648", "#5a4a44"][i]} x={260 + i * 560 + 70 * c.sec} y={1050 + (i % 2) * 8} s={1.4} walk={c.sec * 7 + i * 1.3} mood="stern" holdNode={(x, y) => <g {...S} strokeWidth={4}>{["#c8322c", "#26508f", "#e8b84a", "#2f7a55"].map((q, j) => <rect key={q} x={x - 40 + (j % 2) * 7} y={y - 34 - j * 24} width={92} height={24} rx={3} fill={q} />)}</g>} rightArm={62} />)}
  </Stage>
);
const trial = (c: Ctx) => {
  const k = ramp(c.abs, wf(379, "written") - 0.2, 0.4);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={82} text={k > 0.1 ? "A LAW WRITTEN AFTER THE CRIME" : "WARTIME LEADERS ON TRIAL"} o={ramp(c.abs, wf(379, "trial") - 0.3)} size={44} />}>
      <Panel c="#4a4f6a" c2="#565c7a" dado="#4a3226" floor="#6a4a3a" /><g {...S}><rect x={1130} y={700} width={680} height={330} fill="#7a4a28" /><rect x={1100} y={670} width={740} height={44} rx={6} fill="#a8693c" /></g>
      <F k="swede" coat="#1f1d24" trim="#fff" x={1470} y={1000} s={1.34} facing={-1} hair="western" hairColor="#c9c4ba" holdR="papers" rightArm={osc(c.sec, 1.3, 76, 100)} mood="stern" /><g {...S}><rect x={1130} y={760} width={680} height={270} fill="#7a4a28" /><rect x={1100} y={740} width={740} height={40} rx={6} fill="#a8693c" /></g>
      {[["ryti", 300], ["tanner", 620], ["balt", 910]].map(([p, x], i) => <F key={p} k={p as string} x={x as number} y={1056} s={1.36} holdR="none" beard={p === "balt" ? "none" : undefined} rightArm={osc(c.sec, 2, 14, 30, i)} mood={i === 1 ? "angry" : "worried"} nod={osc(c.sec, 2.2, 0, 8, i)} />)}
      <g stroke="#8a5a34" strokeWidth={20} fill="none"><path d="M 60 900 H 1050" /><path d="M 90 900 V 1090 M 1030 900 V 1090" /></g>
    </Stage>
  );
};
const ten = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.08} focus={[900, 640]} over={<Big c={c} x={1430} y={420} at={wf(380, "ten") - 0.3} text="10 YEARS" sub="FOR THE MAN WHO SIGNED THE LETTER" size={130} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#4a5468" />{Array.from({ length: 9 }, (_, r) => <path key={r} d={`M -60 ${r * 108} H 1980 ${Array.from({ length: 10 }, (_, i) => `M ${i * 220 + (r % 2) * 110} ${r * 108} V ${r * 108 + 108}`).join(" ")}`} stroke="#3a4356" strokeWidth={6} fill="none" />)}<rect x={-60} y={930} width={2040} height={260} fill="#2f3646" {...S} />
    <g {...S}><rect x={250} y={150} width={280} height={240} fill="#9fc8e4" />{[0, 1, 2, 3].map((i) => <rect key={i} x={296 + i * 58} y={150} width={16} height={240} fill="#2a2f3a" strokeWidth={3} />)}</g><path d="M 250 390 L 530 390 L 900 930 L 480 930 Z" fill="#cfe4f2" opacity={0.18} />
    <F k="ryti" x={660} y={1040} s={1.46} holdR="none" rightArm={16} mood="worried" nod={osc(c.sec, 3, 6, 13)} /><rect x={330} y={1000} width={110} height={24} fill="#6a5a44" {...S} />
  </Stage>
);
const grumble = (c: Ctx) => {
  const k = popIn(c.abs, wf(381, "Soviet") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={82} text={k > 0 ? "WHY DIDN’T THE TANKS COME ALL THE WAY?" : "OUT OF PRISON, OUT OF HIDING"} o={ramp(c.abs, wf(381, "They") - 0.1)} size={42} />}>
      <Panel c="#7a4a3a" c2="#885646" dado="#4f2f24" floor="#8a5a3a" /><Frame x={1370} y={470} w={860} id="f14t" k={k} rot={1.5} cap="WHAT THEY HAD HOPED FOR"><Helsinki sec={c.sec} />{[0, 1].map((i) => <Tank key={i} x={420 + i * 900 + 40 * c.sec} y={1040} s={1.5} heavy />)}</Frame>
      <F k="communist" x={215} y={1056} s={1.36} rightArm={osc(c.sec, 0.7, 60, 120)} /><F k="communist" hat="none" hair="parted" hairColor="#3a2a1c" coat="#5a5a48" x={510} y={1062} s={1.34} rightArm={osc(c.sec, 1, 20, 50)} /><F k="communist" hat="fedora" hatColor="#5a4a3a" coat="#4a4a5a" x={800} y={1056} s={1.34} facing={k > 0 ? 1 : -1} rightArm={osc(c.sec, 0.8, 50, 100, 1)} />
    </Stage>
  );
};
const own = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[600, 640]} over={<Words c={c} x={830} y={170} w={1010} size={53} color="#8a2a2a" lines={["“EVERY COUNTRY", "MUST WIN ITS OWN VICTORY", "BY ITS OWN FORCES.”"]} at={[wf(382, "Every"), wf(382, "must"), wf(382, "by")]} who="Zhdanov to the Finnish communists" />}>
    <Panel c="#7a4a3a" c2="#885646" dado="#4f2f24" floor="#8a5a3a" /><F k="zhdanov44" x={470} y={1056} s={1.58} rightArm={osc(c.sec, 1.2, 84, 118)} mood="stern" />{[1130, 1430, 1730].map((x, i) => <F key={x} k="communist" hat={i === 1 ? "none" : "fieldcap"} hair={i === 1 ? "parted" : "none"} hairColor="#3a2a1c" coat={["#7a4a3a", "#5a5a48", "#4a4a5a"][i]} x={x} y={1064} s={1.06} facing={-1} rightArm={14} mood="surprised" nod={osc(c.sec, 2, 0, 9, i)} />)}
  </Stage>
);
const backed = (c: Ctx) => <Stage c={c} z0={1.02} z1={1.09} focus={[1180, 540]} over={<Tag x={1300} y={92} text="THE MAN WITH THE SUITCASE" o={ramp(c.abs, wf(383, "Kuusinen") - 0.3)} size={42} />}><Shelf><F k="kuusinen" x={1230} y={560} s={0.74} pose="sit" rightArm={osc(c.sec, 1.4, 20, 60)} mood="worried" /><F k="zhdanov44" x={560} y={1060} s={1.5} rightArm={24} leftArm={18} mood="calm" look={1} /></Shelf></Stage>;
const notank = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 660]} over={<Tag x={960} y={82} text={c.abs > wf(385, "No") - 0.2 ? "NO RIDING IN ON A TANK" : "LESSON LEARNED"} o={ramp(c.abs, wf(384, "learned") - 0.2)} size={46} />}>
    <Country t="autumn" sec={c.sec} id="f14n" /><g transform="translate(1420 930)"><Tank x={0} y={0} s={1.35} heavy /></g><g {...S}><path d="M 1130 930 V 700 H 1700 V 930" fill="none" stroke="#d8c8a0" strokeWidth={10} /><rect x={1240} y={716} width={350} height={104} rx={8} fill="#fdf6e2" /><text x={1415} y={786} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={48} fill="#c8262c" stroke="none">NOT IN USE</text></g>
    <F k="zhdanov44" x={360 + 92 * c.sec} y={1062} s={1.48} walk={c.sec * 7.5} holdR="papers" rightArm={50} mood="calm" />
  </Stage>
);
const duet = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<Tag x={1080} y={82} text="A DEFENSE TREATY, HIS OWN IDEA" o={ramp(c.abs, wf(386, "defense") - 0.2)} size={42} />}>
    <Pres front={<g><path d="M 800 838 l 330 -8 l 16 52 l -340 8 Z" fill="#fdf6e2" {...S} strokeWidth={4} /><path d="M 840 852 l 250 -6 M 842 868 l 180 -4" stroke="#6b5536" strokeWidth={5} /></g>}><F k="mannerheim" x={1240} y={1022} s={1.44} facing={-1} rightArm={osc(c.sec, 1.8, 40, 60)} mood="calm" nod={osc(c.sec, 2, 0, 8)} /><F k="zhdanov44" x={720} y={1022} s={1.46} rightArm={osc(c.sec, 0.9, 70, 116)} mood="happy" lean={6} /></Pres>
  </Stage>
);
const cart = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 700]} over={<Tag x={960} y={82} text="MOLOTOV: THE CART BEFORE THE HORSE" o={ramp(c.abs, wf(387, "Molotov") - 0.1)} size={42} />}>
    <Country t="autumn" sec={c.sec} id="f14c" />
    <g transform="translate(1330 1030)" {...S}><rect x={-230} y={-260} width={440} height={130} fill="#a8693c" /><path d="M -230 -216 H 210 M -230 -172 H 210" strokeWidth={4} />{[-150, 130].map((q) => <g key={q}><circle cx={q} cy={-78} r={78} fill="#7a5636" /><circle cx={q} cy={-78} r={52} fill="none" strokeWidth={5} />{[0, 45, 90, 135].map((a) => <path key={a} transform={`rotate(${a} ${q} -78)`} d={`M ${q} -152 V -4`} strokeWidth={6} />)}<circle cx={q} cy={-78} r={14} fill={INK} /></g>)}<path d="M -230 -190 H -470" strokeWidth={16} stroke="#6a4228" /><rect x={-150} y={-350} width={280} height={92} rx={6} fill="#fdf6e2" /><text x={-10} y={-288} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={48} fill="#c8262c" stroke="none">TREATY</text></g>
    <Horse x={760} y={1036} s={1.5} c="#9a6a3a" cloth="#26508f" /><F k="zhdanov44" x={210} y={1060} s={1.42} rightArm={osc(c.sec, 1.2, 70, 100)} mood="surprised" />
  </Stage>
);
const future = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[600, 620]} over={<Words c={c} x={880} y={240} w={940} size={84} color="#26508f" lines={["“THE MUSIC", "OF THE FUTURE.”"]} at={[wf(388, "music") - 0.2, wf(388, "future") - 0.3]} who="Molotov, about the treaty" />}>
    <Talk map={false}><F k="molotov" x={520} y={1010} s={1.56} rightArm={osc(c.sec, 1.3, 70, 100)} mood="stern" /></Talk>
  </Stage>
);
const stuck = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.12} focus={[960, 560]} over={<Tag x={960} y={82} text={c.abs > wf(390, "stuck") - 0.4 ? "IT IS SAID TO HAVE STUCK" : "ANY WORDS IN THE LANGUAGE…"} o={ramp(c.abs, wf(389, "any") - 0.2)} size={42} />}>
    <Bureau><F k="zhdanov44" x={840} y={1010} s={1.5} rightArm={62} mood="worried" nod={osc(c.sec, 2.4, 2, 10)} /></Bureau><g transform={`translate(1240 640) rotate(${osc(c.sec, 2.6, 3, 7)})`}><Score x={0} y={0} s={1.0} /></g>
  </Stage>
);
const election = (c: Ctx) => {
  const d = (c.sec * 0.55) % 1;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Chip text="MARCH 1945" o={ramp(c.abs, wf(392, "March") - 0.2)} /><Tag x={1200} y={82} text="A FREE ELECTION" o={ramp(c.abs, wf(392, "free") - 0.2)} size={48} /></>}>
      <Panel c="#3f6a8a" c2="#4a7898" dado="#2f5068" floor="#a8693c" /><g transform="translate(1420 190)"><Cloth k="fi" h={170} /></g><g {...S}><rect x={880} y={820} width={330} height={250} fill="#6a4228" /></g><BallotBox x={1045} y={822} s={0.95} drop={d} />
      {[["mother", 640], ["farmer", 390], ["worker", 140]].map(([k, x], i) => <F key={k} k={k as string} x={x as number} y={1056} s={1.36} holdR="papers" rightArm={i === 0 ? 96 : osc(c.sec, 1.6, 44, 60, i)} mood="calm" />)}<F k="zhdanov44" x={1560} y={1056} s={1.46} facing={-1} rightArm={24} leftArm={24} mood="stern" nod={osc(c.sec, 1.8, 0, 7)} />
    </Stage>
  );
};
const leino = (c: Ctx) => <Photo c={c} n="leino.jpg" cap="YRJÖ LEINO, COMMUNIST" sub="minister of the interior from 1945" w={620} h={850} x={560} focus={[0.5, 0.3]} zoom={1.08} mood="surprised"><Big c={c} x={1290} y={430} at={wf(395, "police") - 0.3} text="THE POLICE" size={120} /></Photo>;
const paasi = (c: Ctx) => <Photo c={c} n="paasikivi1945.jpg" cap="JUHO KUSTI PAASIKIVI, 1945" sub="prime minister, and from 1946 president" w={660} h={850} x={760} focus={[0.5, 0.3]} zoom={1.08} mood="happy" />;
const Card: React.FC<{ c: Ctx; a: number; b: number; e: number }> = ({ c, a, b, e }) => <g><rect x={-478} y={-298} width={980} height={620} fill="#000" opacity={0.25} /><rect x={-490} y={-310} width={980} height={620} rx={10} fill="#fdf6e2" {...S} /><path d="M 130 -250 V 270" stroke="#b8a888" strokeWidth={5} /><g transform="translate(300 -262)"><rect x={-14} y={-14} width={172} height={114} fill="#fff" {...S} strokeWidth={4} /><Cloth k="fi" h={86} /></g>{[0, 1, 2].map((i) => <path key={i} d={`M 170 ${20 + i * 74} H 450`} stroke="#b8a888" strokeWidth={5} />)}<g fontFamily={TITLE} fontWeight={900} fontSize={50} fill={INK}><text x={-450} y={-170} opacity={ramp(c.abs, a, 0.4)}>FINLAND CANNOT</text><text x={-450} y={-100} opacity={ramp(c.abs, a + 0.3, 0.4)}>MOVE AWAY.</text><text x={-450} y={40} opacity={ramp(c.abs, b, 0.4)}>SO RUSSIA HAS</text><text x={-450} y={110} opacity={ramp(c.abs, b + 0.3, 0.4)}>TO SLEEP WELL</text><text x={-450} y={180} opacity={ramp(c.abs, e, 0.4)}>AT NIGHT.</text></g></g>;
const postcard = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={82} text="HIS POLICY, IN SHORT" o={ramp(c.abs, wf(397, "policy") - 0.2)} size={42} />}>
    <Panel c="#2f5a7a" c2="#39688a" dado="#6a4228" floor="#8a4a3a" /><F k="paasikivi46" x={360} y={1056} s={1.44} rightArm={osc(c.sec, 1.6, 76, 92)} mood="calm" nod={osc(c.sec, 2, 0, 7)} />
    <g transform={`translate(1210 540) rotate(-2) scale(${popIn(c.abs, wf(397, "postcard") - 0.7) * 1.08})`}><Card c={c} a={wf(398, "Finland") - 0.1} b={wf(398, "So") - 0.1} e={wf(398, "sleep") - 0.1} /></g>
  </Stage>
);
const pride = (c: Ctx) => {
  const k = popIn(c.abs, wf(400, "pride") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={82} text={k > 0 ? "WHERE PRIDE LEADS, HE THOUGHT" : "NOT A PROUD POLICY"} o={ramp(c.abs, wf(400, "proud") - 0.2)} size={42} />}>
      <Panel c="#2f5a7a" c2="#39688a" dado="#6a4228" floor="#8a4a3a" /><Frame x={1250} y={510} w={1080} id="f14p" k={k} grey cap="A PARADE IN YOUR STREET"><Helsinki sec={c.sec} />{[0, 1, 2, 3, 4].map((i) => <F key={i} k="band39" x={-120 + i * 330 + 80 * c.sec} y={1050 + (i % 2) * 8} s={1.4} walk={c.sec * 7 + i} mood="stern" rightArm={74} />)}</Frame>
      <F k="paasikivi46" x={360} y={1056} s={1.48} rightArm={k > 0 ? osc(c.sec, 1.3, 78, 100) : 22} mood={k > 0 ? "stern" : "worried"} nod={osc(c.sec, 1.4, -4, 8)} />
    </Stage>
  );
};
const prague = (c: Ctx) => {
  const g = ramp(c.abs, wf(402, "happened") - 0.4, 2.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Chip text="PRAGUE · FEBRUARY 1948" o={ramp(c.abs, wf(402, "February") - 0.2)} /><Tag x={1330} y={82} text="LESS THAN A WEEK" o={ramp(c.abs, wf(402, "less") - 0.2)} size={46} /></>}>
      <Cabinet c="#6a5a7a" c2="#766688" dado="#4a3a5a"><F k="communist" x={1240} y={1015} s={1.42} facing={-1} rightArm={osc(c.sec, 1, 90, 120)} mood="smug" /></Cabinet><F k="red39" outfit="uniform" coat="#4a5a7a" hat="peaked" hatColor="#4a5a7a" hatBand="#c8262c" x={1640} y={1058} s={1.4} facing={-1} mood="stern" />
      {[0, 1].map((i) => <F key={i} k="balt" beard={i ? "moustache" : "none"} coat={i ? "#5a4a3a" : "#3a3f5a"} x={lerp(760 - i * 300, 220 - i * 330, g)} y={1058} s={1.38} facing={-1} holdR="suitcase" rightArm={18} walk={g < 1 ? c.sec * 7 + i : undefined} mood="worried" />)}
    </Stage>
  );
};
const letterIn = (c: Ctx) => {
  const k = popIn(c.abs, wf(403, "letter") - 0.3), s = c.abs > wf(404, "Stalin") - 0.3;
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[960, 600]} over={<Tag x={960} y={82} text={s ? "FROM STALIN" : "THE SAME MONTH, IN HELSINKI"} o={ramp(c.abs, wf(403, "same") - 0.2)} size={46} />}>
      <Pres><F k="paasikivi46" x={860} y={1024} s={1.46} rightArm={k > 0 ? osc(c.sec, 1.6, 70, 84) : 40} mood={s ? "surprised" : "calm"} /></Pres>{k > 0 && <g transform={`translate(1330 520) scale(${1.2 * k})`}><Letter x={0} y={0} from="MOSCOW, THE KREMLIN" lines={["To President", "Paasikivi"]} rot={4} /></g>}
    </Stage>
  );
};

export const c14: Shot[] = [
  { b: 373, kind: "draw", note: "Autumn 1944: Zhdanov walks into Helsinki with his officials", draw: arrives },
  { b: 374, kind: "card", note: "Host card: planned for December 1939, arrived in the autumn of 1944", title: "NEARLY FIVE YEARS LATE", host: "l", mood: "smug", body: { timeline: [["DEC 1939", "the plan"], ["AUTUMN 1944", "the arrival"]] } },
  { b: 375, kind: "draw", note: "The honor guard; Zhdanov greets the soldiers in Finnish", draw: guardOf },
  { b: 376, kind: "draw", note: "Archive photo: Zhdanov", draw: polite, sfx: [[0.02, "archive"]] },
  { b: 377, kind: "draw", note: "A giant Zhdanov over Helsinki", draw: giant },
  { b: 378, kind: "draw", note: "Officials carry books out of a library", draw: books, sfx: [[0.3, "paper"]] },
  { b: 379, kind: "draw", note: "Finnish wartime leaders in front of a judge", draw: trial },
  { b: 380, kind: "draw", note: "Ryti in a cell: ten years", draw: ten, sfx: [[0.8, "card"]] },
  { b: 381, kind: "draw", note: "Finnish communists grumble about the tanks that did not come", draw: grumble, sfx: [[0.6, "card"]] },
  { b: 382, kind: "draw", note: "Zhdanov's words: every country must win its own victory", draw: own, sfx: [[0.3, "paper"]] },
  { b: 383, kind: "draw", note: "Kuusinen on the shelf with his suitcase; Zhdanov looks away", draw: backed },
  { b: 384, kind: "draw", note: "Zhdanov walks past a parked tank: not in use", draw: notank },
  { b: 386, kind: "draw", note: "Zhdanov talks to Mannerheim about a treaty, all by himself", draw: duet, sfx: [[0.4, "paper"]] },
  { b: 387, kind: "draw", note: "The cart stands before the horse", draw: cart },
  { b: 388, kind: "draw", note: "Molotov's words: the music of the future", draw: future, sfx: [[0.45, "paper"]] },
  { b: 389, kind: "draw", note: "Zhdanov alone with the old score", draw: stuck, sfx: [[0.1, "paper"]] },
  { b: 391, kind: "close", note: "Host close-up: THE SLOW WAY: VOTES", heading: "THE SLOW WAY: VOTES", mood: "smug" },
  { b: 392, kind: "draw", note: "Finns vote, Zhdanov watches", draw: election, sfx: [[0.3, "paper"]] },
  { b: 393, kind: "card", note: "Host card: almost a quarter of the vote", host: "l", mood: "surprised", body: { dots: { n: 12, hi: 3, big: "ALMOST 1 IN 4", caption: "voted for the communists and their allies", cols: 12 } } },
  { b: 394, kind: "draw", note: "Archive photo: Yrjö Leino, minister of the interior: the police; host", draw: leino, sfx: [[0.02, "archive"], [0.75, "card"]] },
  { b: 396, kind: "draw", note: "Archive photo: Paasikivi in 1945; host", draw: paasi, sfx: [[0.02, "archive"]] },
  { b: 397, kind: "draw", note: "Paasikivi's policy on a postcard", draw: postcard, sfx: [[0.35, "paper"]] },
  { b: 399, kind: "card", note: "Host card: the three rules", title: "HOW TO KEEP THEM OUT", host: "l", mood: "smug", body: { list: ["Pay every bill on time", "Keep every promise", "Never give them a reason"] } },
  { b: 400, kind: "draw", note: "Paasikivi and a grey picture: a parade in your street", draw: pride, sfx: [[0.55, "card"]] },
  {
    b: 401, kind: "map", map: "east", note: "Map: Eastern Europe turns red, one country after another", c0: [22, 48.6], z0: 1.02, c1: [21, 48.8], z1: 1.14, date: "1945–1948", tape: "BORDERS SIMPLIFIED",
    layers: [reg("ussr45", SU), ...["pol45", "csr", "hun", "rom", "bul", "egermany"].map((r) => reg(r, SAT)), ...["bul", "rom", "pol45", "hun"].map((r, i) => reg(r, "rgba(200,38,44,0.75)", { t: wf(401, "communists") - 0.3 + i * 0.5 })), { pulse: PL.prague, color: "#ffd24a", t: wf(401, "rest") - 0.6 }],
  },
  { b: 402, kind: "draw", note: "Prague, February 1948: ministers leave, a communist takes the desk", draw: prague },
  { b: 403, kind: "draw", note: "Helsinki: a letter for Paasikivi, from Stalin", draw: letterIn, sfx: [[0.3, "paper"]] },
];
