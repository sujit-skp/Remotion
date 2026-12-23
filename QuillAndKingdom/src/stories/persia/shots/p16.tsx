// Part 16 (37:30–40:00) = chapter 8 "The Shah Who Woke a Ghost", first half: the ghost in London, the White Revolution
// and SAVAK, the 2,500-year celebration (Oct 12–16, 1971), the Pasargadae opening, the borrowed cylinder, Ashraf's
// replica at the UN, the 'human rights' claim checked, the cost (b341–b362). Host in about half the shots.
// Every pop-in shot shows its title (and its items, dimmed) from its first frame.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { Plane } from "../../manchukuo/sets";
import { Chip, Cloud, Cylinder, CyrusTomb, Emblem, Fig, Narrator, Photo, Plain, Quote, Sky, Stage, Tag, Tent, Vitrine, INK, lerp, look, osc, popIn, ramp, wf } from "../draw";

// ---------------------------------------------------------------- b341: the ghost waiting in London
const ghost = (c: Ctx) => {
  const s = c.sec;
  const glow = 0.3 + 0.7 * ramp(c.abs, wf(341, "woke") - 0.2, 0.8);
  return (
    <Stage c={c} z0={1.05} z1={1} focus={[700, 600]} over={<>
      <Chip text="TO PROVE HE WAS NO FOREIGN PUPPET" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1250} y={250} text="BACK TO 539 BC" o={ramp(c.abs, wf(341, "539") - 0.3)} size={34} />
      <Tag x={700} y={1040} text="THE NINE-INCH GHOST · WAITING IN LONDON" o={ramp(c.abs, wf(341, "ghost") - 0.3)} size={28} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect width={1920} height={1080} fill="#23232e" />
      {[260, 700, 1140].map((x) => <rect key={x} x={x - 30} y={80} width={60} height={760} fill="#33333f" stroke="#15151c" strokeWidth={4} />)}
      <rect x={-60} y={840} width={2040} height={300} fill="#3a3530" stroke={INK} strokeWidth={5} />
      <circle cx={700} cy={520} r={330} fill="url(#tpGlow)" opacity={glow * 0.6} />
      <Vitrine x={700} y={960} s={1.05} glow={glow} />
      <Fig x={1150} y={1000} scale={0.56} {...look("curator")} facing={-1} rightArm={osc(s, 2.2, 30, 50)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b342–b344: the White Revolution · SAVAK
const whiteRev = (c: Ctx) => {
  const s = c.sec;
  const items: [string, string][] = [["LAND REFORM", "land"], ["LITERACY", "literacy"], ["VOTES FOR WOMEN", "votes"], ["THE ECONOMY BOOMS", "boom"]];
  const sv = ramp(c.abs, wf(344, "SAVAK") - 0.3, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
      <Tag x={960} y={70} text="THE LATE 1960s · IRAN AT BREAKNECK SPEED" o={ramp(c.abs, c.from + 0.1)} size={30} />
      <Tag x={1450} y={1040} text="LEFTISTS AND CLERICS ALIKE · JAILED" o={ramp(c.abs, wf(344, "jailed") - 0.3)} size={26} />
    </>}>
      <rect width={1060} height={1080} fill="#f7efd6" />
      <rect x={1060} width={860} height={1080} fill="#2a2a34" />
      <text x={530} y={190} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={44} fill={INK}>OIL MONEY + THE WHITE REVOLUTION</text>
      {items.map(([t, w], i) => {
        const k = popIn(c.abs, wf(343, w) - 0.15);
        return (
          <g key={t} opacity={k > 0 ? 1 : 0.3} transform={`translate(530 ${300 + i * 150}) scale(${k > 0 ? k : 1})`}>
            <rect x={-400} y={-55} width={800} height={100} rx={16} fill={i === 3 ? "#fff2b0" : "#fbf3dc"} stroke={i === 3 ? P.gold : INK} strokeWidth={5} />
            <text x={0} y={12} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={38} fill={i === 3 ? "#2a7a4a" : INK}>{t}</text>
          </g>
        );
      })}
      {/* the dark half: SAVAK's prison */}
      <text x={1490} y={190} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={44} fill={P.crimson} opacity={0.3 + 0.7 * sv}>SAVAK · SECRET POLICE</text>
      <g opacity={0.3 + 0.7 * sv}>
        <rect x={1180} y={330} width={620} height={560} fill="#3a3a44" stroke={INK} strokeWidth={6} />
        <Fig x={1360} y={860} scale={0.52} {...look("protester")} holdR="book" rightArm={osc(s, 3, 10, 20)} mood="worried" />
        <Fig x={1620} y={860} scale={0.52} {...look("cleric")} holdR="none" rightArm={osc(s, 3, 10, 20)} mood="worried" />
        {Array.from({ length: 7 }, (_, i) => <rect key={i} x={1205 + i * 85} y={330} width={16} height={560} fill="#9a9aa4" stroke={INK} strokeWidth={3} />)}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b345 (to "the shah held"): a young dynasty on 25 centuries
const ERAS: [string, string][] = [["ACHAEMENIDS", "#6a2a8a"], ["PARTHIANS", "#8a3a2a"], ["SASANIANS", "#2a6a4a"], ["CALIPHS · TURKS · MONGOLS", "#5a6a7a"], ["SAFAVIDS", "#c8202a"], ["QAJARS", "#3a2a6a"]];
const dynasty = (c: Ctx) => {
  const s = c.sec;
  const tree = popIn(c.abs, wf(345, "plant") - 0.2);
  const stack = ramp(c.abs, wf(345, "twenty-five") - 0.3, 1.0);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[860, 560]} over={<>
      <Chip text="TO SHOW THE WORLD A MODERN IRAN" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1450} y={250} text="PAHLAVI · A DYNASTY NOT YET 50 YEARS OLD" o={ramp(c.abs, wf(345, "fifty") - 0.3)} size={24} />
      <Tag x={1450} y={330} text="ON 25 CENTURIES OF HISTORY" o={stack} size={28} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={1500} y={460} s={0.7} />
      <Plain y={940} c="#d9c39a" hills="#b8a27a" />
      {/* the stack of eras (dim until "twenty-five centuries") */}
      <g opacity={0.35 + 0.65 * stack}>
        {ERAS.map(([t, col], i) => (
          <g key={t}>
            <rect x={560} y={880 - (i + 1) * 80} width={600} height={80} fill={col} stroke={INK} strokeWidth={5} />
            <text x={860} y={880 - i * 80 - 28} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={28} fill="#fbf3dc">{t}</text>
          </g>
        ))}
      </g>
      {/* the young tree planted on top */}
      <g opacity={tree > 0 ? 1 : 0.3} transform={`translate(860 400) scale(${tree > 0 ? tree : 1}) translate(-860 -400)`}>
        <rect x={850} y={300} width={20} height={100} fill="#7a5a2a" stroke={INK} strokeWidth={4} />
        <circle cx={860} cy={280} r={70} fill="#5aa84a" stroke={INK} strokeWidth={5} />
        <text x={860} y={290} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={24} fill="#fbf3dc">1925</text>
      </g>
      <Fig x={1300} y={1010} scale={0.6} {...look("shah")} facing={-1} holdR="none" rightArm={osc(s, 2, 70, 100)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b345 (from "the shah held"): the official celebration art (real)
const celebration = (c: Ctx) => (
  <Photo c={c} img="parade_1971.jpg" cap="THE 2,500-YEAR CELEBRATION OF THE PERSIAN EMPIRE" sub="Costume plate · Central Council for the Imperial Celebrations · public domain" w={560} h={860} x={700} focus={[0.5, 0.35]} zoom={1.08} mood="smug">
    <Tag x={1270} y={420} text="12–16 OCTOBER 1971" o={ramp(c.abs, wf(345, "October") - 0.3)} size={34} />
  </Photo>
);

// ---------------------------------------------------------------- b348–b349: 1 · Pasargadae — the columns cleared away
const pasargadae = (c: Ctx) => {
  const s = c.sec;
  const cols = 1 - ramp(c.abs, wf(349, "cleared") - 0.2, 1.0);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[760, 640]} over={<>
      <Chip text="1 · PASARGADAE · THE OPENING" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1350} y={180} text="THE SPEECH TO THE DEAD KING" o={ramp(c.abs, wf(348, "speech") - 0.3)} size={28} />
      <Tag x={1350} y={260} text="THE MEDIEVAL COLUMNS · CLEARED AWAY" o={ramp(c.abs, wf(349, "medieval") - 0.3)} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={300} y={170} s={0.8} />
      <Plain y={880} />
      <CyrusTomb x={760} y={880} s={0.85} cols={cols} />
      <Fig x={1240} y={1010} scale={0.62} {...look("shah")} facing={-1} rightArm={osc(s, 2, 70, 100)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b350–b352: 2 · the real cylinder, borrowed — the emblem
const loan = (c: Ctx) => {
  const s = c.sec;
  const fly = ramp(c.abs, wf(351, "flew") - 0.5, 2.0);
  const show = ramp(c.abs, wf(351, "shown") - 0.4, 0.8);
  const em = popIn(c.abs, wf(352, "emblem") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Chip text="2 · THE REAL CYLINDER · ON LOAN FROM THE BRITISH MUSEUM" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={700} y={1040} text="TEHRAN · ON SHOW FOR A WEEK · THE STAR OF A NEW MONUMENT" o={show} size={24} />
      {em > 0 && (
        <g transform={`translate(1520 480) scale(${em}) translate(-1520 -480)`}>
          <Emblem x={1520} y={480} s={0.85} />
          <Tag x={1520} y={710} text="THE EMBLEM OF THE CELEBRATION" size={24} />
        </g>
      )}
    </>}>
      <Sky id="cxDay" />
      <Cloud x={1600} y={160} s={0.7} />
      <Plain y={900} c="#d6c6a0" hills="#b8a888" />
      {/* the flight London → Tehran, then the case on show under a new arch */}
      {fly < 1 && <Plane x={lerp(-260, 2200, fly)} y={lerp(420, 300, fly)} s={0.9} facing={1} body="#e8e4dc" mark="none" sec={s} gear={false} />}
      <g opacity={show}>
        <path d="M 360 900 L 470 360 Q 700 250 930 360 L 1040 900 L 880 900 Q 860 560 700 540 Q 540 560 520 900 Z" fill="#efe6d6" stroke={INK} strokeWidth={6} />
        <Vitrine x={700} y={960} s={0.62} glow={0.7} />
      </g>
      <Fig x={lerp(1250, 1000, show)} y={1010} scale={0.56} {...look("curator")} facing={-1} holdR="suitcase" rightArm={15} walk={show > 0 && show < 1 ? s * 6 : undefined} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b353: Ashraf gives a replica to the UN
const unReplica = (c: Ctx) => {
  const s = c.sec;
  const give = ramp(c.abs, wf(353, "presented") - 0.3, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 620]} over={<>
      <Chip text="NEW YORK · 14 OCTOBER 1971 · THE UNITED NATIONS" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={540} y={180} text="PRINCESS ASHRAF · THE SHAH'S TWIN SISTER" o={ramp(c.abs, wf(353, "Princess") - 0.3)} size={24} />
      <Tag x={1350} y={180} text="U THANT · UN SECRETARY-GENERAL" o={ramp(c.abs, wf(353, "Secretary-General") - 0.3)} size={24} />
      <Quote x={960} y={280} w={1000} lines={["“The first charter of human rights", "in history”"]} o={ramp(c.abs, wf(353, "charter") - 0.3)} size={40} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect width={1920} height={1080} fill="#cfe0ea" />
      <rect x={560} y={470} width={800} height={90} rx={10} fill="#2a6ab8" stroke={INK} strokeWidth={5} />
      <text x={960} y={530} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={44} fill="#fbfaf6">UNITED NATIONS</text>
      <rect x={-60} y={880} width={2040} height={260} fill="#5a6a8a" stroke={INK} strokeWidth={5} />
      <Fig x={lerp(620, 780, give)} y={1010} scale={0.66} {...look("ashraf")} facing={1} holdR="none" rightArm={lerp(40, 80, give)} />
      <Fig x={1180} y={1010} scale={0.66} {...look("uthant")} facing={-1} rightArm={lerp(10, 75, give)} />
      <g transform={`translate(${lerp(850, 1010, give)} ${lerp(915, 900, give)}) scale(0.26)`}>
        <Cylinder x={0} y={0} />
      </g>
      <Fig x={340} y={1010} scale={0.5} {...look("cameraman")} facing={1} rightArm={osc(s, 2, 60, 75)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b355: the label — the shah's framing, fake translations online
const theLabel = (c: Ctx) => {
  const x = ramp(c.abs, wf(355, "fake") - 0.2, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
      <Tag x={960} y={80} text="THE LABEL: THE SHAH'S OWN MODERN FRAMING" o={ramp(c.abs, c.from + 0.1)} size={30} />
      <Tag x={960} y={1030} text="FAKE TRANSLATIONS · WORDS PUT IN CYRUS'S MOUTH" o={ramp(c.abs, wf(355, "fake") - 0.3)} size={26} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect width={1920} height={1080} fill="#2a3a4a" />
      {/* a phone with a viral post */}
      <rect x={640} y={170} width={560} height={800} rx={50} fill="#1a1a22" stroke={INK} strokeWidth={6} />
      <rect x={670} y={230} width={500} height={680} rx={14} fill="#fbfaf6" />
      <circle cx={720} cy={285} r={26} fill="#c8a23a" />
      <rect x={760} y={265} width={220} height={18} rx={9} fill="#9a9a9a" />
      <g transform="translate(920 470) scale(0.5)"><Cylinder x={0} y={0} /></g>
      <text x={920} y={640} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={30} fill="#2a2a2a">“Cyrus said: …”</text>
      {[690, 730, 770].map((y) => <rect key={y} x={710} y={y} width={420} height={16} rx={8} fill="#c8c8c8" />)}
      <text x={760} y={870} fontFamily="Inter, sans-serif" fontWeight={700} fontSize={26} fill={P.crimson}>♥ 2.1M   ↻ 480K</text>
      <g opacity={x}>
        <rect x={700} y={520} width={440} height={110} rx={10} fill="none" stroke={P.crimson} strokeWidth={10} transform="rotate(-8 920 575)" />
        <text x={920} y={600} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={70} fill={P.crimson} transform="rotate(-8 920 575)">FAKE</text>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b356–b358: what it is — and what it is not
const whatItIs = (c: Ctx) => {
  const items: [string, number, number][] = [
    ["A TRADITIONAL BABYLONIAN BUILDING INSCRIPTION", 356, 0],
    ["PRAISES A CONQUEROR · TEMPLES RESTORED", 356, 1],
    ["DISPLACED PEOPLE SENT HOME", 356, 2],
    ["PRACTICAL · RELATIVELY TOLERANT · REMARKABLE FOR 539 BC", 357, 3],
  ];
  const cue = (i: number) => [wf(356, "traditional"), wf(356, "praising"), wf(356, "displaced"), wf(357, "practical")][i];
  const no = popIn(c.abs, wf(358, "not") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
      <Tag x={860} y={80} text="HISTORIANS · INCLUDING THE BRITISH MUSEUM'S OWN CURATORS" o={ramp(c.abs, c.from + 0.1)} size={26} />
      {no > 0 && (
        <g transform={`translate(860 900) scale(${no}) rotate(-5)`}>
          <rect x={-420} y={-70} width={840} height={120} rx={14} fill="#fbf3dc" stroke={P.crimson} strokeWidth={8} />
          <text x={0} y={20} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={60} fill={P.crimson}>NOT A BILL OF RIGHTS</text>
        </g>
      )}
      <Narrator c={c} mood="smug" />
    </>}>
      <rect width={1920} height={1080} fill="#f3e2b8" />
      <g transform="translate(260 380) scale(0.6)"><Cylinder x={0} y={0} glow={0.3} /></g>
      {items.map(([t, , i]) => {
        const k = ramp(c.abs, cue(i) - 0.3, 0.4);
        return (
          <g key={t} opacity={0.3 + 0.7 * k}>
            <rect x={520} y={200 + i * 140} width={1060} height={100} rx={14} fill="#fbf3dc" stroke={INK} strokeWidth={4} />
            <text x={570} y={265 + i * 140} fontFamily="Cinzel, serif" fontWeight={900} fontSize={i === 3 ? 26 : 30} fill={INK}>{k > 0.5 ? "✓ " : "· "}{t}</text>
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b362: the picture — silk tents and Maxim's vs the villages
const picture = (c: Ctx) => {
  const s = c.sec;
  const vil = ramp(c.abs, wf(362, "while") - 0.3, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
      <Tag x={960} y={70} text="WHICHEVER FIGURE YOU BELIEVE: A DISASTROUS PICTURE" o={ramp(c.abs, c.from + 0.1)} size={28} />
      <Tag x={480} y={1040} text="FOOD FLOWN IN FROM MAXIM'S OF PARIS" o={ramp(c.abs, wf(362, "Maxim's") - 0.3)} size={24} />
      <Tag x={1440} y={980} text="MORE THAN HALF OF IRANIANS · IN VILLAGES" o={ramp(c.abs, wf(362, "half") - 0.3)} size={22} />
      <Tag x={1440} y={1045} text="ORDINARY PEOPLE · KEPT FAR AWAY" o={ramp(c.abs, wf(362, "kept") - 0.3)} size={24} />
    </>}>
      {/* left: the tent city */}
      <rect width={960} height={1080} fill="#f7e8c6" />
      <Tent x={480} y={800} s={1.1} c="#e8d8a8" glow={0.8} />
      <rect x={250} y={800} width={460} height={40} fill="#fbfaf6" stroke={INK} strokeWidth={4} />
      {[300, 400, 560, 660].map((x) => <circle key={x} cx={x} cy={790} r={14} fill="#c8a23a" stroke={INK} strokeWidth={3} />)}
      <Fig x={220} y={960} scale={0.52} {...look("guest")} facing={1} rightArm={osc(s, 1.6, 80, 110)} mood="happy" />
      <Fig x={740} y={960} scale={0.52} {...look("guest")} coat="#5a2a3a" facing={-1} rightArm={osc(s + 1, 1.6, 80, 110)} mood="happy" />
      <rect x={410} y={900} width={140} height={70} fill="#c9a26a" stroke={INK} strokeWidth={4} />
      <text x={480} y={945} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={22} fill={INK}>Maxim's</text>
      {/* right: the village (dim until "while") */}
      <g opacity={0.3 + 0.7 * vil}>
        <rect x={960} width={960} height={1080} fill="#d8c9a6" />
        <rect x={960} y={0} width={960} height={600} fill="#bfdcef" />
        {[1080, 1330, 1580].map((x, i) => (
          <g key={x}>
            <rect x={x} y={480 - (i % 2) * 20} width={200} height={140 + (i % 2) * 20} fill="#b8986a" stroke={INK} strokeWidth={5} />
            <rect x={x + 80} y={540} width={44} height={80} fill="#5a4030" stroke={INK} strokeWidth={3} />
          </g>
        ))}
        <Fig x={1240} y={920} scale={0.5} {...look("villager")} facing={1} rightArm={osc(s, 1.4, 20, 60)} />
        <Fig x={1600} y={920} scale={0.5} {...look("villagerW")} facing={-1} leftArm={osc(s + 1, 2, 20, 40)} />
      </g>
      <line x1={960} y1={140} x2={960} y2={1000} stroke={INK} strokeWidth={8} strokeDasharray="24 16" />
    </Stage>
  );
};

export const p16: Shot[] = [
  { b: 341, kind: "draw", note: "A dark London gallery: the cylinder in its glass case begins to glow; a curator stands by; chip TO PROVE HE WAS NO FOREIGN PUPPET; BACK TO 539 BC · THE NINE-INCH GHOST · WAITING IN LONDON; host", draw: ghost },
  { b: 342, kind: "draw", note: "Split: THE LATE 1960s · IRAN AT BREAKNECK SPEED — left OIL MONEY + THE WHITE REVOLUTION, four cards (dim from the start) pop in: LAND REFORM · LITERACY · VOTES FOR WOMEN · THE ECONOMY BOOMS; right, dark: SAVAK · SECRET POLICE — a leftist and a cleric behind bars; LEFTISTS AND CLERICS ALIKE · JAILED", draw: whiteRev, sfx: [[0.3, "card"], [0.45, "card"], [0.6, "card"], [0.75, "card"]] },
  { b: 345, kind: "draw", note: "A stack of eras (ACHAEMENIDS → QAJARS) with a young tree marked 1925 planted on top; the shah beside it; chip TO SHOW THE WORLD A MODERN IRAN; PAHLAVI · A DYNASTY NOT YET 50 YEARS OLD · ON 25 CENTURIES OF HISTORY; host", draw: dynasty },
  { b: 345, w: 18, kind: "draw", note: "Archive: an official costume plate of the celebration (Achaemenid standard-bearer; Central Council for the Imperial Celebrations, PD), framed; 12–16 OCTOBER 1971; host", draw: celebration, sfx: [[0.02, "archive"]] },
  { b: 346, kind: "close", note: "Host close-up: FORGET THE CHAMPAGNE · WATCH CYRUS", heading: "FORGET THE CHAMPAGNE · WATCH CYRUS", mood: "smug" },
  { b: 348, kind: "draw", note: "1 · Pasargadae: the tomb with its medieval columns, which fade away; the shah speaks; THE SPEECH TO THE DEAD KING · THE MEDIEVAL COLUMNS · CLEARED AWAY; host", draw: pasargadae },
  { b: 350, kind: "draw", note: "2 · The real cylinder on loan: a plane crosses the sky; then a new white arch with the glass case inside, a curator walks up; the 1971 emblem pops in; TEHRAN · ON SHOW FOR A WEEK · THE STAR OF A NEW MONUMENT · THE EMBLEM OF THE CELEBRATION", draw: loan, sfx: [[0.85, "card"]] },
  { b: 353, kind: "draw", note: "New York, 14 Oct 1971: Princess Ashraf hands a replica cylinder to U Thant under the UN emblem; a cameraman films; quote “THE FIRST CHARTER OF HUMAN RIGHTS IN HISTORY”; host", draw: unReplica },
  { b: 354, kind: "close", note: "Host close-up: LET'S CHECK THAT CLAIM", heading: "LET'S CHECK THAT CLAIM", mood: "grumpy" },
  { b: 355, kind: "draw", note: "A phone with a viral post of the cylinder and a fake 'Cyrus said' quote; a red FAKE stamp; THE LABEL: THE SHAH'S OWN MODERN FRAMING · FAKE TRANSLATIONS · WORDS PUT IN CYRUS'S MOUTH; host", draw: theLabel, sfx: [[0.6, "card"]] },
  { b: 356, kind: "draw", note: "The cylinder beside four check cards (dim from the start): A TRADITIONAL BABYLONIAN BUILDING INSCRIPTION · PRAISES A CONQUEROR · TEMPLES RESTORED · DISPLACED PEOPLE SENT HOME · PRACTICAL · RELATIVELY TOLERANT · REMARKABLE FOR 539 BC; stamp NOT A BILL OF RIGHTS; host", draw: whatItIs, sfx: [[0.2, "card"], [0.45, "card"], [0.65, "card"], [0.9, "card"]] },
  { b: 359, kind: "card", note: "Host card: bars — FOREIGN NEWSPAPERS $100M OR MORE vs OFFICIAL FIGURE ~$17M; NOT COUNTING ROADS, HOTELS, AIRPORTS", title: "THE COST · THE NUMBERS NEED CARE", host: "r", mood: "grumpy", body: { bars: [{ label: "FOREIGN NEWSPAPERS", v: 100, shown: "$100M OR MORE", c: P.crimson }, { label: "OFFICIAL FIGURE", v: 17, shown: "~$17M", c: "#2a55b8" }], caption: "OFFICIAL FIGURE: NOT COUNTING ROADS, HOTELS, AIRPORTS" } },
  { b: 362, kind: "draw", note: "Split: a glowing silk tent with foreign guests dining (a Maxim's crate) vs a village of mud houses with villagers (dim until 'while'); FOOD FLOWN IN FROM MAXIM'S OF PARIS · MORE THAN HALF OF IRANIANS · IN VILLAGES · ORDINARY PEOPLE · KEPT FAR AWAY", draw: picture },
];
