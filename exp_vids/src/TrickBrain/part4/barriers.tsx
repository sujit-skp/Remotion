// PART 4, sequences G–J (6:50.15 – 7:35.86): the annoyance barrier, website blockers, the 20-second rule, the default path
import React from "react";
import { DoodleField, Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Bubble, Cloud, Draw, HandText, Sparkle, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Monitor, Tag } from "../../ExtremeWealth/lib/props";
import { PriceTag } from "../../ExtremeWealth/lib/props2";
import { Sweat } from "../../ExtremeWealth/lib/props3";
import { Cone } from "../../ExtremeWealth/lib/props4";
import { Stopwatch, Table } from "../../ExtremeWealth/lib/props5";
import { PictureFrame } from "../../ExtremeWealth/lib/props8";
import { FLOOR_Y, GOLD, GREEN, RED, SceneProps, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { CamKey, Shot, ease } from "../../WhenYouDie/lib/camera";
import { Book } from "../../WhenYouDie/lib/props6";
import { Hero } from "../lib/cast";
import { Heart, WideWash } from "../part3/props";
import { SIT_Y } from "./cues";
import { BrickWall, Chip, Drawers, HardHat, PhoneOnDesk, PostSign, Remote, SitterFace, SiteTile, Skateboard, Socket, Sofa, WagFinger } from "./props";

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

// G — "To increase friction for the things you want to avoid, you create an annoyance barrier. Put your phone in another room.
// This is famous for a reason. If you have to get up and walk down the hall to check social media, that little bit of effort
// is often enough to make you think, 'Nah, never mind.'"
// Wide set (3840 units): living room 0–1300, hallway 1300–2600, the other room 2600–3840.
export const G_Hallway: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const walkX = 900 + 2300 * ramp(now, 410.3, 415.3);
  const placed = now >= 416.11;
  const farHero = ramp(now, 417.4, 417.6, 1, 0);
  const keys: CamKey[] =
    now < 415.5
      ? [[now, 1, clamp(walkX + 150, 960, 2880), 540]]
      : [
          [415.5, 1, 2880, 540],
          [416.99, 1, 2880, 540],
          [417.9, 1, 960, 540],
          [420.0, 1, 960, 540],
          [421.1, 1, 2700, 540],
          [421.8, 1, 2700, 540],
          [422.7, 1, 960, 540],
        ];
  // the hero back on the sofa
  const up = now >= 419.58 && now < 425.95;
  const step = ease(ramp(now, 419.9, 420.6));
  const stepBack = ease(ramp(now, 425.3, 425.9));
  const sx = 600 + 220 * step - 220 * stepBack;
  const walkingBack = (now > 419.9 && now < 420.6) || (now > 425.3 && now < 425.9);
  return (
    <Stage>
      <Shot now={now} keys={keys}>
        <WideWash id="p4g-wall" x0={0} y0={0} x1={3840} y1={1080} top="#ffe3bf" bottom="#ffc98a" />
        <rect x={1300} y={-80} width={1300} height={1160} fill="#e5dbff" stroke="none" />
        <rect x={2600} y={-80} width={1320} height={1160} fill="#c3fae8" stroke="none" />
        <rect x={-80} y={FLOOR_Y} width={4000} height={210} fill="#c9a27a" stroke="none" />
        <path d={`M -80 ${FLOOR_Y} L 3920 ${FLOOR_Y}`} strokeWidth={6} />
        {/* hall runner rug and pictures */}
        <rect x={1380} y={FLOOR_Y + 20} width={1140} height={40} rx={12} fill="#c2417a" strokeWidth={5} />
        {[1560, 1950, 2340].map((px, i) => (
          <PictureFrame key={px} x={px} y={400} s={0.38}>
            <circle cx={0} cy={0} r={70} fill={["#ffd43b", "#74c0fc", "#ff8fb1"][i]} stroke="none" />
          </PictureFrame>
        ))}
        {/* door frames */}
        {[1300, 2600].map((dx) => (
          <rect key={dx} x={dx - 22} y={330} width={44} height={620} fill="#8a5a3c" strokeWidth={6} />
        ))}
        <rect x={1278} y={310} width={1344} height={30} fill="#8a5a3c" strokeWidth={6} />
        {/* living room: window and sofa */}
        <rect x={180} y={170} width={360} height={280} rx={12} fill="#9ed8ff" strokeWidth={8} />
        <path d="M 360 170 L 360 450 M 180 310 L 540 310" strokeWidth={8} />
        <Sofa x={600} />
        {/* the other room: plant, window, side table */}
        <rect x={3100} y={170} width={320} height={260} rx={12} fill="#9ed8ff" strokeWidth={8} />
        <Table x={3450} w={260} s={0.8} />
        {placed && <PhoneOnDesk id="p4g-phone" x={3450} y={FLOOR_Y - 240} s={1} lit={now > 420.6 && now < 422.2 ? 1 : 0} now={now} />}
        <rect x={3640} y={FLOOR_Y - 110} width={100} height={110} rx={12} fill="#d9774a" strokeWidth={6} />
        {[-40, -10, 20, 50].map((a) => (
          <path key={a} d={`M 3690 ${FLOOR_Y - 110} Q ${3690 + a * 2} ${FLOOR_Y - 220} ${3690 + a * 3} ${FLOOR_Y - 270}`} stroke="#2f9e44" strokeWidth={12} />
        ))}
        <Tag x={3200} y={560} text="ANOTHER ROOM" size={48} color="#0b7285" scale={popAt(now, 416.11)} rotate={-3} />
        {/* the hero carries the phone down the hall */}
        {farHero > 0 && now < 418 && (
          <g opacity={farHero}>
            <Hero
              x={walkX}
              y={FLOOR_Y}
              scale={1.6}
              facing={1}
              walkPhase={now > 410.3 && now < 415.3 ? now * 10 : undefined}
              expression={placed ? "smug" : "neutral"}
              rightArm={now > 415.6 && now < 416.4 ? 70 : placed ? 25 : 60}
              rightItem={!placed ? <PhoneOnDesk id="p4g-held" x={0} y={30} s={0.7} lit={0} now={now} /> : undefined}
            />
          </g>
        )}
        {/* back on the sofa (only once the walker is gone, mid-pan, so there is never two of him) */}
        {now >= 417.4 && <Hero
          x={up ? sx : 600}
          y={up ? FLOOR_Y : SIT_Y(760, 1.6)}
          scale={1.6}
          sitting={!up}
          facing={now > 425.2 && now < 425.95 ? -1 : 1}
          walkPhase={walkingBack ? now * 10 : undefined}
          expression={now > 425.9 ? "happy" : now > 424.6 ? "smug" : now > 422.15 ? "worried" : now > 420.81 ? "happy" : "neutral"}
          leftArm={now > 424.6 && now < 425.3 ? 70 : 25}
          rightArm={now > 424.6 && now < 425.3 ? 70 : 25}
        />}
        {now > 422.92 && now < 424.6 && <Sweat x={sx + 70} y={FLOOR_Y - 500} s={1.1} />}
        {/* "check social media" */}
        <g opacity={ramp(now, 421.3, 421.6, 1, 0)}>
          <circle cx={900} cy={380} r={12} fill={WHITE} opacity={popAt(now, 420.75)} />
          <circle cx={950} cy={330} r={18} fill={WHITE} opacity={popAt(now, 420.8)} />
          <Cloud x={1060} y={240} scale={0.5 * popAt(now, 420.81)} />
          <Heart x={1060} y={250} s={2.6 * popAt(now, 420.9)} color="#ff4d8d" />
        </g>
        <Draw d={`M 1000 700 L 3330 700`} progress={ramp(now, 421.0, 421.6)} stroke={RED} strokeWidth={8} />
        <HandText x={2150} y={640} text="sooo far..." size={64} color={RED} scale={popAt(now, 421.3) * ramp(now, 422.4, 422.7, 1, 0)} />
        <Bubble x={980} y={250} w={560} h={120} tx={880} ty={400} text="Nah, never mind." size={54} scale={popAt(now, 424.6)} />
      </Shot>
      <Title x={960} y={150} text="ANNOYANCE BARRIER" size={86} color="#ff8a3d" scale={popAt(now, 413.64, 10) * ramp(now, 416.0, 416.3, 1, 0)} rotate={-3} />
      <Title x={960} y={170} text="A CLASSIC!" size={80} color={GOLD} scale={popAt(now, 417.4, 10) * ramp(now, 418.8, 419.1, 1, 0)} rotate={4} />
    </Stage>
  );
};

// H — "Use technology against itself. Install a website blocker like Freedom or Cold Turkey to wall off distracting sites.
// It's like a digital babysitter you pay for."
const MS = 1.1;
const MX = 1150;
const MY = 580;
export const H_Blockers: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const install = ramp(now, 429.0, 430.1);
  const sitter = now >= 433.95;
  const tagsOut = ramp(now, 433.6, 433.9, 1, 0);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [426.64, 1, 960, 540],
          [428.6, 1, 960, 540],
          [429.4, 1.12, 1080, 500],
          [433.4, 1.12, 1080, 500],
          [434.2, 1, 960, 540],
        ]}
      >
        <Gradient id="p4h-bg" top="#c3fae8" bottom="#63e6be" />
        <DoodleField now={now} color="#087f5b" symbols={["</>", "#", "{ }", "01"]} count={18} opacity={0.15} seed="p4h" />
        <Floor color="#38a888" stripe="#2f9677" />
        {sitter && <circle cx={MX} cy={MY - 330} r={60 * popAt(now, 433.95)} fill="#6b3b1f" strokeWidth={6} />}
        <Monitor x={MX} y={MY} scale={MS * popAt(now, 426.75)} screen={WHITE}>
          {sitter ? (
            <SitterFace now={now} talk={now > 434.5 && now < 435.4} />
          ) : (
            <g>
              <rect x={-380} y={-245} width={760} height={70} fill="#dfe6ee" stroke="none" />
              <rect x={-300} y={-228} width={500} height={36} rx={18} fill={WHITE} strokeWidth={3} />
              {[0, 1, 2, 3].map((k) => (
                <SiteTile key={k} x={-255 + k * 170} y={10} kind={k} s={0.85 * popAt(now, 427.0 + k * 0.15)} />
              ))}
              <BrickWall x={0} y={10} w={700} h={210} progress={ramp(now, 431.81, 432.4)} />
              {install > 0 && install < 1.01 && now < 430.5 && (
                <g>
                  <rect x={-300} y={120} width={600} height={64} rx={32} fill={WHITE} strokeWidth={6} />
                  <rect x={-290} y={130} width={580 * install} height={44} rx={22} fill={GREEN} stroke="none" />
                  <HandText x={0} y={154} text={install >= 1 ? "BLOCKER ON" : "installing..."} size={40} />
                </g>
              )}
            </g>
          )}
        </Monitor>
        {!sitter && <Stamp now={now} at={432.35} x={MX} y={MY + 30} text="BLOCKED" size={70} />}
        <Tag x={880} y={200} text="FREEDOM" size={50} color="#1f63c6" scale={popAt(now, 430.35) * tagsOut} rotate={-4} />
        <Tag x={1420} y={200} text="COLD TURKEY" size={50} color="#0b7285" scale={popAt(now, 430.98) * tagsOut} rotate={4} />
        {sitter && <WagFinger x={MX + 470} y={MY + 120} s={popAt(now, 434.52)} now={now} />}
        {sitter && <Bubble x={1500} y={170} w={340} h={110} tx={1380} ty={290} text="NO NO NO." size={50} scale={popAt(now, 434.6)} />}
        <PriceTag x={730} y={300} text="$/MONTH" s={0.75 * popAt(now, 435.19)} rotate={-12} />
        <Hero
          x={400}
          y={FLOOR_Y}
          scale={1.7}
          facing={1}
          expression={now > 434.52 ? (now > 435.3 ? "grin" : "shock") : now > 431.81 ? "happy" : "smug"}
          rightArm={now > 428.73 && now < 429.4 ? 100 : now > 433.9 && now < 434.6 ? 105 : now > 434.6 && now < 435.2 ? 150 : 30}
          leftArm={now > 434.6 && now < 435.2 ? 150 : 25}
        />
      </Shot>
    </Stage>
  );
};

// I — "Use the Twenty-Second Rule. Add at least twenty seconds of effort between you and your bad habit.
// Unplug the TV and put the remote in a drawer in another room. The more steps you add, the less likely you are to drift off track."
const TV_X = 1150;
export const I_TwentySeconds: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const unplug = ramp(now, 442.47, 442.75);
  const tvOn = unplug < 0.5;
  const toSocket = ease(ramp(now, 441.2, 442.2));
  const toDoor = ease(ramp(now, 443.0, 443.7));
  const up = now >= 441.11;
  const hx = up ? 520 + 810 * toSocket + 230 * toDoor : 520;
  const walking = (now > 441.2 && now < 442.2) || (now > 443.0 && now < 443.7);
  const drawer = ramp(now, 443.7, 443.95) * ramp(now, 444.2, 444.4, 1, 0);
  const remoteGone = now >= 444.05;
  const book = now >= 447.0;
  const added = now >= 444.82 ? "+60 s" : now >= 443.99 ? "+40 s" : now >= 442.47 ? "+20 s" : "+0 s";
  const chipAt = now >= 444.82 ? 444.82 : now >= 443.99 ? 443.99 : now >= 442.47 ? 442.47 : 438.6;
  // the stopwatch starts big in the middle, then parks in the corner
  const park = ease(ramp(now, 438.3, 438.9));
  const swX = 960 + (190 - 960) * park;
  const swY = 330 + (190 - 330) * park;
  const swS = (0.95 - 0.45 * park) * popAt(now, 436.83);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [436.51, 1, 960, 540],
          [441.0, 1, 960, 540],
          [442.0, 1.2, 1200, 600],
          [446.0, 1.2, 1200, 600],
          [447.0, 1.05, 1000, 540],
        ]}
      >
        <Gradient id="p4i-bg" top="#ffe8cc" bottom="#ffc078" />
        {/* the other room, seen through a doorway */}
        <rect x={1620} y={400} width={300} height={550} fill="#d0ebff" strokeWidth={6} />
        <Floor color="#c9a27a" stripe="#b88f66" />
        <rect x={1600} y={380} width={30} height={570} fill="#8a5a3c" strokeWidth={5} />
        <rect x={1600} y={370} width={330} height={30} fill="#8a5a3c" strokeWidth={5} />
        <Drawers x={1760} open={drawer}>
          {!remoteGone && drawer > 0.5 && (
            <g transform="translate(0 -300) rotate(90)">
              <Remote s={1} />
            </g>
          )}
        </Drawers>
        <Tag x={1760} y={300} text="ANOTHER ROOM" size={44} color="#1f63c6" scale={popAt(now, 444.55)} rotate={3} />
        {/* bookshelf by the doorway */}
        <rect x={1360} y={470} width={200} height={16} rx={4} fill="#b06a3b" strokeWidth={5} />
        {["#e8372c", "#2f9e44", "#7b4bd6"].map((c, i) =>
          book && i === 1 ? null : <rect key={c} x={1380 + i * 50} y={390} width={38} height={80} rx={4} fill={c} strokeWidth={4} />,
        )}
        {/* TV on a cabinet, plugged into the wall */}
        <rect x={950} y={790} width={400} height={160} rx={10} fill="#8a5a3c" strokeWidth={6} />
        <Socket x={1450} y={880} unplug={unplug} cableTo={[TV_X, 790]} />
        <Monitor x={TV_X} y={600} scale={0.55} screen={tvOn ? "#4aa3ff" : "#1b1b1b"}>
          {tvOn && (
            <g>
              <rect x={-380} y={60} width={760} height={135} fill="#7bc47f" stroke="none" />
              <circle cx={Math.sin(now * 3) * 200} cy={-40} r={60} fill={GOLD} strokeWidth={8} />
            </g>
          )}
        </Monitor>
        <Sofa x={520} />
        <Hero
          x={hx}
          y={up ? FLOOR_Y : SIT_Y(760, 1.6)}
          scale={1.6}
          sitting={!up}
          facing={now > 445.84 ? -1 : 1}
          walkPhase={walking ? now * 10 : undefined}
          expression={book ? "happy" : now > 445.84 ? "neutral" : now > 442.47 ? "smug" : up ? "neutral" : "grin"}
          rightArm={!up ? 75 : now > 442.3 && now < 442.8 ? 50 : now > 443.7 && now < 444.1 ? 60 : book ? 70 : 25}
          leftArm={now > 446.4 && now < 447.0 ? 150 : book ? 70 : 25}
          rightItem={!remoteGone && !(now > 443.95) ? <Remote s={0.8} /> : undefined}
          leftItem={book ? <Book x={30} y={-10} s={0.28} /> : undefined}
        />
        {book && [0, 1, 2].map((i) => <Sparkle key={i} x={hx + Math.cos(now + i * 2.1) * 220} y={480 + Math.sin(now + i * 2.1) * 90} size={22} now={now} phase={i} color={GOLD} />)}
        <Tag x={1250} y={300} text="ON TRACK" size={50} color={GREEN} scale={popAt(now, 448.9)} rotate={-3} />
      </Shot>
      <Stopwatch x={swX} y={swY} s={swS} t={ramp(now, 438.79, 441.0, 0, 1)} />
      <Title x={960} y={120} text="20-SECOND RULE" size={84} color="#ff8a3d" scale={popAt(now, 437.0, 10) * ramp(now, 438.2, 438.5, 1, 0)} rotate={-3} />
      {now > 438.5 && <Chip key={added} x={190} y={360} text={added} s={0.8 * popAt(now, chipAt)} color={added === "+0 s" ? "#5b6472" : RED} />}
    </Stage>
  );
};

// J — "You're redesigning your surroundings to make productivity the default choice: the path of least resistance."
const P0: [number, number] = [420, 640];
const PC: [number, number] = [1000, 660];
const P2: [number, number] = [1500, 920];
const road = (t: number) => {
  const u = 1 - t;
  return [u * u * P0[0] + 2 * u * t * PC[0] + t * t * P2[0], u * u * P0[1] + 2 * u * t * PC[1] + t * t * P2[1]] as const;
};
export const J_Default: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const roll = ramp(now, 454.1, 455.5) ** 1.5;
  const onBoard = now >= 453.9;
  const [rx, ry] = onBoard ? road(roll) : [300, 640];
  const [ax, ay] = road(Math.min(1, roll + 0.02));
  const ang = onBoard ? (Math.atan2(ay - ry, ax - rx) * 180) / Math.PI : 0;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [450.16, 1, 960, 540],
          [454.0, 1, 960, 540],
          [455.6, 1.15, 1160, 640],
        ]}
      >
        <Gradient id="p4j-sky" top="#99e9f2" bottom="#e3fafc" />
        {/* the rocky climb to the distractions */}
        <path d="M 400 700 L 700 470 L 760 500 L 1000 380 L 1060 410 L 1350 300 L 1520 330 L 2000 470 L 2000 1160 L 400 1160 Z" fill="#a8a29e" strokeWidth={7} />
        <path d="M 430 640 L 700 470 L 760 500 L 1000 380 L 1060 410 L 1350 300" stroke="#6b5e55" strokeWidth={10} strokeDasharray="4 22" />
        <rect x={1405} y={250} width={50} height={40} fill="#5b6472" strokeWidth={5} />
        <Monitor x={1430} y={190} scale={0.24} screen="#ff6fae">
          <path d="M -60 -90 L 90 0 L -60 90 Z" fill={WHITE} strokeWidth={12} />
        </Monitor>
        {[
          [650, 505, 451.2],
          [960, 400, 451.4],
          [1220, 350, 451.6],
        ].map(([cx, cy, t]) => (
          <Cone key={cx} x={cx} y={cy} s={0.5 * popAt(now, t)} />
        ))}
        <Tag x={1000} y={250} text="+20 s" size={46} color={RED} scale={popAt(now, 451.6)} rotate={-5} />
        {/* the green hill and the smooth road down to productivity */}
        <path d={`M -80 640 L ${P0[0]} ${P0[1]} Q ${PC[0]} ${PC[1]} ${P2[0]} ${P2[1]} L 2000 920 L 2000 1160 L -80 1160 Z`} fill="#8fd16a" strokeWidth={7} />
        <path d={`M -80 640 L ${P0[0]} ${P0[1]} Q ${PC[0]} ${PC[1]} ${P2[0]} ${P2[1]} L 2000 920`} stroke="#e8d3a7" strokeWidth={46} />
        <Draw d={`M ${P0[0]} ${P0[1]} Q ${PC[0]} ${PC[1]} ${P2[0]} ${P2[1]} L 2000 920`} progress={ramp(now, 450.5, 451.4)} stroke={WHITE} strokeWidth={8} />
        <PostSign x={820} y={1010} text="DEFAULT" color={GREEN} s={0.85 * popAt(now, 452.76)} />
        <Table x={1700} y={920} w={300} s={0.8} />
        <Monitor x={1700} y={600} scale={0.2} screen={WHITE}>
          <path d="M -120 0 L -30 90 L 140 -90" stroke={GREEN} strokeWidth={40} />
        </Monitor>
        <Tag x={1700} y={480} text="PRODUCTIVITY" size={46} color={GREEN} scale={popAt(now, 452.0)} rotate={3} />
        {/* the hero rolls down the easy road */}
        <g transform={`rotate(${ang} ${rx} ${ry})`}>
          {onBoard && (
            <g transform={`translate(${rx} ${ry - 4})`}>
              <Skateboard s={1.2} />
            </g>
          )}
          <Hero
            x={rx}
            y={ry - (onBoard ? 34 : 0)}
            scale={1.5}
            facing={1}
            expression={onBoard && roll > 0.05 ? "grin" : now > 452.76 ? "smug" : "happy"}
            rightArm={onBoard && roll > 0.05 ? 150 : now > 450.4 && now < 451.6 ? 110 : 30}
            leftArm={onBoard && roll > 0.05 ? 150 : 25}
          />
          <HardHat x={rx} y={ry - (onBoard ? 34 : 0)} s={1.5} />
        </g>
        {roll > 0.05 && roll < 1 && [0, 1, 2].map((i) => <Sparkle key={i} x={rx - 90 - i * 50} y={ry - 40 - i * 15} size={18} now={now} phase={i} color={WHITE} />)}
        {roll >= 1 && [0, 1, 2, 3].map((i) => <Sparkle key={i} x={1700 + Math.cos(i * 1.6 + now) * 200} y={560 + Math.sin(i * 1.6 + now) * 120} size={26} now={now} phase={i} color={GOLD} />)}
      </Shot>
      <Title x={960} y={1000} text="PATH OF LEAST RESISTANCE" size={72} color={GOLD} scale={popAt(now, 454.16, 10)} rotate={-2} />
    </Stage>
  );
};
