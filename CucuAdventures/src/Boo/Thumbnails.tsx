import React from "react";
import { AbsoluteFill } from "remotion";
import { PIN_H, PIN_W, PinFooter, PinMoral } from "../brand/PinFrame";
import { Flicker, Goldie, Hedgehog, Kid, Toby } from "../Pumpkin/cast";
import { AtticGhost, Boo, Cape, CapeShadow, HatTent, PirateHat, Spark, StarShape, TreatKettle, WitchHat } from "./cast";
import { at } from "./kit";
import { B, P, TITLE_FONT, ol } from "./theme";
import { ArchBridge, BGround, BHills, BSky, GhostWindmill, GlowShrooms, LightPool, NightStream, PuffTree } from "./world";
import { Village } from "./sets";

// Thumbnails (16:9), Short covers (9:16) and Pinterest pins (2:3) for "Boo, the Little Ghost Who Was Afraid of the Dark",
// from the concepts in Stories/6 TheLittleGhost/TheLittleGhost.md part 4, with the text re-paired to the titles in Package.md
// (title.py 98 each: the thumbnail never repeats its title's words). No watermark. Text never touches a character.
// Render 8K PNG:  npx remotion still src/boo.ts Boo-Thumb1 <out.png> --scale=4 --frame=15   (covers: Boo-Short-1-Cover …)
// Pins, exactly 1000×1500 PNG:  npx remotion still src/boo.ts Boo-Pin1 <out.png> --frame=15

const T = 0.5;
const INK = "#1f2f8a";

// A dark-blue "sticker" outline so white Boo pops off the night sky
const StickerDefs: React.FC = () => (
  <defs>
    <filter id="booSticker" x="-25%" y="-25%" width="150%" height="150%">
      <feMorphology in="SourceAlpha" operator="dilate" radius={6} result="grown" />
      <feFlood floodColor="#1f2f8a" />
      <feComposite in2="grown" operator="in" result="outline" />
      <feMerge>
        <feMergeNode in="outline" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
);

// Bold title lettering: two-colour fill (each line), thick navy outline, drop shadow
const Title: React.FC<{ lines: [string, string][]; y: number; size: number; x?: number }> = ({ lines, y, size, x = 960 }) => (
  <g>
    {lines.map(([l, fill], i) => (
      <g key={i}>
        <text x={x} y={y + i * size * 1.02 + 10} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill="#3ec9ff" stroke={INK} strokeWidth={size * 0.2} strokeLinejoin="round" paintOrder="stroke fill">
          {l}
        </text>
        <text x={x} y={y + i * size * 1.02} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.15} strokeLinejoin="round" paintOrder="stroke fill">
          {l}
        </text>
      </g>
    ))}
  </g>
);

const Frame: React.FC<{ w?: number; h?: number; children: React.ReactNode }> = ({ w = 1920, h = 1080, children }) => (
  <AbsoluteFill style={{ backgroundColor: "#10287a" }}>
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h}>
      <StickerDefs />
      {children}
    </svg>
  </AbsoluteFill>
);

const QBubble: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={84} fill="#ffffff" stroke={INK} strokeWidth={8} />
    <text x={0} y={46} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={136} fill="#8b4ff0">?</text>
    <circle cx={-66} cy={92} r={18} fill="#ffffff" stroke={INK} strokeWidth={6} />
    <circle cx={-94} cy={126} r={10} fill="#ffffff" stroke={INK} strokeWidth={5} />
  </g>
);

// ---------- 1: "AFRAID OF THE DARK?" — pale Boo hugging glowing Toby; two happy ghosts by the moon; Flicker lights Boo's nose ----------
const Thumb1: React.FC = () => (
  <Frame>
    <BSky sky="moonlit" t={T} moonX={330} moonY={330} />
    <BHills sky="moonlit" horizon={760} />
    <Village y={790} lit={1} s={0.36} skip={[[700, 1800]]} />
    <BGround sky="moonlit" y={880} />
    <GlowShrooms x={150} y={1060} s={1.2} t={T} />
    {at(190, 360, <AtticGhost t={T} s={0.42} kind={0} tilt={-12} />)}
    {at(470, 300, <AtticGhost t={T} s={0.38} kind={1} tilt={14} face={-1} mood="laugh" />)}
    <LightPool x={1420} y={800} r={520} ground={1060} />
    {at(1560, 1060, <Toby t={T} s={2.4} glow={1} starLeaf mood="smile" eye={1.55} look={[-0.6, -0.3]} />)}
    <g filter="url(#booSticker)">{at(1150, 1050, <Boo t={T} s={2.2} mood="wow" scared={0.6} arms="hug" look={[0.6, -0.3]} />)}</g>
    <LightPool x={1250} y={700} r={90} o={0.9} col={P.flyBulb} />
    {at(1300, 690, <Flicker t={T} s={1.0} face={-1} mood="wow" />)}
    <QBubble x={900} y={455} s={0.95} />
    <Title lines={[["AFRAID OF", "#ffe14d"], ["THE DARK?", "#bff6ff"]]} y={190} size={150} x={1320} />
  </Frame>
);

// ---------- 4: "BOO SAVED THE PARTY!" — glowing Boo 2.5× in the witch hat with his badge; Toby in the cape; Hiccup in the kettle ----------
const Thumb4: React.FC = () => (
  <Frame>
    <BSky sky="moonlit" t={T} moonX={1700} moonY={180} />
    <BHills sky="moonlit" horizon={800} />
    <BGround sky="moonlit" y={900} />
    <LightPool x={960} y={640} r={700} col={B.pearlGlow} />
    {[[300, 420, 26], [1620, 520, 22], [520, 300, 18], [1420, 330, 20], [700, 760, 16], [1250, 780, 16]].map(([x, y, r], i) => <Spark key={i} x={x} y={y} r={r} col={i % 2 ? "#fff6b0" : "#ffffff"} />)}
    {/* Toby in the red superhero cape (the cape hangs behind him) */}
    {at(470, 1050, <Toby t={T} s={2.0} glow={1} starLeaf mood="laugh" />)}
    {at(462, 772, <Cape mode="fold" />, 1.05)}
    {/* Hiccup in the Golden Treat Kettle wearing the pirate hat (the hat sits above his eyes) */}
    {at(1500, 1060, <TreatKettle t={T} s={1.1} />)}
    {at(1500, 905, <Hedgehog t={T} s={1.5} face={-1} mood="laugh" />)}
    {at(1490, 760, <PirateHat s={0.5} />)}
    {at(960, 1040, <Boo t={T} s={2.2} mood="laugh" glow={1} hat="witch" badge arms="up" />)}
    <Title lines={[["BOO SAVED", "#ffe14d"], ["THE PARTY!", "#bff6ff"]]} y={140} size={118} x={960} />
  </Frame>
);

// ---------- 2: "WHAT IS THAT SHADOW?" — the cape-and-fingers shadow on the left; Toby beams his light at it; Boo peeks over him ----------
const Thumb2: React.FC = () => (
  <Frame>
    <BSky sky="deep" t={T} moonX={1780} moonY={160} />
    <BHills sky="deep" horizon={760} />
    <PuffTree x={430} y={1010} s={1.45} palette={3} t={T} />
    <PuffTree x={1880} y={960} s={0.9} palette={2} t={T} />
    <BGround sky="deep" y={960} />
    {at(430, 1040, <CapeShadow t={T} s={1.55} />)}
    <defs>
      <linearGradient id="t2beam" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stopColor="#fff6b0" stopOpacity={0.95} />
        <stop offset="1" stopColor="#ffe25a" stopOpacity={0.1} />
      </linearGradient>
    </defs>
    <path d="M 1250 840 L 700 420 L 700 1060 Z" fill="url(#t2beam)" opacity={0.85} />
    <LightPool x={1420} y={820} r={480} ground={1060} />
    <g filter="url(#booSticker)">{at(1440, 905, <Boo t={T} s={1.5} mood="scared" scared={0.9} arms="hug" look={[-0.9, 0]} />)}</g>
    {at(1450, 1060, <Toby t={T} s={2.2} glow={1.3} starLeaf mood="smile" eye={1.55} look={[-0.9, -0.2]} />)}
    <Title lines={[["WHAT IS THAT", "#ffcf2e"], ["SHADOW?", "#ff9a3a"]]} y={180} size={130} x={1260} />
  </Frame>
);

// ---------- 3: "SCARED? FLY ANYWAY!" — Boo flying up to the witch hat on the top sail; sparkles start; Toby and Flicker cheer below ----------
const Thumb3: React.FC = () => (
  <Frame>
    <BSky sky="deep" t={T} moonX={1780} moonY={170} cover={0.4} />
    <BHills sky="deep" horizon={900} />
    <GhostWindmill x={560} y={1500} s={1.9} spin={45} t={T} attic={0.5} />
    {at(560 + 330 * 0.707 * 1.9, 1500 + (-400 - 330 * 0.707) * 1.9 + 16, <WitchHat glow={1} />, 0.75)}
    {at(1240, 880, <Boo t={T} s={1.8} mood="happy" sparkle={1} glow={0.35} arms="reach" look={[-0.8, -0.8]} tilt={-12} />)}
    <LightPool x={1650} y={980} r={260} ground={1075} />
    {at(1650, 1075, <Toby t={T} s={1.3} glow={1} starLeaf mood="laugh" />)}
    {at(1820, 880, <Flicker t={T} s={0.9} face={-1} mood="laugh" />)}
    <Title lines={[["SCARED?", "#bff6ff"], ["FLY ANYWAY!", "#ffe14d"]]} y={170} size={118} x={1520} />
  </Frame>
);

export const THUMBS = [
  { n: 1, C: Thumb1 },
  { n: 2, C: Thumb2 },
  { n: 3, C: Thumb3 },
  { n: 4, C: Thumb4 },
];

// ---------- Short covers (1080×1920): one design per Short; big text in the top third, the characters below it ----------
const CoverText: React.FC<{ lines: [string, string][]; y?: number; size?: number }> = ({ lines, y = 250, size = 128 }) => <Title lines={lines} y={y} size={size} x={540} />;

const Cover1: React.FC = () => (
  <Frame w={1080} h={1920}>
    <BSky sky="moonlit" t={T} moonX={860} moonY={700} />
    <BHills sky="moonlit" horizon={1300} />
    <BGround sky="moonlit" y={1400} />
    <rect x={-100} y={1460} width={1300} height={520} fill="#2fb59a" />
    <LightPool x={720} y={1350} r={520} ground={1700} />
    {at(780, 1720, <Toby t={T} s={2.4} glow={1} starLeaf mood="smile" eye={1.55} look={[-0.6, -0.3]} />)}
    <g filter="url(#booSticker)">{at(410, 1700, <Boo t={T} s={2.15} mood="wow" scared={0.5} arms="hug" look={[0.6, -0.3]} />)}</g>
    {at(470, 1180, <Flicker t={T} s={1.0} face={1} mood="happy" />)}
    <CoverText lines={[["A GHOST WITH", "#ffe14d"], ["A NIGHTLIGHT?!", "#bff6ff"]]} />
  </Frame>
);

const Cover2: React.FC = () => (
  <Frame w={1080} h={1920}>
    <BSky sky="deep" t={T} moonX={900} moonY={620} />
    <BHills sky="deep" horizon={1300} />
    <PuffTree x={380} y={1500} s={1.3} palette={3} t={T} />
    <BGround sky="deep" y={1470} />
    <rect x={-100} y={1470} width={1300} height={520} fill="#27a08f" />
    {at(380, 1540, <CapeShadow t={T} s={1.25} />)}
    <defs>
      <linearGradient id="c2beam" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stopColor="#fff6b0" stopOpacity={0.95} />
        <stop offset="1" stopColor="#ffe25a" stopOpacity={0.1} />
      </linearGradient>
    </defs>
    <path d="M 760 1560 L 500 1100 L 500 1640 Z" fill="url(#c2beam)" opacity={0.85} />
    <LightPool x={820} y={1580} r={300} ground={1740} />
    {at(830, 1750, <Toby t={T} s={1.9} glow={1.3} starLeaf mood="smile" eye={1.55} look={[-0.9, -0.2]} />)}
    <CoverText lines={[["MONSTER", "#ffcf2e"], ["OR FRIEND?", "#ff9a3a"]]} />
  </Frame>
);

const Cover3: React.FC = () => (
  <Frame w={1080} h={1920}>
    <BSky sky="deep" t={T} moonX={880} moonY={640} />
    <BHills sky="deep" horizon={1250} />
    <BGround sky="deep" y={1300} />
    <rect x={-100} y={1460} width={1300} height={520} fill="#27a08f" />
    <NightStream y={1500} t={T} />
    <ArchBridge x={540} y={1470} w={1000} />
    <LightPool x={540} y={1300} r={420} ground={1470} />
    {at(540, 1466, <HatTent t={T} s={1.5} />)}
    {/* Hiccup's big eyes peeking out from under the brim */}
    {at(290, 1430, <g transform="scale(1.7)"><ellipse cx={0} cy={0} rx={46} ry={30} fill={P.hogFace} {...ol(P.hogFace, 2)} /><circle cx={-6} cy={-6} r={11} fill={P.eye} /><circle cx={-10} cy={-10} r={4} fill="#fff" /><circle cx={-40} cy={4} r={11} fill={P.nose} /></g>)}
    <CoverText lines={[["WHO IS UNDER", "#ffe14d"], ["THE HAT?", "#bff6ff"]]} />
  </Frame>
);

const Cover4: React.FC = () => (
  <Frame w={1080} h={1920}>
    <BSky sky="deep" t={T} moonX={880} moonY={640} />
    <BHills sky="deep" horizon={1500} />
    <rect x={-100} y={1460} width={1300} height={520} fill="#2fae9c" />
    <GhostWindmill x={380} y={2300} s={2.2} spin={45} t={T} attic={0.5} />
    <LightPool x={720} y={1150} r={560} col={B.pearlGlow} />
    {at(720, 1380, <Boo t={T} s={2.3} mood="laugh" glow={1} arms="up" />)}
    {at(380 + 330 * 0.707 * 2.2 - 260, 2300 + (-400 - 330 * 0.707) * 2.2 + 20, <WitchHat glow={1} />, 0.6)}
    <CoverText lines={[["SAY THE", "#ffe14d"], ["MAGIC WORDS!", "#bff6ff"]]} />
  </Frame>
);

const Cover5: React.FC = () => (
  <Frame w={1080} h={1920}>
    <BSky sky="moonlit" t={T} moonX={860} moonY={640} />
    <BHills sky="moonlit" horizon={1350} />
    <BGround sky="moonlit" y={1450} />
    <rect x={-100} y={1460} width={1300} height={520} fill="#2fb59a" />
    <LightPool x={540} y={1250} r={620} col={B.pearlGlow} />
    {at(780, 1760, <Toby t={T} s={2.0} glow={1} starLeaf mood="laugh" />)}
    {at(330, 1500, <Boo t={T} s={2.2} mood="laugh" glow={1} hat="witch" badge arms="up" />)}
    {[[160, 1000, 22], [930, 1080, 22], [560, 1180, 16]].map(([x, y, r], i) => <Spark key={i} x={x} y={y} r={r} col="#fff6b0" />)}
    <CoverText lines={[["BRAVE", "#ffe14d"], ["LITTLE BOO!", "#bff6ff"]]} />
  </Frame>
);

export const SHORT_COVERS = [Cover1, Cover2, Cover3, Cover4, Cover5];

// ---------- Pinterest pins (1000×1500): one moral each, characters in the lower two thirds ----------
export const PINS = [1, 2, 3] as const;
const EDGE = "#2c4fc0";
const GROUND = 1330;

const PinBackdrop: React.FC<{ children: React.ReactNode; glow?: string }> = ({ children, glow }) => (
  <AbsoluteFill>
    <svg viewBox={`0 0 ${PIN_W} ${PIN_H}`} width={PIN_W} height={PIN_H}>
      <defs>
        <linearGradient id="booPinSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#163a9e" />
          <stop offset="0.6" stopColor="#2f6ad0" />
          <stop offset="1" stopColor="#5fc4e8" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={PIN_W} height={PIN_H} fill="url(#booPinSky)" />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 331) % 980 + 10} cy={(i * 173) % 900 + 20} r={i % 5 ? 2.2 : 3.4} fill="#fff7c8" opacity={0.8} />)}
      <path d="M -40 1080 Q 260 960 520 1050 Q 780 960 1040 1060 L 1040 1500 L -40 1500 Z" fill="#3a62d0" stroke="#2c4fc0" strokeWidth={2.6} />
      <path d="M -40 1170 Q 500 1100 1040 1170 L 1040 1500 L -40 1500 Z" fill="#2fb59a" stroke="#1e7f72" strokeWidth={2.6} />
      {glow && <LightPool x={500} y={1100} r={560} o={0.85} col={glow} />}
      {children}
    </svg>
  </AbsoluteFill>
);

export const Pin: React.FC<{ n: number }> = ({ n }) => (
  <AbsoluteFill style={{ backgroundColor: "#10287a" }}>
    <PinArt n={n} />
    <PinFooter story="Boo, the Little Ghost" edge={EDGE} />
  </AbsoluteFill>
);

const PinArt: React.FC<{ n: number }> = ({ n }) => {
  if (n === 1)
    // Being brave doesn't mean you're never scared — Boo glowing with his star badge beside Toby
    return (
      <>
        <PinBackdrop glow={B.pearlGlow}>
          {at(340, GROUND - 40, <Boo t={T} s={1.6} mood="happy" glow={1} badge arms="up" />)}
          {at(720, GROUND, <Toby t={T} s={1.5} glow={1} starLeaf mood="laugh" />)}
          {at(880, 860, <Goldie t={T} s={0.6} bright={1} mood="happy" />)}
        </PinBackdrop>
        <PinMoral big="Being brave doesn't mean you're never scared" sub="It means helping your friends, even when you are 👻" color="#ffd21f" edge={EDGE} size={84} />
      </>
    );
  if (n === 2)
    // A shadow is just an ordinary thing playing dress-up — Toby's light on the shadow, Tickles' cape revealed
    return (
      <>
        <PinBackdrop glow="#ffe25a">
          <defs>
            <linearGradient id="pin2beam" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0" stopColor="#fff6b0" stopOpacity={0.9} />
              <stop offset="1" stopColor="#ffe25a" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          {at(260, GROUND, <CapeShadow t={T} s={1.0} fade={0.7} />)}
          <path d="M 700 1220 L 360 900 L 360 1340 Z" fill="url(#pin2beam)" />
          {at(735, GROUND - 120, <Boo t={T} s={0.9} mood="happy" arms="hug" look={[-0.9, 0]} />)}
          {at(740, GROUND, <Toby t={T} s={1.5} glow={1.2} starLeaf mood="smile" look={[-0.9, -0.2]} />)}
        </PinBackdrop>
        <PinMoral big="A shadow is just a thing playing dress-up" sub="Shine a little light and see 🔦" color="#ffd21f" edge={EDGE} size={88} />
      </>
    );
  // 3: Everyone feels scared sometimes — Boo, Flicker and the little witch
  return (
    <>
      <PinBackdrop glow="#ffcf6a">
        {at(330, GROUND - 30, <Boo t={T} s={1.4} mood="smile" arms="hug" blush={0.5} />)}
        {at(700, GROUND, <Kid t={T} s={1.5} c="witch" mood="happy" seed={1} />)}
        {at(520, 900, <Flicker t={T} s={1.1} face={1} mood="happy" />)}
        {[[180, 960], [860, 980]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <StarShape r={22} fill={P.star} />
          </g>
        ))}
      </PinBackdrop>
      <PinMoral big="Everyone feels scared sometimes" sub="Even brave heroes 💛" color="#ffd21f" edge={EDGE} size={104} />
    </>
  );
};
export { PIN_H, PIN_W };
