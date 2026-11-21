// Story 10 · Part 13 (the end): the four habits, skit 8, the end bridge, the clock reset and the subscribe card, from "One.
// Give caffeine a cut-off." (PART12_END) to the end of the voice (FILM_END = voice + 2 s, the last 2 s fade to black).
//  A  The four doors open in turn: 1 CUP (J Clin Sleep Med 2013, Drake et al.: 6 H BEFORE BED → OVER 1 H LESS SLEEP, unnoticed)
//     · 2 SHOWER (Sleep Med Rev 2019, Haghayegh et al.: 1–2 H BEFORE BED · ≈ 9 MIN FASTER; warm skin sheds heat, the core
//     cools) · 3 NAP (Sleep 2006, Brooks & Lack: ≈ 10 MIN) · 4 SUN (fixed wake time + daylight; social jetlag, Wittmann 2006:
//     a plane from SUN to MON) → NOT MEDICAL ADVICE · TALK TO A DOCTOR.
//  B  SKIT 8 (voiced, no mouths): Ethan in bed, phone face down | inside, Brain in the rain hat rinses the canals.
//  C  End room: two framed films on the wall (Story 07, Story 09), Trump points at each.
//  D  Tonight: the four doors close with ✓ → the HOURS AWAKE clock returns, needle back to 0; Ethan asleep at 11, a moon rises
//     → the end card (logo, BAZINGA REALITY, SUBSCRIBE, "real science · ridiculous drawings").
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { Slide } from "../part3/ch2";
import { PART12_END } from "../part12/ch8";
import { Chip, Svg, win } from "../lib/bits";
import { Brain, BrainGear, Ethan, PAL } from "../lib/cast";
import { HostLive } from "../lib/host";
import { FEET, O } from "../lib/places";
import { APT, APT_W, Apartment, CITY, CITY_W, CellCity } from "../lib/sets";
import { HandCaption, LabCard, Txt } from "../lib/ui";
import { CamKey, SafeShot } from "../lib/view";
import { at } from "../lib/words";
import data from "../lib/voiceover.json";

const INK = PAL.ink;
const RED = "#e8423f";
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const A0 = PART12_END;
const T = {
  one: at("Give caffeine a cut-off", A0),
  y2013: at("In a 2013 study, a large dose", A0),
  notice: at("And people didn't notice", A0),
  two: at("Take a warm bath or shower", A0),
  y2019: at("In a 2019 review", A0),
  skin: at("It warms your skin", A0),
  falling: at("a falling body temperature", A0),
  three: at("If you must nap, keep it short", A0),
  tenMin: at("a ten-minute afternoon nap", A0),
  four: at("Get up at about the same time every day", A0),
  sunday: at("Sleeping in on Sunday", A0),
  jetlag: at("Scientists call it social jetlag", A0),
  monday: at("makes Monday morning feel", A0),
  oneMore: at("One more thing", A0),
  advice: at("This is science, not medical advice", A0),
  doctor: at("talk to a doctor", A0),
  skit: at("Okay. Lights off", A0),
  hardHats: at("Hard hats on", A0),
  opinions: at("a lot of opinions online", A0),
  seven: at("Wake me up at seven", A0),
  darker: at("Sleep loss has a darker history", A0),
  brainwash: at("our film on how brainwashing", A0),
  isolation: at("watch our film on total isolation", A0),
  tonight: at("So, for tonight", A0),
  remember: at("Remember Ethan's clock", A0),
  eleven: at("he goes to bed at eleven", A0),
  resets: at("And the clock resets", A0),
  phone: at("Now put your phone down", A0),
  subscribe: at("Subscribe to Bazinga Reality", A0),
};
const VOICE_END = (data as { duration: number }).duration;
export const FILM_END = VOICE_END + 2;

const B = {
  skit: T.skit - 0.3,
  bridge: T.darker - 0.3,
  tonight: T.tonight - 0.3,
  clock: T.remember - 0.3,
  card: T.subscribe - 0.4,
};

// ================================================================ A · the four doors
const DOORS = [
  { k: "CUP", c: PAL.wood, at: () => T.one },
  { k: "SHOWER", c: PAL.teal, at: () => T.two },
  { k: "NAP", c: PAL.plum, at: () => T.three },
  { k: "SUN", c: PAL.mustard, at: () => T.four },
] as const;
const activeDoor = (now: number) => (now < T.two ? 0 : now < T.three ? 1 : now < T.four ? 2 : now < T.oneMore ? 3 : -1);
const DoorRow: React.FC<{ readonly now: number; readonly closeAt?: number }> = ({ now, closeAt }) => {
  const act = activeDoor(now);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#efe6d6" stroke="none" />
      <rect x={0} y={900} width={1920} height={180} fill="#cdb48e" stroke="none" />
      {DOORS.map((d, i) => {
        const x = 300 + i * 400;
        const open = closeAt === undefined ? (i === act ? smooth(ramp(now, d.at(), d.at() + 0.6)) : i < act || act === -1 ? 0.15 : 0) : 0;
        const tick = closeAt !== undefined ? popAt(now, closeAt + i * 0.5) : 0;
        return (
          <g key={d.k} transform={`translate(${x} 900)`}>
            <rect x={-120} y={-460} width={240} height={460} rx={14} fill="#fff3c4" {...O} strokeWidth={3} />
            <path d={`M -120 -460 L ${120 - 200 * open} ${-460 + 20 * open} L ${120 - 200 * open} ${-20 * open} L -120 0 Z`} fill={d.c} {...O} strokeWidth={3} />
            <Txt x={0} y={-500} t={`${i + 1}`} size={40} color={PAL.navy} />
            {open < 0.5 && <Txt x={0} y={-380} t={d.k} size={34} color={PAL.paper} />}
            {tick > 0.01 && (
              <g transform={`translate(0 -230) scale(${Math.min(1.1, tick)})`}>
                <circle cx={0} cy={0} r={50} fill={PAL.blue} {...O} strokeWidth={3} />
                <path d="M -24 0 L -6 18 L 26 -18" stroke={PAL.paper} strokeWidth={10} fill="none" strokeLinecap="round" />
              </g>
            )}
          </g>
        );
      })}
      <HostLive now={now} x={1820} y={900} scale={0.55} facing={-1} mood="happy" pointer="point" />
    </g>
  );
};
/** What's behind the open door (screen panel). */
const DoorDetail: React.FC<{ readonly now: number }> = ({ now }) => {
  const act = activeDoor(now);
  if (act < 0) return null;
  const door = DOORS[act as 0 | 1 | 2 | 3];
  const p = popAt(now, door.at() + 0.5);
  const x = 300 + act * 400 + (act < 2 ? 500 : -500);
  return (
    <g opacity={Math.min(1, p * 1.4)} transform={`translate(${x} 470) scale(${Math.min(1.05, p)})`}>
      <rect x={-250} y={-200} width={500} height={400} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
      {act === 0 && (
        <g {...O}>
          <path d="M -60 -60 L 60 -60 L 50 60 L -50 60 Z" fill={PAL.paper} strokeWidth={4} />
          <path d="M 60 -40 Q 100 -20 56 20" fill="none" strokeWidth={6} />
          <rect x={-56} y={-50} width={112} height={30} fill="#6b3e22" stroke="none" />
          <circle cx={150} cy={-100} r={50} fill={PAL.paper} strokeWidth={4} />
          <path d="M 150 -100 L 150 -136 M 150 -100 L 176 -86" strokeWidth={6} />
          <Txt x={0} y={140} t="6 H BEFORE BED" size={30} color={PAL.navy} />
        </g>
      )}
      {act === 1 && (
        <g {...O}>
          <path d="M -80 -120 L 40 -120 L 40 -90" fill="none" strokeWidth={10} />
          <ellipse cx={40} cy={-80} rx={40} ry={14} fill="#9aa3ad" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M ${10 + i * 15} -60 L ${4 + i * 15} ${-60 + 30 + ((now * 120 + i * 20) % 60)}`} stroke="#7fc6e6" strokeWidth={5} />
          ))}
          {[0, 1, 2].map((i) => (
            <path key={`s${i}`} d={`M ${-120 + i * 40} 60 q 14 -30 0 -60 q -14 -30 0 -60`} fill="none" stroke="#c9ced6" strokeWidth={6} opacity={0.6 + 0.3 * Math.sin(now * 4 + i)} />
          ))}
          <Txt x={0} y={140} t="1–2 H BEFORE BED" size={30} color={PAL.navy} />
        </g>
      )}
      {act === 2 && (
        <g {...O}>
          <circle cx={0} cy={-30} r={100} fill={PAL.paper} strokeWidth={5} />
          <path d={`M 0 -30 L 0 -110`} strokeWidth={8} />
          <path d={`M 0 -30 A 80 80 0 0 1 ${80 * Math.sin(Math.PI / 3)} ${-30 - 80 * Math.cos(Math.PI / 3)} L 0 -30 Z`} fill={PAL.plum} opacity={0.5} />
          <Txt x={0} y={140} t="≈ 10 MINUTES" size={34} color={PAL.navy} />
        </g>
      )}
      {act === 3 && (
        <g {...O}>
          <circle cx={-120} cy={-60} r={50} fill="#ffd75e" strokeWidth={3} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <path key={a} d={`M ${-120 + Math.cos((a * Math.PI) / 180) * 64} ${-60 + Math.sin((a * Math.PI) / 180) * 64} L ${-120 + Math.cos((a * Math.PI) / 180) * 84} ${-60 + Math.sin((a * Math.PI) / 180) * 84}`} strokeWidth={6} stroke={PAL.orange} />
          ))}
          <rect x={20} y={-110} width={150} height={100} rx={12} fill={PAL.paper} strokeWidth={4} />
          <Txt x={95} y={-45} t="7:00" size={40} color={PAL.navy} />
          <Txt x={0} y={140} t="SAME WAKE TIME · DAYLIGHT" size={28} color={PAL.navy} />
        </g>
      )}
    </g>
  );
};
const Plane: React.FC<{ readonly now: number }> = ({ now }) => {
  const k = ramp(now, T.monday, T.monday + 3);
  if (k <= 0 || k >= 1) return null;
  return (
    <g transform={`translate(${400 + 1100 * k} ${260 - 120 * Math.sin(Math.PI * k)})`} {...O}>
      <path d="M -60 0 L 60 0 L 80 -10 L 60 10 L -60 10 Z" fill={PAL.paper} strokeWidth={3} />
      <path d="M -10 0 L -40 -40 L -20 -40 L 20 0 Z" fill={PAL.blue} />
      <path d="M -50 0 L -66 -22 L -56 -22 L -40 0 Z" fill={PAL.blue} />
    </g>
  );
};

// ================================================================ B · skit 8
const SB_KEYS: readonly CamKey[] = [[B.skit, 1.2, APT.bed + 200, 520]];
const BedNight: React.FC<{ readonly now: number; readonly time?: "night" | "dawn" }> = ({ now, time = "night" }) => (
  <SafeShot now={now} keys={SB_KEYS} worldW={APT_W}>
    <Apartment time={time} alarmText={now > T.eleven - 1 ? "11:00" : "10:58"}>
      {/* Ethan asleep in bed */}
      <g {...O}>
        <ellipse cx={APT.bed - 300} cy={FEET - 176} rx={70} ry={20} fill={PAL.paper} />
        <path d={`M ${APT.bed - 250} ${FEET - 165} Q ${APT.bed + 60} ${FEET - 250} ${APT.bed + 390} ${FEET - 165} Z`} fill={ETHAN_SHEET} />
        <circle cx={APT.bed - 300} cy={FEET - 212} r={44} fill={PAL.paper} />
        <path d={`M ${APT.bed - 344} ${FEET - 222} Q ${APT.bed - 300} ${FEET - 280} ${APT.bed - 256} ${FEET - 222} L ${APT.bed - 262} ${FEET - 238} L ${APT.bed - 280} ${FEET - 230} L ${APT.bed - 300} ${FEET - 244} L ${APT.bed - 322} ${FEET - 232} L ${APT.bed - 340} ${FEET - 240} Z`} fill="#3a2416" />
        <path d={`M ${APT.bed - 314} ${FEET - 207} q 8 6 16 0 M ${APT.bed - 290} ${FEET - 207} q 8 6 16 0`} fill="none" />
        {/* the phone, face down on the nightstand */}
        <rect x={APT.alarm - 40} y={FEET - 312} width={80} height={12} rx={4} fill={PAL.navy} />
      </g>
      <Txt x={APT.bed - 150} y={FEET - 330 - 10 * Math.sin(now * 2)} t="z z" size={44} color={PAL.navy} />
      <HostLive now={now} x={APT.bed + 640} y={FEET} scale={0.62} facing={-1} mood="wink" rim={time === "night"} />
    </Apartment>
  </SafeShot>
);
const ETHAN_SHEET = "#6c8ec9";
const CW_KEYS: readonly CamKey[] = [[B.skit, 1, 1500, 540]];
const CleanShift: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={CW_KEYS} worldW={CITY_W}>
    <CellCity wash={1} dim={0.7}>
      <rect x={-80 + ((now * 300) % 4000) - 600} y={CITY.street} width={600} height={300} fill="#7fc6e6" opacity={0.35} stroke="none" />
      <Brain x={1500} y={CITY.street} scale={0.8} mood="happy" leftArm={30} rightArm={100} />
      <BrainGear x={1500} y={CITY.street} scale={0.8} kit="raincoat" />
      <path d={`M ${1580} ${CITY.street - 120} Q ${1700} ${CITY.street - 200} ${1820} ${CITY.street + 40}`} fill="none" stroke="#7fc6e6" strokeWidth={10} opacity={0.8} />
    </CellCity>
  </SafeShot>
);

// ================================================================ C · the end room
const Poster: React.FC<{ readonly x: number; readonly src: string; readonly title: string; readonly p: number; readonly glow: number }> = ({ x, src, title, p, glow }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} 400) scale(${Math.min(1.05, p)}) rotate(${x < 960 ? -2 : 2})`} opacity={Math.min(1, p * 1.4)}>
      {glow > 0.01 && <rect x={-300} y={-190} width={600} height={380} rx={20} fill="#fff3b0" opacity={0.5 * glow} stroke="none" />}
      <rect x={-272} y={-166} width={544} height={332} rx={8} fill={PAL.wood} {...O} strokeWidth={4} />
      <foreignObject x={-250} y={-144} width={500} height={281}>
        <Img src={staticFile(src)} style={{ width: 500, height: 281, objectFit: "cover" }} />
      </foreignObject>
      <rect x={-250} y={-144} width={500} height={281} fill="none" {...O} />
      <Txt x={0} y={220} t={title} size={26} color={PAL.navy} />
    </g>
  ) : null;
const EndRoom: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#efe6d6" stroke="none" />
    <rect x={0} y={880} width={1920} height={200} fill="#cdb48e" stroke="none" />
    <Poster x={560} src="nosleep/story07-thumb.jpg" title="HOW BRAINWASHING ACTUALLY WORKS" p={popAt(now, T.darker + 0.6)} glow={win(now, T.brainwash, T.isolation, 0.3, 0.3)} />
    <Poster x={1300} src="nosleep/story09-thumb.jpg" title="WHAT TOTAL ISOLATION DOES TO YOUR BRAIN" p={popAt(now, T.isolation)} glow={win(now, T.isolation, B.tonight, 0.3, 0.3)} />
    <HostLive now={now} x={1780} y={880} scale={0.6} facing={-1} mood="wink" pointer="point" />
  </g>
);

// ================================================================ D · tonight: the clock resets, the end card
const ResetClock: React.FC<{ readonly now: number }> = ({ now }) => {
  const sweep = smooth(ramp(now, T.resets - 0.2, T.resets + 1.4));
  const h = Math.round(264 * (1 - sweep));
  const a = ((h % 24) / 24) * 2 * Math.PI;
  const moon = smooth(ramp(now, T.eleven, T.resets + 1));
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#2a3566" stroke="none" />
      {moon > 0.01 && (
        <g opacity={moon} transform={`translate(1500 ${330 - 80 * moon})`}>
          <circle cx={0} cy={0} r={80} fill="#f6f1d3" {...O} />
          <circle cx={30} cy={-18} r={68} fill="#2a3566" stroke="none" />
        </g>
      )}
      <g transform="translate(760 500)">
        <circle cx={0} cy={0} r={260} fill={PAL.paper} {...O} strokeWidth={6} />
        {Array.from({ length: 24 }, (_, k) => {
          const b = (k / 24) * 2 * Math.PI;
          return <path key={k} d={`M ${Math.sin(b) * 220} ${-Math.cos(b) * 220} L ${Math.sin(b) * 248} ${-Math.cos(b) * 248}`} stroke={INK} strokeWidth={k % 6 ? 3 : 7} />;
        })}
        <Txt x={0} y={90} t="HOURS AWAKE" size={34} color={PAL.navy} />
        <Txt x={0} y={170} t={`${h}`} size={76} color={h === 0 ? PAL.blue : PAL.coral} />
        <path d={`M 0 0 L ${Math.sin(a) * 160} ${-Math.cos(a) * 160}`} stroke={INK} strokeWidth={10} strokeLinecap="round" />
        <circle cx={0} cy={0} r={14} fill={INK} />
      </g>
      <HostLive now={now} x={1700} y={1040} scale={0.55} facing={-1} mood="happy" rim />
    </g>
  );
};
const EndCard: React.FC<{ readonly now: number }> = ({ now }) => {
  const logo = popAt(now, T.subscribe - 0.2);
  const sub = popAt(now, T.subscribe + 0.8);
  const wave = 40 + 60 * Math.abs(Math.sin(now * 3));
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#f7ecd8" stroke="none" />
      <rect x={0} y={905} width={1920} height={175} fill="#e2cfa8" stroke="none" />
      {logo > 0.01 && (
        <g transform={`translate(760 360) scale(${logo})`}>
          <foreignObject x={-120} y={-120} width={240} height={240}>
            <Img src={staticFile("branding/br-logo-transparent.png")} style={{ width: 240, height: 240 }} />
          </foreignObject>
          <Txt x={0} y={190} t="BAZINGA REALITY" size={56} color={PAL.navy} />
        </g>
      )}
      {sub > 0.01 && (
        <g transform={`translate(760 690) scale(${sub * (1 + 0.04 * Math.sin(now * 6))})`}>
          <rect x={-200} y={-50} width={400} height={100} rx={50} fill={RED} {...O} strokeWidth={3} />
          <Txt x={0} y={16} t="SUBSCRIBE" size={46} color={PAL.paper} />
        </g>
      )}
      <HandCaption now={now} text="real science · ridiculous drawings" start={T.subscribe + 1.2} end={T.subscribe + 3} x={760} y={830} size={40} light={false} />
      <Ethan x={1350} y={FEET} scale={1.05} outfit="pajamas" facing={-1} expression="happy" leftArm={14} rightArm={wave} />
      <Brain x={1600} y={FEET} scale={0.8} mood="happy" leftArm={wave} rightArm={30} />
      <HostLive now={now} x={1820} y={FEET} scale={0.56} facing={-1} mood="wink" />
    </g>
  );
};

// ================================================================ scenes
const HabitsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cards: readonly (readonly [number, number, string, string])[] = [
    [T.y2013, T.notice + 1.2, "J CLIN SLEEP MED · 2013 · DRAKE ET AL.", "OVER 1 H LESS SLEEP · UNNOTICED"],
    [T.y2019, T.skin, "SLEEP MED REVIEWS · 2019 · HAGHAYEGH ET AL.", "≈ 9 MIN FASTER TO SLEEP"],
    [T.tenMin, T.four - 0.2, "SLEEP · 2006 · BROOKS & LACK", "10 MIN: THE BEST BOOST"],
    [T.jetlag - 0.1, T.oneMore - 0.2, "CHRONOBIOLOGY INT · 2006 · WITTMANN ET AL.", "SOCIAL JETLAG"],
  ];
  const warm = win(now, T.skin, T.three - 0.2, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <DoorRow now={now} />
        <DoorDetail now={now} />
        {cards.map(([a, b, badge, title]) => {
          const c = win(now, a - 0.1, b, 0.3, 0.3);
          return c > 0.01 ? (
            <g key={badge} opacity={c}>
              <LabCard x={960} y={60} badge={badge} title={title} w={1140} />
            </g>
          ) : null;
        })}
        {warm > 0.01 && (
          <g opacity={warm} transform="translate(1200 260)">
            <rect x={-260} y={-60} width={520} height={110} rx={18} fill={PAL.paper} {...O} />
            <circle cx={-190} cy={-6} r={26} fill={PAL.orange} {...O} />
            <Txt x={-150} y={4} t="WARM SKIN SHEDS HEAT" size={24} color={PAL.navy} anchor="start" />
            <Txt x={-150} y={36} t="core cools → sleepy" size={22} color={PAL.blue} anchor="start" font="'Patrick Hand', cursive" />
          </g>
        )}
        <Plane now={now} />
        {now > T.monday && now < T.oneMore && (
          <g opacity={win(now, T.monday, T.oneMore - 0.2, 0.3, 0.3)}>
            <Chip x={400} y={330} t="SUN" p={1} size={30} />
            <Chip x={1500} y={330} t="MON" p={1} size={30} color={PAL.paper} fill={PAL.coral} />
          </g>
        )}
        {now > T.oneMore - 0.1 && (
          <g opacity={win(now, T.oneMore - 0.1, B.skit - 0.2, 0.3, 0.3)}>
            <rect x={460} y={300} width={1000} height={260} rx={24} fill={PAL.paper} {...O} strokeWidth={4} />
            <Txt x={960} y={400} t="SCIENCE, NOT MEDICAL ADVICE" size={44} color={PAL.navy} />
            <Txt x={960} y={480} t="can't sleep for weeks? talk to a doctor" size={34} color={PAL.coral} font="'Patrick Hand', cursive" />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.skit} from={<DoorRow now={now} />} to={<g><BedNight now={now} /></g>} />
        {now > B.skit + 0.7 && (
          <g transform="translate(1180 120)">
            <rect x={-10} y={-10} width={640} height={380} rx={20} fill={PAL.paper} {...O} strokeWidth={4} />
            <svg x={0} y={0} width={620} height={360} viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
              <CleanShift now={now} />
            </svg>
          </g>
        )}
        <Chip x={560} y={170} t="CLEANING SHIFT" p={popAt(now, T.hardHats)} size={32} color={PAL.paper} fill={PAL.blue} />
        <Chip x={560} y={260} t="WAKE: 7:00 · SAME AS YESTERDAY" p={popAt(now, T.seven)} size={26} />
      </Svg>
    </AbsoluteFill>
  );
};

const BridgeScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.bridge} from={<BedNight now={now} />} to={<EndRoom now={now} />} />
        <Chip x={960} y={120} t="WATCH NEXT" p={popAt(now, T.darker + 0.3)} size={40} color={PAL.paper} fill={PAL.navy} />
      </Svg>
    </AbsoluteFill>
  );
};

const TonightScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide
          now={now}
          at={B.tonight}
          from={<EndRoom now={now} />}
          to={<Slide now={now} at={B.clock} from={<DoorRow now={now} closeAt={T.tonight + 0.8} />} to={<Slide now={now} at={T.phone - 0.3} from={<ResetClock now={now} />} to={<BedNight now={now} />} />} />}
        />
        <Chip x={960} y={150} t="FOR TONIGHT" p={popAt(now, T.tonight) * (1 - smooth(ramp(now, T.remember - 0.3, T.remember)))} size={40} color={PAL.paper} fill={PAL.navy} />
        <Chip x={960} y={990} t="ETHAN · BED AT 11" p={popAt(now, T.eleven) * (1 - smooth(ramp(now, T.phone - 0.4, T.phone)))} size={34} color={PAL.paper} fill={PAL.blue} />
        <HandCaption now={now} text="let your brain do its night shift" start={T.phone + 0.8} end={T.phone + 3.2} hide={B.card} x={960} y={160} size={52} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

const CardScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const fadeStart = VOICE_END;
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.card} from={<BedNight now={now} />} to={<EndCard now={now} />} />
      </Svg>
      {now >= fadeStart && (
        <AbsoluteFill style={{ background: "#000", opacity: clamp01((now - fadeStart) / 2) }} />
      )}
    </AbsoluteFill>
  );
};

export const END_SCENES: SceneDef[] = [
  { from: A0, to: B.skit, C: HabitsScene },
  { from: B.skit, to: B.bridge, C: SkitScene },
  { from: B.bridge, to: B.tonight, C: BridgeScene },
  { from: B.tonight, to: B.card, C: TonightScene },
  { from: B.card, to: FILM_END, C: CardScene },
];

export const END_SFX: SfxCue[] = [
  { at: T.one, name: "whoosh-soft" },
  { at: T.y2013 - 0.1, name: "camera-shutter" },
  { at: T.two, name: "whoosh-soft" },
  { at: T.y2019 - 0.1, name: "camera-shutter" },
  { at: T.three, name: "whoosh-soft" },
  { at: T.tenMin, name: "clock-tick" },
  { at: T.four, name: "whoosh-soft" },
  { at: T.monday, name: "whoosh" },
  { at: T.oneMore, name: "pop" },
  { at: B.skit, name: "swipe" },
  { at: T.hardHats, name: "pop-small" },
  { at: T.seven, name: "click" },
  { at: B.bridge, name: "swipe" },
  { at: T.brainwash, name: "pop" },
  { at: T.isolation, name: "pop" },
  { at: B.tonight, name: "swipe" },
  { at: T.tonight + 0.8, name: "click" },
  { at: T.tonight + 1.3, name: "click" },
  { at: T.tonight + 1.8, name: "click" },
  { at: T.tonight + 2.3, name: "click" },
  { at: B.clock, name: "swipe" },
  { at: T.resets, name: "whoosh" },
  { at: T.eleven, name: "sparkle-twinkle", gain: 0.6 },
  { at: B.card, name: "swipe" },
  { at: T.subscribe + 0.8, name: "ding", gain: 0.6 },
];
