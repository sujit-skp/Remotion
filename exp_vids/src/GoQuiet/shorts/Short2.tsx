// Short 2 — "The Speech-Center Shutdown" (user's spec, Short02_BrocasShutdown).
// Ethan on his bed: a scrambled speech bubble cracks and drops → thought "That really hurt me." + padlock at the throat →
// INSIDE panel: the Brain yanks the VOICE plug → HARVARD PET SCAN (1996): amygdala red + rings, Broca's area flickers and
// goes grey → energy drains SPEECH → SURVIVAL → TOP/BOTTOM split: Maya "Why won't you talk?!" / Ethan "SPEECH: BARELY ONLINE"
// → HOW TO BREAK THE FREEZE.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { LivingRoom } from "../../WhyIgnoring/lib/places";
import { Brain, Ethan, Maya, PAL } from "../lib/cast";
import { BED_EDGE, EthanBedroom, ScanBrain } from "../lib/places";
import { HeldPhone, O, Padlock, RED, ease } from "../lib/props";
import data from "./vo2.json";
import { BottomEthan, CX, Captions, END_TAG, EndPill, FEET, Half, SPLIT_CAPTION_Y, SetView, ShortShell, TopMaya, Txt, Word, captionChunks, makeWords } from "./kit";

const WORDS = (data as { words: Word[] }).words;
const W = makeWords(WORDS);
const CHUNKS = captionChunks(WORDS);
const T = {
  formWords: W.at("form words"),
  hurt: W.at("you're hurt"),
  scans1996: W.at("Brain scans from 1996"),
  cuts: W.at("cuts the power"),
  know: W.at("You know what"),
  throat: W.at("throat locks up"),
  failing: W.at("You aren't failing"),
  turned: W.at("turned down the power"),
  voice: W.at("your voice"),
  harvard: W.at("At Harvard"),
  survivors: W.at("trauma survivors"),
  pain: W.at("When the pain hit"),
  smoke: W.at("smoke detector"),
  litUp: W.at("lit up"),
  same: W.at("At the same time"),
  broca: W.at("Broca's area"),
  wentQuiet: W.at("went quiet"),
  pours: W.at("pours its energy"),
  survival: W.at("into survival"),
  sentences: W.at("for sentences"),
  asks: W.at("So when someone asks"),
  honest: W.at("the honest answer"),
  barely: W.at("barely online", W.at("the honest answer")),
  tap: W.at("Tap the related"),
};
export const S2_END = W.last + END_TAG;

const PANEL_Y = 455;

export const Short2: React.FC = () => (
  <ShortShell voice="audio/gq-short2.wav" cues={S2_SFX} bg="#d9e6ef">
    {(now) => {
      const split = now > T.asks - 0.2 && now < T.tap + 0.3;
      const splitK = ease(ramp(now, T.asks - 0.2, T.asks + 0.4));
      const panel = popAt(now, T.failing) * (1 - ramp(now, T.asks - 0.4, T.asks - 0.1));
      const scan = ramp(now, T.harvard - 0.2, T.harvard + 0.4);
      const amyg = ramp(now, T.litUp - 0.3, T.litUp + 0.3);
      // Broca flickers twice, then goes grey
      const fl = now < T.broca + 0.4 ? 1 : now < T.wentQuiet ? (Math.sin((now - T.broca) * 30) > 0 ? 1 : 0.3) : 1 - ramp(now, T.wentQuiet, T.wentQuiet + 0.5);
      const broca = now < T.same ? 1 : fl;
      const unplug = ease(ramp(now, T.turned, T.turned + 0.5));
      const bubble = popAt(now, 0.1);
      const crack = ramp(now, T.hurt, T.hurt + 0.2);
      const drop = ease(ramp(now, T.hurt + 0.3, T.hurt + 1.1));
      const thought = popAt(now, T.know) * (1 - ramp(now, T.failing - 0.3, T.failing));
      const lock = popAt(now, T.throat);
      const zoom = 1.75 - 0.4 * ease(ramp(now, T.failing - 0.3, T.failing + 0.5));
      const headY = FEET - (318 - 70) * 1.35 * zoom;
      const ex = CX - 30 * zoom;
      const flow = ramp(now, T.pours, T.sentences + 0.8);
      return (
        <>
          {/* Ethan on his bed */}
          <SetView fx={BED_EDGE.x + 30} top="#d9e6ef" floor="#c9a27e" zoom={zoom}>
            <EthanBedroom time="3:14" win={0} clock={false}>
              <Ethan x={BED_EDGE.x} y={BED_EDGE.y} scale={1.35} sitting expression={now < T.know ? "worried" : "sad"} hold={<HeldPhone />} />
            </EthanBedroom>
          </SetView>
          {/* scrambled speech bubble: cracks on "hurt", the halves drop */}
          {bubble > 0.01 && drop < 1 && (
            <g transform={`translate(750 455) scale(${bubble})`}>
              {[-1, 1].map((side) => (
                <g key={side} transform={`translate(${side * 30 * crack + side * 40 * drop} ${700 * drop * drop}) rotate(${side * 25 * drop})`}>
                  <clipPath id={`s2b${side}`}>
                    <path d={side < 0 ? "M -200 -120 L 0 -120 L -20 -40 L 15 10 L -10 120 L -200 120 Z" : "M 200 -120 L 0 -120 L -20 -40 L 15 10 L -10 120 L 200 120 Z"} />
                  </clipPath>
                  <g clipPath={`url(#s2b${side})`}>
                    <path d="M -100 60 L -150 140 L -40 60 Z" fill={PAL.paper} {...O} strokeWidth={3} />
                    <rect x={-170} y={-80} width={340} height={150} rx={50} fill={PAL.paper} {...O} strokeWidth={3} />
                    <Txt y={20} t="#@!&?" size={70} c={PAL.ink} />
                  </g>
                </g>
              ))}
            </g>
          )}
          {/* the clear thought + the padlock */}
          {thought > 0.01 && (
            <g transform={`translate(${CX} 390) scale(${thought})`}>
              {[0, 1].map((i) => (
                <circle key={i} cx={-40 + i * 25} cy={150 + i * 50} r={12 + i * 6} fill={PAL.paper} {...O} />
              ))}
              <ellipse cx={0} cy={0} rx={330} ry={130} fill={PAL.paper} {...O} strokeWidth={3} />
              <Txt y={20} t="That really hurt me." size={52} c={PAL.navy} hand />
            </g>
          )}
          {lock > 0.01 && now < T.failing && <Padlock x={ex + 150} y={headY + 110} s={lock * 1.5} />}
          {/* INSIDE panel */}
          {panel > 0.01 && (
            <g transform={`translate(${CX} ${PANEL_Y}) scale(${panel * 0.88})`}>
              <rect x={-380} y={-225} width={760} height={450} rx={30} fill="#1E2436" {...O} strokeWidth={4} />
              <Txt y={-170} t={scan > 0.5 ? "HARVARD PET SCAN (1996)" : "INSIDE"} size={44} c={PAL.paper} />
              {/* plug + socket, before the scan */}
              <g opacity={1 - scan}>
                <g transform="translate(200 20)">
                  <rect x={-80} y={-90} width={160} height={180} rx={20} fill={PAL.paper} {...O} />
                  <circle cx={-26} cy={-10} r={10} fill={PAL.ink} />
                  <circle cx={26} cy={-10} r={10} fill={PAL.ink} />
                  <circle cx={0} cy={56} r={12} fill={now > T.turned + 0.3 ? "#5c677d" : PAL.mustard} {...O} />
                  <Txt y={-50} t="VOICE" size={30} c={PAL.navy} />
                </g>
                {/* the plug: yanked left */}
                <g transform={`translate(${110 - 170 * unplug} ${10 + 20 * unplug}) rotate(${-15 * unplug})`}>
                  <rect x={-50} y={-30} width={60} height={60} rx={10} fill={PAL.mustard} {...O} />
                  <path d="M 10 -14 L 40 -14 M 10 14 L 40 14" stroke={PAL.ink} strokeWidth={8} />
                  <path d="M -50 0 Q -140 30 -200 140" stroke={PAL.mustard} strokeWidth={12} />
                </g>
                {now > T.turned && now < T.turned + 0.6 &&
                  [0, 1, 2, 3, 4].map((i) => (
                    <path key={i} transform="translate(150 10)" d={`M 0 0 L ${Math.cos(i * 1.3) * 50} ${Math.sin(i * 1.3) * 50}`} stroke={PAL.mustard} strokeWidth={6} />
                  ))}
                <Brain x={-160} y={210} scale={0.6} mood="worried" leftArm={30} rightArm={60 + 60 * (1 - unplug)} />
              </g>
              {/* the scan */}
              {scan > 0 && (
                <g opacity={scan}>
                  <ScanBrain x={0} y={30} s={1.7} amygdala={amyg} broca={broca} />
                  {amyg > 0.5 &&
                    [0, 1, 2].map((i) => {
                      const k = ((now - T.litUp) * 0.9 + i / 3) % 1;
                      return <circle key={i} cx={-17} cy={81} r={40 + k * 140} stroke={RED} strokeWidth={5} opacity={1 - k} />;
                    })}
                  {/* energy particles drain from SPEECH (Broca) to SURVIVAL (amygdala) */}
                  {flow > 0 &&
                    flow < 1 &&
                    Array.from({ length: 8 }, (_, i) => {
                      const k = ((now - T.pours) * 0.8 + i / 8) % 1;
                      return <circle key={i} cx={-178 + 161 * k} cy={47 + 34 * k - Math.sin(k * Math.PI) * 50} r={9} fill={PAL.mustard} stroke="none" />;
                    })}
                  {now > T.wentQuiet && (
                    <g transform={`translate(-150 175) scale(${popAt(now, T.wentQuiet)})`}>
                      <rect x={-150} y={-30} width={300} height={60} rx={30} fill="#1E293B" stroke={PAL.sky} strokeWidth={3} />
                      <Txt y={12} t="BROCA'S: QUIET" size={32} c={PAL.sky} />
                    </g>
                  )}
                  {now > T.pours && (
                    <>
                      <Txt x={-200} y={-90} t="SPEECH" size={30} c={PAL.mustard} />
                      <Txt x={180} y={175} t="SURVIVAL" size={34} c={RED} />
                    </>
                  )}
                </g>
              )}
            </g>
          )}
          {/* TOP/BOTTOM split */}
          {split && (
            <g opacity={splitK}>
              <Half id="s2top" top>
                <rect width={1080} height={960} fill="#f6dcc3" stroke="none" />
                <TopMaya>
                  <LivingRoom>
                    <Maya x={1000} y={905} scale={1.3} sitting facing={1} expression="angry" leftArm={40} rightArm={60} />
                  </LivingRoom>
                </TopMaya>
                <g transform={`translate(${CX} 255) scale(${popAt(now, T.asks)})`} {...O} strokeWidth={3}>
                  <path d="M -20 50 L 10 90 L 40 50 Z" fill={PAL.paper} />
                  <rect x={-330} y={-55} width={660} height={110} rx={44} fill={PAL.paper} />
                  <path d="M -18 56 L 38 56" stroke={PAL.paper} strokeWidth={8} />
                  <Txt y={20} t="Why won't you talk?!" size={54} c={RED} hand />
                </g>
              </Half>
              <Half id="s2bot" top={false}>
                <rect y={960} width={1080} height={960} fill="#d9e6ef" stroke="none" />
                <rect y={1570} width={1080} height={350} fill="#c9a27e" stroke="none" />
                <BottomEthan>
                  <EthanBedroom time="3:14" win={0} clock={false}>
                    <Ethan x={BED_EDGE.x} y={BED_EDGE.y} scale={1.35} sitting expression="sad" hold={<HeldPhone />} />
                  </EthanBedroom>
                </BottomEthan>
                <g transform={`translate(770 1160) scale(${popAt(now, T.barely - 0.4)})`} {...O} strokeWidth={3}>
                  <rect x={-150} y={-44} width={300} height={88} rx={20} fill="#1E293B" />
                  <Txt y={-4} t="SPEECH:" size={30} c={PAL.sky} />
                  <Txt y={30} t="BARELY ONLINE" size={30} c={Math.sin(now * 14) > -0.3 ? PAL.sky : "#5c677d"} />
                </g>
              </Half>
              <path d="M 0 960 L 1080 960" stroke="#fff" strokeWidth={12} />
            </g>
          )}
          <EndPill now={now} from={T.tap + 0.3} text="HOW TO BREAK THE FREEZE" color={PAL.teal} />
          <Captions now={now} words={WORDS} chunks={CHUNKS} stopAt={T.tap + 0.3} y={split ? SPLIT_CAPTION_Y : undefined} />
        </>
      );
    }}
  </ShortShell>
);

export const S2_SFX: SfxCue[] = [
  { at: 0.1, name: "pop" },
  { at: T.hurt, name: "glass-shatter", len: 0.8, gain: 0.5 },
  { at: T.scans1996, name: "pop-small" },
  { at: T.know, name: "pop" },
  { at: T.throat, name: "click" },
  { at: T.failing, name: "whoosh-soft" },
  { at: T.turned, name: "neuron-zap", len: 0.5 },
  { at: T.turned + 0.3, name: "power-down", len: 1.2 },
  { at: T.harvard, name: "thermostat", len: 1 },
  { at: T.litUp - 0.2, name: "beep-monitor", len: 0.8, gain: 0.7 },
  { at: T.broca, name: "glitch", len: 0.5 },
  { at: T.wentQuiet, name: "click" },
  { at: T.wentQuiet + 0.1, name: "pop" },
  { at: T.pours, name: "whoosh" },
  { at: T.asks - 0.2, name: "swipe" },
  { at: T.asks, name: "pop" },
  { at: T.barely - 0.4, name: "buzzer-wrong", len: 0.5, gain: 0.5 },
  { at: T.tap + 0.3, name: "ding" },
  { at: T.tap + 0.6, name: "pop" },
];
