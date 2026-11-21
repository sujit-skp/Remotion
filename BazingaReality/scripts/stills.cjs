// Render many PNG stills from a bundled project in one browser session (much faster than `remotion still` per frame).
//
// 1. npx remotion bundle --out-dir=<tmp>/bundle
// 2. OFFSET=<part start s> node scripts/stills.cjs <tmp>/bundle <CompositionId> <outDir> t1 t2 t3 ...
//    Times are absolute seconds in the voiceover; OFFSET is the composition's start (PARTn_START).
const path = require("path");
const fs = require("fs");
const R = require("@remotion/renderer"); // resolves to the shared root node_modules

const [bundleDir, comp, outDir, ...times] = process.argv.slice(2);
const offset = parseFloat(process.env.OFFSET || "0");
// SCALE=0.5 renders half-size stills (faster, lighter on memory); GL=swangle renders on the CPU (no GPU)
const scale = parseFloat(process.env.SCALE || "1");
fs.mkdirSync(outDir, { recursive: true });
(async () => {
  const composition = await R.selectComposition({ serveUrl: bundleDir, id: comp, inputProps: {} });
  for (const t of times) {
    const frame = Math.max(0, Math.min(composition.durationInFrames - 1, Math.round((parseFloat(t) - offset) * composition.fps)));
    const out = path.join(outDir, `${comp}-${String(t).replace(".", "_")}.png`);
    await R.renderStill({ composition, serveUrl: bundleDir, frame, output: out, imageFormat: "png", scale, chromiumOptions: { gl: process.env.GL || "angle" } });
    console.log("ok", t);
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
