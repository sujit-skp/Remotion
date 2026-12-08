// 08 China — YouTube community-post carousel (4 cards, 1:1), the Japan/America card frame with the film's own drawn
// scenes in the panel: card 1 = the 1978 hook, cards 2–3 = the Mandate of Heaven and the dynastic cycle, card 4 = Rome
// fell once / China kept coming back + "Full video on the channel now ▶". Every line states only what the film says.
// Designed at 1080×1080; render --scale=2 --frame=15 → 2160×2160 PNG.
import React from "react";
import { AbsoluteFill } from "remotion";
import { P } from "../../branding/art";
import { Host, HostMood } from "../../branding/HostV4";
import { HAND, NUM, TITLE } from "../../kit/ui";
import { SceneView, type SceneSpec } from "../../kit/sets";
import type { Ctx } from "../../kit/film";

const MX = 300;
const MY = 300;
const MW = 740;
const MH = 500;
const CTX: Ctx = { t: 0.6, from: 0, sec: 2.4, dur: 4, abs: 2.4, frame: 72, talk: 0, mouth: null, blink: false };

/** One of the film's drawn scenes, cropped into the gold-framed panel. */
const ScenePanel: React.FC<{ spec: SceneSpec; c?: Partial<Ctx> }> = ({ spec, c }) => (
  <>
    <div style={{ position: "absolute", left: MX - 10, top: MY - 10, width: MW + 20, height: MH + 20, borderRadius: 30, background: P.goldDeep }} />
    <div style={{ position: "absolute", left: MX - 4, top: MY - 4, width: MW + 8, height: MH + 8, borderRadius: 25, background: P.gold }} />
    <div style={{ position: "absolute", left: MX, top: MY, width: MW, height: MH, borderRadius: 22, overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 1920, height: 1080, left: (MW - 1920 * (MH / 1080)) / 2, top: 0, transform: `scale(${MH / 1080})`, transformOrigin: "0 0" }}>
        <SceneView spec={spec} c={{ ...CTX, ...c }} />
      </div>
    </div>
  </>
);

const Card: React.FC<{ n: number; title: string; titleSize?: number; caption: string; mood?: HostMood; cta?: boolean; children: React.ReactNode }> = ({
  n,
  title,
  titleSize = 76,
  caption,
  mood = "happy",
  cta,
  children,
}) => (
  <AbsoluteFill style={{ background: P.parch, overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1080" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <filter id={`cnp${n}-noise`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves={3} stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.33  0 0 0 0 0.16  0 0 0 0.45 0" />
        </filter>
        <radialGradient id={`cnp${n}-vig`} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.6" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#5a3d14" stopOpacity={0.28} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1080} filter={`url(#cnp${n}-noise)`} opacity={0.35} />
      <rect width={1080} height={1080} fill={`url(#cnp${n}-vig)`} />
      <rect x={18} y={18} width={1044} height={1044} rx={26} fill="none" stroke={P.goldDeep} strokeWidth={5} />
    </svg>
    <div
      style={{
        position: "absolute",
        top: 52,
        left: 60,
        right: 60,
        height: 220,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        fontFamily: TITLE,
        fontWeight: 900,
        fontSize: titleSize,
        lineHeight: 1.08,
        color: P.royalDeep,
        letterSpacing: 1,
      }}
    >
      {title}
    </div>
    {children}
    <svg viewBox="0 0 1080 1080" style={{ position: "absolute", inset: 0 }}>
      <Host x={132} y={808} scale={0.57} mood={mood} point={88} />
    </svg>
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: 838,
        height: 118,
        background: P.royalDeep,
        borderRadius: 18,
        boxShadow: "0 5px 0 rgba(20,48,122,0.35)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: P.cream,
        fontFamily: HAND,
        fontSize: cta ? 34 : 38,
        lineHeight: 1.12,
        textAlign: "center",
        padding: "0 28px",
      }}
    >
      <div>{caption}</div>
      {cta && <div style={{ color: P.goldLight, fontSize: 36, marginTop: 4 }}>Full video on the channel now ▶</div>}
    </div>
    <div style={{ position: "absolute", left: 64, top: 976, fontFamily: TITLE, fontWeight: 900, fontSize: 30, letterSpacing: 3, color: P.crimsonDeep }}>
      QUILL &amp; KINGDOM HISTORY
    </div>
    <div style={{ position: "absolute", right: 64, top: 970, fontFamily: NUM, fontWeight: 700, fontSize: 38, color: P.ink }}>{n}/4</div>
  </AbsoluteFill>
);

const F78 = { hat: "worker" as const, coat: "#3b4a6b", legs: "#2b2f38" };
const F78B = { hat: "none" as const, hair: "#1f1a16", coat: "#4f5560", legs: "#2b2f38" };

/** 1 — the hook: the secret pact hidden in the bamboo pole, November 1978. */
export const CnPost1: React.FC = () => (
  <Card n={1} title="NOVEMBER 1978" titleSize={96} caption="18 starving farmers sign a secret pact and hide it in a bamboo pole in the roof." mood="surprised">
    <ScenePanel
      spec={{
        set: "mudhut",
        tint: "night",
        pan: 0,
        zoom: [1.06, 1.06],
        focus: [960, 860],
        props: [{ k: "farmtable", x: 960, y: 1030, s: 1.45, c: "prints" }, { k: "lamp", x: 960, y: 812, s: 1.3 }],
        front: [{ k: "rollin", x: 360, y: 173 }],
        figs: [
          { x: 610, y: 1060, ...F78, mood: "scared", s: 1.1, rightArm: 140, leftArm: 140 },
          { x: 1320, y: 1060, ...F78B, mood: "scared", s: 1.08, facing: -1, leftArm: 40 },
        ],
      }}
      c={{ t: 1, sec: 6 }}
    />
  </Card>
);

/** 2 — the Mandate of Heaven: rule well or Heaven fires you. */
export const CnPost2: React.FC = () => (
  <Card n={2} title="THE MANDATE OF HEAVEN" titleSize={68} caption="Keep the river from flooding, the country unified, the granaries full — or Heaven fires you." mood="smug">
    <ScenePanel
      spec={{
        set: "shangcity",
        pan: 0,
        props: [{ k: "heavenlight", x: 960, y: 1060 }],
        figs: [{ x: 960, y: 1060, hat: "mian", coat: "#1f2f5a", legs: "#1a1a22", beard: "#1f1a16", mood: "happy", s: 1.2, rightArm: 120 }],
      }}
    />
  </Card>
);

/** 3 — the dynastic cycle. */
export const CnPost3: React.FC = () => (
  <Card n={3} title="THE DYNASTIC CYCLE" titleSize={76} caption="Rise, golden age, corruption, disaster, rebellion, new dynasty — for 4,000 years." mood="happy">
    <ScenePanel spec={{ set: "scroll", pan: 0, props: [{ k: "cycle", x: 960, y: 560, s: 1.0, a: 2, b: 2 }] }} />
  </Card>
);

/** 4 — Rome fell once; China kept coming back. */
export const CnPost4: React.FC = () => (
  <Card n={4} title="ROME FELL ONCE" titleSize={92} caption="China shattered a dozen times — and rebuilt every time." mood="happy" cta>
    <ScenePanel
      spec={{
        set: "changan",
        tint: "night",
        pan: 0,
        props: [{ k: "fireworks", x: 960, y: 300, s: 1.0 }],
      }}
    />
  </Card>
);
