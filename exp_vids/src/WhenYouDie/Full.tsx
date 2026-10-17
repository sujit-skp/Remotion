// The whole story (0:00 – 11:32.9) as one composition — used to render one seamless audio mix
import React from "react";
import { POWER_DOWN_FAMILY, rotateVariants } from "../ExtremeWealth/lib/sfx";
import { Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { PART1_SCENES, PART1_SFX } from "./part1";
import { PART2_SCENES, PART2_SFX } from "./part2";
import { PART3_SCENES, PART3_SFX } from "./part3";
import { PART4_SCENES, PART4_SFX } from "./part4";
import { PART5_SCENES, PART5_SFX } from "./part5";
import { PART6_END, PART6_SCENES, PART6_SFX } from "./part6";
import { VOICE } from "./voice";

const SCENES = [...PART1_SCENES, ...PART2_SCENES, ...PART3_SCENES, ...PART4_SCENES, ...PART5_SCENES, ...PART6_SCENES];
const SFX = rotateVariants([...PART1_SFX, ...PART2_SFX, ...PART3_SFX, ...PART4_SFX, ...PART5_SFX, ...PART6_SFX], [POWER_DOWN_FAMILY]);

export const WYD_FULL_FRAMES = framesFor(0, PART6_END);

export const WhenYouDieFull: React.FC = () => <Timeline scenes={SCENES} sfx={SFX} start={0} end={PART6_END} voice={VOICE} />;
