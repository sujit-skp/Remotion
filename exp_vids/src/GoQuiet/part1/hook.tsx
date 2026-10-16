// Part 1 · Hook (0:00 – ~0:24): Ethan on his bed at 3:14 with Maya's "Hey, can we talk?" on Seen; typing dots die;
// "You look calm" → push in: the INSIDE panel (Brain sweating, heart 72 → 100+); "What does it cost?";
// split screen with Maya waiting on her sofa (Part 1 callback card, "= INJURY"); "we flip the camera around" → Ethan's side only.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, TITLE_FONT, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { LivingRoom } from "../../WhyIgnoring/lib/places";
import { Brain, Ethan, Maya, PAL } from "../lib/cast";
import { BED_EDGE, Cam04, EthanBedroom, Stage04 } from "../lib/places";
import { at, endOf } from "../lib/words";

export const HOOK_START = 0;
export const HOOK_END = at("What's happening"); // the "other side of the screen" beat starts here

const T = {
  never: at("never say why"),
  why: at("say why") + 0.3,
  heart: at("heart racing"),
  silence: at("that silence"),
  calm: at("You look calm"),
  but: at("But lab sensors"),
  caught: at("caught your heart"),
  racing: at("racing past"),
  hundred: at("one hundred"),
  hundredEnd: endOf("one hundred"),
  cost: at("What does it cost"),
  orMaybe: at("Or maybe"),
  seen: at("marked Seen"),
  cold: at("went cold"),
  lastVideo: at("In our last video"),
  waiting: at("person waiting"),
  hurts: at("hurts like a real injury"),
  injury: at("injury", at("hurts like")),
  today: at("Today, we flip"),
  flip: at("flip the camera"),
  around: endOf("camera around"),
};

const ease = (k: number) => k * k * (3 - 2 * k);
const O = { stroke: PAL.ink, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// Phone held in both hands (origin = between the hands); the screen glows.
const HeldPhone: React.FC = () => (
  <g stroke={PAL.ink} strokeWidth={1.6} strokeLinejoin="round">
    <rect x={-17} y={-38} width={34} height={56} rx={7} fill={PAL.navy} />
    <rect x={-12} y={-32} width={24} height={42} rx={3} fill={PAL.skyLight} />
  </g>
);

// Chat card on the wall (world coords): Maya's message, "Seen 3:14 PM", and Ethan's reply box with typing dots.
const ChatCard: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = popAt(now, 0.2);
  const fade = 1 - ramp(now, T.but - 0.3, T.but + 0.2);
  if (s < 0.01 || fade <= 0) return null;
  const typing = now > 0.7 && now < T.never;
  // on "never say why": the dots turn red, then backspace out one by one (3 → 2 → 1 → none), each with a 1.05 bump
  const dels = DOT_DELS.map((d) => now >= d);
  const left = 3 - dels.filter(Boolean).length;
  const bump = 1 + 0.05 * Math.max(0, ...DOT_DELS.map((d) => (now >= d ? 1 - ramp(now, d, d + 0.18) : 0)));
  return (
    <g transform={`translate(1360 330) scale(${s})`} opacity={fade} {...O}>
      <rect x={-260} y={-170} width={520} height={340} rx={28} fill={PAL.paper} />
      <circle cx={-210} cy={-124} r={20} fill={PAL.coral} />
      <text x={-178} y={-113} fontFamily={TITLE_FONT} fontSize={30} fill={PAL.ink} stroke="none">
        Maya
      </text>
      <path d="M -260 -84 L 260 -84" strokeWidth={1.6} />
      <rect x={-230} y={-62} width={270} height={62} rx={22} fill="#e8e4da" />
      <text x={-95} y={-21} textAnchor="middle" fontFamily={HAND_FONT} fontSize={32} fill={PAL.ink} stroke="none">
        Hey, can we talk?
      </text>
      <text x={-226} y={36} fontFamily={HAND_FONT} fontSize={28} fill={PAL.navy} stroke="none">
        Seen 3:14 PM
      </text>
      {/* Ethan's reply box */}
      <g transform={`translate(0 106) scale(${bump}) translate(0 -106)`}>
        <rect x={-230} y={74} width={460} height={64} rx={22} fill={WHITE_BOX} />
        {typing &&
          [0, 1, 2].map((i) => {
            const b = Math.max(0, Math.sin(now * 9 - i * 0.9));
            return <circle key={i} cx={-180 + i * 34} cy={106 - b * 7} r={9} fill={PAL.blue} stroke="none" />;
          })}
        {!typing && [0, 1, 2].filter((i) => i < left).map((i) => <circle key={i} cx={-180 + i * 34} cy={106} r={9} fill={RED} stroke="none" />)}
        {!typing && left > 0 && <path d={`M ${-180 + left * 34 - 8} 88 L ${-180 + left * 34 - 8} 124`} stroke={PAL.ink} strokeWidth={3} opacity={Math.sin(now * 12) > 0 ? 1 : 0} />}
      </g>
    </g>
  );
};
const WHITE_BOX = "#ffffff";
const RED = "#EF4444";
const DOT_DELS = [T.never + 0.2, T.never + 0.5, T.never + 0.8] as const;

// INSIDE panel (world coords), joined to Ethan's chest by a leader line: Brain sweating at a gauge + the heart-rate badge.
const InsidePanel: React.FC<{ readonly now: number; readonly chest: { x: number; y: number } }> = ({ now, chest }) => {
  const s = popAt(now, T.but + 0.15);
  const out = 1 - ramp(now, T.orMaybe - 0.4, T.orMaybe);
  if (s < 0.01 || out <= 0) return null;
  // 72 → 87 (on "heart") → 100+ (on "one hundred"), the needle easing into each step
  const step = ease(ramp(now, T.heart, T.heart + 0.5)) * 15 + ease(ramp(now, T.hundred, T.hundred + 0.5)) * 17;
  const bpm = Math.round(72 + step);
  const hot = now >= T.hundred;
  const needle = -1.25 + 2.5 * ((72 + step - 72) / 32);
  const beat = 1 + 0.08 * Math.max(0, Math.sin(now * (hot ? 13 : 8)));
  const px = 1150;
  const py = 520;
  return (
    <g opacity={out}>
      <path d={`M ${chest.x + 10} ${chest.y} L ${px - 200} ${py + 40}`} stroke={RED} strokeWidth={4} strokeDasharray="12 8" opacity={s} />
      <circle cx={chest.x + 10} cy={chest.y} r={14} fill={RED} opacity={s} {...O} />
      <g transform={`translate(${px} ${py}) scale(${s})`}>
        <rect x={-200} y={-170} width={400} height={330} rx={28} fill="#2c3e57" {...O} strokeWidth={3} />
        <text x={0} y={-124} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.paper} stroke="none">
          INSIDE
        </text>
        {/* gauge on the panel wall */}
        <g transform="translate(-110 -40)">
          <circle r={46} fill={PAL.navy} {...O} />
          <path d="M -34 10 A 36 36 0 0 1 34 10" fill="none" stroke={PAL.paper} strokeWidth={7} />
          {/* red danger zone at the right end */}
          <path d={`M ${Math.sin(0.55) * 36} ${10 - Math.cos(0.55) * 36} A 36 36 0 0 1 34 10`} fill="none" stroke={RED} strokeWidth={8} />
          <path d={`M 0 10 L ${Math.sin(needle) * 30} ${10 - Math.cos(needle) * 30}`} stroke={hot ? RED : PAL.orange} strokeWidth={5} />
          <circle cx={0} cy={10} r={5} fill={PAL.paper} />
        </g>
        <Brain x={-75} y={140} scale={0.42} mood={hot ? "scared" : "worried"} leftArm={60 + Math.sin(now * 14) * 10} rightArm={150} />
        {/* sweat drops */}
        {[0, 1].map((i) => {
          const k = (now * 1.4 + i * 0.5) % 1;
          return <path key={i} d={`M ${-80 + i * 90} ${-20 + k * 40} q -6 10 0 14 q 6 -4 0 -14 z`} fill={PAL.sky} opacity={ramp(now, T.calm + 1.6, T.caught) * (1 - k)} {...O} strokeWidth={1.4} />;
        })}
        {/* heart-rate badge */}
        <g transform="translate(100 30)">
          <rect x={-80} y={-60} width={160} height={150} rx={20} fill={hot ? "#fde3dc" : PAL.paper} {...O} />
          <path transform={`translate(0 -14) scale(${beat})`} d="M 0 18 C -40 -6 -26 -36 0 -18 C 26 -36 40 -6 0 18 Z" fill={PAL.bad} {...O} />
          <text x={0} y={52} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={38} fill={hot ? PAL.bad : PAL.navy} stroke="none">
            {hot ? "100+" : bpm}
          </text>
          <text x={0} y={80} textAnchor="middle" fontFamily={HAND_FONT} fontSize={24} fill={PAL.navy} stroke="none">
            beats / min
          </text>
        </g>
      </g>
      {/* "What does it cost?" tag under the panel */}
      {now > T.cost && (
        <g transform={`translate(${px} ${py + 230}) scale(${popAt(now, T.cost)}) rotate(-4)`}>
          <path d="M -120 -36 L 110 -36 L 140 0 L 110 36 L -120 36 Z" fill={PAL.mustard} {...O} />
          <circle cx={108} cy={0} r={8} fill={PAL.paper} {...O} />
          <text x={-6} y={13} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={38} fill={PAL.ink} stroke="none">
            COST?
          </text>
        </g>
      )}
    </g>
  );
};

// Part 1 callback card (screen coords, over the split).
const Part1Card: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = popAt(now, T.lastVideo);
  const flip = 1 - ease(ramp(now, T.today + 0.1, T.flip));
  if (s < 0.01 || flip <= 0.01) return null;
  const sub = ramp(now, T.waiting, T.waiting + 0.4);
  // "slam": drops in from 1.6× with a quick settle
  const injK = now < T.injury ? 0 : 1 + 0.6 * Math.max(0, 1 - (now - T.injury) / 0.16) - 0.08 * Math.sin(Math.min(1, (now - T.injury - 0.16) / 0.3) * Math.PI) * (now > T.injury + 0.16 ? 1 : 0);
  return (
    <g transform={`translate(960 300) scale(${s * flip} ${s})`} {...O}>
      <rect x={-290} y={-150} width={580} height={300} rx={26} fill={PAL.paper} strokeWidth={3} />
      <rect x={-270} y={-130} width={300} height={260} rx={16} fill={PAL.skyLight} />
      <circle cx={-120} cy={0} r={46} fill={PAL.coral} />
      <path d="M -136 -24 L -136 24 L -96 0 Z" fill={PAL.paper} />
      <text x={150} y={-60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={46} fill={PAL.navy} stroke="none">
        SIDE A
      </text>
      <text x={150} y={-18} textAnchor="middle" fontFamily={HAND_FONT} fontSize={28} fill={PAL.ink} stroke="none" opacity={sub}>
        the one waiting
      </text>
      {injK > 0.01 && (
        <g transform={`translate(150 66) scale(${injK})`}>
          <rect x={-110} y={-40} width={220} height={80} rx={18} fill={PAL.paper} />
          <rect x={-96} y={-28} width={56} height={56} rx={12} fill={PAL.bad} />
          <path d="M -68 -14 L -68 14 M -82 0 L -54 0" stroke={PAL.paper} strokeWidth={8} strokeLinecap="round" />
          <text x={30} y={12} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={PAL.navy} stroke="none">
            INJURY
          </text>
        </g>
      )}
    </g>
  );
};

export const Hook: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  // split screen: Maya's panel slides in from the left, Ethan's room slides right; reverses on "flip the camera".
  const splitIn = ease(ramp(now, T.orMaybe - 0.15, T.orMaybe + 0.55));
  const splitOut = ease(ramp(now, T.flip, T.flip + 0.75));
  const split = splitIn * (1 - splitOut);
  const shift = 640 * split;
  const scale = 1.35;
  const ethanY = BED_EDGE.y;
  const chest = { x: BED_EDGE.x + 26, y: ethanY - (242 - 70) * scale };
  const calmTag = popAt(now, T.calm);
  const calmOut = 1 - ramp(now, T.orMaybe - 0.5, T.orMaybe);
  const frost = ramp(now, T.cold, T.cold + 0.6) * (1 - ramp(now, T.lastVideo + 0.5, T.lastVideo + 1.4));
  const mayaGlow = ramp(now, T.orMaybe + 0.5, T.orMaybe + 1.2) * (1 + 0.1 * Math.sin(now * 7));
  const halo = 1 + 0.35 * Math.max(0, 1 - Math.abs(now - T.silence - 0.25) / 0.45);
  const shiver = now > T.cold && now < T.cold + 0.7 ? Math.sin(now * 70) * 7 * (1 - (now - T.cold) / 0.7) : 0;
  // window: hidden while the chat card is up and during the split (no half-cut window at the edge)
  const win = Math.min(ramp(now, T.but + 0.25, T.but + 0.8), 1 - Math.min(1, splitIn * 1.5) * (1 - splitOut));
  // viewfinder locking onto Ethan on "flip the camera around"
  const vf = ramp(now, T.flip + 0.2, T.around + 0.1);
  return (
    <Stage04>
      {/* Ethan's side */}
      <g transform={`translate(${shift} 0)`}>
        <Cam04
            now={now}
            keys={[
              [0, 1.12, 870, 560],
              [T.calm, 1.15, 860, 570],
              [T.but, 1.15, 860, 570],
              [T.but + 1.0, 1.5, 930, 610],
              [T.cost + 0.6, 1.5, 930, 610],
              [T.orMaybe, 1.0, 960, 540],
              [T.flip, 1.0, 960, 540],
              [T.around, 1.22, 790, 640],
              [HOOK_END, 1.22, 790, 640],
            ]}
          >
            <EthanBedroom time="3:14" win={win}>
              <ChatCard now={now} />
              <Ethan
                x={BED_EDGE.x + shiver}
                y={ethanY}
                scale={scale}
                sitting
                expression={now < T.cost ? "neutral" : now < T.cold ? "worried" : "sad"}
                hold={<HeldPhone />}
              />
              {calmTag > 0.01 && calmOut > 0 && (
                <g transform={`translate(560 420) scale(${calmTag})`} opacity={calmOut}>
                  <rect x={-150} y={-34} width={300} height={68} rx={18} fill={PAL.paper} {...O} />
                  <text x={0} y={12} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.blue} stroke="none">
                    OUTSIDE: CALM
                  </text>
                </g>
              )}
              <InsidePanel now={now} chest={chest} />
              {vf > 0 && (
                <g opacity={Math.min(1, vf * 3)} transform={`translate(${BED_EDGE.x} 700) scale(${1 + 0.5 * (1 - ease(vf))}) translate(${-BED_EDGE.x} -700)`}>
                  {[
                    [-1, -1],
                    [1, -1],
                    [-1, 1],
                    [1, 1],
                  ].map(([sx, sy]) => {
                    const cx = BED_EDGE.x + 40 + sx * 190;
                    const cy = 700 + sy * 230;
                    const d = `M ${cx} ${cy - sy * 50} L ${cx} ${cy} L ${cx - sx * 50} ${cy}`;
                    return (
                      <g key={`${sx}${sy}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
                        <path d={d} stroke={PAL.ink} strokeWidth={11} />
                        <path d={d} stroke={PAL.paper} strokeWidth={6} />
                      </g>
                    );
                  })}
                  <circle cx={BED_EDGE.x - 120} cy={485} r={9} fill={RED} opacity={vf >= 1 && Math.sin(now * 8) > 0 ? 1 : 0} stroke="none" />
                </g>
              )}
            </EthanBedroom>
          </Cam04>
        {/* "went cold": a cool tint + frost over Ethan's half */}
        {frost > 0 && (
          <g opacity={frost}>
            <rect x={0} y={0} width={1920} height={1080} fill={PAL.sky} opacity={0.45} stroke="none" />
            {[
              [420, 150],
              [1500, 200],
              [1180, 860],
            ].map(([fx, fy], i) => (
              <g key={i} transform={`translate(${fx} ${fy}) rotate(${now * 20 + i * 30})`} strokeLinecap="round">
                {[0, 60, 120].map((a) => (
                  <path key={a} d="M -28 0 L 28 0" transform={`rotate(${a})`} stroke="#38BDF8" strokeWidth={11} />
                ))}
                {[0, 60, 120].map((a) => (
                  <path key={a} d="M -28 0 L 28 0" transform={`rotate(${a})`} stroke={PAL.paper} strokeWidth={5} />
                ))}
              </g>
            ))}
          </g>
        )}
      </g>

      {/* Maya's side (Story 04's living room, the Part 1 callback), sliding in from the left */}
      {split > 0.001 && (
        <g transform={`translate(${-960 + 960 * split} 0)`}>
          <defs>
            <clipPath id="gq-left">
              <rect x={0} y={0} width={960} height={1080} />
            </clipPath>
          </defs>
          <g clipPath="url(#gq-left)">
            <g transform="translate(-520 0)">
              <LivingRoom>
                <circle cx={1000} cy={690} r={150 * mayaGlow * halo} fill={PAL.orange} opacity={(0.3 + 0.2 * (halo - 1)) * Math.min(1, mayaGlow)} stroke="none" />
                <Maya x={1000} y={905} scale={1.3} sitting facing={1} expression="worried" hold={<HeldPhone />} />
                {now > T.seen && (
                  <g transform={`translate(1000 400) scale(${popAt(now, T.seen)})`} {...O}>
                    <rect x={-150} y={-38} width={300} height={76} rx={20} fill={PAL.paper} />
                    <text x={0} y={12} textAnchor="middle" fontFamily={HAND_FONT} fontSize={34} fill={PAL.navy} stroke="none">
                      Seen 3:14 PM
                    </text>
                  </g>
                )}
              </LivingRoom>
            </g>
          </g>
          <path d="M 960 0 L 960 1080" stroke={PAL.paper} strokeWidth={14} />
          <path d="M 960 0 L 960 1080" stroke={PAL.ink} strokeWidth={2.2} transform="translate(-7 0)" />
          <path d="M 960 0 L 960 1080" stroke={PAL.ink} strokeWidth={2.2} transform="translate(7 0)" />
        </g>
      )}

      <Part1Card now={now} />

    </Stage04>
  );
};

export const HOOK_SFX: SfxCue[] = [
  { at: 0.2, name: "notification" },
  { at: 0.75, name: "typing", len: Math.max(0.5, T.never - 0.8) },
  { at: DOT_DELS[0], name: "click" },
  { at: DOT_DELS[1], name: "click" },
  { at: DOT_DELS[2], name: "click" },
  { at: T.calm, name: "pop-small" },
  { at: T.but, name: "whoosh-soft" },
  { at: T.but + 0.2, name: "pop" },
  { at: T.racing - 0.3, name: "heartbeat", len: 2.2 },
  { at: T.hundred + 0.05, name: "ding" },
  { at: T.cost, name: "pop-small" },
  { at: T.orMaybe - 0.15, name: "swipe" },
  { at: T.seen, name: "notification1" },
  { at: T.cold, name: "whoosh-soft" },
  { at: T.lastVideo, name: "pop" },
  { at: T.waiting, name: "pop-small" },
  { at: T.silence + 0.2, name: "whoosh-soft" },
  { at: T.injury, name: "thud-synth" },
  { at: T.today + 0.1, name: "swipe" },
  { at: T.flip, name: "whoosh" },
  { at: T.around - 0.1, name: "camera-shutter" },
];
