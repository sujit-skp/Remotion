import { ALL_SFX } from "../../../../../../Documents/Remotion/BazingaReality/src/Dopamine/compositions";
const [a, b, names] = [Number(process.argv[2]), Number(process.argv[3]), process.argv[4].split(",")];
for (const c of ALL_SFX) if (c.at >= a && c.at < b && names.some((n) => c.name.startsWith(n))) console.log(c.at.toFixed(3), c.name, c.gain ?? 1);
