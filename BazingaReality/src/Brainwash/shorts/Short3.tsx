// Short 3 v3 — "The world didn't end" (Festinger's 1954 doomsday group) as ONE continuous scene (user, 2026-10-23: like
// Short 1 — open on everything in one frame, then the camera travels to wherever the story is; no cuts). ElevenLabs "Brian".
// A 1080×1920 cutaway built for the vertical frame: the night sky over the roof (where the promised saucer never comes — drawn
// only as a dashed outline), the living room with Mrs Keech, the believers, the wall clock and the telephone, and a reporter
// waiting in the front yard. The clock runs to 4:45, when the book says the new message came; dawn breaks after it.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { CamKey, camAt } from "../../WhenYouDie/lib/camera";
import { Keech, PAL, Person } from "../lib/cast";
import { O } from "../lib/places";
import data from "./vo3.json";
import { CX, SH, SW, ShortShell, Stamp, Word, makeWords } from "./kit";

const W = makeWords((data as { words: Word[] }).words);
const T = {
  money: W.at("and gave away their money"),
  because: W.at("because they were told"),
  saucer: W.at("and a flying saucer"),
  midnight: W.at("Midnight came"),
  nothing: W.at("Nothing happened"),
  hours: W.at("Hours passed"),
  think: W.at("You'd think"),
  instead: W.at("Instead"),
  saved: W.at("their faith had saved"),
  people: W.at("And the people who had hidden"),
  calling: W.at("started calling"),
};
export const S3_END = W.last + 1.2;

// ---------- the set (world 1080 × 1920) ----------
const FLOOR = 1500;
const K = 1.1;
const SKY_BOTTOM = 800;
const ROOM_FLOOR = FLOOR - 40; // the living-room floorboards sit 40 px above the yard
const HOUSE_R = 760; // the house is x 0..760; the front yard is to the right
const CLOCK = { x: 150, y: 960, r: 70 };
const KEECH_X = 210;
const BELIEVERS = [
  { x: 340, n: 2, men: true },
  { x: 460, n: 1, men: false },
  { x: 590, n: 2, men: false },
];
const CALLER = BELIEVERS[2];
const PHONE = { x: 690, y: 1300 };
const REPORTER_X = 860;
const GHOST = { x: 430, y: 380 };

const KEYS: readonly CamKey[] = [
  [0, 1, 500, 960], // the whole house, the sky above it and the yard
  [1.2, 1, 500, 960],
  [2.6, 2.0, 390, 1150], // the group giving everything away
  [T.because, 2.0, 390, 1150],
  [T.because + 0.6, 2.2, 300, 1050], // Mrs Keech and the flood she was told about
  [T.saucer - 0.2, 2.2, 300, 1050],
  [T.saucer + 0.6, 1.6, 500, 600], // up to the sky: a saucer at midnight
  [T.midnight - 0.4, 1.6, 500, 600],
  [T.midnight + 0.1, 2.6, 192, 960], // the clock: midnight
  [T.nothing - 0.3, 2.6, 192, 960],
  [T.nothing + 0.2, 1.6, 500, 600], // the empty sky
  [T.hours - 0.3, 1.6, 500, 600],
  [T.hours + 0.2, 2.6, 192, 960], // the clock spins: hours pass
  [T.think - 0.3, 2.6, 192, 960],
  [T.think + 0.4, 1.7, 400, 1150], // the whole group, waiting
  [T.instead - 0.1, 1.7, 400, 1150],
  [T.instead + 0.5, 2.4, 260, 1100], // a new message
  [T.saved - 0.2, 2.4, 260, 1100],
  [T.saved + 0.5, 1.2, 500, 1000], // everyone cheers; dawn over the roof
  [T.people - 0.2, 1.2, 500, 1000],
  [T.people + 0.6, 2.0, 735, 1160], // a believer inside, the reporter they had hidden from outside
  [T.calling - 0.5, 2.0, 735, 1160],
  [T.calling + 0.1, 2.0, 520, 1160], // inside, one of them is phoning the papers
  [T.calling + 1.0, 2.0, 520, 1160],
  [S3_END, 1, 500, 960], // the whole house again
];
const cam = (now: number) => {
  const [, z0, fx0, fy0] = camAt(now, KEYS);
  const z = Math.max(1, z0);
  const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
  return { z, fx: clamp(fx0, CX / z, 1080 - (SW - CX) / z), fy: clamp(fy0, 960 / z, 1920 - 960 / z) };
};

// clock time in minutes after midnight (negative = before): 11:51 → 12:00 at "Midnight came", then fast to 4:45
const clockMin = (now: number, t: typeof T) =>
  now < t.midnight ? -9 + 9 * ramp(now, 0, t.midnight) : now < t.hours ? 0 : 285 * ramp(now, t.hours, t.instead);

const WallClock: React.FC<{ readonly min: number }> = ({ min }) => {
  const m = ((min % 60) + 60) % 60;
  const h = (((min / 60) % 12) + 12) % 12;
  const hand = (deg: number, len: number, w: number) => (
    <path d={`M ${CLOCK.x} ${CLOCK.y} L ${CLOCK.x + len * Math.sin((deg * Math.PI) / 180)} ${CLOCK.y - len * Math.cos((deg * Math.PI) / 180)}`} strokeWidth={w} />
  );
  return (
    <g {...O}>
      <circle cx={CLOCK.x} cy={CLOCK.y} r={CLOCK.r} fill={PAL.paper} strokeWidth={4} />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M ${CLOCK.x + 58 * Math.sin((i * Math.PI) / 6)} ${CLOCK.y - 58 * Math.cos((i * Math.PI) / 6)} L ${CLOCK.x + 64 * Math.sin((i * Math.PI) / 6)} ${CLOCK.y - 64 * Math.cos((i * Math.PI) / 6)}`} strokeWidth={3} />
      ))}
      {hand(h * 30, 36, 7)}
      {hand(m * 6, 54, 4)}
      <circle cx={CLOCK.x} cy={CLOCK.y} r={6} fill={PAL.ink} />
    </g>
  );
};

// Keech's thought: the flood (a colour thought bubble, the channel's style)
const FloodThought: React.FC<{ readonly s: number; readonly now: number }> = ({ s, now }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(330 900) scale(${s}) translate(-330 -900)`} opacity={Math.min(1, s * 1.5)} {...O}>
      <circle cx={262} cy={1060} r={10} fill="#fff" />
      <circle cx={285} cy={1025} r={16} fill="#fff" />
      <ellipse cx={330} cy={900} rx={150} ry={110} fill="#e6f4ff" strokeWidth={3} />
      <path d="M 250 880 L 250 840 L 290 815 L 330 840 L 330 880 Z" fill={PAL.coral} />
      {[0, 1, 2].map((k) => (
        <path
          key={k}
          d={`M 196 ${905 + k * 24} q 20 -16 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 18 0`}
          fill="none"
          stroke={PAL.blue}
          strokeWidth={6}
          transform={`translate(${Math.sin(now * 3 + k) * 6} 0)`}
        />
      ))}
      <rect x={196} y={920} width={268} height={70} fill={PAL.blue} opacity={0.35} stroke="none" />
    </g>
  );

// a 1950s telephone (base, dial, receiver on top); `ring` adds the ringing marks
const Telephone: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly ring: number }> = ({ x, y, s, ring }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <path d="M -36 0 L -26 -40 L 26 -40 L 36 0 Z" fill="#2b2b2b" />
    <circle cx={0} cy={-20} r={13} fill="#f3efe6" />
    <circle cx={0} cy={-20} r={4} fill="#2b2b2b" />
    <rect x={-40} y={-62} width={80} height={18} rx={9} fill="#2b2b2b" />
    {ring > 0 && <path d="M -56 -70 l -14 -12 M 56 -70 l 14 -12 M -60 -46 l -18 0 M 60 -46 l 18 0" stroke={PAL.coral} strokeWidth={4} />}
  </g>
);

const Bill: React.FC<{ readonly x: number; readonly y: number; readonly rot: number; readonly o: number }> = ({ x, y, rot, o }) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o} {...O}>
      <rect x={-26} y={-14} width={52} height={28} rx={4} fill="#9fd8a4" />
      <circle cx={0} cy={0} r={7} fill="#5fae6a" stroke="none" />
    </g>
  );

export const Short3: React.FC = () => (
  <ShortShell voice="audio/bw-short3.mp3" cues={S3_SFX}>
    {(now) => {
      const c = cam(now);
      const waiting = now >= T.nothing && now < T.saved;
      const cheering = now >= T.saved;
      const face = cheering ? "happy" : waiting ? "worried" : "happy";
      const dawn = ramp(now, T.saved, T.saved + 1.6);
      const ghost = ramp(now, T.saucer + 0.2, T.saucer + 0.8) * (1 - ramp(now, T.nothing - 0.3, T.nothing + 0.2));
      const thought = now >= T.because && now < T.saucer + 0.4 ? popAt(now, T.because + 0.3) : 0;
      const msg = now >= T.instead + 0.3;
      const onPhone = now >= T.calling - 0.2;
      return (
        <>
          <rect width={SW} height={SH} fill="#1b1f3b" stroke="none" />
          <g stroke="none" transform={`translate(${CX} 960) scale(${c.z}) translate(${-c.fx} ${-c.fy})`}>
            {/* sky: night, then dawn after the new message */}
            <rect x={0} y={0} width={1080} height={FLOOR} fill="#232849" />
            <rect x={0} y={0} width={1080} height={FLOOR} fill="#f6a96b" opacity={0.75 * dawn} />
            {[[90, 120], [260, 70], [610, 150], [760, 60], [980, 230], [180, 300], [700, 330], [940, 480], [60, 520]].map(([sx, sy]) => (
              <circle key={`${sx}`} cx={sx} cy={sy} r={4} fill="#ffe8a3" opacity={1 - dawn} />
            ))}
            <circle cx={900} cy={170} r={50} fill="#fff6d8" opacity={1 - dawn} />
            {dawn > 0 && <circle cx={160} cy={SKY_BOTTOM + 40 - 160 * dawn} r={70} fill="#ffd166" opacity={dawn} />}
            {/* the promised saucer: only a dashed outline — it never came */}
            {ghost > 0 && (
              <g opacity={ghost} fill="none" stroke="#cde9f5" strokeWidth={5} strokeDasharray="14 12">
                <ellipse cx={GHOST.x} cy={GHOST.y} rx={150} ry={36} />
                <path d={`M ${GHOST.x - 80} ${GHOST.y - 18} Q ${GHOST.x} ${GHOST.y - 120} ${GHOST.x + 80} ${GHOST.y - 18}`} />
              </g>
            )}
            {/* ground and the front yard */}
            <rect x={0} y={FLOOR} width={1080} height={1920 - FLOOR} fill="#6f8f5a" />
            <path d={`M 0 ${FLOOR} L 1080 ${FLOOR}`} {...O} />
            {[800, 860, 920, 980, 1040].map((fx) => (
              <path key={fx} d={`M ${fx} ${FLOOR} L ${fx} ${FLOOR - 90}`} {...O} stroke="#f3efe6" strokeWidth={8} />
            ))}
            {/* the house: roof, the living room, the front wall with its door */}
            <path d={`M -20 ${SKY_BOTTOM + 30} L 370 560 L ${HOUSE_R + 30} ${SKY_BOTTOM + 30} Z`} fill="#8d4f3a" {...O} />
            <rect x={0} y={SKY_BOTTOM + 30} width={HOUSE_R} height={FLOOR - SKY_BOTTOM - 30} fill="#f2d6c2" {...O} />
            <rect x={0} y={FLOOR - 40} width={HOUSE_R} height={40} fill="#8d6a5a" />
            <rect x={HOUSE_R - 24} y={SKY_BOTTOM + 30} width={24} height={FLOOR - SKY_BOTTOM - 30} fill="#d2b48c" {...O} />
            <circle cx={HOUSE_R - 12} cy={1340} r={5} fill={PAL.ink} />
            <WallClock min={clockMin(now, T)} />
            {/* the telephone on its little table */}
            <g {...O}>
              <rect x={PHONE.x - 40} y={PHONE.y} width={80} height={14} rx={4} fill="#b8875c" />
              <path d={`M ${PHONE.x - 28} ${PHONE.y + 14} L ${PHONE.x - 28} ${FLOOR - 40} M ${PHONE.x + 28} ${PHONE.y + 14} L ${PHONE.x + 28} ${FLOOR - 40}`} strokeWidth={6} stroke={PAL.woodDark} />
              {!onPhone && <Telephone x={PHONE.x} y={PHONE.y} s={1} ring={0} />}
            </g>
            {/* Mrs Keech and the believers */}
            <Keech
              x={KEECH_X}
              y={ROOM_FLOOR}
              scale={K}
              expression={msg ? "happy" : face}
              leftArm={cheering ? 150 : 15}
              rightArm={cheering ? 150 : 15}
              hold={msg && !cheering ? (
                <g {...O}>
                  <circle cx={0} cy={-10} r={34} fill="#fff3c2" opacity={0.6} stroke="none" />
                  <rect x={-22} y={-30} width={44} height={36} rx={3} fill="#fffdf5" strokeWidth={1.4} />
                  <path d="M -14 -20 L 14 -20 M -14 -12 L 14 -12 M -14 -4 L 8 -4" strokeWidth={1.2} />
                </g>
              ) : undefined}
            />
            {BELIEVERS.map((b, i) => {
              const isCaller = b === CALLER && onPhone;
              return (
                <Person
                  key={b.x}
                  x={b.x}
                  y={ROOM_FLOOR}
                  scale={K}
                  n={b.n}
                  men={b.men}
                  expression={face}
                  leftArm={cheering && !isCaller ? 150 : 15}
                  rightArm={cheering && !isCaller ? 150 : 15 + i * 3}
                  hold={isCaller ? <Telephone x={0} y={30} s={0.9} ring={Math.sin(now * 14) > 0 ? 1 : 0} /> : undefined}
                />
              );
            })}
            {/* money given away, drifting off */}
            {[0, 1, 2, 3, 4, 5].map((k) => {
              const t0 = T.money + k * 0.18;
              const p = ramp(now, t0, t0 + 1.6);
              const o = now >= t0 && now < T.because + 0.3 ? 1 - p * 0.8 : 0;
              return <Bill key={k} x={300 + k * 60 + p * 140} y={1250 - p * 260 - (k % 2) * 30} rot={-20 + k * 13 + p * 90} o={o} />;
            })}
            <FloodThought s={thought} now={now} />
            {/* the reporter in the front yard */}
            <Person
              x={REPORTER_X}
              y={FLOOR}
              scale={K}
              n={3}
              men
              facing={-1}
              expression="neutral"
              hold={
                <g {...O}>
                  <rect x={-22} y={-24} width={44} height={32} rx={4} fill="#3d405b" />
                  <circle cx={0} cy={-8} r={9} fill="#9aa3ad" />
                  <rect x={8} y={-40} width={10} height={16} fill="#c9ccd3" />
                </g>
              }
            />
          </g>

          {/* key words, top band */}
          {now < T.because && <Stamp y={230} t="QUIT THEIR JOBS" s={popAt(now, 0.4)} size={76} rot={-5} />}
          {now >= T.money && now < T.because && <Stamp y={420} t="GAVE AWAY MONEY" s={popAt(now, T.money)} size={76} rot={5} />}
          {now >= T.because + 0.8 && now < T.saucer && <Stamp y={230} t="THE END: A FLOOD" s={popAt(now, T.because + 0.8)} size={80} color={PAL.blue} />}
          {now >= T.saucer + 0.8 && now < T.midnight && <Stamp y={230} t="SAVED AT MIDNIGHT" s={popAt(now, T.saucer + 0.8)} size={76} />}
          {now >= T.midnight && now < T.nothing && <Stamp y={230} t="12:00" s={popAt(now, T.midnight)} size={120} color={PAL.blue} />}
          {now >= T.nothing && now < T.hours && <Stamp y={230} t="NOTHING." s={popAt(now, T.nothing + 0.2)} size={110} rot={6} />}
          {now >= T.hours && now < T.think + 0.3 && <Stamp y={230} t="HOURS…" s={popAt(now, T.hours)} size={110} color={PAL.blue} />}
          {now >= T.instead + 0.6 && now < T.saved && <Stamp y={230} t="A NEW MESSAGE" s={popAt(now, T.instead + 0.6)} size={84} color={PAL.blue} />}
          {now >= T.saved + 0.4 && now < T.people && <Stamp y={230} t="“WE SAVED THE WORLD”" s={popAt(now, T.saved + 0.4)} size={66} color={PAL.sage} />}
          {now >= T.calling && <Stamp y={230} t="CALL THE PAPERS!" s={popAt(now, T.calling)} size={90} color={PAL.sage} />}
        </>
      );
    }}
  </ShortShell>
);

export const S3_SFX: SfxCue[] = [
  { at: 0.05, name: "whoosh-soft" },
  { at: 0.4, name: "pop" },
  { at: T.money, name: "pop" },
  { at: T.because + 0.3, name: "pop-small" },
  { at: T.saucer, name: "whoosh-soft" },
  { at: T.saucer + 0.4, name: "heavenly-shimmer" },
  { at: T.midnight, name: "clock-tick" },
  { at: T.nothing, name: "whoosh-soft" },
  { at: T.hours, name: "clock-tick" },
  { at: T.think, name: "whoosh-soft" },
  { at: T.instead + 0.6, name: "ding" },
  { at: T.saved, name: "heavenly-shimmer" },
  { at: T.people, name: "whoosh-soft" },
  { at: T.calling, name: "dingdong", gain: 0.45 },
];
