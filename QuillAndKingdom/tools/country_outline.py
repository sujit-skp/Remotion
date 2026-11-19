"""Extract one country's outline from Natural Earth (public domain) as simplified [lon, lat] rings for SatMap.

Usage: python -I -X utf8 country_outline.py <ADMIN name> <out name> [--min-area 0.5] [--eps 0.05] [--wrap]
--wrap: add 360 to negative longitudes (Russia's Chukotka sits past 180°).
Writes public/maps/outline-<out name>.json  {"rings": [[[lon, lat], ...], ...]}
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
MAPS = os.path.join(HERE, "..", "public", "maps")


def area(r):
    return abs(sum(r[i][0] * r[i - 1][1] - r[i - 1][0] * r[i][1] for i in range(len(r)))) / 2


def rdp(pts, eps):
    if len(pts) < 3:
        return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]
    dx, dy = x2 - x1, y2 - y1
    n = (dx * dx + dy * dy) ** 0.5 or 1e-9
    dmax, idx = 0, 0
    for i in range(1, len(pts) - 1):
        d = abs(dy * pts[i][0] - dx * pts[i][1] + x2 * y1 - y2 * x1) / n
        if d > dmax:
            dmax, idx = d, i
    if dmax > eps:
        return rdp(pts[: idx + 1], eps)[:-1] + rdp(pts[idx:], eps)
    return [pts[0], pts[-1]]


def main():
    a = sys.argv[1:]
    admin, out = a[0], a[1]
    min_area = float(a[a.index("--min-area") + 1]) if "--min-area" in a else 0.5
    eps = float(a[a.index("--eps") + 1]) if "--eps" in a else 0.05
    wrap = "--wrap" in a
    d = json.load(open(os.path.join(MAPS, "ne_50m_admin_0_countries.geojson"), encoding="utf-8"))
    f = next(x for x in d["features"] if x["properties"].get("ADMIN") == admin)
    g = f["geometry"]
    polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
    rings = []
    for p in polys:
        r = [[(x + 360 if wrap and x < 0 else x), y] for x, y in p[0]]
        if area(r) >= min_area:
            # a closed ring starts and ends on the same point, so simplify its two halves separately
            m = len(r) // 2
            s = rdp(r[: m + 1], eps)[:-1] + rdp(r[m:], eps)
            rings.append([[round(x, 3), round(y, 3)] for x, y in s])
    json.dump({"rings": rings, "source": "Natural Earth 1:50m admin-0 (public domain)"},
              open(os.path.join(MAPS, f"outline-{out}.json"), "w"))
    print(out, len(rings), "rings", sum(len(r) for r in rings), "points")


if __name__ == "__main__":
    main()
