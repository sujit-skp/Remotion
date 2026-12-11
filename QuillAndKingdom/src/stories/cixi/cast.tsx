// 12 Cixi — the cast in the Bean style (src/kit/Bean.tsx, as 10 Taiping / 11 Manchukuo). One object per character so
// every part reuses exactly the same looks. Court women wear the Manchu winged headdress (hat "manchu") over visible hair.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Bean, BeanProps } from "../../kit/Bean";
import { Host } from "../../branding/HostV4";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";

type Look = Omit<BeanProps, "x" | "y">;
const LADY = { outfit: "manchu" as const, hat: "manchu" as const, hair: "bun" as const, hairColor: "#1f1a17" };
const COURT = { outfit: "official" as const, hat: "official" as const, hair: "queue" as const };
const EMPEROR = { outfit: "dragon" as const, coat: "#f4bb2c", hat: "official" as const, hatColor: P.gold, hair: "queue" as const };

export const CAST: Record<string, Look & { name: string; role: string }> = {
  // ---- Cixi through her life ----
  lan: { name: "Noble Lady Lan", role: "sixth rank · 1852", ...LADY, coat: "#7fb6d8", trim: "#2a55b8", hatColor: "#e0567a", mood: "calm", leftArm: 30 },
  yi: { name: "Noble Consort Yi", role: "the heir's mother · 1856–61", ...LADY, coat: "#c45a9a", trim: P.gold, hatColor: "#f2c41f", mood: "smug", holdR: "brush", rightArm: 50 },
  cixi: { name: "Empress Dowager Cixi", role: "regent · 1861–1889", ...LADY, coat: "#f2c41f", trim: "#2a55b8", hatColor: P.crimson, mood: "stern", holdR: "scroll", rightArm: 40 },
  cixiOld: { name: "Cixi", role: "\"the Old Buddha\" · 1900s", ...LADY, coat: "#f2c41f", trim: "#7a2a6a", hatColor: "#e0567a", hairColor: "#3a3430", mood: "smug", leftArm: 40 },
  cixiFlight: { name: "Cixi in disguise", role: "the flight west · 1900", outfit: "jacketW", coat: "#3f5f8a", trim: "#2a3a5a", hair: "bun", hairColor: "#3a3430", mood: "worried", leftArm: 30 },
  cian: { name: "Empress Dowager Ci'an", role: "co-regent · 1861–1881", ...LADY, coat: "#5fae7a", trim: P.gold, hatColor: "#f7a8c0", mood: "calm", holdL: "seal", leftArm: 40 },
  // ---- emperors ----
  xianfeng: { name: "Xianfeng Emperor", role: "r. 1850–1861", ...EMPEROR, beard: "moustache", beardColor: "#2a2420", mood: "worried", leftArm: 20 },
  tongzhiChild: { name: "Tongzhi Emperor", role: "aged five · 1861", ...EMPEROR, mood: "calm", scale: 0.62 },
  tongzhi: { name: "Tongzhi Emperor", role: "personal rule · 1873", ...EMPEROR, mood: "angry", leftArm: 30 },
  guangxuChild: { name: "Guangxu Emperor", role: "aged three · 1875", ...EMPEROR, mood: "worried", scale: 0.58 },
  guangxu: { name: "Guangxu Emperor", role: "r. 1875–1908", ...EMPEROR, mood: "worried", holdR: "book", rightArm: 45 },
  puyiChild: { name: "Puyi", role: "aged two · 1908", ...EMPEROR, mood: "surprised", scale: 0.5 },
  // ---- princes, regents, officials ----
  gong: { name: "Prince Gong", role: "the emperor's brother", ...COURT, coat: "#2a3a6a", hatColor: P.crimson, mood: "smug", holdR: "papers", rightArm: 40 },
  chun: { name: "Prince Chun", role: "Guangxu's father", ...COURT, coat: "#3a5a4a", hatColor: P.crimson, beard: "moustache", mood: "calm", leftArm: 30 },
  sushun: { name: "Sushun", role: "chief of the eight regents", ...COURT, coat: "#3a2a4a", hatColor: "#2a55b8", beard: "droopy", beardColor: "#3a3430", mood: "sly", holdR: "scroll", rightArm: 40 },
  regent: { name: "Zaiyuan / Duanhua", role: "regent princes", ...COURT, coat: "#4a3a2a", hatColor: "#2a55b8", beard: "moustache", mood: "angry", leftArm: 30 },
  minister: { name: "Grand councillor", role: "kneels to report", ...COURT, coat: "#1f2d5c", hatColor: P.crimson, beard: "goatee", beardColor: "#6a6460", mood: "stern", holdR: "papers", rightArm: 40 },
  liHongzhang: { name: "Li Hongzhang", role: "Han general and statesman", ...COURT, coat: "#2c3a5a", hatColor: P.crimson, beard: "goatee", beardColor: "#9a948a", mood: "stern", holdR: "papers", rightArm: 40 },
  ronglu: { name: "Ronglu", role: "Cixi's general", ...COURT, coat: "#5a1e1e", hatColor: P.crimson, beard: "moustache", mood: "stern", holdR: "sword", rightArm: 20 },
  yuan: { name: "Yuan Shikai", role: "New Army commander · 1898", outfit: "uniform", coat: "#3a4a6a", trim: P.gold, hat: "official", hatColor: P.crimson, hair: "queue", beard: "moustache", mood: "sly", leftArm: 20 },
  eunuch: { name: "Palace eunuch", role: "the Inner Court", outfit: "gown", coat: "#2f4f7a", trim: P.crimson, hat: "official", hatColor: "#5a7ab0", hair: "queue", mood: "sly", leftArm: 30 },
  liLianying: { name: "Li Lianying", role: "chief eunuch", outfit: "gown", coat: "#5a2a6a", trim: P.gold, hat: "official", hatColor: P.crimson, hair: "queue", mood: "smug", leftArm: 30 },
  doctor: { name: "Court physician", role: "the imperial pharmacy", outfit: "gown", coat: "#4a6a5a", trim: "#2a3a2a", hat: "skullcap", hair: "queue", beard: "long", beardColor: "#cfc8bc", mood: "worried", holdR: "book", rightArm: 40 },
  // ---- other women of the court ----
  zhenfei: { name: "Pearl Consort", role: "Guangxu's favourite", ...LADY, coat: "#e86a7a", trim: P.gold, hatColor: "#fbfaf6", mood: "happy", leftArm: 30 },
  alute: { name: "Lady Alute", role: "Tongzhi's empress", ...LADY, coat: "#8a6ab0", trim: P.gold, hatColor: "#f2c41f", mood: "calm", leftArm: 30 },
  maid: { name: "Palace maid", role: "a sixth-rank allowance: four", outfit: "jacketW", coat: "#7aa88a", trim: "#f2c41f", hair: "bun", mood: "calm", leftArm: 20 },
  // ---- reformers ----
  kang: { name: "Kang Youwei", role: "reformer · 1898", outfit: "gown", coat: "#4a4a7a", trim: P.crimson, hat: "skullcap", hair: "queue", beard: "moustache", mood: "happy", holdR: "book", rightArm: 50 },
  liang: { name: "Liang Qichao", role: "his disciple", outfit: "gown", coat: "#5a8a9a", trim: P.crimson, hat: "skullcap", hair: "queue", mood: "happy", holdR: "papers", rightArm: 40 },
  tan: { name: "Tan Sitong", role: "one of the Six Gentlemen", outfit: "gown", coat: "#3a6a4a", trim: P.crimson, hat: "skullcap", hair: "queue", mood: "stern", holdR: "scroll", rightArm: 40 },
  // ---- soldiers ----
  guard: { name: "Banner guard", role: "the palace guard", outfit: "qsoldier", coat: "#f2c41f", trim: P.crimson, hat: "rattan", hair: "queue", mood: "stern", holdR: "spear", rightArm: 15 },
  boxer: { name: "Boxer", role: "\"Righteous and Harmonious Fists\"", outfit: "peasant", coat: "#4f6a8a", trim: P.crimson, hat: "redwrap", hair: "queue", mood: "angry", holdR: "sword", rightArm: 120 },
  allied: { name: "Allied soldier", role: "Eight-Nation relief force · 1900", outfit: "uniform", coat: "#2a3a5a", trim: P.gold, hat: "forage", hatColor: "#2a3a5a", beard: "moustache", beardColor: "#6a4a2a", mood: "stern", holdR: "rifle", rightArm: 12 },
  redcoat: { name: "British soldier", role: "1860", outfit: "uniform", coat: "#c0392b", trim: P.gold, hat: "forage", hatColor: "#1f2433", mood: "stern", holdR: "musket", rightArm: 15 },
  elgin: { name: "Lord Elgin", role: "British envoy · 1860", outfit: "frock", coat: "#2a2a3a", trim: "#7a2a2a", hair: "western", hairColor: "#9a948a", beard: "full", beardColor: "#9a948a", mood: "stern", holdR: "papers", rightArm: 40 },
  // ---- the West and the camera ----
  carl: { name: "Katharine Carl", role: "American painter · 1903", outfit: "dress", coat: "#4a6ab0", trim: P.crimson, hair: "bun", hairColor: "#8a5a32", mood: "happy", holdR: "brush", rightArm: 70 },
  conger: { name: "Sarah Conger", role: "the US minister's wife", outfit: "dress", coat: "#7a3a5a", trim: "#f2c41f", hair: "bun", hairColor: "#9a948a", mood: "happy", leftArm: 30 },
  yuXunling: { name: "Yu Xunling", role: "court photographer", outfit: "suit", coat: "#3a3a46", trim: P.crimson, hair: "queue", mood: "happy", leftArm: 40 },
  // ---- 2008 and 1928 ----
  scientist: { name: "Forensic scientist", role: "Beijing · 2008", outfit: "labcoat", coat: "#f2f3ef", trim: "#4a7ab0", hair: "western", glasses: true, mood: "stern", holdR: "clipboard", rightArm: 45 },
  scientist2: { name: "Nuclear physicist", role: "Beijing · 2008", outfit: "labcoat", coat: "#f2f3ef", trim: "#3a9a7a", hair: "bob", mood: "surprised", holdR: "papers", rightArm: 40 },
  sun: { name: "Sun Dianying", role: "army commander · 1928", outfit: "uniform", coat: "#4a5a6a", trim: "#2a55b8", hat: "peaked", hatColor: "#4a5a6a", hatBand: "#2a55b8", hatStar: "#fbfaf6", beard: "moustache", mood: "sly", holdR: "papers", rightArm: 40 },
  looter: { name: "Soldier", role: "the Eastern Qing Tombs · 1928", outfit: "uniform", coat: "#5a6a7a", trim: "#2a55b8", hat: "fieldcap", hatColor: "#5a6a7a", hatStar: "#fbfaf6", mood: "sly", holdR: "pickaxe", rightArm: 120 },
};

const Label: React.FC<{ x: number; y: number; name: string; role: string; fs?: number }> = ({ x, y, name, role, fs = 22 }) => (
  <g>
    <text x={x} y={y} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={fs} fill={P.ink}>
      {name}
    </text>
    <text x={x} y={y + 25} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={fs - 5} fill="#6b5536">
      {role}
    </text>
  </g>
);

const BG = `radial-gradient(ellipse at 50% 40%, #fbf1d8 0%, ${P.parch} 60%, ${P.parchDeep} 120%)`;

const Sheet: React.FC<{ title: string; rows: string[][]; scale?: number }> = ({ title, rows, scale = 0.6 }) => (
  <AbsoluteFill style={{ background: BG }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <text x={960} y={58} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={P.ink}>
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
              <Label x={x} y={y + 40} name={name} role={role} fs={row.length > 7 ? 18 : 22} />
            </g>
          );
        }),
      )}
    </svg>
  </AbsoluteFill>
);

export const CxCastA: React.FC = () => (
  <Sheet
    title="12 CIXI — THE EMPRESS DOWAGER AND THE COURT"
    rows={[
      ["lan", "yi", "cixi", "cixiOld", "cixiFlight", "cian", "zhenfei", "alute", "maid"],
      ["xianfeng", "tongzhiChild", "tongzhi", "guangxuChild", "guangxu", "puyiChild", "gong", "chun", "sushun"],
    ]}
  />
);

export const CxCastB: React.FC = () => (
  <Sheet
    title="12 CIXI — OFFICIALS, REFORMERS, SOLDIERS, THE WEST, 1928 + 2008"
    rows={[
      ["regent", "minister", "liHongzhang", "ronglu", "yuan", "eunuch", "liLianying", "doctor", "kang", "liang"],
      ["tan", "guard", "boxer", "allied", "redcoat", "elgin", "carl", "conger", "yuXunling", "scientist", "sun", "looter"],
    ]}
    scale={0.52}
  />
);

export const CxCastClose: React.FC = () => {
  const keys = ["lan", "cixi", "cixiOld", "guangxu", "cian"];
  return (
    <AbsoluteFill style={{ background: BG }}>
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
