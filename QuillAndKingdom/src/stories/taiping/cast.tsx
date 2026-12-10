// 10 Taiping — the cast in the new "Bean" style (src/kit/Bean.tsx), user 2026-12-09: "draw the character sheet and
// lets try new characters as in above images". One object per character so the film reuses the exact same looks.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Bean, BeanProps } from "../../kit/Bean";
import { Host } from "../../branding/HostV4";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";

type Look = Omit<BeanProps, "x" | "y">;

export const CAST: Record<string, Look & { name: string; role: string }> = {
  // ---- the Heavenly Kingdom ----
  hongYoung: { name: "Hong Xiuquan", role: "village teacher · 1836", outfit: "gown", coat: "#6f86b8", trim: "#e9dcc0", hair: "queue", mood: "worried", holdR: "tracts", rightArm: 40 },
  hongKing: { name: "Hong Xiuquan", role: "the Heavenly King", outfit: "dragon", coat: "#f4bb2c", hat: "crown", hair: "long", beard: "goatee", mood: "stern", holdR: "sword", rightArm: 30, holdL: "seal", leftArm: 40 },
  feng: { name: "Feng Yunshan", role: "South King · the organizer", outfit: "king", coat: P.royal, badge: "南", hat: "kingwrap", hatColor: P.royal, hair: "long", mood: "calm", holdR: "book", rightArm: 40 },
  yang: { name: "Yang Xiuqing", role: "East King · voice of God", outfit: "king", coat: "#2f9a57", badge: "東", hat: "kingwrap", hatColor: "#2f9a57", hair: "long", beard: "moustache", mood: "smug", rightArm: 120 },
  xiao: { name: "Xiao Chaogui", role: "West King", outfit: "king", coat: "#d0603e", badge: "西", hat: "kingwrap", hatColor: "#d0603e", hair: "long", mood: "calm" },
  wei: { name: "Wei Changhui", role: "North King", outfit: "king", coat: "#6b3f95", badge: "北", hat: "kingwrap", hatColor: "#6b3f95", hair: "long", beard: "droopy", mood: "sly", holdR: "sword", rightArm: 25 },
  shi: { name: "Shi Dakai", role: "Wing King · the general", outfit: "armour", coat: "#2c8f95", trim: P.gold, hat: "helmet", hatColor: P.crimson, hair: "long", mood: "stern", holdR: "sword", rightArm: 30 },
  rengan: { name: "Hong Rengan", role: "Shield King · the reformer", outfit: "king", coat: "#2b6aa8", badge: "干", hat: "kingwrap", hatColor: "#2b6aa8", hair: "long", mood: "happy", holdR: "scroll", rightArm: 45 },
  li: { name: "Li Xiucheng", role: "Loyal King", outfit: "king", coat: "#b8322b", badge: "忠", hat: "kingwrap", hatColor: "#b8322b", hair: "long", beard: "moustache", mood: "worried", holdR: "flag", rightArm: 25 },
  chen: { name: "Chen Yucheng", role: "Heroic King", outfit: "armour", coat: "#9a7a34", trim: P.crimson, hat: "helmet", hatColor: P.gold, hair: "long", mood: "angry", holdR: "spear", rightArm: 25 },
  tpSoldier: { name: "Taiping soldier", role: "a \"Long-Hair\"", outfit: "tpsoldier", coat: "#f3b82c", trim: P.crimson, hat: "redwrap", hair: "long", mood: "angry", holdR: "spear", rightArm: 25 },
  tpWoman: { name: "Taiping woman", role: "women's brigade soldier", outfit: "tpsoldier", coat: "#f3b82c", trim: P.crimson, hair: "bun", hairColor: "#231c18", mood: "stern", holdR: "spear", rightArm: 25 },
  tianguifu: { name: "Hong Tianguifu", role: "the boy king · 1864", outfit: "dragon", coat: "#f4bb2c", hat: "crown", hair: "long", mood: "worried", scale: 0.84 },
  vision: { name: "The Heavenly Father", role: "Hong's vision · 1837", ghost: "#f2c14e" },
  // ---- the Qing side ----
  zeng: { name: "Zeng Guofan", role: "the scholar general", outfit: "official", coat: "#1f2d5c", hat: "official", beard: "long", beardColor: "#4d4843", hair: "queue", mood: "stern", holdR: "brush", rightArm: 50 },
  guoquan: { name: "Zeng Guoquan", role: "his brother · the siege", outfit: "armour", coat: "#2f4a7a", trim: P.crimson, hat: "official", beard: "moustache", hair: "queue", mood: "angry", holdR: "sword", rightArm: 30 },
  lihz: { name: "Li Hongzhang", role: "Huai Army", outfit: "official", coat: "#4a2f63", hat: "official", hatColor: "#2b5fb0", beard: "droopy", hair: "queue", mood: "sly" },
  xiangSoldier: { name: "Xiang brave", role: "Zeng's Hunan army", outfit: "xiang", coat: "#2f63b0", trim: P.crimson, hat: "rattan", hair: "queue", mood: "stern", holdR: "spear", rightArm: 25 },
  qingSoldier: { name: "Qing soldier", role: "Green Standard Army", outfit: "qsoldier", coat: "#c2483a", trim: "#1f2d5c", hat: "rattan", hair: "queue", mood: "worried", holdR: "musket", rightArm: 20 },
  sengge: { name: "Sengge Rinchen", role: "Mongol cavalry", outfit: "deel", coat: "#3a6fb0", trim: P.gold, hat: "fur", hatColor: "#c43a2e", beard: "moustache", mood: "stern", holdR: "sword", rightArm: 30 },
  // ---- foreigners and common people ----
  ward: { name: "Frederick T. Ward", role: "American adventurer", outfit: "frock", coat: "#1f2536", trim: P.crimson, hair: "western", hairColor: "#2a201a", mood: "smug", holdR: "cane", rightArm: 30 },
  gordon: { name: "Charles Gordon", role: "Royal Engineers", outfit: "patrol", coat: "#1f2a4a", hat: "forage", beard: "moustache", beardColor: "#8a5a32", mood: "calm", holdR: "cane", rightArm: 30 },
  eva: { name: "E-V Army soldier", role: "Ever-Victorious Army", outfit: "eva", coat: "#2e5a44", hat: "greenwrap", hair: "queue", mood: "stern", holdR: "musket", rightArm: 20 },
  liangFa: { name: "Liang Fa", role: "Chinese evangelist", outfit: "gown", coat: "#55525e", trim: "#e9dcc0", hat: "skullcap", hair: "queue", mood: "happy", holdR: "tracts", rightArm: 50 },
  stevens: { name: "Edwin Stevens", role: "American missionary", outfit: "frock", coat: "#24212a", trim: "#24212a", hair: "western", hairColor: "#8a5a32", mood: "calm", holdR: "book", rightArm: 40 },
  roberts: { name: "Issachar Roberts", role: "Baptist missionary", outfit: "frock", coat: "#2b2830", trim: "#24212a", hair: "western", hairColor: "#6a5440", beard: "full", beardColor: "#6a5440", mood: "worried", holdR: "book", rightArm: 40 },
  hakkaWoman: { name: "Hakka woman", role: "unbound feet, field work", outfit: "jacketW", coat: "#2f4f8f", trim: "#7fb3e0", hat: "hakka", hair: "bun", mood: "happy" },
  farmer: { name: "Hakka farmer", role: "Hong's village", outfit: "peasant", coat: "#5b6f93", trim: "#3a2a1c", hair: "queue", mood: "worried" },
};

const Label: React.FC<{ x: number; y: number; name: string; role: string }> = ({ x, y, name, role }) => (
  <g>
    <text x={x} y={y} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={23} fill={P.ink}>
      {name}
    </text>
    <text x={x} y={y + 25} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={18} fill="#6b5536">
      {role}
    </text>
  </g>
);

const Sheet: React.FC<{ title: string; rows: string[][]; scale?: number }> = ({ title, rows, scale = 0.6 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, #fbf1d8 0%, ${P.parch} 60%, ${P.parchDeep} 120%)` }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <text x={960} y={62} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={P.ink}>
        {title}
      </text>
      {rows.map((row, r) =>
        row.map((k, i) => {
          const c = CAST[k];
          const step = 1920 / row.length;
          const x = step * (i + 0.5);
          const y = r === 0 ? 470 : 935;
          const { name, role, scale: s = 1, ...look } = c;
          return (
            <g key={k}>
              <ellipse cx={x} cy={y} rx={70} ry={10} fill="#000" opacity={0.12} />
              <Bean x={x} y={y} scale={scale * s} {...look} />
              <Label x={x} y={y + 40} name={name} role={role} />
            </g>
          );
        }),
      )}
    </svg>
  </AbsoluteFill>
);

export const TaipingCastA: React.FC = () => (
  <Sheet
    title="10 TAIPING — THE HEAVENLY KINGDOM"
    rows={[
      ["hongYoung", "hongKing", "feng", "yang", "xiao", "wei", "shi"],
      ["rengan", "li", "chen", "tpSoldier", "tpWoman", "tianguifu", "vision"],
    ]}
  />
);

export const TaipingCastB: React.FC = () => (
  <Sheet
    title="10 TAIPING — THE QING, THE FOREIGNERS, THE PEOPLE"
    rows={[
      ["zeng", "guoquan", "lihz", "xiangSoldier", "qingSoldier", "sengge", "eva"],
      ["ward", "gordon", "liangFa", "stevens", "roberts", "hakkaWoman", "farmer"],
    ]}
  />
);

// close-ups: the two mirror leads, the East King, a soldier — and the host beside them to judge the mix of styles
export const TaipingCastClose: React.FC = () => {
  const keys = ["hongYoung", "hongKing", "yang", "zeng", "gordon"];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, #fbf1d8 0%, ${P.parch} 60%, ${P.parchDeep} 120%)` }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {keys.map((k, i) => {
          const { name, role, scale: s = 1, ...look } = CAST[k];
          const x = 210 + i * 330;
          return (
            <g key={k}>
              <Bean x={x} y={930} scale={1.5 * s} {...look} />
              <Label x={x} y={975} name={name} role={role} />
            </g>
          );
        })}
        <Host x={1790} y={930} scale={0.62} mood="smug" />
        <Label x={1790} y={975} name="Host (v4)" role="for scale + style mix" />
      </svg>
    </AbsoluteFill>
  );
};
