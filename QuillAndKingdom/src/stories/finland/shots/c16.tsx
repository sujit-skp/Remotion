// Chapter 16 "A Parade in Helsinki" (35:21–38:44, b434–b472).
import type { Ctx, LL, Shot } from "../../../kit/film";
import { P as Pal } from "../../../branding/art";
import { FI, city, name, reg } from "../kit";
import { Big, BorderHalt, Cabinet, Carriage, Chip, Country, F, Flat, Helsinki, INK, Lectern, Letter, P, Panel, Parliament, Photo, Pres, PriceTag, S, Sky, Snow, Stadium, Stage, Stamp, TITLE, Tag, Train, Wagon, Water, Words, lerp, osc, popIn, ramp, star, wf } from "../draw";

const umbrella = (col: string) => (x: number, y: number) => <g {...S} strokeWidth={5} transform={`rotate(-17 ${x} ${y})`}><path d={`M ${x} ${y + 26} V ${y - 250}`} strokeWidth={8} /><path d={`M ${x - 130} ${y - 200} Q ${x - 110} ${y - 330} ${x} ${y - 334} Q ${x + 110} ${y - 330} ${x + 130} ${y - 200} Q ${x + 98} ${y - 226} ${x + 66} ${y - 200} Q ${x + 34} ${y - 226} ${x} ${y - 200} Q ${x - 34} ${y - 226} ${x - 66} ${y - 200} Q ${x - 98} ${y - 226} ${x - 130} ${y - 200} Z`} fill={col} /></g>;
const rain = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<><Chip text="HELSINKI · JULY 19, 1952" o={ramp(c.abs, wf(434, "July") - 0.1)} /><Big c={c} x={1180} y={230} at={wf(434, "seventy") - 0.2} text="70,000" sub="PEOPLE IN THE RAIN" size={118} color="#26508f" /></>}>
    <Stadium sec={c.sec} wall="" />{[["javelin", 760, "#c8322c"], ["passenger", 1130, "#2552c4"], ["editor", 1500, "#f7bd2f"]].map(([k, x, q], i) => <F key={k} k={k as string} x={x as number} y={1056} s={1.3} rightArm={62} holdR="none" holdNode={umbrella(q as string)} mood={i === 2 ? "worried" : "happy"} nod={osc(c.sec, 1.8, -4, 5, i)} />)}
  </Stage>
);
const ready = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[1000, 600]} over={<Tag x={960} y={82} text={c.abs > wf(436, "Olympic") - 0.4 ? "BUILT FOR THE GAMES OF 1940" : "1939: GETTING READY"} o={ramp(c.abs, wf(435, "1939") - 0.2)} size={44} />}>
    <Stadium sec={c.sec} rain={false} wall="HELSINKI 1940" /><F k="worker" x={560} y={1050} s={1.38} rightArm={osc(c.sec, 0.7, 60, 130)} mood="happy" /><F k="farmer" x={930} y={1056} s={1.36} holdR="none" holdNode={(x, y) => <g {...S} strokeWidth={4}><rect x={x - 30} y={y - 20} width={60} height={56} rx={6} fill="#fdfcf6" /><path d={`M ${x - 30} ${y - 20} Q ${x} ${y - 70} ${x + 30} ${y - 20}`} fill="none" strokeWidth={5} /></g>} rightArm={34} walk={c.sec * 5} mood="happy" /><F k="passenger" x={1330} y={1056} s={1.34} facing={-1} rightArm={osc(c.sec, 1.1, 100, 140)} mood="happy" />
  </Stage>
);
const teams = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={82} text="ONE TEAM AFTER ANOTHER" o={ramp(c.abs, wf(438, "teams") - 0.2)} size={44} />}>
    <Stadium sec={c.sec} wall="" />{(["se", "no", "fr", "uk"] as const).map((k, i) => <F key={k} k="athlete" flag={k} coat={["#2f5a8a", "#b8332a", "#26304a", "#7a3a4a"][i]} x={-190 + i * 470 + 90 * c.sec} y={1054 + (i % 2) * 8} s={1.3} walk={c.sec * 7 + i} hairColor={["#c8a05a", "#6a4a2a", "#2a2420", "#8a5a32"][i]} />)}
  </Stage>
);
const firsttime = (c: Ctx) => <Photo c={c} n="soviet_team1952.jpg" cap="THE SOVIET TEAM IN HELSINKI, 19 JULY 1952" sub="its first Olympic Games" w={1180} h={850} x={740} focus={[0.6, 0.68]} zoom={1.14} mood="surprised" />;
const redflag = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={82} text="AND NOBODY SHOT AT THEM" o={ramp(c.abs, wf(440, "nobody") - 0.2)} size={46} />}>
    <Stadium sec={c.sec} /><F k="athlete" x={980 + 70 * c.sec} y={1054} s={1.42} walk={c.sec * 7} />{[0, 1, 2].map((i) => <F key={i} k={i % 2 ? "athlete" : "athleteW"} flag="none" x={640 - i * 300 + 70 * c.sec} y={1056 + (i % 2) * 6} s={1.36} walk={c.sec * 7 + 1 + i} rightArm={i % 2 ? 40 : osc(c.sec, 0.8, 110, 150)} />)}
  </Stage>
);
const javelin = (c: Ctx) => {
  const t = ramp(c.abs, wf(441, "throw") - 0.5, 1.6), th = t > 0 ? t : 0;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={82} text={c.abs > wf(441, "come") - 0.2 ? "THIS TIME, FOR THE JAVELIN" : "A PARADE, 13 YEARS LATE"} o={ramp(c.abs, wf(441, "parade") - 0.2)} size={46} />}>
      <Stadium sec={c.sec} wall="" />{[0, 1].map((i) => <F key={i} k={i ? "athlete" : "athleteW"} flag="none" x={250 + i * 330} y={1056} s={1.34} rightArm={osc(c.sec, 0.8, 90, 140, i)} />)}<F k="athlete" flag="none" x={1000} y={1056} s={1.46} rightArm={th > 0 ? lerp(150, 80, Math.min(1, th * 3)) : 150} lean={th > 0 ? lerp(-8, 12, Math.min(1, th * 3)) : -8} mood="stern" />
      <g transform={`translate(${lerp(1275, 2150, th)} ${540 - 300 * Math.sin(th * Math.PI * 0.55)}) rotate(${lerp(-20, 4, th)})`}><path d="M -210 0 H 190" {...S} strokeWidth={15} /><path d="M -210 0 H 190" stroke="#e8b84a" strokeWidth={8} /><path d="M 186 -11 L 236 0 L 186 11 Z" fill="#c9d1da" {...S} strokeWidth={4} /></g>
    </Stage>
  );
};
const nurmi = (c: Ctx) => <Photo c={c} n="nurmi_torch.jpg" cap="PAAVO NURMI BRINGS IN THE TORCH" sub="Helsinki, 19 July 1952" w={1300} h={780} x={740} focus={[0.7, 0.4]} zoom={1.12} mood="happy" />;
const rush = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={82} text="EVERYBODY RUNS TO SEE HIM" o={ramp(c.abs, wf(443, "broke") - 0.2)} size={44} />}>
    <Stadium sec={c.sec} flame={false} wall="" />{[0, 1, 2].map((i) => <F key={i} k={["editor", "athleteW", "farmer"][i]} flag="none" holdR="none" coat={["#2f5a8a", "#b8332a", "#2f7a55"][i]} hat="none" hair={i === 1 ? "bob" : "western"} hairColor="#6a4a2a" glasses={false} x={Math.min(620 - i * 250, 100 - i * 260 + 260 * c.sec)} y={1054} s={1.24} walk={c.sec * 12 + i} lean={9} rightArm={osc(c.sec, 0.5, 70, 130, i)} mood="happy" />)}<F k="nurmi" x={1080 + 40 * c.sec} y={1056} s={1.46} walk={c.sec * 9} />{[0, 1].map((i) => <F key={i} k="swede" coat={["#c8a24a", "#7a4a86"][i]} x={Math.max(1520 + i * 260, 2000 + i * 280 - 260 * c.sec)} y={1056} s={1.24} facing={-1} walk={c.sec * 12 + i} lean={9} rightArm={osc(c.sec, 0.5, 70, 130, i)} mood="happy" />)}
  </Stage>
);
const stay = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={82} text="BY ONE ACCOUNT, TWO TEAMS STAYED PUT" o={ramp(c.abs, wf(444, "two") - 0.2)} size={42} />}>
    <Stadium sec={c.sec} flame wall="" />{[0, 1, 2].map((i) => <F key={`s${i}`} k={i === 1 ? "athleteW" : "athlete"} flag={i === 0 ? "su" : "none"} x={250 + i * 270} y={1056} s={1.3} rightArm={i === 0 ? 60 : 14} mood="stern" look={1} />)}{[0, 1, 2].map((i) => <F key={`f${i}`} k={i === 1 ? "athleteW" : "athlete"} trim="#26508f" flag={i === 0 ? "fi" : "none"} hairColor={["#d8b06a", "#c8a05a", "#8a6a4a"][i]} x={1130 + i * 270} y={1056} s={1.3} rightArm={i === 0 ? 60 : 14} mood="stern" look={-1} />)}
  </Stage>
);
const opens = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.1} focus={[960, 620]} over={<Tag x={960} y={82} text={c.abs > wf(446, "Juho") - 0.2 ? "JUHO KUSTI PAASIKIVI" : c.abs > wf(446, "eighty") - 0.2 ? "81 YEARS OLD" : "THE PRESIDENT OPENS THE GAMES"} o={ramp(c.abs, wf(445, "opened") - 0.2)} size={46} />}>
    <Stadium sec={c.sec} flame wall="" /><F k="paasikivi46" x={960} y={1020} s={1.56} rightArm={osc(c.sec, 1.4, 60, 96)} mood="happy" /><Lectern x={960} y={1090} s={1.12} label="1952" /><F k="guard" x={420} y={1052} s={1.24} nod={osc(c.sec, 2, 0, 4)} /><F k="guard" x={1500} y={1052} s={1.24} facing={-1} nod={osc(c.sec, 2, 0, 4, 1)} />
  </Stage>
);
const lasttrain = (c: Ctx) => {
  const x = lerp(-1500, 0, ramp(c.sec, 0, 3));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 660]} over={<Chip text="THE BORDER · SEPTEMBER 1952" o={ramp(c.abs, wf(447, "months") - 0.1)} />}>
      <BorderHalt sec={c.sec} /><g transform={`translate(${x} 0)`}><Wagon x={560} y={904} load="cable" s={1.0} /><Wagon x={950} y={904} load="house" s={0.98} /><Wagon x={1340} y={904} load="engine" s={1.0} /></g><F k="engine" x={1750} y={1060} s={1.34} facing={-1} rightArm={osc(c.sec, 0.8, 110, 150)} /><F k="official" x={220} y={1064} s={1.3} rightArm={osc(c.sec, 1, 60, 84)} mood="calm" nod={osc(c.sec, 1, 0, 9)} />
    </Stage>
  );
};
const goods = (c: Ctx) => <Photo c={c} n="reparations_engines.jpg" cap="ENGINES FOR THE SOVIET UNION, TAMPERE, 1951" w={1160} h={860} x={620} focus={[0.6, 0.5]} zoom={1.1} host={false}>{[["SHIPS", "ships"], ["ENGINES", "engines"], ["CABLES", "cables"], ["HOUSES", "houses"]].map(([t, w], i) => <Big key={t} c={c} x={1560} y={230 + i * 200} at={wf(448, w) - 0.15} text={t} size={92} color="#26508f" />)}</Photo>;
const factories = (c: Ctx) => {
  const k = ramp(c.abs, wf(450, "paid") - 0.2, 0.25);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[1000, 640]} over={<Tag x={960} y={82} text={c.abs > wf(450, "still") - 0.3 ? "THE FACTORIES STAY" : "NEW FACTORIES, BUILT TO PAY"} o={ramp(c.abs, wf(450, "new") - 0.2)} size={44} />}>
      <Country t="summer" sec={c.sec} id="f16f" /><g transform="translate(1180 900)" {...S}>{[-300, -170].map((x, i) => <g key={x}><path d={`M ${x - 26} -330 L ${x - 18} -600 H ${x + 18} L ${x + 26} -330 Z`} fill="#b8553a" /><path d={`M ${x - 19} -560 H ${x + 19}`} strokeWidth={14} stroke="#fdf6e2" />{[0, 1, 2].map((q) => <ellipse key={q} cx={x + 30 * q + 12 * Math.sin(c.sec * 1.4 + q + i)} cy={-630 - q * 52} rx={36 + q * 16} ry={24 + q * 9} fill="#dfe4ea" strokeWidth={3} opacity={0.9 - q * 0.2} />)}</g>)}<path d="M -380 0 V -340 L -190 -430 V -340 L 0 -430 V -340 L 190 -430 V -340 L 380 -430 V 0 Z" fill="#d8784a" />{[-330, -200, -70, 60, 190].map((x) => <rect key={x} x={x} y={-270} width={90} height={100} fill="#bfe6f5" />)}<rect x={-70} y={-130} width={150} height={130} fill="#5a3222" /></g>
      <F k="worker" x={330} y={1056} s={1.4} rightArm={osc(c.sec, 0.8, 60, 120)} mood="happy" /><F k="engine" x={680} y={1060} s={1.36} rightArm={osc(c.sec, 1, 100, 140)} />{k > 0 && <g transform="translate(1640 760)"><rect x={-130} y={-170} width={260} height={340} rx={6} fill="#fdf6e2" {...S} /><text y={-104} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>THE BILL</text><path d="M -96 -60 H 96 M -96 -20 H 96 M -96 110 H 60" stroke="#b8a888" strokeWidth={6} /><Stamp x={0} y={50} t="PAID" k={k} size={64} c="#2f7a55" /></g>}
    </Stage>
  );
};
const engine = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 660]} over={<Tag x={960} y={82} text="A SOVIET ENGINE TAKES OVER" o={ramp(c.abs, wf(452, "Soviet") - 0.3)} size={44} />}>
    <BorderHalt sec={c.sec} sign="KAUKLAHTI" /><g transform={`translate(${lerp(150, 760, ramp(c.sec, 0, 2.6))} 904)`}><Train x={0} y={0} s={1.3} sec={c.sec < 2.6 ? c.sec : 2.6} /><path transform="translate(150 -140)" d={star(0, 0, 32)} fill="#f7d417" {...S} strokeWidth={4} /></g><F k="red44" x={1750} y={1062} s={1.34} facing={-1} mood="stern" nod={osc(c.sec, 2, 0, 5)} /><F k="engine" x={280} y={1064} s={1.32} rightArm={osc(c.sec, 1.6, 20, 40)} mood="stern" />
  </Stage>
);
const shutters = (c: Ctx) => <Photo c={c} n="porkkala_tunnel_smooth.jpg" cap="CLOSING THE SHUTTERS" sub="the Porkkala line, between 1944 and 1956" w={860} h={860} x={960} focus={[0.6, 0.6]} zoom={1.08} host={false} />;
const dark = (c: Ctx) => {
  const o = ramp(c.abs, wf(454, "opened") - 0.3, 0.9);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={76} text={o > 0.3 ? "AND IT WAS FINLAND AGAIN" : "IN THE DARK, IN YOUR OWN COUNTRY"} o={ramp(c.abs, wf(453, "dark") - 0.3)} size={42} />}>
      <g transform={`translate(0 ${3 * Math.sin(c.sec * 14)})`}><Carriage sec={c.sec} open={o} /><F k="passenger" x={400} y={1010} pose="sit" mood={o > 0.5 ? "happy" : "worried"} nod={osc(c.sec, 1.6, 0, 6)} rightArm={o > 0.5 ? osc(c.sec, 1, 90, 120) : 30} /><F k="editor" x={1600} y={1010} pose="sit" facing={-1} mood={o > 0.5 ? "happy" : "worried"} nod={osc(c.sec, 1.6, 0, 6, 1)} /></g>{o < 1 && <rect x={-60} y={-60} width={2040} height={1200} fill="#0a0f1e" opacity={0.38 * (1 - o)} />}
    </Stage>
  );
};
const back = (c: Ctx) => <Photo c={c} n="porkkala_return.jpg" cap="FINNISH SOLDIERS RETURN TO PORKKALA, 1956" w={1160} h={840} x={640} focus={[0.5, 0.4]} zoom={1.1} host={false}><Big c={c} x={1560} y={470} at={wf(455, "thirty") - 0.2} text="38 YEARS" sub="AHEAD OF TIME" size={112} color="#26508f" /></Photo>;
const both = (c: Ctx) => <Photo c={c} n="kekkonen_paasikivi1955_smooth.jpg" cap="PAASIKIVI (RIGHT) WITH URHO KEKKONEN, 1955" sub="Paasikivi died in December 1956" w={1000} h={850} x={960} focus={[0.5, 0.35]} zoom={1.08} host={false} />;
const rent = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[1000, 620]} over={<Tag x={960} y={82} text="FREEDOM COMES WITH RENT" o={ramp(c.abs, wf(457, "freedom") - 0.1)} size={46} />}>
    <Country t="summer" sec={c.sec} id="f16r" /><g transform="translate(1080 900)" {...S}><rect x={-280} y={-280} width={560} height={280} fill="#c8322c" />{[1, 2, 3, 4].map((i) => <path key={i} d={`M -280 ${-i * 56} H 280`} strokeWidth={3} stroke="#8a1f1c" />)}<path d="M -330 -276 L 0 -470 L 330 -276 Z" fill="#4a4f5a" /><rect x={-50} y={-180} width={100} height={180} fill="#fdf6e2" />{[-210, 120].map((q) => <rect key={q} x={q} y={-210} width={92} height={92} fill="#bfe6f5" />)}</g>
    <g transform={`rotate(${osc(c.sec, 1.8, -5, 5)} 1080 640) scale(${1})`}>{popIn(c.abs, wf(457, "rent") - 0.3) > 0 && <PriceTag x={1080} y={640} s={1.3 * popIn(c.abs, wf(457, "rent") - 0.3)} t="RENT" />}</g><F k="farmer" x={420} y={1056} s={1.44} holdR="none" rightArm={osc(c.sec, 1.4, 60, 84)} mood="worried" /><F k="mother" x={1660} y={1056} s={1.36} facing={-1} holdR="none" rightArm={osc(c.sec, 1.6, 40, 64)} mood="worried" />
  </Stage>
);
const nomoney = (c: Ctx) => {
  const n = c.abs > wf(458, "because") - 0.2;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={82} text={n ? "NO, THANK YOU" : "AMERICAN MONEY FOR REBUILDING"} o={ramp(c.abs, wf(458, "American") - 0.2)} size={44} />}>
      <Panel c="#2f5a7a" c2="#39688a" dado="#6a4228" floor="#8a4a3a" /><F k="journalist" holdR="none" coat="#3a5a8a" x={560} y={1056} s={1.46} mood="happy" rightArm={78} holdNode={(x, y0) => { const y = y0 + 74; return <g {...S} strokeWidth={5}><path d={`M ${x - 70} ${y + 50} Q ${x - 90} ${y - 50} ${x - 24} ${y - 76} H ${x + 24} Q ${x + 90} ${y - 50} ${x + 70} ${y + 50} Z`} fill="#c9a368" /><path d={`M ${x - 34} ${y - 76} Q ${x} ${y - 100} ${x + 34} ${y - 76}`} fill="#a8854c" /><text x={x} y={y + 24} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={70} fill="#2f7a55" stroke="none">$</text></g>; }} /><F k="paasikivi46" x={1380} y={1056} s={1.5} facing={-1} rightArm={n ? osc(c.sec, 0.6, 84, 104) : 30} mood={n ? "stern" : "calm"} nod={n ? osc(c.sec, 0.6, -6, 6) : 0} /><F k="official" x={1760} y={1050} s={1.12} facing={-1} glass="eyes" holdR="none" mood="stern" />
    </Stage>
  );
};
const careful = (c: Ctx) => {
  const e = c.abs > wf(459, "Editors") - 0.2, f = c.abs > wf(459, "film") - 0.2;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={82} text={f ? "NOT ON THE SCREEN" : e ? "NOT IN THE PAPER" : "NOT IN NATO"} o={ramp(c.abs, wf(459, "NATO") - 0.3)} size={48} />}>
      <Cabinet c="#5a7a5a" c2="#668866" dado="#4a3a2e" front={<g {...S} strokeWidth={4}>{e && <g transform={`translate(560 760) rotate(-3) scale(${popIn(c.abs, wf(459, "Editors") - 0.2)})`}><rect x={-160} y={-120} width={320} height={240} fill="#fdf6e2" /><text y={-78} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK} stroke="none">THE NEWS</text><path d="M -136 -52 H 136 M -136 -24 H -10 M -136 4 H -10 M -136 32 H -10 M -136 60 H -10 M -136 88 H -10" stroke="#8a7a5a" strokeWidth={7} /><rect x={12} y={-32} width={126} height={128} fill={c.abs > wf(459, "leave") - 0.3 ? INK : "#c8d8e8"} /></g>}{f && <g transform={`translate(1350 780) scale(${popIn(c.abs, wf(459, "film") - 0.2)})`}><path d="M -300 34 H 0 V 98 H -300 Z" fill="#26242c" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-286 + i * 58} y={50} width={36} height={32} fill="#c8d8e8" strokeWidth={2} />)}<circle cx={0} cy={-20} r={118} fill="#8a929c" />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={62 * Math.cos((a * Math.PI) / 180)} cy={-20 + 62 * Math.sin((a * Math.PI) / 180)} r={26} fill="#3a3d42" />)}<circle cx={0} cy={-20} r={14} fill={INK} /></g>}</g>}>
        <F k="editor" x={330} y={1016} s={1.42} holdR="pen" rightArm={osc(c.sec, 0.7, 52, 76)} mood="worried" /><F k="tanner" beard="none" coat="#4a4a5a" x={1660} y={1016} s={1.4} facing={-1} holdR="none" rightArm={osc(c.sec, 0.9, 50, 84)} mood="stern" /></Cabinet>
    </Stage>
  );
};
const note = (c: Ctx) => {
  const k = popIn(c.abs, wf(460, "note") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[960, 600]} over={<><Chip text="HELSINKI · 1961" o={ramp(c.abs, wf(460, "1961") - 0.2)} /><Tag x={1290} y={82} text="A NOTE FROM MOSCOW" o={ramp(c.abs, wf(460, "note") - 0.2)} size={44} /></>}>
      <Pres>{null}</Pres>{k > 0 && <g transform={`translate(960 ${lerp(240, 560, Math.min(1, k))}) rotate(${osc(c.sec, 2.4, -4, 1)}) scale(1.5)`}><Letter x={0} y={0} from="MOSCOW, IN SHORT" lines={["Let us talk about", "joint defense."]} /></g>}
    </Stage>
  );
};
const hawaii = (c: Ctx) => {
  const s = c.abs > wf(461, "Hawaii") + 0.35;
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[900, 640]} over={<Tag x={960} y={82} text="PRESIDENT KEKKONEN, IN HAWAII" o={ramp(c.abs, wf(461, "Kekkonen") - 0.2)} size={44} />}>
      <Sky id="f16h" a="#38b6f0" b="#fdf0c8" /><circle cx={1560} cy={190} r={84} fill="#ffe27a" {...S} /><Water y={560} c="#2fb0c8" l="#c8f4f8" sec={c.sec} h={300} /><path d="M -60 800 Q 500 740 1000 790 Q 1500 830 1980 770 V 1200 H -60 Z" fill="#f0d592" {...S} />
      {[[260, 1], [1690, -1]].map(([x, d]) => <g key={x} transform={`translate(${x} 860) scale(${d} 1)`} {...S}><path d="M -26 0 Q 6 -260 86 -470 L 122 -458 Q 50 -250 30 0 Z" fill="#a8703c" />{[-164, -118, -62, -10, 38].map((a) => <path key={a} transform={`translate(104 -468) rotate(${a + 3 * Math.sin(c.sec * 1.6 + a)})`} d="M 0 0 Q 110 -70 230 10 Q 110 -14 0 0 Z" fill="#3f9a4a" />)}</g>)}
      <g {...S}><path d="M 700 1010 L 640 780 L 700 772 L 770 960 H 1130 V 1010 Z" fill="#c8322c" /><path d="M 720 1010 V 1060 M 1100 1010 V 1060" strokeWidth={14} /></g><F k="kekkonen" outfit="peasant" coat="#e8842a" trim="#fdf6e2" x={900} y={1040} s={1.44} pose="sit" holdR="glass" rightArm={osc(c.sec, 1.8, 74, 96)} mood={s ? "surprised" : "happy"} />
    </Stage>
  );
};
const siberia = (c: Ctx) => {
  const g = ramp(c.abs, wf(462, "went") - 0.3, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 660]} over={<Tag x={960} y={82} text={g > 0.1 ? "AND THE NOTE WENT AWAY" : "SIBERIA, NOT HAWAII"} o={ramp(c.abs, wf(462, "Siberia") - 0.2)} size={46} />}>
      <Country t="snow" sec={c.sec} id="f16s" /><F k="kekkonen" outfit="greatcoat" coat="#3f5f8a" hat="fur" hatColor="#4a4038" x={520} y={1056} s={1.48} rightArm={osc(c.sec, 1.2, 60, 92)} /><F k="khrushchev" outfit="greatcoat" coat="#6a6a72" hat="fur" hatColor="#8a8478" x={1400} y={1056} s={1.48} facing={-1} rightArm={osc(c.sec, 1.4, 60, 90, 1)} />
      <g transform={`translate(${lerp(960, 1500, g)} ${lerp(560, -200, g)}) rotate(${70 * g})`}><rect x={-90} y={-120} width={180} height={240} rx={5} fill="#fdf6e2" {...S} /><text y={-60} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill="#c8262c">NOTE</text><path d="M -60 -26 H 60 M -60 8 H 60 M -60 42 H 60 M -60 76 H 20" stroke="#8a7a5a" strokeWidth={6} /></g><Snow sec={c.sec} n={60} wind={160} />
    </Stage>
  );
};
const rival = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={1016} text="SO DID HIS RIVAL" o={ramp(c.abs, c.from + 0.4)} size={46} />}>
    <Parliament sec={c.sec} /><F k="kekkonen" x={520} y={958} s={1.26} rightArm={osc(c.sec, 1.4, 20, 40)} /><F k="swede" coat="#5a4a6a" holdR="suitcase" rightArm={18} x={1040 + 150 * c.sec} y={960} s={1.2} walk={c.sec * 8} mood="worried" />
  </Stage>
);
const years = (c: Ctx) => <Photo c={c} n="kekkonen_khrushchev.jpg" cap="KEKKONEN (LEFT) WITH KHRUSHCHEV (RIGHT), 1960" sub="at Kekkonen’s 60th birthday" w={1020} h={830} x={640} focus={[0.5, 0.35]} zoom={1.08} host={false}><Big c={c} x={1530} y={470} at={wf(464, "twenty") - 0.2} text="25 YEARS" sub="AS PRESIDENT, ABOUT" size={112} color="#26508f" /></Photo>;
const word = (c: Ctx) => {
  const a = ramp(c.abs, wf(466, "Finlandization") - 0.2), b = ramp(c.abs, wf(466, "free") - 0.2), d = ramp(c.abs, wf(466, "careful") - 0.6);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[1060, 520]}>
      <Panel c="#6a4a7a" c2="#76558a" dado="#4f3560" floor="#a8693c" /><F k="journalist" coat="#5a6a7a" x={270} y={1056} s={1.42} rightArm={osc(c.sec, 0.7, 56, 80)} mood="smug" /><g transform="translate(1140 520) rotate(-1)"><rect x={-650} y={-330} width={1340} height={700} fill="#000" opacity={0.25} /><rect x={-670} y={-350} width={1340} height={700} rx={8} fill="#fdf6e2" {...S} /><text x={-600} y={-250} fontFamily={TITLE} fontWeight={900} fontSize={38} fill="#8a6a3a">A NEW WORD FROM WEST GERMANY</text><path d="M -600 -216 H 600" stroke="#8a6a3a" strokeWidth={5} />
        <text x={-600} y={-70} fontFamily={TITLE} fontWeight={900} fontSize={116} fill="#c8262c" opacity={a}>FINLANDIZATION</text><text x={-600} y={70} fontFamily={TITLE} fontWeight={900} fontSize={64} fill={INK} opacity={b}>A COUNTRY THAT IS FREE,</text><text x={-600} y={170} fontFamily={TITLE} fontWeight={900} fontSize={64} fill={INK} opacity={d}>AS LONG AS IT IS CAREFUL</text></g>
    </Stage>
  );
};
const bowing = (c: Ctx) => {
  const b = ramp(c.abs, wf(467, "bowing") - 0.3, 0.7);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 700]} over={<Words c={c} x={330} y={26} w={1260} size={50} color="#26508f" lines={["“THE ART OF BOWING TO THE EAST", "WITHOUT MOONING THE WEST.”"]} at={[wf(467, "art") - 0.2, wf(467, "without") - 0.1]} who="a Finnish cartoonist" />}>
      <Country t="summer" sec={c.sec} id="f16b" /><F k="journalist" coat="#3a5a8a" holdR="none" x={250} y={1056} s={1.4} rightArm={20} mood={c.abs > wf(467, "mooning") ? "surprised" : "calm"} /><F k="kekkonen" x={900} y={1056} s={1.46} lean={27 * b} nod={24 * b} rightArm={lerp(24, 60, b)} mood="calm" /><F k="khrushchev" x={1600} y={1056} s={1.46} facing={-1} rightArm={osc(c.sec, 1.4, 60, 90)} />
      {[["WEST", 250], ["EAST", 1600]].map(([t, x]) => <g key={t} transform={`translate(${x} 368)`}><rect x={-120} y={-52} width={240} height={92} rx={8} fill={P.cream} {...S} /><text y={18} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={54} fill={INK}>{t}</text></g>)}
    </Stage>
  );
};
const kept = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<g>{([["ELECTIONS", 260, 170, wf(468, "elections")], ["COURTS", 620, 290, wf(469, "courts")], ["AN ARMY", 960, 170, wf(469, "army")], ["NEWSPAPERS", 1320, 290, wf(469, "newspapers")], ["FULL SHOPS", 1650, 170, wf(469, "shops")]] as [string, number, number, number][]).map(([t, x, y, at]) => <Big key={t} c={c} x={x} y={y} at={at - 0.2} text={t} size={58} color="#26508f" />)}</g>}>
    <Helsinki sec={c.sec} /><F k="mother" x={200} y={1056} s={1.36} holdR="papers" rightArm={osc(c.sec, 1.2, 50, 80)} mood="happy" /><F k="swede" coat="#1f1d24" trim="#fff" x={560} y={1056} s={1.34} holdR="book" rightArm={60} mood="calm" nod={osc(c.sec, 2, 0, 6)} /><F k="fin" x={920} y={1056} s={1.36} mood="calm" nod={osc(c.sec, 2, 0, 5, 1)} /><F k="editor" x={1290} y={1056} s={1.34} rightArm={osc(c.sec, 1.2, 60, 84)} mood="happy" /><F k="passenger" x={1680} y={1056} s={1.34} facing={-1} holdR="sack" rightArm={24} mood="happy" />
  </Stage>
);
const tv = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[1200, 640]} over={<><Chip text="TALLINN, ESTONIA" o={ramp(c.abs, wf(470, "Estonia") - 0.2)} /><Tag x={1180} y={82} text="FINNISH TELEVISION" o={ramp(c.abs, wf(470, "television") - 0.4)} size={42} /></>}>
    <Flat sec={c.sec} /><F k="estonian" x={560} y={1040} s={1.42} rightArm={osc(c.sec, 1.6, 70, 90)} /><F k="child" hat="none" hair="bob" hairColor="#e8c878" x={930} y={1044} s={1.42} mood="happy" rightArm={osc(c.sec, 0.9, 60, 110)} />
  </Stage>
);

const A = (pts: number[][]) => pts as LL[];
const RAIL = A([[24.94, 60.17], [24.6, 60.2], [24.44, 60.12], [24.2, 60.1], [23.9, 60.07], [23.45, 59.98]]);
export const c16: Shot[] = [
  { b: 434, kind: "draw", note: "Helsinki, 19 July 1952: a full stadium in the rain", draw: rain, sfx: [[0.02, "rain"], [0.62, "card"]] },
  { b: 435, kind: "draw", note: "1939: the white stadium is ready for the Games of 1940", draw: ready },
  { b: 437, kind: "card", note: "Host card: 1940 called off, 1952 at last", title: "THE GAMES", host: "l", mood: "happy", body: { timeline: [["1940", "called off"], ["1952", "at last"]] } },
  { b: 438, kind: "draw", note: "The teams march in", draw: teams },
  { b: 439, kind: "draw", note: "Archive color photo: the Soviet team in Helsinki; host", draw: firsttime, sfx: [[0.02, "archive"]] },
  { b: 440, kind: "draw", note: "Soviet athletes march behind the red flag", draw: redflag },
  { b: 441, kind: "draw", note: "A parade at last; a javelin flies", draw: javelin, sfx: [[0.85, "close"]] },
  { b: 442, kind: "draw", note: "Archive photo: Paavo Nurmi with the torch; host", draw: nurmi, sfx: [[0.02, "archive"]] },
  { b: 443, kind: "draw", note: "Athletes run to see Nurmi", draw: rush, sfx: [[0.1, "cheer"]] },
  { b: 444, kind: "draw", note: "Two teams stay in line: the Soviet Union and Finland", draw: stay },
  { b: 445, kind: "draw", note: "President Paasikivi opens the Games", draw: opens },
  { b: 447, kind: "draw", note: "Vainikkala: the last train with reparations", draw: lasttrain },
  { b: 448, kind: "draw", note: "Archive photo: locomotives for the Soviet Union; ships, engines, cables, houses", draw: goods, sfx: [[0.02, "archive"], [0.4, "card"], [0.48, "card"], [0.56, "card"], [0.76, "card"]] },
  { b: 449, kind: "card", note: "Host card: about 340,000 railway wagons", host: "l", mood: "surprised", body: { num: "340,000", caption: "railway wagons, about" } },
  { b: 450, kind: "draw", note: "The bill is paid, the factories stay", draw: factories, sfx: [[0.5, "stamp"]] },
  {
    b: 451, kind: "map", map: "gulf", note: "Map: the railway from Helsinki runs through the base", c0: [24.4, 60.12], z0: 2.1, c1: [24.42, 60.1], z1: 2.4, date: "1944–1956", tape: "RAILWAY SCHEMATIC",
    layers: [reg("fin44", "rgba(63,138,224,0.5)"), reg("porkkala", "rgba(214,38,44,0.8)"), { line: RAIL, color: Pal.goldLight, w: 9, t: wf(451, "Trains") - 0.2, dur: 1.8 }, city("helsinki", "Helsinki", 18, -14), name([24.42, 59.86], "SOVIET BASE", 54, { color: "#ffd9d0", t: wf(451, "base") - 0.1 })],
  },
  { b: 452, kind: "draw", note: "At the edge of the base a Soviet engine takes over", draw: engine },
  { b: 453, kind: "draw", note: "Archive photo: men close the window shutters", draw: shutters, sfx: [[0.05, "archive"]] },
  { b: 453, w: 11, kind: "draw", note: "Inside the dark carriage; the shutters open again", draw: dark, sfx: [[0.7, "close"]] },
  { b: 455, kind: "draw", note: "Archive photo: Finnish soldiers return to Porkkala, 1956", draw: back, sfx: [[0.02, "archive"], [0.75, "card"]] },
  { b: 456, kind: "draw", note: "Archive photo: Paasikivi with Kekkonen, 1955", draw: both, sfx: [[0.02, "archive"]] },
  { b: 457, kind: "draw", note: "A red house with a price tag: rent", draw: rent, sfx: [[0.4, "card"]] },
  { b: 458, kind: "draw", note: "American money is turned down while Moscow watches", draw: nomoney },
  { b: 459, kind: "draw", note: "Not in NATO, not in the paper, not on the screen", draw: careful, sfx: [[0.25, "paper"], [0.6, "card"]] },
  { b: 460, kind: "draw", note: "1961: a note from Moscow lands on the president's empty desk", draw: note, sfx: [[0.3, "paper"]] },
  { b: 461, kind: "draw", note: "Kekkonen on a beach in Hawaii", draw: hawaii },
  { b: 462, kind: "draw", note: "Siberia: Kekkonen and Khrushchev talk, the note flies away", draw: siberia },
  { b: 463, kind: "draw", note: "The rival leaves with his suitcase", draw: rival },
  { b: 464, kind: "draw", note: "Archive photo: Kekkonen and Khrushchev, 1960; 25 years", draw: years, sfx: [[0.02, "archive"], [0.4, "card"]] },
  { b: 465, kind: "draw", note: "A dictionary page: Finlandization", draw: word, sfx: [[0.05, "paper"], [0.4, "pin"]] },
  { b: 467, kind: "draw", note: "A Finn bows to the East, the West watches", draw: bowing },
  { b: 468, kind: "draw", note: "What Finland kept: elections, courts, an army, newspapers, full shops", draw: kept, sfx: [[0.2, "card"], [0.45, "card"], [0.6, "card"], [0.75, "card"], [0.85, "card"]] },
  { b: 470, kind: "draw", note: "Tallinn: an Estonian family watches Finnish television", draw: tv },
  {
    b: 471, kind: "map", map: "gulf", note: "Map: Finland and Estonia on two sides of the same water", c0: [25, 59.9], z0: 1.04, c1: [25, 59.85], z1: 1.14, date: "1940–1991",
    layers: [reg("fin44", FI), reg("est", "rgba(200,38,44,0.62)"), name([25.6, 60.68], "FINLAND", 64), name([25.9, 59.05], "ESTONIA", 64), city("helsinki", "Helsinki", -150, -14), city("tallinn", "Tallinn", -140, 34), name([25.9, 58.9], "TAKEN IN 1940", 50, { color: "#ffd9d0", t: wf(472, "taken") - 0.2 }), name([25.6, 60.5], "TOO MUCH TROUBLE", 50, { color: Pal.goldLight, t: wf(472, "too") - 0.2 })],
  },
];
