// Part 18 (42:30–44:36, the last) = chapter 9 "The Return", end: the leaders of the Islamic Republic praise Cyrus (2010),
// the whole ledger — the dynasties fell again and again, Iran forgot its founder, it survived by reinventing itself and
// carrying its language; the mirror; nobody owns Cyrus for good; the scribe's reed; the question; the Ottoman film next
// (b385–b402). Every pop-in shot shows its title and dimmed items from frame 1.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { Chip, Cloud, Cylinder, CyrusTomb, Fig, Narrator, Photo, Plain, Sky, Stage, Tag, Vitrine, AncientHall, INK, look, osc, popIn, ramp, wf } from "../draw";

// ---------------------------------------------------------------- b385: the Islamic Republic's leaders praise Cyrus
const praise = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[860, 620]} over={<>
      <Chip text="THE OPENING · NATIONAL MUSEUM OF IRAN, 2010" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1300} y={180} text="THE LEADERS OF THE ISLAMIC REPUBLIC" o={ramp(c.abs, wf(385, "leaders") - 0.3)} size={26} />
      <Tag x={1300} y={260} text="THE SYSTEM BUILT AGAINST THE SHAH" o={ramp(c.abs, wf(385, "opposition") - 0.3)} size={26} />
      <Tag x={1300} y={340} text="CYRUS: 'A SYMBOL OF IRANIAN GREATNESS'" o={ramp(c.abs, wf(385, "praised") - 0.3)} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <AncientHall />
      <Vitrine x={560} y={960} s={0.85} glow={0.8} />
      <rect x={830} y={760} width={140} height={250} fill="#5a3a22" stroke={INK} strokeWidth={5} />
      <Fig x={900} y={1010} scale={0.62} {...look("cleric")} mood="happy" holdR="none" rightArm={osc(s, 1.4, 80, 120)} />
      <Fig x={1180} y={1010} scale={0.6} {...look("visitor2010")} coat="#2a2a34" mood="happy" rightArm={osc(s + 1, 1.8, 30, 60)} />
      <Fig x={1400} y={1010} scale={0.5} {...look("cameraman")} facing={-1} rightArm={osc(s, 2, 60, 75)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b386–b388: the whole ledger — they fell again and again
const FELL: [string, string][] = [["MACEDONIANS", "Macedonians"], ["ARABS", "Arabs"], ["TURKS", "Turks"], ["MONGOLS", "Mongols"], ["TIMUR", "Timur"], ["AFGHANS", "Afghans"], ["THEIR OWN PEOPLE", "own"]];
const fell = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
    <Tag x={860} y={80} text="THE WHOLE LEDGER · 539 BC → TODAY" o={ramp(c.abs, c.from + 0.1)} size={32} />
    <Tag x={860} y={170} text="NOT BECAUSE ITS DYNASTIES WERE UNBEATABLE" o={ramp(c.abs, wf(387, "unbeatable") - 0.4)} size={28} />
    <Narrator c={c} mood="smug" />
  </>}>
    <rect width={1920} height={1080} fill="#2a2a3a" />
    {FELL.map(([t, w], i) => {
      const k = popIn(c.abs, wf(388, w) - 0.15);
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = i === 6 ? 860 : 520 + col * 680;
      const y = 300 + row * 160;
      return (
        <g key={t} opacity={k > 0 ? 1 : 0.28} transform={`translate(${x} ${y}) scale(${k > 0 ? k : 1})`}>
          <rect x={-300} y={-55} width={600} height={100} rx={14} fill={i === 6 ? "#fff2b0" : "#f7e8c6"} stroke={i === 6 ? P.crimson : INK} strokeWidth={5} />
          <text x={0} y={12} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={i === 6 ? 36 : 40} fill={i === 6 ? P.crimson : INK}>{k > 0 ? `FELL TO: ${t}` : "· · ·"}</text>
        </g>
      );
    })}
  </Stage>
);

// ---------------------------------------------------------------- b389–b390: nor by remembering — Solomon's mother
const forgot = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[760, 640]} over={<>
      <Chip text="NOR BY REMEMBERING" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1350} y={180} text="ITS FIRST FOUNDER · FORGOTTEN ~2,000 YEARS" o={ramp(c.abs, wf(390, "forgot") - 0.3)} size={24} />
      <Tag x={1350} y={260} text="HIS TOMB: 'SOLOMON'S MOTHER'" o={ramp(c.abs, wf(390, "Solomon's") - 0.3)} size={28} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <Sky id="cxDusk" />
      <Cloud x={400} y={170} s={0.7} c="#f4e2d0" />
      <Plain y={880} />
      <CyrusTomb x={760} y={880} s={0.85} cols={1} />
      <Fig x={1240} y={1010} scale={0.56} {...look("shepherd")} facing={-1} rightArm={osc(s, 2.4, 20, 40)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b391–b392: reinvention — the scribes carry the language
const LANGS: [string, string, number][] = [["ARAMAIC", "Aramaic", 392], ["GREEK", "Greek", 392], ["MIDDLE PERSIAN", "Middle", 392], ["ARABIC", "Arabic", 392], ["NEW PERSIAN", "Ferdowsi", 392]];
const scribes = (c: Ctx) => {
  const s = c.sec;
  const out = ramp(c.abs, wf(392, "outlast") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
      <Tag x={960} y={80} text="IRAN SURVIVED BY REINVENTING ITSELF · AND CARRYING ITS LANGUAGE" o={ramp(c.abs, c.from + 0.1)} size={26} />
      <Tag x={960} y={1040} text="OUTLASTED EVERY SWORD THAT CROSSED THE PLATEAU" o={out} size={28} />
    </>}>
      <rect width={1920} height={1080} fill="#f3e2b8" />
      {LANGS.map(([t, w, b], i) => {
        const k = popIn(c.abs, wf(b, w) - 0.15);
        const x = 220 + i * 370;
        return (
          <g key={t} opacity={k > 0 ? 1 : 0.3}>
            <g transform={`translate(${x} 400) scale(${k > 0 ? k : 1}) translate(${-x} -400)`}>
              <rect x={x - 165} y={330} width={330} height={120} rx={14} fill={i === 4 ? "#fff2b0" : "#fbf3dc"} stroke={i === 4 ? P.gold : INK} strokeWidth={5} />
              <text x={x} y={405} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={30} fill={i === 4 ? "#2a55b8" : INK}>{t}</text>
            </g>
            {i < 4 && <text x={x + 185} y={410} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={40} fill={INK}>→</text>}
          </g>
        );
      })}
      <Fig x={520} y={900} scale={0.56} {...look("dabir")} facing={1} rightArm={osc(s, 0.9, 70, 95)} />
      <Fig x={1700} y={900} scale={0.6} {...look("ferdowsi")} facing={-1} rightArm={osc(s, 1.1, 70, 95)} />
      <rect x={300} y={900} width={1520} height={14} fill="#8a6a3a" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b393: a mirror — each generation sees the Iran it wants
const MIRROR = ["rezaShah", "shah", "cleric", "visitorW"];
const mirror = (c: Ctx) => {
  const s = c.sec;
  const on = ramp(c.abs, wf(393, "mirror") - 0.3, 0.5);
  const idx = Math.floor(Math.max(0, c.abs - wf(393, "mirror")) / 0.9) % MIRROR.length;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<>
      <Tag x={960} y={80} text="1879 · A PIECE OF BABYLONIAN CLAY COMES OUT OF THE GROUND" o={ramp(c.abs, c.from + 0.1)} size={26} />
      <Tag x={960} y={1040} text="A MIRROR · EACH GENERATION SEES THE IRAN IT WANTS TO BUILD" o={ramp(c.abs, wf(393, "generation") - 0.3)} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect width={1920} height={1080} fill="#2a2a3a" />
      <g transform="translate(520 560) scale(0.7)"><Cylinder x={0} y={0} glow={0.6} /></g>
      {/* the mirror frame */}
      <ellipse cx={1180} cy={540} rx={300} ry={380} fill="#cfe4ee" stroke={P.gold} strokeWidth={22} />
      <ellipse cx={1180} cy={540} rx={270} ry={350} fill="none" stroke="#fbfdff" strokeWidth={6} opacity={0.5} />
      <g opacity={on}>
        <Fig x={1180} y={800} scale={0.62} {...look(MIRROR[idx])} holdR="none" rightArm={osc(s, 2, 40, 80)} mood="happy" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b394–b396: nobody owns Cyrus for good
const borrowers: [string, string, number, string][] = [["KINGS BORROW HIM", "Kings", 395, "shah"], ["REPUBLICS BORROW HIM", "Republics", 395, "cleric"], ["A MUSEUM KEEPS HIS CLAY", "museum", 396, "curator"]];
const nobody = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<Tag x={960} y={90} text="NOBODY OWNS CYRUS FOR GOOD" o={ramp(c.abs, c.from + 0.1)} size={40} />}>
      <rect width={1920} height={1080} fill="#f3e2b8" />
      {borrowers.map(([t, w, b, k], i) => {
        const p = popIn(c.abs, wf(b, w) - 0.15);
        const x = 340 + i * 620;
        return (
          <g key={t} opacity={p > 0 ? 1 : 0.28}>
            <rect x={x - 270} y={220} width={540} height={700} rx={22} fill="#fbf3dc" stroke={INK} strokeWidth={5} />
            <g transform={`translate(${x} 360) scale(0.36)`}><Cylinder x={0} y={0} glow={0.3} /></g>
            <g transform={`translate(${x} 800) scale(${p > 0 ? p : 1}) translate(${-x} -800)`}>
              <Fig x={x} y={800} scale={0.5} {...look(k)} holdR="none" rightArm={osc(s + i, 1.6, 70, 110)} />
            </g>
            <text x={x} y={880} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={30} fill={INK}>{p > 0 ? t : "?"}</text>
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b397: a scribe's reed in wet clay — the argument still open
const reed = (c: Ctx) => {
  const s = c.sec;
  const lines = ramp(c.abs, c.from + 0.3, 6);
  return (
    <Stage c={c} z0={1.05} z1={1} focus={[860, 620]} over={<>
      <Chip text="BABYLON · 539 BC · A SCRIBE AND A REED" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1300} y={200} text="2,500 YEARS LATER" o={ramp(c.abs, wf(397, "two") - 0.3)} size={30} />
      <Tag x={1300} y={280} text="WHO SPEAKS FOR HIM? · STILL OPEN" o={ramp(c.abs, wf(397, "argument") - 0.3)} size={28} />
      <Narrator c={c} mood="smug" />
    </>}>
      <AncientHall />
      <rect x={560} y={820} width={520} height={50} fill="#8a5a2a" stroke={INK} strokeWidth={5} />
      <g transform="translate(820 740) scale(0.55)"><Cylinder x={0} y={0} lines={lines} /></g>
      <Fig x={480} y={1010} scale={0.66} {...look("scribe")} facing={1} rightArm={osc(s, 0.7, 70, 95)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b398–b401: the question
const OPTIONS: [string, string, string][] = [["THE MUSEUM IN LONDON · THAT DUG IT UP", "museum", "curator"], ["THE STATE · THAT CLAIMS CYRUS", "state", "cleric"], ["THE PEOPLE · WHO QUEUE FOR HOURS", "ordinary", "visitorW"]];
const question = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
      <Tag x={860} y={90} text="WHO SHOULD OWN A SYMBOL LIKE THE CYRUS CYLINDER?" o={ramp(c.abs, c.from + 0.1)} size={34} />
      <Tag x={860} y={1030} text="TELL ME IN THE COMMENTS" o={ramp(c.abs, wf(401, "Tell") - 0.3)} size={34} />
      <Narrator c={c} mood="happy" />
    </>}>
      <rect width={1920} height={1080} fill="#2a3a4a" />
      {OPTIONS.map(([t, w, k], i) => {
        const p = popIn(c.abs, wf(400, w) - 0.15);
        const y = 270 + i * 230;
        return (
          <g key={t} opacity={p > 0 ? 1 : 0.3}>
            <rect x={240} y={y - 90} width={1240} height={180} rx={20} fill="#fbf3dc" stroke={INK} strokeWidth={5} />
            <text x={150} y={y + 22} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={60} fill={P.goldLight}>{"ABC"[i]}</text>
            <g transform={`translate(380 ${y + 80}) scale(${p > 0 ? p : 1}) translate(-380 ${-(y + 80)})`}>
              <Fig x={380} y={y + 80} scale={0.3} {...look(k)} holdR="none" rightArm={osc(s + i, 1.6, 60, 100)} />
            </g>
            <text x={920} y={y + 16} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={38} fill={INK}>{t}</text>
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b402: next — the Ottoman Empire film (our own thumbnail)
const nextFilm = (c: Ctx) => (
  <Photo c={c} img="ottoman_next.png" cap="NEXT · THE OTTOMAN EMPIRE" sub="One building that changed hands across fifteen centuries" w={1040} h={585} x={780} focus={[0.5, 0.5]} zoom={1.04} mood="happy">
    <Tag x={780} y={1000} text="THE EMPIRE THAT FOUGHT SAFAVID IRAN ACROSS THE MOUNTAINS" o={ramp(c.abs, wf(402, "fought") - 0.3)} size={24} />
  </Photo>
);

export const p18: Shot[] = [
  { b: 385, kind: "draw", note: "The 2010 opening: the glowing case, a cleric speaks at a lectern, an official in a dark suit beside him, a cameraman films; THE LEADERS OF THE ISLAMIC REPUBLIC · THE SYSTEM BUILT AGAINST THE SHAH · CYRUS: 'A SYMBOL OF IRANIAN GREATNESS'; host", draw: praise },
  { b: 386, kind: "draw", note: "THE WHOLE LEDGER · 539 BC → TODAY / NOT BECAUSE ITS DYNASTIES WERE UNBEATABLE: seven cards (dim from the start) pop on their words — FELL TO: MACEDONIANS · ARABS · TURKS · MONGOLS · TIMUR · AFGHANS · THEIR OWN PEOPLE; host", draw: fell, sfx: [[0.45, "card"], [0.55, "card"], [0.65, "card"], [0.75, "card"], [0.9, "card"]] },
  { b: 389, kind: "draw", note: "Dusk at Pasargadae: the tomb with its medieval columns, a shepherd; chip NOR BY REMEMBERING; ITS FIRST FOUNDER · FORGOTTEN ~2,000 YEARS · HIS TOMB: 'SOLOMON'S MOTHER'; host", draw: forgot },
  { b: 391, kind: "draw", note: "IRAN SURVIVED BY REINVENTING ITSELF · AND CARRYING ITS LANGUAGE: a scribe and Ferdowsi at a long desk; a chain (dim from the start) pops in: ARAMAIC → GREEK → MIDDLE PERSIAN → ARABIC → NEW PERSIAN · FERDOWSI; OUTLASTED EVERY SWORD THAT CROSSED THE PLATEAU", draw: scribes, sfx: [[0.3, "card"], [0.45, "card"], [0.6, "card"], [0.75, "card"]] },
  { b: 393, kind: "draw", note: "The cylinder before a gold-framed mirror in which Reza Shah, the shah, a cleric and a young woman appear in turn; 1879 · A PIECE OF BABYLONIAN CLAY COMES OUT OF THE GROUND · A MIRROR · EACH GENERATION SEES THE IRAN IT WANTS TO BUILD; host", draw: mirror },
  { b: 394, kind: "draw", note: "NOBODY OWNS CYRUS FOR GOOD: three panels with the cylinder (dim from the start) — KINGS BORROW HIM (the shah) · REPUBLICS BORROW HIM (a cleric) · A MUSEUM KEEPS HIS CLAY (a curator)", draw: nobody, sfx: [[0.35, "card"], [0.6, "card"], [0.85, "card"]] },
  { b: 397, kind: "draw", note: "Babylon 539 BC: a scribe presses a reed into the wet clay barrel, its lines filling in; 2,500 YEARS LATER · WHO SPEAKS FOR HIM? · STILL OPEN; host", draw: reed },
  { b: 398, kind: "draw", note: "WHO SHOULD OWN A SYMBOL LIKE THE CYRUS CYLINDER? — three options (dim from the start): A THE MUSEUM IN LONDON · THAT DUG IT UP · B THE STATE · THAT CLAIMS CYRUS · C THE PEOPLE · WHO QUEUE FOR HOURS; TELL ME IN THE COMMENTS; host", draw: question, sfx: [[0.35, "card"], [0.5, "card"], [0.7, "card"]] },
  { b: 402, kind: "draw", note: "End card: our Ottoman Empire thumbnail (WHOSE BUILDING?), framed; NEXT · THE OTTOMAN EMPIRE; THE EMPIRE THAT FOUGHT SAFAVID IRAN ACROSS THE MOUNTAINS; host", draw: nextFilm, sfx: [[0.02, "archive"]] },
];
