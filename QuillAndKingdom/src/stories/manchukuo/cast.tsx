// 11 Manchukuo — the cast in the Bean style (src/kit/Bean.tsx, as 10 Taiping; user 2026-12-10: "draw previews
// characters and few scenes"). One object per character so the film reuses the exact same looks.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Bean, BeanProps } from "../../kit/Bean";
import { Host } from "../../branding/HostV4";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";

type Look = Omit<BeanProps, "x" | "y">;

export const KHAKI = "#9a8a55";
export const JCAP = { hat: "peaked" as const, hatColor: "#8f8150", hatBand: P.crimson };
const PUYI = { glasses: true, hair: "parted" as const, hairColor: "#1e1a17" };

export const CAST: Record<string, Look & { name: string; role: string }> = {
  // ---- the emperor and his court ----
  puyiChild: { name: "Puyi", role: "the boy emperor · 1908", outfit: "dragon", coat: "#f4bb2c", hat: "official", hatColor: P.gold, hair: "queue", mood: "worried", scale: 0.72 },
  puyiHenry: { name: "Puyi", role: "\"Henry\" in Tianjin · 1931", outfit: "suit", coat: "#2a3550", trim: P.crimson, ...PUYI, mood: "smug", holdR: "newspaper", rightArm: 40 },
  puyiChief: { name: "Puyi", role: "Chief Executive · 1932", outfit: "frock", coat: "#1f1d24", trim: "#7a2a2a", ...PUYI, mood: "worried", holdR: "papers", rightArm: 40 },
  puyiKangde: { name: "Emperor Kangde", role: "Puyi · 1934–1945", outfit: "kangde", coat: "#1c2547", trim: "#f2c41f", hat: "plumed", ...PUYI, mood: "calm", holdR: "sword", rightArm: 25 },
  puyiCoat: { name: "Puyi", role: "Shenyang airfield · 1945", outfit: "greatcoat", coat: "#4a4f3a", ...PUYI, mood: "worried", holdR: "suitcase", rightArm: 8 },
  puyiPrisoner: { name: "Prisoner 981", role: "Puyi at Fushun · 1950s", outfit: "mao", coat: "#5b6470", ...PUYI, mood: "worried", holdR: "book", rightArm: 40 },
  puyiGardener: { name: "Puyi", role: "gardener · Beijing 1960", outfit: "mao", coat: "#3f5f8a", ...PUYI, mood: "happy", holdR: "wateringcan", rightArm: 30 },
  wanrong: { name: "Wanrong", role: "the Empress", outfit: "qipao", coat: "#2f7f7a", trim: "#f2c41f", hair: "bob", mood: "worried", leftArm: 30 },
  // ---- the Japanese ----
  komoto: { name: "Kōmoto Daisaku", role: "colonel · 1928", outfit: "uniform", coat: KHAKI, ...JCAP, beard: "moustache", mood: "sly", holdR: "gunto", rightArm: 20 },
  ishiwara: { name: "Ishiwara Kanji", role: "the visionary · 1931", outfit: "uniform", coat: KHAKI, ...JCAP, mood: "stern", holdR: "papers", rightArm: 60 },
  itagaki: { name: "Itagaki Seishirō", role: "the planner · 1931", outfit: "uniform", coat: KHAKI, ...JCAP, beard: "moustache", mood: "smug", holdR: "gunto", rightArm: 20 },
  kawamoto: { name: "Kawamoto Suemori", role: "lieutenant · 18 Sept 1931", outfit: "uniform", coat: KHAKI, hat: "fieldcap", mood: "stern", holdR: "dynamite", rightArm: 45 },
  doihara: { name: "Kenji Doihara", role: "the master spy", outfit: "suit", coat: "#4a4238", trim: "#7a2a2a", hat: "fedora", hatColor: "#3a332c", beard: "moustache", mood: "sly", holdR: "papers", rightArm: 50 },
  matsuoka: { name: "Matsuoka Yōsuke", role: "Geneva · 1933", outfit: "suit", coat: "#24222a", trim: "#5a5a64", hair: "parted", glasses: true, beard: "moustache", mood: "angry", holdR: "papers", rightArm: 35 },
  jpSoldier: { name: "Kwantung soldier", role: "the frontier garrison", outfit: "uniform", coat: KHAKI, hat: "fieldcap", mood: "stern", holdR: "rifle", rightArm: 12 },
  yoshioka: { name: "Yoshioka", role: "the emperor's minder", outfit: "uniform", coat: KHAKI, ...JCAP, beard: "moustache", mood: "sly", holdR: "clipboard", rightArm: 50 },
  kishi: { name: "Kishi Nobusuke", role: "the industry planner · 1936", outfit: "suit", coat: "#3a3a40", trim: "#7a2a2a", hair: "parted", mood: "sly", holdR: "clipboard", rightArm: 45 },
  ishii: { name: "Shirō Ishii", role: "Unit 731 commander", outfit: "uniform", coat: KHAKI, ...JCAP, beard: "moustache", mood: "stern", holdR: "clipboard", rightArm: 45 },
  lab: { name: "Unit 731 staff", role: "the \"water purification\" unit", outfit: "labcoat", coat: "#f2f3ef", trim: KHAKI, hat: "surgcap", mood: "stern", holdR: "clipboard", rightArm: 45 },
  settlerMan: { name: "Japanese settler", role: "a \"pioneer\" farmer", outfit: "peasant", coat: "#6f7a4a", trim: "#3a2a1c", hair: "parted", mood: "happy", holdR: "hoe", rightArm: 20 },
  settlerWoman: { name: "Settler mother", role: "border village · 1945", outfit: "jacketW", coat: "#a65a4a", trim: "#e8c890", hat: "scarf", hatColor: "#3f6fa8", hair: "bun", mood: "worried", leftArm: 30 },
  youth: { name: "Youth Corps boy", role: "a teenage volunteer", outfit: "uniform", coat: KHAKI, hat: "fieldcap", mood: "happy", holdR: "hoe", rightArm: 20, scale: 0.84 },
  // ---- China ----
  zhangZuolin: { name: "Zhang Zuolin", role: "the Old Marshal", outfit: "kangde", coat: "#2c2f3a", trim: P.crimson, hat: "plumed", hatColor: "#2c2f3a", beard: "moustache", mood: "smug", leftArm: 30 },
  zhangXueliang: { name: "Zhang Xueliang", role: "the Young Marshal", outfit: "uniform", coat: "#5a6878", trim: "#2a55b8", hat: "peaked", hatColor: "#5a6878", hatBand: "#2a55b8", hatStar: "#fbfaf6", mood: "worried", holdR: "papers", rightArm: 40 },
  neSoldier: { name: "N.E. Army soldier", role: "Beidaying barracks", outfit: "uniform", coat: "#6a7a8a", trim: "#2a55b8", hat: "fieldcap", hatColor: "#6a7a8a", hatStar: "#fbfaf6", mood: "surprised", holdR: "rifle", rightArm: 12 },
  laborer: { name: "Chinese laborer", role: "mines and rails", outfit: "peasant", coat: "#4f6a8a", trim: "#3a2a1c", hair: "western", mood: "worried", holdR: "pickaxe", rightArm: 30 },
  farmerCN: { name: "Manchurian farmer", role: "soybeans and sorghum", outfit: "peasant", coat: "#7a6a4a", trim: "#3a2a1c", hat: "skullcap", mood: "calm", holdR: "hoe", rightArm: 20 },
  // ---- the world ----
  lytton: { name: "Lord Lytton", role: "League commission · 1932", outfit: "suit", coat: "#2b2f3a", trim: "#2a55b8", hair: "western", hairColor: "#9a948a", beard: "moustache", beardColor: "#9a948a", mood: "stern", holdR: "papers", rightArm: 40 },
  sovietPara: { name: "Paratrooper", role: "Soviet · August 1945", outfit: "soviet", coat: "#8a8a52", trim: P.crimson, hat: "pilotka", mood: "stern", holdR: "smg", rightArm: 40 },
  vasilevsky: { name: "Marshal Vasilevsky", role: "Soviet marshal · 1945", outfit: "soviet", coat: "#7a7a4a", trim: P.gold, hat: "peaked", hatColor: "#5f6b3a", hatBand: P.crimson, hatStar: P.crimson, mood: "stern", holdR: "papers", rightArm: 50 },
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

export const MkCastA: React.FC = () => (
  <Sheet
    title="11 MANCHUKUO — THE EMPEROR AND THE JAPANESE"
    rows={[
      ["puyiChild", "puyiHenry", "puyiChief", "puyiKangde", "puyiCoat", "puyiPrisoner", "puyiGardener"],
      ["wanrong", "komoto", "ishiwara", "itagaki", "kawamoto", "doihara", "matsuoka"],
    ]}
  />
);

export const MkCastB: React.FC = () => (
  <Sheet
    title="11 MANCHUKUO — THE STATE, CHINA, THE WORLD"
    rows={[
      ["jpSoldier", "yoshioka", "kishi", "ishii", "lab", "settlerMan", "settlerWoman", "youth"],
      ["zhangZuolin", "zhangXueliang", "neSoldier", "laborer", "farmerCN", "lytton", "sovietPara", "vasilevsky"],
    ]}
  />
);

// close-ups: Puyi's two main looks, the empress, the plotter, the Soviet soldier — and the host to judge the style mix
export const MkCastClose: React.FC = () => {
  const keys = ["puyiHenry", "puyiKangde", "wanrong", "ishiwara", "sovietPara"];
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
