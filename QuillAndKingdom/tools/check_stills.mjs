// Fast dense stills check for a *-Check composition: bundles once WITHOUT copying public/ (it is linked in as a directory
// junction), renders the check frames from one browser on the GPU, prints every LAYOUT finding, tiles contact sheets.
//   node tools/check_stills.mjs BF-Check <out dir> <from s> <to s> [step=3]      → <out>/sheet_N.jpg (640 px cells, 7×5)
//   node tools/check_stills.mjs BF-Check <out dir> --at 12.5,40,61.2             → full-size stills at those seconds
import { bundle } from "@remotion/bundler";
import { getCompositions, renderFrames } from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const [comp, out, ...rest] = process.argv.slice(2);
const full = rest[0] === "--at";
const inputProps = full ? { times: rest[1].split(",").map(Number) } : { from: Number(rest[0]), to: Number(rest[1]), step: Number(rest[2] ?? 3) };
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, "f"), { recursive: true });
const work = fs.mkdtempSync(path.join(os.tmpdir(), "qk-check-"));
const link = path.join(work, "bundle", "public");
const t0 = Date.now();
const lap = (m) => console.log(`${((Date.now() - t0) / 1000).toFixed(0)}s ${m}`);
let bad = false;
try {
  fs.mkdirSync(path.join(work, "public"));
  const serveUrl = await bundle({ entryPoint: path.resolve(process.env.QK_ENTRY ?? "src/index.ts"), publicDir: path.join(work, "public"), outDir: path.join(work, "bundle") });
  fs.rmSync(link, { recursive: true, force: true });
  fs.symlinkSync(path.resolve("public"), link, "junction");
  lap("bundled");
  const chromiumOptions = { gl: "angle" };
  const composition = (await getCompositions(serveUrl, { inputProps, chromiumOptions, timeoutInMilliseconds: 90000 })).find((c) => c.id === comp);
  if (!composition) throw new Error(`no composition ${comp}`);
  const n = composition.props.n; // how many check times the comp has
  if (!n) throw new Error(`${comp} has no prop n (defaultProps={{ n: checkTimes().length }})`);
  const found = new Set();
  const errs = new Set();
  let guard = false;
  await renderFrames({
    serveUrl, composition, inputProps, chromiumOptions, imageFormat: "jpeg", jpegQuality: 88, scale: full ? 1 : 0.5, concurrency: 3, muted: true,
    frameRange: [0, n - 1], outputDir: path.join(out, "f"), timeoutInMilliseconds: 90000, onStart: () => {}, onFrameUpdate: () => {},
    onBrowserLog: (l) => {
      const m = /LAYOUT .*/.exec(l.text);
      if (m) found.add(m[0]);
      if (/layout guard/.test(l.text)) guard = true;
      if (l.type === "error") errs.add(l.text.slice(0, 200));
    },
  });
  lap(`${n} frames, layout findings: ${found.size}`);
  for (const f of [...found].sort()) console.log("  " + f);
  for (const e of [...errs].slice(0, 6)) console.log("  ERROR " + e);
} catch (e) {
  bad = true;
  console.error("!! " + (e.stack ?? e).toString().slice(0, 1500));
} finally {
  try { if (fs.lstatSync(link).isSymbolicLink()) fs.unlinkSync(link); } catch {}
  // never delete through the junction: only remove the work folder once the link is gone
  if (!fs.existsSync(link)) fs.rmSync(work, { recursive: true, force: true });
}
if (!bad && !full) {
  const dir = path.join(out, "f");
  let files = fs.readdirSync(dir).filter((f) => f.endsWith(".jpeg")).sort();
  // identical neighbours all the way = the time is stuck and nothing was really checked (2026-12-28)
  const sizes = new Set(files.map((f) => fs.statSync(path.join(dir, f)).size));
  if (files.length > 6 && sizes.size < files.length / 2) { console.error(`!! only ${sizes.size} different pictures in ${files.length} stills: the check is stuck in time`); process.exitCode = 1; bad = true; }
  files.forEach((f, i) => fs.renameSync(path.join(dir, f), path.join(dir, `s${String(i).padStart(3, "0")}.jpg`)));
  for (let i = 0; i * 35 < files.length; i++)
    execFileSync("ffmpeg", ["-v", "error", "-y", "-start_number", String(i * 35), "-i", path.join(dir, "s%03d.jpg"), "-frames:v", "1", "-vf", "scale=640:-2,tile=7x5:padding=4", path.join(out, `sheet_${i}.jpg`)]);
  lap(`${files.length} stills → ${Math.ceil(files.length / 35)} sheet(s)`);
}
process.exit(bad ? 1 : 0);
