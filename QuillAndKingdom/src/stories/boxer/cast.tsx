// 13 Boxer Rebellion — the cast in the Bean style (src/kit/Bean.tsx, as 10 Taiping / 11 Manchukuo / 12 Cixi). One object
// per character so every part reuses exactly the same looks. Who someone is shows through headwear + garment + one colour.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Bean, BeanProps } from "../../kit/Bean";
import { Host } from "../../branding/HostV4";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";

type Look = Omit<BeanProps, "x" | "y">;
const COURT = { outfit: "official" as const, hat: "official" as const, hair: "queue" as const };
const LADY = { outfit: "manchu" as const, hat: "manchu" as const, hair: "bun" as const, hairColor: "#3a3430" };

export const CAST: Record<string, Look & { name: string; role: string }> = {
  // ---- the villages of Shandong ----
  boxer: { name: "Boxer", role: "Yihetuan · red sash + head-cloth", outfit: "peasant", coat: "#e9dcc0", trim: P.crimson, hat: "redwrap", hair: "queue", mood: "angry", holdR: "sword", rightArm: 120 },
  boxerSpear: { name: "Boxer", role: "with a spear", outfit: "peasant", coat: "#d8c49a", trim: P.crimson, hat: "redwrap", hair: "queue", mood: "stern", holdR: "spear", rightArm: 20 },
  boxerYoung: { name: "Boxer boy", role: "about sixteen", outfit: "peasant", coat: "#c9d6e0", trim: P.crimson, hat: "redwrap", hair: "queue", mood: "happy", holdR: "pole", rightArm: 30 },
  master: { name: "Wandering master", role: "sets up the altar", outfit: "gown", coat: "#c8452e", trim: P.gold, hat: "redwrap", hatColor: "#f2c41f", hair: "queue", beard: "long", beardColor: "#4a4038", mood: "sly", holdR: "sword", rightArm: 70 },
  redLantern: { name: "Red Lantern", role: "Hongdengzhao · girls in red", outfit: "jacketW", coat: "#e0402e", trim: "#f2c41f", hair: "bun", hairColor: "#1f1a17", hat: "scarf", hatColor: "#c8302a", mood: "stern", holdR: "lantern", rightArm: 40 },
  farmer: { name: "Farmer", role: "Shandong · 1898", outfit: "peasant", coat: "#5f86b0", trim: "#2a3a5a", hair: "queue", mood: "worried", holdR: "hoe", rightArm: 20 },
  farmWife: { name: "Farmer's wife", role: "refugee", outfit: "jacketW", coat: "#7a9a6a", trim: "#3a5a3a", hair: "bun", hairColor: "#1f1a17", hat: "scarf", hatColor: "#4a6a8a", mood: "worried", leftArm: 30 },
  boatman: { name: "Canal boatman", role: "out of work", outfit: "peasant", coat: "#8a6a4a", trim: "#4a3a2a", hair: "queue", mood: "worried", holdR: "pole", rightArm: 25 },
  convert: { name: "Chinese Christian", role: "a convert", outfit: "gown", coat: "#6a7ab0", trim: "#2a3a6a", hair: "queue", mood: "worried", holdR: "book", rightArm: 40 },
  convertW: { name: "Chinese Christian", role: "refugee woman", outfit: "jacketW", coat: "#9a7ab0", trim: "#4a3a6a", hair: "bun", hairColor: "#1f1a17", mood: "worried", leftArm: 30 },
  magistrate: { name: "County magistrate", role: "caught in the middle", ...COURT, coat: "#2c3a5a", hatColor: "#2a55b8", beard: "moustache", mood: "worried", holdR: "brush", rightArm: 40 },
  priest: { name: "European priest", role: "mission station", outfit: "gown", coat: "#26232a", trim: "#fbfaf6", hair: "western", hairColor: "#8a6a4a", beard: "full", beardColor: "#8a6a4a", mood: "stern", holdR: "book", rightArm: 40 },
  // ---- the court ----
  cixi: { name: "Empress Dowager Cixi", role: "the decision · June 1900", ...LADY, coat: "#f2c41f", trim: "#7a2a6a", hatColor: "#e0567a", mood: "stern", holdR: "scroll", rightArm: 40 },
  cixiFlight: { name: "Cixi in disguise", role: "the flight west", outfit: "jacketW", coat: "#3f5f8a", trim: "#2a3a5a", hair: "bun", hairColor: "#3a3430", mood: "worried", leftArm: 30 },
  guangxu: { name: "Guangxu Emperor", role: "taken along", outfit: "gown", coat: "#5a6a8a", trim: "#2a3a5a", hat: "skullcap", hair: "queue", mood: "worried", leftArm: 20 },
  duan: { name: "Prince Duan (Zaiyi)", role: "the hardliners", ...COURT, coat: "#5a1e1e", hatColor: P.crimson, beard: "moustache", mood: "angry", holdR: "sword", rightArm: 60 },
  moderate: { name: "Yuan Chang / Xu Jingcheng", role: "the moderates", ...COURT, coat: "#2a4a6a", hatColor: "#2a55b8", beard: "goatee", beardColor: "#9a948a", mood: "worried", holdR: "papers", rightArm: 40 },
  ronglu: { name: "Ronglu", role: "commands the capital", ...COURT, coat: "#3a3a5a", hatColor: P.crimson, beard: "moustache", mood: "sly", leftArm: 20 },
  yuxian: { name: "Yuxian", role: "governor · Shandong, then Shanxi", ...COURT, coat: "#6a2a4a", hatColor: P.crimson, beard: "droopy", beardColor: "#3a3430", mood: "sly", holdR: "scroll", rightArm: 40 },
  yuan: { name: "Yuan Shikai", role: "governor of Shandong · 1900", outfit: "uniform", coat: "#3a4a6a", trim: P.gold, hat: "official", hatColor: P.crimson, hair: "queue", beard: "moustache", mood: "stern", leftArm: 20 },
  liHongzhang: { name: "Li Hongzhang", role: "viceroy · signs the Protocol", ...COURT, coat: "#2c3a5a", hatColor: P.crimson, beard: "goatee", beardColor: "#cfc8bc", mood: "stern", holdR: "brush", rightArm: 40 },
  zhang: { name: "Zhang Zhidong", role: "viceroy at Wuchang", ...COURT, coat: "#2f5a4a", hatColor: P.crimson, beard: "goatee", beardColor: "#6a6460", mood: "smug", holdR: "papers", rightArm: 40 },
  liu: { name: "Liu Kunyi", role: "viceroy at Nanjing", ...COURT, coat: "#4a3a6a", hatColor: P.crimson, beard: "long", beardColor: "#cfc8bc", mood: "calm", leftArm: 20 },
  // ---- Qing soldiers ----
  gansu: { name: "Gansu soldier", role: "Dong Fuxiang's army", outfit: "qsoldier", coat: "#3a3a3a", trim: P.crimson, badge: "甘", hat: "rattan", hair: "queue", mood: "angry", holdR: "rifle", rightArm: 15 },
  banner: { name: "Bannerman", role: "Tiger and Divine Corps", outfit: "qsoldier", coat: "#f2c41f", trim: P.crimson, badge: "神", hat: "rattan", hair: "queue", mood: "angry", holdR: "rifle", rightArm: 15 },
  nie: { name: "General Nie Shicheng", role: "killed at Tianjin · 9 July", outfit: "uniform", coat: "#2a4a5a", trim: P.gold, hat: "official", hatColor: P.crimson, hair: "queue", beard: "moustache", mood: "stern", holdR: "sword", rightArm: 30 },
  sapper: { name: "Qing sapper", role: "digs under Beitang", outfit: "peasant", coat: "#6a5a4a", trim: "#3a2a1a", hair: "queue", mood: "stern", holdR: "pickaxe", rightArm: 120 },
  // ---- the legations ----
  ketteler: { name: "Baron von Ketteler", role: "German minister", outfit: "frock", coat: "#1f1f2a", trim: "#7a2a2a", hair: "western", hairColor: "#6a4a2a", beard: "moustache", beardColor: "#6a4a2a", mood: "angry", holdR: "cane", rightArm: 30 },
  macdonald: { name: "Sir Claude MacDonald", role: "British minister · commands the defence", outfit: "frock", coat: "#2a2a3a", trim: "#1f3a6a", hair: "western", hairColor: "#8a6a4a", beard: "moustache", beardColor: "#8a6a4a", mood: "stern", holdR: "papers", rightArm: 40 },
  diplomat: { name: "Diplomat", role: "one of eleven legations", outfit: "frock", coat: "#3a3a4a", trim: "#7a2a2a", hair: "western", hairColor: "#3a2a1e", beard: "full", beardColor: "#3a2a1e", mood: "worried", leftArm: 30 },
  lady: { name: "Legation wife", role: "sews sandbags", outfit: "dress", coat: "#7a4a6a", trim: "#f2c41f", hair: "bun", hairColor: "#8a5a32", mood: "stern", holdR: "none", leftArm: 40 },
  usMarine: { name: "US Marine", role: "Tartar Wall", outfit: "uniform", coat: "#2a3a5a", trim: "#c9a23a", hat: "campaign", hatColor: "#8a7448", hair: "western", mood: "stern", holdR: "rifle", rightArm: 12 },
  myers: { name: "Capt. John T. Myers", role: "US Marines · 3 July", outfit: "uniform", coat: "#2a3a5a", trim: P.gold, hat: "campaign", hatColor: "#6a5a38", hair: "western", beard: "moustache", beardColor: "#5a3a1e", mood: "stern", holdR: "sword", rightArm: 60 },
  mitchell: { name: "Joseph Mitchell", role: "gunner's mate · fires Old Betsy", outfit: "uniform", coat: "#1f2a4a", trim: "#fbfaf6", hat: "bachi", hatColor: "#fbfaf6", hatBand: "#1f2a4a", hair: "western", mood: "happy", leftArm: 40 },
  brSailor: { name: "British marine", role: "the British Legation", outfit: "uniform", coat: "#1f2433", trim: P.crimson, hat: "forage", hatColor: "#1f2433", hair: "western", mood: "stern", holdR: "rifle", rightArm: 12 },
  ruSailor: { name: "Russian sailor", role: "white summer tunic", outfit: "uniform", coat: "#f2f0e8", trim: "#2a3a6a", hat: "peaked", hatColor: "#f2f0e8", hatBand: "#1f2433", hatStar: P.gold, hair: "western", beard: "full", beardColor: "#8a6a3a", mood: "stern", holdR: "rifle", rightArm: 12 },
  jpSoldier: { name: "Japanese soldier", role: "white summer tunic", outfit: "uniform", coat: "#f2f0e8", trim: "#c0392b", hat: "peaked", hatColor: "#1f2433", hatBand: "#f2c41f", hatStar: "#f2c41f", hair: "none", mood: "stern", holdR: "rifle", rightArm: 12 },
  shiba: { name: "Lt Col. Shiba Goro", role: "holds Prince Su's palace", outfit: "uniform", coat: "#1f2433", trim: "#f2c41f", hat: "peaked", hatColor: "#1f2433", hatBand: "#f2c41f", hatStar: "#f2c41f", hair: "none", beard: "moustache", mood: "stern", holdR: "gunto", rightArm: 15 },
  deSoldier: { name: "German soldier", role: "Pickelhaube", outfit: "uniform", coat: "#3a4a5a", trim: P.crimson, hat: "pickel", hair: "western", beard: "moustache", beardColor: "#8a6a3a", mood: "stern", holdR: "rifle", rightArm: 12 },
  // ---- Beitang ----
  favier: { name: "Bishop Alphonse Favier", role: "designed Beitang · held it", outfit: "gown", coat: "#5a2a5a", trim: "#f2c41f", hair: "western", hairColor: "#e8e2d4", beard: "full", beardColor: "#e8e2d4", mood: "stern", holdR: "book", rightArm: 40 },
  henry: { name: "Paul Henry", role: "French naval officer · killed 30 July", outfit: "uniform", coat: "#1f2a4a", trim: P.gold, hat: "bachi", hatColor: "#1f2a4a", hatBand: P.crimson, hair: "western", mood: "stern", holdR: "sword", rightArm: 60 },
  frSailor: { name: "French sailor", role: "Beitang guard", outfit: "uniform", coat: "#1f2a4a", trim: "#fbfaf6", hat: "bachi", hatColor: "#1f2a4a", hatBand: P.crimson, hair: "western", mood: "stern", holdR: "rifle", rightArm: 12 },
  olivieri: { name: "Lt Angelo Olivieri", role: "Italian sailors · Beitang", outfit: "uniform", coat: "#2a3a5a", trim: "#3a9a5a", hat: "bachi", hatColor: "#2a3a5a", hatBand: "#3a9a5a", hair: "western", beard: "moustache", beardColor: "#3a2a1e", mood: "stern", holdR: "rifle", rightArm: 12 },
  nun: { name: "Nun", role: "Sisters of Charity", outfit: "dress", coat: "#2a2a3a", trim: "#fbfaf6", hat: "veil", hatColor: "#2a2a3a", hair: "none", mood: "worried", leftArm: 30 },
  // ---- the relief force ----
  sikh: { name: "Sikh soldier", role: "1st Sikh Infantry", outfit: "uniform", coat: "#b89a64", trim: P.crimson, hat: "turban", hatColor: "#e9e2cc", hair: "none", beard: "full", beardColor: "#1f1a17", mood: "stern", holdR: "rifle", rightArm: 12 },
  rajput: { name: "Rajput soldier", role: "7th Rajputs", outfit: "uniform", coat: "#b89a64", trim: "#2a55b8", hat: "turban", hatColor: "#c8452e", hair: "none", beard: "moustache", beardColor: "#1f1a17", mood: "stern", holdR: "rifle", rightArm: 12 },
  gaselee: { name: "Gen. Sir Alfred Gaselee", role: "British commander", outfit: "uniform", coat: "#b89a64", trim: P.crimson, hat: "forage", hatColor: "#b89a64", hair: "western", beard: "moustache", beardColor: "#cfc8bc", mood: "stern", holdR: "sword", rightArm: 30 },
  usSoldier: { name: "US soldier", role: "14th Infantry", outfit: "uniform", coat: "#2a3a5a", trim: "#c9a23a", hat: "campaign", hatColor: "#8a7448", hair: "western", mood: "stern", holdR: "rifle", rightArm: 12 },
  titus: { name: "Calvin Titus", role: "bugler, aged 20 · Medal of Honor", outfit: "uniform", coat: "#2a3a5a", trim: "#c9a23a", hat: "campaign", hatColor: "#a08a58", hair: "western", mood: "happy", leftArm: 150, rightArm: 150 },
  waldersee: { name: "Alfred von Waldersee", role: "allied commander · arrives late", outfit: "uniform", coat: "#3a4a5a", trim: P.gold, hat: "pickel", hair: "western", beard: "moustache", beardColor: "#e8e2d4", mood: "smug", holdR: "papers", rightArm: 40 },
  looter: { name: "Allied soldier", role: "the looting of Beijing", outfit: "uniform", coat: "#5a5a4a", trim: P.crimson, hat: "forage", hatColor: "#3a3a2a", hair: "western", beard: "moustache", beardColor: "#6a4a2a", mood: "sly", holdR: "suitcase", rightArm: 15 },
  // ---- the ledger and the school ----
  roosevelt: { name: "Theodore Roosevelt", role: "US President · Dec 1908", outfit: "suit", coat: "#2a2a30", trim: "#7a2a2a", hair: "western", hairColor: "#6a4a2a", beard: "moustache", beardColor: "#6a4a2a", glasses: true, mood: "happy", holdR: "papers", rightArm: 40 },
  james: { name: "Edmund James", role: "University of Illinois", outfit: "suit", coat: "#3a3a46", trim: "#2a55b8", hair: "western", hairColor: "#9a948a", beard: "full", beardColor: "#9a948a", mood: "smug", holdR: "papers", rightArm: 40 },
  liangCheng: { name: "Liang Cheng", role: "Chinese minister in Washington", ...COURT, coat: "#2a4a6a", hatColor: "#2a55b8", mood: "calm", holdR: "papers", rightArm: 40 },
  student: { name: "Indemnity scholar", role: "sails for America · 1909", outfit: "suit", coat: "#3a3a46", trim: P.crimson, hair: "parted", hairColor: "#1f1a17", mood: "happy", holdR: "suitcase", rightArm: 10 },
  student2: { name: "Indemnity scholar", role: "class of 1910", outfit: "suit", coat: "#4a5a7a", trim: "#f2c41f", hair: "parted", hairColor: "#1f1a17", glasses: true, mood: "happy", holdR: "book", rightArm: 40 },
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
              <Label x={x} y={y + 40} name={name} role={role} fs={row.length > 9 ? 16 : row.length > 7 ? 18 : 22} />
            </g>
          );
        }),
      )}
    </svg>
  </AbsoluteFill>
);

export const BxCastA: React.FC = () => (
  <Sheet
    title="13 BOXER REBELLION — VILLAGES, BOXERS AND THE QING COURT"
    rows={[
      ["boxer", "boxerYoung", "master", "redLantern", "farmer", "farmWife", "boatman", "convert", "priest", "magistrate"],
      ["cixi", "cixiFlight", "guangxu", "duan", "moderate", "ronglu", "yuxian", "yuan", "liHongzhang", "gansu", "banner", "nie"],
    ]}
    scale={0.52}
  />
);

export const BxCastB: React.FC = () => (
  <Sheet
    title="13 BOXER REBELLION — THE SIEGES, THE RELIEF FORCE AND THE LEDGER"
    rows={[
      ["ketteler", "macdonald", "lady", "usMarine", "myers", "mitchell", "brSailor", "ruSailor", "jpSoldier", "shiba", "favier", "henry"],
      ["olivieri", "nun", "sikh", "rajput", "gaselee", "titus", "deSoldier", "waldersee", "looter", "roosevelt", "james", "student"],
    ]}
    scale={0.48}
  />
);

export const BxCastClose: React.FC = () => {
  const keys = ["boxer", "redLantern", "cixi", "usMarine", "sikh"];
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
