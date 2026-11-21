// Cast for "Why Being Too Aware Exhausts Your Nervous System" (Story 08).
// Ethan keeps the channel name but gets a NEW look (fresh-lead rule): plum shirt, chestnut hair, navy trousers
// (Story 04 Ethan = blue shirt, Story 07 = orange). The pink Brain runs the radar room in his head.
// New for this story: Sarah (quiet guest), Mark (easygoing friend), Kevin (the host), Nora (Ethan's partner),
// Lena (the restaurant date), young Ethan (age 7), party guests, office people, name-tagged scientists, a lab macaque.
// Maya is copied from Story 04 (src/WhyIgnoring/lib/cast.tsx) unchanged, for the "Seen 3:14 PM" callback.
// Look sheet: Stories/08 WhyBeingToAwareHurts/media/images/preview/ (src/Aware/castSheet.tsx).
import React from "react";
import { useCurrentFrame } from "remotion";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { Hand, MindBrain, PAL, Toon, ToonProps } from "../../core";

export { Hand, PAL, Toon };
export const Brain = MindBrain;
type Look = Omit<ToonProps, "body" | "hair" | "hairColor">;
const INK = PAL.ink;
const O = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// ---------- the lead + the people in his life
/** Ethan (Story 08 look). `pajamas` = grey night t-shirt (Ch 5 bed); `walk` = coat over the shirt (Ch 1 doorway / Ch 8 walk). */
export const ETHAN = { shirt: PAL.plum, hair: "#8a4b2a", trousers: PAL.navy, pajamas: "#9aa3ad", coat: "#5b6f8c" } as const;
export const Ethan: React.FC<Look & { readonly pajamas?: boolean; readonly coat?: boolean }> = ({ pajamas, coat, ...p }) => (
  <Toon body="shirt" color={pajamas ? ETHAN.pajamas : coat ? ETHAN.coat : ETHAN.shirt} trousers={ETHAN.trousers} hair="short" hairColor={ETHAN.hair} {...p} />
);
/** Sarah: the quiet guest on the couch. Teal dress, auburn low ponytail. */
export const Sarah: React.FC<Look> = (p) => <Toon body="dress" color={PAL.teal} hair="lowpony" hairColor="#8a3b22" earrings={PAL.sand} {...p} />;
/** Mark: Ethan's easygoing friend (sees only the guacamole). Sage shirt, black hair, short chin beard. */
export const Mark: React.FC<Look> = (p) => <Toon body="shirt" color={PAL.sage} trousers="#5c6672" hair="short" hairColor="#1f1a17" beard {...p} />;
/** Kevin: the host (mouth-only smile). Blue shirt, coral apron, glasses, sandy hair. */
export const Kevin: React.FC<Look> = (p) => <Toon body="shirt" color={PAL.blue} trousers={PAL.navy} apron={PAL.coral} hair="short" hairColor="#c9a46a" glasses {...p} />;
/** Nora: Ethan's partner ("I'm fine"). Mustard dress, dark bob, teal studs. */
export const Nora: React.FC<Look> = (p) => <Toon body="dress" color={PAL.mustard} hair="bob" hairColor="#2b1d18" earrings={PAL.teal} {...p} />;
/** Lena: the restaurant date (Ch 4). Lavender dress, brown bun. */
export const Lena: React.FC<Look> = (p) => <Toon body="dress" color="#b79fd0" hair="bun" hairColor="#6b3e22" earrings={PAL.mustard} {...p} />;
/** Maya, Story 04's lead (copied unchanged): coral dress, long dark hair, mustard clip + studs. */
export const Maya: React.FC<Look> = (p) => <Toon body="dress" color={PAL.coral} hair="long" hairColor="#3b2a20" clip={PAL.mustard} earrings={PAL.mustard} {...p} />;

// ---------- crowds: party guests, office people, study volunteers (varied ordinary adults)
const CROWD: readonly Pick<ToonProps, "body" | "color" | "trousers" | "hair" | "hairColor" | "glasses" | "beard">[] = [
  { body: "dress", color: PAL.coral, hair: "bob", hairColor: "#2b1d18" },
  { body: "shirt", color: PAL.mustard, trousers: "#5c6672", hair: "short", hairColor: "#5a4030", glasses: true },
  { body: "dress", color: PAL.sky, hair: "bun", hairColor: "#8a5a2b" },
  { body: "shirt", color: "#c08a5a", trousers: PAL.navy, hair: "short", hairColor: "#b3b3b3" },
  { body: "dress", color: PAL.sage, hair: "long", hairColor: "#1f1a17" },
  { body: "shirt", color: PAL.lavender, trousers: "#4a4e69", hair: "none", hairColor: "#3a2a1e", beard: true },
  { body: "dress", color: PAL.orange, hair: "lowpony", hairColor: "#3b2a20" },
];
export const Guest: React.FC<Look & { readonly n?: number }> = ({ n = 0, ...p }) => <Toon {...CROWD[n % CROWD.length]} {...p} />;

// ---------- scientists (real people: plain figures + a name tag, or their real photo via PersonIntro)
export const DrMan: React.FC<Look> = (p) => <Toon body="shirt" labcoat color={PAL.blue} trousers={PAL.navy} hair="short" hairColor="#3a2a1e" {...p} />;
export const DrGrey: React.FC<Look> = (p) => <Toon body="shirt" labcoat color={PAL.teal} trousers="#5c6672" hair="short" hairColor="#b3b3b3" glasses {...p} />;
export const DrWoman: React.FC<Look> = (p) => <Toon body="dress" labcoat color={PAL.coral} hair="bun" hairColor="#6b3e22" {...p} />;
export const DrWoman2: React.FC<Look> = (p) => <Toon body="dress" labcoat color={PAL.plum} hair="bob" hairColor="#24170f" glasses {...p} />;

/** Name tag on a small paper card (centre at x, y). */
export const NameTag: React.FC<{ readonly x: number; readonly y: number; readonly name: string; readonly sub?: string; readonly w?: number }> = ({ x, y, name, sub, w }) => {
  const width = w ?? Math.max(180, Math.max(name.length, (sub ?? "").length * 0.8) * 19 + 44);
  const h = sub ? 84 : 56;
  return (
    <g>
      <rect x={x - width / 2} y={y - h / 2} width={width} height={h} rx={12} fill={PAL.paper} {...O} strokeWidth={2.2} />
      <text x={x} y={y + (sub ? -6 : 11)} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={INK} stroke="none">
        {name}
      </text>
      {sub && (
        <text x={x} y={y + 28} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={22} fill={PAL.blue} stroke="none">
          {sub}
        </text>
      )}
    </g>
  );
};

// ---------- young Ethan (age 7, Ch 3): a child's proportions (big head, short body), same plum colour family.
/** Young Ethan. Feet (or seat, when `floor`) at (x, y). `floor` = sitting cross-legged on the floor, colouring.
 *  `freeze` 0–1 lifts his head and widens his eyes (he hears the keys). */
export const YoungEthan: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly floor?: boolean; readonly freeze?: number; readonly facing?: 1 | -1 }> = ({
  x,
  y,
  s = 1.4,
  floor = false,
  freeze = 0,
  facing = 1,
}) => {
  const frame = useCurrentFrame();
  const sw = 2.2 / s;
  const headY = floor ? -150 : -205;
  const look = -8 * freeze; // head tilts up a little when he freezes
  const blink = freeze < 0.5 && frame % 101 < 4;
  const tube = (d: string, w: number, fill: string) => (
    <>
      <path d={d} strokeWidth={w + 2 * sw} />
      <path d={d} stroke={fill} strokeWidth={w} />
    </>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} {...O} strokeWidth={sw} fill="none">
      {floor ? (
        // cross-legged: shins crossed in front, trousers navy
        <>
          {tube("M -30 -46 L 34 -12", 16, PAL.navy)}
          {tube("M 30 -46 L -34 -12", 16, PAL.navy)}
          <ellipse cx={-40} cy={-10} rx={13} ry={7} fill="#3d405b" />
          <ellipse cx={40} cy={-10} rx={13} ry={7} fill="#3d405b" />
        </>
      ) : (
        <>
          {tube("M -10 -70 L -12 -8", 14, PAL.navy)}
          {tube("M 10 -70 L 12 -8", 14, PAL.navy)}
          <ellipse cx={-14} cy={-4} rx={14} ry={7} fill="#3d405b" />
          <ellipse cx={16} cy={-4} rx={14} ry={7} fill="#3d405b" />
        </>
      )}
      {/* t-shirt */}
      <path d={floor ? "M -26 -130 Q 0 -136 26 -130 L 32 -50 Q 0 -42 -32 -50 Z" : "M -26 -184 Q 0 -190 26 -184 L 30 -70 Q 0 -64 -30 -70 Z"} fill={PAL.plum} />
      {/* arms: one hand down to the crayon on the floor, one resting */}
      {floor ? (
        <>
          {tube("M 22 -122 L 46 -76 L 62 -50", 10, "#fffaf0")}
          <Hand x={62} y={-50} dir={40} side={1} k={0.7} sw={sw} />
          <path d="M 64 -40 L 82 -26" stroke={PAL.coral} strokeWidth={6} />
          {tube("M -22 -122 L -34 -82 L -14 -58", 10, "#fffaf0")}
          <Hand x={-14} y={-58} dir={60} side={-1} k={0.7} sw={sw} />
        </>
      ) : (
        <>
          {tube("M 22 -176 L 34 -110", 10, "#fffaf0")}
          <Hand x={34} y={-110} dir={10} side={1} k={0.7} sw={sw} />
          {tube("M -22 -176 L -34 -110", 10, "#fffaf0")}
          <Hand x={-34} y={-110} dir={-10} side={-1} k={0.7} sw={sw} />
        </>
      )}
      {/* neck + big head */}
      {tube(`M 0 ${headY + 34} L 0 ${floor ? -130 : -184}`, 11, "#fffaf0")}
      <g transform={`rotate(${look} 0 ${headY + 30})`}>
        <circle cx={0} cy={headY} r={40} fill="#fffaf0" />
        <path d={`M -40 ${headY - 6} Q -40 ${headY - 48} 0 ${headY - 48} Q 40 ${headY - 48} 40 ${headY - 6} Q 30 ${headY - 24} 12 ${headY - 26} Q -14 ${headY - 30} -40 ${headY - 6} Z`} fill={ETHAN.hair} />
        {[-12, 14].map((ex) =>
          blink ? (
            <path key={ex} d={`M ${ex - 5} ${headY + 2} L ${ex + 5} ${headY + 2}`} />
          ) : (
            <circle key={ex} cx={ex} cy={headY + 2} r={3.8 + 1.8 * freeze} fill={INK} stroke="none" />
          ),
        )}
        {[-1, 1].map((sd) => (
          <path key={sd} d={`M ${sd * 6 + 1} ${headY - 12 - 4 * freeze} L ${sd * 18 + 1} ${headY - 10 - 6 * freeze}`} strokeWidth={2 / s} />
        ))}
        {freeze > 0.5 ? <ellipse cx={1} cy={headY + 22} rx={4} ry={5} fill={INK} stroke="none" /> : <path d={`M -8 ${headY + 20} Q 1 ${headY + 26} 10 ${headY + 20}`} />}
      </g>
    </g>
  );
};

// ---------- Brain costumes for the skits (drawn over a MindBrain at the same x, y, scale)
export type BrainKit = "headset" | "hazmat" | "anchor" | "mixer" | "surgeon" | "detective" | "badge";
/** Accessories that sit on the Brain (its blob top is ~y -268, eyes at -182, in Brain units). */
export const BrainGear: React.FC<{ readonly x: number; readonly y: number; readonly scale?: number; readonly kit: BrainKit }> = ({ x, y, scale = 1, kit }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} {...O} strokeWidth={2.2 / scale} fill="none">
    {kit === "headset" && (
      // 1950s radar-operator headset + mic
      <g>
        <path d="M -118 -186 Q -120 -300 0 -296 Q 120 -300 118 -186" strokeWidth={9 / scale} stroke={INK} />
        <path d="M -118 -186 Q -120 -300 0 -296 Q 120 -300 118 -186" strokeWidth={5 / scale} stroke="#5c6672" />
        <rect x={-140} y={-210} width={34} height={58} rx={12} fill={PAL.navy} />
        <rect x={106} y={-210} width={34} height={58} rx={12} fill={PAL.navy} />
        <path d="M 124 -160 Q 120 -120 60 -140" strokeWidth={4 / scale} />
        <circle cx={56} cy={-140} r={8} fill={INK} />
      </g>
    )}
    {kit === "hazmat" && (
      // yellow hazmat hood with a visor around the face
      <g>
        <path d="M -138 -120 Q -150 -310 0 -312 Q 150 -310 138 -120 Z" fill="#f2d14b" opacity={0.92} />
        <rect x={-64} y={-226} width={128} height={104} rx={30} fill={PAL.skyLight} opacity={0.55} />
      </g>
    )}
    {kit === "anchor" && (
      // TV weather presenter: tie + a small lapel mic
      <g>
        <path d="M 0 -112 L -12 -96 L 0 -56 L 12 -96 Z" fill={PAL.coral} />
        <circle cx={34} cy={-106} r={6} fill={INK} />
      </g>
    )}
    {kit === "mixer" && (
      // big studio headphones
      <g>
        <path d="M -116 -200 Q -110 -310 0 -306 Q 110 -310 116 -200" strokeWidth={12 / scale} stroke={INK} />
        <path d="M -116 -200 Q -110 -310 0 -306 Q 110 -310 116 -200" strokeWidth={7 / scale} stroke={PAL.coral} />
        <ellipse cx={-122} cy={-182} rx={26} ry={38} fill={PAL.coral} />
        <ellipse cx={122} cy={-182} rx={26} ry={38} fill={PAL.coral} />
      </g>
    )}
    {kit === "surgeon" && (
      // surgical cap + mask
      <g>
        <path d="M -104 -236 Q -96 -312 0 -314 Q 96 -312 104 -236 Q 0 -256 -104 -236 Z" fill="#9fd3c7" />
        <path d="M -40 -168 L 40 -168 L 34 -128 Q 0 -116 -34 -128 Z" fill="#c9ece4" />
        <path d="M -40 -164 L -100 -176 M 40 -164 L 100 -176" strokeWidth={2 / scale} />
      </g>
    )}
    {kit === "detective" && (
      // deerstalker-ish cap for the conspiracy board
      <g>
        <path d="M -90 -250 Q -80 -320 0 -322 Q 80 -320 90 -250 Z" fill="#a9744f" />
        <path d="M -90 -250 L -130 -236 L -84 -238 M 90 -250 L 130 -236 L 84 -238" fill="#a9744f" />
      </g>
    )}
    {kit === "badge" && (
      // "CREATIVE RADAR" badge on the chest (skit 8)
      <g>
        <rect x={-60} y={-128} width={120} height={40} rx={10} fill={PAL.paper} />
        <text x={0} y={-101} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={18} fill={PAL.teal} stroke="none">
          CREATIVE RADAR
        </text>
      </g>
    )}
  </g>
);

// ---------- animals
/** Lab macaque (Parma, 1992), sitting. Seat at (x, y). `reach` 0–1 lifts an arm toward food. */
export const Macaque: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly reach?: number; readonly facing?: 1 | -1 }> = ({ x, y, s = 1, reach = 0, facing = 1 }) => {
  const a = ((60 - 70 * reach) * Math.PI) / 180;
  const hx = 34 + 70 * Math.cos(a);
  const hy = -96 + 70 * Math.sin(a);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} {...O} strokeWidth={2.2 / s}>
      <path d="M -40 -4 Q -60 -10 -70 -40" stroke="#8a6a4a" strokeWidth={8 / s} />
      <path d="M -44 0 Q -56 -110 0 -124 Q 50 -116 44 0 Z" fill="#b08a62" />
      <path d={`M 30 -98 L ${hx} ${hy}`} stroke={INK} strokeWidth={13 / s + 4.4 / s} />
      <path d={`M 30 -98 L ${hx} ${hy}`} stroke="#b08a62" strokeWidth={13 / s} />
      <circle cx={hx} cy={hy} r={8} fill="#e8c3a8" />
      <circle cx={0} cy={-160} r={44} fill="#b08a62" />
      <ellipse cx={6} cy={-150} rx={30} ry={28} fill="#e8c3a8" />
      <circle cx={-6} cy={-160} r={4} fill={INK} stroke="none" />
      <circle cx={18} cy={-160} r={4} fill={INK} stroke="none" />
      <path d="M -2 -138 Q 6 -132 14 -138" />
      <circle cx={-40} cy={-170} r={12} fill="#e8c3a8" />
    </g>
  );
};
