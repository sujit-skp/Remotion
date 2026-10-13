// Part 1 · Hook (0:00 – 0:17): Maya on the sofa, message left on "Seen", the Brain's alarm,
// the 2003 UCLA scan card, and "the same alarm as a real injury".
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, TITLE_FONT, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, Maya } from "../lib/cast";
import { Cam04, LivingRoom, SOFA_SPOT, Stage04 } from "../lib/places";
import { PAL } from "../lib/palette";
import { at, endOf } from "../lib/words";

export const HOOK_START = 0;
export const HOOK_END = at("We're told the silent"); // 17.1 s, the turn starts here

const T = {
  dying: at("dying"),
  seen: at("Seen"),
  y2003: at("In 2003"),
  scans: at("scans"),
  but: at("But what does"),
  cost: at("cost you"),
  nervous: at("To your nervous"),
  leftOnSeen: at("left on Seen"),
  rude: at("just rude"),
  sets: at("It sets off"),
  alarm: at("alarm as a"),
  injury: at("real injury"),
  injuryEnd: endOf("real injury"),
};

// Phone held in front of the chest with both hands (origin = between the hands), screen glowing.
const HeldPhone: React.FC = () => (
  <g stroke={PAL.ink} strokeWidth={1.6} strokeLinejoin="round">
    <rect x={-17} y={-38} width={34} height={56} rx={7} fill={PAL.navy} />
    <rect x={-12} y={-32} width={24} height={42} rx={3} fill={PAL.skyLight} />
  </g>
);

// Readable chat card in the wall space (world coords).
const ChatCard: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = popAt(now, 0.25);
  const seen = popAt(now, T.seen);
  const ring = ramp(now, T.leftOnSeen, T.leftOnSeen + 0.6);
  return (
    <g transform={`translate(1440 340) scale(${s})`} stroke={PAL.ink} strokeWidth={2.2} strokeLinejoin="round">
      <rect x={-230} y={-150} width={460} height={300} rx={26} fill={PAL.paper} />
      <circle cx={-180} cy={-104} r={20} fill={PAL.blue} />
      <text x={-148} y={-94} fontFamily={TITLE_FONT} fontSize={30} fill={PAL.ink} stroke="none">
        Ethan
      </text>
      <path d="M -230 -62 L 230 -62" strokeWidth={1.6} />
      <rect x={-40} y={-36} width={240} height={64} rx={22} fill={PAL.blue} />
      <text x={80} y={6} textAnchor="middle" fontFamily={HAND_FONT} fontSize={32} fill={PAL.paper} stroke="none">
        Hey, can we talk?
      </text>
      <g opacity={seen} transform={`translate(110 74) scale(${0.6 + 0.4 * seen})`}>
        <text x={0} y={0} textAnchor="middle" fontFamily={HAND_FONT} fontSize={30} fill={PAL.navy} stroke="none">
          Seen 3:14 PM
        </text>
        <ellipse cx={0} cy={-10} rx={92 * ring} ry={30 * ring} fill="none" stroke={PAL.bad} strokeWidth={4} opacity={ring > 0 ? 1 : 0} />
      </g>
    </g>
  );
};

// "2003 · UCLA" scan card over the window (fades before the camera pushes in).
const ScanCard: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = popAt(now, T.y2003);
  const out = 1 - ramp(now, T.but - 0.2, T.but + 0.3);
  const glow = ramp(now, T.scans, T.scans + 0.5);
  if (s < 0.01 || out <= 0) return null;
  return (
    <g transform={`translate(400 330) scale(${s})`} opacity={out} stroke={PAL.ink} strokeWidth={2.2}>
      <rect x={-150} y={-120} width={300} height={240} rx={20} fill={PAL.paper} />
      <ellipse cx={0} cy={-20} rx={95} ry={66} fill="#f2b8c6" />
      <path d="M -60 -40 Q -20 -70 30 -40 M -70 0 Q -20 -14 40 4" fill="none" strokeWidth={1.6} />
      <circle cx={20} cy={-36} r={34} fill={PAL.orange} opacity={glow * 0.35} stroke="none" />
      <ellipse cx={20} cy={-36} rx={20} ry={14} fill={PAL.bad} opacity={glow} stroke="none" />
      <text x={0} y={92} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.navy} stroke="none">
        2003 · UCLA
      </text>
    </g>
  );
};

// "= INJURY" first-aid card under the chat card.
const InjuryCard: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = popAt(now, T.alarm);
  if (s < 0.01) return null;
  return (
    <g transform={`translate(1480 640) scale(${s})`} stroke={PAL.ink} strokeWidth={2.2}>
      <rect x={-200} y={-58} width={400} height={116} rx={22} fill={PAL.paper} />
      <rect x={-170} y={-38} width={76} height={76} rx={14} fill={PAL.bad} />
      <path d="M -132 -20 L -132 20 M -152 0 L -112 0" stroke={PAL.paper} strokeWidth={9} strokeLinecap="round" />
      <text x={50} y={14} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={PAL.navy} stroke="none">
        = INJURY
      </text>
    </g>
  );
};

// Maya paces in front of the sofa, staring at her phone: [time, x] stops; she walks between them.
const PACE: readonly (readonly [number, number])[] = [
  [0, 900],
  [1.9, 1060],
  [2.5, 1060],
  [5.4, 820],
  [6.0, 820],
  [T.leftOnSeen - 0.6, 980],
];
const easeIO = (k: number) => k * k * (3 - 2 * k);
const paceAt = (now: number) => {
  for (let i = 0; i < PACE.length - 1; i++) {
    const [ta, xa] = PACE[i];
    const [tb, xb] = PACE[i + 1];
    if (now >= ta && now < tb) {
      const moving = xa !== xb;
      return { x: xa + (xb - xa) * easeIO((now - ta) / (tb - ta)), moving, dir: (xb >= xa ? 1 : -1) as 1 | -1 };
    }
  }
  const last = PACE[PACE.length - 1];
  return { x: last[1], moving: false, dir: 1 as const };
};

export const Hook: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const p = paceAt(now);
  // facing: the walking direction; when standing, keep the last direction
  const facing: 1 | -1 = p.moving ? p.dir : now < 2.5 ? 1 : now < 6.0 ? -1 : 1;
  const mayaY = SOFA_SPOT.y + 15;
  const chest = { x: p.x, y: mayaY - 246 * 1.3 };
  const pulse = ramp(now, T.cost, T.cost + 0.4) * (1 + 0.12 * Math.sin(now * 7));
  const alarmUp = ramp(now, T.sets, T.alarm);
  const brainIn = popAt(now, T.dying - 0.1);
  const shake = now > T.dying && now < T.seen + 0.6 ? Math.sin(now * 40) * 6 : 0;
  const worried = now >= T.seen;
  return (
    <Stage04>
    <LivingRoom>
      <Cam04
        now={now}
        keys={[
          [0, 1.08, 1000, 545],
          [T.but - 0.1, 1.1, 980, 545],
          [T.cost + 0.4, 1.26, 1020, 570],
          [T.leftOnSeen, 1.22, 1110, 560],
          [T.injuryEnd, 1.18, 1110, 560],
          [HOOK_END, 1.05, 990, 540],
        ]}
      >
        <ScanCard now={now} />
        <g opacity={1 - ramp(now, HOOK_END - 0.9, HOOK_END - 0.2)}>
          <ChatCard now={now} />
          <InjuryCard now={now} />
        </g>
        {/* Brain on the floor, left of the sofa */}
        {brainIn > 0.01 && (
          <g transform={`translate(${590 + shake} 915) scale(${brainIn})`}>
            <Brain x={0} y={0} scale={0.62} mood={worried ? "scared" : "shock"} leftArm={140 + Math.sin(now * 18) * 12} rightArm={140 - Math.sin(now * 18) * 12} />
          </g>
        )}
        {/* the alarm: a soft pulsing glow behind her body */}
        {pulse > 0 && (
          <circle cx={chest.x} cy={chest.y} r={(125 + 70 * alarmUp) * pulse} fill={PAL.orange} opacity={0.3} stroke="none" />
        )}
        <Maya
          x={p.x}
          y={mayaY}
          scale={1.3}
          facing={facing}
          walkPhase={p.moving ? now * 7 : undefined}
          expression={now < T.seen ? "neutral" : now < T.sets ? "worried" : "sad"}
          hold={<HeldPhone />}
        />
      </Cam04>
    </LivingRoom>
    </Stage04>
  );
};

export const HOOK_SFX: SfxCue[] = [
  { at: 0.25, name: "pop-small" },
  { at: T.dying - 0.05, name: "ding" },
  { at: T.seen, name: "notification" },
  { at: T.y2003, name: "pop" },
  { at: T.scans, name: "click" },
  { at: T.but, name: "whoosh-soft" },
  { at: T.cost, name: "pop-small" },
  { at: T.nervous, name: "click" },
  { at: T.leftOnSeen, name: "marker" },
  { at: T.alarm, name: "pop" },
  { at: T.injury, name: "ding" },
  { at: HOOK_END - 0.8, name: "whoosh-soft" },
];
