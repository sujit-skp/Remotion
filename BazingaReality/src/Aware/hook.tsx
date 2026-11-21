// Story 08 · hook + turn (0:00 → just before "Meet Ethan"). Beat table: Stories/08 WhyBeingToAwareHurts/hook-plan.md.
//  1 "You clock one fake smile…"            Flow party POV, slow push; rings on the smile, the couple, the bulb; dims
//  2 "Why can't your brain stop? Harvard…"  dark slate radar; Bazi (the host) slides in; HARVARD · 2003
//  3 "During World War Two… angels."         real 1945 photo (IWM CH 15332): wide, then push to her screen
//  4 "…birds… a single gannet… Dover."       2D Dover cliffs + radar mast; a gannet glides; ANGEL = 1 BIRD; Bazi points
//  5 "A radar sensitive enough…"             real 1944 radar scope → zoom into it, it becomes our 2D radar (BIRD · RAIN · WAVES)
//  6 "Some people… Maybe you're one…"        the radar shrinks into the sweep around Ethan's head
//  7 "In our video… Seen at 3:14 PM."        Maya (Story 04) walks in with her phone; the Seen card pops
//  8 "Today, the whole room is the message." the card bursts into ~40 bubbles around Ethan
//  9 "Four reasons… three ways…"             HeadDive into Ethan's head: the four doors light on their words; glide to the
//                                            RADAR dial, which turns down; Bazi presents from the right
// Every beat is anchored to a spoken word (words.ts). Bazi is the only mouth that moves (narrator lip-sync).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../ExtremeWealth/lib/theme";
import { SceneDef } from "../ExtremeWealth/Timeline";
import { CamKey, camAt } from "../WhenYouDie/lib/camera";
import { Brain, Ethan, Maya, PAL } from "./lib/cast";
import { HostLive } from "./lib/host";
import { FourDoors, RadarDial, TargetRing } from "./lib/panels";
import { FEET, Phone, Window } from "./lib/places";
import { HeadDive } from "./lib/transitions";
import { ArchivePhoto, EraBadge, HandCaption, Txt } from "./lib/ui";
import { at, endOf } from "./lib/words";

const INK = PAL.ink;
const O = {
  stroke: INK,
  strokeWidth: 2.2,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};
const smooth = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export const HOOK_START = 0;
const T = {
  fake: at("fake smile"),
  nobody: at("Nobody else does"),
  costs: at("But it costs you"),
  why: at("Why can't your brain stop"),
  whyEnd: endOf("Why can't your brain stop"),
  harvard: at("Harvard measured it"),
  ww2: at("During World War Two"),
  angels: at("angels", at("They called them")),
  angelsEnd: endOf("angels", at("They called them")),
  many: at("Many of the angels"),
  birds: at("to be birds"),
  gannet: at("single gannet"),
  dover: at("near Dover"),
  radar: at("A radar sensitive enough"),
  bomber: at("catch a bomber"),
  everything: at("catches everything else"),
  some: at("Some people walk around"),
  maybe: at("Maybe you're one of them"),
  video: at("In our video about"),
  maya: at("Maya stared"),
  seen: at("said Seen"),
  today: at("Today, the whole room"),
  message: at("is the message"),
  four: at("There are four reasons"),
  gate: at("An open gate"),
  mirror: at("A mirror"),
  alarm: at("An old alarm"),
  bill: at("And a bill"),
  late: at("three hours late"),
  byEnd: at("By the end"),
  turn: at("turn the radar down"),
  gives: endOf("what it gives you"),
  meet: at("Meet Ethan"),
};
export const HOOK_END = T.meet - 0.02;

// Scene windows (absolute voice seconds); each boundary sits in a pause.
const B = {
  s2: T.why - 0.25,
  s3: T.ww2 - 0.3,
  s4: T.many - 0.3,
  s5: T.radar - 0.3,
  s6: T.some - 0.3,
  s7: T.video - 0.3,
  s8: T.today - 0.3,
  s9: T.four - 0.3,
};

const Svg: React.FC<{ readonly children: React.ReactNode }> = ({
  children,
}) => (
  <svg
    viewBox="0 0 1920 1080"
    width={1920}
    height={1080}
    style={{ position: "absolute", inset: 0 }}
  >
    {children}
  </svg>
);
/** ArchivePhoto translate that keeps frame point (px, py) still while scaling to z. */
const toward = (z: number, px: number, py: number) => ({
  z,
  x: -(px - 960) * (z - 1),
  y: -(py - 540) * (z - 1),
});
/** Where a frame point lands after toward(z, px, py) (to keep overlays on the photo while it zooms). */
const onPhoto = (z: number, px: number, py: number, x: number, y: number) => ({
  x: (x - 960) * z + 960 - (px - 960) * (z - 1),
  y: (y - 540) * z + 540 - (py - 540) * (z - 1),
});
/** A paper label chip centred at (x, y). */
const Chip: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly t: string;
  readonly p: number;
  readonly size?: number;
  readonly color?: string;
}> = ({ x, y, t, p, size = 32, color = INK }) =>
  p > 0.01 ? (
    <g
      transform={`translate(${x} ${y}) scale(${Math.min(1.1, p)})`}
      opacity={Math.min(1, p * 1.5)}
    >
      <rect
        x={-t.length * size * 0.31 - 26}
        y={-size * 0.95}
        width={t.length * size * 0.62 + 52}
        height={size * 1.75}
        rx={14}
        fill={PAL.paper}
        {...O}
        strokeWidth={2.6}
      />
      <Txt x={0} y={size * 0.32} t={t} size={size} color={color} />
    </g>
  ) : null;

// ================================================================ 1 · the party POV (Flow still)
const PARTY_FOCUS = { x: 1100, y: 420 };
const RINGS = [
  { at: T.fake, x: 797, y: 408, r: 72, label: "MOUTH ONLY", lx: 470, ly: 330 },
  {
    at: T.nobody,
    x: 1421,
    y: 574,
    r: 190,
    label: "TOO FAR APART",
    lx: 1120,
    ly: 880,
  },
  {
    at: T.nobody + 0.7,
    x: 1516,
    y: 166,
    r: 66,
    label: "FLICKER",
    lx: 1516,
    ly: 290,
  },
];
const PartyScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  const p = (now - t0) / (t1 - t0);
  const z = 1 + 0.07 * smooth(Math.min(1, Math.max(0, p)));
  return (
    <AbsoluteFill>
      <ArchivePhoto
        src="aware/flow/flow1-party-pov-CLEAN.png"
        p={p}
        from={toward(1, PARTY_FOCUS.x, PARTY_FOCUS.y)}
        to={toward(1.07, PARTY_FOCUS.x, PARTY_FOCUS.y)}
        grade={false}
        caption="Illustration · AI image"
      />
      <Svg>
        {RINGS.map((r) => {
          const c = onPhoto(z, PARTY_FOCUS.x, PARTY_FOCUS.y, r.x, r.y);
          const l = onPhoto(z, PARTY_FOCUS.x, PARTY_FOCUS.y, r.lx, r.ly);
          return (
            <g key={r.label}>
              <TargetRing
                x={c.x}
                y={c.y}
                r={r.r * z}
                p={ramp(now, r.at, r.at + 0.55)}
                spin={now * 30}
              />
              <Chip
                x={l.x}
                y={l.y}
                t={r.label}
                p={popAt(now, r.at + 0.45)}
                size={30}
              />
            </g>
          );
        })}
        <rect
          x={0}
          y={0}
          width={1920}
          height={1080}
          fill="#14161f"
          opacity={ramp(now, T.costs, T.costs + 0.9, 0, 0.42)}
          stroke="none"
        />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ shared: the green radar (beats 2, 5, 6)
type Blip = { readonly a: number; readonly d: number; readonly tag?: string };
const BLIPS: readonly Blip[] = [
  { a: 35, d: 0.55, tag: "BIRD" },
  { a: 120, d: 0.72, tag: "RAIN" },
  { a: 200, d: 0.45, tag: "WAVES" },
  { a: 290, d: 0.68, tag: "BIRD" },
  { a: 70, d: 0.85 },
  { a: 160, d: 0.3 },
  { a: 250, d: 0.82 },
  { a: 330, d: 0.38 },
  { a: 15, d: 0.25 },
  { a: 230, d: 0.62 },
];
/** Radar disc centred (cx, cy) radius r. `bg` 0–1 fills the frame with the radar's dark green; `blips` 0–1; `tags` 0–1. */
const Radar: React.FC<{
  readonly now: number;
  readonly cx: number;
  readonly cy: number;
  readonly r: number;
  readonly bg?: number;
  readonly blips?: number;
  readonly tags?: number;
  readonly rim?: boolean;
  /** 1 = solid radar disc; 0 = hollow ring (only the outer band shows, so a face inside stays clear). */
  readonly fill?: number;
}> = ({
  now,
  cx,
  cy,
  r,
  bg = 0,
  blips = 0,
  tags = 0,
  rim = true,
  fill = 1,
}) => {
  const sweep = (now * 140) % 360;
  const hole = r * 0.62 * (1 - fill); // the sweep line starts here (outside the face when hollow)
  return (
    <g>
      {bg > 0 && (
        <rect
          x={-20}
          y={-20}
          width={1960}
          height={1120}
          fill="#123227"
          opacity={bg}
          stroke="none"
        />
      )}
      {rim && <circle cx={cx} cy={cy} r={r + 16} fill={PAL.navy} {...O} />}
      <circle cx={cx} cy={cy} r={r} fill="#163a2e" fillOpacity={fill} {...O} />
      {fill > 0.02 &&
        [0.33, 0.66].map((k) => (
          <circle
            key={k}
            cx={cx}
            cy={cy}
            r={r * k}
            fill="none"
            stroke="#3f8f6a"
            strokeWidth={2}
            opacity={fill}
          />
        ))}
      <path
        d={`M ${cx - r} ${cy} L ${cx + r} ${cy} M ${cx} ${cy - r} L ${cx} ${cy + r}`}
        stroke="#3f8f6a"
        strokeWidth={2}
        opacity={fill}
      />
      {fill > 0.35 ? (
        <g transform={`rotate(${sweep} ${cx} ${cy})`}>
          <path
            d={`M ${cx} ${cy} L ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx - r * Math.sin(0.7)} ${cy - r * Math.cos(0.7)} Z`}
            fill="#7fe0b0"
            opacity={0.28 * fill}
            stroke="none"
          />
          <path
            d={`M ${cx} ${cy - hole} L ${cx} ${cy - r}`}
            stroke="#7fe0b0"
            strokeWidth={Math.max(3, r / 90)}
          />
        </g>
      ) : (
        // hollow (around a face): no sweep line across the body, just a bright dot running along the ring
        <circle
          cx={cx + Math.sin((sweep * Math.PI) / 180) * r}
          cy={cy - Math.cos((sweep * Math.PI) / 180) * r}
          r={9}
          fill="#7fe0b0"
          stroke={INK}
          strokeWidth={1.6}
        />
      )}
      {blips > 0 &&
        BLIPS.map((b, k) => {
          const t = (b.a * Math.PI) / 180;
          const x = cx + Math.sin(t) * b.d * r;
          const y = cy - Math.cos(t) * b.d * r;
          const pulse = 0.6 + 0.4 * Math.sin(now * 5 + k);
          // inner blips would sit on a face inside a hollow radar: fade them with the fill
          const vis = b.d < 0.62 ? blips * fill : blips;
          if (vis <= 0.01) return null;
          return (
            <g key={k} opacity={vis}>
              <circle
                cx={x}
                cy={y}
                r={Math.max(6, r / 32)}
                fill="#b7ffd9"
                opacity={pulse}
                stroke="none"
              />
              {b.tag && tags > 0 && (
                <g opacity={tags}>
                  <rect
                    x={x + 14}
                    y={y - 20}
                    width={b.tag.length * 17 + 24}
                    height={38}
                    rx={10}
                    fill={PAL.paper}
                    {...O}
                  />
                  <Txt
                    x={x + 26}
                    y={y + 8}
                    t={b.tag}
                    size={26}
                    anchor="start"
                    color={PAL.navy}
                  />
                </g>
              )}
            </g>
          );
        })}
    </g>
  );
};

// ================================================================ 2 · the question (dark slate)
const QuestionScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hostIn = smooth(ramp(now, t0 + 0.1, t0 + 0.7));
  return (
    <AbsoluteFill style={{ background: "#dfe7f2" }}>
      <Svg>
        <Radar
          now={now}
          cx={700}
          cy={560}
          r={300}
          blips={ramp(now, t0 + 0.3, t0 + 0.9)}
        />
        <HandCaption
          now={now}
          text="Why can't your brain stop?"
          start={T.why}
          end={T.whyEnd}
          x={700}
          y={175}
          size={68}
          light={false}
        />
        <Chip
          x={700}
          y={960}
          t="HARVARD · 2003"
          p={popAt(now, T.harvard)}
          size={40}
          color={PAL.navy}
        />
        <HostLive
          now={now}
          x={lerp(2150, 1560, hostIn)}
          y={1010}
          scale={0.7}
          facing={-1}
          pose="hips"
          mood={now < T.harvard ? "thinking" : "happy"}
          lookUp={now < T.harvard}
          look={-0.6}
        />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ 3 · WWII radar operator (real photo, two shots)
const OP_SPLIT = (T.ww2 + T.angels) / 2;
const OperatorScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  const shotA = now < OP_SPLIT;
  const credit = "RAF photo, 1945 · Imperial War Museums · public domain";
  return (
    <AbsoluteFill>
      {shotA ? (
        <ArchivePhoto
          src="aware/archival/hook-radar-operator-1945.jpg"
          p={(now - t0) / (OP_SPLIT - t0)}
          from={toward(1, 1160, 360)}
          to={toward(1.06, 1160, 360)}
          caption={credit}
        />
      ) : (
        <ArchivePhoto
          src="aware/archival/hook-radar-operator-1945.jpg"
          p={(now - OP_SPLIT) / (t1 - OP_SPLIT)}
          from={toward(1.1, 700, 554)}
          to={toward(1.32, 700, 554)}
          caption={credit}
        />
      )}
      <Svg>
        <EraBadge text="WWII · BRITISH COAST" pop={popAt(now, T.ww2)} />
        <HandCaption
          now={now}
          text="“angels”"
          start={T.angels}
          end={T.angelsEnd}
          x={330}
          y={960}
          size={74}
        />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ 4 · Dover: the gannet
const Gannet: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s?: number;
  readonly flap: number;
}> = ({ x, y, s = 1, flap }) => {
  const w = Math.sin(flap) * 26;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
      {/* far wing */}
      <path
        d={`M -6 -4 Q -30 ${-30 - w} -86 ${-34 - w * 1.2} L -76 ${-22 - w} Q -40 -6 -6 4 Z`}
        fill="#f4f4f0"
      />
      <path
        d={`M -86 ${-34 - w * 1.2} L -76 ${-22 - w} L -100 ${-30 - w * 1.2} Z`}
        fill={INK}
      />
      {/* body + tail */}
      <path
        d="M -70 2 Q -30 -16 30 -10 Q 52 -8 62 -2 Q 50 10 20 12 Q -30 14 -70 2 Z"
        fill="#ffffff"
      />
      <path d="M -70 2 L -92 -4 L -88 10 Z" fill="#ffffff" />
      {/* buttery head + long grey bill */}
      <circle cx={56} cy={-8} r={13} fill="#f3dc9a" />
      <path d="M 66 -10 L 98 -4 L 66 -2 Z" fill="#9aa3ad" />
      <circle cx={58} cy={-11} r={2.4} fill={INK} stroke="none" />
      {/* near wing */}
      <path
        d={`M -10 0 Q 10 ${24 + w} 70 ${40 + w * 1.2} L 62 ${26 + w} Q 30 6 -2 -6 Z`}
        fill="#ffffff"
      />
      <path
        d={`M 70 ${40 + w * 1.2} L 62 ${26 + w} L 88 ${36 + w * 1.2} Z`}
        fill={INK}
      />
    </g>
  );
};
const FLOCK = [
  [980, 230],
  [1060, 200],
  [1130, 250],
  [1210, 215],
  [1290, 260],
  [1050, 300],
] as const;
const DoverScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  const f = useCurrentFrame();
  const k = smooth(ramp(now, t0, t1));
  const gx = lerp(560, 1240, k);
  const gy = 330 - Math.sin(k * Math.PI) * 50;
  const flock =
    ramp(now, T.birds, T.birds + 0.5) *
    ramp(now, T.gannet, T.gannet + 0.6, 1, 0);
  const pointing = now >= T.gannet - 0.3;
  return (
    <AbsoluteFill style={{ background: "#d7eef8" }}>
      <Svg>
        <defs>
          <linearGradient id="aw-dover-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a9d8f2" />
            <stop offset="1" stopColor="#eaf7fc" />
          </linearGradient>
        </defs>
        <rect
          x={0}
          y={0}
          width={1920}
          height={720}
          fill="url(#aw-dover-sky)"
          stroke="none"
        />
        {/* sea + waves */}
        <rect
          x={0}
          y={690}
          width={1920}
          height={300}
          fill="#4f8fbf"
          stroke="none"
        />
        {[740, 800, 860, 915].map((wy, i) => (
          <path
            key={wy}
            d={`M ${-40 + ((f * (i + 1)) % 80)} ${wy} q 40 -12 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0`}
            stroke="#a8d4ec"
            strokeWidth={3}
            fill="none"
          />
        ))}
        {/* beach strip where Bazi stands */}
        <path
          d="M 1180 1080 Q 1400 960 1920 950 L 1920 1080 Z"
          fill="#f2dfb4"
          {...O}
        />
        {/* the white cliffs with a green top + the Chain Home radar mast */}
        <path
          d="M -40 1080 L -40 540 Q 160 520 360 552 Q 560 560 760 600 L 820 720 L 760 760 L 840 900 L 800 1080 Z"
          fill="#f4f1e8"
          {...O}
        />
        <path
          d="M -40 540 Q 160 520 360 552 Q 560 560 760 600 L 760 616 Q 560 578 360 570 Q 160 540 -40 560 Z"
          fill="#7fbf6a"
          {...O}
        />
        {[620, 700, 790].map((cy) => (
          <path
            key={cy}
            d={`M 120 ${cy} Q 300 ${cy + 20} 520 ${cy - 6}`}
            stroke="#d9d4c6"
            strokeWidth={3}
            fill="none"
          />
        ))}
        <g {...O} fill="none">
          <path d="M 300 556 L 340 170 L 380 556" strokeWidth={4} />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const y0 = 556 - i * 64;
            const y1 = y0 - 64;
            const half = (y: number) => 40 * ((y - 170) / 386);
            return (
              <path
                key={i}
                d={`M ${340 - half(y0)} ${y0} L ${340 + half(y1)} ${y1} M ${340 + half(y0)} ${y0} L ${340 - half(y1)} ${y1} M ${340 - half(y1)} ${y1} L ${340 + half(y1)} ${y1}`}
                strokeWidth={2}
              />
            );
          })}
        </g>
        <rect x={400} y={500} width={90} height={58} fill="#c9b79a" {...O} />
        {/* the flock (birds) then the single gannet */}
        {flock > 0.01 &&
          FLOCK.map(([bx, by], i) => (
            <path
              key={i}
              d={`M ${bx - 16 + k * 60} ${by + Math.sin(now * 6 + i) * 3} q 8 -10 16 0 q 8 -10 16 0`}
              stroke={INK}
              strokeWidth={3}
              fill="none"
              opacity={flock}
            />
          ))}
        <Gannet x={gx} y={gy} s={1.25} flap={now * 7} />
        <TargetRing
          x={gx + 4}
          y={gy}
          r={110}
          p={ramp(now, T.gannet - 0.1, T.gannet + 0.5)}
          spin={now * 40}
        />
        <Chip
          x={gx}
          y={gy - 160}
          t="ANGEL = 1 BIRD"
          p={popAt(now, T.gannet + 0.5)}
          size={36}
        />
        <EraBadge text="1941 · DOVER" pop={popAt(now, T.dover)} />
        <HostLive
          now={now}
          x={1660}
          y={1010}
          scale={0.7}
          facing={-1}
          pose={pointing ? "free" : "hips"}
          rightArm={128}
          leftArm={30}
          pointer={pointing ? "point" : "none"}
          mood="happy"
          lookUp
        />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ 5 · the real radar scope → our 2D radar
// the whole scope photo is shown (contain on black, so its own "6 JUNE 1944 · 0653 HOURS" caption isn't cropped):
// 5760×4404 at scale 0.245 → 1412×1080, 254 px bars; the scope centre sits at (842, 559), radius ≈ 470
const SCOPE = { x: 842, y: 559, r: 470 };
const PpiScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  const dive = smooth(ramp(now, T.everything - 0.1, T.everything + 1.1));
  const z = 1 + 1.2 * dive;
  const photoP = (now - t0) / (t1 - t0);
  const settle = smooth(ramp(now, T.everything + 0.9, t1));
  const cx = lerp(SCOPE.x, 960, settle);
  const cy = lerp(SCOPE.y, 540, settle);
  const r = lerp(SCOPE.r * z, 460, settle);
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          transform: `scale(${z})`,
          transformOrigin: `${SCOPE.x}px ${SCOPE.y}px`,
        }}
      >
        <ArchivePhoto
          src="aware/archival/hook-radar-ppi-1944.jpg"
          fit="contain"
          bg="#000000"
          p={photoP}
          from={toward(1, SCOPE.x, SCOPE.y)}
          to={toward(1.04, SCOPE.x, SCOPE.y)}
          caption={
            dive < 0.05 ? "Radar scope, 6 June 1944 · public domain" : undefined
          }
        />
      </AbsoluteFill>
      <Svg>
        {dive < 0.05 && (
          <EraBadge
            text="1944 · A REAL RADAR SCREEN"
            pop={popAt(now, t0 + 0.2)}
          />
        )}
        <g opacity={dive}>
          <Radar
            now={now}
            cx={cx}
            cy={cy}
            r={r}
            bg={dive}
            blips={ramp(now, T.everything + 0.6, T.everything + 1.0)}
            tags={ramp(now, T.everything + 0.9, T.everything + 1.3)}
            rim={false}
          />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ 6–8 · Ethan's calm room, the radar around his head, Maya, the bubbles
const HEAD = { x: 760, y: 428, r: 66 };
const ROOM_BG = "#e8f0f8";
const Room: React.FC<{ readonly children?: React.ReactNode }> = ({
  children,
}) => (
  <g>
    <rect
      x={-20}
      y={-20}
      width={1960}
      height={800}
      fill={ROOM_BG}
      stroke="none"
    />
    <rect
      x={-20}
      y={780}
      width={1960}
      height={320}
      fill="#c9d4e3"
      stroke="none"
    />
    <path d="M -20 780 L 1940 780" {...O} />
    <Window x={1180} y={150} w={300} h={260} sky="#cfe9f7" />
    {children}
  </g>
);
/** Small "room data" bubbles that ring Ethan (beat 8): speech dots, an eye, a sound wave, a heart. */
const BUBBLES = Array.from({ length: 40 }, (_, i) => {
  const ring = i % 2;
  const a = (i / 40) * Math.PI * 2 + ring * 0.08;
  const rx = 300 + ring * 150 + ((i * 37) % 40);
  const ry = 200 + ring * 80 + ((i * 23) % 30);
  let x = HEAD.x + Math.cos(a) * rx;
  let y = Math.max(200, Math.min(860, HEAD.y + 120 + Math.sin(a) * ry));
  // keep clear of Ethan: ≥ 250 px from his head (the radar ring is 175), and ≥ 230 px to the side of his body
  const d = Math.hypot(x - HEAD.x, y - HEAD.y);
  if (d < 250) {
    x = HEAD.x + ((x - HEAD.x) / (d || 1)) * 250;
    y = HEAD.y + ((y - HEAD.y) / (d || 1)) * 250;
  }
  if (y > HEAD.y + 40 && Math.abs(x - HEAD.x) < 230)
    x = HEAD.x + Math.sign(x - HEAD.x || 1) * 230;
  y = Math.max(200, y);
  return {
    x,
    y,
    kind: i % 4,
    delay: (i % 10) * 0.07 + Math.floor(i / 10) * 0.05,
  };
});
const BubbleIcon: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly kind: number;
  readonly s: number;
}> = ({ x, y, kind, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <rect
      x={-30}
      y={-24}
      width={60}
      height={46}
      rx={14}
      fill={[PAL.paper, PAL.skyLight, "#fde3c8", "#e9def5"][kind]}
    />
    <path
      d="M -8 22 L -14 34 L 4 22 Z"
      fill={[PAL.paper, PAL.skyLight, "#fde3c8", "#e9def5"][kind]}
    />
    {kind === 0 &&
      [-12, 0, 12].map((dx) => (
        <circle key={dx} cx={dx} cy={0} r={3.6} fill={INK} stroke="none" />
      ))}
    {kind === 1 && (
      <g>
        <path
          d="M -16 0 Q 0 -14 16 0 Q 0 14 -16 0 Z"
          fill="#fff"
          strokeWidth={1.8}
        />
        <circle cx={0} cy={0} r={5} fill={INK} stroke="none" />
      </g>
    )}
    {kind === 2 && (
      <path
        d="M -16 0 L -10 0 L -6 -10 L 0 10 L 4 -6 L 8 4 L 16 0"
        fill="none"
        strokeWidth={2.4}
      />
    )}
    {kind === 3 && (
      <path
        d="M 0 10 C -16 -2 -9 -16 0 -8 C 9 -16 16 -2 0 10 Z"
        fill={PAL.coral}
        strokeWidth={1.8}
      />
    )}
  </g>
);
/** The phone card from Story 04 ("Seen 3:14 PM"), centre-top at (x, y). */
const SeenCard: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s: number;
}> = ({ x, y, s }) =>
  s > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
      <rect
        x={-170}
        y={0}
        width={340}
        height={500}
        rx={40}
        fill={PAL.navy}
        strokeWidth={3}
      />
      <rect x={-150} y={30} width={300} height={440} rx={22} fill={PAL.paper} />
      <rect x={-20} y={100} width={150} height={56} rx={22} fill={PAL.blue} />
      <rect x={-60} y={176} width={190} height={56} rx={22} fill={PAL.blue} />
      <Txt
        x={130}
        y={268}
        t="Seen 3:14 PM"
        size={30}
        color="#7d8796"
        anchor="end"
      />
    </g>
  ) : null;

const RadarRoomScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const k = smooth(ramp(now, t0, t0 + 1.4));
  const cx = lerp(960, HEAD.x, k);
  const cy = lerp(540, HEAD.y, k);
  const r = lerp(460, 175, k);
  const hostIn = smooth(ramp(now, t0 + 0.9, t0 + 1.5));
  return (
    <AbsoluteFill>
      <Svg>
        <Room>
          <Ethan
            x={HEAD.x}
            y={FEET}
            scale={1.5}
            expression={now >= T.maybe ? "happy" : "neutral"}
            leftArm={14}
            rightArm={14}
          />
          <g opacity={lerp(1, 0.85, k)}>
            <Radar
              now={now}
              cx={cx}
              cy={cy}
              r={r}
              bg={1 - k}
              blips={1}
              tags={1 - k}
              rim={false}
              fill={1 - k}
            />
          </g>
          {/* the head shows through the shrunken radar */}
          <circle
            cx={HEAD.x}
            cy={HEAD.y}
            r={r}
            fill="none"
            stroke="#2fa37a"
            strokeWidth={5}
            strokeDasharray="6 14"
            opacity={k}
          />
          <HostLive
            now={now}
            x={lerp(2150, 1600, hostIn)}
            y={1010}
            scale={0.7}
            facing={-1}
            pose="hips"
            mood="happy"
            look={-1}
          />
        </Room>
      </Svg>
    </AbsoluteFill>
  );
};

/** The room after beat 6, shared by beats 7–8 (and the outside of the HeadDive). */
const RoomWithEthan: React.FC<{
  readonly now: number;
  readonly maya?: { readonly x: number; readonly walk?: number };
  readonly card?: number;
  readonly bubbles?: number;
  readonly host?: boolean;
}> = ({ now, maya, card = 0, bubbles = 0, host = true }) => (
  <Room>
    <Ethan
      x={HEAD.x}
      y={FEET}
      scale={1.5}
      expression={bubbles > 0.5 ? "worried" : "happy"}
      sweat={bubbles > 0.8 ? 1 : 0}
      leftArm={14}
      rightArm={14}
    />
    <g opacity={0.85}>
      <Radar
        now={now}
        cx={HEAD.x}
        cy={HEAD.y}
        r={175}
        blips={1}
        rim={false}
        fill={0}
      />
    </g>
    <circle
      cx={HEAD.x}
      cy={HEAD.y}
      r={175}
      fill="none"
      stroke="#2fa37a"
      strokeWidth={5}
      strokeDasharray="6 14"
    />
    {maya && (
      <Maya
        x={maya.x}
        y={FEET}
        scale={1.35}
        expression="worried"
        walkPhase={maya.walk}
        hold={<Phone x={0} y={0} s={1} />}
      />
    )}
    <SeenCard x={1150} y={110} s={card} />
    {BUBBLES.map((b, i) => {
      // each bubble pops in place (no flight path, so none ever crosses Ethan)
      const p = Math.min(1, Math.max(0, bubbles * 1.6 - b.delay * 2));
      if (p <= 0.01) return null;
      const pop =
        p < 0.6
          ? smooth(p / 0.6) * 1.15
          : 1.15 - 0.15 * smooth((p - 0.6) / 0.4);
      const blink = 0.85 + 0.15 * Math.sin(now * 4 + i);
      return (
        <BubbleIcon
          key={i}
          x={b.x}
          y={b.y}
          kind={b.kind}
          s={0.9 * blink * pop}
        />
      );
    })}
    {host && (
      <HostLive
        now={now}
        x={1600}
        y={1010}
        scale={0.7}
        facing={-1}
        pose="hips"
        mood={bubbles > 0 ? "surprised" : "happy"}
        look={-1}
      />
    )}
  </Room>
);

const MayaScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const walkK = ramp(now, t0 + 0.1, t0 + 1.3);
  const mx = lerp(-180, 300, smooth(walkK));
  return (
    <AbsoluteFill>
      <Svg>
        <RoomWithEthan
          now={now}
          maya={{ x: mx, walk: walkK < 1 ? now * 9 : undefined }}
          card={popAt(now, T.seen - 0.3)}
        />
        <Chip
          x={1150}
          y={680}
          t="from: Why 1 Ignored Text…"
          p={popAt(now, T.maya)}
          size={26}
          color={PAL.blue}
        />
      </Svg>
    </AbsoluteFill>
  );
};

const BubblesScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const out = ramp(now, t0 + 0.1, t0 + 1.4);
  const card = ramp(now, T.today + 0.1, T.today + 0.7, 1, 0);
  const bubbles = ramp(now, T.today + 0.3, T.message + 0.4);
  return (
    <AbsoluteFill>
      <Svg>
        <RoomWithEthan
          now={now}
          maya={
            out < 1
              ? { x: lerp(300, -220, smooth(out)), walk: now * 9 }
              : undefined
          }
          card={card}
          bubbles={bubbles}
        />
        <HandCaption
          now={now}
          text="the whole room is the message"
          start={T.today + 0.6}
          end={T.message + 0.4}
          x={760}
          y={130}
          size={56}
          light={false}
        />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ 9 · inside the head: the four doors → the RADAR dial
const HR_W = 3400; // wide enough that the final dial shot holds no cut-off doors
const HeadRoom: React.FC<{ readonly now: number }> = ({ now }) => {
  const lit = [T.gate, T.mirror, T.alarm, T.bill].map((t) =>
    ramp(now, t - 0.05, t + 0.35),
  );
  const dialV = ramp(now, T.turn - 0.1, T.turn + 1.2, 1, 0.5);
  return (
    <g>
      <rect
        x={-80}
        y={-80}
        width={HR_W + 160}
        height={1240}
        fill="#ffe1ef"
        stroke="none"
      />
      <path
        d={`M -80 0 Q ${HR_W / 2} 130 ${HR_W + 80} 0 L ${HR_W + 80} -80 L -80 -80 Z`}
        fill="#f7c4dc"
        stroke="none"
      />
      <rect
        x={-80}
        y={FEET}
        width={HR_W + 160}
        height={260}
        fill="#f2b5d1"
        stroke="none"
      />
      <path d={`M -80 ${FEET} L ${HR_W + 80} ${FEET}`} {...O} />
      <FourDoors x={860} y={FEET - 6} lit={lit} s={0.95} />
      <RadarDial x={2700} y={520} v={dialV} s={1.1} />
      {/* the Brain stands LEFT of the dial (clear of Bazi on the right) and reaches up to turn it */}
      <Brain
        x={2380}
        y={FEET}
        scale={0.85}
        opacity={ramp(now, T.byEnd + 0.3, T.byEnd + 0.8)}
        mood={now > T.turn + 0.8 ? "happy" : "worried"}
        leftArm={20}
        rightArm={now > T.turn - 0.3 ? 130 : 30}
      />
    </g>
  );
};
const HR_KEYS: CamKey[] = [
  [B.s9, 1.0, 960, 540],
  [T.byEnd - 0.25, 1.0, 960, 540],
  [T.byEnd + 1.1, 1.0, 2500, 540],
  [T.meet + 1, 1.0, 2500, 540],
];
/** Bazi beside the doors / dial (screen space). */
const HeadHost: React.FC<{ readonly now: number }> = ({ now }) => {
  const presenting = now >= T.gate - 0.3 && now < T.late + 0.8;
  // presenting: staff upright in the right hand, left arm open toward the doors (they light on their own words)
  return (
    <g opacity={smooth(ramp(now, B.s9 + 1.1, B.s9 + 1.6))}>
      <HostLive
        now={now}
        x={1740}
        y={1015}
        scale={0.66}
        facing={1}
        pose={presenting ? "free" : "rest"}
        rightArm={28}
        leftArm={presenting ? 100 : 30}
        pointer="up"
        mood={now > T.turn + 0.7 && now < T.turn + 1.1 ? "wink" : "happy"} // a quick wink, not a held shut eye
      />
    </g>
  );
};
/** The head room through the hook's camera. Part 1 redraws it (+ Bazi) as the first frame of its EyeOut. */
const HeadRoomView: React.FC<{ readonly now: number }> = ({ now }) => {
  const [, z, fx, fy] = camAt(now, HR_KEYS);
  return (
    <g transform={`translate(${960 - fx * z} ${540 - fy * z}) scale(${z})`}>
      <HeadRoom now={now} />
    </g>
  );
};
export const HookHeadEnd: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <HeadRoomView now={now} />
    <HeadHost now={now} />
  </g>
);
/** The RADAR dial on screen at the end of the hook (world 2700, 520 · s 1.1, camera focus 2500 at zoom 1). */
export const HOOK_DIAL_SCREEN = { x: 2700 - 2500 + 960, y: 520, r: 128 * 1.1 };

const HeadScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <HeadDive
          now={now}
          start={B.s9}
          dur={1.2}
          head={HEAD}
          outside={<RoomWithEthan now={now} bubbles={1} />}
          inside={<HeadRoomView now={now} />}
        />
        <HeadHost now={now} />
      </Svg>
    </AbsoluteFill>
  );
};

export const HOOK_SCENES: SceneDef[] = [
  { from: HOOK_START, to: B.s2, C: PartyScene },
  { from: B.s2, to: B.s3, C: QuestionScene },
  { from: B.s3, to: B.s4, C: OperatorScene },
  { from: B.s4, to: B.s5, C: DoverScene },
  { from: B.s5, to: B.s6, C: PpiScene },
  { from: B.s6, to: B.s7, C: RadarRoomScene },
  { from: B.s7, to: B.s8, C: MayaScene },
  { from: B.s8, to: B.s9, C: BubblesScene },
  { from: B.s9, to: HOOK_END, C: HeadScene },
];

// Light cues on on-screen events (names = family originals; rotate08 spreads them over their variants).
export const HOOK_SFX: SfxCue[] = [
  { at: T.fake + 0.05, name: "ding" },
  { at: T.nobody + 0.05, name: "pop-small" },
  { at: T.nobody + 0.75, name: "pop-small" },
  { at: B.s2, name: "whoosh-soft" },
  { at: T.harvard + 0.05, name: "click" },
  { at: B.s3, name: "camera-shutter" },
  { at: OP_SPLIT, name: "whoosh-soft" },
  { at: T.angels, name: "sparkle-twinkle" },
  { at: B.s4, name: "sea-waves-synth", len: 6.5, gain: 0.5 },
  { at: T.birds + 0.1, name: "pop-small" },
  { at: T.gannet, name: "ding" },
  { at: B.s5, name: "camera-shutter" },
  { at: T.everything - 0.05, name: "whoosh" },
  { at: T.everything + 0.65, name: "ding" },
  { at: B.s6 + 0.2, name: "swipe" },
  { at: T.maybe + 0.1, name: "pop-small" },
  { at: T.video + 0.2, name: "swipe" },
  { at: T.seen - 0.3, name: "notification" },
  { at: T.today + 0.35, name: "pop-small" },
  { at: T.today + 1.0, name: "pop-small" },
  { at: B.s9, name: "whoosh" },
  { at: T.gate, name: "pop" },
  { at: T.mirror, name: "pop" },
  { at: T.alarm, name: "pop" },
  { at: T.bill, name: "pop" },
  { at: T.byEnd - 0.2, name: "swipe" },
  { at: T.turn, name: "click" },
];
