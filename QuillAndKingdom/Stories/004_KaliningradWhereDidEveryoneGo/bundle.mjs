// 004 Kaliningrad: build the film's own bundle (entry.tsx, not src/index.ts) WITHOUT copying the 2.4 GB public/ folder: public is
// linked in as a directory junction, like tools/check_stills.mjs does. Prints nothing but the bundle folder on the last line.
//   node Stories/004_KaliningradWhereDidEveryoneGo/bundle.mjs <bundle dir>          build (replaces an older one)
//   node Stories/004_KaliningradWhereDidEveryoneGo/bundle.mjs <bundle dir> --clean  delete it (the junction is unlinked first)
import { bundle } from "@remotion/bundler";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const dir = path.resolve(process.argv[2] ?? "");
if (!process.argv[2] || !path.basename(dir).startsWith("qk-kaliningrad-")) { console.error("give a bundle folder whose name starts with qk-kaliningrad-"); process.exit(1); }
const link = path.join(dir, "public");
const clean = () => {
  if (!fs.existsSync(dir)) return;
  if (fs.existsSync(link) && fs.lstatSync(link).isSymbolicLink()) fs.unlinkSync(link);
  if (fs.existsSync(link) && fs.existsSync(path.join(link, "stories"))) throw new Error("public is not a junction: not deleting"); // never delete through it
  fs.rmSync(dir, { recursive: true, force: true });
};
clean();
if (!process.argv.includes("--clean")) {
  const empty = fs.mkdtempSync(path.join(os.tmpdir(), "qk-empty-"));
  await bundle({ entryPoint: path.resolve(process.argv.find((a) => a.startsWith("--entry="))?.slice(8) ?? "src/stories/kaliningrad/entry.tsx"), publicDir: empty, outDir: dir });
  fs.rmSync(empty, { recursive: true, force: true });
  fs.rmSync(link, { recursive: true, force: true });
  fs.symlinkSync(path.resolve("public"), link, "junction");
  console.log(dir);
}
process.exit(0);
