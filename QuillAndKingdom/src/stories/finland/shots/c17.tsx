// Chapter 17 "The Music Is Played" (38:44–41:31, b473–b501).
import type { Ctx, LL, Shot } from "../../../kit/film";
import { BALT, FI, GER, SU, city, eastGer, name, reg } from "../kit";
import { BallotBox, Big, Candle, Chip, Concert, Country, Door, DoorHall, Drum, F, Fir, Frame, Helsinki, INK, NUM, Narrator, Nato, P, Panel, Photo, PianoRoom, PriceTag, RaateRoad, Reading, S, Score, SecretFile, Snow, Stage, Stand, Station, StoneField, Tag, Tank, Trumpet, lerp, osc, popIn, ramp, wf } from "../draw";
import { Cake } from "./c4";

const tried = (c: Ctx) => {
  const k = (w: string) => popIn(c.abs, wf(474, w) - 0.35), b = popIn(c.abs, wf(474, "birthday") - 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={82} text={b > 0 ? "DONE BY HIS BIRTHDAY, HE THOUGHT" : "1939: HE TRIED"} o={ramp(c.abs, wf(474, "1939") - 0.2)} size={46} />}>
      <Country t="snow" sec={c.sec} id="f17t" />{([["red39", 260, "army"], ["kuusinen", 610, "government"], ["band39", 960, "band"]] as const).map(([p, x, w], i) => k(w) > 0 && <g key={p} transform={`translate(${x} 1056) scale(${k(w)})`}><F k={p} x={0} y={0} s={1.42} mood={i === 1 ? "smug" : "stern"} rightArm={i === 2 ? osc(c.sec, 0.8, 70, 84) : 18} nod={osc(c.sec, 1.2, 0, 7, i)} /></g>)}<F k="stalin" x={1400} y={1056} s={1.48} facing={-1} rightArm={osc(c.sec, 1.2, 60, 96)} mood="smug" />{b > 0 && <g transform={`translate(1720 1050) scale(${b})`}><rect x={-150} y={-230} width={300} height={230} rx={5} fill="#8a5230" {...S} /><Cake x={0} y={-240} s={0.68} sec={c.sec} /></g>}<Snow sec={c.sec} n={40} wind={120} />
    </Stage>
  );
};
const door40 = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[1100, 620]} over={<Tag x={700} y={92} text={c.abs > wf(475, "because", 1) - 0.2 ? "HE HAD WHAT HE NEEDED" : "1940: TOO EXPENSIVE"} o={ramp(c.abs, wf(475, "1940") - 0.1)} size={44} />}>
    <DoorHall /><g transform="translate(1390 905) scale(1.35)"><Door x={0} y={0} year="1940" open={lerp(0.5, 0, ramp(c.abs, wf(475, "stopped") - 0.3, 0.8))} /></g><g transform={`rotate(${osc(c.sec, 1.7, -4, 4)} 1390 500)`}><PriceTag x={1390} y={480} s={1.35} t="COSTLY" c="#e88a7a" /></g><F k="stalin" x={700} y={1056} s={1.5} rightArm={osc(c.sec, 1.4, 60, 88)} mood="calm" />
  </Stage>
);
const door44 = (c: Ctx) => {
  const s = c.abs > wf(476, "somebody") - 0.4;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[1000, 620]} over={<Tag x={960} y={82} text={s ? "SOMEBODY COULD SIGN" : c.abs > wf(476, "Berlin") - 0.2 ? "BERLIN MATTERED MORE" : "1944: THE PLAN IS CROSSED OUT"} o={ramp(c.abs, wf(476, "1944") - 0.1)} size={44} />}>
      <DoorHall /><g transform="translate(960 905) scale(1.35)"><Door x={0} y={0} year="1944" c="#b8332a" open={lerp(0.5, 0, ramp(c.abs, wf(476, "crossed") - 0.2, 0.8))} /></g>
      <F k="stalin" x={250} y={1056} s={1.44} holdR="pen" rightArm={osc(c.sec, 0.8, 76, 100)} mood="stern" /><g transform="translate(410 520)"><SecretFile x={0} y={0} s={0.42} title={["OCCUPY", "HELSINKI"]} year="1944" /><path d="M 30 46 L 236 300 M 236 46 L 30 300" stroke="#c8262c" strokeWidth={18} strokeLinecap="round" opacity={ramp(c.abs, wf(476, "crossed") - 0.1, 0.3)} /></g>
      {s && <g opacity={ramp(c.abs, wf(476, "somebody") - 0.4, 0.4)}><F k="mannerheim" x={1520} y={1056} s={1.42} facing={-1} holdR="pen" rightArm={osc(c.sec, 0.5, 60, 76)} mood="stern" /></g>}
    </Stage>
  );
};
const door48 = (c: Ctx) => {
  const v = ramp(c.abs, wf(477, "voted") - 0.3, 1.4);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[900, 620]} over={<Tag x={960} y={82} text={v > 0.1 ? "THE FRIENDS ARE VOTED OUT" : "1948: A TREATY AND A FEW FRIENDS"} o={ramp(c.abs, wf(477, "1948") - 0.1)} size={44} />}>
      <DoorHall /><g transform="translate(760 905) scale(1.35)"><Door x={0} y={0} year="1948" c="#2f7a55" open={lerp(0.5, 0, v)} /></g><g opacity={ramp(c.abs, wf(477, "Finns") - 0.3, 0.3)}><BallotBox x={760} y={1046} s={0.95} /></g>
      <F k="mother" x={270} y={1056} s={1.38} holdR="papers" rightArm={osc(c.sec, 1.3, 50, 80)} mood="happy" />{[["communist", 1220], ["leino", 1560]].map(([p, x], i) => <F key={p} k={p as string} holdR={v > 0 ? "suitcase" : "clipboard"} x={(x as number) + 620 * v} y={1056} s={1.4} facing={v > 0 ? 1 : -1} walk={v > 0 && v < 1 ? c.sec * 9 + i : undefined} rightArm={v > 0 ? 18 : osc(c.sec, 1.3, 50, 80, i)} mood={v > 0 ? "angry" : "smug"} />)}
    </Stage>
  );
};
const heroes = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<><Tag x={960} y={1016} text="ONE HERO?" o={ramp(c.abs, wf(478, "one") - 0.2)} size={46} /><Narrator c={c} mood="smug" scale={0.6} point={70} x={1800} /></>}>
    <Panel c="#2f4a7a" c2="#37558a" dado="#26406a" floor="#a8693c" />
    <Frame x={450} y={470} w={740} id="f17h1" k={popIn(c.abs, wf(479, "soldiers") - 0.4)} rot={-1.5} cap="THE SOLDIERS IN THE SNOW"><RaateRoad sec={c.sec} fall />{[380, 900, 1420].map((x, i) => <F key={x} k="ski" x={x} y={1040} s={1.6} skis rightArm={30} nod={osc(c.sec, 1.8, 0, 6, i)} />)}</Frame>
    <Frame x={1270} y={470} w={740} id="f17h2" k={popIn(c.abs, wf(479, "old") - 0.4)} rot={1.5} cap="THE OLD MAN ON THE TRAIN"><Station sec={c.sec} snow /><F k="paasikivi" x={560} y={1050} s={1.7} mood="stern" nod={osc(c.sec, 2, 0, 6)} /></Frame>
  </Stage>
);
const prices = (c: Ctx) => {
  const a = popIn(c.abs, wf(481, "expensive") - 0.4), b = popIn(c.abs, wf(481, "cheap") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={82} text="THEY NEEDED EACH OTHER" o={ramp(c.abs, wf(480, "without") - 0.3)} size={46} />}>
      <Country t="snow" sec={c.sec} id="f17p" /><F k="fin" x={560} y={1056} s={1.54} mood="stern" nod={osc(c.sec, 2, 0, 6)} rightArm={24} /><F k="paasikivi" x={1320} y={1056} s={1.54} facing={-1} mood="stern" nod={osc(c.sec, 2, 0, 6, 1)} />
      {a > 0 && <g transform={`rotate(${osc(c.sec, 1.8, -4, 4)} 230 420)`}><PriceTag x={230} y={420} s={1.75 * a} t="HIGH" sub="TO TAKE" c="#e88a7a" /></g>}{b > 0 && <g transform={`rotate(${osc(c.sec, 1.8, -4, 4, 1)} 1690 420)`}><PriceTag x={1690} y={420} s={1.75 * b} t="LOW" sub="TO LEAVE" c="#8cc07a" /></g>}
    </Stage>
  );
};
const reader = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.1} focus={[1000, 560]} over={<Tag x={960} y={82} text="A MAN WHO READ PRICE TAGS" o={ramp(c.abs, wf(482, "read") - 0.4)} size={44} />}>
    <Panel c="#3f7a62" c2="#4b8a70" dado="#8a4f2c" floor="#7a3a2a" /><F k="stalin" x={700} y={1056} s={1.6} rightArm={106} mood="stern" nod={osc(c.sec, 2, 4, 10)} look={1} /><g transform={`rotate(${osc(c.sec, 1.9, -5, 5)} 1050 530)`}><PriceTag x={1050} y={530} s={1.9} t="FINLAND" /></g>
  </Stage>
);
const forest = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 680]} over={<Tag x={960} y={82} text="LUCK: A FOREST, NOT A ROAD" o={ramp(c.abs, wf(483, "luck") - 0.2)} size={46} />}>
    <RaateRoad sec={c.sec} fall /><rect x={-60} y={790} width={2040} height={420} fill="#e8f0f8" /><Tank x={940} y={980 + 4 * Math.sin(c.sec * 12)} s={1.15} snow /><path d="M 500 1200 Q 620 1000 780 976 Q 940 960 1080 978 Q 1260 1000 1400 1200 Z" fill="#fff" {...S} />{[90, 330, 1330, 1560, 1790].map((x, i) => <Fir key={x} x={x} y={1010 + (i % 2) * 50} s={1.55} snow c="#2f7a5a" />)}<F k="red39" x={590} y={1060} s={1.3} facing={-1} rightArm={20} mood="worried" look={osc(c.sec, 1.6, -1, 1)} />
  </Stage>
);
const otherside = (c: Ctx) => <Stage c={c} z0={1} z1={1.08} focus={[960, 700]} over={<><rect width={1920} height={1080} fill="#0a1436" opacity={0.18} /><Tag x={960} y={110} text={c.abs > wf(487, "names") - 0.5 ? "MOST NAMES WERE NEVER READ OUT" : "ON THE OTHER SIDE, FAR MORE"} o={ramp(c.abs, wf(487, "far") - 0.4)} size={46} /></>}><StoneField sec={c.sec} snow /><Snow sec={c.sec} n={50} wind={60} /></Stage>;
const paid = (c: Ctx) => <Candle c={c} lines={[["25,000 FINNS", "in that first winter", wf(486, "Twenty") - 0.2], ["MORE THAN 60,000", "in the war that followed", wf(486, "more") - 0.2]]} />;
const field = (c: Ctx) => <Photo c={c} n="raate_field_of_stones.jpg" cap="THE FIELD OF STONES AT RAATE" sub="Suomussalmi, Finland, 2021" w={1300} h={820} x={960} focus={[0.5, 0.55]} zoom={1.12} host={false} />;
const laying = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 700]} over={<Tag x={960} y={110} text="FOR THE SOVIET SOLDIERS WHO FELL" o={ramp(c.abs, wf(489, "stand") - 0.2)} size={44} />}>
    <StoneField sec={c.sec} /><F k="farmer" x={620} y={1010} s={1.34} lean={osc(c.sec, 2.6, 10, 20)} nod={10} rightArm={54} holdR="none" mood="calm" holdNode={(x, y) => <path d={`M ${x - 40} ${y + 34} Q ${x - 48} ${y - 30} ${x - 6} ${y - 44} Q ${x + 46} ${y - 40} ${x + 42} ${y + 34} Z`} fill="#b0a898" {...S} strokeWidth={5} />} /><F k="mother" x={1300} y={1016} s={1.32} facing={-1} holdR="none" rightArm={20} leftArm={16} nod={14} mood="calm" />
  </Stage>
);
const box = (label: string) => <g {...S}><rect x={-190} y={-190} width={380} height={190} fill="#b8895a" /><rect x={-206} y={-206} width={412} height={34} rx={4} fill="#a8794a" /><rect x={-110} y={-140} width={220} height={84} rx={6} fill="#fdf6e2" strokeWidth={4} /><text y={-84} textAnchor="middle" fontFamily={NUM} fontWeight={700} fontSize={48} fill={INK} stroke="none">{label}</text></g>;
const away = (c: Ctx) => {
  const k = ramp(c.abs, wf(491, "put") - 0.1, 1.1);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[900, 640]} over={<Tag x={960} y={82} text={c.abs > wf(491, "claimed") - 0.4 ? "NEVER CLAIMED" : c.abs > wf(491, "number") - 0.5 ? "NO NUMBER" : "AND THE MUSIC?"} o={ramp(c.abs, wf(490, "music") - 0.2)} size={48} />}>
      <PianoRoom /><F k="shosta48" x={1080} y={1056} s={1.5} rightArm={lerp(100, 50, k)} mood="calm" nod={10 * k} /><clipPath id="f17bx"><rect x={1200} y={-100} width={700} height={1000} /></clipPath><g clipPath="url(#f17bx)"><g transform={`translate(1510 ${lerp(600, 1130, k)}) rotate(4)`}><Score x={0} y={0} s={1.0} /></g></g><g transform="translate(1510 1066) scale(1.0)">{box("1939")}</g>
    </Stage>
  );
};
const forgotten = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.09} focus={[960, 700]} over={<><rect width={1920} height={1080} fill="#0a1020" opacity={0.3} /><Tag x={960} y={82} text={c.abs > wf(492, "hardly") - 0.3 ? "HARDLY ANYONE KNEW" : "SHOSTAKOVICH DIES IN 1975"} o={ramp(c.abs, wf(492, "died") - 0.2)} size={44} /></>}>
    <Reading front={<g transform="translate(960 880)">{box("1939")}<path d="M -190 -206 Q -120 -170 -100 -120 M -190 -206 Q -150 -150 -180 -100 M -170 -186 Q -130 -190 -96 -204" stroke="#e8eef4" strokeWidth={3} fill="none" /></g>}>{null}</Reading>
  </Stage>
);
const found = (c: Ctx) => {
  const k = ramp(c.abs, wf(493, "found") - 0.3, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<Tag x={960} y={82} text="FOUND IN SAINT PETERSBURG" o={ramp(c.abs, wf(493, "Saint") - 0.6)} size={44} />}>
      <Reading front={<g><g transform={`translate(1240 ${lerp(900, 610, k)}) rotate(4)`} opacity={Math.min(1, k * 3)}><Score x={0} y={0} s={0.95} /></g><g transform="translate(1240 880) scale(0.9)">{box("1939")}</g></g>}><F k="editor" coat="#3f6a5a" hair="parted" hairColor="#8a8078" holdR="none" x={760} y={1016} s={1.5} rightArm={lerp(50, 104, k)} mood="surprised" /></Reading>
    </Stage>
  );
};
const town = (c: Ctx) => <Photo c={c} n="kaustinen2.jpg" cap="KAUSTINEN, FINLAND" sub="its folk music festival in 2019" w={1260} h={810} x={740} focus={[0.6, 0.5]} zoom={1.12} mood="happy" />;
const Orchestra: React.FC<{ c: Ctx; play: boolean; crowd?: boolean }> = ({ c, play, crowd }) => {
  const b = (p: number, i = 0) => (play ? osc(c.sec, p, 0, 1, i) : 0.5);
  return <g><Concert crowd={crowd} /><F k="fiddler" x={330} y={884} s={1.06} violin nod={6 * b(0.9)} rightArm={56 + 14 * b(0.45)} /><F k="fiddler" x={590} y={884} s={1.06} violin coat="#3a3f5e" hair="western" hairColor="#5a3a22" nod={6 * b(0.9, 1)} rightArm={56 + 14 * b(0.45, 1)} /><F k="conductor" x={900} y={884} s={1.08} rightArm={100 + 50 * b(0.9)} leftArm={60 + 40 * b(0.9, 2)} /><Stand x={1120} y={884} /><F k="soprano" x={1330} y={884} s={1.08} rightArm={60 + 26 * b(1.8)} leftArm={60 + 26 * b(1.8)} nod={-5 * b(1.8)} /><F k="tenor" x={1590} y={884} s={1.08} nod={-5 * b(1.8, 1)} />{play && [0, 1, 2, 3, 4, 5].map((i) => { const q = ((c.sec * 0.34 + i / 6) % 1), x = 420 + ((i * 397) % 1200) + 30 * Math.sin(c.sec * 1.6 + i); return <g key={i} transform={`translate(${x} ${470 - 300 * q})`} opacity={Math.sin(q * Math.PI)}><ellipse cx={0} cy={0} rx={17} ry={12} fill="#fdf6e2" {...S} strokeWidth={4} transform="rotate(-18)" /><path d="M 15 -4 V -66 Q 40 -54 34 -26" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" /><path d="M 15 -4 V -66 Q 40 -54 34 -26" fill="none" stroke="#fdf6e2" strokeWidth={5} strokeLinecap="round" /></g>; })}</g>;
};
const first = (c: Ctx) => <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Chip text="1 SEPTEMBER 2001" o={ramp(c.abs, c.from + 0.2)} />}><Orchestra c={c} play={c.abs > wf(494, "played") - 0.3} crowd /></Stage>;
const played = (c: Ctx) => <Stage c={c} z0={1.05} z1={1.16} focus={[960, 700]} over={<Tag x={960} y={82} text={c.abs > wf(495, "played") - 0.2 ? "BY FINNS, IN FINLAND, BY CHOICE" : "SEVEN LITTLE FINNISH SONGS"} o={ramp(c.abs, wf(495, "Seven") - 0.1)} size={46} />}><Orchestra c={c} play crowd /></Stage>;
const vote = (c: Ctx) => <Photo c={c} n="nato_flags.jpg" cap="THE FLAGS OF FINLAND AND NATO" w={1140} h={800} x={620} focus={[0.6, 0.4]} zoom={1.1} host={false}><Big c={c} x={1560} y={470} at={wf(496, "hundred") - 0.2} text="188 TO 8" sub="IN FINLAND’S PARLIAMENT" size={120} color="#26508f" /></Photo>;
const flagup = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<><Chip text="BRUSSELS · APRIL 4, 2023" o={ramp(c.abs, wf(497, "April") - 0.2)} /></>}>
    <Nato sec={c.sec} up={lerp(0.16, 1, ramp(c.abs, wf(497, "flag") - 0.8, 2.6))} /><F k="minister23" x={560} y={1056} s={1.4} holdR="none" rightArm={14} mood="happy" nod={-10} /><F k="fin" hat="beret" hatStar="none" coat="#6a7a5a" trim="#3a4a3a" boards="none" holdR="none" x={1320} y={1056} s={1.38} facing={-1} rightArm={152} mood="calm" />
  </Stage>
);
const empty = (c: Ctx) => {
  const g = 0.5 * ramp(c.abs, wf(500, "band") - 0.9, 0.8) * (1 - ramp(c.abs, wf(501, "missing") - 0.2, 1.4)), end = ramp(c.abs, c.from + c.dur - 1.5, 1.3);
  return (
    <Stage c={c} z0={1} z1={1.12} focus={[900, 1010]}>
      <Helsinki sec={c.sec} flag />{g > 0 && <g opacity={g} style={{ filter: "grayscale(1)" }}>{[0, 1, 2, 3, 4].map((i) => <F key={i} k="band39" x={-80 + i * 400 + 60 * c.sec} y={960} s={1.16} walk={c.sec * 6 + i} rightArm={74} mood="stern" />)}</g>}
      <g {...S}><path d="M 900 960 V 1040 M 900 1040 L 820 1064 M 900 1040 L 980 1064" strokeWidth={14} fill="none" /></g><g transform={`translate(900 800) rotate(${osc(c.sec, 3.4, -1.5, 1.5)})`}><Score x={0} y={0} s={0.9} /></g><Drum x={1210} y={1040} s={1.15} /><Trumpet x={560} y={980} s={1.05} rot={-6} />
      <rect x={-60} y={-60} width={2040} height={1200} fill="#000" opacity={end} />
    </Stage>
  );
};

const A = (pts: number[][]) => pts as LL[];
export const c17: Shot[] = [
  { b: 473, kind: "close", note: "Host close-up: SO WHY DIDN'T HE?", heading: "SO WHY DIDN’T HE?", mood: "surprised" },
  { b: 474, kind: "draw", note: "1939: an army, a government and a band; a birthday cake", draw: tried, sfx: [[0.3, "card"], [0.42, "card"], [0.52, "card"], [0.88, "card"]] },
  { b: 475, kind: "draw", note: "The first door closes: too expensive", draw: door40, sfx: [[0.25, "stamp"]] },
  { b: 476, kind: "draw", note: "The second door closes: the plan is crossed out, somebody can sign", draw: door44, sfx: [[0.2, "paper"]] },
  { b: 477, kind: "draw", note: "The third door closes: the friends are voted out", draw: door48, sfx: [[0.85, "stamp"]] },
  { b: 478, kind: "draw", note: "Two frames: the soldiers in the snow, the old man on the night train; host", draw: heroes, sfx: [[0.4, "card"], [0.65, "card"]] },
  { b: 480, kind: "draw", note: "Two price tags: high to take, low to leave", draw: prices, sfx: [[0.4, "pin"], [0.75, "pin"]] },
  { b: 482, kind: "draw", note: "Stalin reads the price tag", draw: reader },
  { b: 483, kind: "draw", note: "A tank stuck in the forest", draw: forest },
  {
    b: 484, kind: "map", map: "pact", note: "Map: Finland moved 400 miles south would lie on the road to Berlin; Poland", c0: [24.5, 56.6], z0: 1, c1: [24, 56.4], z1: 1.07, date: "1939 · BORDERS SIMPLIFIED",
    layers: [reg("ussr39", SU), ...["est", "lat", "lit"].map((r) => reg(r, BALT)), eastGer, ...["ger", "eprussia", "danzig"].map((r) => reg(r, GER)), reg("pol", "rgba(185,138,208,0.35)"), reg("pol", "rgba(185,138,208,0.75)", { t: wf(485, "Poland") - 0.2 }), reg("fin39", FI), city("helsinki", "Helsinki", -150, -8), { arrow: A([[33, 55.2], [26, 53.6], [16.2, 52.6]]), color: "#ffd24a", w: 20, t: wf(484, "Berlin") - 0.3, dur: 1 }, city("berlin", "Berlin", -60, 44, { t: wf(484, "Berlin") - 0.2 }), { arrow: A([[25.6, 60.9], [25.2, 58], [24.4, 54.8]]), color: "#8fd0ff", w: 22, t: wf(484, "moved") - 0.2, dur: 1.2 }, name([32.4, 57.9], "400 MILES SOUTH", 52, { color: "#cfe9ff", t: wf(484, "four") - 0.2 }), name([21.4, 51.75], "POLAND", 56, { t: wf(485, "Poland") - 0.1 })],
  },
  { b: 486, kind: "draw", note: "Candle: the Finnish dead", draw: paid },
  { b: 487, kind: "draw", note: "The stone field in the snow", draw: otherside },
  { b: 488, kind: "draw", note: "Archive photo: the field of stones at Raate from the air", draw: field, sfx: [[0.02, "archive"]] },
  { b: 489, kind: "draw", note: "Two Finns lay a stone in the field", draw: laying },
  { b: 490, kind: "draw", note: "Shostakovich puts the score into a box", draw: away, sfx: [[0.45, "paper"]] },
  { b: 492, kind: "draw", note: "The box gathers cobwebs in an archive", draw: forgotten },
  { b: 493, kind: "draw", note: "A musicologist lifts the score out of the box", draw: found, sfx: [[0.4, "paper"]] },
  { b: 494, kind: "draw", note: "Photo: Kaustinen during its folk festival; host", draw: town, sfx: [[0.02, "archive"]] },
  { b: 494, w: 18, kind: "draw", note: "1 September 2001: the orchestra sits down and plays", draw: first },
  { b: 495, kind: "draw", note: "The seven songs are played in Finland", draw: played, sfx: [[0.8, "cheer"]] },
  { b: 496, kind: "draw", note: "Photo: the flags of Finland and NATO; 188 to 8", draw: vote, sfx: [[0.02, "archive"], [0.8, "card"]] },
  { b: 497, kind: "draw", note: "Brussels, 4 April 2023: the Finnish flag goes up", draw: flagup },
  {
    b: 498, kind: "map", map: "nord", note: "Map: a foreign alliance on the Russian border", c0: [27, 64.4], z0: 1, c1: [27.4, 64.2], z1: 1.1, date: "APRIL 2023",
    layers: [reg("rus", "rgba(200,38,44,0.5)"), reg("fin44", FI), ...["nor", "estM", "latM"].map((r) => reg(r, "rgba(63,138,224,0.4)")), reg("fin44", "rgba(37,82,196,0.55)", { t: wf(498, "foreign") - 0.2 }), name([25.6, 63.4], "FINLAND", 62), name([36.6, 64.4], "RUSSIA", 62, { color: "#ffd9d0" }), name([25.8, 66.7], "NATO", 74, { color: P.goldLight, t: wf(498, "alliance") - 0.2 })],
  },
  { b: 499, kind: "card", note: "Host card: 83 years, and a Russian invasion", host: "l", mood: "grumpy", body: { num: "83 YEARS", caption: "and a Russian invasion", still: true } },
  { b: 500, kind: "draw", note: "Helsinki: the score, a drum and a trumpet in an empty street; the band fades away", draw: empty },
];
