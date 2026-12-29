// prints the film time (s) of the first frame of part N (parts are whole frames, so this is the sum of the earlier parts' frames)
import { PART_EDGES } from "../../../src/Dreaming/compositions";
console.log("START " + Math.round(PART_EDGES[Number(process.argv[2]) - 1] * 30) / 30);
