// The whole v2 story (0:00 – 14:16) as one composition — used to render one seamless audio mix
import React from "react";
import { POWER_DOWN_FAMILY, rotateVariants } from "../ExtremeWealth/lib/sfx";
import { Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { PART1_SCENES, PART1_SFX } from "./part1";
import { PART2_SCENES, PART2_SFX } from "./part2";
import { PART3_SCENES, PART3_SFX } from "./part3";
import { PART4_SCENES, PART4_SFX } from "./part4";
import { PART5_SCENES, PART5_SFX } from "./part5";
import { PART6_SCENES, PART6_SFX } from "./part6";
import { PART7_SCENES, PART7_SFX } from "./part7";
import { PART8_END, PART8_SCENES, PART8_SFX } from "./part8";
import { VOICE } from "./voice";

const SCENES = [...PART1_SCENES, ...PART2_SCENES, ...PART3_SCENES, ...PART4_SCENES, ...PART5_SCENES, ...PART6_SCENES, ...PART7_SCENES, ...PART8_SCENES];
const SFX = rotateVariants([...PART1_SFX, ...PART2_SFX, ...PART3_SFX, ...PART4_SFX, ...PART5_SFX, ...PART6_SFX, ...PART7_SFX, ...PART8_SFX], [POWER_DOWN_FAMILY]);

export const EW2_FULL_FRAMES = framesFor(0, PART8_END);

export const ExtremeWealthV2Full: React.FC = () => <Timeline scenes={SCENES} sfx={SFX} start={0} end={PART8_END} voice={VOICE} />;
