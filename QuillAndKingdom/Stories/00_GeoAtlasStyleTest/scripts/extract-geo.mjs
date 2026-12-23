// Cut the countries around Korea out of Natural Earth 1:50m (public domain) into a small JSON for the atlas test.
// node extract-geo.mjs <ne_50m_admin_0_countries.geojson> <out.json>
import fs from "node:fs";
const [src, out] = process.argv.slice(2);
const B = { w: 108, e: 148, s: 26, n: 50 };
const gj = JSON.parse(fs.readFileSync(src, "utf8"));
const r = (v) => Math.round(v * 100) / 100;
const res = [];
for (const f of gj.features) {
  const p = f.properties;
  const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  const keep = [];
  for (const poly of polys) {
    const ring = poly[0];
    if (!ring.some(([x, y]) => x >= B.w && x <= B.e && y >= B.s && y <= B.n)) continue;
    keep.push(ring.map(([x, y]) => [r(x), r(y)]));
  }
  if (keep.length) res.push({ iso: p.ADM0_A3 || p.ISO_A3, name: p.NAME, rings: keep });
}
fs.writeFileSync(out, JSON.stringify(res));
console.log(res.map((c) => `${c.iso}:${c.rings.length}`).join(" "), (fs.statSync(out).size / 1024).toFixed(0) + " KB");
