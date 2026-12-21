// Part 11 (25:00–27:30): poison or insurance?; "two miles away" — chapter 6 "The forgotten siege": Beitang, Favier,
// 3,000+ Catholics, ~40 sailors under Paul Henry and Olivieri; no minister, no press; shells, fire, hunger; Henry killed
// (30 July); the sappers go underground (b225–b246).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import {
  Cathedral, Chip, Fig, Flag, Flames, Interior, Narrator, Paving, Photo, Sandbags, Sky, Smoke, Stage, Tag,
  INK, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b225: poison — or an insurance policy?
const poisonOrInsurance = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={560} y={200} text="POISON?" o={ramp(c.abs, wf(225, "poison") - 0.3)} size={40} dark={false} />
      <Tag x={1360} y={200} text="…OR INSURANCE?" o={ramp(c.abs, wf(225, "insurance") - 0.3)} size={40} dark={false} />
    </>}>
      <Sky id="cxDay" />
      <Paving y={880} />
      <g transform="translate(960 960)" stroke={INK} strokeWidth={4}>
        {[-120, 0, 120].map((d) => <ellipse key={d} cx={d} cy={-40} rx={70} ry={52} fill="#3f8a3a" />)}
      </g>
      <Fig x={560} y={1010} scale={0.54} {...look("brSailor")} holdR="none" rightArm={osc(s, 0.5, 100, 140)} leftArm={osc(s, 0.5, 60, 100)} mood="happy" />
      <Fig x={1360} y={1010} scale={0.54} {...look("macdonald")} facing={-1} holdR="none" rightArm={osc(s, 1.6, 60, 90)} mood="smug" />
      <Fig x={300} y={1010} scale={0.5} {...look("lady")} holdR="none" leftArm={osc(s, 0.7, 90, 130)} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b227: chapter 6 — Beitang, beside the lakes of the Imperial City
const beitang = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1260, 520]} over={<>
      <Tag x={1260} y={70} text="BEITANG · THE NORTH CATHEDRAL" o={ramp(c.abs, wf(227, "Beitang") - 0.3)} size={30} />
      <Tag x={1260} y={140} text="THE CHURCH OF THE SAVIOUR" o={ramp(c.abs, wf(227, "Saviour") - 0.3)} size={24} dark={false} />
    </>}>
      <Sky id="cxDay" />
      <rect x={-60} y={830} width={2040} height={300} fill="#c9d6b0" stroke={INK} strokeWidth={5} />
      <ellipse cx={360} cy={900} rx={380} ry={60} fill="#6fa6c8" stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${180 + i * 120 + osc(s, 2, -10, 10, i)} 900 q 30 -12 60 0`} fill="none" stroke="#e8f4fb" strokeWidth={4} />)}
      <Cathedral x={1260} y={860} s={0.82} />
      <Fig x={1680} y={1010} scale={0.46} {...look("nun")} facing={-1} leftArm={osc(s, 1.8, 30, 60)} />
      <Fig x={1820} y={1020} scale={0.4} {...look("convertW")} facing={-1} rightArm={osc(s, 1.4, 30, 60)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b228–b229: two miles apart — no soldiers to spare
const twoMiles = (c: Ctx) => {
  const k = ramp(c.abs, c.from + 0.4, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.03} focus={[960, 540]} over={<>
      <Tag x={960} y={1035} text="NO SOLDIERS TO SPARE — LARGELY ON ITS OWN" o={ramp(c.abs, wf(228, "soldiers") - 0.3)} size={28} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#e9dcbc" />
      {Array.from({ length: 14 }, (_, i) => <line key={i} x1={-60} y1={i * 80} x2={1980} y2={i * 80} stroke="#d8c8a2" strokeWidth={2} />)}
      <rect x={760} y={260} width={520} height={340} fill="#d8c08a" stroke={INK} strokeWidth={4} opacity={0.6} />
      <text x={1020} y={440} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill="#6b5536">IMPERIAL CITY</text>
      <ellipse cx={680} cy={360} rx={70} ry={130} fill="#8ab8d8" stroke={INK} strokeWidth={3} />
      <g transform="translate(560 280)">
        <rect x={-110} y={-50} width={220} height={100} rx={12} fill={P.cream} stroke={INK} strokeWidth={4} />
        <text x={0} y={12} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={P.crimson}>BEITANG</text>
      </g>
      <g transform="translate(1260 820)">
        <rect x={-200} y={-60} width={400} height={120} rx={12} fill={P.cream} stroke={INK} strokeWidth={4} />
        <text x={0} y={-6} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={P.royal}>LEGATION QUARTER</text>
        <text x={0} y={36} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill={INK}>~400 GUARDS</text>
      </g>
      <path d={`M 640 330 L ${lerp(640, 1120, k)} ${lerp(330, 760, k)}`} stroke={P.crimson} strokeWidth={8} strokeDasharray="20 12" />
      {k > 0.9 && <text x={960} y={560} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={P.crimson} stroke={P.cream} strokeWidth={6} paintOrder="stroke">~2 MILES</text>}
    </Stage>
  );
};

// ---------------------------------------------------------------- b230: Bishop Alphonse Favier (archive)
const favierPhoto = (c: Ctx) => (
  <Photo c={c} img="favier.jpg" cap="BISHOP ALPHONSE FAVIER" sub="French Lazarist · designed Beitang himself · Commons, public domain" w={620} h={820} x={760} focus={[0.5, 0.35]} mood="smug" />
);

// ---------------------------------------------------------------- b231: Favier lays in grain and takes in Catholic families
const grain = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={700} y={150} text="WEEKS BEFORE THE DIPLOMATS SAW THE DANGER" o={ramp(c.abs, c.from + 0.3)} size={26} />
      <Tag x={700} y={230} text="GRAIN LAID IN · CATHOLIC FAMILIES TAKEN IN" o={ramp(c.abs, wf(231, "grain") - 0.3)} size={26} />
    </>}>
      <Sky id="cxDay" />
      <Paving y={880} />
      <Cathedral x={1560} y={860} s={0.6} />
      <g stroke={INK} strokeWidth={4}>
        {Array.from({ length: 5 }, (_, i) => {
          const x = i < 3 ? 160 + i * 100 : 210 + (i - 3) * 100;
          const y = i < 3 ? 890 : 800;
          return (
            <g key={i}>
              <path d={`M ${x - 42} ${y} L ${x - 46} ${y - 62} Q ${x - 30} ${y - 84} ${x - 10} ${y - 80} L ${x - 14} ${y - 94} L ${x + 14} ${y - 94} L ${x + 10} ${y - 80} Q ${x + 30} ${y - 84} ${x + 46} ${y - 62} L ${x + 42} ${y} Z`} fill="#d8c08a" />
              <line x1={x - 12} y1={y - 80} x2={x + 12} y2={y - 80} stroke="#8a5a2a" strokeWidth={5} />
              <text x={x} y={y - 26} textAnchor="middle" fontSize={30} fill="#8a5a2a" stroke="none" fontFamily={TITLE} fontWeight={900}>米</text>
            </g>
          );
        })}
      </g>
      <Fig x={620} y={1010} scale={0.54} {...look("favier")} holdR="none" rightArm={osc(s, 1.5, 90, 130)} mood="stern" />
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={lerp(-80 - i * 150, 820 + i * 160, Math.min(1, s / 6))} y={1010 + (i % 2) * 14} scale={i === 2 ? 0.36 : 0.48} {...look(i === 1 ? "convertW" : "convert")} walk={s * 5} holdR="none" rightArm={20} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b234–b235: ~40 sailors — and hundreds of Chinese Catholic men
const defenders = (c: Ctx) => {
  const s = c.sec;
  const cath = ramp(c.abs, wf(235, "hundreds") - 0.3, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={480} y={150} text="30 FRENCH · LT PAUL HENRY" o={ramp(c.abs, wf(234, "Thirty") - 0.2)} size={24} dark={false} />
      <Tag x={1440} y={150} text="11 ITALIANS · LT ANGELO OLIVIERI" o={ramp(c.abs, wf(234, "eleven") - 0.2)} size={24} dark={false} />
      <Tag x={960} y={240} text="+ HUNDREDS OF CHINESE CATHOLIC MEN WITH SPEARS AND SWORDS" o={cath} size={22} />
    </>}>
      <Sky id="cxDusk" />
      <Paving y={880} />
      <Cathedral x={960} y={880} s={0.55} />
      <Fig x={320} y={1000} scale={0.5} {...look("henry")} holdR="sword" rightArm={osc(s, 1.3, 100, 140)} />
      {[0, 1].map((i) => <Fig key={i} x={480 + i * 130} y={1000} scale={0.46} {...look("frSailor")} holdR="rifle" rightArm={12} />)}
      <Fig x={1600} y={1000} scale={0.5} {...look("olivieri")} facing={-1} holdR="rifle" rightArm={osc(s, 2, 12, 30)} />
      <Fig x={1440} y={1000} scale={0.46} {...look("olivieri")} beard="none" facing={-1} holdR="rifle" rightArm={12} />
      <g opacity={cath}>
        {[0, 1, 2].map((i) => <Fig key={i} x={800 + i * 160} y={1040} scale={0.44} {...look("convert")} coat={["#6a7ab0", "#5a6a8a", "#7a6ab0"][i]} holdR={i === 1 ? "sword" : "spear"} rightArm={i === 1 ? 100 : 20} />)}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b238–b239: two months of shells; defenders on the roofs beat out the flames
const shelled = (c: Ctx) => {
  const s = c.sec;
  const hit = ramp(c.abs, c.from + 0.5, 4);
  const fire = ramp(c.abs, wf(239, "Fire") - 0.3, 0.8);
  const flash = (s * 1.2) % 1.5 < 0.12;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Tag x={960} y={70} text="FOR TWO MONTHS, SHELLS" o={ramp(c.abs, c.from + 0.3)} size={30} />
      <Tag x={960} y={1035} text="DEFENDERS ON THE ROOFS BEAT OUT THE FLAMES" o={ramp(c.abs, wf(239, "roofs") - 0.3)} size={26} />
    </>}>
      <Sky id="cxSmoke" />
      <Paving y={900} />
      <Cathedral x={960} y={900} s={0.82} hit={hit} />
      {flash && <circle cx={760 + ((s * 200) % 400)} cy={420} r={50} fill="#ffe08a" opacity={0.85} />}
      {fire > 0 && <Flames x={1110} y={440} s={0.6 * fire} sec={s} />}
      {fire > 0 && <Smoke x={1110} y={300} s={0.7} sec={s} c="#4a4448" />}
      <Fig x={1010} y={428} scale={0.34} {...look("frSailor")} holdR="none" rightArm={osc(s, 0.5, 90, 160)} leftArm={osc(s, 0.5, 90, 160, 0.25)} mood="worried" />
      <Fig x={420} y={1010} scale={0.5} {...look("convert")} holdR="none" rightArm={osc(s, 0.7, 110, 150)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b240: hunger — rations cut again and again; leaves and roots
const hunger = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, c.t * 1.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="RATIONS CUT AGAIN AND AGAIN" o={ramp(c.abs, wf(240, "rations") - 0.3)} size={30} />
      <Tag x={960} y={240} text="BY SURVIVORS' ACCOUNTS: LEAVES, ROOTS, WHATEVER GREW BETWEEN THE STONES" o={ramp(c.abs, wf(240, "leaves") - 0.3)} size={22} />
    </>}>
      <Interior lamp dim={0.3} />
      <g stroke={INK} strokeWidth={5} fill="#6a4a2e">
        <rect x={740} y={820} width={440} height={26} rx={6} />
        <rect x={780} y={846} width={24} height={164} />
        <rect x={1116} y={846} width={24} height={164} />
      </g>
      <g transform="translate(960 760)" stroke={INK} strokeWidth={5}>
        <path d="M -160 0 Q 0 120 160 0 Z" fill="#e8dcc4" />
        <ellipse cx={0} cy={0} rx={160} ry={24} fill="#f2e6c8" />
        <ellipse cx={0} cy={-4} rx={150 * (1 - k * 0.85)} ry={18 * (1 - k * 0.85)} fill="#d8c08a" stroke="none" />
      </g>
      {[0, 1, 2].map((i) => <path key={i} d={`M ${1300 + i * 70} 960 q 20 -60 40 0 q -20 20 -40 0`} fill="#5a8a3a" stroke={INK} strokeWidth={3} opacity={ramp(c.abs, wf(240, "leaves") - 0.2 + i * 0.3)} />)}
      <Fig x={560} y={1010} scale={0.52} {...look("nun")} leftArm={osc(s, 2, 40, 70)} mood="worried" />
      <Fig x={1360} y={1010} scale={0.5} {...look("convert")} facing={-1} pose="kneel" holdR="none" rightArm={osc(s, 1.4, 60, 100)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b241: the orphanage (handled quietly: candles, a nun)
const orphanage = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Tag x={960} y={1035} text="IN THE ORPHANAGE, CHILDREN DIED IN LARGE NUMBERS" o={ramp(c.abs, wf(241, "orphanage") - 0.3)} size={26} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#1f1a24" />
      {[560, 760, 960, 1160, 1360].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={700} r={70} fill="#ffd98a" opacity={0.18 + 0.06 * Math.sin(s * 3 + i)} />
          <rect x={x - 14} y={700} width={28} height={110} fill="#f2e6c8" stroke={INK} strokeWidth={3} />
          <path d={`M ${x} ${690 + osc(s, 0.7, -4, 4, i)} q -12 -20 0 -40 q 12 20 0 40`} fill="#ffb02e" />
        </g>
      ))}
      <rect x={-60} y={810} width={2040} height={300} fill="#2a2430" />
      <Fig x={300} y={1010} scale={0.52} {...look("nun")} nod={8} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b242–b243: 30 July — Paul Henry, in his early twenties
const henryFalls = (c: Ctx) => {
  const s = c.sec;
  const gone = ramp(c.abs, wf(242, "shot") - 0.1, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[860, 600]} over={<>
      <Chip text="30 JULY 1900" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={860} y={1035} text="LT PAUL HENRY · ONE OF THE MOST MOURNED MEN OF THE SIEGE" o={ramp(c.abs, wf(243, "mourned") - 0.3)} size={24} />
    </>}>
      <Sky id="cxDusk" />
      <Paving y={880} />
      <Sandbags x0={400} x1={1200} y={900} rows={3} />
      <g opacity={1 - gone}>
        <Fig x={760} y={880} scale={0.5} {...look("henry")} holdR="sword" rightArm={osc(s, 1, 100, 140)} />
      </g>
      <g opacity={gone}>
        <Flag x={760} y={880} k="fr" s={0.6} sec={s} />
      </g>
      <Fig x={540} y={880} scale={0.44} {...look("frSailor")} holdR="rifle" rightArm={gone > 0.5 ? 12 : 85} nod={gone * 10} mood={gone > 0.5 ? "worried" : "stern"} />
      <Fig x={980} y={880} scale={0.44} {...look("frSailor")} facing={-1} holdR="rifle" rightArm={gone > 0.5 ? 12 : 85} nod={gone * 10} mood={gone > 0.5 ? "worried" : "stern"} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b244–b246: underground — the sappers dig; defenders listen
const tunnel = (c: Ctx) => {
  const s = c.sec;
  const dig = Math.min(1, c.t * 1.3);
  const powder = ramp(c.abs, wf(246, "powder") - 0.3, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Tag x={600} y={70} text="THE ATTACKERS WENT UNDERGROUND" o={ramp(c.abs, c.from + 0.3)} size={30} />
      <Tag x={1340} y={1040} text="TUNNELS PACKED WITH BLACK POWDER" o={powder} size={24} />
    </>}>
      <Sky id="cxNight" />
      <rect x={-60} y={420} width={2040} height={700} fill="#6a5038" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={100 + i * 250} cy={560 + (i % 3) * 140} r={18} fill="#5a4430" />)}
      <g transform="translate(1300 420)" stroke={INK} strokeWidth={5}>
        <rect x={-200} y={-300} width={400} height={300} fill="#e8e2d4" />
        <path d="M -220 -296 L 0 -400 L 220 -296 Z" fill="#8a8e98" />
      </g>
      <Fig x={1180} y={420} scale={0.36} {...look("frSailor")} pose="kneel" holdR="none" lean={6} nod={12} rightArm={osc(s, 2, 60, 80)} mood="worried" />
      <path d={`M -60 860 L ${lerp(200, 1200, dig)} 860`} stroke="#3a2a1e" strokeWidth={110} />
      <Fig x={lerp(160, 1120, dig)} y={910} scale={0.36} {...look("sapper")} holdR="pickaxe" rightArm={osc(s, 0.6, 100, 160)} lean={6} />
      <Fig x={lerp(40, 960, dig)} y={910} scale={0.34} {...look("sapper")} coat="#5a4a3a" holdR="shovel" rightArm={osc(s, 0.7, 80, 130)} lean={6} />
      <g opacity={powder}>
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${1240 + i * 46} 890)`} stroke={INK} strokeWidth={3}><rect x={-20} y={-34} width={40} height={40} rx={8} fill="#3a2a1e" /><text x={0} y={-6} textAnchor="middle" fontSize={16} fill={P.goldLight} stroke="none" fontFamily={TITLE} fontWeight={900}>火</text></g>)}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- the shot list (Part 11)
export const p11: Shot[] = [
  { b: 225, kind: "draw", note: "Defenders laugh at three watermelons: a sailor doubles up, MacDonald looks smug, a wife laughs; POISON? …OR INSURANCE?", draw: poisonOrInsurance },
  { b: 226, kind: "close", note: "Host: two miles away, nobody was sending watermelons", heading: "TWO MILES AWAY…", mood: "grumpy" },
  { b: 227, kind: "draw", note: "Chapter 6 opens: the Gothic Beitang cathedral beside a lake of the Imperial City; a nun and a refugee; BEITANG · THE NORTH CATHEDRAL · THE CHURCH OF THE SAVIOUR (bottom-left kept clear for the chapter label)", draw: beitang },
  { b: 228, kind: "draw", note: "Parchment plan: Beitang by the lakes, the Imperial City, the Legation Quarter (~400 guards); a red dashed line: ~2 MILES; host; NO SOLDIERS TO SPARE — LARGELY ON ITS OWN", draw: twoMiles },
  { b: 230, kind: "draw", note: "Archive: Bishop Alphonse Favier (Commons PD), framed; host", draw: favierPhoto, sfx: [[0.02, "archive"]] },
  { b: 231, kind: "draw", note: "Favier directs; grain sacks stacked; Catholic families walk in toward the cathedral; WEEKS BEFORE THE DIPLOMATS SAW THE DANGER; GRAIN LAID IN · CATHOLIC FAMILIES TAKEN IN", draw: grain },
  { b: 232, kind: "card", note: "Host card: 3,000+ Chinese Catholics, plus priests and nuns, inside the compound by mid-June", title: "BY MID-JUNE", host: "r", mood: "surprised", body: { num: "3,000+", caption: "CHINESE CATHOLICS CRAMMED INSIDE, WITH PRIESTS AND NUNS" } },
  { b: 233, kind: "close", note: "Host: and who stood between those civilians and the attackers?", heading: "WHO STOOD BETWEEN THEM?", mood: "grumpy" },
  { b: 234, kind: "draw", note: "Before Beitang: Paul Henry with sword and two French sailors; Olivieri and an Italian sailor; then Chinese Catholic men with spears and a sword; 30 FRENCH · 11 ITALIANS; + HUNDREDS OF CHINESE CATHOLIC MEN", draw: defenders },
  { b: 236, kind: "card", note: "Host card: no foreign minister, no press corps", title: "AT BEITANG", host: "r", mood: "grumpy", body: { icons: [["crown", "NO FOREIGN MINISTER"], ["camera", "NO PRESS CORPS"]] } },
  { b: 238, kind: "draw", note: "Beitang under fire: shell flashes, the walls pocked; a roof fire; a French sailor beats out flames on the roof; FOR TWO MONTHS, SHELLS; DEFENDERS ON THE ROOFS BEAT OUT THE FLAMES", draw: shelled },
  { b: 240, kind: "draw", note: "A bowl's ration shrinks to almost nothing; leaves appear; a nun and a kneeling man; RATIONS CUT AGAIN AND AGAIN; BY SURVIVORS' ACCOUNTS: LEAVES, ROOTS…", draw: hunger },
  { b: 241, kind: "draw", note: "Quiet: a row of candles in the dark, a nun bows her head; IN THE ORPHANAGE, CHILDREN DIED IN LARGE NUMBERS (nothing shown)", draw: orphanage },
  { b: 242, kind: "draw", note: "30 July: Paul Henry directs the defence behind sandbags; he fades and a French flag stands in his place; his sailors lower their rifles; LT PAUL HENRY · ONE OF THE MOST MOURNED MEN OF THE SIEGE", draw: henryFalls },
  { b: 244, kind: "draw", note: "Cut-away of the ground: Qing sappers dig a tunnel toward the cathedral; a French sailor kneels and listens; powder kegs (火) packed at the end; THE ATTACKERS WENT UNDERGROUND; TUNNELS PACKED WITH BLACK POWDER", draw: tunnel },
];

void Interior; void popIn; void React;
