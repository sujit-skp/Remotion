// The shot list of 09 Hong Kong, in order (pure data). One part at a time (user, 2026-12-08: "do not prepare for all
// the parts at once"): p1 = 0:00–2:30, then p2 … as the part loop reaches them.
import type { Shot } from "../../../kit/film";
import { p1 } from "./p1";
import { p2 } from "./p2";
import { p3 } from "./p3";
import { p4 } from "./p4";
import { p5 } from "./p5";
import { p6 } from "./p6";
import { p7 } from "./p7";
import { p8 } from "./p8";
import { p9 } from "./p9";
import { p10 } from "./p10";
import { p11 } from "./p11";
import { p12 } from "./p12";
import { p13 } from "./p13";
import { p14 } from "./p14";
import { p15 } from "./p15";

export const SHOTS: Shot[] = [...p1, ...p2, ...p3, ...p4, ...p5, ...p6, ...p7, ...p8, ...p9, ...p10, ...p11, ...p12, ...p13, ...p14, ...p15];
export { beats, words, FILM_SECONDS, CHAPTERS } from "../kit";
