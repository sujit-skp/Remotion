import React from "react";
import { AbsoluteFill } from "remotion";
import { Sparkle } from "../../GaneshRace/shapes";
import { Bubble, GoldSeed, Loaf, Question } from "../props";
import { Actors, Cam, camAt, drift, stage, useView } from "../stage";
import { FONT, OUT, bump, easeOut, mix, pop, ramp, window4 } from "../theme";
import { L, W } from "../timing";
import { SKY } from "../world";
import { Burst, Farm, NO_FIELD, Panel, SceneProps, ink } from "./sets";

// 1. The Hook — the golden seed, three quick "Not me!" panels, "Who will help?", title card
L(0, "NARRATOR");
const PROBLEM = L(1, "NARRATOR").start;
const NOT = [L(2, "BENNY"), L(3, "DAISY"), L(4, "MILO")];
const UHOH = L(5, "NARRATOR");
const FIND = W(5, "Let's");
const TITLE = L(6, "NARRATOR").start;

const SEED: [number, number] = [900, 930];
const CAM: [number, Cam][] = [
  [0, { x: 900, y: 860, z: 2.6 }],
  [PROBLEM - 0.3, { x: 900, y: 850, z: 2.2 }],
  [PROBLEM + 0.7, { x: 960, y: 800, z: 1.5 }],
  [NOT[0].start, { x: 960, y: 800, z: 1.45 }],
];

const SeedShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CAM), t, 0.5);
  const glow = 0.8 + Math.sin(t * 3) * 0.2;
  const loaf = window4(t, W(0, "bread") - 0.3, W(0, "bread") + 0.1, PROBLEM, PROBLEM + 0.4);
  const ruby = stage(t, [
    [
      "RUBY",
      mix(620, 760, easeOut(ramp(t, PROBLEM - 0.2, PROBLEM + 0.6))),
      950,
      { lookAt: { at: SEED }, walk: ramp(t, PROBLEM - 0.2, PROBLEM) * (1 - ramp(t, PROBLEM + 0.5, PROBLEM + 0.7)), phase: t * 12, slant: t > PROBLEM + 0.8 ? 0.9 : 0, armR: t > PROBLEM + 0.8 ? 120 : 12 },
    ],
  ]);
  return (
    <Farm t={t} cam={cam} sky={SKY.day} field={NO_FIELD}>
      <g transform={`translate(${SEED[0]} ${SEED[1] - 6 + Math.sin(t * 2) * 3})`}>
        <GoldSeed s={1.8} glow={glow} rot={Math.sin(t) * 10} />
        {[0, 1, 2, 3].map((i) => {
          const a = t * 1.8 + (i * Math.PI) / 2;
          return <Sparkle key={i} x={Math.cos(a) * 50} y={Math.sin(a) * 30 - 10} s={0.5 + Math.sin(t * 6 + i) * 0.25} rot={t * 90} />;
        })}
      </g>
      {loaf > 0.01 && (
        <g transform={`translate(${SEED[0]} ${SEED[1] - 80 - loaf * 20}) scale(${0.35 * loaf})`} opacity={loaf}>
          <Loaf glow={1} t={t} steam={1} />
        </g>
      )}
      {t > PROBLEM - 0.3 && <Actors list={ruby} t={t} />}
    </Farm>
  );
};

// Three comic panels, one per friend
const PANELS: { name: "BENNY" | "DAISY" | "MILO"; a: string; b: string }[] = [
  { name: "BENNY", a: "#ff8fb3", b: "#ffb3cc" },
  { name: "DAISY", a: "#4fc3f7", b: "#8edcff" },
  { name: "MILO", a: "#7ed957", b: "#a8ea8a" },
];
const NotMePanels: React.FC<SceneProps> = ({ t }) => {
  const v = useView();
  const tall = v.h > v.w;
  const pw = tall ? v.w : v.w / 3;
  const ph = tall ? (v.h - v.safeTop) / 3 : v.h;
  return (
    <Panel>
      <rect width={v.w} height={v.h} fill={OUT} />
      {PANELS.map((pn, i) => {
        const at = NOT[i].start - 0.15;
        const drop = easeOut(ramp(t, at, at + 0.3));
        const out = easeOut(ramp(t, UHOH.start - 0.1, UHOH.start + 0.25));
        const slide = (1 - drop) * -1200 + out * 1200 * (i % 2 ? -1 : 1);
        const x0 = tall ? slide * (i % 2 ? -1 : 1) : i * pw;
        const y0 = tall ? v.safeTop + i * ph : slide;
        const a = stage(t, [
          [pn.name, tall ? pw * 0.3 : pw / 2, ph - 20, { s: tall ? 1.25 : 1.75, lookAt: "cam", expr: t > NOT[i].end ? "flat" : "smile", slant: t > NOT[i].end ? -0.6 : 0 }],
        ]);
        return (
          <g key={pn.name} transform={`translate(${x0} ${y0})`}>
            <defs>
              <clipPath id={`panel${i}`}>
                <rect x={8} y={8} width={pw - 16} height={ph - 16} rx={26} />
              </clipPath>
            </defs>
            <g clipPath={`url(#panel${i})`}>
              <Burst t={t} a={pn.a} b={pn.b} cx={tall ? pw * 0.3 : pw / 2} cy={ph * 0.65} />
              <Actors list={a} t={t} />
            </g>
            <rect x={8} y={8} width={pw - 16} height={ph - 16} rx={26} fill="none" stroke={OUT} strokeWidth={14} />
            <Bubble x={tall ? pw * 0.68 : pw / 2 + 10} y={tall ? ph * 0.3 : 190} s={pop(t, NOT[i].start, 0.35) * (tall ? 0.85 : 1)} text="NOT ME!" size={96} tail={-1} />
          </g>
        );
      })}
    </Panel>
  );
};

const WhoWillHelp: React.FC<SceneProps> = ({ t }) => {
  const v = useView();
  const a = stage(t, [
    [
      "RUBY",
      v.w / 2,
      v.h - 80,
      {
        s: 2,
        lookAt: t < FIND ? [Math.sin(t * 1.5) * 0.8, -0.3] : "cam",
        wide: t < W(5, "Who") ? 1 : 0,
        expr: t < W(5, "Who") ? "o" : "smile",
        slant: t > W(5, "Who") && t < FIND ? 0.8 : 0,
        armL: t < FIND ? 12 : mix(12, 150, bump(t, FIND, FIND + 1.2)),
        armR: t < FIND ? 80 + Math.sin(t * 3) * 10 : mix(12, 150, bump(t, FIND, FIND + 1.2)),
        hop: bump(t, FIND, FIND + 0.5) * 60,
      },
    ],
  ]);
  return (
    <Panel>
      <Burst t={t} a="#ffd23f" b="#ffe57a" cy={v.h * 0.65} />
      <Actors list={a} t={t} />
      <Question x={v.w * 0.29} y={v.h - 720} s={pop(t, W(5, "Who"), 0.4)} t={t} />
      <Question x={v.w * 0.72} y={v.h - 780} s={pop(t, W(5, "help"), 0.4)} t={t + 1} />
      <Question x={v.w * 0.68} y={v.h - 460} s={pop(t, W(5, "hen"), 0.4) * 0.7} t={t + 2} />
    </Panel>
  );
};

const TitleCard: React.FC<SceneProps> = ({ t }) => {
  const v = useView();
  const s1 = pop(t, TITLE + 0.05, 0.5);
  const s2 = pop(t, W(6, "and") - 0.1, 0.45);
  const cast = stage(t, [
    ["PIP", v.w / 2 - 260, v.h - 70, { lookAt: "cam", hop: bump((t * 2) % 2, 0.2, 0.6) * 20 }],
    ["RUBY", v.w / 2, v.h - 40, { s: v.h > v.w ? 1.6 : 1.15, lookAt: "cam", armR: 130 + Math.sin(t * 10) * 18 }],
    ["POPPY", v.w / 2 + 260, v.h - 70, { lookAt: "cam", face: -1, hop: bump((t * 2 + 0.5) % 2, 0.2, 0.6) * 20 }],
  ]);
  return (
    <>
      <Panel>
        <Burst t={t} a="#ffb347" b="#ffc977" cy={v.h - 180} />
        {new Array(Math.ceil(v.w / 240)).fill(true).map((_, i) => (
          <g key={i} transform={`translate(${120 + i * 240} ${v.h + 20}) rotate(${Math.sin(t * 2 + i) * 4})`}>
            <path d="M0 0 L0 -260" stroke={OUT} strokeWidth={10} />
            <path d="M0 0 L0 -260" stroke="#e8b93a" strokeWidth={5} />
            {[0, 1, 2, 3].map((k) => (
              <ellipse key={k} cx={k % 2 ? 10 : -10} cy={-200 - k * 18} rx={9} ry={16} fill="#f5c542" stroke={OUT} strokeWidth={3} />
            ))}
          </g>
        ))}
        <Actors list={cast} t={t} />
      </Panel>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: v.h > v.w ? 300 : 90, textAlign: "center" }}>
        <div style={{ transform: `scale(${s1}) rotate(${Math.sin(t * 2) * 1.5}deg)`, fontFamily: FONT, fontWeight: 800, fontSize: 168, lineHeight: 1, color: "#ff4b3e", ...ink(20), textShadow: "0 12px 0 #7a1f12" }}>
          The Little Red Hen
        </div>
        <div
          style={{
            marginTop: 30,
            transform: `scale(${s2})`,
            padding: "8px 46px 14px",
            borderRadius: 60,
            background: "#ffd23f",
            border: `8px solid ${OUT}`,
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 70,
            color: OUT,
            boxShadow: "0 10px 0 rgba(59,36,23,0.4)",
          }}
        >
          and the Golden Wheat
        </div>
      </AbsoluteFill>
    </>
  );
};

export const S1Hook: React.FC<SceneProps> = ({ t }) => {
  if (t < NOT[0].start - 0.15) return <SeedShot t={t} />;
  if (t < UHOH.start + 0.25) return <NotMePanels t={t} />;
  if (t < TITLE) return <WhoWillHelp t={t} />;
  return <TitleCard t={t} />;
};
