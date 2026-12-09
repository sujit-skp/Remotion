// 09 Hong Kong — YouTube community-post carousel (4 cards, 1:1), the China card frame with the film's own drawn scenes:
// card 1 = the 1841 hook, card 2 = the 99-year lease, card 3 = "forever" was the small part (water from China),
// card 4 = midnight 1997 + "Full video on the channel now ▶". Every line states only what the film says.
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
        <filter id={`hkp${n}-noise`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves={3} stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.33  0 0 0 0 0.16  0 0 0 0.45 0" />
        </filter>
        <radialGradient id={`hkp${n}-vig`} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.6" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#5a3d14" stopOpacity={0.28} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1080} filter={`url(#hkp${n}-noise)`} opacity={0.35} />
      <rect width={1080} height={1080} fill={`url(#hkp${n}-vig)`} />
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

const MARINE = { hat: "shako" as const, coat: "#c8282e", legs: "#f4f1e8", outfit: "uniform" as const };
const SAILOR = { hat: "forage" as const, coat: "#22356f", legs: "#f4f1e8" };
const FISHER = { hat: "kasa" as const, coat: "#4f6a8a", legs: "#3a3430", outfit: "smock" as const };

/** 1 — the hook: the flag on the beach, 1841 (today a street, far from the sea). */
export const HkPost1: React.FC = () => (
  <Card n={1} title="POSSESSION POINT, 1841" titleSize={68} caption="Britain raised its flag on this beach. Today it is a street, far from the sea." mood="surprised">
    <ScenePanel
      spec={{
        set: "hkshore",
        tint: "winter",
        pan: 0,
        props: [{ k: "unionflag", x: 1060, y: 1040, s: 1.25 }],
        figs: [
          { x: 560, y: 1030, ...FISHER, mood: "scared", s: 0.95 },
          { x: 900, y: 1035, ...SAILOR, mood: "calm", s: 1.0 },
          { x: 1260, y: 1035, ...MARINE, mood: "happy", s: 1.0, facing: -1 },
          { x: 1440, y: 1035, ...MARINE, mood: "calm", s: 1.0, facing: -1 },
        ],
      }}
      c={{ t: 1, sec: 6 }}
    />
  </Card>
);

/** 2 — the 99-year lease. */
export const HkPost2: React.FC = () => (
  <Card n={2} title="A 99-YEAR LEASE" titleSize={84} caption="Signed in 1898 for the New Territories. It ran out on 30 June 1997." mood="smug">
    <ScenePanel
      spec={{
        set: "hkhills",
        tint: "day",
        pan: 0,
        figs: [
          { x: 760, y: 1035, hat: "none", hair: "#1f1a16", coat: "#3f4a6a", legs: "#2b2f38", outfit: "smock", mood: "calm", s: 1.0 },
          { x: 1160, y: 1035, hat: "guan", outfit: "hanfu", coat: "#4a3a5a", legs: "#2b2230", mood: "angry", s: 1.0, facing: -1 },
        ],
      }}
    />
  </Card>
);

/** 3 — "forever" was the small part; the water came from China. */
export const HkPost3: React.FC = () => (
  <Card n={3} title="'FOREVER' WAS THE SMALL PART" titleSize={60} caption="The land, the water and the growth were in the leased part — and in China behind it." mood="happy">
    <ScenePanel
      spec={{
        set: "hkstreet",
        tint: "day",
        pan: 0,
        props: [{ k: "standpipe", x: 230, y: 1050, s: 1.1 }],
        figs: [
          { x: 640, y: 1035, hat: "none", hair: "#1f1a16", legs: "#2b2f38", coat: "#2552c4", outfit: "shirt", mood: "angry", s: 0.95, facing: -1 },
          { x: 800, y: 1035, hat: "none", hair: "#2a1d12", legs: "#2b2f38", dress: true, coat: "#dc3b33", mood: "calm", s: 0.92, facing: -1 },
        ],
      }}
    />
  </Card>
);

/** 4 — midnight, 1 July 1997. */
export const HkPost4: React.FC = () => (
  <Card n={4} title="MIDNIGHT, 1 JULY 1997" titleSize={72} caption="156 years after the flag went up, it came down — in the rain." mood="happy" cta>
    <ScenePanel
      spec={{
        set: "hkshore",
        bare: true,
        tint: "night",
        rain: true,
        pan: 0,
        props: [
          { k: "flag2", x: 760, y: 1040, s: 1.15, c: "prc" },
          { k: "flag2", x: 1160, y: 1040, s: 1.15, c: "hk" },
        ],
      }}
      c={{ t: 1, sec: 6 }}
    />
  </Card>
);
