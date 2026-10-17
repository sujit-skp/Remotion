// Short 3 — "Fight vs. The Silence Vacuum" (user's spec, Short03_SilenceVacuum).
// LOUD FIGHT vs TOTAL SILENCE cards (+ INJURY, 0 DATA) → Maya & Ethan argue, bubbles become SIGNAL RECEIVED ✓ →
// stress curve peaks and RESOLVED → curve snaps, Maya alone, VACUUM grows → Seen 3:14 + 3 worst-story clouds →
// whip down to Ethan: OUTSIDE: CALM, shockwave rings, 100+ → TOP/BOTTOM: NO SIGNAL / TOO MUCH NOISE → BREAK THE SILENCE LOOP.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { LivingRoom } from "../../WhyIgnoring/lib/places";
import { Brain, Ethan, Maya, PAL } from "../lib/cast";
import { Apartment, BED_EDGE, EthanBedroom } from "../lib/places";
import { HeartBadge, HeldPhone, O, RED, ease } from "../lib/props";
import data from "./vo3.json";
import { CX, Captions, END_TAG, EndPill, Half, SPLIT_CAPTION_Y, SetView, ShortShell, TopMaya, Txt, Word, captionChunks, makeWords } from "./kit";

const WORDS = (data as { words: Word[] }).words;
const W = makeWords(WORDS);
const CHUNKS = captionChunks(WORDS);
const T = {
  more: W.at("hurt you more"),
  zero: W.at("With zero data"),
  guessing: W.at("never stops guessing"),
  normal: W.at("In a normal fight"),
  angry: W.at("angry reply"),
  data: W.at("data", W.at("something")),
  stand: W.at("You know where"),
  peaks: W.at("body peaks"),
  storm: W.at("storm passes"),
  but: W.at("But when someone"),
  vacuum: W.at("creates a vacuum"),
  staring: W.at("Staring at Seen"),
  nothing: W.at("nothing to go on"),
  worst: W.at("worst possible story"),
  meanwhile: W.at("Meanwhile"),
  swallowing: W.at("Swallowing the words"),
  shockwave: W.at("whole shockwave"),
  starves: W.at("One person starves"),
  noise: W.at("drowns in noise"),
  tap: W.at("Tap the related"),
};
export const S3_END = W.last + END_TAG;

const Bubble: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly sig: boolean }> = ({ x, y, s, sig }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={3}>
      {sig ? (
        <>
          <rect x={-150} y={-36} width={300} height={72} rx={18} fill={PAL.teal} />
          <Txt y={12} t="SIGNAL ✓" size={36} c="#fff" />
        </>
      ) : (
        <>
          <path d="M -110 -40 L -60 -60 L -20 -36 L 30 -64 L 70 -36 L 120 -50 L 104 0 L 126 40 L 70 30 L 20 60 L -20 34 L -70 60 L -100 30 L -130 40 L -110 0 Z" fill={PAL.orange} />
          <Txt y={14} t="!!" size={46} c={PAL.ink} />
        </>
      )}
    </g>
  );

export const Short3: React.FC = () => (
  <ShortShell voice="audio/gq-short3.wav" cues={S3_SFX} bg="#a8dadc">
    {(now) => {
      const sc1 = now < T.normal - 0.1;
      const sc2 = !sc1 && now < T.but - 0.1;
      const sc3 = !sc1 && !sc2 && now < T.meanwhile - 0.1;
      const sc4 = now >= T.meanwhile - 0.1 && now < T.starves - 0.1;
      const sc5 = now >= T.starves - 0.1;
      const whip = ease(ramp(now, T.meanwhile - 0.1, T.meanwhile + 0.4));
      return (
        <>
          {/* 1 — the two cards */}
          {sc1 && (
            <g>
              <rect width={1080} height={1920} fill="#a8dadc" stroke="none" />
              {[
                { y: 420, t: "LOUD FIGHT", c: PAL.orange, at: 0.1 },
                { y: 800, t: "TOTAL SILENCE", c: "#cfe8f7", at: 0.6 },
              ].map((d, i) => {
                const big = i === 1 ? 1 + 0.15 * ease(ramp(now, T.more, T.more + 0.4)) : 1;
                return (
                  <g key={d.t} transform={`translate(${CX} ${d.y}) scale(${popAt(now, d.at) * big})`} {...O} strokeWidth={4}>
                    <rect x={-360} y={-140} width={720} height={280} rx={36} fill={d.c} />
                    <Txt y={24} t={d.t} size={78} c={PAL.navy} />
                  </g>
                );
              })}
              {now > T.more + 0.3 && (
                <g transform={`translate(${CX + 250} 680) rotate(-8) scale(${1 + 0.6 * Math.max(0, 1 - (now - T.more - 0.3) / 0.15)})`} {...O} strokeWidth={4}>
                  <rect x={-130} y={-46} width={260} height={92} rx={20} fill="#fff" />
                  <rect x={-114} y={-30} width={60} height={60} rx={12} fill={RED} />
                  <path d="M -84 -16 L -84 16 M -100 0 L -68 0" stroke="#fff" strokeWidth={9} />
                  <Txt x={40} y={14} t="INJURY" size={40} c={PAL.navy} />
                </g>
              )}
              {now > T.zero && (
                <g transform={`translate(${CX} 1060) scale(${popAt(now, T.zero)})`} {...O} strokeWidth={4}>
                  <rect x={-200} y={-56} width={400} height={112} rx={56} fill={PAL.navy} />
                  <Txt y={20} t="0 DATA" size={60} c="#fff" />
                </g>
              )}
              {now > T.guessing &&
                [0, 1, 2].map((i) => (
                  <Txt key={i} x={CX - 300 + i * 300} y={1180 - Math.abs(Math.sin(now * 4 + i)) * 30} t="?" size={110} c={PAL.navy} />
                ))}
            </g>
          )}
          {/* 2 — a fight gives data; the stress curve peaks and resolves */}
          {sc2 && (
            <g>
              <SetView fx={945} top="#cfdcef" floor="#b8916f" zoom={1.6 - 0.4 * ease(ramp(now, T.stand - 0.3, T.stand + 0.5))}>
                <Apartment>
                  <Maya x={760} y={905} scale={1.4} facing={1} expression={now < T.stand ? "angry" : "neutral"} leftArm={now < T.data ? 40 + Math.sin(now * 5) * 10 : 14} rightArm={now < T.data ? 60 : 14} />
                  <Ethan x={1130} y={905} scale={1.4} facing={-1} expression={now < T.stand ? "angry" : "neutral"} leftArm={now < T.data ? 50 + Math.sin(now * 5 + 1) * 10 : 14} />
                </Apartment>
              </SetView>
              {now < T.stand &&
                [0, 1, 2].map((i) => {
                  const k = ((now - T.normal) * 0.9 + i / 3) % 1;
                  const x = 260 + 480 * (i % 2 ? 1 - k : k);
                  return <Bubble key={i} x={x} y={260 + i * 70} s={0.9} sig={now > T.data} />;
                })}
              {now >= T.stand && (
                <g transform={`translate(${CX} 420) scale(${popAt(now, T.stand) * 0.75})`} {...O} strokeWidth={4}>
                  <rect x={-400} y={-220} width={800} height={440} rx={30} fill="#1E2436" />
                  <path d="M -340 140 L 340 140" stroke="#5c677d" strokeWidth={3} />
                  {(() => {
                    const k = ramp(now, T.stand, T.storm + 0.8);
                    const pts: string[] = [];
                    for (let i = 0; i <= 40 * k; i++) {
                      const x = -340 + (680 * i) / 40;
                      const u = i / 40;
                      pts.push(`${x} ${140 - Math.exp(-((u - 0.45) ** 2) / 0.02) * 280}`);
                    }
                    return pts.length > 1 ? <polyline points={pts.join(" ")} stroke="#fff" strokeWidth={8} fill="none" /> : null;
                  })()}
                  {now > T.storm && (
                    <g transform={`translate(220 100) scale(${popAt(now, T.storm)})`}>
                      <rect x={-130} y={-34} width={260} height={68} rx={34} fill={PAL.teal} />
                      <Txt y={14} t="RESOLVED" size={40} c="#fff" />
                    </g>
                  )}
                  <Txt y={-170} t="STRESS" size={36} c={PAL.paper} />
                </g>
              )}
            </g>
          )}
          {/* 3 — the vacuum and the worst story */}
          {sc3 && (
            <g>
              <SetView fx={1000} top="#f6dcc3" floor="#d9b48f" zoom={1.7}>
                <LivingRoom>
                  <rect x={0} y={0} width={1920} height={1080} fill="#1E2436" opacity={0.45 * ramp(now, T.vacuum, T.vacuum + 1)} stroke="none" />
                  {now > T.vacuum && <circle cx={1000} cy={700} r={60 + 260 * ease(ramp(now, T.vacuum, T.vacuum + 1.5))} fill="#1E2436" stroke="#38BDF8" strokeWidth={4} opacity={0.9} />}
                  <Maya x={1000} y={905} scale={1.3} sitting facing={1} expression="worried" hold={<HeldPhone />} />
                </LivingRoom>
              </SetView>
              {now > T.vacuum && now < T.staring && <Txt x={CX} y={300} t="VACUUM" size={72} c="#38BDF8" />}
              {now < T.vacuum + 0.4 && now > T.but && (
                <g transform={`translate(${CX} 400) scale(0.75)`} {...O} strokeWidth={4} opacity={1 - ramp(now, T.vacuum, T.vacuum + 0.4)}>
                  <rect x={-360} y={-160} width={720} height={320} rx={30} fill="#1E2436" />
                  <polyline points="-320,120 -200,120 -120,-60 -60,120 0,120" stroke="#fff" strokeWidth={8} />
                  <path d="M 0 120 L 30 220" stroke="#fff" strokeWidth={8} strokeDasharray="10 10" />
                </g>
              )}
              {now > T.staring && (
                <g transform={`translate(${CX} 270) scale(${popAt(now, T.staring)})`} {...O} strokeWidth={3}>
                  <rect x={-200} y={-50} width={400} height={100} rx={26} fill={PAL.paper} />
                  <Txt y={16} t="Seen 3:14 PM" size={50} hand />
                </g>
              )}
              {["THEY HATE ME?", "IT'S OVER?", "MY FAULT?"].map((t, i) => {
                const at = T.nothing + i * 0.6;
                if (now < at) return null;
                const p = [
                  [280, 410],
                  [720, 440],
                  [500, 545],
                ][i];
                return (
                  <g key={t} transform={`translate(${p[0]} ${p[1]}) scale(${popAt(now, at)})`} {...O} strokeWidth={3}>
                    <path d="M -170 40 Q -190 -20 -120 -30 Q -100 -80 -20 -70 Q 50 -100 100 -50 Q 180 -50 170 30 Q 150 70 60 60 L -120 60 Q -170 60 -170 40 Z" fill="#3d405b" />
                    <Txt y={12} t={t} size={38} c="#fff" />
                  </g>
                );
              })}
            </g>
          )}
          {/* 4 — whip down to Ethan */}
          {sc4 && (
            <g transform={`translate(0 ${-400 * (1 - whip)})`}>
              <SetView fx={BED_EDGE.x + 30} top="#d9e6ef" floor="#c9a27e" zoom={1.75}>
                <EthanBedroom time="3:14" win={0} clock={false}>
                  <Ethan x={BED_EDGE.x} y={BED_EDGE.y} scale={1.35} sitting expression="neutral" hold={<HeldPhone />} />
                </EthanBedroom>
              </SetView>
              <g transform={`translate(230 690) scale(${popAt(now, T.meanwhile + 0.5)})`} {...O} strokeWidth={3}>
                <rect x={-160} y={-38} width={320} height={76} rx={38} fill={PAL.paper} />
                <Txt y={14} t="OUTSIDE: CALM" size={38} c={PAL.blue} />
              </g>
              {now > T.swallowing &&
                [0, 1, 2].map((i) => {
                  const k = ((now - T.swallowing) * 1.4 + i / 3) % 1;
                  return <circle key={i} cx={CX - 26} cy={1300 - 162 * 1.35 * 1.75} r={40 + k * 200} stroke={RED} strokeWidth={8} opacity={(1 - k) * 0.9} />;
                })}
              <HeartBadge x={790} y={460} s={popAt(now, T.swallowing + 0.3) * 1.3} text="100+" hot />
            </g>
          )}
          {/* 5 — top/bottom: no signal vs too much noise */}
          {sc5 && (
            <>
              <Half id="s3top" top>
                <rect width={1080} height={960} fill="#f6dcc3" stroke="none" />
                <TopMaya>
                  <LivingRoom>
                    <Maya x={1000} y={905} scale={1.3} sitting facing={1} expression="sad" hold={<HeldPhone />} />
                  </LivingRoom>
                </TopMaya>
                <g transform={`translate(${CX} 250) scale(${popAt(now, T.starves)})`} {...O} strokeWidth={3}>
                  <rect x={-200} y={-50} width={400} height={100} rx={50} fill="#fff" stroke={RED} strokeWidth={6} />
                  <Txt y={18} t="NO SIGNAL" size={50} c={Math.sin(now * 8) > 0 ? RED : "#f5a3a3"} />
                </g>
              </Half>
              <Half id="s3bot" top={false}>
                <rect y={960} width={1080} height={960} fill="#1E2436" stroke="none" />
                <g transform={`translate(${CX} 1130)`}>
                  {Array.from({ length: 16 }, (_, i) => (
                    <path key={i} d={`M -380 ${-120 + i * 26} ${Array.from({ length: 20 }, (_, j) => `L ${-380 + j * 40} ${-120 + i * 26 + Math.sin(now * 20 + i * 3 + j * 2) * 12}`).join(" ")}`} stroke={RED} strokeWidth={3} opacity={0.55 * ramp(now, T.noise - 0.4, T.noise)} />
                  ))}
                  <Brain x={0} y={420} scale={1.0} mood="scared" leftArm={150 + Math.sin(now * 14) * 10} rightArm={150} />
                </g>
                <g transform={`translate(${CX} 1030) scale(${popAt(now, T.noise)})`} {...O} strokeWidth={3}>
                  <rect x={-230} y={-40} width={460} height={80} rx={40} fill={RED} />
                  <Txt y={14} t="TOO MUCH NOISE" size={42} c="#fff" />
                </g>
              </Half>
              <path d="M 0 960 L 1080 960" stroke="#fff" strokeWidth={12} />
            </>
          )}
          <EndPill now={now} from={T.tap + 0.3} text="BREAK THE SILENCE LOOP" color="#0e7490" />
          <Captions now={now} words={WORDS} chunks={CHUNKS} stopAt={T.tap + 0.3} y={sc5 ? SPLIT_CAPTION_Y : undefined} />
        </>
      );
    }}
  </ShortShell>
);

export const S3_SFX: SfxCue[] = [
  { at: 0.1, name: "pop" },
  { at: 0.6, name: "pop" },
  { at: T.more + 0.3, name: "thud-synth" },
  { at: T.zero, name: "pop-small" },
  { at: T.guessing, name: "pop-small" },
  { at: T.normal - 0.1, name: "whoosh" },
  { at: T.angry, name: "pop" },
  { at: T.data, name: "notification" },
  { at: T.stand, name: "swipe" },
  { at: T.storm, name: "ding" },
  { at: T.but - 0.1, name: "whoosh-soft" },
  { at: T.vacuum, name: "tunnel-wind", len: 1.5, gain: 0.6 },
  { at: T.staring, name: "notification1" },
  { at: T.nothing, name: "pop-small" },
  { at: T.nothing + 0.6, name: "pop-small" },
  { at: T.nothing + 1.2, name: "pop" },
  { at: T.meanwhile - 0.1, name: "whoosh" },
  { at: T.meanwhile + 0.5, name: "pop" },
  { at: T.swallowing, name: "heartbeat", len: 2 },
  { at: T.starves - 0.1, name: "swipe" },
  { at: T.noise, name: "glitch", len: 0.8 },
  { at: T.tap + 0.3, name: "pop" },
  { at: T.tap + 0.6, name: "pop-small" },
];
