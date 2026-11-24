// Story 12 · CHAPTER 6 — WHERE THE LOOP LEADS (4:20 AM), CH5_END → the end of skit 6.
//  A  HEAD ROOM, 4:20 AM (navy reveal): the projector swaps "Why do I always mess things up?" → "What's wrong with
//     me?" → WHY swells to fill the screen; Loop sad in front of it.
//  B  teal MatchFill → MIND LAB · the frame: Susan Nolen-Hoeksema (name tag; no free photo) beside the frame, which shows
//     the RUMINATION card (HOW I FEEL · WHY · WHAT IT MEANS, the DO SOMETHING arrow greyed) → a drawn Bay Area map (17
//     October 1989, Loma Prieta) → the real USGS photo of the damage, framed, slow push, credit tape → the board:
//     BEFORE · 10 DAYS · 7 WEEKS (137 Stanford students; ruminators' bars higher; Nolen-Hoeksema & Morrow 1991) →
//     "predicted new episodes" card (2000) → two doors BROODING / REFLECTION (Treynor et al. 2003), rain over brooding →
//     the side brain: default mode glow + the subgenual dot + a thick cable (Hamilton et al. 2015).
//  C  lavender MatchFill → HEAD ROOM: the wheel's belt hooked to a grey cloud; every turn makes it rain.
//  D  EyeOut → BEDROOM: the cloud shrinks to a small puff over the bed; the "talk to a doctor" card; SKIT 6.
import React from "react";
import { Img, staticFile } from "remotion";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { Bedroom } from "./ch2";
import { CH5_END } from "./ch5";
import { win } from "./lib/bits";
import { LoopBrain, NameTag, PAL, SusanNH } from "./lib/cast";
import { HostLive } from "./lib/host";
import { Bars, BoardTitle, BrainSide, CHALK, CHALK_Y, ClockBanner, Src, ease, lerp, pop } from "./lib/kit";
import { O } from "./lib/places";
import { bounce, mkScene, skitWin } from "./lib/scene";
import { BOARD, FLAT, FRAME, HEAD, HEAD_W, Headroom, LAB, LAB_W, MindLab, SCREEN, WHEEL } from "./lib/sets";
import { EyeOut, MatchFill } from "./lib/transitions";
import { Txt } from "./lib/ui";
import { CamKey, SafeShot, circleOnScreen } from "./lib/view";
import { at } from "./lib/words";

const INK = PAL.ink;
const A0 = CH5_END - 1;
export const T6 = {
  four20: at("Four twenty AM", A0),
  changing: at("The thoughts are changing", A0),
  aboutNoah: at("They're about Noah", A0),
  whyAlways: at("Why does this always happen to me", A0),
  relax: at("Why can't I just relax", A0),
  notice: at("Notice the word", A0),
  why: at("Why", at("Notice the word", A0) + 0.4),
  scientist: at("The scientist who did more", A0),
  susan: at("Susan Nolen-Hoeksema", A0),
  described: at("She described rumination", A0),
  how: at("how you feel", A0),
  whyM: at("and why", A0),
  means: at("what it means", A0),
  without: at("without moving to do something", A0),
  y1989: at("And in 1989, an earthquake", A0),
  twoWeeks: at("Two weeks before the Loma Prieta", A0),
  bay: at("San Francisco Bay Area", A0),
  measure: at("happened to measure", A0),
  students: at("one hundred and thirty-seven Stanford students", A0),
  after: at("After the quake, they followed them up", A0),
  ten: at("Ten days later", A0),
  seven: at("seven weeks later", A0),
  tended: at("the students who already tended to ruminate", A0),
  earlier: at("even after their earlier levels", A0),
  later: at("Her later research found", A0),
  predicted: at("rumination predicted who would go on", A0),
  notAll: at("But not all thinking about your feelings", A0),
  y2003: at("In 2003, her team split", A0),
  brooding: at("Brooding is the passive", A0),
  whyLike: at("Why am I like this", A0),
  reflection: at("Reflection is the curious", A0),
  whatCan: at("What's going on, and what can I do", A0),
  overTime: at("Over time, brooding went with", A0),
  didnt: at("Reflection didn't", A0),
  scans: at("Brain scans fit the same picture", A0),
  hamilton: at("Paul Hamilton", A0),
  dmn: at("the default mode network, our idle engine", A0),
  linked: at("more tightly linked", A0),
  sg: at("the subgenual prefrontal cortex", A0),
  sad: at("an area tied to sad mood", A0),
  tighter: at("And the tighter that link", A0),
  asIf: at("It's as if the brain's engine", A0),
  hooked: at("gets hooked up to a sad feeling", A0),
  keeps: at("and keeps turning", A0),
  oneBad: at("One bad night doesn't make anyone depressed", A0),
  tired: at("Noah is just tired and worried", A0),
  risk: at("as a risk factor for depression", A0),
  ifNights: at("If nights like this are most of your nights", A0),
  doctor: at("talk to a doctor or a therapist", A0),
  good: at("That's a good decision", A0),
};
const SK6 = skitWin(6);

// ================================================================= A · head room: why
const HA_KEYS: readonly CamKey[] = [
  [0, 1.0, 1150, 540],
  [T6.notice - 0.2, 1.0, 1150, 540],
  // 1.15 (was 1.3): keeps Loop's feet ~100 px inside the frame bottom while WHY swells (crop found 2026-11-24)
  [T6.notice + 0.8, 1.15, SCREEN.x + SCREEN.w / 2, SCREEN.y + SCREEN.h / 2 + 160],
];
const HeadA: React.FC<{ readonly now: number }> = ({ now }) => {
  const lines = now < T6.relax ? (now < T6.whyAlways ? "" : "Why do I always mess things up?") : "What's wrong with me?";
  const why = ease(now, T6.notice + 0.3, T6.why + 0.5);
  return (
    <SafeShot now={now} keys={HA_KEYS} worldW={HEAD_W}>
      <Headroom wheel={(now - T6.four20) * 60} outside="night">
        {why < 0.5 && lines && <Txt x={SCREEN.x + SCREEN.w / 2} y={SCREEN.y + SCREEN.h / 2 + 18} t={lines} size={lines.length > 24 ? 42 : 50} color={PAL.navy} />}
        {why > 0.01 && (
          <g transform={`translate(${SCREEN.x + SCREEN.w / 2} ${SCREEN.y + SCREEN.h / 2 + 60}) scale(${lerp(0.3, 1.6, why)})`} opacity={Math.min(1, why * 2)}>
            <Txt x={0} y={0} t="WHY" size={150} color={PAL.coral} />
          </g>
        )}
        <LoopBrain x={SCREEN.x + SCREEN.w + 180} y={905} scale={0.9} mood="sad" leftArm={14} rightArm={14} />
      </Headroom>
    </SafeShot>
  );
};

// ================================================================= B · Mind Lab: frame + board
const ML_KEYS: readonly CamKey[] = [
  [0, 1.0, 2200, 540],
  [T6.after - 0.3, 1.0, 2200, 540],
  [T6.after + 1.1, 1.0, 960, 540],
];
const FrameContent: React.FC<{ readonly now: number }> = ({ now }) => {
  const card = ease(now, T6.described - 0.2, T6.described + 0.4) * (1 - ease(now, T6.y1989 - 0.2, T6.y1989 + 0.3));
  const map = ease(now, T6.y1989 - 0.1, T6.y1989 + 0.4) * (1 - ease(now, T6.twoWeeks + 0.6, T6.twoWeeks + 1.1));
  const photo = ease(now, T6.twoWeeks + 0.6, T6.twoWeeks + 1.1);
  const push = ease(now, T6.twoWeeks + 0.6, T6.after + 1.5);
  const cx = FRAME.x + FRAME.w / 2;
  const items = [
    { t: "HOW I FEEL", at: T6.how },
    { t: "WHY", at: T6.whyM },
    { t: "WHAT IT MEANS", at: T6.means },
  ];
  return (
    <g>
      {card > 0.01 && (
        <g opacity={card}>
          <rect x={FRAME.x} y={FRAME.y} width={FRAME.w} height={FRAME.h} fill="#fbf3dc" stroke="none" />
          <Txt x={cx} y={FRAME.y + 70} t="RUMINATION" size={48} color={PAL.navy} />
          {items.map((it, k) => {
            const p = pop(now, it.at);
            if (p <= 0.01) return null;
            return (
              <g key={it.t} transform={`translate(${cx - 220} ${FRAME.y + 150 + k * 80}) scale(${Math.min(1.05, p)})`}>
                <rect x={-120} y={-30} width={240} height={52} rx={14} fill={PAL.lavender} {...O} />
                <Txt x={0} y={7} t={it.t} size={26} color={PAL.navy} />
                <path d={`M 128 -4 L 196 -4`} stroke={PAL.plum} strokeWidth={5} />
              </g>
            );
          })}
          {pop(now, T6.without) > 0.01 && (
            <g opacity={0.45} transform={`translate(${cx + 210} ${FRAME.y + 230})`}>
              <rect x={-130} y={-40} width={260} height={70} rx={14} fill="#e6e6e6" {...O} strokeDasharray="10 8" />
              <Txt x={0} y={8} t="DO SOMETHING" size={28} color="#777" />
            </g>
          )}
        </g>
      )}
      {map > 0.01 && (
        <g opacity={map}>
          <rect x={FRAME.x} y={FRAME.y} width={FRAME.w} height={FRAME.h} fill="#9fd0ea" stroke="none" />
          <path d={`M ${FRAME.x + 280} ${FRAME.y} L ${FRAME.x + FRAME.w} ${FRAME.y} L ${FRAME.x + FRAME.w} ${FRAME.y + FRAME.h} L ${FRAME.x + 420} ${FRAME.y + FRAME.h} Q ${FRAME.x + 330} ${FRAME.y + 380} ${FRAME.x + 300} ${FRAME.y + 250} Q ${FRAME.x + 260} ${FRAME.y + 120} ${FRAME.x + 280} ${FRAME.y} Z`} fill="#e9dcb4" {...O} />
          <path d={`M ${FRAME.x + 330} ${FRAME.y + 100} Q ${FRAME.x + 420} ${FRAME.y + 160} ${FRAME.x + 470} ${FRAME.y + 300} Q ${FRAME.x + 430} ${FRAME.y + 220} ${FRAME.x + 360} ${FRAME.y + 190} Z`} fill="#9fd0ea" {...O} />
          <path d={`M ${FRAME.x + 560} ${FRAME.y + 420} l 14 -30 l 14 30 l -30 -18 l 32 0 Z`} fill={PAL.coral} {...O} />
          <Txt x={FRAME.x + 574} y={FRAME.y + 470} t="LOMA PRIETA" size={26} color={PAL.navy} />
          <Txt x={FRAME.x + 360} y={FRAME.y + 80} t="SAN FRANCISCO" size={22} color={PAL.navy} />
          <Txt x={FRAME.x + 170} y={FRAME.y + 300} t="PACIFIC" size={24} color="#2a6f9a" />
          <rect x={FRAME.x + 470} y={FRAME.y + 20} width={270} height={50} rx={12} fill={PAL.paper} {...O} />
          <Txt x={FRAME.x + 605} y={FRAME.y + 53} t="17 OCTOBER 1989" size={26} color={PAL.coral} />
        </g>
      )}
      {photo > 0.01 && (
        <g opacity={photo}>
          <foreignObject x={FRAME.x} y={FRAME.y} width={FRAME.w} height={FRAME.h}>
            <div style={{ width: FRAME.w, height: FRAME.h, overflow: "hidden" }}>
              <Img src={staticFile("overthink/loma_prieta.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1 + 0.08 * push})`, filter: "contrast(1.05) saturate(1.05)" }} />
            </div>
          </foreignObject>
          <rect x={FRAME.x + 20} y={FRAME.y + FRAME.h - 64} width={560} height={46} rx={8} fill="#f6e7b8" opacity={0.95} {...O} />
          <Txt x={FRAME.x + 300} y={FRAME.y + FRAME.h - 32} t="Loma Prieta earthquake damage, 1989 · USGS" size={22} color={INK} />
        </g>
      )}
    </g>
  );
};
const BoardB: React.FC<{ readonly now: number }> = ({ now }) => {
  const cx = BOARD.x + BOARD.w / 2;
  const s1 = ease(now, T6.after, T6.after + 0.4) * (1 - ease(now, T6.later - 0.3, T6.later));
  const s2 = ease(now, T6.later, T6.later + 0.4) * (1 - ease(now, T6.notAll - 0.3, T6.notAll));
  const s3 = ease(now, T6.notAll, T6.notAll + 0.4) * (1 - ease(now, T6.scans - 0.3, T6.scans));
  const s4 = ease(now, T6.scans, T6.scans + 0.4);
  const cols = [
    { l: "BEFORE", t: T6.after, a: 0.4, b: 0.4 },
    { l: "10 DAYS", t: T6.ten, a: 0.85, b: 0.55 },
    { l: "7 WEEKS", t: T6.seven, a: 0.75, b: 0.4 },
  ];
  return (
    <g>
      {s1 > 0.01 && (
        <g opacity={s1}>
          <BoardTitle x={cx} y={BOARD.y + 82} t="137 STANFORD STUDENTS" p={1} size={46} />
          {cols.map((c, k) => {
            const p = ease(now, c.t, c.t + 0.8);
            const rum = now > T6.tended ? 1 : 0;
            return (
              <g key={c.l} transform={`translate(${430 + k * 360} 0)`}>
                <Bars x={0} y={600} h={300} gap={130} bars={[{ label: "", v: c.a * rum + c.b * (1 - rum) * 0, c: PAL.orange }, { label: "", v: c.b, c: PAL.sky }]} p={[p * rum, p]} />
                <Txt x={120} y={660} t={c.l} size={32} color={CHALK} />
              </g>
            );
          })}
          {now > T6.tended && (
            <g>
              <rect x={1180} y={180} width={26} height={26} fill={PAL.orange} {...O} />
              <Txt x={1215} y={203} t="ruminators" size={28} color={CHALK} anchor="start" />
              <rect x={1180} y={222} width={26} height={26} fill={PAL.sky} {...O} />
              <Txt x={1215} y={245} t="the others" size={28} color={CHALK} anchor="start" />
            </g>
          )}
          <Src x={cx} y={BOARD.y + BOARD.h - 40} t="Nolen-Hoeksema & Morrow · 1991 · bars schematic" p={pop(now, T6.after + 0.4)} size={26} />
        </g>
      )}
      {s2 > 0.01 && (
        <g opacity={s2}>
          <BoardTitle x={cx} y={BOARD.y + 82} t="WHO GOES ON TO DEPRESSION?" p={1} size={46} />
          <Txt x={cx} y={360} t="rumination predicted" size={60} color={CHALK} />
          <Txt x={cx} y={450} t="new episodes of depression" size={60} color={CHALK_Y} />
          <Src x={cx} y={BOARD.y + BOARD.h - 46} t="Nolen-Hoeksema · J. Abnormal Psychology · 2000" p={pop(now, T6.predicted)} />
        </g>
      )}
      {s3 > 0.01 && (
        <g opacity={s3}>
          <BoardTitle x={cx} y={BOARD.y + 82} t="TWO KINDS OF RUMINATION" p={1} size={46} />
          {[
            { x: cx - 260, h: "BROODING", q: "Why am I like this?", at: T6.brooding, qa: T6.whyLike, dark: true },
            { x: cx + 260, h: "REFLECTION", q: "What can I do?", at: T6.reflection, qa: T6.whatCan, dark: false },
          ].map((d) => {
            const p = pop(now, d.at);
            if (p <= 0.01) return null;
            return (
              <g key={d.h} transform={`translate(${d.x} 460) scale(${Math.min(1, p)})`}>
                <rect x={-110} y={-170} width={220} height={300} rx={10} fill={d.dark ? "#3d405b" : "#fdf3c9"} {...O} strokeWidth={3} />
                {d.dark ? (
                  <path d="M 0 -20 m -10 0 a 10 10 0 1 1 20 0 a 20 20 0 1 1 -40 0 a 30 30 0 1 1 60 0 a 40 40 0 1 1 -80 0" fill="none" stroke="#9aa3ad" strokeWidth={4} />
                ) : (
                  <g stroke={PAL.wood} strokeWidth={6}>
                    <path d="M -40 110 L -40 -140 M 40 110 L 40 -140" />
                    {[-110, -60, -10, 40, 90].map((y) => (
                      <path key={y} d={`M -40 ${y} L 40 ${y}`} />
                    ))}
                  </g>
                )}
                <Txt x={0} y={-190} t={d.h} size={36} color={CHALK} />
                {pop(now, d.qa) > 0.01 && (
                  <g>
                    <rect x={-150} y={150} width={300} height={50} rx={16} fill={PAL.paper} {...O} />
                    <Txt x={0} y={184} t={d.q} size={26} color={PAL.navy} font="cursive" />
                  </g>
                )}
              </g>
            );
          })}
          {now > T6.overTime && (
            <g transform={`translate(${cx - 260} 350)`} opacity={ease(now, T6.overTime, T6.overTime + 0.5)}>
              <path d="M -90 10 Q -100 -30 -50 -30 Q -30 -60 10 -40 Q 50 -60 70 -20 Q 110 -20 90 10 Z" fill="#9aa3ad" {...O} />
              {[0, 1, 2, 3].map((k) => (
                <path key={k} d={`M ${-60 + k * 40} ${30 + ((now * 120 + k * 17) % 50)} l -6 16`} stroke="#7fb3e8" strokeWidth={4} />
              ))}
            </g>
          )}
          <Src x={cx} y={BOARD.y + BOARD.h - 30} t="Treynor, Gonzalez & Nolen-Hoeksema · 2003" p={pop(now, T6.y2003)} size={26} />
        </g>
      )}
      {s4 > 0.01 && (
        <g opacity={s4}>
          <BoardTitle x={cx} y={BOARD.y + 82} t="IN DEPRESSION" p={1} size={46} />
          <BrainSide x={cx - 40} y={460} s={0.82} dmn={ease(now, T6.dmn, T6.dmn + 0.8)} sg={ease(now, T6.sg, T6.sg + 0.6)} cable={ease(now, T6.linked, T6.linked + 1.2)} pulse={Math.sin(now * 3)} />
          {pop(now, T6.sg) > 0.01 && (
            <g transform={`translate(${cx - 250} 660) scale(${Math.min(1, pop(now, T6.sg))})`}>
              <rect x={-190} y={-34} width={380} height={64} rx={14} fill={PAL.paper} {...O} />
              <Txt x={0} y={-6} t="subgenual prefrontal cortex" size={24} color={PAL.navy} />
              <Txt x={0} y={20} t="tied to sad mood" size={22} color={PAL.blue} />
            </g>
          )}
          <Src x={cx + 270} y={BOARD.y + BOARD.h - 46} t="Hamilton et al. · 2015 · review" p={pop(now, T6.hamilton)} size={26} />
        </g>
      )}
    </g>
  );
};
const LabB: React.FC<{ readonly now: number }> = ({ now }) => {
  const point = win(now, T6.after + 1.2, T6.tighter);
  return (
    <SafeShot now={now} keys={ML_KEYS} worldW={LAB_W}>
      <MindLab frameEmpty>
        <FrameContent now={now} />
        <BoardB now={now} />
        <SusanNH x={FRAME.x + FRAME.w + 230} y={905} scale={1.4} facing={-1} expression="happy" leftArm={14 + 50 * win(now, T6.described, T6.y1989)} rightArm={14} opacity={1 - ease(now, T6.after, T6.after + 0.6)} />
        {pop(now, T6.susan) > 0.01 && now < T6.y1989 && <NameTag x={FRAME.x + FRAME.w + 290} y={300} name="SUSAN NOLEN-HOEKSEMA" sub="psychologist · 1959–2013" />}
        <HostLive now={now} x={now < T6.after + 0.6 ? FRAME.x - 160 : LAB.hostL} y={905} scale={0.7} pose={point > 0.5 ? "free" : "rest"} leftArm={20} rightArm={point > 0.5 ? 115 : 20} pointer={point > 0.5 ? "point" : "up"} mood={now > T6.notAll ? "happy" : "thinking"} look={0.5} />
      </MindLab>
    </SafeShot>
  );
};

// ================================================================= C · head room: the wheel + the cloud
const MF12 = { start: T6.asIf - 0.55, dur: 0.45 };
const HC_KEYS: readonly CamKey[] = [
  [0, 1.0, WHEEL.x, 520],
  [T6.oneBad - 2.6, 1.0, WHEEL.x, 520],
  [T6.oneBad - 1.6, 1.15, HEAD.eyeL, 330],
];
const EYE3 = { start: T6.oneBad - 1.5, dur: 1.2 };
const HeadC: React.FC<{ readonly now: number }> = ({ now }) => {
  const belt = ease(now, T6.hooked - 0.3, T6.hooked + 0.6);
  const rain = ease(now, T6.keeps - 0.3, T6.keeps + 0.5);
  const cx = WHEEL.x + 420;
  const cy = 200;
  return (
    <SafeShot now={now} keys={HC_KEYS} worldW={HEAD_W}>
      <Headroom wheel={(now - T6.asIf) * 70} outside="night">
        <LoopBrain x={WHEEL.x} y={WHEEL.y + WHEEL.r - 14} scale={0.75} mood="sad" leftArm={50} rightArm={50} walkPhase={now * 8} />
        {belt > 0.01 && (
          <g opacity={belt}>
            <path d={`M ${WHEEL.x} ${WHEEL.y} L ${cx - 60} ${cy + 40}`} stroke="#5c6672" strokeWidth={8} strokeDasharray="20 10" strokeDashoffset={-now * 80} />
            <path d="M -110 20 Q -120 -30 -60 -32 Q -40 -70 10 -50 Q 60 -74 90 -26 Q 140 -26 120 20 Z" transform={`translate(${cx} ${cy})`} fill="#8d949c" {...O} />
            {rain > 0.01 &&
              Array.from({ length: 7 }, (_, k) => (
                <path key={k} d={`M ${cx - 90 + k * 30} ${cy + 40 + ((now * 260 + k * 37) % 160)} l -8 22`} stroke="#7fb3e8" strokeWidth={5} opacity={rain} strokeLinecap="round" />
              ))}
          </g>
        )}
      </Headroom>
    </SafeShot>
  );
};

// ================================================================= D · bedroom: the puff, the doctor card, skit 6
const BD_KEYS: readonly CamKey[] = [[0, 1.3, 2560, 520]];
const BedD: React.FC<{ readonly now: number }> = ({ now }) => {
  const puff = lerp(1, 0.4, ease(now, T6.oneBad, T6.tired + 1));
  return (
    <Bedroom now={now} keys={BD_KEYS} clock="4:31" tired={0.85} expression={now > SK6.start + 8 ? "neutral" : "worried"}>
      <g transform={`translate(${FLAT.bed - 330} 430) scale(${puff})`} opacity={0.9}>
        <path d="M -110 20 Q -120 -30 -60 -32 Q -40 -70 10 -50 Q 60 -74 90 -26 Q 140 -26 120 20 Z" fill="#9aa3ad" {...O} />
      </g>
      {now > SK6.start - 0.3 && <LoopBrain x={FLAT.bed + 330} y={905 - 150 + bounce("BRAIN", now)} scale={0.45} mood={now > SK6.start + 6 ? "neutral" : "sad"} leftArm={30} rightArm={40} />}
    </Bedroom>
  );
};
const DoctorCard: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = win(now, T6.doctor - 0.3, SK6.start - 0.2, 0.4, 0.4);
  if (p <= 0.01) return null;
  return (
    <g opacity={p} transform={`translate(1150 230)`}>
      <rect x={-330} y={-80} width={660} height={160} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
      <Txt x={0} y={-20} t="Low for weeks? Talk to a doctor" size={36} color={PAL.navy} />
      <Txt x={0} y={24} t="or a therapist." size={36} color={PAL.navy} />
      <Txt x={0} y={62} t="For education, not medical advice." size={24} color={PAL.blue} />
    </g>
  );
};

// ================================================================= the scene list
const MF13 = { start: T6.scientist - 0.55, dur: 0.45 };
const Ch6Body: React.FC<{ readonly now: number }> = ({ now }) => {
  const headA = (
    <g>
      <HeadA now={now} />
      <ClockBanner now={now} at={T6.four20 - 0.1} out={T6.aboutNoah + 1} time="4:20 AM" title="WHERE THE LOOP LEADS" h={4} m={20} />
    </g>
  );
  if (now < CH5_END + 0.45) return <MatchFill now={now} start={CH5_END} dur={0.45} x={960} y={480} color={PAL.navy} mode="reveal" to={headA} />;
  if (now < MF13.start) return headA;
  if (now < MF13.start + MF13.dur) return <MatchFill now={now} start={MF13.start} dur={MF13.dur} x={960} y={420} color="#2f6f66" mode="fill" from={<HeadA now={now} />} />;
  if (now < MF13.start + 2 * MF13.dur) return <MatchFill now={now} start={MF13.start + MF13.dur} dur={MF13.dur} x={960} y={420} color="#2f6f66" mode="reveal" to={<LabB now={now} />} />;
  if (now < MF12.start) return <LabB now={now} />;
  if (now < MF12.start + MF12.dur) return <MatchFill now={now} start={MF12.start} dur={MF12.dur} x={900} y={460} color="#cdb6e0" mode="fill" from={<LabB now={now} />} />;
  if (now < EYE3.start + EYE3.dur) {
    const head = <HeadC now={now} />;
    if (now < MF12.start + 2 * MF12.dur) return <MatchFill now={now} start={MF12.start + MF12.dur} dur={MF12.dur} x={960} y={540} color="#cdb6e0" mode="reveal" to={head} />;
    if (now < EYE3.start) return head;
    return <EyeOut now={now} start={EYE3.start} dur={EYE3.dur} eye={circleOnScreen(HC_KEYS, now, { x: HEAD.eyeL, y: 250, r: 110 }, HEAD_W)} inside={head} outside={<BedD now={now} />} />;
  }
  return (
    <g>
      <BedD now={now} />
      <DoctorCard now={now} />
    </g>
  );
};

export const CH6_END = SK6.end + 0.25;
export const CH6_SCENES = [mkScene("Ch6", CH5_END, CH6_END, Ch6Body)];

const c = (at: number, name: SfxCue["name"], gain?: number): SfxCue => ({ at, name, ...(gain !== undefined ? { gain } : {}) });
export const CH6_SFX: SfxCue[] = [
  c(CH5_END, "whoosh-soft"),
  c(T6.four20, "clock-tick"),
  c(T6.whyAlways, "pop-small"),
  c(T6.relax, "pop-small"),
  c(T6.why, "boing"),
  c(MF13.start, "whoosh-soft"),
  c(T6.susan, "pop"),
  c(T6.how, "pop-small"),
  c(T6.whyM, "pop-small"),
  c(T6.means, "pop-small"),
  c(T6.without, "click"),
  c(T6.y1989, "swipe"),
  c(T6.twoWeeks + 0.6, "camera-shutter"),
  c(T6.after + 0.3, "whoosh-soft"),
  c(T6.ten, "pop"),
  c(T6.seven, "pop"),
  c(T6.tended, "ding"),
  c(T6.later, "swipe"),
  c(T6.predicted, "pop"),
  c(T6.notAll, "swipe"),
  c(T6.brooding, "creak", 0.5),
  c(T6.reflection, "sparkle-twinkle"),
  c(T6.overTime, "rain", 0.25),
  c(T6.scans, "swipe"),
  c(T6.dmn, "neuron-zap", 0.2),
  c(T6.sg, "pop"),
  c(T6.linked, "clank"),
  c(MF12.start, "whoosh-soft"),
  c(T6.hooked, "squeak"),
  c(T6.keeps, "drip"),
  c(EYE3.start + 0.1, "whoosh-soft"),
  c(T6.doctor, "ding"),
  c(SK6.start + 5.3, "pop-small"),
];
