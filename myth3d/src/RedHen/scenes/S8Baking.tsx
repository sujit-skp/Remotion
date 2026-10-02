import React from "react";
import { Sparkle } from "../../GaneshRace/shapes";
import { Bowl, Bubble, Dust, FlourCloud, FlourSack, Loaf, Smell, Steam } from "../props";
import { Actors, Cam, camAt, drift, stage } from "../stage";
import { FONT, OUT, bump, clamp01, easeOut, hold, mix, pop, ramp, track, window4 } from "../theme";
import { L, W } from "../timing";
import { TABLE_Y } from "../world";
import { KitchenSet, SceneProps } from "./sets";

// 8. Baking Time — flour, water, salt, yeast; squish; THUMP ×3; AH-CHOO; the oven; the rumble; DING
const START = L(86, "NARRATOR").start;
const POUR = [W(86, "poured"), W(86, "bowl")];
const SPLASH = W(86, "splash");
const SALT = W(86, "pinch");
const YEAST = W(86, "yeast");
const SQUISH = [W(86, "squish", 0), W(86, "squish", 1), W(86, "squish", 2)];
const PIP_ASK = L(87, "PIP");
const COURSE = L(88, "RUBY");
L(89, "BENNY");
const THUMP = [W(91, "Thump", 0), W(91, "Thump", 1), W(91, "Thump", 2)];
const COVERED = W(91, "covered");
const TWITCH = W(91, "nose");
const AH = [W(92, "ah", 0), W(92, "ah", 1), W(92, "ah", 2)];
const CHOO = W(92, "choo");
const FROZE = W(93, "froze");
const LAUGH = W(93, "burst");
const SHAPED = W(94, "shaped");
const POPPED = W(94, "popped");
const SMELL = W(94, "smell");
const TUMMY = W(94, "tummy");
const RUMBLE = W(94, "Grrrumble");
const MILO_Q = L(95, "MILO");
const NOT_ME = L(96, "BENNY");
const DING = L(97, "NARRATOR").start;
const READY = W(97, "ready");
const GOLDEN = W(97, "Golden");

const Y = 832;
const BOWL_X = 960;
const POS = { ruby: 770, benny: 1170, milo: 560, daisy: 1370, pip: 650, poppy: 1260 };
const OVEN = { x: 1620, y: 560 };

const CAM: [number, Cam][] = [
  [START - 1, { x: 960, y: 560, z: 1.0 }],
  [POUR[0], { x: 900, y: 600, z: 1.35 }],
  [SQUISH[2] + 0.4, { x: 920, y: 600, z: 1.35 }],
  [PIP_ASK.start, { x: 960, y: 560, z: 1.05 }],
  [THUMP[0] - 0.2, { x: 1000, y: 580, z: 1.2 }],
  [COVERED, { x: 960, y: 560, z: 1.05 }],
  [TWITCH, { x: 1120, y: 560, z: 1.9 }],
  [CHOO, { x: 1130, y: 560, z: 2.05 }],
  [CHOO + 0.3, { x: 960, y: 560, z: 1.0 }],
  [LAUGH + 2, { x: 960, y: 560, z: 1.05 }],
  [POPPED, { x: 1300, y: 540, z: 1.2 }],
  [SMELL + 1, { x: 1100, y: 520, z: 1.0 }],
  [TUMMY - 0.3, { x: 1100, y: 540, z: 1.0 }],
  [RUMBLE, { x: 1160, y: 600, z: 1.8 }],
  [MILO_Q.start - 0.3, { x: 1150, y: 600, z: 1.75 }],
  [MILO_Q.start + 0.2, { x: 880, y: 580, z: 1.15 }],
  [NOT_ME.end + 0.2, { x: 1000, y: 600, z: 1.45 }],
  [DING + 0.2, { x: 1300, y: 540, z: 1.3 }],
  [READY, { x: 1000, y: 560, z: 1.15 }],
  [GOLDEN + 1, { x: 980, y: 600, z: 1.35 }],
];

// A thumper walks in to the bowl, pounds once, steps back
const thump = (t: number, at: number, home: number, to: number) => {
  const x = track(t, [
    [at - 0.8, home],
    [at - 0.2, to],
    [at + 0.5, to],
    [at + 1.1, home],
  ]);
  const up = hold(t, at - 0.35, at - 0.15, at - 0.02, at);
  const down = bump(t, at, at + 0.35);
  return { x, arm: 150 * up + 60 * down, active: t > at - 0.8 && t < at + 1.1 };
};

export const S8Baking: React.FC<SceneProps> = ({ t }) => {
  const shake = bump(t, CHOO, CHOO + 0.7) * 14;
  const cam0 = drift(camAt(t, CAM), t);
  const cam: Cam = { ...cam0, x: cam0.x + Math.sin(t * 50) * shake, y: cam0.y + Math.cos(t * 43) * shake };

  const fill = easeOut(ramp(t, POUR[0], POUR[1] + 0.6));
  const dough = ramp(t, SQUISH[0] - 0.4, SQUISH[0]);
  const squish = SQUISH.reduce((a, at) => a + bump(t, at, at + 0.4), 0) + THUMP.reduce((a, at) => a + bump(t, at, at + 0.4) * 1.4, 0);
  const shaped = ramp(t, SHAPED, SHAPED + 0.8);
  const ovenOpen = hold(t, POPPED - 0.5, POPPED - 0.1, POPPED + 0.8, POPPED + 1.2) + hold(t, DING + 0.1, DING + 0.4, 9999, 10000);
  const inOven = t > POPPED + 0.2 && t < DING + 0.4;
  const loafOut = t > DING + 0.4;
  const flour = clamp01(ramp(t, THUMP[0], COVERED + 0.5) * 0.55 + ramp(t, CHOO, CHOO + 0.4) * 0.45);
  const frozen = t > FROZE - 0.2 && t < LAUGH;
  const laughing = t > LAUGH && t < SHAPED + 1;
  const sniff = t > SMELL && t < TUMMY;
  const bennyT = thump(t, THUMP[0], POS.benny, BOWL_X + 150);
  const miloT = thump(t, THUMP[1], POS.milo, BOWL_X - 160);
  const daisyT = thump(t, THUMP[2], POS.daisy, BOWL_X + 170);
  const ahBack = AH.reduce((a, at) => a + bump(t, at - 0.05, at + 0.3), 0) + ramp(t, AH[2], CHOO) * 0.6;
  const sneeze = bump(t, CHOO, CHOO + 0.5);
  const smellTo: [number, number] = [700, 380];

  const common = (extra: Parameters<typeof stage>[1][number][3] = {}) => ({
    flour,
    wide: frozen ? 1 : extra.wide,
    still: frozen,
    happy: laughing || (sniff && !frozen) || (t > READY && t < GOLDEN + 3) || extra.happy,
    hop: laughing ? Math.abs(Math.sin(t * 9 + (extra.phase ?? 0))) * 18 : extra.hop,
    expr: laughing ? ("grin" as const) : extra.expr,
    lookAt: sniff ? { at: smellTo } : extra.lookAt,
  });

  const cast = stage(t, [
    [
      "RUBY",
      POS.ruby,
      Y,
      {
        s: 1,
        face: 1,
        ...common({
          lookAt: t < SQUISH[2] + 0.5 ? { at: [BOWL_X, TABLE_Y] } : undefined,
        }),
        holdR: t > POUR[0] - 0.3 && t < POUR[1] + 0.6 ? (
          <g transform="rotate(-120) translate(0 30)">
            <FlourSack s={0.55} />
          </g>
        ) : undefined,
        armR: t > POUR[0] - 0.3 && t < POUR[1] + 0.6 ? 110 : t > SQUISH[0] - 0.3 && t < SQUISH[2] + 0.4 ? 70 + squish * 20 : t > SHAPED && t < POPPED ? 80 : undefined,
        armL: t > SQUISH[0] - 0.3 && t < SQUISH[2] + 0.4 ? -70 - squish * 20 : undefined,
      },
    ],
    [
      "BENNY",
      bennyT.x,
      Y + 4,
      {
        s: 1,
        face: -1,
        ...common({ phase: 1, lookAt: bennyT.active ? { at: [BOWL_X, TABLE_Y] } : undefined }),
        armL: bennyT.active ? -bennyT.arm : undefined,
        armR: bennyT.active ? bennyT.arm : undefined,
        tilt: t > TWITCH && t < AH[0] ? Math.sin(t * 30) * 4 : t > AH[0] - 0.1 && t < CHOO + 0.5 ? -ahBack * 14 + sneeze * 30 : t > NOT_ME.start && t < NOT_ME.end ? Math.sin(t * 16) * 12 : undefined,
        lean: t > AH[0] - 0.1 && t < CHOO + 0.5 ? -ahBack * 6 + sneeze * 18 : undefined,
        open: t > AH[1] && t < CHOO + 0.2 ? 0.15 : undefined,
      },
    ],
    [
      "MILO",
      miloT.x,
      Y + 10,
      {
        s: 1,
        face: 1,
        ...common({ phase: 2, lookAt: t > MILO_Q.start && t < NOT_ME.end ? "BENNY" : miloT.active ? { at: [BOWL_X, TABLE_Y] } : undefined }),
        armL: miloT.active ? -miloT.arm : undefined,
        armR: miloT.active ? miloT.arm : undefined,
      },
    ],
    [
      "DAISY",
      daisyT.x,
      Y + 6,
      {
        s: 1,
        face: -1,
        ...common({ phase: 3, lookAt: daisyT.active ? { at: [BOWL_X, TABLE_Y] } : undefined }),
        armL: daisyT.active ? -daisyT.arm : undefined,
        armR: daisyT.active ? daisyT.arm : undefined,
      },
    ],
    [
      "PIP",
      POS.pip,
      TABLE_Y + 4,
      { s: 1, face: 1, z: 2000, ...common({ phase: 4, hop: bump(t, PIP_ASK.start, PIP_ASK.start + 0.4) * 30 }), armR: t > COURSE.end && t < COURSE.end + 1.2 ? 90 : undefined },
    ],
    ["POPPY", POS.poppy, TABLE_Y + 4, { s: 1, face: -1, z: 2001, ...common({ phase: 5 }) }],
  ]);
  const back = cast.filter((a) => a.name !== "PIP" && a.name !== "POPPY");
  const front = cast.filter((a) => a.name === "PIP" || a.name === "POPPY");
  const benny = cast[1];

  const thumpDust = THUMP.map((at, i) => <Dust key={i} x={BOWL_X} y={TABLE_Y - 70} t={t} at={at} s={1.1} color="#ffffff" />);
  const loafPos: [number, number] = loafOut
    ? [mix(OVEN.x, BOWL_X, easeOut(ramp(t, DING + 0.4, READY))), mix(OVEN.y, TABLE_Y + 4, easeOut(ramp(t, DING + 0.4, READY))) - bump(t, DING + 0.4, READY) * 120]
    : t > POPPED - 0.2
      ? [mix(BOWL_X, OVEN.x, easeOut(ramp(t, POPPED - 0.2, POPPED + 0.3))), mix(TABLE_Y - 30, OVEN.y, easeOut(ramp(t, POPPED - 0.2, POPPED + 0.3)))]
      : [BOWL_X, TABLE_Y - 30];

  return (
    <KitchenSet
      t={t}
      cam={cam}
      oven={clamp01(ovenOpen)}
      window="#a9dcff"
      back={
        <>
          <Actors list={back} t={t} />
          {/* tummy rumble lines */}
          {t > RUMBLE - 0.3 && t < RUMBLE + 1.2 && (
            <g stroke={OUT} strokeWidth={5} strokeLinecap="round" fill="none" opacity={1 - ramp(t, RUMBLE + 0.8, RUMBLE + 1.2)}>
              {[-1, 1].map((d) => (
                <path key={d} d={`M${benny.x + d * 110} ${benny.y - 120 + Math.sin(t * 40) * 4} q${d * 14} -12 0 -24 q${-d * 14} -12 0 -24`} />
              ))}
            </g>
          )}
        </>
      }
      onTable={
        <>
          {/* the bowl → the shaped loaf → into the oven → the golden bread */}
          {shaped < 1 && t < POPPED - 0.2 && (
            <g transform={`translate(${BOWL_X} ${TABLE_Y + 4}) scale(${1 - shaped * 0.15})`}>
              <Bowl fill={fill * (1 - dough)} dough={dough} squish={clamp01(squish)} />
            </g>
          )}
          {t > SHAPED + 0.6 && !inOven && (
            <g transform={`translate(${loafPos[0]} ${loafPos[1]}) scale(${loafOut ? 0.75 : 0.55})`}>
              {loafOut ? <Loaf glow={ramp(t, READY, READY + 0.5)} t={t} steam={1} /> : <ellipse cx={0} cy={-40} rx={130} ry={60} fill="#ffe1a8" stroke={OUT} strokeWidth={6} />}
            </g>
          )}
          {/* flour stream */}
          {t > POUR[0] && t < POUR[1] + 0.5 && <path d={`M${POS.ruby + 150} ${TABLE_Y - 210} Q${BOWL_X - 40} ${TABLE_Y - 160} ${BOWL_X - 20} ${TABLE_Y - 70}`} stroke="#ffffff" strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.95} />}
          {/* splash, salt, yeast */}
          {[0, 1, 2].map((k) => {
            const u = ramp(t, SPLASH - 0.2 + k * 0.08, SPLASH + 0.3 + k * 0.08);
            return u > 0 && u < 1 ? <path key={k} d="M0 -12 Q8 0 0 8 Q-8 0 0 -12Z" transform={`translate(${BOWL_X - 20 + k * 20} ${TABLE_Y - 220 + u * 150})`} fill="#7fd3ff" stroke={OUT} strokeWidth={3} /> : null;
          })}
          {[SALT, YEAST].map((at, j) =>
            [0, 1, 2, 3, 4, 5].map((k) => {
              const u = ramp(t, at - 0.2 + k * 0.05, at + 0.4 + k * 0.05);
              return u > 0 && u < 1 ? <circle key={`${j}${k}`} cx={BOWL_X - 25 + k * 10} cy={TABLE_Y - 200 + u * 130} r={4} fill={j ? "#e9b06a" : "#ffffff"} stroke={OUT} strokeWidth={1.5} /> : null;
            }),
          )}
          <Dust x={BOWL_X} y={TABLE_Y - 70} t={t} at={SPLASH} s={0.6} color="#7fd3ff" />
          {thumpDust}
          <Actors list={front} t={t} />
          {/* "Squish!" and "Thump!" */}
          {[...SQUISH.map((at) => ({ at, w: "SQUISH!", c: "#ffb3c6" })), ...THUMP.map((at) => ({ at, w: "THUMP!", c: "#ffd23f" }))].map(({ at, w, c }, i) => {
            const s = window4(t, at - 0.05, at + 0.1, at + 0.6, at + 0.8);
            if (s < 0.01) return null;
            return (
              <text key={i} x={BOWL_X + (i % 2 ? 140 : -140)} y={TABLE_Y - 250} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={70 * (0.7 + pop(t, at, 0.3) * 0.3)} fill={c} stroke={OUT} strokeWidth={8} paintOrder="stroke" opacity={s}>
                {w}
              </text>
            );
          })}
          <Bubble x={benny.x - 30} y={benny.y - 340} s={hold(t, CHOO, CHOO + 0.15, CHOO + 0.8, CHOO + 1)} text="AH-CHOO!" size={70} ink="#4a86e8" />
          <Bubble x={benny.x + 60} y={benny.y - 330} s={hold(t, RUMBLE - 0.2, RUMBLE, RUMBLE + 1.2, RUMBLE + 1.4)} text="GRRRUMBLE!" size={50} ink="#b5651d" />
          <Smell from={[OVEN.x - 60, OVEN.y - 120]} to={[400, 300]} t={t} opacity={hold(t, SMELL - 0.6, SMELL, TUMMY, TUMMY + 0.6) + hold(t, READY, READY + 0.5, GOLDEN + 3, GOLDEN + 4) * 0.6} />
          {loafOut && <Steam x={loafPos[0]} y={loafPos[1] - 110} t={t} opacity={ramp(t, READY, READY + 0.4)} />}
          {loafOut &&
            [0, 1, 2, 3, 4].map((i) => {
              const a = t * 1.8 + (i * Math.PI * 2) / 5;
              return <Sparkle key={i} x={loafPos[0] + Math.cos(a) * 150} y={loafPos[1] - 50 + Math.sin(a) * 60} s={ramp(t, GOLDEN - 0.2, GOLDEN + 0.3) * (0.7 + Math.sin(t * 6 + i) * 0.3)} rot={t * 90} />;
            })}
          {/* DING! */}
          {hold(t, DING - 0.05, DING + 0.1, DING + 1, DING + 1.3) > 0.01 && (
            <text x={OVEN.x} y={OVEN.y - 330} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={100} fill="#ffd23f" stroke={OUT} strokeWidth={10} paintOrder="stroke" transform={`rotate(8 ${OVEN.x} ${OVEN.y - 330})`}>
              DING!
            </text>
          )}
        </>
      }
      overlay={<FlourCloud x={1100} y={500} u={ramp(t, CHOO, CHOO + 3.6)} />}
    />
  );
};
