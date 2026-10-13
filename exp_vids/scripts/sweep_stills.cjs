const path = require("path");
const fs = require("fs");
const R = require("@remotion/renderer");

const bundleDir = process.argv[2];
const comp = process.argv[3];
const outDir = process.argv[4];
const scale = parseFloat(process.env.SCALE || "0.25");

fs.mkdirSync(outDir, { recursive: true });

(async () => {
  const composition = await R.selectComposition({ serveUrl: bundleDir, id: comp, inputProps: {} });
  const duration = composition.durationInFrames / composition.fps;
  console.log(`Composition duration: ${duration.toFixed(2)}s, fps: ${composition.fps}`);
  
  let count = 0;
  for (let t = 0; t < duration; t += 1.5) {
    const frame = Math.max(0, Math.min(composition.durationInFrames - 1, Math.round(t * composition.fps)));
    const out = path.join(outDir, `sweep-${String(t.toFixed(1)).padStart(5, '0')}.png`);
    await R.renderStill({
      composition,
      serveUrl: bundleDir,
      frame,
      output: out,
      imageFormat: "png",
      scale,
      chromiumOptions: { gl: process.env.GL || "angle" }
    });
    count++;
    if (count % 30 === 0) console.log(`Rendered ${count} sweep stills...`);
  }
  console.log(`Done! Rendered ${count} sweep stills.`);
})().catch(e => {
  console.error(e);
  process.exit(1);
});
