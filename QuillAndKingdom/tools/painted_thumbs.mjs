// Renders the painted thumbnails: one bundle, one browser, several stills at once (GPU).
// node tools/painted_thumbs.mjs <out folder> <scale> [--public <folder>] [ids…]     (from QuillAndKingdom/; a small public folder = a fast bundle)
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { getCompositions, openBrowser, renderStill } from "@remotion/renderer";
const a = process.argv.slice(2), i = a.indexOf("--public"), pub = i >= 0 ? a.splice(i, 2)[1] : "public", [out, scale, ...ids] = a;
const t = Date.now(), serveUrl = await bundle({ entryPoint: path.resolve("src/stories/painted-thumbs-entry.tsx"), publicDir: path.resolve(pub) });
const chromiumOptions = { gl: "angle" }, browser = await openBrowser("chrome", { chromiumOptions });
const todo = (await getCompositions(serveUrl, { puppeteerInstance: browser, chromiumOptions })).filter((c) => !ids.length || ids.includes(c.id));
const work = async () => { for (let c; (c = todo.shift()); ) await renderStill({ composition: c, serveUrl, output: path.join(out, `${c.id}.png`), scale: Number(scale), puppeteerInstance: browser, chromiumOptions, overwrite: true }); };
await Promise.all([work(), work(), work()]);
await browser.close({ silent: true });
console.log("done", ((Date.now() - t) / 1000).toFixed(1) + "s", "bundle:", serveUrl);
