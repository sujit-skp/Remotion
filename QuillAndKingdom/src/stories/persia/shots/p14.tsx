// Part 14 (32:30–35:00) = chapter 7 "The Dig and the Name": oil (1901–1914), the 1906 constitution, chaos, Reza Khan →
// Reza Shah, Pahlavi, the moderniser, the 1934–35 note: say IRAN, not Persia (b301–b321). Host in about half the shots.
// Every pop-in shot shows its title from its first frame (lesson from Part 8).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { AncientHall, Chip, Cloud, Fig, Narrator, Plain, Sky, Smoke, Stage, Tag, INK, lerp, look, osc, popIn, ramp, wf } from "../draw";

// ---------------------------------------------------------------- b302: the D'Arcy concession, 1901
const concession = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="TEHRAN · 1901 · THE D'ARCY CONCESSION" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1350} y={170} text="OIL RIGHTS · MOST OF IRAN · 60 YEARS" o={ramp(c.abs, wf(302, "sixty") - 0.3)} size={26} />
      <Tag x={1350} y={250} text="£20,000 · SOME SHARES · 16% OF PROFITS" o={ramp(c.abs, wf(302, "twenty") - 0.3)} size={26} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <AncientHall />
      <rect x={640} y={820} width={560} height={50} fill="#8a5a2a" stroke={INK} strokeWidth={5} />
      <rect x={830} y={770} width={180} height={60} rx={6} fill="#fbf3dc" stroke={INK} strokeWidth={4} transform={`rotate(-4 920 800)`} />
      <Fig x={520} y={1010} scale={0.66} {...look("qajar")} facing={1} holdR="papers" rightArm={osc(s, 2, 60, 90)} mood="worried" />
      <Fig x={1320} y={1010} scale={0.66} {...look("darcy")} facing={-1} rightArm={osc(s, 2, 60, 90)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b303–b306: the gusher at Masjed Soleyman → the Royal Navy's fuel
const gusher = (c: Ctx) => {
  const s = c.sec;
  const g = ramp(c.abs, wf(303, "gushed") - 0.3, 0.8);
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[900, 560]} over={<>
      <Chip text="MASJED SOLEYMAN · 26 MAY 1908" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1350} y={170} text="THE FIRST COMMERCIAL OIL STRIKE IN THE MIDDLE EAST" o={ramp(c.abs, wf(303, "first") - 0.3)} size={22} />
      <Tag x={1350} y={250} text="ANGLO-PERSIAN OIL COMPANY → BP" o={ramp(c.abs, wf(304, "Anglo-Persian") - 0.3)} size={26} />
      <Tag x={1350} y={330} text="THE ROYAL NAVY SWITCHES TO OIL" o={ramp(c.abs, wf(305, "Navy") - 0.3)} size={26} />
      <Tag x={900} y={1040} text="THE FUEL TANK OF THE BRITISH EMPIRE" o={ramp(c.abs, wf(306, "fuel") - 0.3)} size={30} />
    </>}>
      <Sky id="cxDay" />
      <Plain y={860} c="#c9a86a" hills="#9a7a4a" />
      {/* derrick */}
      <g transform="translate(860 860)">
        <path d="M -90 0 L -20 -420 L 20 -420 L 90 0" fill="none" stroke="#4a3a2a" strokeWidth={14} />
        {[-320, -220, -120].map((y) => <line key={y} x1={-70 + (420 + y) * 0.05} y1={y} x2={70 - (420 + y) * 0.05} y2={y} stroke="#4a3a2a" strokeWidth={10} />)}
        {g > 0 && (
          <g opacity={g}>
            <path d={`M -14 -420 Q -60 ${-620 - osc(s, 0.6, 0, 40)} -160 -520 Q -60 -560 0 -700 Q 60 -560 160 -520 Q 60 ${-620 - osc(s, 0.6, 0, 40, 1)} 14 -420 Z`} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
            {[-120, 0, 120].map((dx, i) => <circle key={dx} cx={dx * 1.2} cy={-460 + ((s * 200 + i * 60) % 420)} r={14} fill="#1a1a1a" />)}
          </g>
        )}
      </g>
      <Fig x={1300} y={1000} scale={0.56} {...look("briton")} facing={-1} rightArm={osc(s, 1.4, 100, 140)} mood="happy" />
      <Fig x={420} y={1000} scale={0.56} {...look("worker")} facing={1} rightArm={osc(s, 1.4, 100, 140)} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b308–b310: the constitution, 1906 · the parliament shelled, 1908
const majles = (c: Ctx) => {
  const s = c.sec;
  const shell = ramp(c.abs, wf(309, "shelled") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Chip text="TEHRAN · 1906 · THE CONSTITUTION" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1350} y={170} text="MERCHANTS · CLERICS · REFORMERS" o={ramp(c.abs, wf(308, "merchants") - 0.3)} size={26} />
      <Tag x={1350} y={250} text="IRAN'S FIRST ELECTED PARLIAMENT" o={ramp(c.abs, wf(308, "parliament") - 0.3)} size={26} />
      <Tag x={1350} y={330} text="1908 · RUSSIAN-LED COSSACKS SHELL IT" o={shell} size={26} />
      <Tag x={960} y={1040} text="BY 1918: OCCUPIED · STARVING · FALLING APART" o={ramp(c.abs, wf(310, "occupied") - 0.3)} size={28} />
    </>}>
      <Sky id={shell > 0.5 ? "cxSmoke" : "cxDay"} />
      <Cloud x={300} y={170} s={0.8} />
      <Plain y={880} c="#d2c29a" />
      {/* the parliament building */}
      <g transform="translate(960 880)">
        <rect x={-320} y={-260} width={640} height={260} fill="#efe4ca" stroke={INK} strokeWidth={5} />
        <path d="M -360 -260 L 0 -380 L 360 -260 Z" fill="#c9a26a" stroke={INK} strokeWidth={5} />
        {[-240, -120, 0, 120, 240].map((x) => <rect key={x} x={x - 20} y={-240} width={40} height={240} fill="#fbf7ee" stroke={INK} strokeWidth={4} />)}
      </g>
      {shell > 0 && <Smoke x={1100} y={520} s={1.2} sec={s} />}
      {shell < 0.5 && [440, 600, 1350, 1510].map((x, i) => <Fig key={x} x={x} y={1010 - (i % 2) * 10} scale={0.54} {...look(i % 2 ? "bazaari" : "mobad")} facing={(x < 960 ? 1 : -1) as 1 | -1} rightArm={osc(s + i, 1.2, 120, 160)} mood="happy" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b311–b313: Reza Khan → Reza Shah · "Pahlavi"
const rezaShah = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[900, 640]} over={<>
      <Chip text="REZA KHAN · THE PERSIAN COSSACK BRIGADE" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1350} y={170} text="1921 COUP · 1925 THE LAST QAJAR DEPOSED" o={ramp(c.abs, wf(312, "1921") - 0.3)} size={24} />
      <Tag x={1350} y={250} text="REZA SHAH" o={ramp(c.abs, wf(312, "Reza") - 0.3)} size={32} />
      <Tag x={1350} y={330} text="'PAHLAVI' · THE SASANIANS' LANGUAGE" o={ramp(c.abs, wf(313, "Pahlavi") - 0.3)} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <AncientHall />
      <Fig x={760} y={1010} scale={0.76} {...look("rezaShah")} facing={1} rightArm={osc(s, 2, 30, 50)} />
      <Fig x={480} y={1005} scale={0.56} {...look("qajarSoldier")} facing={1} rightArm={15} />
      <g opacity={1 - ramp(c.abs, wf(312, "deposed") - 0.3)}>
        <Fig x={1180} y={1010} scale={0.6} {...look("qajar")} facing={-1} mood="worried" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b314–b315: the moderniser
const moderniser = (c: Ctx) => {
  const items: [string, string][] = [["CRUSHED REBEL TRIBES", "crushed"], ["TRANS-IRANIAN RAILWAY · NO FOREIGN LOANS", "Railway"], ["TEHRAN UNIVERSITY", "University"], ["END OF FOREIGNERS' LEGAL PRIVILEGES", "privileges"], ["1936 · VEILS BANNED IN PUBLIC", "veils"]];
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<Narrator c={c} mood="smug" />}>
      <rect width={1920} height={1080} fill="#f3e2b8" />
      <text x={860} y={130} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={44} fill={INK}>AN AUTHORITARIAN MODERNISER · LIKE ATATÜRK</text>
      {items.map(([t, w], i) => {
        const k = popIn(c.abs, wf(315, w) - 0.1);
        // lesson (Part 8): all five cards wait dimmed from the first frame, then pop in on their words
        return (
          <g key={t} opacity={k > 0 ? 1 : 0.3} transform={`translate(860 ${240 + i * 150}) scale(${k > 0 ? k : 1})`}>
            <rect x={-620} y={-55} width={1240} height={100} rx={16} fill="#fbf3dc" stroke={INK} strokeWidth={5} />
            <text x={0} y={12} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={36} fill={i === 4 ? P.crimson : INK}>{k > 0 ? t : "· · ·"}</text>
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b316–b317: the note to the embassies
const theNote = (c: Ctx) => {
  const x = ramp(c.abs, wf(317, "stop") - 0.2, 0.6);
  const iran = popIn(c.abs, wf(317, "Iran") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.04} vig={false} over={<>
      <Chip text="DECEMBER 1934 · A NOTE TO FOREIGN EMBASSIES" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={1000} text="FROM NOWRUZ · 21 MARCH 1935" o={ramp(c.abs, wf(317, "Nowruz") - 0.3)} size={30} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect width={1920} height={1080} fill="#2a3a4a" />
      <rect x={460} y={200} width={900} height={640} rx={10} fill="#fbf3dc" stroke={INK} strokeWidth={6} />
      {[0, 1, 2, 3].map((r) => <line key={r} x1={520} y1={300 + r * 40} x2={1300} y2={300 + r * 40} stroke="#9a8a6a" strokeWidth={5} strokeDasharray="30 12" />)}
      <text x={910} y={600} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={110} fill="#6a5a4a">PERSIA</text>
      <line x1={600} y1={570} x2={lerp(600, 1220, x)} y2={570} stroke={P.crimson} strokeWidth={16} />
      {iran > 0 && <text x={910} y={760} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={120 * iran} fill="#2a7a4a">IRAN</text>}
    </Stage>
  );
};

export const p14: Shot[] = [
  { b: 301, kind: "draw", note: "Tehran 1901: a Qajar shah hands a concession paper across a table to William Knox D'Arcy; chip; OIL RIGHTS · MOST OF IRAN · 60 YEARS · £20,000 · SOME SHARES · 16% OF PROFITS; host", draw: concession },
  { b: 303, kind: "draw", note: "Masjed Soleyman, 26 May 1908: a wooden derrick, black oil gushes; a British oilman cheers, a local worker stares; THE FIRST COMMERCIAL OIL STRIKE IN THE MIDDLE EAST · ANGLO-PERSIAN OIL COMPANY → BP · THE ROYAL NAVY SWITCHES TO OIL · THE FUEL TANK OF THE BRITISH EMPIRE", draw: gusher },
  { b: 307, kind: "draw", note: "Tehran 1906: a columned parliament building; merchants and clerics cheer; then smoke — 1908 · RUSSIAN-LED COSSACKS SHELL IT; BY 1918: OCCUPIED · STARVING · FALLING APART", draw: majles },
  { b: 311, kind: "draw", note: "Reza Khan in a khaki uniform with a soldier; the last Qajar shah fades away; chip; 1921 COUP · 1925 THE LAST QAJAR DEPOSED · REZA SHAH · 'PAHLAVI' · THE SASANIANS' LANGUAGE; host", draw: rezaShah },
  { b: 314, kind: "draw", note: "AN AUTHORITARIAN MODERNISER · LIKE ATATÜRK: five cards pop in — CRUSHED REBEL TRIBES · TRANS-IRANIAN RAILWAY · NO FOREIGN LOANS · TEHRAN UNIVERSITY · END OF FOREIGNERS' LEGAL PRIVILEGES · 1936 · VEILS BANNED IN PUBLIC; host", draw: moderniser, sfx: [[0.3, "card"], [0.45, "card"], [0.6, "card"], [0.75, "card"], [0.9, "card"]] },
  { b: 316, kind: "draw", note: "A diplomatic note: PERSIA is struck out in red and IRAN pops in below; chip DECEMBER 1934 · A NOTE TO FOREIGN EMBASSIES; FROM NOWRUZ · 21 MARCH 1935; host", draw: theNote, sfx: [[0.5, "card"], [0.8, "card"]] },
  { b: 318, kind: "card", note: "Host card: chain SASANIANS: ERANSHAHR → FERDOWSI: IRAN → 1935: IRAN", title: "NOT INVENTED · RESTORED", host: "r", mood: "smug", body: { chain: ["SASANIANS: ERANSHAHR", "FERDOWSI: IRAN", "1935: IRAN"] } },
  { b: 321, kind: "card", note: "Host card: vs — 'PERSIA': outsiders' word, one province (Pars) / 'IRAN': the people's own name", title: "TWO NAMES", host: "r", mood: "smug", body: { vs: [{ h: "'PERSIA'", lines: ["OUTSIDERS' WORD", "ONE PROVINCE: PARS"], c: "#6a5a4a" }, { h: "'IRAN'", lines: ["THE PEOPLE'S OWN NAME", "SINCE THE SASANIANS"], c: "#2a7a4a" }] } },
];

void PL;
