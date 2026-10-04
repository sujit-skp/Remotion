import React from "react";
import { AbsoluteFill } from "remotion";
import { Sparkle } from "../../GaneshRace/shapes";
import { GoldenEgg, Question, Twinkles, Word } from "../props";
import { Actors, Cam, camAt, drift, stage, useView } from "../stage";
import { FONT, G, Pt, bump, easeOut, hold, pop, qbez, ramp, window4 } from "../theme";
import { L, W } from "../timing";
import { BarnInside, Farm, NEST, SKY } from "../world";
import { ink } from "../../GaneshRaceV2/theme";

// 1. The Hook — Goldie rises from her glowing nest: a golden egg! One egg a day… or more? "Honk?" Title card.
export interface SceneProps {
  readonly t: number;
}
L(0, "NARRATOR");
const ASK = L(1, "NARRATOR");
const HONK = L(2, "GOLDIE");
const TITLE = L(3, "NARRATOR");
const RISE = W(0, "golden") - 0.5;
const EVERY = [W(0, "Every"), W(0, "single"), W(0, "day")];

const CAM: [number, Cam][] = [
  [0, { x: NEST.x, y: 760, z: 1.9 }],
  [RISE, { x: NEST.x, y: 780, z: 1.75 }],
  [RISE + 1.2, { x: NEST.x + 60, y: 760, z: 1.45 }],
  [ASK.start, { x: NEST.x + 60, y: 760, z: 1.5 }],
];

const EggShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CAM), t, 0.6);
  const u = easeOut(ramp(t, RISE, RISE + 0.9));
  const pos = qbez([NEST.x, NEST.y + 20], [NEST.x + 160, NEST.y - 160], [NEST.x + 290, 1000], u);
  const egg = pop(t, RISE + 0.35, 0.5);
  const cast = stage(t, [
    [
      "GOLDIE",
      pos[0],
      pos[1],
      {
        face: u > 0.5 ? -1 : 1,
        sit: 1 - ramp(t, RISE, RISE + 0.3),
        open: t < RISE - 0.4 ? 0.05 : undefined,
        flap: bump(t, RISE, RISE + 0.9),
        lookAt: u > 0.5 ? { at: [NEST.x, NEST.y - 40] } : "cam",
        happy: t > RISE + 1.2,
        puff: hold(t, RISE + 1.2, RISE + 1.6, ASK.start - 0.4, ASK.start),
      },
    ],
  ]);
  return (
    <BarnInside
      t={t}
      cam={cam}
      light={0.45}
      glow={0.35 + egg * 0.65}
      children={
        <>
          {egg > 0.01 && (
            <g transform={`translate(${NEST.x} ${NEST.y + 14}) scale(${egg})`}>
              <GoldenEgg s={1.3} glow={0.9} rays={egg} t={t} />
            </g>
          )}
          <Twinkles x={NEST.x} y={NEST.y - 40} t={t} r={110} n={5} s={egg} />
        </>
      }
      front={<Actors list={cast} t={t} />}
      overlay={
        <g>
          {/* "Every single day!" — three little eggs pop in a row */}
          {EVERY.map((at, i) => {
            const s = pop(t, at, 0.4) * (1 - ramp(t, ASK.start - 0.3, ASK.start));
            return s > 0.01 ? (
              <g key={i} transform={`translate(${660 + i * 300} 210) scale(${s})`}>
                <circle r={86} fill="#fff6d0" stroke={ink("#fff6d0")} strokeWidth={3} />
                <g transform="translate(0 40)">
                  <GoldenEgg s={1.05} />
                </g>
                <Sparkle x={52} y={-56} s={0.8} rot={t * 90} />
              </g>
            ) : null;
          })}
        </g>
      }
    />
  );
};

// This film's comic panel: a soft gradient with drifting gold dots and a vignette (not the Red Hen sunburst)
const Panel: React.FC<{ readonly t: number; readonly a: string; readonly b: string; readonly dot?: string; readonly children?: React.ReactNode }> = ({ t, a, b, dot = "#ffe9a6", children }) => {
  const v = useView();
  return (
    <AbsoluteFill style={{ backgroundColor: a }}>
      <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="ggPanel" cx="0.5" cy="0.45" r="0.75">
            <stop offset="0" stopColor={b} />
            <stop offset="1" stopColor={a} />
          </radialGradient>
          <radialGradient id="ggVignette" cx="0.5" cy="0.5" r="0.75">
            <stop offset="0.6" stopColor="#5a3a22" stopOpacity="0" />
            <stop offset="1" stopColor="#5a3a22" stopOpacity="0.28" />
          </radialGradient>
        </defs>
        <rect x={-10} y={-10} width={v.w + 20} height={v.h + 20} fill="url(#ggPanel)" />
        {new Array(Math.ceil(v.h / 120) + 2).fill(true).map((_, r) =>
          new Array(Math.ceil(v.w / 120) + 2).fill(true).map((__, c) => {
            const x = ((c * 120 + (r % 2) * 60 + t * 18) % (v.w + 240)) - 120;
            const y = ((r * 120 - t * 10) % (v.h + 240) + v.h + 240) % (v.h + 240) - 120;
            return <circle key={`${r}-${c}`} cx={x} cy={y} r={9 + Math.sin(t * 2 + r + c) * 3} fill={dot} opacity={0.55} />;
          }),
        )}
        {children}
        <rect x={-10} y={-10} width={v.w + 20} height={v.h + 20} fill="url(#ggVignette)" />
      </svg>
    </AbsoluteFill>
  );
};

// "One egg a day... or MORE?" — a split comic panel
const ChoiceShot: React.FC<SceneProps> = ({ t }) => {
  const v = useView();
  const one = pop(t, W(1, "happy") - 0.1, 0.45);
  const more = pop(t, W(1, "more") - 0.2, 0.45);
  const q = pop(t, ASK.start + 0.1, 0.4) * (1 - one);
  const heap: Pt[] = [
    [-150, 0],
    [-75, 0],
    [0, 0],
    [75, 0],
    [150, 0],
    [-112, -66],
    [-37, -66],
    [37, -66],
    [112, -66],
    [-75, -132],
    [0, -132],
    [75, -132],
    [-37, -198],
    [37, -198],
    [0, -262],
  ];
  return (
    <Panel t={t} a="#f6d98c" b="#fff6d8">
      {/* the question first: a big egg with "?" */}
      {q > 0.01 && (
        <g transform={`translate(${v.w / 2} ${v.h / 2 + 120}) scale(${q * 2.4})`}>
          <GoldenEgg glow={0.7} />
        </g>
      )}
      <Question x={v.w / 2 + 210} y={v.h / 2 - 60} s={q} t={t} />
      <Question x={v.w / 2 - 220} y={v.h / 2 - 20} s={q * 0.8} t={t + 1} />
      {/* left: one egg, a happy face */}
      {one > 0.01 && (
        <g transform={`translate(${v.w * 0.27} ${v.h / 2 + 30}) scale(${one})`}>
          <rect x={-330} y={-360} width={660} height={700} rx={50} fill="#cdeeb0" stroke={ink("#cdeeb0")} strokeWidth={5} />
          <g transform="translate(0 70)">
            <GoldenEgg s={2.6} glow={0.8} />
          </g>
          <circle cx={0} cy={-210} r={70} fill="#ffd23f" stroke={ink("#ffd23f")} strokeWidth={3} />
          <path d="M-26 -222 l0 6 M26 -222 l0 6" stroke="#6b4a1a" strokeWidth={9} strokeLinecap="round" />
          <path d="M-34 -190 Q0 -160 34 -190" stroke="#6b4a1a" strokeWidth={7} fill="none" strokeLinecap="round" />
          <text y={270} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={74} fill="#2f7a2a">
            1 a day
          </text>
        </g>
      )}
      {/* right: a heap of eggs, MORE? */}
      {more > 0.01 && (
        <g transform={`translate(${v.w * 0.73} ${v.h / 2 + 30}) scale(${more})`}>
          <rect x={-330} y={-360} width={660} height={700} rx={50} fill="#ffc9d6" stroke={ink("#ffc9d6")} strokeWidth={5} />
          <g transform="translate(0 170)">
            {heap.map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y + bump(t, W(1, "more") + i * 0.03, W(1, "more") + 0.3 + i * 0.03) * -30})`}>
                <GoldenEgg s={1.05} rot={(i % 3) * 8 - 8} />
              </g>
            ))}
          </g>
          <Word x={0} y={-230} s={1} text="MORE?" color="#ff4b6e" size={110} rot={-6} />
        </g>
      )}
      {one > 0.01 && <Word x={v.w / 2} y={v.h / 2 + 60} s={more} text="or" color="#ffffff" size={90} rot={0} />}
    </Panel>
  );
};

// Goldie, close up, head tilted: "Honk?"
const HonkShot: React.FC<SceneProps> = ({ t }) => {
  const v = useView();
  const cast = stage(t, [["GOLDIE", v.w / 2 - 80, v.h + 60, { s: 2.6, lookAt: "cam", shadow: false }]]);
  return (
    <Panel t={t} a="#9fd3c8" b="#e8f7ef" dot="#ffffff">
      <Actors list={cast} t={t} />
      <Question x={v.w / 2 + 420} y={v.h / 2 - 80} s={pop(t, HONK.start, 0.35)} t={t} />
    </Panel>
  );
};

// Title card: Jack and Goldie on the hill above the farm at golden hour
const TitleCard: React.FC<SceneProps> = ({ t }) => {
  const v = useView();
  const tall = v.h > v.w;
  const jackIn = pop(t, W(3, "farmer") - 0.3, 0.5);
  const s1 = pop(t, W(3, "The", 0) - 0.05, 0.5);
  const s2 = pop(t, W(3, "Golden") - 0.1, 0.45);
  const u = ramp(t, TITLE.start - 0.1, TITLE.end + 1);
  const cam = { x: 1720 - u * 120, y: 560, z: 0.95 };
  const cast = stage(t, [
    ["JACK", 1580, 1000 + (1 - jackIn) * 500, { s: 0.62, lookAt: "cam", armR: 150 + Math.sin(t * 10) * 16, elbowR: 20, auto: false }],
    ["GOLDIE", 1800, 1005, { s: 0.75, face: -1, lookAt: "cam", hop: bump((t * 1.6) % 2, 0.2, 0.6) * 20, flap: window4(t, W(3, "Golden"), W(3, "Golden") + 0.2, W(3, "Eggs") + 0.6, W(3, "Eggs") + 0.9) }],
  ]);
  return (
    <>
      <Farm
        t={t}
        cam={cam}
        sky={SKY.sunset}
        glow={1}
        children={
          <>
            {[1440, 1500, 1920, 1990].map((x, i) => (
              <g key={i} transform={`translate(${x} ${1010 - (i % 2) * 10}) rotate(${Math.sin(t * 2 + i) * 6})`}>
                <GoldenEgg s={0.6} glow={0.5} />
              </g>
            ))}
            <Actors list={cast} t={t} />
          </>
        }
      />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: tall ? 300 : 80, textAlign: "center" }}>
        <div style={{ transform: `scale(${s1}) rotate(${Math.sin(t * 2) * 1.5}deg)`, fontFamily: FONT, fontWeight: 800, fontSize: tall ? 150 : 176, lineHeight: 1, color: "#fff8e6", WebkitTextStroke: `5px ${G.goldDark}`, paintOrder: "stroke fill", textShadow: "0 8px 0 #c98a2a, 0 14px 24px rgba(90,58,34,0.35)" }}>
          The Goose
        </div>
        <div
          style={{
            marginTop: 26,
            transform: `scale(${s2})`,
            padding: "8px 46px 14px",
            borderRadius: 26,
            background: G.gold,
            border: `4px solid ${G.goldDark}`,
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: tall ? 62 : 74,
            color: "#6b4316",
            boxShadow: "0 8px 0 rgba(150,95,20,0.45)",
          }}
        >
          with the Golden Eggs
        </div>
      </AbsoluteFill>
    </>
  );
};

export const S1Hook: React.FC<SceneProps> = ({ t }) => {
  if (t < ASK.start - 0.15) return <EggShot t={t} />;
  if (t < HONK.start - 0.15) return <ChoiceShot t={t} />;
  if (t < TITLE.start - 0.1) return <HonkShot t={t} />;
  return <TitleCard t={t} />;
};
export const S1_SHOTS = [ASK.start - 0.15, HONK.start - 0.15, TITLE.start - 0.1];
