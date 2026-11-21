// SHORT 2 · "The $25 Million Deepfake Call" (Arup, Hong Kong, January 2024). Script: Stories/11 …/shorts/s2/script.txt.
// Word indexes = s2-words.json (lines start at 0, 21, 40, 49, 59; CTA 69). Story 10 Shorts style.
//   A  a laptop video call: the "finance chief" smiles, the money counter runs to $25,000,000, the face glitches; HOW?
//   B  Hong Kong at night (real photo, polaroid) → the employee at a desk joins a 4-face video call (JANUARY 2024)
//   C  the call grid: LOOKED RIGHT ✓ SOUNDED RIGHT ✓ → every face flips to a wireframe mask: DEEPFAKES
//   D  the transfers counter 1 → 15, ≈ US$25 MILLION (Flow still of the call behind, labelled)
//   E  a computer with an unbroken lock, an arrow to a person: IT WORKED ON PEOPLE
// Facts: Story 11 script lines 228–233 + review.md (Arup, Jan 2024, finance chief + colleagues deepfaked, 15 transfers,
// HK$200 M ≈ US$25 M, no systems compromised — Greig/WEF). The employee's gender is not stated (reports differ).
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Employee } from "../Scam/lib/cast";
import { EndCard, Era, FadeEnd, FlyingHost, Layer, Polaroid, Svg, cutAt, punchAt } from "./common";
import { Check, ColorFilters, Flash, Glitch, Grain, HEAD, Light, P, Ring, Rise, Shake, UI, W, lerp, pop, total } from "./kit";

const O = { stroke: P.navy, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const TILES = ["#f7d6c4", "#d9ead3", "#e0d7f0", "#f7e6b0"];

/** A simple video-call face in a tile (cx, cy, size); `mask` 0–1 turns it into a wireframe deepfake mask. */
export const CallFace: React.FC<{ cx: number; cy: number; s: number; hair: string; tie?: string; mask: number; jitter?: number }> = ({ cx, cy, s, hair, tie, mask, jitter = 0 }) => (
  <g transform={`translate(${cx + jitter} ${cy}) scale(${s})`}>
    <g opacity={1 - mask}>
      <path d="M -70 120 Q -70 50 0 50 Q 70 50 70 120 Z" fill="#3d405b" {...O} strokeWidth={3} />
      {tie && <path d="M -7 52 L 7 52 L 10 100 L 0 112 L -10 100 Z" fill={tie} {...O} strokeWidth={2} />}
      <circle cx={0} cy={0} r={46} fill="#ffe0c2" {...O} strokeWidth={3} />
      <path d="M -46 -6 Q -40 -54 0 -52 Q 40 -54 46 -6 Q 30 -30 0 -32 Q -30 -30 -46 -6 Z" fill={hair} {...O} strokeWidth={3} />
      <circle cx={-15} cy={4} r={4} fill={P.navy} />
      <circle cx={15} cy={4} r={4} fill={P.navy} />
      <path d="M -14 22 Q 0 32 14 22" fill="none" stroke={P.navy} strokeWidth={3} />
    </g>
    {mask > 0 && (
      <g opacity={mask} fill="none" stroke={P.cyan} strokeWidth={2.5}>
        <ellipse cx={0} cy={0} rx={46} ry={50} />
        {[-30, -10, 10, 30].map((x) => <path key={x} d={`M ${x} -48 Q ${x * 1.2} 0 ${x} 48`} />)}
        {[-30, -10, 10, 30].map((y) => <path key={y} d={`M -44 ${y} Q 0 ${y + 8} 44 ${y}`} />)}
        <path d="M -70 120 Q -70 50 0 50 Q 70 50 70 120" />
      </g>
    )}
  </g>
);
const Grid: React.FC<{ x: number; y: number; w: number; h: number; mask: number[]; f: number }> = ({ x, y, w, h, mask, f }) => {
  const tw = (w - 30) / 2;
  const th = (h - 30) / 2;
  const looks = [
    { hair: "#2a1c16", tie: P.coral },
    { hair: "#9a9a9a", tie: undefined },
    { hair: "#5a3a24", tie: undefined },
    { hair: "#141218", tie: P.indigo },
  ];
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={26} fill="#1f2b3a" {...O} strokeWidth={6} />
      {looks.map((l, i) => {
        const tx = x + 10 + (i % 2) * (tw + 10);
        const ty = y + 10 + Math.floor(i / 2) * (th + 10);
        return (
          <g key={i}>
            <rect x={tx} y={ty} width={tw} height={th} rx={14} fill={mask[i] > 0.5 ? "#0e1626" : TILES[i]} />
            <clipPath id={`tile${i}`}><rect x={tx} y={ty} width={tw} height={th} rx={14} /></clipPath>
            <g clipPath={`url(#tile${i})`}>
              <CallFace cx={tx + tw / 2} cy={ty + th * 0.48} s={th / 260} hair={l.hair} tie={l.tie} mask={mask[i]} jitter={mask[i] > 0 && mask[i] < 1 ? Math.sin(f * 3 + i) * 6 : 0} />
            </g>
            {i === 0 && <text x={tx + 18} y={ty + th - 18} fontFamily={UI} fontWeight={700} fontSize={th * 0.09} fill={mask[0] > 0.5 ? P.cyan : P.navy}>“Finance chief”</text>}
          </g>
        );
      })}
    </g>
  );
};

/* ---------------------------------------------------------------- A · the call (hook) */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const FAKE = W(12);
  const LOST = W(16);
  const HOW = W(20);
  const tag = 1 - lerp(f, W(5) - 6, W(5), 0, 1);
  const money = Math.round(25 * lerp(f, LOST, LOST + 30, 0, 1));
  const mask = lerp(f, FAKE, FAKE + 10, 0, 1);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #172B4D 0%, #24407a 100%)", overflow: "hidden" }}>
      <Svg>
        {/* laptop */}
        <g {...O} strokeWidth={6}>
          <rect x={100} y={700} width={880} height={580} rx={30} fill="#2b2f38" />
          <path d="M 40 1280 L 1040 1280 L 1080 1340 L 0 1340 Z" fill="#9aa0aa" />
        </g>
        <rect x={130} y={730} width={820} height={520} rx={16} fill={TILES[0]} />
        <clipPath id="hookScreen"><rect x={130} y={730} width={820} height={520} rx={16} /></clipPath>
        <g clipPath="url(#hookScreen)">
          <CallFace cx={540} cy={960} s={2.4} hair="#2a1c16" tie={P.coral} mask={mask} jitter={mask > 0 && mask < 1 ? Math.sin(f * 3) * 12 : 0} />
        </g>
        <rect x={130} y={730} width={820} height={60} rx={16} fill="#1f2b3a" opacity={0.85} />
        <text x={160} y={772} fontFamily={UI} fontWeight={700} fontSize={32} fill="#fff">● LIVE · “Finance chief”</text>
        {/* the money counter */}
        <g transform="translate(540 1520)" opacity={f < LOST - 2 ? 0 : 1}>
          <rect x={-360} y={-90} width={720} height={150} rx={28} fill={P.navy} stroke="#fff" strokeWidth={5} />
          <text x={0} y={30} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={86} fill={P.coral}>−${money},000,000</text>
        </g>
      </Svg>
      <div style={{ position: "absolute", top: 170, left: 50, right: 50 }}>
        <Rise text="Your finance chief is on video" at={[W(0), W(1), W(2), W(3), W(4), W(5)]} size={86} color="#fff" font={HEAD} highlight={{ "video.": P.cyan, video: P.cyan }} />
      </div>
      <div style={{ position: "absolute", top: 560, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: tag }}>
        <div style={{ padding: "12px 26px", borderRadius: 28, background: P.yellow, border: `5px solid ${P.navy}`, fontFamily: HEAD, fontWeight: 800, fontSize: 54, color: P.navy, transform: `rotate(-3deg) scale(${0.97 + 0.03 * Math.sin(f / 5)})` }}>NOT A REAL PERSON</div>
      </div>
      <div style={{ position: "absolute", top: 560, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: f < FAKE ? 0 : 1 }}>
        <div style={{ padding: "12px 30px", borderRadius: 999, background: P.coral, border: "4px solid #fff", fontFamily: HEAD, fontWeight: 800, fontSize: 64, color: "#fff", transform: `scale(${pop(f, FAKE)})` }}>HE'S FAKE</div>
      </div>
      <Shake hits={[HOW]} amp={20}>
        <Glitch at={[HOW]} len={6}>
          <div style={{ position: "absolute", top: 1640, left: 0, right: 0, textAlign: "center", opacity: f < HOW ? 0 : 1, transform: `scale(${pop(f, HOW, { damping: 9 })})` }}>
            <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 220, color: P.yellow, WebkitTextStroke: `9px ${P.navy}`, paintOrder: "stroke fill" }}>HOW?</span>
          </div>
        </Glitch>
      </Shake>
      <Flash at={HOW} len={6} color={P.yellow} peak={0.3} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- B · Hong Kong, January 2024 */
const Office: React.FC = () => {
  const f = useCurrentFrame();
  const A = cutAt(1);
  const JOIN = W(30);
  const photoOut = JOIN - 4;
  return (
    <AbsoluteFill>
      <Light glows={[[300, 500, P.cyan], [800, 1500, P.yellow]]} />
      <Polaroid src="scam/archival/hk-skyline-night.jpg" x={160} y={520} w={720} h={480} at={A + 8} out={photoOut} caption="HONG KONG" credit="Lawrence W.K. Ho · CC BY-SA 3.0" tilt={-3} />
      <Svg>
        <g opacity={lerp(f, photoOut, photoOut + 8, 0, 1)}>
          <Grid x={140} y={560} w={800} h={560} mask={[0, 0, 0, 0]} f={f} />
          <Employee x={540} y={1760} scale={1.3} facing={1} expression="happy" leftArm={14} rightArm={30} />
        </g>
      </Svg>
      <Era text="JANUARY 2024 · ARUP, HONG KONG" at={A + 6} />
      <div style={{ position: "absolute", top: 270, left: 50, right: 50 }}>
        <Rise text="An employee joins a call" at={[W(23), W(24), JOIN, W(31), W(33)]} size={80} color={P.navy} font={HEAD} highlight={{ call: P.coral }} />
      </div>
      <div style={{ position: "absolute", top: 1190, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: f < W(35) ? 0 : 1 }}>
        <div style={{ padding: "12px 26px", borderRadius: 999, background: "#fff", border: `4px solid ${P.navy}`, fontFamily: UI, fontWeight: 700, fontSize: 42, color: P.navy, transform: `scale(${pop(f, W(35))})` }}>the finance chief + colleagues</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- C · looked right, sounded right: deepfakes */
const Fakes: React.FC = () => {
  const f = useCurrentFrame();
  const LOOK = W(41);
  const SOUND = W(44);
  const DEEP = W(48);
  const masks = [0, 1, 2, 3].map((i) => lerp(f, DEEP - 4 + i * 3, DEEP + 6 + i * 3, 0, 1));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #172B4D 0%, #24407a 100%)", overflow: "hidden" }}>
      <Svg>
        <Grid x={90} y={560} w={900} h={640} mask={masks} f={f} />
      </Svg>
      <div style={{ position: "absolute", top: 1290, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
        {[
          { t: "They looked right", at: LOOK },
          { t: "They sounded right", at: SOUND },
        ].map((c) => (
          <div key={c.t} style={{ display: "flex", alignItems: "center", gap: 18, padding: "12px 28px", borderRadius: 999, background: "#fff", border: `4px solid ${P.navy}`, fontFamily: UI, fontWeight: 700, fontSize: 46, color: P.navy, opacity: f < c.at ? 0 : 1, transform: `scale(${pop(f, c.at)})` }}>
            <Check size={50} bg={P.cyan} />
            {c.t}
          </div>
        ))}
      </div>
      <Shake hits={[DEEP]} amp={16}>
        <div style={{ position: "absolute", top: 230, left: 0, right: 0, textAlign: "center", opacity: f < DEEP ? 0 : 1, transform: `scale(${pop(f, DEEP, { damping: 9 })})` }}>
          <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 150, color: P.cyan, WebkitTextStroke: `7px ${P.navy}`, paintOrder: "stroke fill" }}>DEEPFAKES</span>
        </div>
      </Shake>
      <Ring x={540} y={880} at={DEEP} color={P.cyan} size={1000} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- D · fifteen transfers */
const Transfers: React.FC = () => {
  const f = useCurrentFrame();
  const A = cutAt(3);
  const FIF = W(52);
  const USD = W(55);
  const n = f < FIF ? 0 : Math.min(15, 1 + Math.floor(lerp(f, FIF, FIF + 40, 0, 14, (x) => x)));
  const z = 1.06 + 0.1 * lerp(f, A, cutAt(4), 0, 1);
  return (
    <AbsoluteFill style={{ background: "#0b0d14", overflow: "hidden" }}>
      <Img src={staticFile("scam/flow/s10-deepfake-call.jpg")} style={{ position: "absolute", height: "100%", left: "50%", transform: `translateX(-50%) scale(${z})`, transformOrigin: "50% 50%", filter: "brightness(1.05) saturate(1.15)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,20,50,.8) 0%, rgba(10,20,50,.2) 40%, rgba(10,20,50,.2) 60%, rgba(10,20,50,.85) 100%)" }} />
      <div style={{ position: "absolute", top: 240, left: 50, right: 50 }}>
        <Rise text="Fifteen transfers" at={[FIF, W(53)]} size={104} color="#fff" font={HEAD} highlight={{ Fifteen: P.yellow }} />
      </div>
      <div style={{ position: "absolute", top: 470, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "18px 40px", borderRadius: 30, background: P.navy, border: "5px solid #fff", fontFamily: HEAD, fontWeight: 800, fontSize: 120, color: P.yellow, opacity: f < FIF ? 0 : 1 }}>{n} / 15</div>
      </div>
      <div style={{ position: "absolute", top: 1450, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: f < USD ? 0 : 1 }}>
        <div style={{ padding: "16px 36px", borderRadius: 999, background: P.coral, border: "5px solid #fff", fontFamily: HEAD, fontWeight: 800, fontSize: 84, color: "#fff", transform: `scale(${pop(f, USD)})` }}>≈ US$25 MILLION</div>
      </div>
      <Ring x={540} y={1520} at={USD} color={P.yellow} size={900} />
      <div style={{ position: "absolute", bottom: 40, right: 40, padding: "6px 14px", borderRadius: 10, background: "rgba(0,0,0,.55)", fontFamily: UI, fontSize: 24, color: "#fff" }}>Illustration · AI image</div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- E · it worked on people */
const People: React.FC = () => {
  const f = useCurrentFrame();
  const NOH = W(59);
  const PEO = W(66);
  return (
    <AbsoluteFill>
      <Light glows={[[300, 700, P.cyan], [800, 1500, P.coral]]} />
      <Svg>
        <g transform={`translate(300 1000) scale(${f < NOH ? 0 : pop(f, NOH)})`} {...O} strokeWidth={5}>
          <rect x={-200} y={-150} width={400} height={260} rx={20} fill="#2b2f38" />
          <rect x={-176} y={-126} width={352} height={212} rx={10} fill="#dce8f5" stroke="none" />
          <path d="M -40 -20 L -40 -50 Q -40 -90 0 -90 Q 40 -90 40 -50 L 40 -20" fill="none" stroke="#5a6170" strokeWidth={14} />
          <rect x={-62} y={-24} width={124} height={96} rx={12} fill={P.yellow} />
          <path d="M -230 110 L 230 110 L 260 150 L -260 150 Z" fill="#9aa0aa" />
        </g>
        <g opacity={f < PEO ? 0 : 1}>
          <path d="M 520 1000 L 650 1000" stroke={P.coral} strokeWidth={14} strokeLinecap="round" />
          <path d="M 620 965 L 665 1000 L 620 1035" fill="none" stroke={P.coral} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
          <Employee x={830} y={1300} scale={1.15} facing={-1} expression="worried" leftArm={14} rightArm={14} />
        </g>
      </Svg>
      <div style={{ position: "absolute", top: 220, left: 40, right: 40 }}>
        <Rise text="No system was hacked." at={[NOH, W(60), W(61), W(62)]} size={92} color={P.navy} font={HEAD} highlight={{ "hacked.": P.indigo }} />
      </div>
      <div style={{ position: "absolute", top: 1440, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: f < PEO ? 0 : 1 }}>
        <div style={{ padding: "14px 34px", borderRadius: 999, background: P.coral, border: `4px solid ${P.navy}`, fontFamily: HEAD, fontWeight: 800, fontSize: 66, color: "#fff", transform: `scale(${pop(f, PEO)})` }}>IT WORKED ON PEOPLE</div>
      </div>
    </AbsoluteFill>
  );
};

export const Short2: React.FC = () => {
  const f = useCurrentFrame();
  const CUTS = { off: cutAt(1), fk: cutAt(2), tr: cutAt(3), pe: cutAt(4), end: cutAt(5) };
  const punch = [W(20), W(48), W(55)];
  return (
    <AbsoluteFill style={{ background: "#172B4D" }}>
      <ColorFilters />
      <AbsoluteFill style={{ transform: `scale(${1 + punchAt(f, punch)})` }}>
        <Layer id="hook" a={0} b={CUTS.off + 12} exit="fade"><Hook /></Layer>
        <Layer id="off" a={CUTS.off} b={CUTS.fk + 12} enter="fade"><Office /></Layer>
        <Layer id="fk" a={CUTS.fk} b={CUTS.tr + 12} enter="fade"><Fakes /></Layer>
        <Layer id="tr" a={CUTS.tr} b={CUTS.pe + 12} enter="fade"><Transfers /></Layer>
        <Layer id="pe" a={CUTS.pe} b={CUTS.end} enter="fade" exit="up"><People /></Layer>
        <Layer id="end" a={CUTS.end} b={99999} enter="up"><EndCard host={false} /></Layer>
        <FlyingHost keys={[
          { at: -16, x: 1300, y: 1250, face: -1, mood: "surprised", ra: 60, wand: "up" },
          { at: 10, x: 180, y: 1500, s: 0.45, face: 1, mood: "surprised", ra: 60, wand: "up" },
          { at: CUTS.off + 18, x: 900, y: 1860, s: 0.45, face: -1, mood: "thinking", ra: 120 },
          { at: CUTS.fk + 18, x: 900, y: 1820, s: 0.48, face: -1, mood: "surprised", ra: 125 },
          { at: CUTS.tr + 16, x: 180, y: 1860, s: 0.45, face: 1, mood: "worried", ra: 120 },
          { at: CUTS.pe + 16, x: 930, y: 1860, s: 0.45, face: -1, mood: "thinking", ra: 120 },
          { at: CUTS.end + 10, x: 180, y: 1830, face: 1, mood: "happy", ra: 40 },
          { at: W(81) + 10, x: 180, y: 1830, face: 1, mood: "happy", wave: true },
        ]} />
      </AbsoluteFill>
      <Grain opacity={0.035} />
      <FadeEnd total={total(2)} />
    </AbsoluteFill>
  );
};
