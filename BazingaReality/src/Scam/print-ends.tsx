import * as c from "./compositions";
console.log(Object.entries(c).filter(([k]) => k.startsWith("PART")).map(([k, v]) => `${k}=${(v as number).toFixed(3)}`).join(" "));
