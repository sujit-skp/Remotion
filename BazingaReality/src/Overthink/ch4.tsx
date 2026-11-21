// Story 12 · CHAPTER 4 — THE 2 AM BRAIN (1:55 AM), CH3_END → the end of skit 4.
//  A  BEDROOM, 1:55 AM (navy time-jump reveal): clock banner; phone glow; the sleep-math bubble (7 h → 6 h 58 → …) →
//     Harvey's insomnia loop on the wall above the bed (WORRY → AROUSAL → WATCHING FOR SLEEP → STILL AWAKE), the
//     checks (clock pulse, heart, ceiling) speed it up → the bubble swaps to "if I don't sleep, I'll ruin the meeting".
//  B  lilac MatchFill → LAB BAY 4: Scullin's sleep lab (Baylor, 2018, 57 people): two beds with sensor caps, a monitor;
//     two notepads (TO DO / DONE, 5:00) → the TO-DO sleeper drifts off first (Z's) + MORE SPECIFIC = FASTER → "one small
//     study" chip; the sticky plan from Ch 2 returns.
//  C  MatchFill → BEDROOM: three "Dear Dana…" drafts, each crossed out → SKIT 4 (Loop switches thoughts off; new ones pop).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { Bedroom } from "./ch2";
import { CH3_END } from "./ch3";
import { win } from "./lib/bits";
import { LoopBrain, PAL, Person } from "./lib/cast";
import { ClockBanner, Cycle, Src, Sticky, ease, lerp, pop } from "./lib/kit";
import { Monitor, O, Wave } from "./lib/places";
import { bounce, mkScene, skitWin } from "./lib/scene";
import { BAY, BAYS_W, FLAT, Glow, LabBays } from "./lib/sets";
import { MatchFill } from "./lib/transitions";
import { Txt } from "./lib/ui";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const A0 = CH3_END - 1;
export const T4 = {
  one55: at("One fifty-five AM", A0),
  checks: at("Noah checks the time", A0),
  works: at("he works out how much sleep", A0),
  every: at("Every overthinker knows this math", A0),
  never: at("It's never good news", A0),
  y2002: at("In 2002, psychologist Allison Harvey", A0),
  loop: at("described a loop", A0),
  starts: at("It starts with worry in bed", A0),
  raises: at("Worry raises arousal", A0),
  watching: at("starts watching itself", A0),
  clock: at("You check the clock", A0),
  heartbeat: at("You notice your heartbeat", A0),
  awake: at("You notice you're still awake", A0),
  newThing: at("something new to worry about", A0),
  insomnia: at("People with insomnia often describe", A0),
  moves: at("the worry moves on", A0),
  notSleeping: at("The worry about not sleeping", A0),
  result: at("Here's a result for anyone", A0),
  y2018: at("In 2018", A0),
  scullin: at("Michael Scullin", A0),
  fiftySeven: at("fifty-seven young adults", A0),
  before: at("Before lights out", A0),
  todo: at("a to-do list for the next few days", A0),
  done: at("tasks they had already finished", A0),
  faster: at("The to-do writers fell asleep faster", A0),
  specific: at("the more specific their lists", A0),
  small: at("It's one small study", A0),
  fits: at("it fits what Masicampo found", A0),
  holding: at("it can stop holding it", A0),
  ofCourse: at("Noah, of course, doesn't write a list", A0),
  three: at("three versions of a resignation letter", A0),
};
const SK4 = skitWin(4);

// ================================================================= A · bedroom 1:55
const BED_KEYS: readonly CamKey[] = [
  [0, 1.2, 2560, 520],
  [T4.y2002 - 0.3, 1.2, 2560, 520],
  [T4.y2002 + 1.0, 1.05, 2580, 470],
];
const LOOPC = { x: 2560, y: 290, r: 150 };
const BedA: React.FC<{ readonly now: number }> = ({ now }) => {
  const mins = Math.round(420 - ease(now, T4.works, T4.never + 0.8) * 24);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const math = win(now, T4.works - 0.2, T4.y2002 - 0.2);
  const cyc = ease(now, T4.starts - 0.3, T4.watching + 1.0) * (1 - ease(now, T4.result + 0.2, T4.result + 0.6));
  const speed = lerp(1.2, 4.5, ease(now, T4.clock, T4.newThing + 0.5));
  const swap = now > T4.moves;
  const bubble = win(now, T4.insomnia - 0.2, T4.result + 0.2);
  const glow = 0.5 + 0.2 * Math.sin(now * 2);
  const clockPulse = win(now, T4.clock, T4.clock + 1, 0.15, 0.4);
  return (
    <Bedroom now={now} keys={BED_KEYS} clock="1:55" tired={0.6}>
      <Glow x={FLAT.bed - 330} y={600} r={220} o={0.35 * glow} c="#d7eef0" />
      {clockPulse > 0.01 && <circle cx={FLAT.stand + 46} cy={905 - 290} r={60 + 20 * clockPulse} fill="none" stroke={PAL.mustard} strokeWidth={6} opacity={clockPulse} />}
      {math > 0.01 && (
        <g opacity={math}>
          <ellipse cx={FLAT.bed - 330} cy={440} rx={200} ry={90} fill={PAL.paper} {...O} />
          <Txt x={FLAT.bed - 330} y={460} t={`${h} h ${String(m).padStart(2, "0")} min…`} size={44} color={PAL.navy} />
        </g>
      )}
      {cyc > 0.01 && (
        <g opacity={Math.min(1, cyc * 1.5)}>
          <Cycle x={LOOPC.x} y={LOOPC.y} r={LOOPC.r} labels={["WORRY", "AROUSAL", "WATCHING FOR SLEEP", "STILL AWAKE"]} p={cyc} spin={now * speed} size={30} />
          <Src x={LOOPC.x + 400} y={LOOPC.y - 120} t="Harvey · 2002" p={pop(now, T4.loop)} size={26} />
        </g>
      )}
      {bubble > 0.01 && (
        <g opacity={bubble}>
          <ellipse cx={FLAT.bed + 250} cy={560} rx={swap ? 330 : 190} ry={70} fill={PAL.paper} {...O} />
          <Txt x={FLAT.bed + 250} y={575} t={swap ? "if I don't sleep, I'll ruin the meeting" : "the meeting…"} size={34} color={PAL.navy} font="cursive" />
        </g>
      )}
    </Bedroom>
  );
};
const BedAOverlay: React.FC<{ readonly now: number }> = ({ now }) => <ClockBanner now={now} at={T4.one55 - 0.1} out={T4.every + 0.8} time="1:55 AM" title="THE 2 AM BRAIN" h={1} m={55} />;

// ================================================================= B · bay 4: the sleep lab
const MF7 = { start: T4.result - 0.5, dur: 0.45 };
const LAB4_KEYS: readonly CamKey[] = [
  [0, 1.0, BAY(3), 540],
  [T4.faster - 0.3, 1.0, BAY(3), 540],
  [T4.faster + 0.8, 1.0, BAY(3), 540],
];
const SleeperBed: React.FC<{ readonly x: number; readonly asleep: number; readonly n: number; readonly pad: string; readonly padP: number; readonly label: string }> = ({ x, asleep, n, pad, padP, label }) => {
  const hx = x - 280;
  const y = 905 - 200;
  const fx = hx + 318 * 1.15;
  return (
    <g>
      <g {...O}>
        <rect x={x - 380} y={905 - 150} width={760} height={110} rx={10} fill={PAL.paper} />
        <rect x={x - 380} y={905 - 260} width={36} height={260} rx={8} fill="#8a96a8" />
        <rect x={x + 344} y={905 - 40} width={24} height={40} fill="#8a96a8" />
        <rect x={x - 360} y={905 - 196} width={140} height={44} rx={20} fill={PAL.paper} />
      </g>
      <g transform={`rotate(-90 ${fx} ${y})`}>
        <Person n={n} x={fx} y={y} scale={1.15} expression={asleep > 0.5 ? "asleep" : "neutral"} />
      </g>
      <g {...O}>
        <path d={`M ${hx + 70} ${y - 70} Q ${hx + 160} ${y - 84} ${fx + 30} ${y - 60} L ${fx + 40} ${y + 56} L ${hx + 70} ${y + 56} Z`} fill={n === 2 ? PAL.sage : PAL.sky} />
        {/* sensor cap wires */}
        <path d={`M ${hx} ${y - 40} Q ${hx - 60} ${y - 160} ${hx - 10} ${y - 260}`} fill="none" strokeWidth={3} />
        <circle cx={hx} cy={y - 44} r={8} fill={PAL.mustard} />
      </g>
      {padP > 0.01 && (
        <g transform={`translate(${x + 200} ${905 - 360}) scale(${Math.min(1, padP)})`}>
          <rect x={-90} y={-70} width={180} height={140} rx={8} fill={pad} {...O} />
          <Txt x={0} y={-24} t={label} size={30} color={PAL.navy} />
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M -60 ${4 + k * 22} L 60 ${4 + k * 22}`} stroke={PAL.navy} strokeWidth={3} opacity={0.6} />
          ))}
        </g>
      )}
      {asleep > 0.01 && (
        <g opacity={asleep}>
          {[0, 1, 2].map((k) => (
            <Txt key={k} x={hx + 60 + k * 40} y={y - 120 - k * 50} t="z" size={40 + k * 12} color={PAL.blue} />
          ))}
        </g>
      )}
    </g>
  );
};
const SleepLab: React.FC<{ readonly now: number }> = ({ now }) => {
  const timer = Math.max(0, 300 - Math.max(0, now - T4.before) * 60);
  return (
    <SafeShot now={now} keys={LAB4_KEYS} worldW={BAYS_W}>
      <LabBays walls={["#d5e8f7", "#fde2cf", "#dcf0dc", "#dcd8f2"]}>
        <SleeperBed x={BAY(3) - 380} asleep={ease(now, T4.faster, T4.faster + 0.8)} n={2} pad="#fff2a8" padP={pop(now, T4.todo)} label="TO DO" />
        <SleeperBed x={BAY(3) + 420} asleep={ease(now, T4.specific + 1.0, T4.small)} n={5} pad="#dfe8f5" padP={pop(now, T4.done)} label="DONE" />
        <Monitor x={BAY(3) + 20} y={905 - 330} w={260} h={140}>
          <Wave w={260} h={140} waves={now > T4.faster ? 3 : 9} amp={0.3} phase={now * 3} />
        </Monitor>
        <g>
          <rect x={BAY(3) - 120} y={120} width={240} height={90} rx={14} fill={PAL.navy} {...O} />
          <Txt x={BAY(3)} y={182} t={`${Math.floor(timer / 60)}:${String(Math.floor(timer % 60)).padStart(2, "0")}`} size={50} color="#ffb35e" />
        </g>
        {pop(now, T4.specific) > 0.01 && (
          <g transform={`translate(${BAY(3) - 380} 300) scale(${Math.min(1.1, pop(now, T4.specific))})`}>
            <rect x={-250} y={-36} width={500} height={64} rx={14} fill={PAL.paper} {...O} />
            <Txt x={0} y={9} t="MORE SPECIFIC = FASTER" size={32} color={PAL.blue} />
          </g>
        )}
        <Src x={BAY(3) + 420} y={300} t="Scullin et al. · Baylor · 2018 · 57 people" p={pop(now, T4.scullin) * (1 - ease(now, T4.small - 0.2, T4.small + 0.2))} size={26} />
        {pop(now, T4.small) > 0.01 && (
          <g transform={`translate(${BAY(3) + 420} 300) scale(${Math.min(1.1, pop(now, T4.small))})`}>
            <rect x={-270} y={-36} width={540} height={64} rx={14} fill="#fde2cf" {...O} />
            <Txt x={0} y={9} t="one small study · healthy sleepers" size={30} color={PAL.navy} />
          </g>
        )}
        <Sticky x={BAY(3) - 760} y={360} lines={["WED 9 AM:", "call the bank"]} p={pop(now, T4.fits)} rot={-3} w={260} size={28} />
      </LabBays>
    </SafeShot>
  );
};

// ================================================================= C · bedroom: three drafts → skit 4
const MF8 = { start: T4.ofCourse - 0.5, dur: 0.45 };
const BEDC_KEYS: readonly CamKey[] = [[0, 1.3, 2560, 520]];
const THOUGHTS = ["the meeting", "the email", "her face", "Friday", "the deadline", "my tone", "the project", "that look"];
const BedC: React.FC<{ readonly now: number }> = ({ now }) => {
  const drafts = [0, 1, 2].map((k) => ({ p: pop(now, T4.three + k * 0.7), x: 2180 + k * 260, cross: ease(now, T4.three + k * 0.7 + 0.5, T4.three + k * 0.7 + 0.8) }));
  const draftsOut = 1 - ease(now, SK4.start - 0.3, SK4.start + 0.2);
  // skit: thoughts switch off one by one, new ones pop
  const inSkit = now > SK4.start - 0.2;
  const tk = Math.max(0, Math.floor((now - SK4.start - 5.5) / 1.1));
  return (
    <Bedroom now={now} keys={BEDC_KEYS} clock="2:04" tired={0.7} expression="worried">
      {draftsOut > 0.01 &&
        drafts.map((d, k) =>
          d.p > 0.01 ? (
            <g key={k} opacity={draftsOut} transform={`translate(${d.x} ${300 - (k % 2) * 30}) scale(${Math.min(1, d.p)}) rotate(${k * 3 - 3})`}>
              <rect x={-110} y={-80} width={220} height={160} fill={PAL.paper} {...O} />
              <Txt x={0} y={-30} t="Dear Dana," size={30} color={PAL.navy} font="cursive" />
              {[0, 1, 2].map((r) => (
                <path key={r} d={`M -80 ${r * 22} L 80 ${r * 22}`} stroke={PAL.navy} strokeWidth={3} opacity={0.5} />
              ))}
              {d.cross > 0.01 && <path d={`M -100 -70 L ${-100 + 200 * d.cross} ${-70 + 140 * d.cross}`} stroke={PAL.coral} strokeWidth={8} strokeLinecap="round" />}
            </g>
          ) : null,
        )}
      {inSkit &&
        THOUGHTS.map((t, k) => {
          const born = SK4.start + 5.2 + k * 0.9;
          const off = SK4.start + 6.0 + k * 1.1;
          const o = win(now, born, off, 0.2, 0.25);
          if (o <= 0.01 || k > tk + 2) return null;
          const x = 2120 + (k % 4) * 230;
          const y = 260 + Math.floor(k / 4) * 110;
          return (
            <g key={t} opacity={o}>
              <rect x={x - t.length * 9 - 24} y={y - 32} width={t.length * 18 + 48} height={54} rx={24} fill={PAL.paper} {...O} />
              <Txt x={x} y={y + 8} t={t} size={28} color={PAL.navy} font="cursive" />
            </g>
          );
        })}
      {inSkit && <LoopBrain x={FLAT.bed + 330} y={905 - 150 + bounce("BRAIN", now)} scale={0.45} mood={now > SK4.end - 1 ? "happy" : "neutral"} leftArm={40} rightArm={80 + 30 * Math.abs(Math.sin(now * 4))} />}
    </Bedroom>
  );
};

const Ch4Body: React.FC<{ readonly now: number }> = ({ now }) => {
  const bedA = (
    <g>
      <BedA now={now} />
      <BedAOverlay now={now} />
    </g>
  );
  if (now < CH3_END + 0.45) return <MatchFill now={now} start={CH3_END} dur={0.45} x={960} y={480} color={PAL.navy} mode="reveal" to={bedA} />;
  if (now < MF7.start) return bedA;
  if (now < MF7.start + MF7.dur) return <MatchFill now={now} start={MF7.start} dur={MF7.dur} x={960} y={300} color="#dcd8f2" mode="fill" from={<BedA now={now} />} />;
  if (now < MF7.start + 2 * MF7.dur) return <MatchFill now={now} start={MF7.start + MF7.dur} dur={MF7.dur} x={960} y={540} color="#dcd8f2" mode="reveal" to={<SleepLab now={now} />} />;
  if (now < MF8.start) return <SleepLab now={now} />;
  if (now < MF8.start + MF8.dur) return <MatchFill now={now} start={MF8.start} dur={MF8.dur} x={960} y={540} color={PAL.navy} mode="fill" from={<SleepLab now={now} />} />;
  if (now < MF8.start + 2 * MF8.dur) return <MatchFill now={now} start={MF8.start + MF8.dur} dur={MF8.dur} x={960} y={480} color={PAL.navy} mode="reveal" to={<BedC now={now} />} />;
  return <BedC now={now} />;
};

export const CH4_END = SK4.end + 0.3;
export const CH4_SCENES = [mkScene("Ch4", CH3_END, CH4_END, Ch4Body)];

const c = (at: number, name: SfxCue["name"], gain?: number): SfxCue => ({ at, name, ...(gain !== undefined ? { gain } : {}) });
export const CH4_SFX: SfxCue[] = [
  c(CH3_END, "whoosh-soft"),
  c(T4.one55, "clock-tick"),
  c(T4.works, "pop-small"),
  c(T4.never, "click"),
  c(T4.starts, "pop-small"),
  c(T4.raises, "pop-small"),
  c(T4.watching, "pop-small"),
  c(T4.clock, "clock-tick"),
  c(T4.heartbeat, "heartbeat", 0.3),
  c(T4.awake, "pop-small"),
  c(T4.moves, "swipe"),
  c(MF7.start, "whoosh-soft"),
  c(T4.scullin, "pop"),
  c(T4.todo, "marker"),
  c(T4.done, "marker"),
  c(T4.faster, "sparkle-twinkle"),
  c(T4.specific, "ding"),
  c(T4.small, "pop-small"),
  c(T4.fits, "pop"),
  c(MF8.start, "whoosh-soft"),
  c(T4.three, "pop-small"),
  c(T4.three + 0.7, "pop-small"),
  c(T4.three + 1.4, "pop-small"),
  c(SK4.start + 6.0, "click"),
  c(SK4.start + 7.1, "click"),
  c(SK4.start + 8.2, "click"),
  c(SK4.end - 0.6, "boing"),
];
