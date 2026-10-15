// Short 2 — "The Cyberball Experiment": frisbee in the park → Cyberball (computer / rivals: it still hurt)
// → group-chat study (belong + self-esteem drop) → "your brain just sounds the alarm" → end tag.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { Brain, Maya, Toon, Williams } from "../lib/cast";
import { PAL } from "../lib/palette";
import data from "./vo2.json";
import { BigPhone, Captions, Card, END_TAG, EndTag, FLOOR_Y, ShortShell, Stamp, Txt, Word, captionChunks, ease, lerp, makeWords } from "./kit";

const WORDS = (data as { words: Word[] }).words;
const W = makeWords(WORDS);
const CHUNKS = captionChunks(WORDS);
const T = {
  strangers: W.at("2 strangers"),
  frisbee1: W.at("1 frisbee"),
  kipling: W.at("Kipling Williams"),
  landed: W.at("frisbee landed"),
  threw: W.at("He threw it"),
  join: W.at("join their game"),
  minute: W.at("A minute later"),
  stopped: W.at("stopped throwing"),
  noReason: W.at("No reason"),
  goodbye: W.at("No goodbye"),
  stung: W.at("It stung"),
  cyberball: W.at("called Cyberball"),
  players: W.at("Players told"),
  computer: W.at("just a computer"),
  hurt1: W.at("It still hurt"),
  rivals: W.at("Left out by"),
  disliked: W.at("openly disliked"),
  hurt2: W.at("It still hurt", W.at("openly disliked")),
  chat: W.at("Even in a group chat"),
  stoppedReplying: W.at("quietly stopped replying"),
  worse: W.at("felt worse"),
  belonged: W.at("they belonged"),
  check: W.at("Your brain doesn't check"),
  alarm: W.at("sounds the alarm"),
};
export const S2_END = W.last + END_TAG;
const xfade = (now: number, a: number, b: number, d = 0.25) => ramp(now, a - d, a) * (1 - ramp(now, b - d, b));

// ---------- the park ----------
const WIL = { x: 290, y: FLOOR_Y };
const S1 = { x: 640, y: FLOOR_Y };
const S2 = { x: 950, y: FLOOR_Y };
type Th = { t: number; from: string; to: string };
const THROWS: Th[] = (() => {
  const out: Th[] = [];
  let h = "s1";
  for (let t = 0.3; t < T.landed - 0.5; t += 1.1) {
    const to = h === "s1" ? "s2" : "s1";
    out.push({ t, from: h, to });
    h = to;
  }
  out.push({ t: T.landed, from: h, to: "feet" });
  out.push({ t: T.threw, from: "feet", to: "s1" });
  out.push({ t: T.join - 0.3, from: "s1", to: "w" });
  out.push({ t: T.join + 0.6, from: "w", to: "s2" });
  out.push({ t: T.minute, from: "s2", to: "w" });
  out.push({ t: T.minute + 0.8, from: "w", to: "s1" });
  h = "s1";
  for (let t = T.stopped; t < T.stung; t += 1.0) {
    const to = h === "s1" ? "s2" : "s1";
    out.push({ t, from: h, to });
    h = to;
  }
  return out;
})();
const hand = (k: string) => {
  // hands: strangers hold the left arm out at 60° (scale 1.1), Williams' right arm at 90° (sitting, scale 1.25)
  if (k === "feet") return { x: WIL.x + 120, y: FLOOR_Y - 10 };
  if (k === "w") return { x: WIL.x + 182, y: FLOOR_Y - 228 };
  const s = k === "s1" ? S1 : S2;
  return { x: s.x - 144, y: s.y - 216 };
};
const Frisbee: React.FC<{ readonly now: number }> = ({ now }) => {
  let last: Th | undefined;
  for (const th of THROWS) if (th.t <= now) last = th;
  if (!last) return null;
  const k = Math.min(1, (now - last.t) / 0.8);
  const a = hand(last.from);
  const b = hand(last.to);
  const between = last.from.startsWith("s") && last.to.startsWith("s");
  const x = lerp(a.x, b.x, k);
  const y = lerp(a.y, b.y, k) - Math.sin(k * Math.PI) * (between ? 360 : 140);
  return <ellipse cx={x} cy={y} rx={46} ry={13} fill={PAL.coral} strokeWidth={3} transform={`rotate(${-8 + Math.sin(now * 9) * 4} ${x} ${y})`} />;
};

const Park: React.FC<{ readonly now: number }> = ({ now }) => {
  const hook = popAt(now, 0.1) * (1 - ramp(now, T.kipling - 0.4, T.kipling));
  const tag = popAt(now, T.kipling) * (1 - ramp(now, T.stung - 0.3, T.stung));
  const playing = now > T.join - 0.5 && now < T.stopped;
  const left = now > T.stopped;
  const leave = ease(ramp(now, T.goodbye, T.stung + 0.8));
  const rain = ramp(now, T.stung - 0.1, T.stung + 0.4);
  const cyber = popAt(now, T.cyberball);
  return (
    <g>
      <rect width={1080} height={1920} fill={PAL.skyLight} stroke="none" />
      <circle cx={880} cy={300} r={70} fill={PAL.mustard} />
      <path d="M 0 860 Q 400 760 1080 840 L 1080 1920 L 0 1920 Z" fill={PAL.sageLight} />
      <path d="M 0 1040 Q 500 980 1080 1030 L 1080 1920 L 0 1920 Z" fill={PAL.sage} />
      <g>
        <rect x={130} y={1060} width={320} height={24} rx={6} fill={PAL.wood} />
        <rect x={130} y={1100} width={320} height={24} rx={6} fill={PAL.wood} />
        <rect x={120} y={1134} width={340} height={22} rx={6} fill="#bb8560" />
        <path d="M 150 1156 L 150 1205 M 430 1156 L 430 1205" strokeWidth={6} />
      </g>
      <Williams x={WIL.x} y={WIL.y} scale={1.25} sitting facing={1} expression={left ? (now > T.noReason ? "sad" : "worried") : playing ? "grin" : "happy"} rightArm={playing || (now > T.threw && now < T.threw + 0.8) ? 90 : 20} />
      {[S1, S2].map((s, i) => (
        <Toon key={i} x={s.x + leave * 400} y={s.y} scale={1.1} body={i ? "dress" : "shirt"} color={i ? PAL.sky : PAL.orange} hair={i ? "bob" : "short"} hairColor={i ? "#24170f" : "#3b2a20"} facing={leave > 0 ? 1 : -1} walkPhase={leave > 0 && leave < 1 ? now * 6 + i : undefined} expression="happy" leftArm={60} opacity={1 - ramp(leave, 0.7, 1)} />
      ))}
      <Frisbee now={now} />
      {rain > 0.01 && (
        <g opacity={rain} transform={`translate(${WIL.x} ${FLOOR_Y - 520 + Math.sin(now * 3) * 4})`}>
          <path d="M -80 22 Q -88 -12 -50 -14 Q -36 -48 0 -38 Q 34 -54 52 -20 Q 90 -20 82 22 Z" fill="#c9d3dc" strokeWidth={3} />
          {[-40, 0, 40].map((dx, i) => (
            <path key={dx} d={`M ${dx} ${36 + ((now * 120 + i * 20) % 56)} l -4 16`} stroke={PAL.blue} strokeWidth={4} />
          ))}
        </g>
      )}
      <Card x={540} y={330} w={860} h={150} s={hook}>
        <Txt y={26} t="IGNORED BY STRANGERS?" size={64} />
      </Card>
      <Card x={WIL.x} y={FLOOR_Y - 470} w={300} h={64} s={tag} fill={PAL.mustard}>
        <Txt y={14} t="K. WILLIAMS" size={38} />
      </Card>
      <Card x={540} y={330} w={560} h={130} s={cyber} fill={PAL.coral}>
        <Txt y={24} t="CYBERBALL" size={72} c={PAL.paper} />
      </Card>
    </g>
  );
};

// ---------- the arcade ----------
const P = [
  { x: 330, y: 790 },
  { x: 750, y: 790 },
];
const MAYA = { x: 540, y: 1150 };
const Robot: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly facing: 1 | -1 }> = ({ x, y, s, facing }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={3 / s}>
    <path d="M -14 0 L -14 -120 M 14 0 L 14 -120" strokeWidth={14} />
    <path d="M -14 0 L -14 -120 M 14 0 L 14 -120" stroke="#9aa5b1" strokeWidth={10} />
    <rect x={-40} y={-250} width={80} height={130} rx={12} fill="#b8c2cc" />
    <path d={`M ${40 * facing} -230 L ${130 * facing} -240`} strokeWidth={12} />
    <rect x={-46} y={-340} width={92} height={80} rx={14} fill="#d5dde4" />
    <path d="M 0 -340 L 0 -366" />
    <circle cx={0} cy={-370} r={7} fill={PAL.orange} />
    <rect x={-28} y={-312} width={18} height={14} rx={3} fill={PAL.blue} />
    <rect x={10} y={-312} width={18} height={14} rx={3} fill={PAL.blue} />
  </g>
);
const Arcade: React.FC<{ readonly now: number }> = ({ now }) => {
  const robots = now > T.computer - 0.3 && now < T.rivals - 0.1;
  const rivals = now > T.rivals - 0.1;
  const hand = [
    { x: P[0].x + 110, y: P[0].y - 190 },
    { x: P[1].x - 110, y: P[1].y - 190 },
  ];
  const cyc = (now - T.cyberball) / 0.9;
  const leg = Math.floor(cyc) % 2;
  const f = cyc - Math.floor(cyc);
  const a = hand[leg];
  const b = hand[1 - leg];
  const bx = lerp(a.x, b.x, f);
  const by = lerp(a.y, b.y, f) - Math.sin(f * Math.PI) * 110;
  const s1 = popAt(now, T.hurt1) * (1 - ramp(now, T.rivals - 0.2, T.rivals));
  const s2 = popAt(now, T.hurt2);
  const marquee = rivals ? "TEST 2 · RIVALS" : robots ? "TEST 1 · A COMPUTER" : "CYBERBALL";
  return (
    <g>
      <rect width={1080} height={1920} fill={PAL.navy} stroke="none" />
      <rect x={60} y={230} width={960} height={1010} rx={50} fill={PAL.coral} strokeWidth={3} />
      <rect x={100} y={350} width={880} height={850} rx={26} fill={PAL.sky} strokeWidth={3} />
      <rect x={100} y={700} width={880} height={500} fill={PAL.sage} stroke="none" />
      <path d="M 100 700 L 980 700" strokeWidth={3} />
      <rect x={100} y={350} width={880} height={850} rx={26} fill="none" strokeWidth={3} />
      <rect x={250} y={250} width={580} height={76} rx={20} fill={PAL.mustard} strokeWidth={3} />
      <Txt x={540} y={302} t={marquee} size={44} />
      {P.map((p, i) => (
        <g key={i}>
          <ellipse cx={p.x} cy={p.y} rx={90} ry={20} fill={PAL.mustard} strokeWidth={3} />
          {robots ? (
            <Robot x={p.x} y={p.y} s={0.75} facing={i ? -1 : 1} />
          ) : (
            <Toon x={p.x} y={p.y} scale={0.75} body="shirt" color={rivals ? PAL.navy : i ? PAL.orange : PAL.blue} hair="short" hairColor={i ? "#7a4a22" : "#2b1d14"} facing={i ? -1 : 1} expression={rivals ? "smug" : "grin"} rightArm={i ? 20 : 90} leftArm={i ? 90 : 20} />
          )}
          {rivals && (
            <g transform={`translate(${p.x} ${p.y - 165})`}>
              <rect x={-34} y={-15} width={68} height={30} rx={6} fill={PAL.bad} strokeWidth={2} />
              <Txt y={9} t="RIVAL" size={20} c={PAL.paper} />
            </g>
          )}
        </g>
      ))}
      <ellipse cx={MAYA.x} cy={MAYA.y} rx={100} ry={22} fill={PAL.mustard} strokeWidth={3} />
      <Maya x={MAYA.x} y={MAYA.y} scale={0.95} expression={now > T.hurt1 ? "sad" : "worried"} />
      {now > T.cyberball && <circle cx={bx} cy={by} r={26} fill={PAL.coral} strokeWidth={3} />}
      <Stamp x={540} y={440} t="IT STILL HURT" s={s1} size={48} rot={-5} />
      <Stamp x={540} y={440} t="STILL HURT ×2" s={s2} size={48} rot={4} />
    </g>
  );
};

// ---------- the group chat ----------
const MSGS = [
  { t: 0, who: 0, text: "lunch tmrw?" },
  { t: 0.6, who: 1, text: "yes!! 12?" },
  { t: 1.2, who: 2, text: "I'm in 🙂" },
  { t: 1.9, who: 0, text: "12 works" },
  { t: 2.5, who: 2, text: "where?" },
  { t: 3.1, who: 1, text: "usual place" },
  { t: 3.8, who: 2, text: "guys?" },
];
const WHO = [PAL.blue, PAL.teal, PAL.coral];
const Chat: React.FC<{ readonly now: number }> = ({ now }) => {
  const t0 = T.chat;
  const shown = MSGS.filter((m) => t0 + m.t <= now).slice(-6);
  const bars = popAt(now, T.worse);
  const belong = 1 - 0.65 * ramp(now, T.belonged - 0.3, T.belonged + 0.6);
  const esteem = 1 - 0.6 * ramp(now, T.worse, T.worse + 0.8);
  return (
    <g>
      <rect width={1080} height={1920} fill={PAL.sageLight} stroke="none" />
      <BigPhone x={540} y={560} s={1}>
        <rect x={-174} y={-300} width={348} height={86} rx={30} fill={PAL.cream} />
        <Txt y={-244} t="Lunch crew (3)" size={38} />
        {shown.map((m, i) => {
          const mine = m.who === 2;
          const s = popAt(now, t0 + m.t);
          return (
            <g key={m.t} transform={`translate(${mine ? 60 : -60} ${-160 + i * 76}) scale(${s})`}>
              <rect x={-105} y={-28} width={210} height={56} rx={22} fill={WHO[m.who]} stroke={mine && now > T.stoppedReplying ? PAL.bad : PAL.ink} strokeWidth={mine && now > T.stoppedReplying ? 6 : 3} />
              <Txt y={12} t={m.text} size={32} c={PAL.paper} hand />
            </g>
          );
        })}
      </BigPhone>
      {[
        { y: 1000, l: "BELONG", v: belong },
        { y: 1100, l: "SELF-ESTEEM", v: esteem },
      ].map((b) =>
        bars > 0.01 ? (
          <g key={b.l} transform={`translate(540 ${b.y}) scale(${bars})`} strokeWidth={3}>
            <Txt x={-230} y={14} t={b.l} size={40} />
            <rect x={-40} y={-26} width={420} height={52} rx={26} fill={PAL.paper} />
            <rect x={-40} y={-26} width={Math.max(26, 420 * b.v)} height={52} rx={26} fill={b.v > 0.5 ? PAL.good : PAL.orange} />
          </g>
        ) : null,
      )}
    </g>
  );
};

const Alarm: React.FC<{ readonly now: number }> = ({ now }) => {
  const ring = now > T.alarm ? Math.sin(now * 30) * 16 : 0;
  const labels = ["STRANGER", "COMPUTER", "RIVAL"];
  return (
    <g>
      <rect width={1080} height={1920} fill="#f3d6d0" stroke="none" />
      {labels.map((l, i) => (
        <Card key={l} x={540} y={300 + i * 120} w={500} h={96} s={popAt(now, T.check + i * 0.35)}>
          <Txt x={-30} y={18} t={l} size={50} />
          <path d="M 160 -6 L 180 16 L 214 -22" stroke={PAL.good} strokeWidth={9} fill="none" />
        </Card>
      ))}
      <g transform={`translate(540 ${FLOOR_Y})`}>
        <Brain x={0} y={0} scale={1.1} mood="scared" rightArm={130 + ring} leftArm={20} />
        <g transform={`translate(${120 + ring * 0.5} -330)`} strokeWidth={3}>
          <path d="M -46 54 Q -50 -30 0 -38 Q 50 -30 46 54 Z" fill={PAL.mustard} />
          <circle cx={0} cy={60} r={11} fill={PAL.woodDark} />
        </g>
      </g>
    </g>
  );
};

export const Short2: React.FC = () => (
  <ShortShell voice="audio/wi-short2.wav" cues={S2_SFX} bg={PAL.skyLight}>
    {(now) => (
      <>
        {now < T.cyberball + 0.6 && <g opacity={1 - ramp(now, T.cyberball + 0.3, T.cyberball + 0.6)}><Park now={now} /></g>}
        {now > T.cyberball + 0.3 && now < T.chat + 0.05 && <g opacity={xfade(now, T.cyberball + 0.6, T.chat)}><Arcade now={now} /></g>}
        {now > T.chat - 0.3 && now < T.check + 0.05 && <g opacity={xfade(now, T.chat, T.check)}><Chat now={now} /></g>}
        {now > T.check - 0.3 && <g opacity={ramp(now, T.check - 0.25, T.check)}><Alarm now={now} /></g>}
        <Captions now={now} chunks={CHUNKS} stopAt={W.last + 0.1} />
        <EndTag now={now} from={W.last + 0.15} line1="WHY SILENCE HURTS MORE" line2="THAN A FIGHT · FULL VIDEO" />
      </>
    )}
  </ShortShell>
);

export const S2_SFX: SfxCue[] = [
  { at: 0.1, name: "pop" },
  { at: T.kipling, name: "pop-small" },
  { at: T.landed, name: "swipe" },
  { at: T.threw, name: "swipe" },
  { at: T.join, name: "ding" },
  { at: T.minute + 0.8, name: "swipe" },
  { at: T.stopped, name: "click" },
  { at: T.goodbye, name: "whoosh-soft" },
  { at: T.stung, name: "pop-small" },
  { at: T.cyberball, name: "pop" },
  { at: T.cyberball + 0.4, name: "whoosh" },
  { at: T.computer - 0.3, name: "click" },
  { at: T.hurt1, name: "pop" },
  { at: T.rivals - 0.1, name: "click" },
  { at: T.hurt2, name: "pop" },
  { at: T.chat - 0.25, name: "whoosh" },
  ...MSGS.map((m) => ({ at: T.chat + m.t, name: "notification" as const })),
  { at: T.worse, name: "pop-small" },
  { at: T.belonged, name: "click" },
  { at: T.check - 0.25, name: "whoosh-soft" },
  { at: T.check, name: "pop-small" },
  { at: T.check + 0.35, name: "pop-small" },
  { at: T.check + 0.7, name: "pop-small" },
  { at: T.alarm, name: "ding" },
  { at: W.last + 0.15, name: "whoosh" },
];
