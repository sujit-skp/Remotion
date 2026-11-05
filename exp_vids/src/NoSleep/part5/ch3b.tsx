// Story 10 · Part 5: Ch 3 continued, from "Then there's the great frigatebird." (PART4_END) to "…far more common than any
// disaster." (PART5_END; Part 6 opens on the Triple A drowsy-crash figures). Script: script-beats.md. Plan: plan.md.
//  A  OCEAN: the camera pans to the thermal; a frigatebird circles up it, tiny "z" bubbles (≈ 11 s bursts); Nature Comms
//     2016 card; two clocks IN FLIGHT ≈ 41 MIN / DAY vs ON LAND MORE THAN HALF THE DAY; it lands on an island branch and sleeps.
//  B  HOTEL ROOM, first night: suitcase, a sleeper; Current Biology 2016 card (35 people); brain icon with the left half's
//     lantern lit; a beep ripples in, the lantern flares, the sleeper lifts their head; NIGHT 2: lantern off.
//     Split: sleeper with one lantern | Ethan awake with a few lights off.
//  C  CLINIC: Nature Medicine 2017 (Nir et al.): a patient with a head bandage plays a tablet game; cell lights, a few late.
//  D  KITCHEN, Wednesday 7 AM (48 h): Ethan's hand closes on the air, the glass tips (soft splash); the MOVE light blinks on.
//  E  LIVING desk: MICROSLEEP easel; the whole grid dims; clock 10:14:00 → 10:14:03.
//  F  ROAD FROM ABOVE: 65 MPH · 3 s ≈ 286 FT ruler beside a football field.
//  G  NIGHT: three real photos (credited) — Chernobyl 1:23 AM 1986, Three Mile Island ≈ 4 AM 1979, Exxon Valdez 12:04 AM
//     1989; the Valdez card grows: FATIGUE NAMED AS A CAUSE (NTSB).
//  H  a quiet night highway (carries into Part 6).
// Facts: review.md (Rattenborg 2016; Tamaki 2016; Nir 2017; 65 mph × 3 s ≈ 286 ft; disasters; NTSB on the Valdez).
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { HoursChip } from "../hook";
import { PART4_END } from "../part4/ch3";
import { Slide } from "../part3/ch2";
import { Chip, Svg, ThoughtCloud, win } from "../lib/bits";
import { Ethan, Frigatebird, PAL, Patient } from "../lib/cast";
import { HostLive } from "../lib/host";
import { Chair, FEET, O } from "../lib/places";
import { APT, APT_W, Apartment, CLINIC, CLINIC_W, Car, Clinic, FloatRing, NightRoad, OCEAN, OCEAN_W, Ocean, ROAD, ROAD_W } from "../lib/sets";
import { LabCard, PersonCard, Txt } from "../lib/ui";
import { CamKey, SafeShot, screenPos } from "../lib/view";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const A0 = PART4_END;
const T = {
  frigate: at("Then there's the great frigatebird", A0),
  weeks: at("for weeks without landing", A0),
  y2016: at("In 2016, Niels Rattenborg's team", A0),
  bursts: at("In bursts of about eleven seconds", A0),
  rising: at("circling up on rising air", A0),
  forty: at("about forty minutes of sleep a day", A0),
  onLand: at("On land, the same birds", A0),
  pays: at("pays it back", A0),
  hint: at("here's a hint of the same trick", A0),
  firstNight: at("first night in a new place", A0),
  brown: at("researchers at Brown University", A0),
  leftHalf: at("part of the left half", A0),
  odd: at("reacted more to odd sounds", A0),
  strange: at("When a strange sound reached", A0),
  night2: at("By the second night", A0),
  guard: at("keep a little guard on duty", A0),
  offDuty: at("sending parts of itself off duty", A0),
  people: at("Does it happen in people", A0),
  nir: at("In 2017, a team led by Yuval Nir", A0),
  patients: at("They worked with patients", A0),
  slow: at("Just before a patient was slow", A0),
  nap: at("a little nap inside a few cells", A0),
  wednesday: at("early on Wednesday morning", A0),
  reaches: at("He reaches for a glass of water", A0),
  air: at("closes on the air", A0),
  nothing: at("Nothing felt wrong", A0),
  patch: at("A patch of his brain just stepped out", A0),
  bigger: at("There's a bigger version", A0),
  micro: at("A microsleep", A0),
  whole: at("your whole brain drops into sleep", A0),
  feel: at("It can feel like nothing happened", A0),
  mph: at("At sixty-five miles an hour", A0),
  field: at("Most of a football field", A0),
  shift: at("The night shift knows", A0),
  chernobyl: at("The Chernobyl explosion", A0),
  tmi: at("The Three Mile Island accident", A0),
  valdez: at("The Exxon Valdez ran aground", A0),
  many: at("Many things went wrong", A0),
  fatigue: at("investigators named fatigue", A0),
  roads: at("On ordinary roads", A0),
};
export const PART5_END = (endOf("far more common than any disaster", A0) + at("The Triple A Foundation", A0)) / 2;

const B = {
  hotel: T.hint - 0.3,
  clinic: T.people - 0.25,
  kitchen: T.wednesday - 0.3,
  desk: T.bigger - 0.3,
  road: T.mph - 0.3,
  night: T.shift - 0.3,
  highway: T.roads - 0.3,
};

// ================================================================ A · ocean: the frigatebird
const OC_KEYS: readonly CamKey[] = [
  [A0, 1, 1100, 540],
  [T.frigate + 0.2, 1, 1100, 540],
  [T.frigate + 1.4, 1, 2300, 540],
  [T.pays - 0.2, 1, 2300, 540],
  [T.pays + 0.8, 1, 2640, 540],
];
const ISLAND = { x: 3150, y: 640 };
const OceanBird: React.FC<{ readonly now: number }> = ({ now }) => {
  const landed = now > T.pays + 0.6;
  const w = (now - T.frigate) * 1.1;
  const climb = 60 * Math.sin(now * 0.3);
  const bx = OCEAN.thermal + 220 * Math.cos(w);
  const by = 470 - 50 * Math.sin(w) + climb;
  const zz = now > T.bursts && ((now - T.bursts) % 1.8) < 0.7;
  const moon = smooth(ramp(now, T.pays + 0.4, T.pays + 2));
  return (
    <SafeShot now={now} keys={OC_KEYS} worldW={OCEAN_W}>
      <Ocean t={now}>
        {moon > 0.01 && <rect x={-80} y={-80} width={OCEAN_W + 160} height={720} fill="#3b4a7a" opacity={0.55 * moon} stroke="none" />}
        {moon > 0.01 && <circle cx={3200} cy={170} r={76} fill="#3b4a7a" opacity={moon} stroke="none" />}
        {moon > 0.01 && <circle cx={3200} cy={170} r={60} fill="#f6f1d3" {...O} opacity={moon} />}
        {/* a small island with a bare branch */}
        <g {...O}>
          <path d={`M ${ISLAND.x - 200} ${ISLAND.y + 30} Q ${ISLAND.x} ${ISLAND.y - 70} ${ISLAND.x + 200} ${ISLAND.y + 30} Z`} fill="#c9a46a" />
          <path d={`M ${ISLAND.x} ${ISLAND.y - 30} L ${ISLAND.x - 10} ${ISLAND.y - 230} M ${ISLAND.x - 6} ${ISLAND.y - 160} L ${ISLAND.x - 90} ${ISLAND.y - 210}`} strokeWidth={14} stroke={PAL.woodDark} fill="none" />
        </g>
        {!landed ? (
          <g>
            <Frigatebird x={bx} y={by} s={0.9} flap={Math.sin(now * 2) * 0.3} asleep={zz} />
            {zz && <Txt x={bx + 40} y={by - 70} t="z" size={40} color={PAL.navy} />}
          </g>
        ) : (
          <g>
            {/* perched, head tucked: the folded-wing bird on the branch */}
            <g {...O}>
              <ellipse cx={ISLAND.x - 70} cy={ISLAND.y - 238} rx={60} ry={30} fill="#2b2f3a" />
              <ellipse cx={ISLAND.x - 40} cy={ISLAND.y - 224} rx={16} ry={13} fill="#e05a4f" />
              <circle cx={ISLAND.x - 30} cy={ISLAND.y - 256} r={18} fill="#2b2f3a" />
              <path d={`M ${ISLAND.x - 130} ${ISLAND.y - 238} L ${ISLAND.x - 170} ${ISLAND.y - 228}`} strokeWidth={5} />
            </g>
            <Txt x={ISLAND.x + 10} y={ISLAND.y - 300 - 8 * Math.sin(now * 2)} t="z z" size={36} color={PAL.paper} />
          </g>
        )}
        <g transform={`translate(0 ${Math.sin(now * 1.6) * 8})`}>
          <FloatRing x={1760} y={700} s={0.9} />
          <HostLive now={now} x={1760} y={690} scale={0.6} facing={1} mood={moon > 0.5 ? "wink" : "happy"} rim={moon > 0.5} />
        </g>
      </Ocean>
    </SafeShot>
  );
};
const TwoClocks: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const Pie: React.FC<{ readonly x: number; readonly frac: number; readonly c: string; readonly label: string; readonly sub: string; readonly show: number }> = ({ x, frac, c, label, sub, show }) => {
    const a = 2 * Math.PI * frac * show;
    const large = frac * show > 0.5 ? 1 : 0;
    return (
      <g>
        <circle cx={x} cy={290} r={110} fill={PAL.paper} {...O} strokeWidth={4} />
        {show > 0.01 && <path d={`M ${x} 290 L ${x} 180 A 110 110 0 ${large} 1 ${x + 110 * Math.sin(a)} ${290 - 110 * Math.cos(a)} Z`} fill={c} {...O} />}
        <Txt x={x} y={450} t={label} size={30} color={c} />
        <Txt x={x} y={490} t={sub} size={24} color={PAL.navy} />
      </g>
    );
  };
  return (
    <g opacity={p}>
      <rect x={560} y={140} width={1060} height={390} rx={24} fill={PAL.paper} {...O} strokeWidth={3} />
      <Pie x={830} frac={41 / 1440} c={PAL.orange} label="IN FLIGHT" sub="≈ 41 MIN / DAY" show={smooth(ramp(now, T.forty, T.forty + 1))} />
      <Pie x={1350} frac={0.55} c={PAL.blue} label="ON LAND" sub="MORE THAN HALF THE DAY" show={smooth(ramp(now, T.onLand, T.onLand + 1))} />
    </g>
  );
};

// ================================================================ B · hotel room, the first night
const HT_KEYS: readonly CamKey[] = [[B.hotel, 1.15, 900, 520]];
const PILLOW = { x: APT.bed - 320, y: FEET - 212 };
const Hotel: React.FC<{ readonly now: number; readonly night2?: boolean }> = ({ now, night2 }) => {
  const lift = night2 ? 0 : win(now, T.strange + 0.3, T.night2 - 0.3, 0.25, 0.4);
  return (
    <SafeShot now={now} keys={HT_KEYS} worldW={APT_W}>
      <Apartment time="night" alarmText="2:13">
        {/* suitcase */}
        <g {...O}>
          <rect x={APT.bed + 470} y={FEET - 220} width={170} height={220} rx={18} fill={PAL.coral} />
          <path d={`M ${APT.bed + 520} ${FEET - 220} L ${APT.bed + 520} ${FEET - 250} L ${APT.bed + 590} ${FEET - 250} L ${APT.bed + 590} ${FEET - 220}`} fill="none" strokeWidth={6} />
          <path d={`M ${APT.bed + 470} ${FEET - 110} L ${APT.bed + 640} ${FEET - 110}`} />
        </g>
        {/* the sleeper: head on the pillow (lifts at the strange sound), blanket */}
        <g {...O}>
          <ellipse cx={PILLOW.x} cy={FEET - 176} rx={70} ry={20} fill={PAL.paper} />
          <path d={`M ${PILLOW.x + 50} ${FEET - 165} Q ${APT.bed + 60} ${FEET - 245} ${APT.bed + 380} ${FEET - 165} Z`} fill="#6c8ec9" />
          <g transform={`translate(0 ${-50 * lift})`}>
            <circle cx={PILLOW.x} cy={PILLOW.y} r={44} fill={PAL.paper} />
            <path d={`M ${PILLOW.x - 40} ${PILLOW.y - 14} Q ${PILLOW.x} ${PILLOW.y - 62} ${PILLOW.x + 40} ${PILLOW.y - 14}`} fill="#6b3e22" />
            {lift > 0.4 ? (
              <g>
                <circle cx={PILLOW.x - 12} cy={PILLOW.y + 6} r={5} fill={INK} />
                <circle cx={PILLOW.x + 12} cy={PILLOW.y + 6} r={5} fill={INK} />
              </g>
            ) : (
              <path d={`M ${PILLOW.x - 18} ${PILLOW.y + 6} q 6 5 12 0 M ${PILLOW.x + 6} ${PILLOW.y + 6} q 6 5 12 0`} fill="none" />
            )}
          </g>
        </g>
        <HostLive now={now} x={1520} y={FEET} scale={0.66} facing={-1} mood="thinking" rim />
      </Apartment>
    </SafeShot>
  );
};
/** Brain icon (screen): left half with a lantern (`lamp` 0–1), right half dark/asleep. */
const LanternBrain: React.FC<{ readonly x: number; readonly y: number; readonly lamp: number; readonly flare: number; readonly s?: number }> = ({ x, y, lamp, flare, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -120 Q -160 -130 -170 0 Q -160 120 0 120 Z" fill="#f6b8c6" stroke={INK} strokeWidth={3} />
    <path d="M 0 -120 Q 160 -130 170 0 Q 160 120 0 120 Z" fill="#3a4258" stroke={INK} strokeWidth={3} />
    <path d="M 0 -120 L 0 120" stroke={INK} strokeWidth={4} />
    <circle cx={-80} cy={0} r={40 + 50 * flare} fill="#ffe58a" opacity={(0.3 + 0.4 * flare) * lamp} stroke="none" />
    <g {...O}>
      <rect x={-98} y={-30} width={36} height={56} rx={8} fill={lamp > 0.5 ? "#ffe58a" : "#9aa3ad"} />
      <path d="M -98 -30 L -62 -30 L -70 -44 L -90 -44 Z" fill={PAL.woodDark} />
      <path d="M -80 -44 L -80 -56" />
    </g>
    <Txt x={-80} y={92} t="LEFT" size={22} color={PAL.navy} />
    <Txt x={80} y={92} t="RIGHT" size={22} color={PAL.paper} />
  </g>
);

// ================================================================ C · clinic: Nir 2017
const CL_KEYS: readonly CamKey[] = [[B.clinic, 1.1, 1700, 520]];
const ClinicNir: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={CL_KEYS} worldW={CLINIC_W}>
    <Clinic>
      <g>
        <Patient x={CLINIC.bed - 120} y={FEET - 58} scale={1.3} sitting expression={now > T.slow ? "neutral" : "happy"} leftArm={50} rightArm={50} hold={<rect x={-50} y={-38} width={100} height={70} rx={8} fill="#1f2b3a" stroke={INK} strokeWidth={2} />} />
        {/* head bandage */}
        <rect x={CLINIC.bed - 120 - 70} y={FEET - 58 - 1.3 * 228 - 56} width={140} height={26} rx={12} fill={PAL.paper} stroke={INK} strokeWidth={2} />
      </g>
      <HostLive now={now} x={2380} y={FEET} scale={0.66} facing={-1} mood="thinking" />
    </Clinic>
  </SafeShot>
);
const CellRow: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const cyc = (now - T.slow) % 2.6;
  const late = [2, 6, 7];
  return (
    <g opacity={p}>
      <rect x={360} y={120} width={1200} height={260} rx={22} fill="#1d2433" {...O} strokeWidth={3} />
      {Array.from({ length: 10 }, (_, i) => {
        const isLate = late.includes(i);
        const on = isLate ? clamp01((cyc - 0.9) / 0.6) * 0.55 : clamp01(cyc / 0.15);
        return (
          <g key={i}>
            <circle cx={460 + i * 110} cy={220} r={42} fill="#ffe58a" opacity={0.3 * on} stroke="none" />
            <circle cx={460 + i * 110} cy={220} r={26} fill={on > 0.3 ? "#ffe58a" : "#3a4258"} opacity={0.4 + 0.6 * on} stroke={PAL.paper} strokeWidth={3} />
          </g>
        );
      })}
      <Txt x={960} y={320} t="most cells answer at once · a few answer late, weak, long" size={26} color={PAL.paper} font="'Patrick Hand', cursive" />
    </g>
  );
};

// ================================================================ D · kitchen, Wednesday 7 AM
const KI_KEYS: readonly CamKey[] = [[B.kitchen, 1.25, 2620, 520]];
const ETHAN_KX = 2560;
const KitchenWed: React.FC<{ readonly now: number }> = ({ now }) => {
  const reach = smooth(ramp(now, T.reaches, T.reaches + 0.8));
  const tip = smooth(ramp(now, T.air + 0.2, T.air + 0.8));
  const splash = win(now, T.air + 0.7, T.patch, 0.15, 0.6);
  return (
    <SafeShot now={now} keys={KI_KEYS} worldW={APT_W}>
      <Apartment time="dawn" glass={false} alarmText="7:00">
        {/* the glass: it tips over on the counter, a soft splash */}
        <g transform={`rotate(${80 * tip} ${APT.glass + 26} ${FEET - 352})`} {...O}>
          <path d={`M ${APT.glass - 26} ${FEET - 450} L ${APT.glass - 20} ${FEET - 352} L ${APT.glass + 20} ${FEET - 352} L ${APT.glass + 26} ${FEET - 450} Z`} fill="#e3f4fb" />
          <path d={`M ${APT.glass - 23} ${FEET - 420} L ${APT.glass + 23} ${FEET - 420}`} stroke="#7fc6e6" strokeWidth={3} />
        </g>
        {splash > 0.01 && (
          <g opacity={splash}>
            <ellipse cx={APT.glass + 110} cy={FEET - 352} rx={90} ry={10} fill="#9fd6ee" stroke="none" />
            {[0, 1, 2].map((i) => (
              <circle key={i} cx={APT.glass + 70 + i * 40} cy={FEET - 380 - 20 * Math.sin(Math.PI * splash) - i * 6} r={6} fill="#9fd6ee" />
            ))}
          </g>
        )}
        <Ethan x={ETHAN_KX} y={FEET} scale={1.5} facing={1} tired={1} expression={now > T.nothing ? "neutral" : "neutral"} leftArm={14} rightArm={14 + 52 * reach} />
        <HostLive now={now} x={3130} y={FEET} scale={0.66} facing={-1} mood="worried" />
      </Apartment>
    </SafeShot>
  );
};
/** Mini grid (3×3) for a thought cloud; `moveOff` dims the centre-left tile (MOVE). */
const MiniGrid: React.FC<{ readonly x: number; readonly y: number; readonly moveOff: number; readonly allOff?: number }> = ({ x, y, moveOff, allOff = 0 }) => (
  <g>
    {Array.from({ length: 9 }, (_, i) => {
      const cx = x - 50 + (i % 3) * 50;
      const cy = y - 34 + Math.floor(i / 3) * 34;
      const off = Math.max(allOff, i === 3 ? moveOff : 0);
      return <circle key={i} cx={cx} cy={cy} r={13} fill={off > 0.5 ? "#3a4258" : "#ffe58a"} stroke={INK} strokeWidth={2} />;
    })}
  </g>
);

// ================================================================ E · living desk: microsleep
const DK_KEYS: readonly CamKey[] = [[B.desk, 1.1, 4200, 490]];
const DeskMicro: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={DK_KEYS} worldW={APT_W}>
    <Apartment time="day" clockH={10} clockM={14} alarmText="10:14">
      <Chair x={3880} facing={1} />
      <Ethan x={3880} y={FEET} scale={1.5} sitting tired={1} expression="neutral" leftArm={10} rightArm={66} />
      {/* easel */}
      <g {...O}>
        <path d={`M 4560 ${FEET} L 4600 ${FEET - 520} L 4640 ${FEET}`} fill="none" strokeWidth={8} stroke={PAL.woodDark} />
        <rect x={4510} y={FEET - 560} width={180} height={140} rx={8} fill={PAL.paper} strokeWidth={3} />
      </g>
      <Txt x={4600} y={FEET - 480} t={now > T.micro ? "MICRO-" : ""} size={28} color={PAL.coral} />
      <Txt x={4600} y={FEET - 445} t={now > T.micro ? "SLEEP" : ""} size={28} color={PAL.coral} />
      <HostLive now={now} x={4800} y={FEET} scale={0.66} facing={-1} mood="thinking" pointer={now > T.micro ? "point" : "up"} />
    </Apartment>
  </SafeShot>
);

// ================================================================ F · the road from above
const RoadAbove: React.FC<{ readonly now: number }> = ({ now }) => {
  const k = smooth(ramp(now, T.mph + 1.2, T.mph + 4.2));
  const x0 = 260;
  const len = 1144; // 286 ft at 4 px / ft
  const field = popAt(now, T.field);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#8fc59a" stroke="none" />
      <rect x={-20} y={300} width={1960} height={240} fill="#6b7280" {...O} />
      <path d="M -20 420 L 1940 420" stroke="#ffe58a" strokeWidth={8} strokeDasharray="60 50" />
      {/* the car, top view */}
      <g transform={`translate(${x0 + len * k} 360)`} {...O}>
        <rect x={-120} y={-36} width={240} height={72} rx={22} fill={PAL.teal} />
        <rect x={-40} y={-28} width={80} height={56} rx={10} fill={PAL.skyLight} />
      </g>
      <Chip x={x0 + len * k} y={270} t="65 MPH" p={popAt(now, T.mph + 0.2)} size={28} color={PAL.paper} fill={PAL.navy} />
      {/* ruler */}
      <g {...O}>
        <path d={`M ${x0} 600 L ${x0 + len * k} 600`} stroke={PAL.orange} strokeWidth={10} />
        <path d={`M ${x0} 580 L ${x0} 620`} strokeWidth={4} />
        {k > 0.02 && <path d={`M ${x0 + len * k} 580 L ${x0 + len * k} 620`} strokeWidth={4} />}
      </g>
      {k > 0.98 && <Chip x={x0 + len / 2} y={660} t="≈ 286 FT · 3 SECONDS · NOBODY STEERING" p={popAt(now, T.mph + 4.2)} size={30} color={PAL.paper} fill={PAL.coral} />}
      {/* a 100-yard football field (300 ft between goal lines) at the same scale */}
      {field > 0.01 && (
        <g opacity={Math.min(1, field * 1.4)} {...O}>
          <rect x={x0} y={740} width={1200} height={230} fill="#5f9e6e" strokeWidth={3} />
          {Array.from({ length: 11 }, (_, i) => (
            <path key={i} d={`M ${x0 + i * 120} 740 L ${x0 + i * 120} 970`} stroke={PAL.paper} strokeWidth={3} />
          ))}
          <Txt x={x0 + 600} y={1010} t="FOOTBALL FIELD · 300 FT GOAL TO GOAL" size={26} color={PAL.navy} />
        </g>
      )}
      <HostLive now={now} x={1780} y={1060} scale={0.5} facing={-1} mood="worried" rim />
    </g>
  );
};

// ================================================================ G · night: three disasters
const CARDS = [
  { src: "nosleep/archival/chernobyl-1986.jpg", name: "CHERNOBYL · 1986", sub: "1:23 AM", x: 420, at: () => T.chernobyl, rot: -3 },
  { src: "nosleep/archival/tmi-1979.jpg", name: "THREE MILE ISLAND · 1979", sub: "≈ 4 AM", x: 960, at: () => T.tmi, rot: 2 },
  { src: "nosleep/archival/exxon-valdez-1989.jpg", name: "EXXON VALDEZ · 1989", sub: "12:04 AM", x: 1500, at: () => T.valdez, rot: -2 },
] as const;
const Disasters: React.FC<{ readonly now: number }> = ({ now }) => {
  const grow = smooth(ramp(now, T.fatigue - 0.4, T.fatigue + 0.6));
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#2a3566" stroke="none" />
      {[[160, 120], [600, 70], [1300, 100], [1800, 200], [90, 640], [1850, 760]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={4} fill="#f6f1d3" />
      ))}
      {CARDS.map((c, i) => {
        const p = popAt(now, c.at());
        if (p <= 0.01) return null;
        const isV = i === 2;
        const s = 0.82 * Math.min(1.05, p) * (isV ? 1 + 0.18 * grow : 1 - 0.08 * grow);
        const x = isV ? c.x - 140 * grow : c.x;
        return (
          <g key={c.name} opacity={Math.min(1, p * 1.5) * (isV ? 1 : 1 - 0.35 * grow)}>
            <PersonCard x={x} y={500} src={c.src} name={c.name} sub={c.sub} s={s} rot={c.rot} />
            {!isV && grow > 0.3 && (
              <g transform={`translate(${c.x + 120} 230)`} opacity={grow}>
                <circle cx={0} cy={0} r={26} fill="#f6f1d3" {...O} />
                <circle cx={10} cy={-8} r={22} fill="#2a3566" stroke="none" />
              </g>
            )}
          </g>
        );
      })}
      <Txt x={1880} y={1050} t="Photos: IAEA Imagebank (CC BY-SA 2.0) · US Dept. of Energy (PD) · US Navy / National Archives (PD)" size={20} color={PAL.paper} anchor="end" />
      <HostLive now={now} x={150} y={1040} scale={0.5} facing={1} mood="worried" rim />
    </g>
  );
};

// ================================================================ H · the quiet night highway
const HW_KEYS: readonly CamKey[] = [[B.highway, 1.1, 1500, 560]];
const Highway: React.FC<{ readonly now: number }> = ({ now }) => {
  const x = 900 + (now - B.highway) * 180;
  return (
    <SafeShot now={now} keys={HW_KEYS} worldW={ROAD_W}>
      <NightRoad>
        <Car x={x} y={ROAD.car} s={1.4} c={PAL.teal} />
        <HostLive now={now} x={2050} y={ROAD.road - 8} scale={0.58} facing={-1} mood="thinking" rim />
      </NightRoad>
    </SafeShot>
  );
};

// ================================================================ scenes
const OceanScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.y2016 - 0.1, T.forty - 0.4, 0.3, 0.3);
  const cal = win(now, T.weeks - 0.1, T.y2016 - 0.2, 0.3, 0.3);
  const day = 1 + Math.floor(clamp01((now - T.weeks) / 3) * 20);
  return (
    <AbsoluteFill>
      <Svg>
        <OceanBird now={now} />
        {cal > 0.01 && (
          <g opacity={cal} transform="translate(560 230)">
            <rect x={-150} y={-110} width={300} height={220} rx={14} fill={PAL.paper} {...O} strokeWidth={3} />
            <rect x={-150} y={-110} width={300} height={56} rx={14} fill={PAL.coral} {...O} />
            <Txt x={0} y={-70} t="DAYS FLYING" size={26} color={PAL.paper} />
            <Txt x={0} y={60} t={`${day}`} size={90} color={PAL.navy} />
          </g>
        )}
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={90} badge="NATURE COMMUNICATIONS · 2016 · RATTENBORG ET AL." title="SLEEP IN FLIGHT" line="≈ 11-second bursts · one half or both" w={1140} />
          </g>
        )}
        <TwoClocks now={now} p={win(now, T.forty - 0.2, T.pays - 0.2, 0.3, 0.3)} />
        <Chip x={960} y={1000} t="PAYS IT BACK ON LAND" p={popAt(now, T.pays + 0.8) * (1 - smooth(ramp(now, B.hotel - 0.3, B.hotel)))} size={34} color={PAL.paper} fill={PAL.navy} />
        <HoursChip p={1} h={36} />
      </Svg>
    </AbsoluteFill>
  );
};

const HotelScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.brown - 0.1, T.leftHalf - 0.2, 0.3, 0.3);
  const icon = win(now, T.leftHalf - 0.1, T.guard - 0.3, 0.3, 0.3);
  const night2 = now > T.night2;
  const flare = win(now, T.odd + 0.4, T.night2 - 0.2, 0.15, 0.5);
  const beep = ramp(now, T.odd + 0.2, T.odd + 1.2);
  const split = win(now, T.guard - 0.1, B.clinic - 0.3, 0.35, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.hotel} from={<OceanBird now={now} />} to={<Hotel now={now} night2={night2} />} />
        <Chip x={560} y={170} t="FIRST NIGHT · NEW PLACE" p={popAt(now, T.firstNight) * (1 - smooth(ramp(now, T.brown - 0.4, T.brown - 0.1)))} size={34} color={PAL.paper} fill={PAL.navy} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={110} badge="CURRENT BIOLOGY · 2016 · TAMAKI, SASAKI ET AL." title="35 PEOPLE · FIRST NIGHT IN A LAB" w={1100} />
          </g>
        )}
        {icon > 0.01 && (
          <g opacity={icon}>
            <LanternBrain x={760} y={290} lamp={night2 ? 0 : 1} flare={flare} s={0.9} />
            {beep > 0 && beep < 1 && [0, 1, 2].map((i) => <circle key={i} cx={1150} cy={290} r={30 + 120 * ((beep + i * 0.3) % 1)} fill="none" stroke={PAL.orange} strokeWidth={5} opacity={1 - ((beep + i * 0.3) % 1)} />)}
            {beep > 0 && beep < 1 && <Txt x={1150} y={300} t="BEEP" size={26} color={PAL.orange} />}
          </g>
        )}
        <Chip x={760} y={480} t="LEFT HALF ON WATCH" p={popAt(now, T.leftHalf + 1) * (1 - smooth(ramp(now, T.night2 - 0.3, T.night2)))} size={30} color={PAL.paper} fill={PAL.blue} />
        <Chip x={760} y={480} t="NIGHT 2 · WATCH OFF" p={popAt(now, T.night2 + 0.2) * (1 - smooth(ramp(now, T.guard - 0.3, T.guard)))} size={30} color={PAL.paper} fill={PAL.navy} />
        {split > 0.01 && (
          <g opacity={split}>
            <rect x={0} y={0} width={960} height={1080} fill="#2a3566" stroke="none" />
            <rect x={960} y={0} width={960} height={1080} fill="#f6e3c2" stroke="none" />
            <path d="M 960 0 L 960 1080" stroke={INK} strokeWidth={4} />
            <LanternBrain x={480} y={480} lamp={1} flare={0} s={1.2} />
            <Txt x={480} y={960} t="ASLEEP · ONE GUARD ON DUTY" size={30} color={PAL.paper} />
            <g transform="translate(1440 520)">
              <Ethan x={-170} y={330} scale={1.2} tired={1} expression="neutral" leftArm={14} rightArm={14} />
              <MiniGrid x={130} y={-40} moveOff={0} />
              {[0, 4, 7].map((i) => (
                <circle key={i} cx={80 + (i % 3) * 50} cy={-74 + Math.floor(i / 3) * 34} r={13} fill="#3a4258" stroke={INK} strokeWidth={2} />
              ))}
            </g>
            <Txt x={1440} y={960} t="AWAKE · PARTS OFF DUTY" size={30} color={PAL.navy} />
          </g>
        )}
        <HoursChip p={1} h={36} />
      </Svg>
    </AbsoluteFill>
  );
};

const ClinicScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.nir - 0.1, T.patients + 1.6, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.clinic} from={<Hotel now={now} night2 />} to={<ClinicNir now={now} />} />
        <Chip x={960} y={170} t="IN PEOPLE?" p={popAt(now, T.people) * (1 - smooth(ramp(now, T.nir - 0.2, T.nir)))} size={44} color={PAL.paper} fill={PAL.coral} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={110} badge="NATURE MEDICINE · 2017 · NIR ET AL." title="EPILEPSY PATIENTS · A NIGHT AWAKE" line="electrodes already in place for surgery" w={1100} />
          </g>
        )}
        <CellRow now={now} p={win(now, T.slow - 0.1, B.kitchen - 0.3, 0.3, 0.3)} />
        <Chip x={960} y={440} t="A LITTLE NAP INSIDE A FEW CELLS" p={popAt(now, T.nap) * (1 - smooth(ramp(now, B.kitchen - 0.3, B.kitchen)))} size={30} color={PAL.paper} fill={PAL.plum} />
        <HoursChip p={1} h={36} />
      </Svg>
    </AbsoluteFill>
  );
};

const KitchenScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const head = screenPos(KI_KEYS, now, ETHAN_KX, FEET - 405, APT_W);
  const cloud = win(now, T.patch - 0.2, B.desk - 0.3, 0.3, 0.3);
  const moveOff = now < T.patch + 0.9 ? 1 : 0;
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.kitchen} from={<ClinicNir now={now} />} to={<KitchenWed now={now} />} />
        <Chip x={560} y={170} t="WEDNESDAY · 7 AM" p={popAt(now, T.wednesday + 0.2) * (1 - smooth(ramp(now, B.desk - 0.3, B.desk)))} size={38} color={PAL.paper} fill={PAL.navy} />
        <Chip x={560} y={265} t="EYES OPEN · STANDING" p={popAt(now, T.wednesday + 1.4) * (1 - smooth(ramp(now, T.patch - 0.3, T.patch)))} size={30} />
        <ThoughtCloud x={head.x + 330} y={230} from={{ x: head.x + 40, y: head.y - 60 }} p={cloud}>
          <MiniGrid x={head.x + 330} y={242} moveOff={moveOff} />
          <Txt x={head.x + 280} y={292} t="MOVE" size={16} color={PAL.navy} />
        </ThoughtCloud>
        <HoursChip p={1} h={48} />
      </Svg>
    </AbsoluteFill>
  );
};

const DeskScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cloud = win(now, T.whole - 0.1, B.road - 0.3, 0.3, 0.3);
  const head = screenPos(DK_KEYS, now, 3880, FEET - 1.5 * 228, APT_W);
  const dim = win(now, T.whole + 0.6, T.feel - 0.2, 0.2, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.desk} from={<KitchenWed now={now} />} to={<DeskMicro now={now} />} />
        {dim > 0.01 && <rect x={0} y={0} width={1920} height={1080} fill="#1d2433" opacity={0.25 * dim} stroke="none" />}
        <ThoughtCloud x={head.x + 60} y={260} from={{ x: head.x + 20, y: head.y - 70 }} p={cloud}>
          <MiniGrid x={head.x + 60} y={272} moveOff={0} allOff={dim > 0.5 ? 1 : 0} />
        </ThoughtCloud>
        <Chip x={1150} y={130} t="10:14:00 → 10:14:03" p={popAt(now, T.feel) * (1 - smooth(ramp(now, B.road - 0.3, B.road)))} size={32} color={PAL.paper} fill={PAL.navy} />
        <Chip x={1150} y={220} t="FELT LIKE NOTHING" p={popAt(now, T.feel + 0.8) * (1 - smooth(ramp(now, B.road - 0.3, B.road)))} size={28} />
        <HoursChip p={1} h={48} />
      </Svg>
    </AbsoluteFill>
  );
};

const RoadScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.road} from={<DeskMicro now={now} />} to={<RoadAbove now={now} />} />
        <HoursChip p={1} h={48} />
      </Svg>
    </AbsoluteFill>
  );
};

const NightScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const toHwy = smooth(ramp(now, B.highway, B.highway + 0.8));
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.night} from={<RoadAbove now={now} />} to={<Disasters now={now} />} />
        <Chip x={960} y={150} t="THE SMALL HOURS" p={popAt(now, T.shift + 0.2) * (1 - smooth(ramp(now, T.chernobyl - 0.2, T.chernobyl + 0.1)))} size={40} color={PAL.navy} />
        <Chip x={960} y={960} t="FATIGUE NAMED AS A CAUSE (NTSB)" p={popAt(now, T.fatigue + 0.3) * (1 - toHwy)} size={34} color={PAL.paper} fill={PAL.coral} />
        <Chip x={960} y={150} t="MANY THINGS WENT WRONG" p={popAt(now, T.many) * (1 - smooth(ramp(now, T.fatigue - 0.3, T.fatigue)))} size={32} />
        {toHwy > 0.01 && (
          <g opacity={toHwy}>
            <Highway now={now} />
          </g>
        )}
        <HoursChip p={1} h={48} />
      </Svg>
    </AbsoluteFill>
  );
};

export const CH3B_SCENES: SceneDef[] = [
  { from: A0, to: B.hotel, C: OceanScene },
  { from: B.hotel, to: B.clinic, C: HotelScene },
  { from: B.clinic, to: B.kitchen, C: ClinicScene },
  { from: B.kitchen, to: B.desk, C: KitchenScene },
  { from: B.desk, to: B.road, C: DeskScene },
  { from: B.road, to: B.night, C: RoadScene },
  { from: B.night, to: PART5_END, C: NightScene },
];
export const CH3B_HIGHWAY_START = B.highway;

export const CH3B_SFX: SfxCue[] = [
  { at: T.frigate + 0.2, name: "whoosh-soft" },
  { at: T.weeks, name: "clock-tick" },
  { at: T.y2016 - 0.1, name: "camera-shutter" },
  { at: T.bursts, name: "pop-small" },
  { at: T.forty, name: "pop" },
  { at: T.onLand, name: "pop" },
  { at: T.pays + 0.6, name: "sparkle-twinkle", gain: 0.7 },
  { at: B.hotel, name: "swipe" },
  { at: T.brown - 0.1, name: "camera-shutter" },
  { at: T.odd + 0.2, name: "ding", gain: 0.6 },
  { at: T.night2 + 0.2, name: "click" },
  { at: T.guard - 0.1, name: "whoosh-soft" },
  { at: B.clinic, name: "swipe" },
  { at: T.nir - 0.1, name: "camera-shutter" },
  { at: T.slow, name: "click" },
  { at: T.nap, name: "pop-small" },
  { at: B.kitchen, name: "swipe" },
  { at: T.wednesday + 0.2, name: "clock-tick" },
  { at: T.air + 0.7, name: "pop-small" },
  { at: T.patch, name: "click" },
  { at: B.desk, name: "swipe" },
  { at: T.micro, name: "marker" },
  { at: T.whole + 0.6, name: "power-down", gain: 0.1 },
  { at: T.feel, name: "clock-tick" },
  { at: B.road, name: "swipe" },
  { at: T.mph + 1.2, name: "whoosh" },
  { at: T.mph + 4.2, name: "pop" },
  { at: T.field, name: "pop-small" },
  { at: B.night, name: "whoosh-soft" },
  { at: T.chernobyl, name: "camera-shutter" },
  { at: T.tmi, name: "camera-shutter" },
  { at: T.valdez, name: "camera-shutter" },
  { at: T.fatigue + 0.3, name: "pop" },
  { at: B.highway, name: "whoosh-soft" },
];
