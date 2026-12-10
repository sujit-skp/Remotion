// Looks and backdrops shared by the part files from Part 4 on (p2/p3 keep their own copies of the same values).
import React from "react";
import type { Ctx } from "../../../kit/film";
import { P } from "../../../branding/art";
import { Tag, look, ramp } from "../draw";

export const HONG = look("hongYoung");
export const KID = (i: number) => ({ ...look("farmer"), coat: ["#5b6f93", "#8a6a4a", "#5a8a6a"][i % 3] });
export const DAD = { ...look("farmer"), coat: "#6a5a48", hat: "skullcap" as const, beard: "goatee" as const, beardColor: "#4d4843" };
export const MUM = { ...look("hakkaWoman"), hat: "none" as const };
export const BRO = { ...look("farmer"), coat: "#566a8a" };
/** the Heavenly Father of Hong's vision: golden beard, black dragon robe */
export const FATHER = { outfit: "dragon" as const, coat: "#25222c", trim: P.gold, hat: "crown" as const, hair: "long" as const, hairColor: "#f2c14e", beard: "long" as const, beardColor: "#f2c14e" };
/** the "Elder Brother" of the vision: a stern middle-aged warrior in white and gold */
export const ELDER = { outfit: "armour" as const, coat: "#e8e2d0", trim: P.gold, hat: "none" as const, hair: "long" as const, beard: "full" as const, beardColor: "#4a3a2a", mood: "stern" as const };
export const CONFUCIUS = { outfit: "gown" as const, coat: "#8a8478", trim: "#e9dcc0", hat: "skullcap" as const, hair: "long" as const, hairColor: "#d8d4cc", beard: "long" as const, beardColor: "#e8e4dc" };
export const COUSIN = { ...look("hongYoung"), coat: "#4f8a6a", hat: "skullcap" as const };
export const EXORCIST = { outfit: "gown" as const, coat: "#e0a21c", trim: P.crimson, hat: "skullcap" as const, hair: "bun" as const, beard: "droopy" as const };

export const GoldSky: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="#2a2450" />
    <circle cx={960} cy={420} r={900} fill="url(#tpGlow)" opacity={0.45} />
  </g>
);
export const Vision: React.FC<{ c: Ctx }> = ({ c }) => <Tag x={1500} y={1030} text="HIS VISION, AS HE LATER TOLD IT" o={ramp(c.abs, c.from + 0.3)} size={22} />;
