// Story 11 · Part 9: the shame trap (AARP 21 % / 14 %, FTC up to $196 B), SKIT 6 (Agent Cyber Sherlock), CHAPTER 7 "The factory
// behind the phone": compounds (Flow s09 + raided scam-farm photos), prisoners typing, the UN human rights estimates, fake job
// ads / passports taken, the split screen, then the AI machine (UNODC deepfakes +600 %, 10+ sellers, McAfee 3 s voice clone).
// From "The second trap is shame." (PART8_END) to "…the alarm we met in chapter two." (PART9_END).
//  A  HQ (Part 8's last frame: FTC 1937 photo): TRAP 2 · SHAME → AARP bars → iceberg (FTC estimate)
//  B  coral wipe → SKIT 6 in the dusk flat, full screen (no Trump)
//  C  coral wipe → HQ: 2 a.m. phone → desk: PAGE SEVEN, tab 7 → back: the lone hoodie → Flow s09 compound → raided scam-farm
//     photos (framed) → dive: inside the compound (prisoners) → out: UN human rights office (Geneva photos + numbers) → dive:
//     job ad, passport taken, door locked, the report's words, split screen (Ethan / the worker) → out: the AI machine →
//     UNODC +600 % (TED 2019 deepfake demo photo) + 10+ sellers → audio-deepfake diagram → 3 seconds → 85 % → voicemail →
//     a family member's voice, the FEAR lever
// Facts: review.md (AARP 2025 survey; FTC 2024 estimate up to $195.9 B; OHCHR Aug 2023: ≥120,000 Myanmar, ≈100,000 Cambodia,
// fake job ads, passports, threats/beatings/torture; UNODC Oct 2024: deepfake mentions +600 % Feb–Jun 2024, 10+ vendors;
// McAfee 2023: 3 s of audio → 85 % match). No violence drawn.
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { Chip, Speech, Svg } from "../lib/bits";
import { Caller, Ethan, Guard, INK, PAL, Worker } from "../lib/cast";
import { HostLive } from "../lib/host";
import { BINDER, Binder, HQ_FEET, SPOT } from "../lib/hq";
import { ArchiveFrame, Bg, DD, Dive, FlowSlide, HQStage, NumberCard, O, PhotoSlide, Slide, Stamp, clamp01, lerp, life, pop, smooth, win } from "../lib/kit";
import { PinkBrain } from "../lib/PinkBrain";
import { Phone } from "../lib/places";
import { NEON } from "../lib/neon";
import { NeonLine, SparkPlan, rectPath, sparkPlan } from "../lib/neonFx";
import { Compound, Flat } from "../lib/sets";
import { MatchFill } from "../lib/transitions";
import { EraBadge, Txt } from "../lib/ui";
import { CamKey, screenPos } from "../lib/view";
import { at, endOf } from "../lib/words";
import { DESK, WIDE } from "../part5/ch3b";
import { BigPhone, Bubble, Heart } from "../part7/ch5";
import { PART8_END, SLIDES_P8 } from "../part8/ch6";

const A0 = PART8_END;
export const T9 = {
  shame: at("The second trap is shame", A0),
  aarp: at("In a 2025 survey by AARP", A0),
  police21: at("only twenty-one percent", A0),
  fbi14: at("just fourteen percent told the FBI", A0),
  tip: at("only the tip of the iceberg", A0),
  ftc2024: at("For 2024, the FTC estimated", A0),
  b196: at("one hundred and ninety-six billion", A0),
  skit: at("Good news, Brain", A0),
  sherlock: at("Agent Cyber Sherlock found our stolen money", A0),
  amazing: at("Amazing", at("Good news, Brain", A0)),
  twelveMin: at("just twelve minutes after we got robbed", A0),
  luck: at("What luck", A0),
  lasso: at("three thousand dollar lasso fee", A0),
  payHim: at("Pay him", A0),
  handwriting: at("His handwriting looks exactly like the robber's", A0),
  knows: at("he must know where the money is", A0),
  followed: at("We've followed the money", A0),
  whoIs: at("But who's actually on the other end", A0),
  twoAm: at("at two in the morning", A0),
  darkest: at("one of the darkest twists", A0),
  darkestEnd: endOf("in this whole story", A0),
  hoodie: at("If you picture a scammer as one person in a hoodie", A0),
  different: at("the real picture is very different", A0),
  compounds: at("Many of these scams are run from big compounds", A0),
  offices: at("Office blocks and old hotels", A0),
  guards: at("behind walls and guards", A0),
  prisoners: at("are prisoners themselves", A0),
  prisonersLine: at("And many of the people typing", A0),
  un2023: at("In 2023, the United Nations human rights office", A0),
  myanmar: at("a hundred and twenty thousand people in Myanmar", A0),
  cambodia: at("around a hundred thousand in Cambodia", A0),
  forced: at("may be held and forced", A0),
  lured: at("Many are lured with fake job adverts", A0),
  customer: at("Customer service, IT work", A0),
  arrive: at("When they arrive", A0),
  passports: at("their passports are taken", A0),
  cantLeave: at("they can't leave", A0),
  report: at("The report describes threats", A0),
  charming: at("So the person charming you", A0),
  trafficking: at("may be a trafficking victim too", A0),
  newMachine: at("And now that factory has a new machine", A0),
  ai: at("Artificial intelligence", A0),
  oct2024: at("In October 2024, a United Nations report", A0),
  deepfakes: at("mentions of deepfakes in criminal Telegram channels", A0),
  six00: at("rose by six hundred percent", A0),
  tenCo: at("more than ten companies selling deepfake software", A0),
  voice: at("Voice cloning keeps getting easier", A0),
  mcafee: at("In a 2023 test by the security company McAfee", A0),
  threeSec: at("just three seconds of someone's audio", A0),
  match85: at("eighty-five percent match", A0),
  threeAgain: at("Three seconds", at("eighty-five percent match", A0)),
  voicemail: at("About as long as a voicemail greeting", A0),
  family: at("That's why some scams now use a family member's voice", A0),
  crying: at("crying for help on the phone", A0),
  alarm: at("to set off exactly the alarm", A0),
  end: endOf("the alarm we met in chapter two", A0),
};
const T = T9;
export const PART9_END = (T.end + at("And then there's one video call", A0)) / 2;

// ================================================================ A · shame (HQ)
const ShameSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const b1 = smooth(ramp(now, T.police21, T.police21 + 1.0));
  const b2 = smooth(ramp(now, T.fbi14, T.fbi14 + 1.0));
  const BAR = 560;
  return (
    <g>
      <Bg c="#140B22" />
      <Chip x={960} y={90} t="TRAP 2 · SHAME" p={pop(now, T.shame + 0.2)} size={46} color={PAL.paper} fill={PAL.coral} />
      <Ethan x={330} y={980} scale={1.4} expression="worried" leftArm={14} rightArm={14} />
      <g opacity={pop(now, T.aarp)}>
        <Txt x={1160} y={200} t="FRAUD VICTIMS WHO REPORTED IT (AARP SURVEY, 2025)" size={34} color={PAL.navy} />
        <path d={`M 760 ${880} L 1600 880`} {...O} strokeWidth={3} />
        {[
          { x: 960, k: b1, v: 21, label: "LOCAL POLICE", c: PAL.blue },
          { x: 1360, k: b2, v: 14, label: "FBI OR FTC", c: PAL.coral },
        ].map((b) => (
          <g key={b.label}>
            <rect x={b.x - 110} y={880 - BAR} width={220} height={BAR} rx={14} fill="#10162B" stroke="#171F3D" strokeWidth={2} strokeDasharray="10 8" />
            <rect x={b.x - 110} y={880 - BAR * (b.v / 100) * b.k} width={220} height={BAR * (b.v / 100) * b.k} rx={10} fill={b.c} {...O} strokeWidth={2.4} />
            <g opacity={b.k}>
              <Txt x={b.x} y={880 - BAR * (b.v / 100) - 24} t={`${b.v}%`} size={64} color={b.c} />
            </g>
            <Txt x={b.x} y={930} t={b.label} size={34} />
          </g>
        ))}
        <Txt x={1160} y={990} t="(100% = every victim)" size={26} color={NEON.text2} />
      </g>
    </g>
  );
};
const IcebergSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const below = smooth(ramp(now, T.ftc2024, T.ftc2024 + 1.4));
  return (
    <g>
      <Bg c="#0D1E28" />
      <rect x={-40} y={400} width={2000} height={720} fill="#246BFD" stroke="none" />
      <path d="M -40 400 Q 240 384 480 400 Q 720 416 960 400 Q 1200 384 1440 400 Q 1680 416 1960 400" fill="none" stroke="#0F222D" strokeWidth={6} />
      {/* tip */}
      <path d="M 840 400 L 920 250 L 990 300 L 1060 230 L 1110 400 Z" fill="#0B0E1C" {...O} strokeWidth={3} />
      <Chip x={1350} y={300} t="REPORTED" p={pop(now, T.tip)} size={40} color={PAL.navy} fill="#0B0E1C" />
      {/* base */}
      <g opacity={0.35 + 0.65 * below}>
        <path d="M 820 400 L 1130 400 L 1420 640 L 1340 900 L 960 1020 L 560 900 L 500 640 Z" fill="#0C1B24" fillOpacity={0.85} stroke="#0B0E1C" strokeWidth={4} />
      </g>
      <g opacity={below}>
        <Txt x={960} y={700} t="UP TO ≈ $196 BILLION" size={64} color={PAL.navy} />
        <Txt x={960} y={770} t="FTC estimate of the true cost · 2024" size={34} color={NEON.text2} />
      </g>
    </g>
  );
};

// ================================================================ B · skit 6 (full screen)
const Scribble: React.FC<{ readonly x: number; readonly y: number; readonly c?: string }> = ({ x, y, c = INK }) => (
  <path transform={`translate(${x} ${y})`} d="M -90 10 q 20 -40 34 0 t 30 -6 q 10 -30 24 4 q 14 30 30 -10 q 8 -20 22 8 l 40 -6" fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
);
const SkitNight: React.FC<{ readonly now: number }> = ({ now }) => {
  const compare = win(now, T.handwriting - 0.1, 1e9, 0.4, 0.4);
  return (
    <g>
      <Flat dusk>
        <PinkBrain x={420} y={900} scale={0.95} mood={now > T.payHim ? "smug" : now > T.amazing ? "happy" : "neutral"} leftArm={now > T.payHim && now < T.handwriting ? 150 : 30} rightArm={now > T.amazing && now < T.twelveMin + 1 ? 120 : 30} look={0.8} />
        <Ethan x={930} y={900} scale={1.35} facing={1} expression={now > T.lasso ? "worried" : "happy"} hold={<Phone x={0} y={0} s={1.2} glow />} />
      </Flat>
      <g transform="translate(540 0)">
        <BigPhone title="AGENT CYBER SHERLOCK" x={700}>
          <Bubble x={700} y={210} lines={["I found your money", "on the blockchain!"]} p={pop(now, T.sherlock + 0.3)} />
          <Bubble x={700} y={360} me lines={["Already?? It's been", "12 minutes!"]} p={pop(now, T.twelveMin + 0.3)} />
          <Bubble x={700} y={510} lines={["Lasso fee: $3,000.", "Then I pull it back."]} p={pop(now, T.lasso)} />
        </BigPhone>
      </g>
      {compare > 0.01 && (
        <g opacity={compare} transform="translate(420 260)">
          <rect x={-330} y={-150} width={660} height={300} rx={24} fill="#100B21" {...O} strokeWidth={3} />
          <Txt x={-160} y={-96} t="THE ROBBER" size={30} color={NEON.text2} />
          <Txt x={160} y={-96} t="“SHERLOCK”" size={30} color={NEON.text2} />
          <Scribble x={-160} y={10} c={PAL.navy} />
          <Scribble x={160} y={10} c={PAL.navy} />
          <Txt x={0} y={110} t="=" size={60} color={PAL.coral} />
        </g>
      )}
    </g>
  );
};

// ================================================================ C · the factory
const NightPhone: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#15367E" />
    {Array.from({ length: 40 }, (_, i) => (
      <circle key={i} cx={(i * 197) % 1920} cy={(i * 131) % 600} r={2 + (i % 3)} fill="#0B0E1C" opacity={0.5} stroke="none" />
    ))}
    <g transform="translate(-260 0)">
      <BigPhone title="NEW FRIEND" x={960}>
        <Bubble x={960} y={240} lines={["Good night,", "sleep well"]} p={pop(now, T.whoIs + 0.4)}>
          <Heart x={20} y={30} s={1.2} />
        </Bubble>
      </BigPhone>
    </g>
    <NumberCard x={1460} y={500} big="2:00 AM" line="WHO IS ON THE OTHER END?" p={pop(now, T.twoAm)} w={620} fill="#100B21" color={PAL.navy} />
  </g>
);
const HoodieSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const fade = smooth(ramp(now, T.different, T.different + 1.2));
  return (
    <g>
      <Bg c="#2A3357" />
      <g opacity={1 - fade * 0.7}>
        <rect x={760} y={120} width={400} height={110} rx={8} fill="#454F6C" {...O} strokeWidth={3} />
        <Caller x={760} y={960} scale={1.3} n={2} facing={1} expression="smug" leftArm={14} rightArm={40} />
        <rect x={900} y={700} width={420} height={24} rx={6} fill="#2A3266" {...O} strokeWidth={2} />
        <rect x={920} y={724} width={18} height={236} fill="#252C5B" {...O} strokeWidth={2} />
        <rect x={1282} y={724} width={18} height={236} fill="#252C5B" {...O} strokeWidth={2} />
        <rect x={1010} y={576} width={220} height={124} rx={10} fill="#262E4E" {...O} strokeWidth={2} />
        <rect x={1022} y={588} width={196} height={100} rx={6} fill="#0F222D" stroke="none" />
        <Chip x={960} y={330} t="ONE GUY IN A HOODIE?" p={pop(now, T.hoodie + 0.3)} size={44} color={PAL.navy} fill="#0B0E1C" />
      </g>
      <Stamp x={960} y={520} t="NOT QUITE" p={pop(now, T.different + 0.2)} size={60} color={PAL.coral} rot={-5} />
    </g>
  );
};
const CompoundFlow: React.FC<{ readonly now: number }> = ({ now }) => (
  <FlowSlide src="scam/flow/s09-compound.jpg" dim={0.1}>
    <Chip x={960} y={100} t="BIG COMPOUNDS · SOUTHEAST ASIA" p={pop(now, T.compounds + 0.3)} size={48} color={PAL.paper} fill={PAL.navy} />
  </FlowSlide>
);
const FarmPhotos: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#15367E" />
    <Chip x={960} y={80} t="OFFICE BLOCKS · OLD HOTELS · WALLS · GUARDS" p={pop(now, T.offices)} size={40} color={PAL.navy} fill="#0B0E1C" />
    <ArchiveFrame x={520} y={470} w={760} h={455} p={pop(now, T.offices - 0.2)} src="scam/archival/bamban-scam-farm.jpg" name="RAIDED 'SCAM FARM', BAMBAN, PHILIPPINES" credit="UNODC · CC BY 2.0" rot={-1.5} nameSize={26} />
    <ArchiveFrame x={1400} y={500} w={760} h={484} p={pop(now, T.offices + 0.6)} src="scam/archival/manila-scam-farm-3.jpg" name="INSIDE A RAIDED SCAM FARM, MANILA" credit="UNODC · CC BY 2.0" rot={1.5} nameSize={26} />
  </g>
);

/** Full screen in the dives: inside the compound. */
const CompoundRoom: React.FC<{ readonly now: number; readonly story?: boolean }> = ({ now, story }) => {
  const ad = story ? win(now, T.lured, T.arrive + 0.2, 0.4, 0.4) : 0;
  const pass = story ? clamp01((now - T.passports) / 1.4) : 0;
  const locked = story ? pop(now, T.cantLeave) : 0;
  return (
    <g>
      <Compound>
        <Worker x={222} y={880} scale={1.0} n={0} expression="sad" sitting />
        <Worker x={692} y={880} scale={1.0} n={1} expression="worried" sitting />
        <Worker x={1162} y={880} scale={1.0} n={0} expression="sad" sitting />
        <Guard x={1700} y={880} scale={1.1} expression="neutral" />
        {locked > 0.01 && (
          <g transform={`translate(1470 500) scale(${Math.min(1.04, locked)})`}>
            <rect x={-100} y={-34} width={200} height={68} rx={10} fill="#100B21" stroke={PAL.coral} strokeWidth={6} />
            <Txt x={0} y={14} t="LOCKED" size={40} color={PAL.coral} />
          </g>
        )}
      </Compound>
      {/* the job advert that lured them */}
      {ad > 0.01 && (
        <g opacity={ad} transform="translate(560 330)">
          <rect x={-300} y={-200} width={600} height={400} rx={30} fill="#262E4E" {...O} strokeWidth={3} />
          <rect x={-278} y={-178} width={556} height={356} rx={18} fill="#0B1421" stroke="none" />
          <rect x={-278} y={-178} width={556} height={70} rx={18} fill="#0E5A47" stroke="none" />
          <NeonLine d={rectPath(-300, -200, 600, 400, 30)} color={NEON.green} w={3} />
          <Txt x={0} y={-130} t="JOBS ABROAD!" size={38} color={NEON.white} />
          <Txt x={0} y={-40} t="Customer service" size={36} />
          <Txt x={0} y={20} t="IT work" size={36} />
          <Txt x={0} y={100} t="Good pay · free flight" size={34} color={PAL.blue} />
        </g>
      )}
      {/* a passport moves from the worker to the guard */}
      {pass > 0 && (
        <g transform={`translate(${lerp(740, 1640, smooth(pass))} ${lerp(560, 640, smooth(pass)) - Math.sin(pass * Math.PI) * 120})`} opacity={1 - clamp01((pass - 0.9) * 10)}>
          <rect x={-40} y={-54} width={80} height={108} rx={8} fill="#15367E" {...O} strokeWidth={2.4} />
          <circle cx={0} cy={-6} r={18} fill="none" stroke={PAL.mustard} strokeWidth={4} />
          <Txt x={0} y={40} t="PASSPORT" size={12} color={PAL.mustard} />
        </g>
      )}
    </g>
  );
};
const PrisonersSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <CompoundRoom now={now} />
    <Chip x={1200} y={330} t="MANY ARE PRISONERS THEMSELVES" p={pop(now, T.prisoners - 0.2)} size={40} color={PAL.paper} fill={PAL.coral} />
  </g>
);
const OhchrSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#0C1825" />
    <Chip x={960} y={70} t="UN HUMAN RIGHTS OFFICE · 2023" p={pop(now, T.un2023 + 0.2)} size={42} color={PAL.paper} fill={PAL.navy} />
    <ArchiveFrame x={470} y={360} w={600} h={390} p={pop(now, T.un2023)} src="scam/archival/un-geneva.jpg" name="PALACE OF NATIONS, GENEVA" credit="Vassil · CC0" rot={-1.5} nameSize={24} />
    <ArchiveFrame x={1450} y={360} w={600} h={416} p={pop(now, T.un2023 + 0.5)} src="scam/archival/un-geneva-council.jpg" name="UN COUNCIL CHAMBER, GENEVA" credit="Nacaru · CC BY-SA 4.0" rot={1.5} nameSize={24} />
    <NumberCard x={560} y={860} big="≥ 120,000" line="MYANMAR · MAY BE HELD" p={pop(now, T.myanmar + 0.3)} w={700} color={PAL.coral} />
    <NumberCard x={1360} y={860} big="≈ 100,000" line="CAMBODIA · MAY BE HELD" p={pop(now, T.cambodia + 0.3)} w={700} color={PAL.coral} />
  </g>
);
const LuredSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <CompoundRoom now={now} story />
    <Chip x={1200} y={130} t="LURED WITH FAKE JOB ADVERTS" p={life(now, T.lured + 0.3, T.passports - 0.2)} size={40} color={PAL.paper} fill={PAL.navy} />
    <Chip x={1200} y={130} t="PASSPORTS TAKEN · “YOU CAN'T LEAVE”" p={life(now, T.passports, T.report - 0.2)} size={40} color={PAL.paper} fill={PAL.coral} />
    <Chip x={1200} y={130} t="THE REPORT: THREATS · BEATINGS · TORTURE" p={pop(now, T.report)} size={38} color={PAL.paper} fill={PAL.navy} />
  </g>
);
const SplitSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <rect x={-40} y={-40} width={1000} height={1160} fill="#120C23" stroke="none" />
    <rect x={960} y={-40} width={1000} height={1160} fill="#11172D" stroke="none" />
    <path d="M 960 -40 L 960 1120" stroke={INK} strokeWidth={6} />
    <Ethan x={480} y={980} scale={1.5} expression="happy" hold={<Phone x={0} y={0} s={1.2} glow />} />
    <Speech x={480} y={250} lines={["Good morning,", "beautiful!"]} tx={480} ty={420} p={pop(now, T.charming + 0.3)} size={38} />
    {/* he reads from a script sheet, held by its sides below the chin */}
    <Worker
      x={1440}
      y={980}
      scale={1.5}
      n={1}
      expression="sad"
      holdSpan={62}
      hold={
        <g transform="translate(0 40)">
          <rect x={-66} y={-46} width={132} height={92} rx={6} fill="#0B0E1C" {...O} strokeWidth={2} />
          <Txt x={0} y={-20} t="SCRIPT" size={18} color={PAL.coral} />
          <path d="M -48 0 L 48 0 M -48 18 L 36 18 M -48 34 L 44 34" stroke="#3A4675" strokeWidth={5} strokeLinecap="round" />
        </g>
      }
    />
    <Chip x={960} y={90} t="A TRAFFICKING VICTIM TOO?" p={pop(now, T.trafficking)} size={44} color={PAL.paper} fill={PAL.navy} />
  </g>
);
const MachineSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const roll = smooth(clamp01((now - T.newMachine) / 2.2));
  return (
    <g>
      <Bg c="#11172D" />
      <rect x={-40} y={820} width={2000} height={300} fill="#8590B1" stroke="none" />
      <g transform={`translate(${lerp(2200, 1100, roll)} 820)`}>
        <rect x={-180} y={-380} width={360} height={340} rx={30} fill="#162A42" {...O} strokeWidth={3} />
        <rect x={-130} y={-330} width={260} height={150} rx={18} fill="#15367E" {...O} strokeWidth={2} />
        <circle cx={-50} cy={-255} r={20} fill="#00FFA3" stroke="none" />
        <circle cx={50} cy={-255} r={20} fill="#00FFA3" stroke="none" />
        <Txt x={0} y={-90} t="AI" size={80} color={PAL.navy} />
        <circle cx={-110} cy={-20} r={30} fill={INK} stroke="none" />
        <circle cx={110} cy={-20} r={30} fill={INK} stroke="none" />
      </g>
      <Worker x={420} y={880} scale={1.2} n={0} expression="worried" leftArm={14} rightArm={14} />
      <Chip x={960} y={150} t="A NEW MACHINE: ARTIFICIAL INTELLIGENCE" p={pop(now, T.ai)} size={44} color={PAL.paper} fill={PAL.navy} />
    </g>
  );
};
const UnodcSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const shops = Array.from({ length: 10 }, (_, i) => i);
  return (
    <g>
      <Bg c="#0D2026" />
      <Chip x={960} y={70} t="UN OFFICE ON DRUGS AND CRIME · OCTOBER 2024" p={pop(now, T.oct2024 + 0.2)} size={38} color={PAL.paper} fill={PAL.navy} />
      <ArchiveFrame x={470} y={400} w={620} h={410} p={pop(now, T.oct2024 + 0.4)} src="scam/archival/deepfake-ted2019.jpg" name="A DEEPFAKE DEMO ON STAGE, TED 2019" credit="Steve Jurvetson · CC BY 2.0" rot={-1.5} nameSize={24} />
      <NumberCard x={1400} y={360} big="+600%" line="DEEPFAKE MENTIONS · FEB–JUN 2024" p={pop(now, T.six00 - 0.1)} w={760} color={PAL.coral} />
      {pop(now, T.tenCo) > 0.01 &&
        shops.map((i) => {
          const p = pop(now, T.tenCo + i * 0.12);
          const x = 1060 + (i % 5) * 140;
          const y = 720 + Math.floor(i / 5) * 160;
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${Math.min(1.04, p)})`}>
              <rect x={-60} y={-50} width={120} height={110} rx={10} fill="#100B21" {...O} strokeWidth={2} />
              <path d="M -66 -50 L 66 -50 L 56 -20 L -56 -20 Z" fill={i % 2 ? PAL.coral : PAL.blue} {...O} strokeWidth={2} />
              <Txt x={0} y={30} t={i % 2 ? "VOICE" : "FACE"} size={24} />
            </g>
          );
        })}
      <Chip x={1400} y={1010} t="10+ COMPANIES SELLING DEEPFAKE TOOLS TO THESE GROUPS" p={pop(now, T.tenCo + 1.4)} size={28} />
    </g>
  );
};
const DiagramSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <PhotoSlide now={now} t0={T.voice} src="scam/archival/audio-deepfake-detection.png" name="HOW AUDIO-DEEPFAKE DETECTORS ARE TRAINED (DIAGRAM)" credit="Antonelse · CC BY-SA 4.0" bg="#0C1825" w={1300} h={367} cy={420} fit="meet">
    <Chip x={960} y={120} t="VOICE CLONING KEEPS GETTING EASIER" p={pop(now, T.voice + 0.3)} size={44} color={PAL.paper} fill={PAL.navy} />
  </PhotoSlide>
);
const Wave: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly c: string; readonly k?: number; readonly seed?: number }> = ({ x, y, w, c, k = 1, seed = 0 }) => (
  <g>
    {Array.from({ length: Math.floor(w / 14) }, (_, i) => {
      const h = (20 + 60 * Math.abs(Math.sin(i * 0.7 + seed) * Math.cos(i * 0.23 + seed))) * k;
      return <rect key={i} x={x + i * 14} y={y - h / 2} width={8} height={h} rx={4} fill={c} stroke="none" />;
    })}
  </g>
);
const CloneSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const k1 = pop(now, T.threeSec);
  const k2 = smooth(ramp(now, T.match85 - 0.6, T.match85 + 0.2));
  const vm = pop(now, T.voicemail);
  return (
    <g>
      <Bg c="#190B22" />
      <Chip x={960} y={90} t="McAFEE TEST · 2023" p={pop(now, T.mcafee + 0.2)} size={40} color={PAL.paper} fill={PAL.navy} />
      <g opacity={k1}>
        <rect x={140} y={300} width={460} height={200} rx={20} fill="#0B0E1C" {...O} strokeWidth={3} />
        <Wave x={170} y={400} w={400} c={PAL.blue} seed={1} />
        <Txt x={370} y={560} t="3 SECONDS OF A VOICE" size={34} />
      </g>
      <g opacity={k1}>
        <path d="M 620 400 L 760 400" stroke={PAL.orange} strokeWidth={10} strokeLinecap="round" />
        <rect x={780} y={290} width={360} height={220} rx={26} fill="#162A42" {...O} strokeWidth={3} />
        <Txt x={960} y={420} t="CLONE TOOL" size={40} color={PAL.navy} />
        <path d="M 1160 400 L 1300 400" stroke={PAL.orange} strokeWidth={10} strokeLinecap="round" />
      </g>
      <g opacity={k2}>
        <rect x={1320} y={300} width={460} height={200} rx={20} fill="#0B0E1C" {...O} strokeWidth={3} />
        <Wave x={1350} y={400} w={400} c={PAL.coral} seed={1.1} />
        <Txt x={1550} y={560} t="85% MATCH" size={40} color={PAL.coral} />
      </g>
      {vm > 0.01 && (
        <g transform={`translate(960 830) scale(${Math.min(1.03, vm)})`}>
          <rect x={-420} y={-110} width={840} height={220} rx={26} fill="#262E4E" {...O} strokeWidth={3} />
          <Txt x={0} y={-30} t="“Hi, you've reached Sarah…”" size={44} color={NEON.white} />
          <Txt x={0} y={50} t="a voicemail greeting ≈ 3 seconds" size={32} color={NEON.text2} />
        </g>
      )}
    </g>
  );
};
const FamilySlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const lever = smooth(ramp(now, T.alarm, T.alarm + 0.4));
  return (
    <g>
      <Bg c="#120C24" />
      <BigPhone title="UNKNOWN" x={300}>
        <Txt x={520} y={300} t="Incoming call" size={34} color={NEON.text2} />
        <circle cx={520} cy={470} r={90} fill="#0D1827" {...O} strokeWidth={2} />
        <Txt x={520} y={490} t="?" size={80} color="#7480A6" />
        <rect x={360} y={720} width={130} height={80} rx={40} fill={PAL.coral} stroke="none" />
        <rect x={550} y={720} width={130} height={80} rx={40} fill={PAL.teal} stroke="none" />
      </BigPhone>
      <Speech x={1000} y={300} lines={["(crying)", "Please, help me!"]} tx={800} ty={420} p={pop(now, T.crying)} size={40} />
      <Chip x={1080} y={520} t="A FAMILY MEMBER'S VOICE — CLONED" p={pop(now, T.family + 0.4)} size={34} color={PAL.paper} fill={PAL.navy} />
      {/* the FEAR lever from chapter two */}
      <g transform="translate(1500 760)" opacity={pop(now, T.alarm - 0.3)}>
        <rect x={-150} y={0} width={300} height={70} rx={14} fill="#7480A6" {...O} strokeWidth={3} />
        <g transform={`rotate(${lerp(-40, 40, lever)})`}>
          <path d="M 0 10 L 0 -200" stroke={INK} strokeWidth={14} strokeLinecap="round" />
          <circle cx={0} cy={-210} r={34} fill={PAL.coral} {...O} strokeWidth={3} />
        </g>
        <Txt x={0} y={50} t="FEAR" size={36} />
      </g>
      <PinkBrain x={1760} y={1000} scale={0.6} mood={lever > 0.5 ? "panic" : "worried"} leftArm={30} rightArm={lever > 0.5 ? 150 : 30} sweat={lever > 0.5} />
    </g>
  );
};

// ================================================================ scenes
const FILL_SK = { at: T.skit - 0.75, dur: 0.5 };
const REV_SK = { at: FILL_SK.at + FILL_SK.dur, dur: 0.6 };
const FILL_HQ = { at: T.followed - 0.7, dur: 0.5 };
const REV_HQ = { at: FILL_HQ.at + FILL_HQ.dur, dur: 0.6 };

const SLIDES_A: readonly Slide[] = [
  { at: -1e9, C: SLIDES_P8[SLIDES_P8.length - 1].C },
  { at: T.shame + 0.5, C: ShameSlide }, // fade starts after PART8_END (seamless join)
  { at: T.tip - 0.2, C: IcebergSlide },
];
// ---- shooting stars (v2 round 3 rules): HQ screen → the lamp in skit 6 → HQ screen / binder / screen between the dives.
export const P9A_STARS = sparkPlan([[PART8_END, FILL_SK.at, "hqscreen"]]);
export const P9B_STARS = sparkPlan([[REV_SK.at + REV_SK.dur, FILL_HQ.at, "lamp"]]);

const SceneA: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hq = (
    <HQStage now={now} keys={[WIDE]} slides={SLIDES_A}>
      <Binder x={BINDER.x} y={BINDER.y} s={BINDER.s} tab={6} lit={0.5 + 0.5 * Math.sin(now * 5)} />
      <HostLive now={now} x={SPOT.screen} y={HQ_FEET} scale={0.7} facing={1} mood="worried" pose="free" pointer="point" rightArm={105} leftArm={18} />
    </HQStage>
  );
  return (
    <AbsoluteFill style={{ background: "#1A1134" }}>
      <SparkPlan now={now} wins={P9A_STARS}>
        <Svg>{now < FILL_SK.at ? hq : <MatchFill now={now} start={FILL_SK.at} dur={FILL_SK.dur} x={960} y={500} r0={30} color={PAL.coral} from={hq} />}</Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};
const SceneB: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const skit = <SkitNight now={now} />;
  let body: React.ReactNode;
  if (now < REV_SK.at + REV_SK.dur) body = <MatchFill now={now} start={REV_SK.at} dur={REV_SK.dur} x={760} y={560} r0={30} color={PAL.coral} mode="reveal" to={skit} />;
  else if (now < FILL_HQ.at) body = skit;
  else body = <MatchFill now={now} start={FILL_HQ.at} dur={FILL_HQ.dur} x={1460} y={540} r0={30} color={PAL.coral} from={skit} />;
  return (
    <AbsoluteFill style={{ background: "#101A2F" }}>
      <SparkPlan now={now} wins={P9B_STARS}>
        <Svg>
          {body}
          <EraBadge text="SKIT · AGENT CYBER SHERLOCK" pop={win(now, T.skit - 0.1, T.lasso, 0.4, 0.4)} />
        </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

const TO_DESK = { a: T.darkest - 0.2, b: T.darkest + 1.2 };
const BACK = { a: T.hoodie - 1.2, b: T.hoodie + 0.2 };
const HQ_KEYS: readonly CamKey[] = [
  [REV_HQ.at, WIDE[1], WIDE[2], WIDE[3]],
  [TO_DESK.a, WIDE[1], WIDE[2], WIDE[3]],
  [TO_DESK.b, DESK[1], DESK[2], DESK[3]],
  [BACK.a, DESK[1], DESK[2], DESK[3]],
  [BACK.b, WIDE[1], WIDE[2], WIDE[3]],
];
const DIVES_C: readonly Dive[] = [
  { in: T.prisonersLine - 0.3, out: T.un2023 - 0.4 },
  { in: T.lured - 0.3, out: T.newMachine - 0.3 },
];
const SLIDES_C: readonly Slide[] = [
  { at: -1e9, C: NightPhone },
  { at: T.hoodie - 0.2, C: HoodieSlide },
  { at: T.compounds - 0.1, C: CompoundFlow },
  { at: T.offices - 0.3, C: FarmPhotos },
  { at: T.prisonersLine - 0.75, C: PrisonersSlide },
  { at: T.un2023 + 0.9, C: OhchrSlide },
  { at: T.lured - 0.75, C: LuredSlide },
  { at: T.charming - 0.2, C: SplitSlide },
  { at: T.newMachine + 0.9, C: MachineSlide },
  { at: T.oct2024 - 0.1, C: UnodcSlide },
  { at: T.voice - 0.1, C: DiagramSlide },
  { at: T.mcafee - 0.1, C: CloneSlide },
  { at: T.family - 0.1, C: FamilySlide },
];
export const SLIDES_P9 = SLIDES_C;
export const P9C_STARS = sparkPlan([
  [REV_HQ.at + REV_HQ.dur, TO_DESK.a, "hqscreen"],
  [TO_DESK.b, BACK.a, "binder"],
  [BACK.b, DIVES_C[0].in, "hqscreen"],
  [DIVES_C[0].out + DD, DIVES_C[1].in, "hqscreen"],
  [DIVES_C[1].out + DD, PART9_END, "hqscreen"],
]);
const SceneC: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const toDesk = smooth(ramp(now, TO_DESK.a, TO_DESK.b));
  const back = smooth(ramp(now, BACK.a, BACK.b));
  const tr = toDesk * (1 - back);
  const hx = lerp(SPOT.screen, SPOT.desk, tr);
  const walking = (now > TO_DESK.a && now < TO_DESK.b) || (now > BACK.a && now < BACK.b);
  const tab7 = now > TO_DESK.b - 0.4;
  const hq = (
    <HQStage now={now} keys={HQ_KEYS} slides={SLIDES_C} dives={DIVES_C}>
      <Binder x={BINDER.x} y={BINDER.y} s={BINDER.s} tab={tab7 ? 7 : 6} lit={tab7 ? 0.5 + 0.5 * Math.sin(now * 5) : 0.5} />
      <Chip x={BINDER.x} y={300} t="THE FACTORY BEHIND THE PHONE" p={pop(now, TO_DESK.b - 0.2) * (1 - smooth(ramp(now, BACK.a, BACK.a + 0.4)))} size={44} color={PAL.paper} fill={PAL.coral} />
      <HostLive
        now={now}
        x={hx}
        y={HQ_FEET}
        scale={0.7}
        facing={walking ? (now < TO_DESK.b ? -1 : 1) : tr > 0.5 ? -1 : 1}
        mood={now > T.newMachine ? "thinking" : "worried"}
        pose="free"
        pointer="point"
        rightArm={105}
        leftArm={18}
      />
    </HQStage>
  );
  let body: React.ReactNode = hq;
  if (now < REV_HQ.at + REV_HQ.dur) {
    const b = screenPos(HQ_KEYS, now, 2390, 440, 3200);
    body = <MatchFill now={now} start={REV_HQ.at} dur={REV_HQ.dur} x={b.x} y={b.y} r0={30} color={PAL.coral} mode="reveal" to={hq} />;
  }
  return (
    <AbsoluteFill style={{ background: "#1A1134" }}>
      <SparkPlan now={now} wins={P9C_STARS}>
        <Svg>
          {body}
          <EraBadge text="PAGE SEVEN · THE FACTORY BEHIND THE PHONE" pop={win(now, TO_DESK.b - 0.4, T.different, 0.4, 0.4)} />
        </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

export const CH7_SCENES: SceneDef[] = [
  { from: PART8_END, to: REV_SK.at, C: SceneA },
  { from: REV_SK.at, to: REV_HQ.at, C: SceneB },
  { from: REV_HQ.at, to: PART9_END, C: SceneC },
];

export const CH7_SFX: SfxCue[] = [
  { at: T.shame + 0.1, name: "swipe" },
  { at: T.shame + 0.2, name: "pop" },
  { at: T.aarp, name: "pop-small" },
  { at: T.police21, name: "pop-small" },
  { at: T.fbi14, name: "pop-small" },
  { at: T.tip - 0.2, name: "swipe" },
  { at: T.tip, name: "pop" },
  { at: T.ftc2024, name: "whoosh-soft" },
  { at: FILL_SK.at, name: "whoosh" },
  { at: T.sherlock + 0.3, name: "pop-small" },
  { at: T.twelveMin + 0.3, name: "pop-small" },
  { at: T.lasso, name: "pop-small" },
  { at: T.payHim, name: "pop" },
  { at: T.handwriting - 0.1, name: "marker" },
  { at: FILL_HQ.at, name: "whoosh" },
  { at: T.whoIs + 0.4, name: "pop-small" },
  { at: T.twoAm, name: "clock-tick" },
  { at: TO_DESK.a, name: "whoosh-soft" },
  { at: TO_DESK.b - 0.2, name: "pop" },
  { at: BACK.a, name: "whoosh-soft" },
  { at: T.hoodie + 0.3, name: "pop-small" },
  { at: T.different + 0.2, name: "slam" },
  { at: T.compounds - 0.1, name: "swipe" },
  { at: T.offices - 0.2, name: "camera-shutter" },
  { at: T.offices + 0.6, name: "camera-shutter" },
  { at: DIVES_C[0].in, name: "whoosh" },
  { at: T.prisoners - 0.2, name: "pop" },
  { at: DIVES_C[0].out, name: "whoosh-soft" },
  { at: T.un2023, name: "camera-shutter" },
  { at: T.un2023 + 0.5, name: "camera-shutter" },
  { at: T.myanmar + 0.3, name: "pop" },
  { at: T.cambodia + 0.3, name: "pop" },
  { at: DIVES_C[1].in, name: "whoosh" },
  { at: T.lured + 0.3, name: "pop-small" },
  { at: T.passports, name: "swipe" },
  { at: T.cantLeave, name: "stone-grind" },
  { at: T.report, name: "pop-small" },
  { at: T.charming - 0.2, name: "swipe" },
  { at: T.trafficking, name: "pop" },
  { at: DIVES_C[1].out, name: "whoosh-soft" },
  { at: T.newMachine + 0.9, name: "swipe" },
  { at: T.ai, name: "whoosh" },
  { at: T.oct2024 - 0.1, name: "swipe" },
  { at: T.oct2024 + 0.4, name: "camera-shutter" },
  { at: T.six00 - 0.1, name: "pop" },
  { at: T.tenCo, name: "pop-small" },
  { at: T.tenCo + 1.4, name: "pop-small" },
  { at: T.voice - 0.1, name: "swipe" },
  { at: T.mcafee - 0.1, name: "swipe" },
  { at: T.threeSec, name: "click" },
  { at: T.match85, name: "ding" },
  { at: T.voicemail, name: "pop" },
  { at: T.family - 0.1, name: "swipe" },
  { at: T.crying, name: "pop-small" },
  { at: T.alarm, name: "neuron-zap" },
];
