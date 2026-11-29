// 06 Mongol Empire — YouTube community-post carousel (4 cards, 1:1), same frame as 05 America (src/stories/america/community.tsx):
// card 1 = the hook, cards 2–3 = takeaways, card 4 = takeaway + "Full video on the channel now ▶".
// Every line states only what the film says (Stories/06_MongolEmpire/voiceover script.txt lines 2–4, 205, 304–306, 333, 341).
// The scenes use the film's own flat puppets (kit3d/toon, kit3d/horse) on simple painted backdrops (no WebGL).
// Designed at 1080×1080; rendered from its own entry (src/mn-community.tsx) with --scale=2 --frame=15 → 2160×2160 PNG.
import React from "react";
import { AbsoluteFill } from "remotion";
import { P } from "../../branding/art";
import { Host, HostMood } from "../../branding/HostV4";
import { HAND, NUM, TITLE } from "../../kit/ui";
import { Look, PaperDefs, Toon } from "../../kit3d/toon";
import { Horse, HORSES } from "../../kit3d/horse";
import { CAST, clanRider, shaved } from "./cast";

const F = 15;
const MX = 300;
const MY = 300;
const MW = 740;
const MH = 500;
const GROUND = 760;

const Label: React.FC<{ x: number; y: number; text: string; sub?: string; anchor?: "start" | "middle" | "end" }> = ({ x, y, text, sub, anchor = "middle" }) => {
  const w = Math.max(text.length * 15.5, (sub?.length ?? 0) * 11.5) + 22;
  const h = sub ? 58 : 36;
  const left = anchor === "start" ? x : anchor === "end" ? x - w : x - w / 2;
  return (
    <g>
      <rect x={left} y={y} width={w} height={h} rx={8} fill="rgba(255,246,224,0.95)" stroke={P.ink} strokeWidth={2} />
      <text x={left + w / 2} y={y + 26} textAnchor="middle" fontFamily={NUM} fontWeight={700} fontSize={25} fill={P.ink} letterSpacing={0.5}>
        {text}
      </text>
      {sub && (
        <text x={left + w / 2} y={y + 49} textAnchor="middle" fontFamily={HAND} fontSize={21} fill={P.ink}>
          {sub}
        </text>
      )}
    </g>
  );
};

/** The picture panel: sky, far hills, ground, then the scene; clipped to a gold-framed rounded box. */
const Scene: React.FC<{ id: string; sky: [string, string]; hills: string; ground: string; back?: React.ReactNode; children: React.ReactNode }> = ({ id, sky, hills, ground, back, children }) => (
  <svg viewBox="0 0 1080 1080" style={{ position: "absolute", inset: 0 }}>
    <PaperDefs />
    <defs>
      <clipPath id={`${id}-clip`}>
        <rect x={MX} y={MY} width={MW} height={MH} rx={22} />
      </clipPath>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={sky[0]} />
        <stop offset="1" stopColor={sky[1]} />
      </linearGradient>
    </defs>
    <rect x={MX - 10} y={MY - 10} width={MW + 20} height={MH + 20} rx={30} fill={P.goldDeep} />
    <rect x={MX - 4} y={MY - 4} width={MW + 8} height={MH + 8} rx={25} fill={P.gold} />
    <g clipPath={`url(#${id}-clip)`}>
      <rect x={MX} y={MY} width={MW} height={MH} fill={`url(#${id}-sky)`} />
      <path d={`M ${MX} 640 L 380 600 L 470 628 L 580 585 L 700 622 L 820 590 L 930 625 L ${MX + MW} 598 L ${MX + MW} ${GROUND} L ${MX} ${GROUND} Z`} fill={hills} />
      <rect x={MX} y={660} width={MW} height={MH} fill={ground} />
      {back}
      {children}
    </g>
  </svg>
);

const Shadow: React.FC<{ x: number; w?: number }> = ({ x, w = 60 }) => <ellipse cx={x} cy={GROUND} rx={w} ry={11} fill="#000" opacity={0.16} />;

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
        <filter id={`mnp${n}-noise`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves={3} stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.33  0 0 0 0 0.16  0 0 0 0.45 0" />
        </filter>
        <radialGradient id={`mnp${n}-vig`} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.6" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#5a3d14" stopOpacity={0.28} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1080} filter={`url(#mnp${n}-noise)`} opacity={0.35} />
      <rect width={1080} height={1080} fill={`url(#mnp${n}-vig)`} />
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

/** A palace wall of turquoise tiles with one pointed arch (card 1 backdrop). */
const PalaceWall: React.FC = () => (
  <g>
    <rect x={MX} y={MY} width={MW} height={GROUND - MY} fill="#2fa4b5" />
    {Array.from({ length: 12 }, (_, i) => (
      <line key={`h${i}`} x1={MX} x2={MX + MW} y1={MY + 36 * (i + 1)} y2={MY + 36 * (i + 1)} stroke="#268a99" strokeWidth={2} />
    ))}
    {Array.from({ length: 20 }, (_, i) => (
      <line key={`v${i}`} x1={MX + 38 * (i + 1)} x2={MX + 38 * (i + 1)} y1={MY} y2={GROUND} stroke="#268a99" strokeWidth={2} />
    ))}
    <path d="M 610 760 L 610 520 Q 670 430 730 520 L 730 760 Z" fill="#1f6f7a" stroke={P.gold} strokeWidth={6} />
    <rect x={MX} y={MY} width={MW} height={26} fill={P.gold} />
    <rect x={MX} y={GROUND - 8} width={MW} height={MH} fill="#e8d2a6" />
  </g>
);

/** A small grey rodent running (card 3). */
const Rat: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -22 -6 Q -48 -2 -60 -14" fill="none" stroke="#6b6460" strokeWidth={3} strokeLinecap="round" />
    <ellipse cx={0} cy={-10} rx={24} ry={12} fill="#8a827c" />
    <circle cx={20} cy={-16} r={9} fill="#8a827c" />
    <circle cx={16} cy={-25} r={5} fill="#c9a6a0" />
    <circle cx={25} cy={-17} r={2} fill={P.ink} />
  </g>
);

/** A three-masted carrack (card 4). */
const Ship: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 -30 L 110 -30 L 86 10 L -90 10 Z" fill="#7a4a26" stroke="#4a2c16" strokeWidth={3} />
    <rect x={-112} y={-50} width={44} height={22} fill="#7a4a26" />
    <rect x={70} y={-46} width={40} height={18} fill="#7a4a26" />
    {[-50, 10, 64].map((mx, i) => (
      <g key={mx}>
        <line x1={mx} y1={-30} x2={mx} y2={i === 1 ? -190 : -150} stroke="#4a2c16" strokeWidth={5} />
        <path d={`M ${mx - 32} ${i === 1 ? -176 : -138} Q ${mx} ${i === 1 ? -150 : -116} ${mx + 32} ${i === 1 ? -176 : -138} L ${mx + 30} ${i === 1 ? -70 : -60} Q ${mx} ${i === 1 ? -54 : -48} ${mx - 30} ${i === 1 ? -70 : -60} Z`} fill="#f4efe3" stroke="#c9bfa8" strokeWidth={2} />
        {i === 1 && <path d={`M ${mx - 10} -140 L ${mx + 10} -140 M ${mx} -152 L ${mx} -120`} stroke={P.crimson} strokeWidth={6} />}
      </g>
    ))}
  </g>
);

const columbus: Look = { skin: "#f0c8a8", hair: "#e8e4dc", hairStyle: "long", hat: "cap", hatColor: "#2b2523", garment: "robe", coat: "#2b2523", coat2: "#c8302c", trim: "#f2c14e", sash: "#c8302c", legs: "#2b2523", boots: "#5b3a24" };

/** 1 — the hook: 1218, three envoys; one executed, two shaved; four years later the empire is gone. */
export const MnPost1: React.FC = () => (
  <Card n={1} title="THE MOST EXPENSIVE INSULT" titleSize={70} caption="1218: a ruler executed one envoy and shaved the other two. Four years later, his empire did not exist." mood="surprised">
    <Scene id="mnp1" sky={["#7fc8e8", "#d8f0f4"]} hills="#c9a46a" ground="#e8d2a6" back={<PalaceWall />}>
      <Shadow x={420} />
      <g transform={`translate(420 ${GROUND}) scale(0.92)`}>
        <Toon l={CAST.shah} a={{ mood: "smug", mouth: "smirk", rProp: "coin", rArm: [60, 110], look: [0.6, 0] }} frame={F} seed={1} />
      </g>
      <Shadow x={545} />
      <g transform={`translate(545 ${GROUND}) scale(0.92)`}>
        <Toon l={CAST.guard} a={{ mood: "angry", mouth: "grit", rProp: "sword", rArm: [150, 20], look: [0.6, 0] }} frame={F} seed={2} />
      </g>
      <Shadow x={830} />
      <g transform={`translate(830 ${GROUND}) scale(0.92)`}>
        <Toon l={shaved(CAST.envoy2)} a={{ mood: "sad", mouth: "frown", rArm: [40, 130], look: [-0.6, 0.2] }} frame={F} seed={3} flip />
      </g>
      <Shadow x={955} />
      <g transform={`translate(955 ${GROUND}) scale(0.92)`}>
        <Toon l={shaved(CAST.envoy3)} a={{ mood: "sad", mouth: "frown", lArm: [40, 130], look: [-0.6, 0.2] }} frame={F} seed={4} flip />
      </g>
      <Label x={MX + MW / 2} y={MY + 40} text="THREE ENVOYS" sub="one executed, two shaved" />
    </Scene>
  </Card>
);

/** 2 — Europe's luckiest day: Ogedei dies in December 1241; by spring 1242 the wave turns east. */
export const MnPost2: React.FC = () => (
  <Card n={2} title="EUROPE'S LUCKIEST DAY" titleSize={72} caption="December 1241: Ogedei Khan died. By spring 1242, the Mongol wave turned around and rode east." mood="happy">
    <Scene id="mnp2" sky={["#6fb8ea", "#d6eef8"]} hills="#7fae5a" ground="#a8c870">
      {[
        [430, 1, 0.3],
        [640, 2, 1.6],
        [850, 4, 2.7],
      ].map(([x, c, ph], i) => (
        <g key={i}>
          <Shadow x={x} w={95} />
          <g transform={`translate(${x} ${GROUND}) scale(0.62)`}>
            <Horse look={[HORSES.bay, HORSES.dun, HORSES.grey][i]} gait="gallop" phase={ph} frame={F} rider={{ l: clanRider(0, c), a: { mood: "neutral", mouth: "flat", rProp: i === 1 ? "banner" : "spear", rArm: [40, 60] }, seed: 20 + i }} />
          </g>
        </g>
      ))}
      <Label x={MX + 24} y={MY + 24} text="DEC 1241: OGEDEI DIES" sub="every prince must ride home to vote" anchor="start" />
      <Label x={MX + MW - 24} y={MY + 100} text="EAST, TO MONGOLIA →" anchor="end" />
    </Scene>
  </Card>
);

/** 3 — the plague road: fleas on rodents ride Mongol caravans down the Yam; from Caffa (1346) ships carry the Black Death to Italy. */
export const MnPost3: React.FC = () => (
  <Card n={3} title="THE PLAGUE ROAD" titleSize={90} caption="Plague fleas rode Mongol caravans down the Yam. From Caffa, 1346, ships took the Black Death to Italy." mood="surprised">
    <Scene
      id="mnp3"
      sky={["#f2b26a", "#fbe2b0"]}
      hills="#c98a5a"
      ground="#e0bf86"
      back={<path d={`M ${MX} 772 Q 600 700 ${MX + MW} 690 L ${MX + MW} 730 Q 620 745 ${MX} 812 Z`} fill="#c9a06a" />}
    >
      <g transform="translate(965 690)">
        <rect x={-50} y={-120} width={110} height={120} fill="#b8a48a" stroke="#7a6a52" strokeWidth={3} />
        {[-50, -22, 6, 34].map((bx) => (
          <rect key={bx} x={bx} y={-136} width={18} height={18} fill="#b8a48a" stroke="#7a6a52" strokeWidth={3} />
        ))}
        <path d="M -10 0 L -10 -46 Q 5 -66 20 -46 L 20 0 Z" fill="#5b4a3e" />
      </g>
      <Shadow x={560} w={95} />
      <g transform={`translate(560 ${GROUND}) scale(0.62)`}>
        <Horse look={HORSES.dun} gait="gallop" phase={1.1} frame={F} rider={{ l: clanRider(0, 1), a: { mood: "neutral", mouth: "flat", rArm: [30, 70] }, seed: 31 }} />
      </g>
      <Rat x={700} y={778} s={1.1} />
      <Rat x={770} y={760} s={0.9} />
      <Rat x={410} y={790} s={1} />
      <Label x={MX + 24} y={MY + 24} text="THE YAM HIGHWAY" sub="horses, caravans, and fleas" anchor="start" />
      <Label x={MX + MW - 24} y={MY + 24} text="CAFFA, 1346" anchor="end" />
    </Scene>
  </Card>
);

/** 4 — the ghost of the Great Khan: 1492, letters for a Great Khan whose empire had vanished over 120 years earlier. */
export const MnPost4: React.FC = () => (
  <Card n={4} title="THE GHOST OF THE GREAT KHAN" titleSize={66} caption="1492: Columbus brought royal letters for the Great Khan. That empire had vanished 120+ years earlier." mood="smug" cta>
    <Scene id="mnp4" sky={["#5fb4ea", "#d2eefa"]} hills="#2f8ac0" ground="#f0d89a" back={<rect x={MX} y={600} width={MW} height={80} fill="#2f8ac0" />}>
      <Ship x={470} y={640} s={0.7} />
      <Shadow x={800} />
      <g transform={`translate(800 ${GROUND}) scale(0.95)`}>
        <Toon l={columbus} a={{ mood: "happy", mouth: "grin", rProp: "scroll", rArm: [140, 30], look: [-0.6, 0] }} frame={F} seed={5} flip />
      </g>
      <Label x={MX + 24} y={MY + 24} text="LETTERS FOR THE GREAT KHAN" sub="from the King and Queen of Spain" anchor="start" />
    </Scene>
  </Card>
);
