// Era stick figures for scenes (VIDEO-RULES §4): the same construction as the host (big round head, small clothes
// block, stick limbs, line fingers, thin outlines) so the cast looks like one world. Who someone is shows through
// headwear + one clothing colour (+ beard), never through new character designs. Feet at (x, y); height ≈ 470 × scale.
import React from "react";
import { P } from "../branding/art";

export type Hat =
  | "none"
  | "viking"
  | "peasant"
  | "mongol"
  | "boyar"
  | "cossack"
  | "tricorn"
  | "shako"
  | "worker"
  | "budenovka"
  | "headscarf"
  | "crown"
  // 02 France
  | "gaul"
  | "laurel"
  | "roman"
  | "wig"
  | "periwig"
  | "bicorne"
  | "kepi"
  | "phrygian"
  | "helmet"
  // 03 Israel
  | "nemes"
  | "conical"
  | "headband"
  | "feathers"
  | "assyrian"
  | "polos"
  | "persian"
  | "greek"
  | "diadem"
  | "kippah"
  | "turban"
  | "mamluk"
  | "ottoman"
  | "fez"
  | "keffiyeh"
  | "kova"
  | "peaked"
  | "brodie"
  | "idf"
  // 04 India
  | "pagri"
  | "mughal"
  | "gandhicap"
  | "topi"
  | "dastar"
  // 05 America
  | "capotain"
  | "tophat"
  | "stetson"
  | "fedora"
  | "forage"
  | "gi"
  | "feather"
  | "bonnet"
  // 07 Japan
  | "chonmage"
  | "kasa"
  | "jingasa"
  | "kabuto"
  | "eboshi"
  // 08 China
  | "mian"
  | "guan"
  | "bronzehelm"
  | "qing";

export interface PersonProps {
  x: number;
  y: number;
  scale?: number;
  hat?: Hat;
  coat?: string;
  legs?: string;
  beard?: string | null;
  hair?: string;
  dress?: boolean;
  mood?: "calm" | "happy" | "angry" | "scared";
  leftArm?: number;
  rightArm?: number;
  facing?: 1 | -1;
  /** Override the garment that the headwear would pick (e.g. "jacket" for people of today). */
  outfit?: Role;
  /** a moustache of this colour (Gauls, generals) */
  moustache?: string;
  /** colour of cloth headwear (turban, keffiyeh check, headband, headscarf, kippah, kova, pagri, dastar) */
  hatColor?: string;
  /** round wire glasses (Gandhi, Ambedkar, Nehru-era figures) */
  glasses?: boolean;
  /** face colour (default the house skin tone) — 05 America: Black and Native figures */
  skin?: string;
}

const INK = P.ink;
const SKIN = P.skin;
const HY = -330; // head centre
const HR = 58;
const NECK = -272;
const HIP = -150;
const SH_Y = -258;
const SH_X = 26;
const ARM = 102;

const hand = (side: -1 | 1, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return { x: side * (SH_X + Math.sin(a) * ARM), y: SH_Y + Math.cos(a) * ARM, a };
};

const Fingers: React.FC<{ x: number; y: number; side: -1 | 1; a: number }> = ({ x, y, side, a }) => {
  const dir = Math.atan2(Math.cos(a), side * Math.sin(a));
  return (
    <g stroke={INK} strokeWidth={3.5} strokeLinecap="round">
      {[-0.7, -0.2, 0.3, 0.8].map((d) => (
        <line key={d} x1={x} y1={y} x2={x + Math.cos(dir + d) * 14} y2={y + Math.sin(dir + d) * 14} />
      ))}
    </g>
  );
};

const HatShape: React.FC<{ hat: Hat; hc?: string }> = ({ hat, hc }) => {
  const t = HY - HR; // top of head
  const s = { stroke: INK, strokeWidth: 4, strokeLinejoin: "round" as const };
  const clip = `hat-${React.useId().replace(/:/g, "")}`;
  switch (hat) {
    case "viking": // rounded iron cap with a nose guard
      return (
        <g {...s}>
          <path d={`M -60 ${HY - 14} Q -58 ${t - 40} 0 ${t - 44} Q 58 ${t - 40} 60 ${HY - 14} Z`} fill="#8d97a3" />
          <rect x={-62} y={HY - 22} width={124} height={14} rx={4} fill="#6b7480" />
          <rect x={-6} y={HY - 12} width={12} height={34} rx={4} fill="#6b7480" />
        </g>
      );
    case "peasant": // soft felt cap
      return <path d={`M -58 ${HY - 18} Q -50 ${t - 30} 6 ${t - 32} Q 56 ${t - 26} 60 ${HY - 18} Q 0 ${HY - 30} -58 ${HY - 18} Z`} fill="#8a6a45" {...s} />;
    case "mongol": // pointed hat with a fur brim
      return (
        <g {...s}>
          <path d={`M -46 ${HY - 34} Q -10 ${t - 70} 8 ${t - 84} Q 30 ${t - 60} 46 ${HY - 34} Z`} fill="#b8452f" />
          <rect x={-66} y={HY - 40} width={132} height={26} rx={13} fill="#7a5a3a" />
        </g>
      );
    case "boyar": // tall fur hat
      return (
        <g {...s}>
          <path d={`M -48 ${HY - 30} L -40 ${t - 92} Q 0 ${t - 104} 40 ${t - 92} L 48 ${HY - 30} Z`} fill="#5b3c25" />
          <rect x={-56} y={HY - 36} width={112} height={20} rx={9} fill="#3d2818" />
        </g>
      );
    case "cossack": // papakha (fur) with a red top
      return (
        <g {...s}>
          <rect x={-52} y={t - 46} width={104} height={64} rx={14} fill="#2b2b2b" />
          <path d={`M -40 ${t - 46} Q 0 ${t - 62} 40 ${t - 46} Z`} fill={P.crimson} />
        </g>
      );
    case "tricorn":
      return (
        <g {...s}>
          <path d={`M -78 ${HY - 34} Q -40 ${t - 30} 0 ${t - 38} Q 40 ${t - 30} 78 ${HY - 34} Q 0 ${HY - 14} -78 ${HY - 34} Z`} fill="#1f1f24" />
          <path d={`M -74 ${HY - 34} Q 0 ${HY - 16} 74 ${HY - 34}`} fill="none" stroke={P.gold} strokeWidth={5} />
        </g>
      );
    case "shako": // 1812 soldier
      return (
        <g {...s}>
          <path d={`M -44 ${HY - 34} L -38 ${t - 70} L 38 ${t - 70} L 44 ${HY - 34} Z`} fill="#1f2433" />
          <rect x={-50} y={HY - 40} width={100} height={12} fill="#1f2433" />
          <circle cx={0} cy={t - 40} r={11} fill={P.gold} />
          <rect x={-6} y={t - 98} width={12} height={30} rx={5} fill={P.crimson} />
        </g>
      );
    case "worker": // flat cap
      return <path d={`M -58 ${HY - 26} Q -54 ${t - 22} 0 ${t - 26} Q 54 ${t - 22} 60 ${HY - 30} L 86 ${HY - 22} Q 40 ${HY - 16} -58 ${HY - 26} Z`} fill="#4a4a52" {...s} />;
    case "budenovka": // pointed cloth helmet of the Red Army, with a star
      return (
        <g {...s}>
          <path d={`M -58 ${HY - 16} Q -54 ${t - 40} 0 ${t - 78} Q 54 ${t - 40} 58 ${HY - 16} Z`} fill="#6c6f4a" />
          <path d="M 0 -396 l 6 13 h 14 l -11 9 l 4 14 l -13 -8 l -13 8 l 4 -14 l -11 -9 h 14 z" fill={P.crimson} strokeWidth={2} />
        </g>
      );
    case "headscarf":
      return <path d={`M -64 ${HY + 20} Q -70 ${t - 34} 0 ${t - 36} Q 70 ${t - 34} 64 ${HY + 20} Q 40 ${HY - 30} 0 ${HY - 34} Q -40 ${HY - 30} -64 ${HY + 20} Z`} fill={hc ?? P.crimson} {...s} />;
    case "crown":
      return (
        <g {...s}>
          <path d={`M -44 ${t + 4} L -50 ${t - 40} L -22 ${t - 18} L 0 ${t - 52} L 22 ${t - 18} L 50 ${t - 40} L 44 ${t + 4} Z`} fill={P.gold} />
        </g>
      );
    case "gaul": // no helmet: long hair swept back (drawn by Person) held by a gold band
      return <path d={`M -56 ${HY - 30} Q 0 ${HY - 44} 56 ${HY - 30}`} fill="none" stroke={P.gold} strokeWidth={6} />;
    case "laurel": // Roman laurel wreath over short hair
      return (
        <g stroke={INK} strokeWidth={2}>
          {[-1, 1].map((sd) =>
            [0, 1, 2, 3, 4].map((i) => (
              <ellipse key={`${sd}${i}`} cx={sd * (50 - i * 10)} cy={HY - 22 - i * 9} rx={11} ry={6} transform={`rotate(${sd * (60 - i * 14)} ${sd * (50 - i * 10)} ${HY - 22 - i * 9})`} fill="#4f8a3a" />
            )),
          )}
        </g>
      );
    case "roman": // legionary helmet: bronze bowl, cheek guards, red crest
      return (
        <g {...s}>
          <path d={`M -30 ${t - 26} Q 0 ${t - 62} 30 ${t - 26} L 30 ${t - 16} L -30 ${t - 16} Z`} fill={P.crimson} />
          <path d={`M -60 ${HY - 6} Q -60 ${t - 30} 0 ${t - 32} Q 60 ${t - 30} 60 ${HY - 6} L 52 ${HY - 6} L 52 ${HY - 22} L -52 ${HY - 22} L -52 ${HY - 6} Z`} fill="#b9a36a" />
          <path d={`M -58 ${HY - 14} L -50 ${HY + 30} L -36 ${HY + 26} L -40 ${HY - 14} Z M 58 ${HY - 14} L 50 ${HY + 30} L 36 ${HY + 26} L 40 ${HY - 14} Z`} fill="#b9a36a" />
        </g>
      );
    case "periwig": // a courtier's big wig of curls (drawn by Person), no crown
      return null;
    case "wig": // Louis XIV: a big wig of dark curls (drawn by Person) and a small crown on top
      return <path d={`M -30 ${t - 10} L -34 ${t - 40} L -15 ${t - 26} L 0 ${t - 48} L 15 ${t - 26} L 34 ${t - 40} L 30 ${t - 10} Z`} fill={P.gold} {...s} />;
    case "bicorne": // worn sideways ("en bataille"): a black crescent across the head with a tricolour cockade
      return (
        <g {...s}>
          <path d={`M -92 ${HY - 30} Q -70 ${t - 46} 0 ${t - 52} Q 70 ${t - 46} 92 ${HY - 30} Q 0 ${HY - 52} -92 ${HY - 30} Z`} fill="#16161b" />
          <circle cx={30} cy={t - 18} r={13} fill={P.royal} strokeWidth={2.5} />
          <circle cx={30} cy={t - 18} r={8} fill="#fbfbf6" strokeWidth={0} />
          <circle cx={30} cy={t - 18} r={4} fill={P.crimson} strokeWidth={0} />
        </g>
      );
    case "kepi": // French officer's kepi: khaki crown, gold band, black peak
      return (
        <g {...s}>
          <path d={`M -48 ${HY - 30} L -44 ${t - 40} L 44 ${t - 40} L 48 ${HY - 30} Z`} fill="#8c8a5c" />
          <rect x={-49} y={HY - 50} width={98} height={18} fill={P.gold} />
          <path d={`M -50 ${HY - 30} Q 0 ${HY - 14} 64 ${HY - 26} L 50 ${HY - 32} Z`} fill="#1f1f24" />
        </g>
      );
    case "phrygian": // red liberty cap with a tricolour cockade (the Revolution)
      return (
        <g {...s}>
          <path d={`M -58 ${HY - 18} Q -62 ${t - 50} 10 ${t - 54} Q 72 ${t - 50} 74 ${t - 6} Q 62 ${t - 26} 44 ${t - 20} Q 56 ${HY - 30} 58 ${HY - 18} Q 0 ${HY - 34} -58 ${HY - 18} Z`} fill={P.crimson} />
          <circle cx={-30} cy={HY - 34} r={11} fill={P.royal} strokeWidth={2.5} />
          <circle cx={-30} cy={HY - 34} r={6.5} fill="#fbfbf6" strokeWidth={0} />
          <circle cx={-30} cy={HY - 34} r={3} fill={P.crimson} strokeWidth={0} />
        </g>
      );
    // ---------------- 03 Israel
    case "nemes": { // pharaoh: blue-and-gold striped headcloth, lappets beside the face, gold band, cobra (uraeus)
      const dome = `M -62 ${HY - 4} Q -64 ${t - 28} 0 ${t - 32} Q 64 ${t - 28} 62 ${HY - 4} L 52 ${HY - 16} Q 0 ${HY - 36} -52 ${HY - 16} Z`;
      return (
        <g {...s}>
          {[-1, 1].map((sd) => (
            <g key={sd}>
              <path d={`M ${sd * 58} ${HY - 8} L ${sd * 80} ${HY + 84} L ${sd * 50} ${HY + 88} L ${sd * 42} ${HY + 4} Z`} fill={P.royal} />
              {[18, 38, 58, 76].map((dy) => (
                <line key={dy} x1={sd * (44 + dy * 0.05)} y1={HY + dy} x2={sd * (60 + dy * 0.22)} y2={HY + dy} stroke={P.gold} strokeWidth={5} />
              ))}
            </g>
          ))}
          <defs>
            <clipPath id={clip}>
              <path d={dome} />
            </clipPath>
          </defs>
          <path d={dome} fill={P.royal} />
          <g clipPath={`url(#${clip})`} stroke={P.gold} strokeWidth={6}>
            {[-48, -28, -8, 12, 32, 52].map((x) => (
              <line key={x} x1={x} y1={HY - 10} x2={x * 0.6} y2={t - 40} />
            ))}
          </g>
          <path d={dome} fill="none" />
          <rect x={-56} y={HY - 32} width={112} height={12} rx={4} fill={P.gold} />
          <path d={`M -5 ${HY - 30} q -6 -16 4 -24 q 10 -4 8 8 q -2 8 -6 16 Z`} fill={P.gold} strokeWidth={2.5} />
        </g>
      );
    }
    case "conical": // Canaanite king (as on the Megiddo ivories): tall white cone with a gold band
      return (
        <g {...s}>
          <path d={`M -46 ${HY - 26} Q -26 ${t - 40} -6 ${t - 96} Q 0 ${t - 104} 6 ${t - 96} Q 26 ${t - 40} 46 ${HY - 26} Z`} fill={hc ?? "#f3ecda"} />
          <path d={`M -50 ${HY - 22} Q 0 ${HY - 40} 50 ${HY - 22} L 48 ${HY - 34} Q 0 ${HY - 52} -48 ${HY - 34} Z`} fill={P.gold} />
        </g>
      );
    case "headband": // ancient Israelite / Judean / Maccabee: a cloth band over the hair, tied at the side
      return (
        <g {...s} strokeWidth={3}>
          <path d={`M 50 ${HY - 30} q 24 8 30 40 l -9 3 q -7 -24 -25 -30 Z`} fill={hc ?? "#e9dcc0"} />
          <path d={`M -58 ${HY - 20} Q 0 ${HY - 44} 58 ${HY - 20} L 57 ${HY - 32} Q 0 ${HY - 56} -57 ${HY - 32} Z`} fill={hc ?? "#e9dcc0"} />
        </g>
      );
    case "feathers": // Philistine (Medinet Habu reliefs): a fan of upright pointed reeds set in a studded band
      return (
        <g {...s} strokeWidth={2.5}>
          {Array.from({ length: 11 }, (_, i) => i - 5).map((i) => {
            const x0 = i * 10;
            const x1 = i * 12.5;
            return (
              <path
                key={i}
                d={`M ${x0 - 5} ${HY - 36} L ${x1 - 6} ${t - 44} L ${x1} ${t - 58 + Math.abs(i) * 2} L ${x1 + 6} ${t - 44} L ${x0 + 5} ${HY - 36} Z`}
                fill={i % 2 ? "#e0b45a" : "#f4ead2"}
              />
            );
          })}
          <path d={`M -54 ${HY - 28} Q -66 ${HY + 42} 0 ${HY + 62} Q 66 ${HY + 42} 54 ${HY - 28}`} fill="none" stroke={hc ?? "#9a5a2a"} strokeWidth={5} />
          <rect x={-58} y={HY - 42} width={116} height={16} rx={5} fill={hc ?? "#9a5a2a"} strokeWidth={3} />
          {[-40, -20, 0, 20, 40].map((x) => (
            <circle key={x} cx={x} cy={HY - 34} r={3.2} fill={P.gold} strokeWidth={1.5} />
          ))}
        </g>
      );
    case "assyrian": // Assyrian / Babylonian soldier: pointed iron helmet
      return (
        <g {...s}>
          <path d={`M -56 ${HY - 16} Q -46 ${t - 24} 0 ${t - 74} Q 46 ${t - 24} 56 ${HY - 16} Z`} fill="#8d97a3" />
          <rect x={-60} y={HY - 26} width={120} height={14} rx={5} fill="#6b7480" />
        </g>
      );
    case "polos": // Assyrian / Babylonian king: tall truncated cap with bands and a little spike
      return (
        <g {...s}>
          <path d={`M -46 ${HY - 24} L -38 ${t - 66} L 38 ${t - 66} L 46 ${HY - 24} Z`} fill={hc ?? "#f3ecda"} />
          <path d={`M -44 ${HY - 40} L 44 ${HY - 40} M -40 ${t - 50} L 40 ${t - 50}`} stroke={P.crimson} strokeWidth={7} />
          <path d={`M -11 ${t - 66} L 0 ${t - 94} L 11 ${t - 66} Z`} fill={P.gold} />
        </g>
      );
    case "persian": // Achaemenid king (Cyrus): tall gold crown with crenellations
      return (
        <path
          d={`M -42 ${HY - 26} L -42 ${t - 58} L -28 ${t - 58} L -28 ${t - 74} L -12 ${t - 74} L -12 ${t - 58} L 12 ${t - 58} L 12 ${t - 74} L 28 ${t - 74} L 28 ${t - 58} L 42 ${t - 58} L 42 ${HY - 26} Q 0 ${HY - 40} -42 ${HY - 26} Z`}
          fill={P.gold}
          {...s}
        />
      );
    case "greek": // Hellenistic soldier: bronze helmet with a tall blue crest and a nose guard
      return (
        <g {...s}>
          <path d={`M -28 ${t - 28} Q -60 ${t - 92} 0 ${t - 104} Q 60 ${t - 92} 28 ${t - 28} Z`} fill={hc ?? P.royal} />
          {[-18, -9, 0, 9, 18].map((x) => (
            <line key={x} x1={x} y1={t - 34} x2={x * 2} y2={t - 92} stroke={INK} strokeWidth={2} opacity={0.4} />
          ))}
          <path d={`M -60 ${HY - 6} Q -60 ${t - 32} 0 ${t - 36} Q 60 ${t - 32} 60 ${HY - 6} L 52 ${HY - 6} L 52 ${HY - 22} L -52 ${HY - 22} L -52 ${HY - 6} Z`} fill="#c99a4a" />
          <rect x={-6} y={HY - 22} width={12} height={30} rx={4} fill="#c99a4a" />
        </g>
      );
    case "diadem": // Hellenistic king: a white band (diadem) round the hair, ribbon ends at the sides
      return (
        <g {...s} strokeWidth={3}>
          {[-1, 1].map((sd) => (
            <path key={sd} d={`M ${sd * 54} ${HY - 26} l ${sd * 10} 46 l ${sd * -8} 2 l ${sd * -10} -40 Z`} fill="#fbfbf6" />
          ))}
          <path d={`M -58 ${HY - 22} Q 0 ${HY - 46} 58 ${HY - 22} L 57 ${HY - 32} Q 0 ${HY - 56} -57 ${HY - 32} Z`} fill="#fbfbf6" />
        </g>
      );
    case "kippah": // a small skullcap on the crown of the head
      return <path d={`M -34 ${t + 8} Q 0 ${t - 24} 34 ${t + 8} Q 0 ${t - 2} -34 ${t + 8} Z`} fill={hc ?? "#1f2a55"} {...s} strokeWidth={3} />;
    case "turban": // wrapped turban (early caliphs, Saladin, scholars)
      return (
        <g {...s}>
          <path d={`M -60 ${HY - 14} Q -68 ${t - 40} 0 ${t - 52} Q 68 ${t - 40} 60 ${HY - 14} Q 0 ${HY - 34} -60 ${HY - 14} Z`} fill={hc ?? "#fbfbf6"} />
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M -56 ${HY - 28 - k * 15} Q 0 ${HY - 50 - k * 18} 56 ${HY - 28 - k * 15}`} fill="none" stroke={INK} strokeWidth={2.5} opacity={0.45} />
          ))}
        </g>
      );
    case "mamluk": // Mamluk: spiked steel helmet with a turban wound round its base
      return (
        <g {...s}>
          <path d={`M -48 ${HY - 38} Q -42 ${t - 50} 0 ${t - 62} Q 42 ${t - 50} 48 ${HY - 38} Z`} fill="#a7b0ba" />
          <path d={`M -6 ${t - 58} L 0 ${t - 98} L 6 ${t - 58} Z`} fill="#a7b0ba" />
          <path d={`M -62 ${HY - 14} Q 0 ${HY - 40} 62 ${HY - 14} L 58 ${HY - 40} Q 0 ${HY - 66} -58 ${HY - 40} Z`} fill={hc ?? "#fbfbf6"} />
        </g>
      );
    case "ottoman": // Ottoman sultan (Suleiman): a huge white turban round a red cap, a jewel and a plume
      return (
        <g {...s}>
          <rect x={-22} y={t - 112} width={44} height={40} rx={14} fill={P.crimson} />
          <ellipse cx={0} cy={t - 42} rx={72} ry={58} fill="#fbfbf6" />
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M -66 ${t - 30 - k * 22} Q 0 ${t - 4 - k * 30} 66 ${t - 30 - k * 22}`} fill="none" stroke={INK} strokeWidth={2.5} opacity={0.4} />
          ))}
          <path d={`M 2 ${t - 40} q -12 -52 8 -86 q 8 44 -8 86 Z`} fill="#1f1f24" strokeWidth={2.5} />
          <circle cx={0} cy={t - 36} r={9} fill={P.gold} strokeWidth={2.5} />
        </g>
      );
    case "fez": // late Ottoman: red fez with a black tassel
      return (
        <g {...s}>
          <path d={`M -40 ${HY - 30} L -32 ${t - 46} L 32 ${t - 46} L 40 ${HY - 30} Q 0 ${HY - 38} -40 ${HY - 30} Z`} fill={hc ?? "#c0262a"} />
          <path d={`M 0 ${t - 46} Q 30 ${t - 46} 36 ${t - 8}`} fill="none" stroke="#1f1f24" strokeWidth={6} />
        </g>
      );
    case "keffiyeh": { // Palestinian / Arab headcloth: white cloth with a check pattern, held by a black cord (agal)
      const cloth = `M -64 ${HY + 74} Q -76 ${HY - 10} -60 ${HY - 40} Q -40 ${t - 30} 0 ${t - 34} Q 40 ${t - 30} 60 ${HY - 40} Q 76 ${HY - 10} 64 ${HY + 74} L 46 ${HY + 78} Q 54 ${HY} 44 ${HY - 26} Q 0 ${HY - 46} -44 ${HY - 26} Q -54 ${HY} -46 ${HY + 78} Z`;
      return (
        <g {...s}>
          <defs>
            <clipPath id={clip}>
              <path d={cloth} />
            </clipPath>
          </defs>
          <path d={cloth} fill="#fbfbf6" />
          <g clipPath={`url(#${clip})`} stroke={hc ?? P.crimson} strokeWidth={3} opacity={0.85}>
            {Array.from({ length: 14 }, (_, i) => (
              <line key={`a${i}`} x1={-90 + i * 14} y1={t - 40} x2={-90 + i * 14 + 120} y2={HY + 90} />
            ))}
            {Array.from({ length: 14 }, (_, i) => (
              <line key={`b${i}`} x1={90 - i * 14} y1={t - 40} x2={90 - i * 14 - 120} y2={HY + 90} />
            ))}
          </g>
          <path d={cloth} fill="none" />
          {[0, 9].map((d) => (
            <path key={d} d={`M -58 ${HY - 36 - d} Q 0 ${HY - 60 - d} 58 ${HY - 36 - d}`} fill="none" stroke="#1a1a1a" strokeWidth={8} />
          ))}
        </g>
      );
    }
    case "kova": // early Zionist pioneer: soft cloth "kova tembel" bucket hat
      return (
        <path
          d={`M -64 ${HY - 22} Q -68 ${HY - 38} -50 ${HY - 40} Q -42 ${t - 42} 0 ${t - 46} Q 42 ${t - 42} 50 ${HY - 40} Q 68 ${HY - 38} 64 ${HY - 22} Q 0 ${HY - 34} -64 ${HY - 22} Z`}
          fill={hc ?? "#d8e2ee"}
          {...s}
        />
      );
    case "peaked": // British officer (WWI): khaki peaked cap, red band, black peak, gold badge
      return (
        <g {...s}>
          <path d={`M -56 ${HY - 34} Q -62 ${t - 32} 0 ${t - 36} Q 62 ${t - 32} 56 ${HY - 34} Z`} fill="#8a7d55" />
          <rect x={-54} y={HY - 48} width={108} height={14} fill={P.crimson} />
          <path d={`M -54 ${HY - 34} Q 0 ${HY - 14} 54 ${HY - 34} L 50 ${HY - 42} Q 0 ${HY - 30} -50 ${HY - 42} Z`} fill="#1f1f24" />
          <circle cx={0} cy={t - 6} r={8} fill={P.gold} strokeWidth={2.5} />
        </g>
      );
    case "brodie": // British "tin hat" (WWI–WWII): shallow bowl with a wide brim
      return (
        <g {...s}>
          <path d={`M -44 ${HY - 38} Q -40 ${t - 36} 0 ${t - 40} Q 40 ${t - 36} 44 ${HY - 38} Z`} fill="#6e6a4a" />
          <ellipse cx={0} cy={HY - 36} rx={88} ry={14} fill="#5e5a3e" />
        </g>
      );
    case "idf": { // Israeli soldier: round olive helmet with a net
      const shell = `M -62 ${HY - 6} Q -62 ${t - 40} 0 ${t - 44} Q 62 ${t - 40} 62 ${HY - 6} Q 0 ${HY - 24} -62 ${HY - 6} Z`;
      return (
        <g {...s}>
          <defs>
            <clipPath id={clip}>
              <path d={shell} />
            </clipPath>
          </defs>
          <path d={shell} fill="#5f6b3a" />
          <g clipPath={`url(#${clip})`} stroke="#3c4424" strokeWidth={2.5}>
            {Array.from({ length: 10 }, (_, i) => (
              <line key={`a${i}`} x1={-80 + i * 18} y1={t - 50} x2={-80 + i * 18 + 60} y2={HY} />
            ))}
            {Array.from({ length: 10 }, (_, i) => (
              <line key={`b${i}`} x1={80 - i * 18} y1={t - 50} x2={80 - i * 18 - 60} y2={HY} />
            ))}
          </g>
          <path d={shell} fill="none" />
        </g>
      );
    }
    case "pagri": // Rajput / Maratha / Indian turban (safa): a coloured wrapped turban, diagonal folds, a tail at the back
      return (
        <g {...s}>
          <path d={`M 50 ${HY - 22} Q 82 ${HY + 6} 80 ${HY + 62} L 66 ${HY + 64} Q 68 ${HY + 18} 46 ${HY - 12} Z`} fill={hc ?? "#f08a24"} strokeWidth={3} />
          <path d={`M -62 ${HY - 12} Q -70 ${t - 34} -10 ${t - 50} Q 64 ${t - 46} 62 ${HY - 12} Q 0 ${HY - 30} -62 ${HY - 12} Z`} fill={hc ?? "#f08a24"} />
          {[0, 1, 2, 3].map((k) => (
            <path key={k} d={`M ${-58 + k * 6} ${HY - 18 - k * 14} Q 0 ${HY - 30 - k * 22} ${58 - k * 4} ${HY - 34 - k * 10}`} fill="none" stroke={INK} strokeWidth={2.5} opacity={0.45} />
          ))}
        </g>
      );
    case "mughal": // Mughal emperor: a gold-banded white turban, a jewel (sarpech) and an upright plume
      return (
        <g {...s}>
          <path d={`M -60 ${HY - 12} Q -66 ${t - 40} 0 ${t - 50} Q 66 ${t - 40} 60 ${HY - 12} Q 0 ${HY - 32} -60 ${HY - 12} Z`} fill={hc ?? "#fbfbf6"} />
          <path d={`M -58 ${HY - 26} Q 0 ${HY - 50} 58 ${HY - 26}`} fill="none" stroke={P.gold} strokeWidth={7} />
          <path d={`M 6 ${t - 30} q -16 -50 6 -84 q 10 44 -6 84 Z`} fill="#fbfbf6" strokeWidth={2.5} />
          <path d={`M -4 ${t - 22} L 6 ${t - 40} L 16 ${t - 22} L 6 ${t - 12} Z`} fill={P.crimson} strokeWidth={2.5} />
          <circle cx={6} cy={t - 44} r={5} fill={P.gold} strokeWidth={2} />
        </g>
      );
    case "gandhicap": // the white khadi "Gandhi cap": a boat-shaped side cap
      return <path d={`M -54 ${HY - 34} L -48 ${t - 18} Q 0 ${t - 30} 48 ${t - 18} L 54 ${HY - 34} Q 0 ${HY - 46} -54 ${HY - 34} Z`} fill={hc ?? "#fbfbf6"} {...s} />;
    case "topi": // sola topi (pith helmet) of the Raj: a white dome with a wide sloping brim and a band
      return (
        <g {...s}>
          <path d={`M -86 ${HY - 22} Q -60 ${HY - 40} -48 ${HY - 40} Q -44 ${t - 50} 0 ${t - 56} Q 44 ${t - 50} 48 ${HY - 40} Q 60 ${HY - 40} 86 ${HY - 22} Q 0 ${HY - 34} -86 ${HY - 22} Z`} fill={hc ?? "#f1ead6"} />
          <path d={`M -48 ${HY - 40} Q 0 ${HY - 54} 48 ${HY - 40}`} fill="none" stroke="#8a7d55" strokeWidth={7} />
        </g>
      );
    case "dastar": // Sikh turban: tight wraps rising to a peak over the forehead
      return (
        <g {...s}>
          <path d={`M -60 ${HY - 10} Q -66 ${t - 34} -24 ${t - 46} L 0 ${t - 62} L 24 ${t - 46} Q 66 ${t - 34} 60 ${HY - 10} Q 0 ${HY - 30} -60 ${HY - 10} Z`} fill={hc ?? "#1f3a7a"} />
          {[-1, 1].map((sd) => (
            <path key={sd} d={`M ${sd * 56} ${HY - 18} Q ${sd * 34} ${HY - 40} 0 ${t - 56}`} fill="none" stroke={INK} strokeWidth={2.5} opacity={0.45} />
          ))}
        </g>
      );
    case "capotain": // Pilgrim / Puritan: tall black hat with a buckle
      return (
        <g {...s}>
          <path d={`M -42 ${HY - 36} L -36 ${t - 74} Q 0 ${t - 82} 36 ${t - 74} L 42 ${HY - 36} Z`} fill="#1f1f24" />
          <ellipse cx={0} cy={HY - 36} rx={84} ry={13} fill="#1f1f24" />
          <rect x={-42} y={HY - 62} width={84} height={14} fill="#3a3a40" />
          <rect x={-12} y={HY - 66} width={24} height={22} rx={3} fill="none" stroke={P.gold} strokeWidth={5} />
        </g>
      );
    case "tophat": // 19th-century stovepipe
      return (
        <g {...s}>
          <rect x={-40} y={t - 96} width={80} height={HY - 36 - (t - 96)} rx={4} fill="#1f1f24" />
          <rect x={-40} y={HY - 58} width={80} height={12} fill={hc ?? "#3a3a40"} />
          <ellipse cx={0} cy={HY - 36} rx={74} ry={12} fill="#1f1f24" />
        </g>
      );
    case "stetson": // frontier wide-brim hat
      return (
        <g {...s}>
          <path d={`M -46 ${HY - 34} Q -46 ${t - 52} -14 ${t - 50} Q 0 ${t - 40} 14 ${t - 50} Q 46 ${t - 52} 46 ${HY - 34} Z`} fill={hc ?? "#8a6236"} />
          <path d={`M -104 ${HY - 40} Q -60 ${HY - 22} 0 ${HY - 24} Q 60 ${HY - 22} 104 ${HY - 40} Q 70 ${HY - 32} 0 ${HY - 38} Q -70 ${HY - 32} -104 ${HY - 40} Z`} fill={hc ?? "#8a6236"} />
          <rect x={-46} y={HY - 50} width={92} height={10} fill="#4a3320" />
        </g>
      );
    case "fedora": // 1920s–50s felt hat
      return (
        <g {...s}>
          <path d={`M -48 ${HY - 36} Q -50 ${t - 40} -16 ${t - 40} Q 0 ${t - 30} 16 ${t - 40} Q 50 ${t - 40} 48 ${HY - 36} Z`} fill={hc ?? "#5a4c3e"} />
          <rect x={-48} y={HY - 52} width={96} height={12} fill="#2a1d12" />
          <path d={`M -86 ${HY - 34} Q 0 ${HY - 22} 86 ${HY - 34} L 80 ${HY - 40} Q 0 ${HY - 30} -80 ${HY - 40} Z`} fill={hc ?? "#5a4c3e"} />
        </g>
      );
    case "forage": // Civil War kepi (blue Union / grey Confederate via hatColor)
      return (
        <g {...s}>
          <path d={`M -48 ${HY - 32} L -40 ${t - 46} L 48 ${t - 30} L 50 ${HY - 32} Z`} fill={hc ?? "#2b3d74"} />
          <path d={`M -50 ${HY - 32} Q 0 ${HY - 14} 62 ${HY - 26} L 50 ${HY - 34} Z`} fill="#1f1f24" />
        </g>
      );
    case "gi": // US M1 helmet (WWII)
      return (
        <g {...s}>
          <path d={`M -66 ${HY - 4} Q -64 ${t - 44} 0 ${t - 48} Q 64 ${t - 44} 66 ${HY - 4} Q 0 ${HY - 18} -66 ${HY - 4} Z`} fill="#5d6640" />
          <path d={`M -70 ${HY - 4} Q 0 ${HY - 14} 70 ${HY - 4}`} fill="none" stroke={INK} strokeWidth={4} />
        </g>
      );
    case "feather": // headband with two feathers (Native nations of the East and the Plains, simplified)
      return (
        <g {...s}>
          <rect x={-60} y={HY - 42} width={120} height={14} rx={5} fill={hc ?? "#b5482e"} />
          <path d={`M 26 ${HY - 40} Q 44 ${t - 60} 36 ${t - 96} Q 22 ${t - 60} 18 ${HY - 40} Z`} fill="#f4efe2" />
          <path d={`M 36 ${t - 96} Q 34 ${t - 82} 31 ${t - 70}`} fill="none" stroke={INK} strokeWidth={4} />
          <path d={`M 10 ${HY - 40} Q 16 ${t - 50} 6 ${t - 80} Q -4 ${t - 50} 2 ${HY - 40} Z`} fill="#c99a52" />
        </g>
      );
    case "bonnet": // women's bonnet (colonial, pioneer)
      return (
        <g {...s}>
          <path d={`M -66 ${HY + 14} Q -74 ${t - 36} 0 ${t - 40} Q 74 ${t - 36} 66 ${HY + 14} Q 56 ${HY - 22} 0 ${HY - 30} Q -56 ${HY - 22} -66 ${HY + 14} Z`} fill={hc ?? "#f4efe2"} />
          <path d={`M -50 ${HY + 20} L -40 ${HY + 46} M 50 ${HY + 20} L 40 ${HY + 46}`} stroke={hc ?? "#f4efe2"} strokeWidth={6} />
        </g>
      );
    case "chonmage": { // samurai hair: shaved crown, hair at the temples, the oiled topknot folded forward on top
      const h = hc ?? "#1f1a16";
      return (
        <g {...s}>
          <path d={`M -58 ${HY + 8} Q -64 ${HY - 34} -42 ${HY - 44} L -38 ${HY - 22} Q -44 ${HY - 4} -44 ${HY + 14} Z`} fill={h} />
          <path d={`M 58 ${HY + 8} Q 64 ${HY - 34} 42 ${HY - 44} L 38 ${HY - 22} Q 44 ${HY - 4} 44 ${HY + 14} Z`} fill={h} />
          <path d={`M -9 ${t + 8} L -10 ${t - 20} Q 0 ${t - 30} 10 ${t - 20} L 9 ${t + 8} Z`} fill={h} />
          <line x1={-10} y1={t - 2} x2={10} y2={t - 2} stroke="#f7f3ea" strokeWidth={3} />
        </g>
      );
    }
    case "kasa": // farmer / fisherman: a wide conical straw hat
      return (
        <g {...s}>
          <path d={`M -112 ${HY - 26} L 0 ${t - 48} L 112 ${HY - 26} Q 0 ${HY - 12} -112 ${HY - 26} Z`} fill={hc ?? "#d9b76a"} />
          {[-70, -35, 0, 35, 70].map((x) => (
            <line key={x} x1={0} y1={t - 44} x2={x} y2={HY - 20} stroke="#a8843e" strokeWidth={2} />
          ))}
        </g>
      );
    case "jingasa": // foot soldier / official: a shallow black lacquered cone with a gold crest
      return (
        <g {...s}>
          <path d={`M -88 ${HY - 26} L 0 ${t - 24} L 88 ${HY - 26} Q 0 ${HY - 14} -88 ${HY - 26} Z`} fill={hc ?? "#1f1a16"} />
          <circle cx={0} cy={t - 2} r={10} fill={P.gold} strokeWidth={2.5} />
        </g>
      );
    case "kabuto": // samurai helmet: dark bowl, flared neck guard with red lacing, gold crescent horns (kuwagata)
      return (
        <g {...s}>
          <path d={`M -10 ${t - 4} Q -46 ${t - 60} -70 ${t - 92} Q -36 ${t - 66} 0 ${t - 22} Q 36 ${t - 66} 70 ${t - 92} Q 46 ${t - 60} 10 ${t - 4} Z`} fill={P.gold} />
          <path d={`M -62 ${HY - 16} L -96 ${HY + 34} L -58 ${HY + 26} Z`} fill={hc ?? "#2b2b33"} />
          <path d={`M 62 ${HY - 16} L 96 ${HY + 34} L 58 ${HY + 26} Z`} fill={hc ?? "#2b2b33"} />
          <path d={`M -64 ${HY - 8} Q -64 ${t - 26} 0 ${t - 30} Q 64 ${t - 26} 64 ${HY - 8} Q 0 ${HY - 26} -64 ${HY - 8} Z`} fill={hc ?? "#2b2b33"} />
          <path d={`M -88 ${HY + 18} L -60 ${HY + 14} M 88 ${HY + 18} L 60 ${HY + 14}`} stroke={P.crimson} strokeWidth={4} />
          <circle cx={0} cy={t - 18} r={7} fill={P.gold} strokeWidth={2} />
        </g>
      );
    case "eboshi": // court noble / early shogun: a tall black lacquered cap
      return (
        <g {...s}>
          <path d={`M -42 ${HY - 34} Q -48 ${t - 84} 8 ${t - 112} Q 46 ${t - 74} 42 ${HY - 34} Q 0 ${HY - 44} -42 ${HY - 34} Z`} fill="#1a1a1a" />
          <path d={`M -12 ${t - 70} Q 10 ${t - 60} 26 ${t - 80}`} fill="none" stroke="#555" strokeWidth={3} />
        </g>
      );
    case "mian": { // 08 China: the ceremonial crown of Chinese kings/emperors — a black cap under a flat board, strings of
      // beads hanging at the front and back (hc = bead colour)
      const bc = hc ?? P.gold;
      return (
        <g {...s}>
          <path d={`M -40 ${HY - 34} Q -44 ${t - 18} 0 ${t - 22} Q 44 ${t - 18} 40 ${HY - 34} Q 0 ${HY - 44} -40 ${HY - 34} Z`} fill="#1a1a1a" />
          <rect x={-30} y={t - 34} width={8} height={14} fill={P.gold} strokeWidth={2} />
          <path d={`M -78 ${t - 30} L 78 ${t - 40} L 80 ${t - 30} L -76 ${t - 20} Z`} fill="#1a1a1a" />
          {[-70, -50, 50, 70].map((x) => (
            <g key={x}>
              <line x1={x} y1={t - 26 - x * 0.06} x2={x} y2={t + 30 - x * 0.06} stroke={INK} strokeWidth={2} />
              {[0, 1, 2, 3].map((k) => (
                <circle key={k} cx={x} cy={t - 16 + k * 13 - x * 0.06} r={4.5} fill={bc} strokeWidth={1.5} />
              ))}
            </g>
          ))}
        </g>
      );
    }
    case "bronzehelm": // 08 China: Shang–Zhou–Warring States soldier: a rounded bronze helmet with cheek guards and a
      // short tube on top for a plume (hc = plume colour)
      return (
        <g {...s}>
          <path d={`M -62 ${HY - 4} Q -64 ${t - 30} 0 ${t - 34} Q 64 ${t - 30} 62 ${HY - 4} L 50 ${HY + 18} L 44 ${HY - 16} Q 0 ${HY - 34} -44 ${HY - 16} L -50 ${HY + 18} Z`} fill="#b8862e" />
          <path d={`M -44 ${HY - 16} Q 0 ${HY - 34} 44 ${HY - 16}`} fill="none" stroke="#7a5a1e" strokeWidth={4} />
          <rect x={-8} y={t - 58} width={16} height={26} fill="#b8862e" />
          <path d={`M 0 ${t - 58} Q -30 ${t - 90} -44 ${t - 70}`} fill="none" stroke={hc ?? P.crimson} strokeWidth={10} />
        </g>
      );
    case "qing": // 08 China, Qing dynasty: the official's summer hat — a cone of red silk fringe with a coloured finial
      // knob on top (hc = finial colour), the shaved forehead under it
      return (
        <g {...s}>
          <path d={`M -66 ${HY - 22} Q 0 ${t - 60} 66 ${HY - 22} Q 0 ${HY - 34} -66 ${HY - 22} Z`} fill="#c0392b" />
          {[-44, -22, 0, 22, 44].map((x) => (
            <line key={x} x1={x * 0.3} y1={t - 44} x2={x} y2={HY - 26} stroke="#8a1f1a" strokeWidth={2.5} />
          ))}
          <circle cx={0} cy={t - 52} r={11} fill={hc ?? "#2552c4"} />
        </g>
      );
    case "guan": // 08 China: scholar / official / diviner — hair in a topknot under a small black cap with a pin
      return (
        <g {...s}>
          <path d={`M -48 ${HY - 30} Q -50 ${t - 6} 0 ${t - 8} Q 50 ${t - 6} 48 ${HY - 30} Q 0 ${HY - 40} -48 ${HY - 30} Z`} fill="#1f1a16" />
          <path d={`M -18 ${t - 6} Q -20 ${t - 42} 0 ${t - 44} Q 20 ${t - 42} 18 ${t - 6} Z`} fill="#1a1a1a" />
          <line x1={-34} y1={t - 24} x2={34} y2={t - 30} stroke={P.gold} strokeWidth={4} />
        </g>
      );
    case "helmet": // medieval kettle helm, face open
      return (
        <g {...s}>
          <path d={`M -62 ${HY - 14} Q -58 ${t - 40} 0 ${t - 44} Q 58 ${t - 40} 62 ${HY - 14} Z`} fill="#a7b0ba" />
          <path d={`M -84 ${HY - 14} Q 0 ${HY - 2} 84 ${HY - 14} L 78 ${HY - 26} Q 0 ${HY - 16} -78 ${HY - 26} Z`} fill="#8d97a3" />
        </g>
      );
    default:
      return null;
  }
};

export type Role = "tunic" | "deel" | "kaftan" | "cherkeska" | "frockcoat" | "uniform" | "overalls" | "greatcoat" | "robe" | "gown" | "sarafan" | "shirt" | "jacket" | "cassock"
  | "gaulish" | "toga" | "legion" | "officer" | "armour" | "smock"
  | "kilt" | "mantle" | "fringed" | "tallit" | "aba" | "thobe" | "tatreez" | "khaki" | "fatigues" | "suit"
  | "dhoti" | "sari" | "jama" | "kurta" | "sherwani"
  // 07 Japan
  | "kamishimo" | "kimono" | "noragi" | "yoroi" | "kariginu"
  // 08 China
  | "hanfu" | "armourcn";

/** Which garment a figure wears, from its headwear (one look per kind of person). */
const outfitFor = (hat: Hat, dress: boolean): Role => {
  if (dress) return hat === "headscarf" ? "sarafan" : "gown";
  switch (hat) {
    case "viking":
      return "tunic";
    case "peasant":
      return "shirt";
    case "mongol":
      return "deel";
    case "boyar":
      return "kaftan";
    case "cossack":
      return "cherkeska";
    case "tricorn":
      return "frockcoat";
    case "shako":
      return "uniform";
    case "worker":
      return "overalls";
    case "budenovka":
      return "greatcoat";
    case "crown":
    case "wig":
      return "robe";
    case "periwig":
      return "frockcoat";
    case "gaul":
      return "gaulish";
    case "laurel":
      return "toga";
    case "roman":
      return "legion";
    case "bicorne":
    case "kepi":
      return "officer";
    case "helmet":
      return "armour";
    case "phrygian":
      return "smock";
    case "nemes":
    case "feathers":
      return "kilt";
    case "conical":
    case "headband":
      return "mantle";
    case "polos":
    case "persian":
      return "fringed";
    case "assyrian":
    case "greek":
      return "tunic";
    case "diadem":
      return "toga";
    case "kippah":
      return "tallit";
    case "turban":
    case "mamluk":
      return "aba";
    case "ottoman":
      return "kaftan";
    case "fez":
      return "frockcoat";
    case "keffiyeh":
      return "thobe";
    case "kova":
      return "overalls";
    case "peaked":
    case "brodie":
      return "khaki";
    case "idf":
      return "fatigues";
    case "pagri":
    case "mughal":
      return "jama";
    case "gandhicap":
    case "dastar":
      return "kurta";
    case "topi":
      return "khaki";
    case "capotain":
      return "frockcoat";
    case "tophat":
    case "fedora":
      return "suit";
    case "stetson":
      return "shirt";
    case "forage":
      return "uniform";
    case "gi":
      return "fatigues";
    case "feather":
      return "fringed";
    case "chonmage":
      return "kamishimo";
    case "kasa":
    case "jingasa":
      return "noragi";
    case "kabuto":
      return "yoroi";
    case "eboshi":
      return "kariginu";
    case "mian":
    case "guan":
    case "qing":
      return "hanfu";
    case "bronzehelm":
      return "armourcn";
    default:
      return "tunic";
  }
};

/** Lighten (amt > 0) or darken (amt < 0) a #rrggbb colour. */
const shade = (hex: string, amt: number) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v: number) => Math.round(amt > 0 ? v + (255 - v) * amt : v * (1 + amt));
  const r = ch((n >> 16) & 255);
  const g = ch((n >> 8) & 255);
  const b = ch(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
};

const Details: React.FC<{ role: Role; top: number; hem: number; flare: number; dark: string; light: string }> = ({ role, top, hem, flare, dark, light }) => {
  const s = { stroke: INK, strokeWidth: 3 };
  const belt = (c: string) => <path d="M -27 -214 L 27 -214 L 26.5 -202 L -26.5 -202 Z" fill={c} {...s} />;
  const hemBand = (c: string, w = 6) => <path d={`M ${-flare + 3} ${hem - 11} Q 0 ${hem - 3} ${flare - 3} ${hem - 11}`} fill="none" stroke={c} strokeWidth={w} />;
  switch (role) {
    case "tunic": // Varangian: belted tunic, round neck, hem band
      return (
        <g>
          <path d={`M -14 ${top} Q 0 ${top + 18} 14 ${top}`} fill="none" {...s} />
          {belt("#5a3b22")}
          <circle cx={0} cy={-208} r={5} fill={P.gold} stroke={INK} strokeWidth={2} />
          {hemBand(dark)}
        </g>
      );
    case "shirt": // kosovorotka: side-fastened collar + red sash with a tassel
      return (
        <g>
          <path d={`M -6 ${top} L -6 ${top + 30}`} fill="none" {...s} />
          <path d={`M -16 ${top + 1} Q 0 ${top + 7} 16 ${top + 1}`} fill="none" stroke={P.crimson} strokeWidth={4} />
          {belt(P.crimson)}
          <path d="M 18 -202 L 22 -180 M 22 -202 L 28 -182" stroke={P.crimson} strokeWidth={3.5} />
        </g>
      );
    case "deel": // Mongol robe: diagonal overlap + wide gold sash
      return (
        <g>
          <path d={`M -16 ${top + 2} Q 6 ${top + 30} 24 -214`} fill="none" stroke={light} strokeWidth={7} />
          <path d={`M -16 ${top + 2} Q 6 ${top + 30} 24 -214`} fill="none" {...s} />
          <path d="M -27 -218 L 27 -218 L 26.5 -198 L -26.5 -198 Z" fill={P.gold} {...s} />
        </g>
      );
    case "kaftan": // boyar: long kaftan, fur collar, gold buttons, gold hem
      return (
        <g>
          <line x1={0} y1={top + 10} x2={0} y2={hem - 4} {...s} />
          {[-238, -220, -190, -160, -130].map((by) => (
            <circle key={by} cx={0} cy={by} r={4} fill={P.gold} stroke={INK} strokeWidth={2} />
          ))}
          {hemBand(P.gold)}
          <path d={`M -34 ${top + 4} Q 0 ${top + 22} 34 ${top + 4} Q 30 ${top - 8} 0 ${top - 6} Q -30 ${top - 8} -34 ${top + 4} Z`} fill="#6b4a2b" {...s} />
        </g>
      );
    case "cherkeska": // Cossack: cartridge rows (gazyri) on the chest + belt with a dagger
      return (
        <g>
          <path d={`M -10 ${top} L 0 ${top + 34} L 10 ${top}`} fill={light} {...s} />
          {[-1, 1].map((sd) =>
            [0, 1, 2, 3].map((i) => <rect key={`${sd}${i}`} x={sd > 0 ? 9 : -21} y={-250 + i * 8} width={12} height={5} rx={1.5} fill="#d9d2c0" stroke={INK} strokeWidth={1.5} />),
          )}
          {belt("#2a2a2a")}
          <path d="M -6 -202 L -2 -172 L 2 -202 Z" fill="#b8b8b8" stroke={INK} strokeWidth={2} />
        </g>
      );
    case "frockcoat": // Peter's noble: open coat over a gold waistcoat, lapels, jabot
      return (
        <g>
          <path d={`M -10 ${top + 4} L -10 -150 L 10 -150 L 10 ${top + 4} Z`} fill={P.gold} {...s} />
          <path d={`M -10 ${top + 4} L -22 ${top + 40} L -10 -206 Z M 10 ${top + 4} L 22 ${top + 40} L 10 -206 Z`} fill={dark} {...s} />
          <path d={`M -6 ${top} L 0 ${top + 14} L 6 ${top}`} fill="#fff" stroke={INK} strokeWidth={2} />
          {[-232, -214, -196].map((by) => (
            <circle key={by} cx={-16} cy={by} r={3} fill={P.gold} stroke={INK} strokeWidth={1.5} />
          ))}
        </g>
      );
    case "uniform": // 1812 soldier: white crossbelts, red collar, belt
      return (
        <g>
          <path d={`M -30 ${top + 10} L 22 -206 M 30 ${top + 10} L -22 -206`} stroke="#f4f1e8" strokeWidth={8} />
          <path d={`M -30 ${top + 10} L 22 -206 M 30 ${top + 10} L -22 -206`} stroke={INK} strokeWidth={1.2} fill="none" />
          <path d={`M -16 ${top} L 16 ${top} L 14 ${top + 10} L -14 ${top + 10} Z`} fill={P.crimson} {...s} />
          <circle cx={0} cy={-238} r={6} fill={P.gold} stroke={INK} strokeWidth={2} />
          {belt("#f4f1e8")}
        </g>
      );
    case "overalls": // worker: overalls bib + straps over a shirt
      return (
        <g>
          <path d="M -18 -246 L 18 -246 L 22 -138 L -22 -138 Z" fill="#3f5f8f" {...s} />
          <path d={`M -18 -246 L -24 ${top + 4} M 18 -246 L 24 ${top + 4}`} stroke="#3f5f8f" strokeWidth={6} />
          <rect x={-8} y={-236} width={16} height={12} rx={2} fill="#2f4a70" stroke={INK} strokeWidth={2} />
          <circle cx={-14} cy={-242} r={3} fill={P.gold} />
          <circle cx={14} cy={-242} r={3} fill={P.gold} />
        </g>
      );
    case "greatcoat": // Red Army: long coat, red chest tabs, belt with a shoulder strap
      return (
        <g>
          {[-246, -228, -210].map((by) => (
            <path key={by} d={`M -20 ${by} L -6 ${by + 6} M 20 ${by} L 6 ${by + 6}`} stroke={P.crimson} strokeWidth={5} />
          ))}
          <line x1={0} y1={top + 8} x2={0} y2={hem - 4} {...s} />
          {belt("#4a3220")}
          <path d={`M 30 ${top + 12} L -22 -206`} stroke="#4a3220" strokeWidth={5} />
        </g>
      );
    case "robe": // royal robe: ermine trim (white with black tails) and a jewelled clasp
      return (
        <g>
          <path d={`M -36 ${top + 14} Q 0 ${top + 40} 36 ${top + 14} L 36 ${top + 30} Q 0 ${top + 56} -36 ${top + 30} Z`} fill="#fbfbf6" {...s} />
          <path d={`M -10 ${top + 46} L -12 ${hem} L 12 ${hem} L 10 ${top + 46} Z`} fill="#fbfbf6" {...s} />
          {[
            [-22, top + 26],
            [0, top + 34],
            [22, top + 26],
            [0, -180],
            [0, -140],
            [0, -105],
          ].map(([dx, dy]) => (
            <path key={`${dx}${dy}`} d={`M ${dx} ${dy} l -2 6 l 4 0 Z`} fill={INK} />
          ))}
          <circle cx={0} cy={top + 22} r={6} fill={P.crimson} stroke={P.gold} strokeWidth={3} />
          {hemBand(P.gold, 5)}
        </g>
      );
    case "gown": // princess / empress: fitted bodice, flared skirt with gold trim, lace collar
      return (
        <g>
          <path d="M -26 -206 Q 0 -196 26 -206" fill="none" stroke={P.gold} strokeWidth={5} />
          <path d={`M -16 ${top} Q 0 ${top + 14} 16 ${top}`} fill="#fff" stroke={INK} strokeWidth={2.5} />
          <path d={`M -6 -196 L ${-flare + 10} ${hem - 4} M 6 -196 L ${flare - 10} ${hem - 4}`} stroke={dark} strokeWidth={3} opacity={0.6} />
          {hemBand(P.gold)}
          <circle cx={0} cy={top + 12} r={5} fill={P.royal} stroke={P.gold} strokeWidth={2.5} />
        </g>
      );
    case "jacket": // people of today: open jacket, lapels, shirt collar
      return (
        <g>
          <path d={`M -14 ${top} L 0 ${top + 34} L 14 ${top} Z`} fill="#fbfbf6" {...s} />
          <path d={`M -14 ${top} L -4 ${top + 44} L -10 ${top + 50} M 14 ${top} L 4 ${top + 44} L 10 ${top + 50}`} fill="none" stroke={dark} strokeWidth={4} />
          <line x1={0} y1={top + 34} x2={0} y2={hem - 4} stroke={dark} strokeWidth={3} />
        </g>
      );
    case "cassock": // monk / priest: long black robe, cross on a chain
      return (
        <g>
          <path d={`M -12 ${top + 2} Q 0 ${top + 46} 12 ${top + 2}`} fill="none" stroke={P.gold} strokeWidth={3} />
          <path d={`M 0 ${top + 46} L 0 ${top + 76} M -10 ${top + 56} L 10 ${top + 56}`} stroke={P.gold} strokeWidth={5} />
          {belt(dark)}
        </g>
      );
    case "gaulish": // Gaul: checked tunic, gold torc at the neck, red cloak pinned at the shoulder
      return (
        <g>
          {[-246, -226, -186, -166].map((by) => (
            <line key={by} x1={-30} y1={by} x2={30} y2={by} stroke={dark} strokeWidth={3} opacity={0.7} />
          ))}
          {[-14, 14].map((bx) => (
            <line key={bx} x1={bx} y1={top + 8} x2={bx} y2={hem - 6} stroke={dark} strokeWidth={3} opacity={0.7} />
          ))}
          {belt("#5a3b22")}
          <path d={`M -20 ${top - 2} Q 0 ${top + 12} 20 ${top - 2}`} fill="none" stroke={P.gold} strokeWidth={7} />
          <path d={`M 22 ${top + 6} L 40 ${top + 20} L 46 ${hem + 20} L 30 ${hem + 6} Z`} fill={P.crimson} {...s} />
          <circle cx={22} cy={top + 8} r={6} fill={P.gold} stroke={INK} strokeWidth={2} />
        </g>
      );
    case "toga": // Roman: white toga over the tunic with a purple border across the chest
      return (
        <g>
          <path d={`M -36 ${top + 8} L 6 ${top + 4} Q 30 -200 34 -150 L 36 ${hem} L -8 ${hem} Q -20 -190 -36 ${top + 30} Z`} fill="#fbfbf6" {...s} />
          <path d={`M -34 ${top + 10} Q -10 ${top + 60} 30 -150`} fill="none" stroke="#6a2a6a" strokeWidth={6} />
        </g>
      );
    case "legion": // legionary: iron bands over a red tunic, leather strips at the hem
      return (
        <g>
          <path d="M -30 -252 L 30 -252 L 27 -190 L -27 -190 Z" fill="#a7b0ba" {...s} />
          {[-238, -224, -210].map((by) => (
            <line key={by} x1={-29} y1={by} x2={29} y2={by} stroke={INK} strokeWidth={2.5} />
          ))}
          {[-24, -12, 0, 12, 24].map((bx) => (
            <rect key={bx} x={bx - 4} y={-176} width={8} height={30} fill="#6b4a2b" stroke={INK} strokeWidth={2} />
          ))}
        </g>
      );
    case "officer": // French officer: coat with a white front, gold buttons, gold epaulettes, red sash
      return (
        <g>
          <path d={`M -12 ${top + 4} L -12 -150 L 12 -150 L 12 ${top + 4} Z`} fill="#fbfbf6" {...s} />
          {[-236, -220, -204, -188].map((by) => (
            <circle key={by} cx={-18} cy={by} r={3.2} fill={P.gold} stroke={INK} strokeWidth={1.5} />
          ))}
          {[-1, 1].map((sd) => (
            <g key={sd}>
              <rect x={sd > 0 ? 22 : -42} y={top + 6} width={20} height={10} rx={4} fill={P.gold} stroke={INK} strokeWidth={2} />
              {[0, 1, 2, 3].map((i) => (
                <line key={i} x1={(sd > 0 ? 24 : -40) + i * 5} y1={top + 16} x2={(sd > 0 ? 24 : -40) + i * 5} y2={top + 26} stroke={P.goldDeep} strokeWidth={2.5} />
              ))}
            </g>
          ))}
          {belt(P.crimson)}
        </g>
      );
    case "armour": // plate armour under a royal-blue tabard with a gold fleur-de-lis
      return (
        <g>
          {/* a white coat = a Templar: white tabard with a red cross; otherwise the royal blue tabard with a gold lily */}
          <path d={`M -18 -244 L 18 -244 L 22 ${hem - 4} L -22 ${hem - 4} Z`} fill={light === "#f8f5ec" ? "#fbfbf6" : P.royal} {...s} />
          {light === "#f8f5ec" ? (
            <path d="M -4 -236 h 8 v 12 h 12 v 8 h -12 v 18 h -8 v -18 h -12 v -8 h 12 Z" fill={P.crimson} stroke={INK} strokeWidth={1.2} />
          ) : (
            <path d="M 0 -226 q -12 10 -4 24 q -10 -2 -10 8 h 28 q 0 -10 -10 -8 q 8 -14 -4 -24 Z" fill={P.gold} stroke={INK} strokeWidth={1.5} />
          )}
          {belt("#5a3b22")}
          <path d={`M -34 ${top + 4} Q -40 ${top + 26} -28 ${top + 34} L -20 ${top + 6} Z M 34 ${top + 4} Q 40 ${top + 26} 28 ${top + 34} L 20 ${top + 6} Z`} fill="#a7b0ba" {...s} />
        </g>
      );
    case "smock": // sans-culotte: short jacket open over a striped waistcoat, red sash
      return (
        <g>
          <path d={`M -12 ${top + 4} L -12 -150 L 12 -150 L 12 ${top + 4} Z`} fill="#fbfbf6" {...s} />
          {[-6, 0, 6].map((bx) => (
            <line key={bx} x1={bx} y1={top + 8} x2={bx} y2={-154} stroke={bx ? P.crimson : P.royal} strokeWidth={3} />
          ))}
          {belt(P.crimson)}
        </g>
      );
    // ---------------- 03 Israel
    case "kilt": // Egyptian / Philistine: white linen, broad collar of blue and gold, gold belt, pleated kilt
      return (
        <g>
          {[-20, -12, -4, 4, 12, 20].map((bx) => (
            <line key={bx} x1={bx} y1={-196} x2={bx * 1.25} y2={hem - 6} stroke={dark} strokeWidth={2.5} opacity={0.6} />
          ))}
          {belt(P.gold)}
          <path d={`M -30 ${top + 6} Q 0 ${top + 44} 30 ${top + 6}`} fill="none" stroke={P.royal} strokeWidth={8} />
          <path d={`M -32 ${top + 16} Q 0 ${top + 56} 32 ${top + 16}`} fill="none" stroke={P.gold} strokeWidth={6} />
        </g>
      );
    case "mantle": // ancient Levant: long robe with a mantle drawn across the chest, a fringed hem
      return (
        <g>
          <path d={`M -36 ${top + 10} L -12 ${top + 2} L 30 -190 L 34 -150 L 8 -150 Z`} fill={light} {...s} />
          <path d={`M -34 ${top + 12} L 26 -168`} stroke={dark} strokeWidth={4} />
          {hemBand(dark, 5)}
          {Array.from({ length: 9 }, (_, i) => -flare + 8 + i * ((2 * flare - 16) / 8)).map((fx) => (
            <line key={fx} x1={fx} y1={hem - 2} x2={fx} y2={hem + 10} stroke={INK} strokeWidth={2.5} />
          ))}
        </g>
      );
    case "fringed": // Assyrian / Babylonian / Persian court robe: rows of fringe and a gold hem
      return (
        <g>
          {[-200, -150, -100].map((by, i) => (
            <path key={by} d={`M ${-28 - i * 5} ${by} Q 0 ${by + 8} ${28 + i * 5} ${by}`} fill="none" stroke={P.gold} strokeWidth={5} />
          ))}
          {[-196, -146, -96].map((by, i) =>
            Array.from({ length: 7 }, (_, k) => -24 - i * 5 + k * ((48 + i * 10) / 6)).map((fx) => (
              <line key={`${by}${fx}`} x1={fx} y1={by + 4} x2={fx} y2={by + 14} stroke={dark} strokeWidth={2.5} />
            )),
          )}
          {hemBand(P.gold, 7)}
        </g>
      );
    case "tallit": // Jewish prayer shawl over the shoulders: white with dark stripes and fringes
      return (
        <g>
          {[-1, 1].map((sd) => (
            <g key={sd}>
              <path d={`M ${sd * 36} ${top + 12} L ${sd * 12} ${top + 4} L ${sd * 10} -146 L ${sd * 32} -146 Z`} fill="#fbfbf6" {...s} />
              {[-172, -162].map((by) => (
                <line key={by} x1={sd * 11} y1={by} x2={sd * 31} y2={by} stroke="#1f2a55" strokeWidth={4} />
              ))}
              {[0, 1, 2].map((k) => (
                <line key={k} x1={sd * (14 + k * 7)} y1={-146} x2={sd * (14 + k * 7)} y2={-130} stroke={INK} strokeWidth={2} />
              ))}
            </g>
          ))}
        </g>
      );
    case "aba": // long robe with an open dark cloak (bisht) edged in gold
      return (
        <g>
          {[-1, 1].map((sd) => (
            <path key={sd} d={`M ${sd * 36} ${top + 12} L ${sd * 16} ${top + 4} L ${sd * 14} ${hem - 2} L ${sd * flare} ${hem} Z`} fill="#4a3424" {...s} />
          ))}
          {[-1, 1].map((sd) => (
            <path key={`g${sd}`} d={`M ${sd * 16} ${top + 6} L ${sd * 14} ${hem - 4}`} stroke={P.gold} strokeWidth={3} />
          ))}
        </g>
      );
    case "thobe": // Palestinian farmer: long robe, short dark waistcoat, striped sash
      return (
        <g>
          {[-1, 1].map((sd) => (
            <path key={sd} d={`M ${sd * 36} ${top + 12} L ${sd * 14} ${top + 4} L ${sd * 14} -180 L ${sd * 27} -180 Z`} fill="#3a3a48" {...s} />
          ))}
          <path d="M -27 -214 L 27 -214 L 26.5 -198 L -26.5 -198 Z" fill={P.crimson} stroke={INK} strokeWidth={3} />
          <line x1={-26} y1={-206} x2={26} y2={-206} stroke={P.gold} strokeWidth={3} />
        </g>
      );
    case "tatreez": { // Palestinian woman's dress: dark thobe with red cross-stitch on the chest panel, sides and hem
      const stitch = (cx: number, cy: number, k: string) => (
        <path key={k} d={`M ${cx - 4} ${cy - 4} L ${cx + 4} ${cy + 4} M ${cx + 4} ${cy - 4} L ${cx - 4} ${cy + 4}`} stroke={P.crimson} strokeWidth={2.5} />
      );
      return (
        <g>
          <rect x={-18} y={top + 10} width={36} height={44} fill="#2a2a38" stroke={P.crimson} strokeWidth={3} />
          {[0, 1, 2].flatMap((r) => [0, 1, 2].map((q) => stitch(-10 + q * 10, top + 20 + r * 12, `c${r}${q}`)))}
          {[-1, 1].flatMap((sd) => [0, 1, 2, 3, 4].map((k) => stitch(sd * (24 + k * 4), -170 + k * 24, `s${sd}${k}`)))}
          {hemBand(P.crimson, 8)}
          {Array.from({ length: 9 }, (_, i) => -flare + 10 + i * ((2 * flare - 20) / 8)).map((fx) => stitch(fx, hem - 22, `h${fx}`))}
        </g>
      );
    }
    case "khaki": // British soldier / officer (WWI–1940s): khaki tunic, breast pockets, belt with a cross strap
      return (
        <g>
          {[-1, 1].map((sd) => (
            <rect key={sd} x={sd > 0 ? 6 : -24} y={top + 18} width={18} height={16} rx={2} fill={dark} stroke={INK} strokeWidth={2} />
          ))}
          {[-230, -214, -198, -182].map((by) => (
            <circle key={by} cx={0} cy={by} r={2.8} fill={P.gold} stroke={INK} strokeWidth={1.2} />
          ))}
          <path d={`M -30 ${top + 8} L 26 -206`} stroke="#6b4426" strokeWidth={6} />
          {belt("#6b4426")}
        </g>
      );
    case "fatigues": // Israeli soldier / guerrilla: olive shirt, open collar, two pockets, belt
      return (
        <g>
          <path d={`M -14 ${top} L 0 ${top + 26} L 14 ${top}`} fill="none" stroke={dark} strokeWidth={4} />
          {[-1, 1].map((sd) => (
            <rect key={sd} x={sd > 0 ? 6 : -24} y={top + 26} width={18} height={18} rx={2} fill={dark} stroke={INK} strokeWidth={2} />
          ))}
          <line x1={0} y1={top + 26} x2={0} y2={hem - 4} stroke={dark} strokeWidth={3} />
          {belt("#2e3020")}
        </g>
      );
    case "suit": // statesmen: dark jacket, white shirt, tie
      return (
        <g>
          <path d={`M -14 ${top} L 0 ${top + 40} L 14 ${top} Z`} fill="#fbfbf6" {...s} />
          <path d={`M -4 ${top + 4} L 4 ${top + 4} L 6 ${top + 34} L 0 ${top + 42} L -6 ${top + 34} Z`} fill={P.crimson} stroke={INK} strokeWidth={2} />
          <path d={`M -14 ${top} L -4 ${top + 48} L -10 ${top + 54} M 14 ${top} L 4 ${top + 48} L 10 ${top + 54}`} fill="none" stroke={dark} strokeWidth={4} />
          <line x1={0} y1={top + 44} x2={0} y2={hem - 4} stroke={dark} strokeWidth={3} />
        </g>
      );
    case "dhoti": // Indian man's white dhoti to the knees + a shawl (angavastram) over one shoulder
      return (
        <g>
          <path d={`M -34 ${top + 10} Q -4 ${top + 30} 26 -200 L 14 -196 Q -10 ${top + 40} -36 ${top + 26} Z`} fill={light} {...s} />
          <path d={`M -26 -200 Q 0 -190 26 -200`} fill="none" stroke={dark} strokeWidth={3} />
          <path d={`M -6 -196 Q -2 -160 -8 ${hem - 6}`} fill="none" stroke={dark} strokeWidth={3} />
        </g>
      );
    case "sari": { // sari: the long skirt with a border, and the pallu draped from the waist over the left shoulder
      const border = P.gold;
      return (
        <g>
          <path d={`M 28 -206 Q 0 -230 -24 ${top + 4} L -36 ${top + 18} L -30 ${top + 34} Q 4 -224 30 -180 Z`} fill={dark} {...s} />
          <path d={`M -24 ${top + 4} L -36 ${top + 18}`} stroke={border} strokeWidth={5} />
          <path d={`M 28 -206 Q 0 -230 -24 ${top + 4}`} fill="none" stroke={border} strokeWidth={4} />
          {hemBand(border, 8)}
        </g>
      );
    }
    case "jama": // Mughal / Rajput court robe: fitted bodice tied at the side, a long flared skirt, a patterned sash (patka)
      return (
        <g>
          <path d={`M -16 ${top + 2} Q 8 ${top + 24} 22 -208`} fill="none" {...s} />
          <circle cx={22} cy={-226} r={4} fill={P.gold} stroke={INK} strokeWidth={2} />
          <path d="M -27 -214 L 27 -214 L 26.5 -198 L -26.5 -198 Z" fill={P.gold} {...s} />
          <path d="M -4 -198 L -10 -140 L 4 -140 L 6 -198 Z" fill={P.gold} stroke={INK} strokeWidth={2.5} />
          {[0, 1].map((k) => (
            <line key={k} x1={-8 + k * 2} y1={-176 + k * 18} x2={4 + k * 1} y2={-176 + k * 18} stroke={P.crimson} strokeWidth={3} />
          ))}
          {hemBand(light, 6)}
        </g>
      );
    case "kurta": // kurta: a collarless tunic to the hips with a short buttoned placket
      return (
        <g>
          <path d={`M -8 ${top} Q 0 ${top + 6} 8 ${top}`} fill="none" {...s} />
          <line x1={0} y1={top + 2} x2={0} y2={top + 40} stroke={dark} strokeWidth={3} />
          {[0, 1, 2].map((k) => (
            <circle key={k} cx={0} cy={top + 12 + k * 12} r={2.6} fill={light} stroke={INK} strokeWidth={1.2} />
          ))}
        </g>
      );
    case "sherwani": // sherwani / achkan: a long buttoned coat with a band collar (statesmen of 1947)
      return (
        <g>
          <path d={`M -14 ${top} L -14 ${top + 8} L 14 ${top + 8} L 14 ${top}`} fill={dark} {...s} />
          <line x1={0} y1={top + 8} x2={0} y2={hem - 4} stroke={dark} strokeWidth={3} />
          {[-236, -220, -204, -188, -172, -156].map((by) => (
            <circle key={by} cx={0} cy={by} r={3} fill={P.gold} stroke={INK} strokeWidth={1.5} />
          ))}
          <path d={`M 10 ${top + 22} l 10 -4 l 2 8 Z`} fill={P.crimson} stroke={INK} strokeWidth={1.5} />
        </g>
      );
    case "sarafan": // village woman: sarafan over a white blouse, apron, embroidered hem
      return (
        <g>
          <path d={`M -20 ${top} L -12 ${top + 20} L 12 ${top + 20} L 20 ${top}`} fill="#fbfbf6" {...s} />
          <path d={`M -18 -200 L 18 -200 L 26 ${hem - 18} L -26 ${hem - 18} Z`} fill="#fbfbf6" {...s} />
          {hemBand(P.crimson)}
        </g>
      );
    case "kamishimo": // samurai: stiff winged shoulders (kataginu), white under-collar, dark sash, two swords, long hakama
      return (
        <g>
          <path d={`M -16 ${top + 2} L -70 ${top - 6} L -64 ${top + 14} L -26 ${top + 40} Z`} fill={light} {...s} />
          <path d={`M 16 ${top + 2} L 70 ${top - 6} L 64 ${top + 14} L 26 ${top + 40} Z`} fill={light} {...s} />
          <path d={`M -12 ${top + 2} L 0 ${top + 30} L 12 ${top + 2}`} fill="none" stroke="#f7f3ea" strokeWidth={6} />
          <path d={`M -12 ${top + 2} L 0 ${top + 30} L 12 ${top + 2}`} fill="none" {...s} />
          <path d="M -27 -214 L 27 -214 L 26.5 -200 L -26.5 -200 Z" fill={dark} {...s} />
          {[-24, -8, 8, 24].map((x) => (
            <line key={x} x1={x * 0.9} y1={-196} x2={x * 1.6} y2={hem - 8} stroke={dark} strokeWidth={2.5} opacity={0.7} />
          ))}
          <path d="M 18 -214 L -62 -168" stroke="#1f1a16" strokeWidth={7} />
          <path d="M 22 -204 L -48 -164" stroke="#3a2a1a" strokeWidth={6} />
          <path d="M 18 -214 L 34 -223" stroke="#f7f3ea" strokeWidth={6} />
          <path d="M 22 -204 L 36 -211" stroke="#f7f3ea" strokeWidth={5} />
        </g>
      );
    case "kimono": // kimono: wrapped collar (left over right), white under-collar, a wide obi
      return (
        <g>
          <path d={`M -14 ${top + 2} L 2 ${top + 26}`} fill="none" stroke="#f7f3ea" strokeWidth={6} />
          <path d={`M 16 ${top + 2} Q 4 ${top + 30} -24 -212`} fill="none" stroke={light} strokeWidth={7} />
          <path d={`M 16 ${top + 2} Q 4 ${top + 30} -24 -212`} fill="none" {...s} />
          <path d="M -28 -224 L 28 -224 L 27 -194 L -27 -194 Z" fill={P.gold} {...s} />
          <line x1={-26} y1={-209} x2={26} y2={-209} stroke={P.crimson} strokeWidth={3} />
          <line x1={-20} y1={-190} x2={-24} y2={hem - 6} stroke={dark} strokeWidth={3} opacity={0.6} />
        </g>
      );
    case "noragi": // farmer / fisherman: short wrapped jacket with a rope belt
      return (
        <g>
          <path d={`M 14 ${top + 2} Q 2 ${top + 26} -22 -210`} fill="none" {...s} />
          <path d="M -27 -214 L 27 -214" stroke="#c9a86a" strokeWidth={7} />
          {hemBand(dark, 5)}
        </g>
      );
    case "yoroi": // samurai armour: rows of laced lames, shoulder plates, a skirt of plates
      return (
        <g>
          {[-246, -232, -218].map((y) => (
            <line key={y} x1={-30} y1={y} x2={30} y2={y} stroke={P.crimson} strokeWidth={3} />
          ))}
          {[-196, -178, -160, -142, -124, -106].map((y) => (
            <line key={y} x1={-26 - (y + 196) * 0.12} y1={y} x2={26 + (y + 196) * 0.12} y2={y} stroke={P.crimson} strokeWidth={3} />
          ))}
          <path d="M -27 -210 L 27 -210 L 26.5 -198 L -26.5 -198 Z" fill={P.gold} {...s} />
          <path d={`M -34 ${top + 4} L -62 ${top + 10} L -58 ${top + 56} L -32 ${top + 48} Z`} fill={dark} {...s} />
          <path d={`M 34 ${top + 4} L 62 ${top + 10} L 58 ${top + 56} L 32 ${top + 48} Z`} fill={dark} {...s} />
          <line x1={0} y1={-198} x2={0} y2={hem - 4} {...s} />
        </g>
      );
    case "armourcn": // 08 China: lamellar armour — rows of small plates over the coat, a leather belt
      return (
        <g>
          {[-246, -232, -218, -190, -176, -162, -148, -134, -120, -106].map((yy, r) => (
            <path key={yy} d={`M ${-30 - (r > 3 ? (r - 3) * 2 : 0)} ${yy} ${Array.from({ length: 6 }, (_, k) => `L ${-30 + (k + 1) * 10 + (r > 3 ? (k + 1 - 3) * 0.7 : 0)} ${yy}`).join(" ")}`} fill="none" stroke={dark} strokeWidth={2.5} />
          ))}
          <path d="M -27 -214 L 27 -214 L 26.5 -202 L -26.5 -202 Z" fill="#5a3b22" {...s} />
          {hemBand(dark)}
        </g>
      );
    case "hanfu": // 08 China: long robe, crossed collar (left panel over right, edged in the light shade), a wide sash
      // with hanging ends, a deep hem band
      return (
        <g>
          <path d={`M -18 ${top} L 14 ${top + 60} M 18 ${top} L 4 ${top + 26}`} fill="none" stroke={light} strokeWidth={9} />
          <path d={`M -18 ${top} L 14 ${top + 60} M 18 ${top} L 4 ${top + 26}`} fill="none" {...s} />
          <path d="M -28 -218 L 28 -218 L 27 -200 L -27 -200 Z" fill={light} {...s} />
          <path d="M 6 -200 L 2 -150 M 14 -200 L 16 -152" fill="none" stroke={light} strokeWidth={7} />
          <path d="M 6 -200 L 2 -150 M 14 -200 L 16 -152" fill="none" stroke={INK} strokeWidth={2} />
          {hemBand(dark, 12)}
        </g>
      );
    case "kariginu": // court robe: round collar, a belt, long and loose
      return (
        <g>
          <path d={`M -16 ${top} Q 0 ${top + 18} 16 ${top}`} fill="none" stroke="#f7f3ea" strokeWidth={6} />
          <path d={`M -16 ${top} Q 0 ${top + 18} 16 ${top}`} fill="none" {...s} />
          <path d="M -27 -214 L 27 -214 L 26.5 -204 L -26.5 -204 Z" fill={dark} {...s} />
          {hemBand(light, 6)}
        </g>
      );
    default:
      return null;
  }
};

export const Person: React.FC<PersonProps> = ({
  skin,
  x,
  y,
  scale = 1,
  hat = "none",
  coat = "#7d6b56",
  legs,
  beard = null,
  hair = "#4a3222",
  dress = false,
  mood = "calm",
  leftArm = 18,
  rightArm = 18,
  facing = 1,
  outfit,
  moustache,
  hatColor,
  glasses,
}) => {
  const longHair = dress && hat !== "headscarf";
  const bigWig = hat === "wig" || hat === "periwig";
  const L = hand(-1, leftArm);
  const R = hand(1, rightArm);
  const brow =
    mood === "angry" ? ["M -32 -350 L -10 -342", "M 32 -350 L 10 -342"] : mood === "scared" ? ["M -32 -350 Q -20 -358 -8 -352", "M 8 -352 Q 20 -358 32 -350"] : null;
  const mouth =
    mood === "happy" ? <path d="M -12 -308 Q 0 -298 12 -308" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" /> :
    mood === "scared" ? <ellipse cx={0} cy={-305} rx={6} ry={8} fill={P.crimsonDeep} stroke={INK} strokeWidth={2.5} /> :
    mood === "angry" ? <path d="M -10 -302 Q 0 -308 10 -302" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" /> :
    <line x1={-8} y1={-305} x2={8} y2={-305} stroke={INK} strokeWidth={3.5} strokeLinecap="round" />;
  // garment shape: shoulders, fitted waist, flared hem (never a plain box — user, 2026-11-18)
  const role = outfit ?? outfitFor(hat, dress);
  const long = role === "gown" || role === "sarafan" || role === "cassock" || role === "fringed" || role === "aba" || role === "thobe" || role === "tatreez" || role === "sari" || role === "jama" || role === "kamishimo" || role === "kimono" || role === "kariginu" || role === "hanfu";
  const hip = role === "jacket" || role === "suit" || role === "khaki" || role === "fatigues";
  const knee = role === "kaftan" || role === "robe" || role === "greatcoat" || role === "officer" || role === "mantle" || role === "tallit" || role === "dhoti" || role === "sherwani" || role === "noragi" || role === "yoroi" || role === "armourcn";
  const hem = long ? -40 : knee ? -88 : hip ? -150 : -138;
  const flare = role === "gown" ? 60 : role === "sarafan" || role === "tatreez" || role === "sari" || role === "jama" ? 50 : role === "cassock" || role === "fringed" || role === "aba" || role === "thobe" ? 44 : hip ? 30 : knee ? 40 : 33;
  const top = NECK - 4;
  const garment = `M -18 ${top} Q -36 ${top} -36 ${top + 16} L -26 -206 L ${-flare} ${hem} Q 0 ${hem + 8} ${flare} ${hem} L 26 -206 L 36 ${top + 16} Q 36 ${top} 18 ${top} Z`;
  const dark = shade(coat, -0.28);
  const light = shade(coat, 0.35);
  const legTop = Math.max(hem - 6, HIP);
  const trouserEnd = Math.min(hem + 34, -40);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`} strokeLinecap="round" strokeLinejoin="round">
      {/* long hair falls behind the shoulders */}
      {longHair && (
        <path d={`M -60 ${HY - 10} Q -76 ${HY + 70} -50 ${HY + 112} L 50 ${HY + 112} Q 76 ${HY + 70} 60 ${HY - 10} Z`} fill={hair} stroke={INK} strokeWidth={3.5} />
      )}
      {/* legs (start under the hem) */}
      <g stroke={INK} strokeWidth={5}>
        <line x1={-10} y1={legTop} x2={-20} y2={-5} />
        <line x1={10} y1={legTop} x2={20} y2={-5} />
      </g>
      {!long && (
        <path
          d={`M -24 ${hem - 4} L -27 ${trouserEnd} L -12 ${trouserEnd} L -4 ${hem - 4} Z M 24 ${hem - 4} L 27 ${trouserEnd} L 12 ${trouserEnd} L 4 ${hem - 4} Z`}
          fill={legs ?? (role === "dhoti" ? coat : shade(coat, -0.45))}
          stroke={INK}
          strokeWidth={3.5}
        />
      )}
      <line x1={-20} y1={-5} x2={-36} y2={-2} stroke={INK} strokeWidth={6} />
      <line x1={20} y1={-5} x2={36} y2={-2} stroke={INK} strokeWidth={6} />
      {/* arms behind the garment */}
      <line x1={-SH_X + 4} y1={SH_Y} x2={L.x} y2={L.y} stroke={INK} strokeWidth={5} />
      <Fingers x={L.x} y={L.y} side={-1} a={L.a} />
      <line x1={SH_X - 4} y1={SH_Y} x2={R.x} y2={R.y} stroke={INK} strokeWidth={5} />
      <Fingers x={R.x} y={R.y} side={1} a={R.a} />
      {/* the garment and what makes it this person's */}
      <path d={garment} fill={coat} stroke={INK} strokeWidth={4} />
      <Details role={role} top={top} hem={hem} flare={flare} dark={dark} light={light} />
      {/* head */}
      <circle cx={0} cy={HY} r={HR} fill={skin ?? (hat === "feather" ? "#c98d5e" : SKIN)} stroke={INK} strokeWidth={4} />
      {/* Gauls: long hair to the shoulders; Louis XIV: a big wig of curls */}
      {(hat === "gaul" || hat === "wig" || hat === "periwig") && (
        <path
          d={`M -60 ${HY - 6} Q -66 ${HY - 70} 0 ${HY - (bigWig ? 80 : 66)} Q 66 ${HY - 70} 60 ${HY - 6} Q 76 ${HY + 40} ${bigWig ? 66 : 54} ${HY + (bigWig ? 104 : 70)} L 40 ${HY + 30} Q 40 ${HY - 30} 0 ${HY - 40} Q -40 ${HY - 30} -40 ${HY + 30} L ${bigWig ? -66 : -54} ${HY + (bigWig ? 104 : 70)} Q -76 ${HY + 40} -60 ${HY - 6} Z`}
          fill={hair}
          stroke={INK}
          strokeWidth={3.5}
        />
      )}
      {bigWig &&
        [-1, 1].map((sd) =>
          [0, 1, 2, 3, 4].map((i) => <circle key={`${sd}${i}`} cx={sd * (58 + (i % 2) * 6)} cy={HY - 10 + i * 24} r={15} fill={hair} stroke={INK} strokeWidth={3} />),
        )}
      {hat === "laurel" && <path d={`M -54 ${HY - 14} Q -48 ${HY - 62} 0 ${HY - 58} Q 48 ${HY - 62} 54 ${HY - 14} Q 30 ${HY - 38} -54 ${HY - 14} Z`} fill={hair} stroke={INK} strokeWidth={3.5} />}
      {(hat === "none" || hat === "headband" || hat === "kippah" || hat === "diadem" || hat === "feathers" || (longHair && hat === "crown")) && <path d={`M -56 ${HY - 12} Q -50 ${HY - 66} 0 ${HY - 60} Q 50 ${HY - 66} 56 ${HY - 12} Q 30 ${HY - 40} -56 ${HY - 12} Z`} fill={hair} stroke={INK} strokeWidth={3.5} />}
      {[-20, 20].map((ex) => (
        <g key={ex}>
          <ellipse cx={ex} cy={-336} rx={6} ry={7.5} fill={INK} />
          <circle cx={ex + 2} cy={-339} r={1.8} fill="#fff" />
        </g>
      ))}
      {brow?.map((d) => <path key={d} d={d} fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />)}
      {beard ? (
        <path d={`M -44 ${HY + 8} Q -44 ${HY + 82} 0 ${HY + 92} Q 44 ${HY + 82} 44 ${HY + 8} Q 22 ${HY + 30} 0 ${HY + 30} Q -22 ${HY + 30} -44 ${HY + 8} Z`} fill={beard} stroke={INK} strokeWidth={3.5} />
      ) : (
        mouth
      )}
      {moustache && !beard && (
        <path
          d={`M -4 -318 Q -24 -322 -36 ${hat === "gaul" ? -290 : -306} Q -22 -312 -2 -310 Z M 4 -318 Q 24 -322 36 ${hat === "gaul" ? -290 : -306} Q 22 -312 2 -310 Z`}
          fill={moustache}
          stroke={INK}
          strokeWidth={2.5}
        />
      )}
      {glasses && (
        <g fill="none" stroke={INK} strokeWidth={3}>
          <circle cx={-20} cy={-336} r={14} />
          <circle cx={20} cy={-336} r={14} />
          <line x1={-6} y1={-338} x2={6} y2={-338} />
        </g>
      )}
      <HatShape hat={hat} hc={hatColor} />
    </g>
  );
};
