// Short 1 — "The Heart-Rate Paradox" (user's spec, Short01_HeartRateParadox).
// TOP/BOTTOM split (Maya waiting on Seen / Ethan deadpan, frost on "don't care") → red sensor sweep → full Ethan:
// OUTSIDE: CALM, chat card, red dots backspace → COLD? stamp → pull back, sensor + INSIDE panel, BPM 72→87→100+,
// red flood + THREAT DETECTED → COLD? fades, Brain pulls EMERGENCY BRAKE → FULL STORY BELOW.
// v2 (user feedback 2026-10-17): characters much bigger, no cut heads in the split, captions in the free space.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { LivingRoom } from "../../WhyIgnoring/lib/places";
import { Brain, Ethan, Maya, PAL } from "../lib/cast";
import { BED_EDGE, EthanBedroom } from "../lib/places";
import { HeldPhone, O, RED, ease } from "../lib/props";
import data from "./vo1.json";
import { BottomEthan, CX, Captions, END_TAG, EndPill, FEET, Half, SPLIT_CAPTION_Y, SetView, ShortShell, Stamp, TopMaya, Txt, Word, captionChunks, makeWords } from "./kit";

const WORDS = (data as { words: Word[] }).words;
const W = makeWords(WORDS);
const CHUNKS = captionChunks(WORDS);
const T = {
  dontCare: W.at("don't care"),
  but: W.at("But lab sensors"),
  look: W.at("Look at Ethan"),
  outside: W.at("On the outside"),
  nothing: W.at("says nothing"),
  cold: W.at("It looks cold"),
  flip: W.at("Now flip on"),
  frozen: W.at("sits frozen"),
  hundred: W.at("one hundred beats"),
  stress: W.at("Stress hormones"),
  threat: W.at("physical threat"),
  isnt: W.at("He isn't shutting"),
  brake: W.at("emergency brake"),
  drowning: W.at("is drowning"),
  tap: W.at("Tap the related"),
};
export const S1_END = W.last + END_TAG;
const EX = BED_EDGE.x + 30; // this set x lands at screen CX

// Chat card (Maya's message on Ethan's phone), screen coords.
const Chat: React.FC<{ readonly now: number; readonly s: number }> = ({ now, s }) => {
  if (s < 0.01) return null;
  const dels = [T.nothing + 0.1, T.nothing + 0.35, T.nothing + 0.6];
  const left = 3 - dels.filter((d) => now >= d).length;
  const typing = now < T.nothing;
  return (
    <g transform={`translate(${CX} 340) scale(${s})`} {...O} strokeWidth={3}>
      <rect x={-380} y={-110} width={760} height={240} rx={30} fill={PAL.paper} />
      <circle cx={-320} cy={-62} r={22} fill={PAL.coral} />
      <Txt x={-230} y={-48} t="Maya" size={40} c={PAL.ink} />
      <rect x={-340} y={-20} width={380} height={70} rx={26} fill="#e8e4da" />
      <Txt x={-150} y={26} t="Hey, can we talk?" size={40} c={PAL.ink} hand />
      <rect x={-340} y={66} width={680} height={50} rx={20} fill="#fff" />
      {[0, 1, 2]
        .filter((i) => i < left)
        .map((i) => {
          const b = typing ? Math.max(0, Math.sin(now * 9 - i * 0.9)) * 6 : 0;
          return <circle key={i} cx={-300 + i * 34} cy={91 - b} r={10} fill={typing ? PAL.blue : RED} stroke="none" />;
        })}
    </g>
  );
};

export const Short1: React.FC = () => (
  <ShortShell voice="audio/gq-short1.wav" cues={S1_SFX} bg="#d9e6ef">
    {(now) => {
      const sweep = ramp(now, T.but, T.but + 0.9);
      const split = now < T.but + 0.9;
      const frost = ramp(now, T.dontCare, T.dontCare + 0.5);
      // big Ethan; the camera pulls back when the INSIDE panel opens
      const zoom = 1.75 - 0.4 * ease(ramp(now, T.flip, T.flip + 0.8));
      const panel = popAt(now, T.flip + 0.6);
      const bpmK = ease(ramp(now, T.frozen, T.frozen + 0.6)) * 15 + ease(ramp(now, T.hundred, T.hundred + 0.5)) * 17;
      const hot = now >= T.hundred;
      const flood = ramp(now, T.stress, T.stress + 1.8);
      const lever = ease(ramp(now, T.brake - 0.5, T.brake + 0.1));
      const coldS = popAt(now, T.cold) * (1 - ramp(now, T.isnt, T.isnt + 0.5));
      const mv = ease(ramp(now, T.flip, T.flip + 0.6));
      const chatS = popAt(now, T.look + 0.3) * (1 - ramp(now, T.flip + 0.2, T.flip + 0.6));
      const ex = CX + (BED_EDGE.x - EX) * zoom;
      const chestY = FEET - (232 - 70) * 1.35 * zoom;
      const headTop = FEET - 292 * 1.35 * zoom;
      return (
        <>
          {split ? (
            <>
              <Half id="s1top" top>
                <rect width={1080} height={960} fill="#f6dcc3" stroke="none" />
                <TopMaya>
                  <LivingRoom>
                    <circle cx={1000} cy={690} r={150 * (1 + 0.1 * Math.sin(now * 7))} fill={PAL.orange} opacity={0.32} stroke="none" />
                    <Maya x={1000} y={905} scale={1.3} sitting facing={1} expression="worried" hold={<HeldPhone />} />
                  </LivingRoom>
                </TopMaya>
                <g transform={`translate(${CX} 250) scale(${popAt(now, 0.2)})`} {...O} strokeWidth={3}>
                  <rect x={-200} y={-50} width={400} height={100} rx={26} fill={PAL.paper} />
                  <Txt y={16} t="Seen 3:14 PM" size={50} hand />
                </g>
              </Half>
              <Half id="s1bot" top={false}>
                <rect y={960} width={1080} height={960} fill="#d9e6ef" stroke="none" />
                <rect y={1570} width={1080} height={350} fill="#c9a27e" stroke="none" />
                <BottomEthan>
                  <EthanBedroom time="3:14" win={0} clock={false}>
                    <Ethan x={BED_EDGE.x} y={BED_EDGE.y} scale={1.35} sitting expression="neutral" hold={<HeldPhone />} />
                  </EthanBedroom>
                </BottomEthan>
                {frost > 0 && (
                  <g opacity={frost}>
                    <rect y={960} width={1080} height={960} fill={PAL.sky} opacity={0.4} stroke="none" />
                    {[
                      [170, 1080],
                      [840, 1060],
                      [820, 1330],
                      [180, 1380],
                    ].map(([x, y], i) => (
                      <g key={i} transform={`translate(${x} ${y}) rotate(${now * 25 + i * 20})`} strokeLinecap="round">
                        {[0, 60, 120].map((a) => (
                          <path key={a} d="M -34 0 L 34 0" transform={`rotate(${a})`} stroke="#38BDF8" strokeWidth={12} />
                        ))}
                        {[0, 60, 120].map((a) => (
                          <path key={a} d="M -34 0 L 34 0" transform={`rotate(${a})`} stroke="#fff" strokeWidth={5} />
                        ))}
                      </g>
                    ))}
                  </g>
                )}
              </Half>
              <path d="M 0 960 L 1080 960" stroke="#fff" strokeWidth={12} />
            </>
          ) : null}
          {!split || sweep > 0 ? (
            <g>
              <defs>
                <clipPath id="s1sweep">
                  <rect x={0} y={0} width={1080} height={split ? 1920 * sweep : 1920} />
                </clipPath>
              </defs>
              <g clipPath="url(#s1sweep)">
                <SetView fx={EX} top="#d9e6ef" floor="#c9a27e" zoom={zoom}>
                  <EthanBedroom time="3:14" win={0} clock={false}>
                    <Ethan x={BED_EDGE.x} y={BED_EDGE.y} scale={1.35} sitting expression={now > T.brake ? "worried" : "neutral"} hold={<HeldPhone />} />
                  </EthanBedroom>
                </SetView>
                {/* OUTSIDE: CALM, left of his head */}
                <g transform={`translate(230 ${headTop + 80}) scale(${popAt(now, T.outside) * (1 - ramp(now, T.flip, T.flip + 0.4))})`} {...O} strokeWidth={3}>
                  <rect x={-150} y={-38} width={300} height={76} rx={38} fill={PAL.paper} />
                  <Txt y={14} t="OUTSIDE: CALM" size={38} c={PAL.blue} />
                </g>
                <Chat now={now} s={chatS} />
                <Stamp x={CX + (205 - CX) * mv} y={360 + (headTop - 30 - 360) * mv} t="COLD?" s={coldS} size={110 - 50 * mv} />
                {panel > 0.01 && (
                  <g>
                    <path d={`M ${ex + 26} ${chestY} L ${CX} 655`} stroke={RED} strokeWidth={6} strokeDasharray="16 10" opacity={panel} />
                    <circle cx={ex + 26} cy={chestY} r={16 + 3 * Math.sin(now * 8)} fill={RED} {...O} />
                    <g transform={`translate(${CX} 455) scale(${panel * 0.88})`}>
                      <defs>
                        <clipPath id="s1panel">
                          <rect x={-380} y={-225} width={760} height={450} rx={30} />
                        </clipPath>
                      </defs>
                      <rect x={-380} y={-225} width={760} height={450} rx={30} fill="#1E2436" {...O} strokeWidth={4} />
                      <g clipPath="url(#s1panel)">
                        <rect x={-380} y={225 - 450 * 0.35 * flood} width={760} height={450} fill={RED} opacity={0.55} stroke="none" />
                      </g>
                      <Txt y={-170} t="INSIDE" size={48} c={PAL.paper} />
                      <g transform="translate(-250 -60)">
                        <circle r={70} fill={PAL.navy} {...O} />
                        <path d="M -52 14 A 54 54 0 0 1 52 14" stroke={PAL.paper} strokeWidth={10} />
                        <path d={`M ${Math.sin(0.55) * 54} ${14 - Math.cos(0.55) * 54} A 54 54 0 0 1 52 14`} stroke={RED} strokeWidth={12} />
                        {(() => {
                          const a = -1.25 + 2.5 * (bpmK / 32);
                          return <path d={`M 0 14 L ${Math.sin(a) * 46} ${14 - Math.cos(a) * 46}`} stroke={hot ? RED : PAL.orange} strokeWidth={7} />;
                        })()}
                      </g>
                      <g transform="translate(240 -40)">
                        <rect x={-110} y={-80} width={220} height={170} rx={24} fill={hot ? "#fde3dc" : PAL.paper} {...O} />
                        <path transform={`translate(0 -30) scale(${1.3 + 0.12 * Math.max(0, Math.sin(now * (hot ? 14 : 8)))})`} d="M 0 18 C -40 -6 -26 -36 0 -18 C 26 -36 40 -6 0 18 Z" fill={RED} {...O} />
                        <Txt y={66} t={hot ? "100+" : String(Math.round(72 + bpmK))} size={56} c={hot ? RED : PAL.navy} />
                      </g>
                      <Brain x={-30} y={210} scale={0.6} mood={hot ? "scared" : "worried"} leftArm={now > T.brake - 0.5 ? 160 - 60 * lever : 60 + Math.sin(now * 12) * 12} rightArm={150} />
                      {[0, 1].map((i) => {
                        const k = (now * 1.4 + i * 0.5) % 1;
                        return <path key={i} d={`M ${-90 + i * 120} ${20 + k * 40} q -7 12 0 16 q 7 -4 0 -16 z`} fill={PAL.sky} opacity={1 - k} {...O} strokeWidth={1.6} />;
                      })}
                      {now > T.threat - 0.2 && now < T.isnt && (
                        <g opacity={Math.sin(now * 10) > -0.4 ? 1 : 0.4}>
                          <rect x={-200} y={-128} width={400} height={64} rx={32} fill={PAL.orange} {...O} />
                          <Txt y={-84} t="THREAT DETECTED" size={36} c={PAL.ink} />
                        </g>
                      )}
                      {now > T.isnt && (
                        <g transform={`translate(170 120) scale(${popAt(now, T.isnt)})`}>
                          <rect x={-40} y={20} width={80} height={80} rx={10} fill="#5c677d" {...O} />
                          <g transform={`rotate(${-40 + 90 * lever} 0 30)`}>
                            <rect x={-9} y={-110} width={18} height={140} rx={8} fill="#b8b3be" {...O} />
                            <circle cx={0} cy={-110} r={22} fill={RED} {...O} />
                          </g>
                          <rect x={-130} y={-190} width={260} height={50} rx={14} fill={RED} {...O} />
                          <Txt y={-154} t="EMERGENCY BRAKE" size={28} c="#fff" />
                        </g>
                      )}
                    </g>
                  </g>
                )}
              </g>
              {split && <rect x={0} y={1920 * sweep - 6} width={1080} height={12} fill={RED} opacity={0.9} stroke="none" />}
            </g>
          ) : null}
          <EndPill now={now} from={T.tap + 0.3} text="FULL STORY BELOW" />
          <Captions now={now} words={WORDS} chunks={CHUNKS} stopAt={T.tap + 0.3} y={split && sweep < 0.5 ? SPLIT_CAPTION_Y : undefined} />
        </>
      );
    }}
  </ShortShell>
);

export const S1_SFX: SfxCue[] = [
  { at: 0.2, name: "notification" },
  { at: T.dontCare, name: "sparkle-synth", len: 1 },
  { at: T.but, name: "whoosh" },
  { at: T.outside, name: "pop" },
  { at: T.look + 0.3, name: "pop-small" },
  { at: T.nothing + 0.1, name: "click" },
  { at: T.nothing + 0.35, name: "click" },
  { at: T.nothing + 0.6, name: "click" },
  { at: T.cold, name: "thud-synth" },
  { at: T.flip, name: "whoosh-soft" },
  { at: T.flip + 0.6, name: "beep-monitor", len: 0.6, gain: 0.7 },
  { at: T.frozen, name: "heartbeat", len: 2.6 },
  { at: T.hundred, name: "ding" },
  { at: T.stress, name: "bubbles", len: 1.5 },
  { at: T.threat - 0.2, name: "pop" },
  { at: T.brake - 0.1, name: "clank" },
  { at: T.brake + 0.2, name: "spray", len: 0.8, gain: 0.6 },
  { at: T.drowning, name: "gurgle", len: 1 },
  { at: T.tap + 0.3, name: "ding" },
  { at: T.tap + 0.6, name: "pop" },
];
