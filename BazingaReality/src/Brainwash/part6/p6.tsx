// Part 6 (15:40 "Then came part two" → 17:31, before "So far, every story has needed"):
//  1 part two: psychic driving — the Flow tape image → a reel, a loop, 16 HOURS / DAY
//  2 the football helmet with speakers; YOU ARE CALM on a loop      3 1957: CIA money through the "Society" front
//  4 Skit 3 (day nine, "you are calm", unplug it)                     5 so did it work? the wipe, yes (door 2 glows)
//  6 the rewrite, no: a hand tries to draw a new face; the chalk crumbles
//  7 1973: Helms (real photo first) → the files go into a shredder    8 1975: the hearings; what happened to Frank Olson
//  9 1977: a forgotten box of financial records → a real declassified page
// 10 1988: the US settlement with nine patients; Canada pays dozens more
// 11 the lesson: you can't force a new mind in — doors 3 and 4 glow
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, Ethan, Hand, NameTag, PAL, Person, Toon } from "../lib/cast";
import { Cam04, Chair, DoorRoom, FEET, ReelToReel, SkitSet, Stage04, Ward } from "../lib/places";
import { Calendar, Microphone } from "../lib/props";
import { SkitBubbles, skit } from "../lib/skit";
import { ArchivePhoto, EraBadge, GOLD, HandCaption, PersonIntro, SvgImg, Txt } from "../lib/ui";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const prog = (now: number, t0: number, t1: number) => (now - t0) / (t1 - t0);
const Svg: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    {children}
  </svg>
);
const Chip: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly size?: number; readonly fill?: string; readonly hide?: number }> = ({ x, y, t, p, size = 40, fill = PAL.paper, hide = 1 }) =>
  p > 0.01 && hide > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${p})`} opacity={hide}>
      <rect x={-t.length * size * 0.32 - 30} y={-size * 0.95} width={t.length * size * 0.64 + 60} height={size * 1.75} rx={18} fill={fill} {...O} strokeWidth={3} />
      <Txt x={0} y={size * 0.33} t={t} size={size} />
    </g>
  ) : null;

const P6 = at("Then came part two");
const a = (phrase: string) => at(phrase, P6);
const e = (phrase: string) => endOf(phrase, P6);
const SK = skit(3);
const T = {
  start: P6,
  psychic: a("Psychic driving"),
  heard: a("Patients heard the same"),
  sixteen: a("sixteen hours a day"),
  weeks: a("sometimes for weeks"),
  helmets: a("Some wore football helmets"),
  getAway: a("couldn't get away from the voice"),
  getAwayEnd: e("couldn't get away from the voice"),
  money: a("From 1957, part of the money"),
  front: a("through a front called"),
  society: a("the Society for the Investigation"),
  skit: SK.start,
  skitEnd: SK.end,
  work: a("So did it work"),
  wipeYes: a("The wipe, yes"),
  destroy: a("Cameron could destroy memories"),
  destroyEnd: e("Cameron could destroy memories"),
  rewriteNo: a("The rewrite, no"),
  erasing: a("Erasing a mind turned out"),
  writing: a("Writing a new person"),
  writingEnd: e("into the empty space was not"),
  y1973: a("In 1973, with Watergate"),
  watergate: a("Watergate making headlines"),
  helms: a("Richard Helms"),
  destroyed: a("ordered most of the MKUltra files destroyed"),
  y1975: a("In 1975, government investigations"),
  open: a("brought the first pieces into the open"),
  olson: a("what had happened to Frank Olson"),
  y1977: a("Then, in 1977"),
  stored: a("stored somewhere else"),
  howWeKnow: a("That's how we know most of this"),
  y1988: a("In 1988, the US government settled"),
  nine: a("nine of Cameron's former patients"),
  canada: a("Canada later paid compensation"),
  lesson: a("Here's the lesson MKUltra"),
  force: a("You can't force a new mind"),
  forceEnd: e("You can't force a new mind into a person"),
  build: a("But you can get a person to build one"),
  buildEnd: e("build one themselves"),
  noLab: a("And you don't need a secret lab"),
  room: a("a room full of people"),
  wrongEnd: e("saying something obviously wrong"),
  end: a("So far, every story has needed"),
};
export const PART6_START = P6;
export const PART6_END = T.end;

// ---------- 1: psychic driving
const PHOTO_IN = () => T.psychic;
const PHOTO_OUT = () => T.psychic + 4.4;
const LoopArrow: React.FC<{ readonly x: number; readonly y: number; readonly now: number }> = ({ x, y, now }) => (
  <g transform={`translate(${x} ${y}) rotate(${now * 90})`} {...O}>
    <path d="M 0 -70 A 70 70 0 1 1 -67 20" fill="none" stroke={PAL.orange} strokeWidth={12} />
    <path d="M -67 20 L -88 -10 M -67 20 L -34 12" fill="none" stroke={PAL.orange} strokeWidth={12} />
  </g>
);
const DrivingScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  if (now >= PHOTO_IN() && now < PHOTO_OUT())
    return (
      <AbsoluteFill>
        <ArchivePhoto src="brainwash/flow/flow3-goggles-tape-CLEAN.png" p={prog(now, PHOTO_IN(), PHOTO_OUT())} from={{ z: 1.02, x: 0, y: 0 }} to={{ z: 1.16, x: -60, y: 10 }} caption="Illustration · AI image" />
        <Svg>
          <Chip x={960} y={150} t="PART TWO: PSYCHIC DRIVING" p={popAt(now, T.psychic)} size={44} fill={GOLD} />
        </Svg>
      </AbsoluteFill>
    );
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <Ward>
            <Toon body="dress" color="#7a6a9e" hair="bob" hairColor="#5a3a22" x={760} y={FEET} sitting expression="sad" leftArm={20} rightArm={20} />
          </Ward>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1950s · ALLAN MEMORIAL" />
        {now < T.psychic ? (
          <g>
            <Chip x={960} y={170} t="1. DEPATTERN ✓" p={1} size={40} />
            <Chip x={960} y={270} t="2. REWRITE" p={popAt(now, t0 + 0.4)} size={40} fill={GOLD} />
          </g>
        ) : (
          <g>
            <LoopArrow x={1510} y={380} now={now} />
            <g transform={`translate(1150 220) scale(${popAt(now, T.sixteen)})`}>
              <rect x={-190} y={-70} width={380} height={140} rx={20} fill={PAL.paper} {...O} strokeWidth={3} />
              <Txt x={0} y={-6} t="16 HOURS" size={56} color={PAL.coral} />
              <Txt x={0} y={44} t="A DAY" size={32} />
            </g>
            <Chip x={1150} y={360} t="FOR WEEKS" p={popAt(now, T.weeks)} size={36} />
          </g>
        )}
        <HandCaption now={now} text="the same short message" start={PHOTO_OUT()} end={PHOTO_OUT() + 1.2} hide={t1} x={960} y={1010} size={56} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 2: the helmet; YOU ARE CALM on a loop
const Ribbon: React.FC<{ readonly now: number; readonly y: number; readonly speed: number; readonly text: string }> = ({ now, y, speed, text }) => {
  const unit = text.length * 30;
  const off = (now * speed) % unit;
  return (
    <g>
      <rect x={0} y={y - 44} width={1920} height={70} fill={PAL.paper} {...O} opacity={0.92} />
      {[-1, 0, 1, 2, 3].map((k) => (
        <Txt key={k} x={k * unit - off + unit / 2} y={y} t={text} size={40} color={PAL.navy} />
      ))}
    </g>
  );
};
const HelmetScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Stage04>
        <Ward>
          <Ethan x={760} y={FEET} era="subject" sitting helmet expression="worried" leftArm={20} rightArm={20} />
        </Ward>
      </Stage04>
      <Svg>
        <Ribbon now={now} y={110} speed={120} text="YOU ARE CALM · YOU ARE CALM · " />
        <Chip x={1180} y={320} t="SPEAKERS BUILT IN" p={popAt(now, t0 + 0.8)} size={36} fill={GOLD} />
        <path d="M 980 330 L 830 410" stroke={INK} strokeWidth={4} opacity={popAt(now, t0 + 0.8)} />
        <HandCaption now={now} text="couldn't get away from the voice" start={T.getAway} end={T.getAwayEnd} x={960} y={1010} size={56} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 3: 1957, the money through a front
const FundingScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  const fly = ramp(now, T.front, t1 - 0.4);
  const ex = fly < 0.5 ? 420 + (900 - 420) * (fly / 0.5) : 900 + (1520 - 900) * ((fly - 0.5) / 0.5);
  const ey = 640 - Math.sin(fly * Math.PI * 2) * 50;
  return (
    <AbsoluteFill style={{ background: "#e6eef5" }}>
      <Svg>
        <rect x={0} y={780} width={1920} height={300} fill="#c9d6df" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        <EraBadge text="1957 · THE MONEY" />
        <g {...O}>
          <rect x={120} y={480} width={300} height={300} rx={10} fill="#3d405b" strokeWidth={3} />
          <Txt x={270} y={590} t="CIA" size={64} color={PAL.paper} />
        </g>
        <g {...O} opacity={ramp(now, T.front, T.front + 0.4)}>
          <rect x={720} y={420} width={360} height={360} rx={8} fill={PAL.paper} strokeWidth={3} />
          <rect x={790} y={500} width={220} height={280} fill={PAL.woodDark} />
          <rect x={600} y={240} width={600} height={150} rx={14} fill={PAL.paper} strokeWidth={3} />
        </g>
        {now >= T.front && (
          <g opacity={ramp(now, T.society, T.society + 0.5)}>
            <Txt x={900} y={292} t="SOCIETY FOR THE INVESTIGATION" size={28} />
            <Txt x={900} y={340} t="OF HUMAN ECOLOGY" size={34} color={PAL.coral} />
          </g>
        )}
        <g {...O}>
          <rect x={1380} y={420} width={420} height={360} fill="#c9b79a" strokeWidth={3} />
          <path d="M 1520 780 L 1520 600 Q 1590 540 1660 600 L 1660 780 Z" fill="#6d4a32" />
          <rect x={1400} y={450} width={380} height={56} rx={10} fill={PAL.paper} />
        </g>
        <Txt x={1590} y={488} t="ALLAN MEMORIAL" size={28} />
        {fly > 0.01 && fly < 1 && (
          <g transform={`translate(${ex} ${ey})`} opacity={fly > 0.44 && fly < 0.56 ? 0 : 1} {...O}>
            <rect x={-46} y={-30} width={92} height={60} rx={6} fill="#f2e6c4" />
            <path d="M -46 -30 L 0 6 L 46 -30" fill="none" strokeWidth={1.8} />
            <Txt x={0} y={20} t="$" size={26} color={PAL.sage} />
          </g>
        )}
        <Chip x={960} y={960} t="A FRONT" p={popAt(now, T.front + 0.2)} size={42} fill={GOLD} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 4: Skit 3
const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const unplug = SK.lines[4]?.start ?? SK.end;
  const pulled = ramp(now, unplug + 0.3, unplug + 0.7);
  const ex = 600;
  const bx = 1250;
  return (
    <AbsoluteFill>
      <Stage04>
        <SkitSet>
          <Chair x={ex} facing={1} c="#9aa3ad" />
          <Ethan x={ex} y={FEET} era="subject" sitting helmet expression={now >= unplug + 0.7 ? "blissful" : now >= (SK.lines[2]?.start ?? 0) ? "worried" : "neutral"} leftArm={20} rightArm={20} />
          <g {...O}>
            <rect x={1540} y={640} width={260} height={20} rx={4} fill="#b8bec7" />
            <path d="M 1560 660 L 1560 880 M 1780 660 L 1780 880" strokeWidth={6} />
          </g>
          <ReelToReel x={1670} y={640} s={0.95} spin={pulled < 1} />
          <Brain x={bx} y={FEET} scale={1.0} mood={now >= unplug + 0.7 ? "happy" : now >= (SK.lines[2]?.start ?? 0) ? "scared" : "neutral"} leftArm={30} rightArm={120} />
          {/* the cable: reel → plug in the Brain's hand */}
          <path d={pulled < 1 ? "M 1580 610 Q 1520 560 1452 676" : `M 1452 676 Q ${1480 + 20 * pulled} 760 1520 ${760 + 30 * pulled}`} stroke="#3d405b" strokeWidth={5} fill="none" />
          <g transform="translate(1440 682) rotate(-30)" {...O}>
            <rect x={-26} y={-18} width={52} height={36} rx={6} fill="#5c6672" />
            <path d="M -38 -8 L -26 -8 M -38 8 L -26 8" strokeWidth={4} />
          </g>
        </SkitSet>
      </Stage04>
      <Svg>
        <Calendar x={140} y={220} top="PSYCHIC DRIVING" big="DAY 9" s={0.7} />
        <SkitBubbles
          now={now}
          lines={SK.lines}
          pos={{
            ETHAN: { x: 560, y: 210, tx: ex, ty: 420, w: 640 },
            BRAIN: { x: 1260, y: 200, tx: bx, ty: 560, w: 820 },
          }}
        />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 5: the wipe, yes
const WipeYesScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Stage04>
        <DoorRoom lit={[0.15, ramp(now, T.wipeYes, T.wipeYes + 0.5), 0.15, 0.15]}>
          <Brain x={1640} y={985} scale={0.8} mood={now >= T.wipeYes ? "worried" : "neutral"} />
        </DoorRoom>
      </Stage04>
      <Svg>
        <HandCaption now={now} text="so did it work?" start={t0 + 0.1} end={t0 + 1} hide={T.wipeYes} x={960} y={140} size={60} light={false} />
        <HandCaption now={now} text="Cameron could destroy memories" start={T.destroy} end={T.destroyEnd} x={960} y={140} size={60} light={false} />
        <Chip x={720} y={250} t="WIPE: YES" p={popAt(now, T.wipeYes)} size={40} fill={GOLD} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 6: the rewrite, no — the chalk crumbles
const RewriteNoScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const draw = ramp(now, T.writing, T.writing + 1.6);
  const crumble = ramp(now, T.writing + 1.6, T.writing + 2.4);
  const hx = 820 + draw * 260;
  const hy = 520 + Math.sin(draw * Math.PI * 3) * 40;
  return (
    <AbsoluteFill style={{ background: "#e9e2d2" }}>
      <Svg>
        <rect x={360} y={180} width={1200} height={680} rx={14} fill="#2f4a3a" {...O} strokeWidth={6} />
        <Chip x={960} y={120} t="REWRITE: NO" p={popAt(now, T.rewriteNo)} size={40} fill={PAL.coral} />
        {/* eraser smudges: a mind wiped clean */}
        {[0, 1, 2].map((k) => (
          <path key={k} d={`M ${520 + k * 60} ${300 + k * 170} q 220 -60 440 0 t 440 0`} stroke="#5d7a68" strokeWidth={70} strokeLinecap="round" fill="none" opacity={0.5} />
        ))}
        <Chip x={960} y={520} t="WIPED" p={popAt(now, T.erasing)} size={48} hide={1 - ramp(now, T.writing - 0.4, T.writing)} />
        {/* a face half-drawn, then nothing */}
        {draw > 0.01 && (
          <g opacity={1 - crumble * 0.7}>
            <circle cx={960} cy={520} r={180} fill="none" stroke="#f3f0e6" strokeWidth={8} strokeDasharray={`${draw * 1131} 1131`} />
            {draw > 0.5 && <circle cx={900} cy={480} r={14} fill="#f3f0e6" stroke="none" />}
          </g>
        )}
        {/* the hand with the chalk */}
        {now >= T.writing && (
          <g>
            <path d={`M ${hx + 30} ${hy + 20} L ${hx + 420} ${hy + 520}`} stroke={INK} strokeWidth={40} strokeLinecap="round" />
            <path d={`M ${hx + 30} ${hy + 20} L ${hx + 420} ${hy + 520}`} stroke={PAL.blue} strokeWidth={34} strokeLinecap="round" />
            <Hand x={hx + 30} y={hy + 20} dir={-140} side={1} k={2} sw={2.2} fill={PAL.paper} />
            {crumble < 1 && <rect x={hx - 10} y={hy - 8} width={36} height={16} rx={4} fill="#f3f0e6" {...O} transform={`rotate(-40 ${hx} ${hy})`} />}
            {crumble > 0 &&
              [0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={hx + (k - 2.5) * 12} cy={hy + crumble * (120 + k * 30)} r={6} fill="#f3f0e6" {...O} strokeWidth={1.2} opacity={1 - crumble * 0.5} />)}
          </g>
        )}
        <HandCaption now={now} text="erasing a mind: possible" start={T.erasing} end={T.erasing + 1.4} hide={T.writing} x={960} y={980} size={56} />
        <HandCaption now={now} text="writing a new person… was not" start={T.writing} end={T.writingEnd} x={960} y={980} size={56} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 7: 1973 — Helms orders the files destroyed
const Helms: React.FC<React.ComponentProps<typeof Toon>> = (p) => <Toon body="shirt" color="#2f3346" trousers="#2f3346" hair="short" hairColor="#1f1a17" {...p} />;
const ShredScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const feed = ramp(now, T.helms + 2.6, T.y1975 + 1.0);
  return (
    <AbsoluteFill style={{ background: "#dfe3ea" }}>
      <Svg>
        <rect x={0} y={780} width={1920} height={300} fill="#5c6672" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        <EraBadge text="1973 · CIA" />
        {/* a newspaper on the wall */}
        <g transform={`translate(1560 260) rotate(4) scale(${popAt(now, T.watergate)})`} {...O}>
          <rect x={-200} y={-120} width={400} height={240} fill={PAL.paper} strokeWidth={3} />
          <Txt x={0} y={-60} t="WATERGATE" size={50} />
          {[-10, 20, 50, 80].map((y) => (
            <path key={y} d={`M -170 ${y} L 170 ${y}`} stroke="#b8bec7" strokeWidth={6} />
          ))}
        </g>
        {/* the shredder */}
        <g {...O} strokeWidth={3}>
          <rect x={860} y={520} width={420} height={260} rx={14} fill="#9aa3ad" />
          <rect x={900} y={500} width={340} height={30} rx={8} fill="#3d405b" />
          <rect x={890} y={560} width={360} height={60} rx={8} fill="#c9ccd3" />
          <Txt x={1070} y={600} t="SHREDDER" size={30} />
        </g>
        {/* folders slide down into the slot; strips fall out below */}
        {[0, 1, 2, 3].map((k) => {
          const ph = Math.min(1, Math.max(0, feed * 4 - k));
          return ph > 0 && ph < 1 ? (
            <g key={k} transform={`translate(1070 ${380 + ph * 140})`} {...O}>
              <rect x={-130} y={-90} width={260} height={180 * (1 - ph * 0.8)} rx={6} fill="#e9d29a" strokeWidth={2.4} />
              <Txt x={0} y={-40} t="MKULTRA" size={34} color="#a03a2a" />
            </g>
          ) : null;
        })}
        {feed > 0.05 &&
          Array.from({ length: 12 }, (_, k) => (
            <path key={k} d={`M ${910 + k * 28} 780 l ${4 * Math.sin(now * 6 + k)} ${40 + ((now * 120 + k * 17) % 160)}`} stroke="#e9d29a" strokeWidth={8} />
          ))}
        <Helms x={500} y={FEET} expression="neutral" leftArm={20} rightArm={now >= T.destroyed ? 70 : 20} />
        {now >= T.helms + 2.6 && <NameTag x={500} y={300} name="Richard Helms" sub="CIA Director, 1966–1973" />}
        <PersonIntro now={now} at={T.helms} dur={2.4} src="brainwash/archival/person-helms.jpg" name="Richard Helms" sub="CIA Director, 1966–1973" credit="Richard M. Helms · CIA · public domain" />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 8: 1975 — the hearings
const HearingScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill style={{ background: "#e8e4da" }}>
      <Svg>
        <EraBadge text="1975 · WASHINGTON" />
        {/* the Capitol dome, behind */}
        <g {...O} opacity={0.5}>
          <path d="M 760 420 Q 760 220 960 200 Q 1160 220 1160 420 Z" fill={PAL.paper} strokeWidth={3} />
          <rect x={940} y={150} width={40} height={60} fill={PAL.paper} />
          <rect x={700} y={420} width={520} height={60} fill={PAL.paper} strokeWidth={3} />
        </g>
        {/* the hearing table */}
        <rect x={260} y={700} width={1400} height={60} rx={8} fill={PAL.woodDark} {...O} strokeWidth={3} />
        <rect x={300} y={760} width={1320} height={200} fill={PAL.wood} {...O} strokeWidth={3} />
        {[480, 760, 1160, 1440].map((x) => (
          <Microphone key={x} x={x} y={700} s={0.55} />
        ))}
        <g transform={`translate(960 640) scale(${popAt(now, T.open)})`} {...O}>
          <rect x={-170} y={-60} width={340} height={120} rx={10} fill="#e9d29a" strokeWidth={3} />
          <Txt x={0} y={-6} t="1975" size={40} />
          <Txt x={0} y={34} t="INVESTIGATIONS" size={28} />
        </g>
        {now >= T.olson && (
          <g transform={`translate(1500 360) rotate(3) scale(${popAt(now, T.olson)})`}>
            <rect x={-130} y={-160} width={260} height={320} rx={8} fill={PAL.paper} {...O} strokeWidth={3} />
            <SvgImg src="brainwash/archival/person-olson.jpg" x={-110} y={-140} w={220} h={230} />
            <Txt x={0} y={130} t="FRANK OLSON" size={30} />
          </g>
        )}
        <HandCaption now={now} text="the first pieces into the open" start={T.open} end={T.open + 1.6} x={700} y={1030} size={52} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 9: 1977 — a forgotten box → a real page
const BoxScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  const pageAt = T.stored + 1.4;
  if (now >= pageAt)
    return (
      <AbsoluteFill>
        <ArchivePhoto src="brainwash/archival/hook-mkultra-memo.gif" fit="contain" p={prog(now, pageAt, t1)} from={{ z: 1.02, x: 0, y: 0 }} to={{ z: 1.2, x: 0, y: 60 }} caption="A declassified MKUltra page · CIA · public domain" />
        <Svg>
          <HandCaption now={now} text="how we know most of this" start={T.howWeKnow} end={T.howWeKnow + 1.2} x={420} y={540} size={56} />
        </Svg>
      </AbsoluteFill>
    );
  const lid = ramp(now, T.stored, T.stored + 0.8);
  return (
    <AbsoluteFill style={{ background: "#d8cfc0" }}>
      <Svg>
        <EraBadge text="1977" />
        {/* archive shelves */}
        {[300, 520].map((y) => (
          <g key={y} {...O}>
            <rect x={120} y={y} width={1680} height={18} fill={PAL.woodDark} />
            {Array.from({ length: 8 }, (_, k) => (
              <rect key={k} x={170 + k * 205} y={y - 130} width={170} height={130} fill="#c9a46b" />
            ))}
          </g>
        ))}
        <rect x={0} y={800} width={1920} height={280} fill="#a9917a" stroke="none" />
        {/* the box on the floor, lid lifting, papers glowing */}
        <g transform="translate(960 800)" {...O} strokeWidth={3}>
          {lid > 0.2 && <ellipse cx={0} cy={-150} rx={260} ry={80} fill="#fff3c2" opacity={0.6 * lid} stroke="none" />}
          {lid > 0.2 &&
            [0, 1, 2].map((k) => <rect key={k} x={-150 + k * 20} y={-170 - lid * (40 + k * 18)} width={260} height={150} fill={PAL.paper} strokeWidth={2} />)}
          <rect x={-200} y={-160} width={400} height={160} fill="#c9a46b" />
          <g transform={`rotate(${-lid * 40} -210 -160)`}>
            <rect x={-210} y={-190} width={420} height={34} fill="#b08c55" />
          </g>
          <Txt x={0} y={-60} t="FINANCIAL RECORDS" size={28} />
        </g>
        <Chip x={960} y={140} t="THOUSANDS OF PAGES FOUND" p={popAt(now, T.y1977 + 1.2)} size={40} fill={GOLD} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 10: 1988 — the settlements
const UsFlag: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} {...O}>
    <path d="M 0 0 L 0 300" strokeWidth={6} />
    {Array.from({ length: 7 }, (_, k) => (
      <rect key={k} x={0} y={k * 24} width={240} height={12} fill="#c0392b" stroke="none" />
    ))}
    <rect x={0} y={0} width={240} height={156} fill="none" strokeWidth={2.4} />
    <rect x={0} y={0} width={104} height={84} fill="#2f4d8a" stroke="none" />
  </g>
);
const CanadaFlag: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} {...O}>
    <path d="M 0 0 L 0 300" strokeWidth={6} />
    <rect x={0} y={0} width={240} height={120} fill={PAL.paper} strokeWidth={2.4} />
    <rect x={0} y={0} width={60} height={120} fill="#d52b1e" stroke="none" />
    <rect x={180} y={0} width={60} height={120} fill="#d52b1e" stroke="none" />
    <path d="M 120 18 L 128 40 L 142 34 L 138 58 L 154 52 L 150 68 L 160 74 L 132 86 L 134 100 L 122 98 L 122 110 L 118 110 L 118 98 L 106 100 L 108 86 L 80 74 L 90 68 L 86 52 L 102 58 L 98 34 L 112 40 Z" fill="#d52b1e" stroke="none" />
    <rect x={0} y={0} width={240} height={120} fill="none" strokeWidth={2.4} />
  </g>
);
const SettleScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const tap = now >= T.y1988 + 0.6 && now < T.y1988 + 1.0 ? -20 : 0;
  return (
    <AbsoluteFill style={{ background: "#ece6da" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#b9a58a" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        <UsFlag x={200} y={180} />
        {now >= T.canada && <CanadaFlag x={1520} y={180} />}
        {Array.from({ length: 9 }, (_, k) => (
          <Person key={k} x={560 + k * 100} y={FEET} scale={0.8} n={k + 1} expression="neutral" leftArm={20} rightArm={20} opacity={ramp(now, T.nine + k * 0.08, T.nine + k * 0.08 + 0.3)} />
        ))}
      </Stage04>
      <Svg>
        <EraBadge text={now >= T.canada ? "LATER · CANADA" : "1988 · UNITED STATES"} />
        {/* the gavel */}
        <g transform={`translate(960 260) rotate(${tap})`} {...O} strokeWidth={3}>
          <rect x={-90} y={-36} width={180} height={72} rx={14} fill={PAL.woodDark} />
          <rect x={-14} y={36} width={28} height={150} rx={8} fill={PAL.wood} />
        </g>
        <rect x={860} y={420} width={200} height={30} rx={8} fill={PAL.woodDark} {...O} />
        <Chip x={960} y={1000} t="SETTLED WITH 9 PATIENTS" p={popAt(now, T.nine)} size={40} fill={GOLD} hide={now >= T.canada ? 0 : 1} />
        <Chip x={960} y={1000} t="CANADA: DOZENS MORE" p={popAt(now, T.canada + 0.3)} size={40} fill={GOLD} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 11: the lesson
const LessonScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const glow = ramp(now, T.build, T.build + 0.6);
  const tribe = ramp(now, T.room, T.room + 0.5);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <DoorRoom lit={[0.15, 0.3, Math.max(glow, tribe), glow * (1 - tribe * 0.5)]}>
            <Ethan x={1740} y={FEET + 70} era="today" facing={-1} expression={now >= T.build ? "happy" : "neutral"} leftArm={now >= T.build ? 60 : 20} rightArm={20} />
          </DoorRoom>
        </Cam04>
      </Stage04>
      <Svg>
        <HandCaption now={now} text="you can't force a new mind in" start={T.force} end={T.forceEnd} hide={T.build} x={900} y={140} size={58} light={false} />
        <HandCaption now={now} text="…they build it themselves" start={T.build} end={T.buildEnd} hide={T.room} x={900} y={140} size={58} light={false} />
        <HandCaption now={now} text="a room full of people" start={T.room} end={T.room + 1.2} x={900} y={140} size={58} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

export const P6_SCENES = [
  { from: T.start, to: T.helmets, C: DrivingScene },
  { from: T.helmets, to: T.money, C: HelmetScene },
  { from: T.money, to: T.skit, C: FundingScene },
  { from: T.skit, to: T.work, C: SkitScene },
  { from: T.work, to: T.rewriteNo, C: WipeYesScene },
  { from: T.rewriteNo, to: T.y1973, C: RewriteNoScene },
  { from: T.y1973, to: T.y1975 + 1.2, C: ShredScene },
  { from: T.y1975 + 1.2, to: T.y1977, C: HearingScene },
  { from: T.y1977, to: T.y1988, C: BoxScene },
  { from: T.y1988, to: T.lesson, C: SettleScene },
  { from: T.lesson, to: T.end, C: LessonScene },
];

export const P6_SFX: readonly SfxCue[] = [
  { at: T.start, name: "whoosh-soft" },
  { at: T.start + 0.4, name: "pop" },
  { at: PHOTO_IN(), name: "camera-shutter" },
  { at: PHOTO_OUT(), name: "whoosh-soft" },
  { at: T.sixteen, name: "clock-tick" },
  { at: T.weeks, name: "pop-small" },
  { at: T.helmets, name: "whoosh" },
  { at: T.helmets + 0.8, name: "pop" },
  { at: T.money, name: "whoosh-soft" },
  { at: T.front, name: "click" },
  { at: T.front + 0.2, name: "pop-small" },
  { at: T.front + 1.2, name: "swipe" },
  { at: T.skit, name: "whoosh" },
  { at: (SK.lines[4]?.start ?? T.skitEnd) + 0.4, name: "click" },
  { at: T.work, name: "whoosh-soft" },
  { at: T.wipeYes, name: "ding" },
  { at: T.rewriteNo, name: "whoosh-soft" },
  { at: T.writing, name: "marker" },
  { at: T.writing + 1.7, name: "crunch-synth" },
  { at: T.y1973, name: "whoosh" },
  { at: T.watergate, name: "pop" },
  { at: T.helms, name: "camera-shutter" },
  { at: T.helms + 2.6, name: "scrub" },
  { at: T.y1975 + 1.2, name: "whoosh-soft" },
  { at: T.open, name: "pop" },
  { at: T.olson, name: "pop-small" },
  { at: T.y1977, name: "whoosh-soft" },
  { at: T.y1977 + 1.2, name: "pop" },
  { at: T.stored, name: "swipe" },
  { at: T.stored + 1.4, name: "camera-shutter" },
  { at: T.y1988 + 0.6, name: "clank" },
  { at: T.nine, name: "pop-small" },
  { at: T.canada, name: "swipe" },
  { at: T.canada + 0.3, name: "ding" },
  { at: T.lesson, name: "whoosh-soft" },
  { at: T.build, name: "sparkle-twinkle" },
  { at: T.room, name: "pop" },
];
