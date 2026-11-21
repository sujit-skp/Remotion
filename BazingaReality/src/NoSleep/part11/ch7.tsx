// Story 10 · Part 11: Ch 7 "beyond the clock" + skit 7 + the start of Ch 8, from "In 1986, Elio Lugaresi…" (PART10_END) to
// "A night wash for the brain." (PART11_END). Gentle and respectful: no faces of real patients, no names.
//  A  Flow still of a farmhouse at night (Ch 7 opener, Illustration · AI image) + era badge → the Bologna clinic: NEJM 1986
//     card, Elio Lugaresi name tag (no free photo), a family tree with soft shaded branches, FATAL FAMILIAL INSOMNIA.
//  B  A real brain slice (CC BY 2.5, credited), a dashed ring on the thalamus → the gate diagram: eye / ear / hand signals
//     through the THALAMUS gate to the cortex; at sleep the gate closes, the cortex dims; in FFI the gatehouse cracks; a
//     misfolded bead chain (PRION), ONE CHANGED GENE · FOUND 1992; the gate is stuck open.
//  C  Overdrive: body icons (sweat, heart, pressure, temperature); dream shapes drift; AGRYPNIA EXCITATA; ≈ 18 MONTHS
//     ON AVERAGE · WIDE RANGE; "?" → NO SLEEP? / OTHER DAMAGE?; VERY RARE · NOT CONTAGIOUS · NOT FROM ALL-NIGHTERS;
//     "Sleep isn't a pause. It's work."
//  D  SKIT 7 (voiced, no mouths): Ethan with a glowing phone | a thought cloud with the gatekeeper's booth (CLOSED AFTER DARK).
//  E  Brain city: Science 2013 (Xie, Nedergaard et al.), MICE · NOT PEOPLE, the space between cells opens ≈ 60 %, a blue tide
//     washes BETA-AMYLOID blobs away; "glymphatic system"; A NIGHT WASH.
// Facts: review.md (Lugaresi 1986 NEJM; Medori 1992; mean survival ≈ 18 months, wide range; Xie et al. 2013 Science, mice).
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { HoursChip } from "../hook";
import { Slide } from "../part3/ch2";
import { PART10_END } from "../part10/ch6";
import { Chip, NameTagPop, Svg, ThoughtCloud, win } from "../lib/bits";
import { DrMan, Ethan, PAL, Patient } from "../lib/cast";
import { HostLive } from "../lib/host";
import { FEET, O, Phone } from "../lib/places";
import { APT_W, Apartment, CITY, CITY_W, CLINIC, CLINIC_W, CellCity, Clinic } from "../lib/sets";
import { ArchivePhoto, EraBadge, HandCaption, LabCard, Txt } from "../lib/ui";
import { CamKey, SafeShot, screenPos } from "../lib/view";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const A0 = PART10_END;
const T = {
  lugaresi: at("In 1986, Elio Lugaresi", A0),
  fiftyThree: at("a man of fifty-three", A0),
  relatives: at("Several of his relatives", A0),
  named: at("They named it fatal familial insomnia", A0),
  ffi: at("fatal familial insomnia", A0),
  ffiEnd: endOf("fatal familial insomnia", A0),
  centre: at("At its centre is a structure", A0),
  thalamus: at("the thalamus", at("At its centre is a structure", A0)),
  gatekeeper: at("Think of the thalamus as a gatekeeper", A0),
  passes: at("passes through it", A0),
  close: at("that gate has to close", A0),
  disconnect: at("disconnect from the world", A0),
  die: at("nerve cells in parts of the thalamus die off", A0),
  prion: at("a misfolded protein called a prion", A0),
  gene: at("one changed gene", A0),
  y1992: at("identified in 1992", A0),
  cant: at("the gate can't close", A0),
  fades: at("Sleep fades away", A0),
  overdrive: at("the body running in overdrive", A0),
  sweating: at("Sweating, a racing heart", A0),
  dreamy: at("drift into dream-like states", A0),
  agrypnia: at("agrypnia excitata", A0),
  alert: at("the body stuck on high alert", A0),
  months: at("The illness gets worse over months", A0),
  year: at("about a year and a half", A0),
  kills: at("Is it the lost sleep itself that kills", A0),
  nobody: at("Nobody knows for sure", A0),
  otherWays: at("damages the brain in other ways", A0),
  rare: at("It's extremely rare", A0),
  catchIt: at("You can't catch it", A0),
  hinted: at("every chapter so far has hinted at", A0),
  pause: at("Sleep isn't a pause", A0),
  work: at("It's work", A0),
  workEnd: endOf("It's work", A0),
  skit: 1687.1,
  button: at("which button to press", A0),
  gate: at("It's a gate, not a button", A0),
  booth: at("Guy in a little booth", A0),
  afterDark: at("only takes requests after dark", A0),
  phoneDown: at("Put the phone down", A0),
  whatWork: at("So what exactly is that work", A0),
  y2013: at("In 2013, Maiken Nedergaard's lab", A0),
  packed: at("Brain cells sit packed together", A0),
  sixty: at("grew by about sixty percent", A0),
  fluid: at("Fluid could flow through more easily", A0),
  amyloid: at("Including beta-amyloid", A0),
  glymph: at("the glymphatic system", A0),
  glymphEnd: endOf("the glymphatic system", A0),
  wash: at("A night wash for the brain", A0),
  washEnd: endOf("A night wash for the brain", A0),
};
export const PART11_END = (T.washEnd + at("And here's the honest part", A0)) / 2;

const B = {
  clinic: T.lugaresi + 3.2,
  slice: T.centre - 0.3,
  gate: T.gatekeeper - 0.3,
  body: T.overdrive - 0.3,
  question: T.kills - 0.3,
  skit: T.skit - 0.25,
  city: T.whatWork - 0.3,
};

// ================================================================ A · the clinic
const CL_KEYS: readonly CamKey[] = [[B.clinic, 1.05, 1300, 520]];
const ClinicView: React.FC<{ readonly now: number }> = ({ now }) => {
  const shade = smooth(ramp(now, T.relatives, T.relatives + 1.2));
  return (
    <SafeShot now={now} keys={CL_KEYS} worldW={CLINIC_W}>
      <Clinic>
        {shade > 0.01 &&
          [
            [CLINIC.tree - 140, 425],
            [CLINIC.tree + 140, 525],
          ].map(([x, y]) => <circle key={x} cx={x} cy={y} r={22} fill="#9aa3ad" opacity={shade} stroke={INK} strokeWidth={2.2} />)}
        <Patient x={CLINIC.bed - 120} y={FEET - 58} scale={1.3} sitting expression="neutral" leftArm={10} rightArm={10} />
        <DrMan x={2000} y={FEET} scale={1.3} expression="neutral" leftArm={14} rightArm={40} />
        <HostLive now={now} x={2350} y={FEET} scale={0.62} facing={-1} mood="worried" />
      </Clinic>
    </SafeShot>
  );
};

// ================================================================ B · the gate
const Gate: React.FC<{ readonly now: number }> = ({ now }) => {
  const closed = win(now, T.close, T.die - 0.3, 0.6, 0.4);
  const crack = smooth(ramp(now, T.die, T.die + 1.2));
  const stuck = now > T.cant;
  const flow = (now * 0.5) % 1;
  const dim = closed;
  const beads = smooth(ramp(now, T.prion, T.prion + 2));
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill={closed > 0.5 ? "#3b4a7a" : "#fbe4ea"} stroke="none" />
      {/* cortex */}
      <path d="M 1180 200 Q 1500 120 1760 260 Q 1880 520 1700 780 Q 1440 900 1180 820 Z" fill="#f2a7b8" opacity={1 - 0.55 * dim} stroke={INK} strokeWidth={3} />
      <Txt x={1480} y={520} t="REST OF THE BRAIN" size={34} color={PAL.navy} />
      {/* senses */}
      {[
        { y: 330, k: "EYE" },
        { y: 540, k: "EAR" },
        { y: 750, k: "HAND" },
      ].map((s, i) => (
        <g key={s.k}>
          <circle cx={180} cy={s.y} r={60} fill={PAL.paper} stroke={INK} strokeWidth={3} />
          <Txt x={180} y={s.y + 12} t={s.k} size={28} color={PAL.navy} />
          <path d={`M 240 ${s.y} Q 520 ${s.y} 760 540`} fill="none" stroke="#9aa3ad" strokeWidth={6} strokeDasharray="14 12" />
          {(!closed || stuck) && <circle cx={240 + (520 * ((flow + i * 0.3) % 1))} cy={s.y + (540 - s.y) * ((flow + i * 0.3) % 1)} r={14} fill={PAL.orange} stroke={INK} strokeWidth={2} />}
        </g>
      ))}
      <path d="M 1000 540 L 1180 540" stroke="#9aa3ad" strokeWidth={8} />
      {/* the gatehouse + gate */}
      <g {...O}>
        <rect x={760} y={360} width={240} height={360} rx={20} fill={crack > 0.5 ? "#c9ced6" : PAL.mustard} strokeWidth={4} />
        <rect x={790} y={430} width={180} height={220} rx={10} fill={closed > 0.5 && !stuck ? PAL.woodDark : "#fff3c4"} />
        {crack > 0.01 && <path d="M 800 380 l 40 60 l -20 50 l 50 70 l -30 60" fill="none" stroke={INK} strokeWidth={4} opacity={crack} />}
      </g>
      <Txt x={880} y={340} t="THALAMUS" size={34} color={PAL.navy} />
      {stuck && <Chip x={880} y={790} t="STUCK OPEN" p={popAt(now, T.cant)} size={30} color={PAL.paper} fill={PAL.coral} />}
      {/* prion beads */}
      {beads > 0.01 && now < T.cant && (
        <g opacity={beads} transform="translate(360 920)">
          {Array.from({ length: 7 }, (_, i) => {
            const wrong = i < 1 + Math.floor(beads * 6);
            return <circle key={i} cx={i * 60} cy={wrong ? (i % 2 ? -20 : 20) : 0} r={22} fill={wrong ? PAL.orange : PAL.sage} stroke={INK} strokeWidth={2} />;
          })}
        </g>
      )}
      <HostLive now={now} x={1820} y={1050} scale={0.5} facing={-1} mood={crack > 0.5 ? "worried" : "thinking"} rim={closed > 0.5} />
    </g>
  );
};

// ================================================================ C · overdrive + the questions
const Overdrive: React.FC<{ readonly now: number }> = ({ now }) => {
  const icons = [
    { t: T.sweating, label: "SWEATING" },
    { t: T.sweating + 0.9, label: "RACING HEART" },
    { t: T.sweating + 1.8, label: "BLOOD PRESSURE" },
    { t: T.sweating + 2.8, label: "TEMPERATURE" },
  ];
  const dreams = win(now, T.dreamy, T.months, 0.5, 0.5);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#f4ead8" stroke="none" />
      <rect x={0} y={900} width={1920} height={180} fill="#d8c6a6" stroke="none" />
      {/* a soft outline figure in a chair, no face */}
      <g {...O} opacity={0.9}>
        <rect x={360} y={640} width={260} height={30} rx={8} fill={PAL.woodDark} />
        <rect x={360} y={480} width={30} height={420} rx={8} fill={PAL.woodDark} />
        <circle cx={500} cy={430} r={70} fill="#eef2f6" strokeDasharray="10 8" />
        <path d="M 440 500 L 560 500 L 580 650 L 420 650 Z" fill="#dfe8f5" strokeDasharray="10 8" />
        <path d={`M 560 560 L ${640 + 10 * Math.sin(now * 3)} ${600 + 10 * Math.cos(now * 3)}`} strokeWidth={6} />
      </g>
      {dreams > 0.01 &&
        [0, 1, 2].map((i) => (
          <ellipse key={i} cx={420 + i * 110 + 20 * Math.sin(now + i)} cy={260 - (i % 2) * 50} rx={60} ry={30} fill="#f6d7f2" opacity={0.75 * dreams} stroke="none" />
        ))}
      {icons.map((ic, i) => {
        const p = popAt(now, ic.t) * (1 - smooth(ramp(now, T.agrypnia - 0.3, T.agrypnia)));
        if (p <= 0.01) return null;
        return (
          <g key={ic.label} transform={`translate(${1000 + (i % 2) * 400} ${300 + Math.floor(i / 2) * 220}) scale(${Math.min(1.06, p)})`}>
            <rect x={-170} y={-70} width={340} height={140} rx={20} fill={PAL.paper} {...O} strokeWidth={3} />
            <circle cx={-110} cy={0} r={34} fill={[PAL.blue, PAL.coral, PAL.mustard, PAL.orange][i]} opacity={0.6 + 0.4 * Math.sin(now * 6 + i)} {...O} />
            <Txt x={30} y={10} t={ic.label} size={26} color={PAL.navy} />
          </g>
        );
      })}
      <HostLive now={now} x={1780} y={900} scale={0.6} facing={-1} mood="worried" />
    </g>
  );
};
const Question: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#e3f0ee" stroke="none" />
    <rect x={0} y={900} width={1920} height={180} fill="#c4d3d0" stroke="none" />
    <Txt x={500} y={420} t="?" size={240} color={PAL.navy} />
    <path d="M 600 300 L 860 220" stroke={INK} strokeWidth={6} />
    <path d="M 600 440 L 860 520" stroke={INK} strokeWidth={6} />
    <Chip x={1060} y={220} t="THE LOST SLEEP?" p={popAt(now, T.kills + 0.4)} size={32} color={PAL.paper} fill={PAL.blue} />
    <Chip x={1060} y={520} t="OTHER BRAIN DAMAGE?" p={popAt(now, T.otherWays)} size={32} color={PAL.paper} fill={PAL.orange} />
    <Ethan x={1450} y={900} scale={1.4} tired={1} expression={now > T.catchIt ? "happy" : "worried"} leftArm={14} rightArm={14} />
    <HostLive now={now} x={1750} y={900} scale={0.6} facing={-1} mood={now > T.nobody ? "thinking" : "worried"} />
  </g>
);

// ================================================================ D · skit 7
const SK_KEYS: readonly CamKey[] = [[B.skit, 1.15, 4150, 500]];
const Skit7: React.FC<{ readonly now: number }> = ({ now }) => {
  const hide = now > T.phoneDown;
  return (
    <SafeShot now={now} keys={SK_KEYS} worldW={APT_W}>
      <Apartment time="night" clockH={1} clockM={0} alarmText="1:00">
        <Ethan x={3950} y={FEET} scale={1.5} facing={1} tired={1} expression={hide ? "worried" : "neutral"} leftArm={14} rightArm={hide ? 14 : 70} rightItem={hide ? undefined : <Phone x={10} y={-10} s={1.2} />} />
        <HostLive now={now} x={4650} y={FEET} scale={0.66} facing={-1} mood="wink" />
      </Apartment>
    </SafeShot>
  );
};
const GateBooth: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} {...O}>
    <rect x={-70} y={-60} width={140} height={110} rx={10} fill={PAL.mustard} />
    <rect x={-50} y={-40} width={100} height={60} rx={6} fill="#fff3c4" />
    <circle cx={0} cy={-6} r={16} fill={PAL.paper} />
    <path d="M -16 -16 L 16 -16 L 10 -30 L -10 -30 Z" fill={PAL.navy} />
    <rect x={-60} y={52} width={120} height={30} rx={6} fill={PAL.paper} />
    <Txt x={0} y={74} t="CLOSED AFTER DARK" size={13} color={PAL.coral} />
  </g>
);

// ================================================================ E · brain city: the night wash
const NW_KEYS: readonly CamKey[] = [[B.city, 1, 1500, 540]];
const NightWash: React.FC<{ readonly now: number }> = ({ now }) => {
  const wash = smooth(ramp(now, T.sixty, T.sixty + 1.6));
  const tide = ramp(now, T.fluid, T.washEnd + 2);
  return (
    <SafeShot now={now} keys={NW_KEYS} worldW={CITY_W}>
      <CellCity wash={wash} dim={0.6}>
        {/* sticky beta-amyloid blobs, carried away by the tide */}
        {[0, 1, 2, 3, 4].map((i) => {
          const x = 500 + i * 520 + (now > T.amyloid ? 900 * tide : 0);
          return <ellipse key={i} cx={x} cy={CITY.street + 120 + (i % 2) * 60} rx={34} ry={22} fill={PAL.orange} opacity={now > T.amyloid ? 1 - tide : 0.9} stroke={INK} strokeWidth={2} />;
        })}
        {tide > 0.01 && <rect x={-80 + 3800 * tide - 600} y={CITY.street} width={600} height={300} fill="#7fc6e6" opacity={0.35} stroke="none" />}
        <HostLive now={now} x={760} y={CITY.street} scale={0.66} facing={1} mood="happy" />
      </CellCity>
    </SafeShot>
  );
};

// ================================================================ scenes
const ClinicScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const photo = 1 - smooth(ramp(now, B.clinic - 0.4, B.clinic + 0.3));
  const card = win(now, T.lugaresi + 0.2, T.relatives - 0.3, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <ClinicView now={now} />
      </Svg>
      {photo > 0.01 && (
        <AbsoluteFill style={{ opacity: photo }}>
          <ArchivePhoto src="nosleep/flow/opener-ch7-farmhouse.png" p={clamp01((now - A0) / 4)} from={{ z: 1.02, x: 0, y: 0 }} to={{ z: 1.1, x: -20, y: 0 }} caption="Illustration · AI image" />
        </AbsoluteFill>
      )}
      <Svg>
        <EraBadge text="BEYOND THE CLOCK · 1986 · BOLOGNA, ITALY" pop={smooth(ramp(now, A0 + 0.3, A0 + 0.8)) * (1 - smooth(ramp(now, T.relatives - 0.4, T.relatives)))} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={110} badge="NEW ENGLAND JOURNAL OF MEDICINE · 1986 · LUGARESI ET AL." title="A MAN OF 53 WHO LOST HIS SLEEP" w={1200} />
          </g>
        )}
        <g opacity={1 - smooth(ramp(now, T.named - 0.3, T.named))}>
          <NameTagPop now={now} at={T.lugaresi + 1.6} x={2000 - 300 + 0} y={300} name="ELIO LUGARESI" sub="NEUROLOGIST · BOLOGNA" />
        </g>
        <Chip x={600} y={640} t="RELATIVES · THE SAME ILLNESS" p={popAt(now, T.relatives + 0.4) * (1 - smooth(ramp(now, T.named - 0.3, T.named)))} size={28} />
        <HandCaption now={now} text="fatal familial insomnia" start={T.ffi} end={T.ffiEnd} hide={B.slice} x={960} y={200} size={64} light={false} />
        <HoursChip p={smooth(1 - ramp(now, A0, A0 + 1))} h={264} />
      </Svg>
    </AbsoluteFill>
  );
};

const SLICE_RING = { x: 181 + 377 * (1080 / 487), y: 240 * (1080 / 487), r: 120 };
const GateScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const photo = win(now, B.slice, B.gate, 0.4, 0.4);
  return (
    <AbsoluteFill>
      <Svg>
        <Gate now={now} />
      </Svg>
      {photo > 0.01 && (
        <AbsoluteFill style={{ opacity: photo }}>
          <ArchivePhoto src="nosleep/archival/brain-slice.jpg" fit="contain" bg="#e6e6e6" grade={false} p={clamp01((now - B.slice) / 1.5)} from={{ z: 1, x: 0, y: 0 }} to={{ z: 1, x: 0, y: 0 }} ring={{ ...SLICE_RING, label: "THALAMUS" }} ringAt={0.4} caption="Brain slice · John A. Beal, LSU Health Sciences Center · CC BY 2.5" />
        </AbsoluteFill>
      )}
      <Svg>
        <Chip x={880} y={180} t="THE GATEKEEPER" p={popAt(now, T.gatekeeper + 0.4) * (1 - smooth(ramp(now, T.close - 0.3, T.close)))} size={34} color={PAL.paper} fill={PAL.navy} />
        <Chip x={880} y={180} t="SLEEP = GATE CLOSED" p={popAt(now, T.close + 0.4) * (1 - smooth(ramp(now, T.die - 0.3, T.die)))} size={34} color={PAL.paper} fill={PAL.blue} />
        <Chip x={880} y={180} t="GATEKEEPER CELLS DIE OFF" p={popAt(now, T.die + 0.4) * (1 - smooth(ramp(now, T.prion - 0.3, T.prion)))} size={32} color={PAL.paper} fill={PAL.coral} />
        <Chip x={880} y={180} t="A MISFOLDED PROTEIN · PRION" p={popAt(now, T.prion + 0.4) * (1 - smooth(ramp(now, T.gene - 0.3, T.gene)))} size={32} color={PAL.paper} fill={PAL.orange} />
        <Chip x={880} y={180} t="ONE CHANGED GENE · FOUND 1992" p={popAt(now, T.gene + 0.4) * (1 - smooth(ramp(now, T.cant - 0.3, T.cant)))} size={32} color={PAL.paper} fill={PAL.navy} />
        <HoursChip p={0} h={264} />
      </Svg>
    </AbsoluteFill>
  );
};

const BodyScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.body} from={<Gate now={now} />} to={<Slide now={now} at={B.question} from={<Overdrive now={now} />} to={<Question now={now} />} />} />
        <Chip x={960} y={150} t="SLEEP FADES AWAY" p={popAt(now, T.fades) * (1 - smooth(ramp(now, B.body - 0.3, B.body)))} size={34} color={PAL.paper} fill={PAL.navy} />
        <Chip x={960} y={150} t="BODY IN OVERDRIVE" p={popAt(now, T.overdrive + 0.4) * (1 - smooth(ramp(now, T.dreamy - 0.3, T.dreamy)))} size={34} color={PAL.paper} fill={PAL.coral} />
        <Chip x={960} y={150} t="DREAMS LEAK INTO WAKING" p={popAt(now, T.dreamy + 0.4) * (1 - smooth(ramp(now, T.agrypnia - 0.3, T.agrypnia)))} size={32} color={PAL.paper} fill={PAL.plum} />
        <Chip x={1200} y={420} t="AGRYPNIA EXCITATA" p={popAt(now, T.agrypnia) * (1 - smooth(ramp(now, T.months - 0.3, T.months)))} size={40} color={PAL.paper} fill={PAL.navy} />
        <Chip x={1200} y={520} t="NO SLEEP + HIGH ALERT" p={popAt(now, T.alert) * (1 - smooth(ramp(now, T.months - 0.3, T.months)))} size={30} />
        <Chip x={1200} y={420} t="≈ 18 MONTHS ON AVERAGE · WIDE RANGE" p={popAt(now, T.year) * (1 - smooth(ramp(now, B.question - 0.3, B.question)))} size={30} color={PAL.paper} fill={PAL.navy} />
        <Chip x={960} y={150} t="NOBODY KNOWS FOR SURE" p={popAt(now, T.nobody) * (1 - smooth(ramp(now, T.rare - 0.3, T.rare)))} size={34} />
        <Chip x={500} y={700} t="VERY RARE" p={popAt(now, T.rare)} size={30} tick />
        <Chip x={500} y={790} t="NOT CONTAGIOUS" p={popAt(now, T.catchIt)} size={30} tick />
        <Chip x={500} y={880} t="NOT FROM ALL-NIGHTERS" p={popAt(now, T.catchIt + 1.2)} size={30} tick />
        <HandCaption now={now} text="Sleep isn't a pause. It's work." start={T.pause} end={T.workEnd} hide={B.skit - 0.2} x={960} y={150} size={58} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const head = screenPos(SK_KEYS, now, 3950, FEET - 1.5 * 270, APT_W);
  const cloud = win(now, T.gate, B.city - 0.3, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.skit} from={<Question now={now} />} to={<Skit7 now={now} />} />
        <ThoughtCloud x={head.x - 380} y={260} from={{ x: head.x - 40, y: head.y - 60 }} p={cloud}>
          <GateBooth x={head.x - 380} y={240} />
        </ThoughtCloud>
        <Chip x={1300} y={170} t="A GATE, NOT A BUTTON" p={popAt(now, T.gate) * (1 - smooth(ramp(now, T.phoneDown - 0.3, T.phoneDown)))} size={32} color={PAL.paper} fill={PAL.navy} />
        <Chip x={1300} y={170} t="PUT THE PHONE DOWN" p={popAt(now, T.phoneDown) * (1 - smooth(ramp(now, B.city - 0.3, B.city)))} size={34} color={PAL.paper} fill={PAL.coral} />
      </Svg>
    </AbsoluteFill>
  );
};

const CityScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.y2013 - 0.1, T.sixty - 0.3, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.city} from={<Skit7 now={now} />} to={<NightWash now={now} />} />
        <EraBadge text="TONIGHT · 2013 · ROCHESTER" pop={smooth(ramp(now, T.y2013 + 0.2, T.y2013 + 0.7)) * (1 - smooth(ramp(now, T.sixty - 0.5, T.sixty)))} />
        <Chip x={960} y={170} t="WHAT IS THAT WORK?" p={popAt(now, T.whatWork + 0.2) * (1 - smooth(ramp(now, T.y2013 - 0.2, T.y2013)))} size={36} color={PAL.paper} fill={PAL.navy} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={110} badge="SCIENCE · 2013 · XIE, NEDERGAARD ET AL." title="SLEEPING MICE, UNIVERSITY OF ROCHESTER" w={1160} />
          </g>
        )}
        <Chip x={1720} y={170} t="MICE · NOT PEOPLE" p={popAt(now, T.y2013 + 1)} size={28} color={PAL.paper} fill={PAL.coral} />
        <Chip x={960} y={170} t="SPACE BETWEEN CELLS ≈ +60 %" p={popAt(now, T.sixty + 0.5) * (1 - smooth(ramp(now, T.amyloid - 0.3, T.amyloid)))} size={34} color={PAL.paper} fill={PAL.blue} />
        <Chip x={960} y={170} t="BETA-AMYLOID WASHED OUT" p={popAt(now, T.amyloid + 0.4) * (1 - smooth(ramp(now, T.glymph - 0.3, T.glymph)))} size={32} color={PAL.paper} fill={PAL.orange} />
        <HandCaption now={now} text="the glymphatic system" start={T.glymph} end={T.glymphEnd} hide={T.wash - 0.1} x={960} y={200} size={62} light={false} />
        <Chip x={960} y={170} t="A NIGHT WASH" p={popAt(now, T.wash)} size={44} color={PAL.paper} fill={PAL.blue} />
      </Svg>
    </AbsoluteFill>
  );
};

export const CH7_SCENES: SceneDef[] = [
  { from: A0, to: B.slice, C: ClinicScene },
  { from: B.slice, to: B.body, C: GateScene },
  { from: B.body, to: B.skit, C: BodyScene },
  { from: B.skit, to: B.city, C: SkitScene },
  { from: B.city, to: PART11_END, C: CityScene },
];

export const CH7_SFX: SfxCue[] = [
  { at: A0 + 0.2, name: "whoosh-soft" },
  { at: T.lugaresi + 0.2, name: "camera-shutter" },
  { at: B.clinic, name: "whoosh-soft" },
  { at: T.relatives + 0.4, name: "pop-small" },
  { at: T.ffi, name: "marker" },
  { at: B.slice, name: "camera-shutter" },
  { at: B.gate, name: "swipe" },
  { at: T.close + 0.4, name: "click" },
  { at: T.die, name: "stone-grind", gain: 0.5 },
  { at: T.gene + 0.4, name: "pop" },
  { at: T.cant, name: "pop-small" },
  { at: B.body, name: "swipe" },
  { at: T.sweating, name: "heartbeat", gain: 0.4 },
  { at: T.agrypnia, name: "pop" },
  { at: T.year, name: "clock-tick" },
  { at: B.question, name: "swipe" },
  { at: T.rare, name: "pop-small" },
  { at: T.catchIt, name: "pop-small" },
  { at: T.pause, name: "marker" },
  { at: B.skit, name: "swipe" },
  { at: T.gate, name: "pop" },
  { at: T.phoneDown, name: "click" },
  { at: B.city, name: "whoosh" },
  { at: T.y2013 - 0.1, name: "camera-shutter" },
  { at: T.sixty + 0.5, name: "whoosh-soft" },
  { at: T.glymph, name: "marker" },
  { at: T.wash, name: "sparkle-twinkle", gain: 0.6 },
];
