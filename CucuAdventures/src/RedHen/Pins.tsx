import React from "react";
import { AbsoluteFill } from "remotion";
import { Heart } from "../GaneshRace/shapes";
import { LineCtx } from "./cast";
import { Defs, Loaf, Sheaf, Sickle, Slice } from "./props";
import { Actors, Opts, stage } from "./stage";
import { FONT, K, OUT } from "./theme";
import { Name } from "./timing";
import { Meadow, Rays, Twinkles } from "./Thumbnails";
import { ink } from "./scenes/sets";

// Pinterest pins, 2:3 (1000×1500): a moral or quote in big type for parents and teachers, the cast, a footer.
// Render:  npx remotion still Red-Hen-Pin1 <out.png> --frame=15
export const PIN_W = 1000;
export const PIN_H = 1500;
const T = 0.2;
type Cast = [Name, number, number, Opts][];
const still: Opts = { open: 1, still: true };
const Cast: React.FC<{ readonly list: Cast }> = ({ list }) => <Actors list={stage(T, list.map(([n, x, y, o]) => [n, x, y, { ...still, ...o }]))} t={T} />;

// Headline block (HTML so it wraps): small kicker pill, big words, optional line under
const Headline: React.FC<{ readonly kicker?: string; readonly big: string; readonly bigColor: string; readonly sub?: string; readonly top?: number; readonly size?: number }> = ({
  kicker,
  big,
  bigColor,
  sub,
  top = 60,
  size = 150,
}) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "0 50px" }}>
    {kicker && (
      <div style={{ padding: "6px 34px 12px", borderRadius: 50, background: "#ffffff", border: `7px solid ${OUT}`, fontFamily: FONT, fontWeight: 800, fontSize: 50, color: OUT, transform: "rotate(-2deg)" }}>
        {kicker}
      </div>
    )}
    <div style={{ marginTop: 14, fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 0.98, color: bigColor, ...ink(size * 0.13), textShadow: "0 12px 0 rgba(59,36,23,0.5)", transform: "rotate(-2deg)" }}>{big}</div>
    {sub && <div style={{ marginTop: 18, fontFamily: FONT, fontWeight: 800, fontSize: 52, color: "#ffffff", ...ink(9) }}>{sub}</div>}
  </div>
);

const Footer: React.FC = () => (
  <div
    style={{
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      height: 130,
      background: OUT,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: FONT,
      fontWeight: 800,
      color: "#fff",
    }}
  >
    <div style={{ fontSize: 46, color: "#ffd23f", lineHeight: 1.1 }}>🐔 The Little Red Hen</div>
    <div style={{ fontSize: 32, lineHeight: 1.2 }}>▶ Free animated bedtime story for kids</div>
  </div>
);

const Frame: React.FC<{ readonly children: React.ReactNode; readonly html?: React.ReactNode }> = ({ children, html }) => (
  <AbsoluteFill style={{ backgroundColor: "#ffd23f" }}>
    <LineCtx.Provider value="self">
      <svg viewBox={`0 0 ${PIN_W} ${PIN_H}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <Defs />
        <defs>
          <radialGradient id="thumbVignette">
            <stop offset="0.55" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#3b2417" stopOpacity="0.3" />
          </radialGradient>
        </defs>
        {children}
      </svg>
    </LineCtx.Provider>
    {html}
    <Footer />
  </AbsoluteFill>
);

const cheer = (face: number, ph: number): Opts => ({ face, happy: true, expr: "grin", armR: 150, armL: -150, hop: 10 + (ph % 2) * 14, lookAt: "cam" });

// 1 — Bedtime Story About TEAMWORK
const Pin1: React.FC = () => (
  <Frame
    html={<Headline kicker="BEDTIME STORY ABOUT" big="TEAMWORK" bigColor="#ffd23f" sub="Let's do it together! 🌾" />}
  >
    <Rays w={PIN_W} h={PIN_H} a="#ff8f5a" b="#ffab76" cx={500} cy={950} />
    <Meadow w={PIN_W} h={PIN_H} y={1080} />
    <Cast
      list={[
        ["MILO", 150, 1190, { ...cheer(1, 0), s: 1.35 }],
        ["BENNY", 380, 1180, { ...cheer(1, 1), s: 1.4 }],
        ["DAISY", 830, 1190, { ...cheer(-1, 0), s: 1.35 }],
        ["RUBY", 610, 1250, { ...cheer(-1, 1), s: 1.65, armR: 95 }],
        ["PIP", 300, 1340, { ...cheer(1, 1), s: 1.1 }],
        ["POPPY", 860, 1350, { ...cheer(-1, 0), s: 1.1 }],
      ]}
    />
    <Twinkles pts={[[120, 760, 1], [880, 720, 1.1], [500, 640, 0.8]]} />
  </Frame>
);

// 2 — Grandpa Owl's quote
const Pin2: React.FC = () => (
  <Frame
    html={
      <div style={{ position: "absolute", top: 70, left: 60, right: 60, textAlign: "center" }}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 210, lineHeight: 0.6, color: "#ffd23f", ...ink(14) }}>“</div>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 98, lineHeight: 1.04, color: "#ffffff", ...ink(13), textShadow: "0 10px 0 rgba(20,24,64,0.5)" }}>
          The smallest help makes the <span style={{ color: "#ffd23f" }}>biggest difference.</span>
        </div>
        <div style={{ marginTop: 22, fontFamily: FONT, fontWeight: 800, fontSize: 48, color: "#e8cda0", ...ink(8) }}>— Grandpa Owl 🦉</div>
      </div>
    }
  >
    <Rays w={PIN_W} h={PIN_H} a="#3b5bb8" b="#4d6fcc" cx={500} cy={1050} />
    {/* the oak branch */}
    <path d="M-20 1180 C200 1150 420 1170 640 1140 L650 1185 C430 1215 210 1200 -20 1230Z" fill="#7a4a24" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    <circle cx={60} cy={1080} r={150} fill="#2f8a43" stroke={OUT} strokeWidth={8} />
    <circle cx={60} cy={1080} r={140} fill="#2f8a43" />
    <Cast
      list={[
        ["OWL", 430, 1160, { s: 2.1, happy: true, lookAt: "cam", armR: 40, shadow: false }],
      ]}
    />
    <Meadow w={PIN_W} h={PIN_H} y={1300} />
    <Cast list={[["RUBY", 790, 1370, { s: 1.6, face: -1, lookAt: { at: [430, 900] }, happy: true }], ["PIP", 630, 1372, { s: 1.15, face: -1, lookAt: { at: [430, 900] }, wide: 0.5 }]]} />
    <Twinkles pts={[[150, 720, 0.9], [880, 760, 1], [700, 980, 0.7]]} />
  </Frame>
);

// 3 — A Story About SHARING & SAYING SORRY
const Pin3: React.FC = () => (
  <Frame html={<Headline kicker="A KIDS' STORY ABOUT" big="SHARING & SAYING SORRY" bigColor="#ff6b8b" size={128} />}>
    <Rays w={PIN_W} h={PIN_H} a="#ffc35a" b="#ffd685" cx={500} cy={1050} />
    <Cast
      list={[
        ["BENNY", 720, 1250, { s: 1.75, face: -1, happy: true, expr: "grin", armR: 100, holdR: <Slice s={0.9} /> }],
        ["RUBY", 300, 1260, { s: 1.75, face: 1, happy: true, armR: 85, holdR: <Slice s={0.9} /> }],
      ]}
    />
    <rect x={-20} y={1220} width={1040} height={300} fill={K.wood} stroke={OUT} strokeWidth={8} />
    <path d="M80 1220 L920 1220 L960 1320 L40 1320Z" fill="#ff6b6b" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <g transform="translate(500 1300)">
      <Loaf s={0.95} glow={1} t={T} />
    </g>
    {[0, 1, 2, 3].map((i) => (
      <Heart key={i} x={200 + i * 200} y={690 - (i % 2) * 40} s={1.6} />
    ))}
  </Frame>
);

// 4 — HARD WORK PAYS OFF
const Pin4: React.FC = () => (
  <Frame html={<Headline kicker="MORAL OF THE STORY" big="HARD WORK PAYS OFF" bigColor="#ffd23f" size={140} />}>
    <Rays w={PIN_W} h={PIN_H} a="#5bb6f5" b="#86cbf8" cx={500} cy={1000} />
    {/* golden wheat behind */}
    {new Array(14).fill(true).map((_, i) => (
      <g key={i} transform={`translate(${30 + i * 72} ${1200 + (i % 3) * 18}) scale(${1.25 + (i % 2) * 0.2}) rotate(${(i % 2 ? 1 : -1) * 4})`}>
        <Sheaf />
      </g>
    ))}
    <Meadow w={PIN_W} h={PIN_H} y={1220} />
    <Cast
      list={[
        ["RUBY", 520, 1340, { s: 2.0, face: 1, happy: true, expr: "grin", armR: 95, armL: 60, holdR: <Sickle />, holdL: <g transform="translate(-30 70)"><Sheaf s={0.9} /></g>, lookAt: "cam" }],
        ["PIP", 230, 1350, { s: 1.25, face: 1, happy: true, armR: 150, lookAt: "cam" }],
        ["POPPY", 820, 1355, { s: 1.25, face: -1, happy: true, armR: 150, lookAt: "cam" }],
      ]}
    />
    <Twinkles pts={[[120, 780, 1.1], [880, 820, 1], [520, 700, 0.8]]} />
  </Frame>
);

// 5 — 5 questions to ask after story time (for teachers and parents)
const QUESTIONS = ["Why did the friends say “Not me”?", "How did Ruby feel working alone?", "What changed when the wind came?", "Should Ruby share her bread?", "How do YOU help at home?"];
const Pin5: React.FC = () => (
  <Frame
    html={
      <>
        <Headline big="5 Questions to Ask After Story Time" bigColor="#ffffff" size={96} top={50} />
        <div
          style={{
            position: "absolute",
            top: 420,
            left: 60,
            right: 60,
            padding: "30px 40px",
            borderRadius: 36,
            background: "#fffaf0",
            border: `8px solid ${OUT}`,
            boxShadow: "0 12px 0 rgba(59,36,23,0.35)",
          }}
        >
          {QUESTIONS.map((q, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, margin: "12px 0", fontFamily: FONT, fontWeight: 800, fontSize: 44, lineHeight: 1.1, color: OUT }}>
              <div style={{ flex: "0 0 74px", height: 74, borderRadius: 37, background: ["#ff6b8b", "#4fc3f7", "#7ed957", "#ffb02e", "#b388ff"][i], border: `6px solid ${OUT}`, color: "#fff", textAlign: "center", lineHeight: "64px", fontSize: 46 }}>
                {i + 1}
              </div>
              {q}
            </div>
          ))}
        </div>
      </>
    }
  >
    <Rays w={PIN_W} h={PIN_H} a="#7ed957" b="#9be57b" cx={500} cy={1200} />
    <Meadow w={PIN_W} h={PIN_H} y={1250} />
    <Cast
      list={[
        ["RUBY", 220, 1380, { s: 1.55, face: 1, happy: true, armR: 95, lookAt: "cam" }],
        ["BENNY", 520, 1375, { s: 1.4, face: 1, lookAt: "cam", brow: 0.6 }],
        ["MILO", 800, 1380, { s: 1.4, face: -1, lookAt: "cam", wide: 0.4 }],
      ]}
    />
  </Frame>
);

const PINS: React.FC[] = [Pin1, Pin2, Pin3, Pin4, Pin5];
export const PIN_IDS = [1, 2, 3, 4, 5];
export const Pin: React.FC<{ readonly n: number }> = ({ n }) => {
  const C = PINS[n - 1];
  return <C />;
};
