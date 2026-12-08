// The shot list of 08 China, in order (pure data). Chapters are added one part at a time (user, 2026-12-07: "do not
// prepare all the parts at once").
import type { Shot } from "../../../kit/film";
import { ch00 } from "./ch00";
import { ch01 } from "./ch01";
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
import { p16 } from "./p16";
import { p17 } from "./p17";
import { p18 } from "./p18";
import { p19 } from "./p19";

export const SHOTS: Shot[] = [...ch00, ...ch01, ...p3, ...p4, ...p5, ...p6, ...p7, ...p8, ...p9, ...p10, ...p11, ...p12, ...p13, ...p14, ...p15, ...p16, ...p17, ...p18, ...p19];
export { beats, words, FILM_SECONDS, CHAPTERS } from "../kit";
