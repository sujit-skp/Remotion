// Chapter 7 "The Band on Raate Road" (12:36–14:55, b156–b184).
import type { Ctx, LL, Shot } from "../../../kit/film";
import { FI, GOLD, PL, RAATE, SU, city, name, reg, sreg } from "../kit";
import { Big, Burst, Chip, Cloth, Country, Drum, F, Fir, Fire, Gun, Helsinki, INK, Kitchen, March, Motti, Narrator, P, Photo, Pics, RaateRoad, S, Snap, Snow, Stage, TITLE, Tag, Tank, Trumpet, lerp, osc, popIn, ramp, wf } from "../draw";

const column = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 680]} over={<><Big c={c} x={430} y={190} at={wf(160, "fourteen") - 0.2} text="14,000 MEN" sub="ONE NARROW ROAD" size={110} /><Tag x={1420} y={160} text="A LINE 20 MILES LONG" o={ramp(c.abs, wf(160, "twenty") - 0.2)} size={42} /></>}>
    <RaateRoad sec={c.sec} fall /><g transform={`translate(${70 * c.sec} 0)`}><Tank x={1240} y={890} s={0.72} snow /><Gun x={760} y={890} s={0.62} /><Kitchen x={330} y={890} s={0.72} /><Tank x={-160} y={890} s={0.72} snow /></g>
    <March c={c} k="red39" n={8} x={-420} y={1062} gap={300} s={1.24} v={70} />
  </Stage>
);
const cold = (c: Ctx) => {
  const k = ramp(c.abs, wf(161, "drop") - 0.2, 1.4), h = lerp(330, 60, k);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[900, 640]} over={<Tag x={960} y={82} text="FORTY BELOW ZERO" o={ramp(c.abs, wf(161, "forty") - 0.1)} size={50} />}>
      <RaateRoad sec={c.sec} fall />{[330, 680, 1020].map((x, i) => <F key={x} k="red39" x={x + 3 * Math.sin(c.sec * 34 + i)} y={1058} s={1.38} holdR={i === 1 ? "none" : "rifle"} rightArm={i === 1 ? osc(c.sec, 0.5, 40, 66) : 18} leftArm={i === 1 ? osc(c.sec, 0.5, 66, 40) : 14} mood="worried" />)}
      <g transform="translate(1560 560)" {...S}><rect x={-66} y={-330} width={132} height={560} rx={66} fill="#fdf6e2" /><circle cy={210} r={86} fill="#2f62a8" /><rect x={-24} y={-270} width={48} height={450} rx={24} fill="#fff" /><rect x={-24} y={180 - h} width={48} height={h + 20} fill="#2f62a8" stroke="none" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M 28 ${-230 + i * 80} H 56`} strokeWidth={5} />)}</g>
    </Stage>
  );
};
const manual = (c: Ctx) => <Photo c={c} n="soviet_ski_manuals.jpg" cap="CAPTURED SOVIET BOOKS ON HOW TO SKI" sub="Finnish officers, February 1940" w={880} h={860} x={760} focus={[0.5, 0.62]} zoom={1.1} mood="smug" />;
const strike = (c: Ctx) => {
  const t = c.sec, x = (i: number) => (t < 2.3 ? lerp(2150 + i * 210, 1060 + i * 270, Math.min(1, t / 1.5)) : 1060 + i * 270 - 780 * (t - 2.3) * (t - 2.3)), hit = t > 1.4 && t < 2.6;
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[700, 700]} over={<Tag x={960} y={82} text={t > 3.1 ? "AND GONE" : "OUT OF THE TREES"} o={ramp(c.abs, wf(164, "trees") - 0.3)} size={46} />}>
      <RaateRoad sec={t} night /><F k="red39" x={260} y={1050} s={1.3} mood="surprised" rightArm={18} /><F k="red39" x={560} y={1060} s={1.3} mood="surprised" facing={hit ? 1 : -1} rightArm={18} />
      {[0, 1, 2].map((i) => <F key={i} k="ski" x={x(i)} y={1010 + i * 24} s={1.26} skis facing={-1} rightArm={hit ? 88 : 24} lean={8} />)}{hit && <Burst x={800} y={1010} s={0.62 + 0.1 * Math.sin(t * 20)} snow />}<Snow sec={t} n={50} wind={-140} />
    </Stage>
  );
};
const cut = (c: Ctx) => {
  const cuts = [[960, wf(166, "cut") - 0.1], [560, wf(166, "cut", 1) - 0.1], [1380, wf(166, "cut", 1) + 0.35], [1180, wf(166, "until")], [340, wf(166, "until") + 0.3], [760, wf(166, "until") + 0.6], [1620, wf(166, "until") + 0.9]] as [number, number][];
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 560]} over={<Tag x={960} y={82} text={c.abs > wf(166, "small") - 0.2 ? "A STRING OF SMALL ISLANDS" : "CUT THE ROAD. THEN CUT IT AGAIN."} o={ramp(c.abs, wf(166, "cut") - 0.2)} size={42} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#e4edf7" />{Array.from({ length: 230 }, (_, i) => { const r = (n: number) => { const v = Math.sin((i + n) * 91.7) * 43758.5; return v - Math.floor(v); }, x = r(1) * 1960 - 20, y = (i / 230) * 1130 - 10, m = 590 + 60 * Math.sin(x / 300); return Math.abs(y + 10 - m) < 125 ? null : <Fir key={i} x={x} y={y + 40} s={0.34 + 0.16 * r(3)} snow />; })}
      <path d={`M -60 ${590 + 60 * Math.sin(-60 / 300)} ${Array.from({ length: 35 }, (_, i) => `L ${i * 60} ${590 + 60 * Math.sin((i * 60) / 300)}`).join(" ")}`} fill="none" stroke="#c9d6e6" strokeWidth={164} /><path d={`M -60 ${590 + 60 * Math.sin(-60 / 300)} ${Array.from({ length: 35 }, (_, i) => `L ${i * 60} ${590 + 60 * Math.sin((i * 60) / 300)}`).join(" ")}`} fill="none" stroke="#fff" strokeWidth={146} />
      {Array.from({ length: 31 }, (_, i) => { const x = 40 + i * 61, y = 590 + 60 * Math.sin(x / 300), gone = cuts.some(([q, at]) => Math.abs(q - x) < 46 && c.abs > at); return gone ? null : <g key={i} transform={`translate(${x} ${y})`} {...S} strokeWidth={4}>{i % 5 === 2 ? <g><rect x={-26} y={-34} width={52} height={68} rx={5} fill="#6f7f45" /><circle r={14} fill="#5f6f3a" /></g> : <g>{[-24, 24].map((q) => <circle key={q} cy={q} r={17} fill="#a08a62" />)}</g>}</g>; })}
      {cuts.map(([x, at], i) => { const k = ramp(c.abs, at, 0.3), y = 590 + 60 * Math.sin(x / 300); return k <= 0 ? null : <path key={i} d={`M ${x + 40} ${y - 130} L ${lerp(x + 40, x - 40, k)} ${lerp(y - 130, y + 130, k)}`} stroke="#fff" strokeWidth={34} strokeLinecap="round" />; })}{cuts.map(([x, at], i) => { const k = ramp(c.abs, at, 0.3), y = 590 + 60 * Math.sin(x / 300); return k <= 0 ? null : <path key={i} d={`M ${x + 40} ${y - 130} L ${lerp(x + 40, x - 40, k)} ${lerp(y - 130, y + 130, k)}`} stroke="#2f62a8" strokeWidth={18} strokeLinecap="round" />; })}
    </Stage>
  );
};
const motti = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[1000, 660]} over={<><Tag x={960} y={82} text="MOTTI" o={ramp(c.abs, wf(167, "motti") - 0.2)} size={76} /><Tag x={960} y={176} text="CUT, STACKED, READY TO BURN" o={ramp(c.abs, wf(167, "firewood") - 0.3)} size={36} /></>}>
    <Country t="snow" sec={c.sec} id="f7m" /><Motti x={1290} y={1040} s={1.75} /><F k="farmer" x={620} y={1056} s={1.46} holdR="hammer" rightArm={osc(c.sec, 1.1, 60, 150)} lean={osc(c.sec, 1.1, 10, -4)} mood="calm" /><g {...S}><rect x={740} y={950} width={130} height={100} fill="#8a5a34" /><ellipse cx={805} cy={950} rx={65} ry={20} fill="#d9a968" /></g><Snow sec={c.sec} n={40} wind={60} />
  </Stage>
);
const kitchens = (c: Ctx) => {
  const f = c.abs > wf(168, "first") - 0.3;
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[900, 700]} over={<Tag x={960} y={82} text={c.abs > wf(168, "cold") - 0.8 ? "THEN LET THE COLD WORK" : "FIRST, THE FIELD KITCHENS"} o={ramp(c.abs, wf(168, "field") - 0.3)} size={44} />}>
      <RaateRoad sec={c.sec} night fall /><Kitchen x={980} y={1010} s={1.6} />{f && <Fire x={930} y={760} s={1.6} sec={c.sec} w={1.2} />}
      <F k="red39" x={420} y={1060} s={1.34} holdR="none" rightArm={osc(c.sec, 0.5, 40, 60)} leftArm={osc(c.sec, 0.5, 60, 40)} mood="worried" /><F k="red39" x={1560} y={1060} s={1.34} facing={-1} pose="kneel" holdR="none" rightArm={osc(c.sec, 0.6, 44, 62)} mood="worried" />
    </Stage>
  );
};
const january = (c: Ctx) => <Photo c={c} n="raate_march.jpg" cap="FINNISH TROOPS ON THE WAY TO RAATE ROAD" sub="January 1940" w={1260} h={800} x={740} focus={[0.5, 0.45]} zoom={1.08} host={false} />;
const left = (c: Ctx) => (
  <Pics c={c} items={[
    { n: "raate_t26.jpg", x: 560, y: 570, w: 1020, h: 740, rot: -1.5, cap: "RAATE ROAD, JANUARY 1940", at: c.from + 0.1, focus: "50% 45%" },
    { x: 1500, y: 570, w: 680, h: 740, rot: 2, cap: "LEFT BEHIND", at: wf(174, "field") - 0.3, el: <g><rect x={-500} y={-400} width={3000} height={2000} fill="#dbe7f4" /><g transform="translate(960 0)"><Gun x={-60} y={330} s={1.3} />{[-420, 60].map((x) => <g key={x} transform={`translate(${x} 640)`} {...S}><rect x={0} y={-150} width={250} height={110} fill="#6f7f45" /><path d="M 250 -110 H 330 L 356 -70 V -40 H 250 Z" fill="#7f8f55" />{[60, 200, 310].map((q) => <circle key={q} cx={q} cy={-34} r={34} fill="#33353a" />)}</g>)}{Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${-420 + i * 95} 960) rotate(${-24 + i * 6})`} {...S} strokeWidth={4}><path d="M -10 0 L -8 -210 H 8 L 14 0 Z" fill="#8a5a34" /><rect x={-4} y={-290} width={8} height={90} fill="#5a6270" /></g>)}</g></g> },
  ]} />
);
const band = (c: Ctx) => {
  const tr = popIn(c.abs, wf(175, "trumpets") - 0.3), ins = popIn(c.abs, wf(176, "instruments") - 0.3), ban = ramp(c.abs, wf(176, "banners") - 0.3, 0.5), sh = popIn(c.abs, wf(176, "sheet") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[960, 720]} over={<Tag x={960} y={82} text={c.abs > wf(176, "victory") - 0.6 ? "FOR A VICTORY PARADE" : "THE DIVISION HAD BROUGHT ITS BAND"} o={ramp(c.abs, wf(176, "band") - 0.4)} size={44} />}>
      <RaateRoad sec={c.sec} fall />
      {ban > 0 && <g transform={`translate(1430 1010) rotate(${lerp(50, 6, ban)})`} opacity={ban}><rect x={-9} y={-560} width={18} height={560} fill="#8a5a34" {...S} /><g transform="translate(9 -550)"><Cloth k="red" h={190} /></g></g>}
      {ins > 0 && <><g transform={`translate(1130 1050) scale(${ins})`}><Drum x={0} y={0} s={1.5} rot={-9} /></g><g transform={`translate(760 950) scale(${ins})`}><Trumpet x={0} y={0} s={1.15} ice rot={-8} /></g></>}
      {tr > 0 && <g transform={`translate(900 640) scale(${tr})`} opacity={1 - ramp(c.abs, wf(176, "instruments") - 0.4, 0.3)}><Trumpet x={0} y={0} s={2.1} ice rot={osc(c.sec, 2, -8, -2)} /></g>}
      {sh > 0 && <g transform={`translate(900 470) rotate(-5) scale(${sh})`} {...S}>{[1, 0].map((i) => <g key={i} transform={`translate(${i * 46} ${i * 18}) rotate(${i * 9})`}><rect x={-120} y={-150} width={240} height={300} rx={6} fill="#fdf6e2" />{[0, 1, 2, 3].map((r) => <g key={r} transform={`translate(0 ${-105 + r * 64})`}>{[0, 1, 2, 3].map((l) => <path key={l} d={`M -98 ${l * 9} H 98`} strokeWidth={1.8} stroke="#6b5536" />)}{[-76, -36, 6, 46, 82].map((q, j) => <circle key={q} cx={q} cy={(j * 11 + r * 7) % 28} r={7} fill={INK} stroke="none" />)}</g>)}</g>)}</g>}
      <F k="ski" x={330} y={1050} s={1.4} holdR="none" rightArm={osc(c.sec, 1.4, 62, 96)} mood="surprised" lean={4} />
    </Stage>
  );
};
const trial = (c: Ctx) => {
  const e = ramp(c.abs, wf(177, "shot") - 0.25, 0.5);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[1300, 680]} over={<Tag x={960} y={82} text="TRIED IN FRONT OF HIS OWN MEN" o={ramp(c.abs, wf(177, "tried") - 0.2)} size={42} />}>
      <RaateRoad sec={c.sec} fall />{[0, 1, 2, 3].map((i) => <F key={i} k="red39" x={170 + i * 215} y={1040 + (i % 2) * 18} s={1.2} nod={e > 0 ? 14 : osc(c.sec, 2.4, 0, 4, i)} mood="worried" />)}
      <g opacity={1 - e}><F k="vinogradov" x={1420} y={1050} s={1.42} facing={-1} holdR="none" rightArm={10} leftArm={10} mood="worried" nod={osc(c.sec, 2, 6, 12)} /></g>{e > 0 && <g opacity={e}><F k="vinogradov" x={1420} y={1050} s={1.42} facing={-1} ghost="#5a6a8a" rightArm={10} /></g>}
    </Stage>
  );
};
const remember = (c: Ctx) => <Photo c={c} n="ski_troops.jpg" cap="A FINNISH SKI PATROL, 12 JANUARY 1940" sub="this is the war that people remember" w={1220} h={840} x={740} focus={[0.5, 0.6]} zoom={1.1} mood="happy" />;
const hayha = (c: Ctx) => <Photo c={c} n="hayha.jpg" cap="SIMO HÄYHÄ, FARMER" sub="17 February 1940" w={680} h={860} x={500} focus={[0.5, 0.3]} zoom={1.08} mood="surprised"><Big c={c} x={1230} y={330} at={wf(179, "five") - 0.2} text="5 FT 3" size={120} color="#26508f" /><Big c={c} x={1230} y={650} at={wf(179, "more") - 0.2} text="500+" sub="CREDITED, IN UNDER 100 DAYS" size={150} /></Photo>;
const jaw = (c: Ctx) => <Photo c={c} n="hayha1940.jpg" cap="HÄYHÄ (RIGHT) RECEIVES A RIFLE OF HONOR" sub="February 1940, weeks before he was hit" w={1180} h={840} x={740} focus={[0.72, 0.4]} zoom={1.16} mood="grumpy"><Big c={c} x={1010} y={860} at={wf(181, "ninety") - 0.3} text="LIVED TO 96" size={84} color="#2f7a55" /></Photo>;
const fooled = (c: Ctx) => {
  const h = ramp(c.abs, wf(183, "Finns") - 0.4, 0.5);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Tag x={960} y={82} text="BUT THIS PART CAN FOOL YOU" o={ramp(c.abs, wf(183, "fool") - 0.3)} size={46} /><Narrator c={c} mood="grumpy" scale={0.5} /></>}>
      <Helsinki sec={c.sec} snow /><g transform="translate(330 1056)"><F k="british" x={0} y={0} s={1.34} holdR="newspaper" rightArm={osc(c.sec, 0.9, 70, 108)} mood="happy" /></g><F k="journalist" x={720} y={1056} s={1.34} holdR="newspaper" rightArm={osc(c.sec, 0.9, 70, 108, 2)} mood="happy" /><g opacity={h}><F k="fin" x={1180} y={1056} s={1.34} holdR="none" rightArm={osc(c.sec, 0.7, 120, 158)} mood="happy" /></g>
    </Stage>
  );
};
void Chip; void Snap; void P; void TITLE;

const W = (pts: number[][]) => pts as LL[];
export const c7: Shot[] = [
  {
    b: 156, kind: "map", map: "waist", note: "Map: Finland's narrow waist, and the railway to Sweden", c0: [28.4, 64.8], z0: 1.0, c1: [28, 64.85], z1: 1.12, date: "DECEMBER 1939",
    layers: [sreg("ussr39", "rgba(200,38,44,0.4)"), sreg("fin39", "rgba(63,138,224,0.55)"), name([27.8, 64.2], "FINLAND’S WAIST", 60, { t: wf(156, "waist") - 0.2 }), city("oulu", "Oulu", 16, 40), city("suomussalmi", "Suomussalmi", -40, -20), { arrow: W([[30.9, 64.82], [28.4, 64.86], [26, 65]]), color: "#ffd24a", w: 14, t: wf(157, "Cut") - 0.1, dur: 1.6 }, { route: W([[25.47, 65.01], [25.1, 65.5], [24.56, 65.74], [24.15, 65.85]]), color: "#fff", t: wf(157, "railway") - 0.3, dur: 0.8 }, name([25.75, 65.62], "RAILWAY TO SWEDEN", 40, { t: wf(157, "railway") - 0.1 })],
  },
  {
    b: 158, kind: "map", map: "raate", note: "Map: one division taken and surrounded at Suomussalmi, the 44th comes to help down Raate Road; host", c0: [29.4, 64.86], z0: 1.12, c1: [29.5, 64.83], z1: 1.24, date: "DECEMBER 1939", host: "r", mood: "smug",
    layers: [sreg("ussr39", "rgba(200,38,44,0.4)"), sreg("fin39", "rgba(63,138,224,0.55)"), { arrow: W([[29.75, 65.12], [29.35, 65.03], [28.97, 64.92]]), color: "#ffd24a", w: 14, t: wf(158, "first") - 0.1, dur: 1.4 }, { pulse: PL.suomussalmi, color: "#2f62a8", t: wf(158, "surrounded") - 0.3 }, city("suomussalmi", "Suomussalmi", -230, 50, { t: wf(158, "Suomussalmi") - 0.2 }), name([28.92, 64.81], "SURROUNDED", 44, { t: wf(158, "surrounded") - 0.2 }), { line: RAATE, color: "#fff", w: 9, t: wf(159, "second") - 0.3, dur: 0.8 }, { arrow: W([[30.2, 64.75], [29.95, 64.768], [29.6, 64.785]]), color: "#ffd24a", w: 14, t: wf(159, "forty") - 0.2, dur: 1.4 }, name([29.6, 64.7], "44TH DIVISION, FROM UKRAINE", 46, { color: P.goldLight, t: wf(159, "forty") - 0.1 })],
  },
  { b: 160, kind: "draw", note: "Fourteen thousand men on one road: marching soldiers, tanks, guns, kitchens", draw: column, sfx: [[0.05, "card"]] },
  { b: 161, kind: "draw", note: "Freezing soldiers, the thermometer falls to forty below", draw: cold, sfx: [[0.75, "pin"]] },
  { b: 162, kind: "draw", note: "Archive photo: captured Soviet books on skiing; host", draw: manual, sfx: [[0.02, "archive"]] },
  { b: 164, kind: "draw", note: "Night: white ski soldiers hit the column and vanish", draw: strike, sfx: [[0.33, "boom"]] },
  { b: 165, kind: "draw", note: "From above: the road is cut again and again into islands", draw: cut, sfx: [[0.38, "close"], [0.52, "close"], [0.68, "close"]] },
  { b: 167, kind: "draw", note: "A farmer and his stack of firewood: a motti", draw: motti, sfx: [[0.18, "card"]] },
  { b: 168, kind: "draw", note: "The field kitchen burns, the soldiers freeze", draw: kitchens },
  { b: 169, kind: "draw", note: "Archive photo: Finnish troops marching to Raate Road", draw: january, sfx: [[0.02, "archive"]] },
  { b: 170, kind: "card", note: "Host card: the losses, by who counted them", title: "LOST ON RAATE ROAD", host: "l", mood: "grumpy", body: { bars: [{ label: "Soviet inquiry", v: 4700, shown: "about 4,700", c: "#c8262c" }, { label: "Finnish researchers today", v: 9000, shown: "7,000–9,000", c: "#c8262c" }, { label: "Finnish losses", v: 400, shown: "about 400", c: "#2f62a8" }], caption: "it depends on who was counting" } },
  { b: 173, kind: "draw", note: "Archive photo: a T-26 on Raate Road; guns, trucks and rifles", draw: left, sfx: [[0.02, "archive"], [0.5, "card"]] },
  { b: 175, kind: "draw", note: "A Finnish soldier finds frozen trumpets, a drum, a banner, sheet music", draw: band, sfx: [[0.14, "card"], [0.4, "card"], [0.47, "close"], [0.55, "paper"]] },
  { b: 177, kind: "draw", note: "The commander stands before his own men, then only an outline is left", draw: trial },
  { b: 178, kind: "draw", note: "Archive photo: a Finnish ski patrol; host", draw: remember, sfx: [[0.02, "archive"]] },
  { b: 179, kind: "draw", note: "Archive photo: Simo Häyhä; five foot three, 500+; host", draw: hayha, sfx: [[0.02, "archive"], [0.35, "card"], [0.6, "card"]] },
  { b: 180, kind: "draw", note: "Archive photo: Häyhä gets a rifle of honor; he lived to 96; host", draw: jaw, sfx: [[0.02, "archive"], [0.85, "card"]] },
  {
    b: 182, kind: "map", map: "karelia", note: "Map: the land Finland was about to lose", c0: [29.4, 61.2], z0: 1.2, c1: [29.6, 61.1], z1: 1.35, date: "1940",
    layers: [reg("ussr39", "rgba(200,38,44,0.4)"), reg("fin39", FI), reg("karelia", GOLD, { t: wf(182, "land") - 0.2 }), name([29.55, 60.82], "ABOUT TO BE LOST", 46, { color: "#fff", t: wf(182, "lose") - 0.6 }), city("leningrad", "Leningrad", 16, -14)],
  },
  { b: 183, kind: "draw", note: "Cheering newspaper readers from London and Paris, then a Finn; the host is not fooled", draw: fooled },
  {
    b: 184, kind: "map", map: "nord", note: "Map: winning in the forest, but the war is decided in the south", c0: [28.8, 63.2], z0: 1.3, c1: [29.3, 62.2], z1: 1.7, date: "JANUARY 1940",
    layers: [reg("ussr39", SU), reg("fin39", FI), name([27.6, 64.9], "WINNING HERE", 52, { t: wf(184, "winning") - 0.1 }), { pulse: [29.4, 60.55], color: P.gold, t: wf(184, "decided") - 0.3 }, name([31.6, 60.55], "DECIDED HERE", 60, { color: P.goldLight, t: wf(184, "decided") - 0.1 })],
  },
];
