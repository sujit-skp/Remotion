// Part 9 (20:00–22:30) = the Cape storms, then chapter 6 "Hell-Ville": Port Arthur has fallen, no way home, Bloody
// Sunday, the order to wait (b204–b233).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL, SUEZ, track } from "../kit";
import { Chip, F, HarbourHills, INK, Island, Letter, Log, Merchant, Photo, Sea, SeaFront, SeaSky, Snow, Splash, Stage, Tag, Tags, Warship, WinterPalace, osc, ramp, wf } from "../draw";
import { Blast, Howitzer, Ice } from "../sets2";
import { DryDock, Factory, Rain, StormWaves } from "../sets4";

const storm = (c: Ctx) => {
  const w = (x: number, p = 0) => 8 * Math.sin(c.sec * 1.3 + x / 300 + p);
  return (
    <Stage c={c} z0={1.03} z1={1.09} focus={[960, 640]} over={<Chip text="OFF THE CAPE OF GOOD HOPE · DECEMBER 1904" o={ramp(c.abs, c.from + 0.1)} />}>
      <SeaSky mood="battle" hy={560} />
      <StormWaves y={600} sec={c.sec * 0.8} c="#3a5f7a" amp={30} />
      {[260, 1560].map((x, i) => <g key={x} transform={`rotate(${w(x)} ${x} 640)`}><Warship x={x} y={650 + w(x, 1) * 2} s={0.36} kind={i ? "borodino" : "oslyabya"} sec={c.sec + i} /></g>)}
      <StormWaves y={720} sec={c.sec} c="#33566f" amp={44} />
      <g transform={`rotate(${11 * Math.sin(c.sec * 1.2)} 960 780)`}><Warship x={960} y={850 + 14 * Math.sin(c.sec * 1.6)} s={1} kind="borodino" sec={c.sec} /></g>
      <StormWaves y={905} sec={c.sec * 1.15} c="#284a63" amp={52} />
      <Rain sec={c.sec} />
    </Stage>
  );
};
const jan = (c: Ctx) => <Log c={c} date="JANUARY 1905" mood="grumpy" rows={[["MILES TO GO", "about 7,000", wf(209, "about")], ["SPEED", "falling", wf(210, "falling")], ["COAL", "in German hands", wf(210, "German")], ["READINESS", "about to lose its purpose", wf(211, "about")]]} />;
const reunion = (c: Ctx) => (
  <Sea c={c} mood="tropic" hy={560} y0={890} z1={1.05} behind={<Island x={1300} y={566} s={0.95} sec={c.sec} />} over={<>
    <Chip text="MADAGASCAR · JANUARY 1905" o={ramp(c.abs, c.from + 0.1)} />
    <Tags c={c} t={[[480, 1025, "ROZHESTVENSKY", wf(212, "Rozhestvensky"), 30], [1440, 1025, "FÖLKERSAHM", wf(212, "Fölkersahm"), 30]]} />
  </>}>
    {[160, 420].map((x, i) => <Warship key={x} x={x} y={620} s={0.28} sec={c.sec + i} />)}{[1560, 1800].map((x, i) => <Warship key={x} x={x} y={620} s={0.28} facing={-1} kind="oldbb" sec={c.sec + i} />)}
    <Warship x={440 + c.sec * 14} y={860} s={0.82} kind="borodino" sec={c.sec} /><Warship x={1500 - c.sec * 12} y={850} s={0.74} facing={-1} kind="oldbb" sec={c.sec + 1} />
  </Sea>
);
const assault = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.09} focus={[1000, 1075]} over={<Tags c={c} t={[[960, 130, "GENERAL NOGI'S ASSAULTS", wf(215, "Nogi"), 36], [960, 215, "TENS OF THOUSANDS DEAD OR WOUNDED", wf(215, "tens"), 32]]} />}>
    <SeaSky mood="battle" hy={900} />
    <g stroke={INK} strokeWidth={6}><path d="M -60 1000 Q 500 940 980 700 Q 1400 440 1980 380 L 1980 1200 L -60 1200 Z" fill="#a8906a" /><path d="M 1330 520 L 1350 400 L 1760 330 L 1800 440 Z" fill="#8a8474" />{[1400, 1500, 1600, 1700].map((x) => <rect key={x} x={x - 14} y={424 - (x - 1400) * 0.17} width={34} height={26} fill={INK} />)}<path d="M -60 1090 Q 600 1040 1100 860 Q 1500 720 1980 680 L 1980 1200 L -60 1200 Z" fill="#8a7450" /></g>
    {[0, 1, 2].map((i) => <Blast key={i} x={760 + i * 330} y={700 - i * 110} s={0.42} t={(c.sec * 0.8 + i * 0.8) % 2.4} />)}
    {[0, 1, 2, 3, 4].map((i) => { const x = 470 + i * 215 + c.sec * 14; return <F key={i} k="jpSoldier" x={x} y={1090 - (x - 260) * 0.24} s={0.82} walk={c.sec * 7 + i} lean={18} mood="stern" holdR="rifle" rightArm={58} />; })}
    <F k="nogi" x={240} y={1070} s={0.95} rightArm={osc(c.sec, 1.6, 86, 104)} mood="worried" />
  </Stage>
);
const hillPhoto = (c: Ctx) => <Photo c={c} img="hill203.jpg" cap="203-METRE HILL" sub="Imperial Japanese Navy General Staff · public domain" w={1160} h={760} x={760} focus={[0.5, 0.5]} zoom={1.08} mood="grumpy" />;
const plunge = (c: Ctx) => {
  const f = Math.max(0, 1 - ((c.sec * 0.8) % 1) * 4);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[1100, 600]} over={<Tag x={1200} y={130} text="SUNK OR WRECKED, ONE BY ONE" o={ramp(c.abs, wf(217, "sank") - 0.2)} size={36} />}>
      <SeaSky mood="day" hy={620} /><HarbourHills y={620} fort={false} />
      {[1010, 1330, 1650].map((x, i) => { const t = c.abs - (wf(217, "howitzers") + 0.2 + i * 0.9); return <g key={x}><Warship x={x} y={730 + (i % 2) * 50} s={0.42} kind={i === 1 ? "oslyabya" : "oldbb"} sec={c.sec} smoke={0} damage={Math.min(1, Math.max(0, t))} sink={58 * Math.min(1, Math.max(0, t * 0.7))} roll={(i - 1) * 6 * Math.min(1, Math.max(0, t))} /><Blast x={x} y={690 + (i % 2) * 50} s={0.55} t={t} /></g>; })}
      <Splash x={860} y={790} t={(c.sec * 0.8) % 2.4} s={0.7} />
      <SeaFront mood="day" y0={800} sec={c.sec} rows={3} />
      <path d="M -60 640 Q 300 600 560 720 Q 760 830 900 1200 L -60 1200 Z" fill="#b89a6a" stroke={INK} strokeWidth={7} />
      <Howitzer x={400} y={760} s={0.95} fire={f} />
      <F k="jpSoldier" x={185} y={930} s={0.8} holdR="shell" rightArm={osc(c.sec, 1.2, 60, 90)} /><F k="jpSoldier" x={600} y={960} s={0.8} holdR="none" glass="eyes" nod={6} />
    </Stage>
  );
};
const gone = (c: Ctx) => (
  <Sea c={c} mood="dusk" hy={600} y0={760} z1={1.06} behind={<HarbourHills y={600} />} over={<Tag x={960} y={130} text="THE FLEET TO RESCUE NO LONGER EXISTED" o={ramp(c.abs, wf(218, "no") - 0.3)} size={36} />}>
    {[260, 780, 1300, 1760].map((x, i) => <Warship key={x} x={x} y={740} s={0.6} kind={i % 2 ? "oslyabya" : "oldbb"} sec={0} smoke={0} damage={0.4} sink={95 + (i % 2) * 24} roll={i % 2 ? 9 : -7} flag="none" />)}
  </Sea>
);
const dock = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 795]} over={<><Chip text="JAPAN · EARLY 1905" o={ramp(c.abs, c.from + 0.1)} /><Tags c={c} t={[[460, 215, "GUNS REPAIRED", wf(224, "repair"), 32], [960, 215, "HULLS CLEANED", wf(224, "clean"), 32], [1450, 215, "CREWS RESTED", wf(224, "rest"), 32]]} /></>}>
    <DryDock y={840}><Warship x={960} y={832} s={1.05} kind="mikasa" navy="jp" smoke={0} sec={c.sec} /></DryDock>
    <F k="jpSailor" x={300} y={1055} s={0.95} holdR="hammer" rightArm={osc(c.sec, 0.6, 50, 130)} /><F k="jpSailor" x={640} y={1055} s={0.95} holdR="none" rightArm={osc(c.sec, 0.8, 100, 150)} leftArm={20} />
    <F k="jpSailor" x={1290} y={1055} s={0.95} holdR="none" facing={-1} mood="happy" rightArm={osc(c.sec, 1.8, 120, 135)} /><F k="togo" x={1620} y={1055} s={1} facing={-1} mood="calm" rightArm={osc(c.sec, 2.2, 60, 80)} nod={osc(c.sec, 2.2, 0, 8)} />
  </Stage>
);
const bloody = (c: Ctx) => {
  const v = wf(228, "fired");
  const shot = c.abs > v - 0.1;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Chip text="ST PETERSBURG · 22 JANUARY 1905" o={ramp(c.abs, c.from + 0.1)} /><Tags c={c} t={[[470, 165, "A PEACEFUL MARCH, A PETITION", wf(228, "peaceful"), 30], [1450, 165, "BLOODY SUNDAY", wf(229, "Bloody"), 36]]} /></>}>
      <WinterPalace sec={c.sec} y={720} />
      {[250, 465, 680].map((x, i) => <F key={x} k="worker" x={x + (shot ? -20 : Math.min(60, c.sec * 26))} y={1035 + (i % 2) * 18} s={0.92} walk={shot ? undefined : c.sec * 4 + i} mood={shot ? "surprised" : "calm"} holdR={i === 2 ? "papers" : "none"} rightArm={shot ? 150 : i === 2 ? 72 : 20} leftArm={shot ? 150 : 20} coat={["#5a4a3a", "#3f5a4a", "#6a3f3a"][i]} hatColor={["#3a3026", "#2f4438", "#4a2c28"][i]} />)}
      {[1230, 1470, 1710].map((x, i) => <g key={x}><F k="guard" x={x} y={1040} s={0.92} facing={-1} holdR="rifle" rightArm={84} mood="stern" />{shot && c.abs < v + 1.6 && Math.sin(c.abs * 9 + i * 2) > 0 && <circle cx={x - 96} cy={606} r={24} fill="#ffd84a" stroke="#ff8a2e" strokeWidth={7} />}</g>)}
      <Snow sec={c.sec} />
    </Stage>
  );
};
const strikes = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 680]} over={<Tag x={960} y={130} text="STRIKES ACROSS THE EMPIRE" o={ramp(c.abs, wf(229, "strikes") - 0.2)} size={38} />}>
    <Factory />
    {[300, 620, 940, 1260, 1580].map((x, i) => <F key={x} k="worker" x={x} y={1050 + (i % 2) * 10} s={0.98} mood="angry" holdR={i === 2 ? "tracts" : "none"} rightArm={osc(c.sec + i * 0.3, 0.9, 110, 165)} leftArm={i % 2 ? osc(c.sec, 1.1, 100, 150) : 20} coat={["#5a4a3a", "#3f5a4a", "#6a3f3a", "#3a4a5a", "#6a5a3a"][i]} hatColor={["#3a3026", "#2f4438", "#4a2c28", "#26323e", "#4a3e28"][i]} />)}
    <Snow sec={c.sec} />
  </Stage>
);
const third = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Chip text="LIBAU, THE BALTIC · FEBRUARY 1905" o={ramp(c.abs, c.from + 0.1)} /><Tag x={960} y={215} text="THE THIRD PACIFIC SQUADRON" o={ramp(c.abs, wf(231, "Third") - 0.2)} size={38} /></>}>
    <SeaSky mood="north" hy={560} /><Ice y={560} sec={c.sec} />
    <Warship x={330 + c.sec * 12} y={650} s={0.42} kind="coastal" sec={c.sec} /><Warship x={900 + c.sec * 12} y={660} s={0.42} kind="coastal" sec={c.sec + 1} /><Warship x={1480 + c.sec * 12} y={650} s={0.42} kind="aurora" sec={c.sec + 2} />
    <Warship x={760 + c.sec * 18} y={890} s={0.95} kind="oldbb" sec={c.sec} />
    <Snow sec={c.sec} />
  </Stage>
);
const hellville = (c: Ctx) => {
  const o = ramp(c.abs, wf(233, "HellVille") - 0.3);
  return (
    <Sea c={c} mood="tropic" hy={560} y0={890} z1={1.07} focus={[1100, 600]} behind={<Island x={1240} y={566} s={1.25} town sec={c.sec} />} over={<Chip text="NOSY BE, MADAGASCAR" o={ramp(c.abs, wf(232, "Nosy") - 0.3)} />}
      front={<g opacity={o} transform="translate(1530 850)" stroke={INK} strokeWidth={6}><rect x={-14} y={0} width={28} height={350} fill="#7a5a3a" /><path d="M -270 -120 L 230 -120 L 290 -60 L 230 0 L -270 0 Z" fill="#fdf6e2" /><text x={-6} y={-38} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={62} fill={P.crimson} stroke="none">HELL-VILLE</text></g>}>
      {[300, 580, 860].map((x, i) => <Warship key={x} x={x} y={620 + (i % 2) * 24} s={0.3} kind={i === 1 ? "oslyabya" : "borodino"} sec={c.sec + i} smoke={0.15} />)}
      <Warship x={640} y={860} s={0.9} kind="borodino" sec={c.sec} smoke={0.15} />
    </Sea>
  );
};

export const p9: Shot[] = [
  { b: 204, kind: "close", note: "Host close-up: EVERY MILE COST SAFETY", heading: "EVERY MILE COST SAFETY", mood: "grumpy" },
  { b: 205, kind: "draw", note: "A storm off the Cape: the overloaded battleships roll alarmingly", draw: storm, sfx: [[0.05, "sea"], [0.5, "splash"]] },
  {
    b: 206, kind: "map", map: "vo", note: "Map: round the Cape and up to Madagascar; THE WORST IS BEHIND HIM? host",
    c0: [38, -22], z0: 2.5, c1: [40, -20], z1: 2.6, host: "l", mood: "smug", date: "End of December 1904",
    layers: [
      { route: track("madagascar"), color: P.gold, at: 0.02, dur: 4 }, { city: PL.capetown, label: "Cape Town", dx: 16, dy: -12, at: 0.05 },
      { pin: PL.nosybe, title: "MADAGASCAR", sub: "the worst part is behind him?", t: wf(207, "worst") - 0.3 },
    ],
  },
  { b: 208, kind: "close", note: "Host close-up: THE NEWS WAITING THERE", heading: "THE NEWS WAITING THERE", mood: "surprised" },
  { b: 209, kind: "draw", note: "Logbook, January 1905: about 7,000 miles / falling / in German hands / about to lose its purpose; host", draw: jan, sfx: [[0.25, "pin"], [0.5, "pin"], [0.7, "pin"], [0.88, "pin"]] },
  { b: 212, kind: "draw", note: "Madagascar: the two halves of the fleet meet again", draw: reunion, sfx: [[0.4, "horn"]] },
  { b: 213, kind: "card", note: "Host card: 2 JANUARY 1905 — Port Arthur surrenders", title: "THE NEWS", host: "r", mood: "surprised", body: { num: "2 JAN 1905", caption: "Port Arthur surrenders", still: true } },
  { b: 215, kind: "draw", note: "Japanese infantry storm uphill towards a fort, Nogi watches; TENS OF THOUSANDS DEAD OR WOUNDED", draw: assault, sfx: [[0.2, "gun"], [0.6, "gun"]] },
  { b: 216, kind: "draw", note: "Archive: 203-Metre Hill (public domain); host", draw: hillPhoto, sfx: [[0.02, "archive"]] },
  { b: 217, kind: "draw", note: "From the hill, howitzers sink the trapped ships below one by one", draw: plunge, sfx: [[0.35, "gun"], [0.55, "gun"], [0.75, "gun"]] },
  { b: 218, kind: "draw", note: "Dusk: masts and funnels of sunken ships in the harbour; THE FLEET TO RESCUE NO LONGER EXISTED", draw: gone },
  { b: 219, kind: "draw", note: "“Port Arthur has surrendered. What more can be said?”", draw: (c: Ctx) => <Letter c={c} size={52} heat={1} lines={["“Port Arthur", "has surrendered. …", "What more can be said?”"]} at={[wf(219, "Port"), wf(219, "surrendered") - 0.2, wf(220, "What")]} /> },
  { b: 221, kind: "close", note: "Host close-up: NO FLEET, NO HARBOUR", heading: "NO FLEET, NO HARBOUR", mood: "grumpy" },
  {
    b: 223, kind: "terrain", map: "bf-east", note: "3D map: only Vladivostok is left, far to the north; Togo guards the straits; host",
    cam: [{ at: 0, lon: 128.5, lat: 37.0, dist: 1900, pitch: 60 }, { at: 1, lon: 129.5, lat: 37.4, dist: 1700, pitch: 58 }],
    date: "January 1905", host: "l", mood: "surprised",
    layers: [
      { city: PL.vladivostok, text: "VLADIVOSTOK", capital: true, t: wf(223, "Vladivostok") - 0.1 },
      { city: PL.portarthur, text: "PORT ARTHUR: LOST", at: 0.02 },
      { route: [[126.4, 31.0], [128.6, 33.6], [130.2, 35.6], [131.4, 38.8], [131.9, 42.6]], color: P.gold, t: wf(223, "reachable") - 0.3, dur: 2.2 },
      { pulse: [129.4, 34.5], color: P.crimson, t: wf(223, "Togo's") - 0.1 }, { label: [132.4, 34.0], text: "TOGO", size: 44, t: wf(223, "Togo's") - 0.1 },
    ],
  },
  { b: 224, kind: "draw", note: "Mikasa in a Japanese dry dock, sailors hammer, scrub and rest, Togo watches; GUNS REPAIRED / HULLS CLEANED / CREWS RESTED", draw: dock },
  { b: 225, kind: "card", note: "Host card: ROZHESTVENSKY ASKS — home, or on at once; St Petersburg did neither", title: "ROZHESTVENSKY ASKS", host: "r", mood: "grumpy", body: { vs: [{ h: "GO HOME", lines: ["save the fleet"], c: P.royal }, { h: "GO NOW", lines: ["before Togo", "is ready"], c: P.crimson }] } },
  { b: 227, kind: "draw", note: "Winter Palace in snow: a peaceful march with a petition, soldiers fire; BLOODY SUNDAY", draw: bloody, sfx: [[0.42, "gun"]] },
  { b: 229, at: wf(229, "strikes") - 0.4, kind: "draw", note: "Workers on strike in front of a factory with cold chimneys; STRIKES ACROSS THE EMPIRE", draw: strikes },
  { b: 230, kind: "close", note: "Host close-up: THE GOVERNMENT NEEDED A VICTORY", heading: "THE GOVERNMENT NEEDED A VICTORY", mood: "smug" },
  { b: 231, kind: "draw", note: "Old ships push out through the Baltic ice; THE THIRD PACIFIC SQUADRON", draw: third, sfx: [[0.6, "horn"]] },
  { b: 232, kind: "draw", note: "The fleet at anchor off Nosy Be; a signpost: HELL-VILLE", draw: hellville, sfx: [[0.7, "pin"]] },
];
void SUEZ; void Merchant;
