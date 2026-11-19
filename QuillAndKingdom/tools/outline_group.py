"""Several Natural Earth countries (public domain) in one outline file for SatMap overlays.

Usage:
  python -I -X utf8 outline_group.py <out name> "<ADMIN>,<ADMIN>,..." [--eps 0.05] [--min-area 0.3]
  python -I -X utf8 outline_group.py <out name> --bbox lonW lonE latS latN [--eps 0.08]     (every country touching the box: a land mask)

Rings lying wholly west of -30 get +360 (Alaska, Chukotka), so maps that run past 180° (e.g. 10..235) line up.
Writes public/maps/outline-<out name>.json  {"rings": [[[lon, lat], ...], ...], "names": [...one per ring...]}
"""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from country_outline import MAPS, area, rdp  # noqa: E402


def rings_of(feature, eps, min_area):
    g = feature["geometry"]
    polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
    out = []
    for p in polys:
        # wrap whole rings only (Alaska, Chukotka); a ring straddling -30 (Greenland) stays as it is
        wrap = all(x < -30 for x, _ in p[0])
        r = [[(x + 360 if wrap else x), y] for x, y in p[0]]
        if area(r) >= min_area:
            m = len(r) // 2
            s = rdp(r[: m + 1], eps)[:-1] + rdp(r[m:], eps)
            out.append([[round(x, 3), round(y, 3)] for x, y in s])
    return out


def main():
    a = sys.argv[1:]
    out = a[0]
    eps = float(a[a.index("--eps") + 1]) if "--eps" in a else 0.05
    min_area = float(a[a.index("--min-area") + 1]) if "--min-area" in a else 0.3
    d = json.load(open(os.path.join(MAPS, "ne_50m_admin_0_countries.geojson"), encoding="utf-8"))
    if "--bbox" in a:
        i = a.index("--bbox")
        w, e, s, n = map(float, a[i + 1 : i + 5])
        feats = []
        for f in d["features"]:
            rs = rings_of(f, eps, min_area)
            if any(w <= x <= e and s <= y <= n for r in rs for x, y in r):
                feats.append((f["properties"]["ADMIN"], rs))
    else:
        names = [x.strip() for x in a[1].split(",")]
        by = {f["properties"]["ADMIN"]: f for f in d["features"]}
        missing = [n for n in names if n not in by]
        if missing:
            sys.exit(f"not in Natural Earth: {missing}")
        feats = [(n, rings_of(by[n], eps, min_area)) for n in names]
    rings, labels = [], []
    for name, rs in feats:
        rings += rs
        labels += [name] * len(rs)
    json.dump({"rings": rings, "names": labels, "source": "Natural Earth 1:50m admin-0 (public domain)"},
              open(os.path.join(MAPS, f"outline-{out}.json"), "w"), separators=(",", ":"))
    print(out, len(feats), "countries", len(rings), "rings", sum(len(r) for r in rings), "points")


if __name__ == "__main__":
    main()
