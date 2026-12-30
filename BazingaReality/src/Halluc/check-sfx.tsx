import { ALL_SFX, FILM_END } from "./compositions";
import { varietyProblems } from "./sfx";
const p = varietyProblems(ALL_SFX);
console.log("cues", ALL_SFX.length, "film end", FILM_END.toFixed(2), "per 2s:", (ALL_SFX.length / (FILM_END / 2)).toFixed(2));
console.log(p.length ? p.join("\n") : "SFX variety OK");
