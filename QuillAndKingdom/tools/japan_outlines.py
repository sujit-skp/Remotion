"""07 Japan: outlines for the film's maps, from Natural Earth 1:50m (public domain), plus hand-drawn historical regions.

Usage: python -I -X utf8 japan_outlines.py
  → public/maps/outline-jp.json  {name: rings}: the countries the film names + approximate historical regions.
The coastline mask is the global one from 05 America (public/maps/outline-us-land.json, with +360° copies for maps that
run past 180°). Historical borders are approximate (VIDEO-RULES); the engine clips fills to the coastline, so hand
regions only need to be right on land borders.
"""
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))
MAPS = os.path.join(HERE, "..", "public", "maps")


def rings(feature):
    g = feature["geometry"]
    polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
    return [p[0] for p in polys]


def decimate(ring, step=0.02):
    out = [ring[0]]
    for x, y in ring[1:]:
        if abs(x - out[-1][0]) + abs(y - out[-1][1]) >= step:
            out.append([x, y])
    if out[-1] != ring[-1]:
        out.append(ring[-1])
    return out if len(out) >= 4 else ring


# approximate historical regions (lon, lat)
HAND = {
    # Manchukuo, 1932–45 (approximate: Manchuria + Rehe)
    "manchukuo": [[[117.0, 40.2], [119.5, 39.9], [121.5, 40.8], [124.3, 40.0], [126.0, 41.4], [128.3, 41.6], [130.6, 42.4],
                   [131.0, 44.8], [133.0, 45.0], [135.0, 48.4], [131.0, 47.7], [127.5, 49.8], [125.5, 53.0], [121.0, 53.3],
                   [119.5, 50.3], [116.5, 49.8], [117.8, 46.5], [119.5, 46.6], [117.0, 44.0], [116.0, 42.0], [117.0, 40.2]]],
}


def shared_run(ring, other):
    """The points of `ring` that also lie on `other` (a shared land border), in `ring`'s order, as one unbroken run."""
    on = {(round(x, 6), round(y, 6)) for r in other for x, y in r}
    pts = ring[:-1] if ring[0] == ring[-1] else ring
    flags = [(round(x, 6), round(y, 6)) in on for x, y in pts]
    if all(flags) or not any(flags):
        return []
    start = next(i for i in range(len(pts)) if flags[i] and not flags[i - 1])
    run = []
    i = start
    while flags[i % len(pts)]:
        run.append(pts[i % len(pts)])
        i += 1
    return run


def merge_pair(a, b):
    """Join two polygons that share one border run into one ring (so no inner border is stroked)."""
    a = a[:-1] if a[0] == a[-1] else a
    b = b[:-1] if b[0] == b[-1] else b
    run = shared_run(a + [a[0]], [b])
    ends = (run[0], run[-1])
    def arc(r, first, last):
        # the open path of ring r from `first` to `last` that avoids the shared run
        i = r.index(first)
        out = [r[i]]
        step = 1 if r[(i + 1) % len(r)] not in run else -1
        while out[-1] != last:
            i = (i + step) % len(r)
            out.append(r[i])
        return out
    pa = arc(a, ends[1], ends[0])
    pb = arc(b, ends[0], ends[1])
    return pa + pb[1:]


def main():
    a0 = json.load(open(os.path.join(MAPS, "ne_50m_admin_0_countries.geojson"), encoding="utf-8"))
    by = {f["properties"]["ADMIN"]: f for f in a0["features"]}
    out = {}
    for admin, key in (("Japan", "japan"), ("North Korea", "northKorea"), ("South Korea", "southKorea"), ("China", "china"),
                       ("Taiwan", "taiwan"), ("Russia", "russia"), ("Mongolia", "mongolia"),
                       ("United States of America", "usa"), ("Philippines", "philippines"), ("Indonesia", "indonesia"),
                       ("Malaysia", "malaysia"), ("Vietnam", "vietnam"), ("Myanmar", "myanmar"), ("Thailand", "thailand"),
                       ("India", "india"), ("Portugal", "portugal"), ("Netherlands", "netherlands"),
                       ("United Kingdom", "uk"), ("France", "france"), ("Germany", "germany"), ("Italy", "italy"),
                       ("Spain", "spain"), ("Papua New Guinea", "png"), ("South Africa", "southAfrica"),
                       ("Pakistan", "pakistan"), ("Bangladesh", "bangladesh")):
        out[key] = rings(by[admin])
    # British India in the 1860s ≈ today's India + Pakistan + Bangladesh, as one outline (no modern borders inside)
    big = lambda rs: max(rs, key=len)
    ind, pak, ban = big(out["india"]), big(out["pakistan"]), big(out["bangladesh"])
    bi = merge_pair(merge_pair(ind, pak), ban)
    out["britishIndia"] = [bi] + [r for r in out["india"] if r is not ind] + [r for r in out["bangladesh"] if r is not ban]
    # Korea before 1945 = one country: one merged outline (no modern North/South line on the 1592, 1894, 1910, 1941 maps)
    nk, sk = out["northKorea"], out["southKorea"]
    out["korea"] = [merge_pair(nk[0], sk[0]), *nk[1:], *sk[1:]]
    out.update(HAND)
    # Manchukuo's south-east edge = the real China–Korea border (Yalu → Tumen), so its fill neither overlaps Korea nor
    # leaves a gap; the rest of its outline stays hand-drawn
    yalu = shared_run(nk[0], out["china"])
    if yalu[0][0] > yalu[-1][0]:  # west (Yalu mouth) → east (Tumen)
        yalu = yalu[::-1]
    m = out["manchukuo"][0]
    w = m.index([121.5, 40.8])
    e = m.index([130.6, 42.4])
    out["manchukuo"] = [m[: w + 1] + [list(p) for p in yalu] + m[e + 1:]]
    out = {k: [[[round(x, 3), round(y, 3)] for x, y in decimate(ring)] for ring in v] for k, v in out.items()}
    json.dump(out, open(os.path.join(MAPS, "outline-jp.json"), "w"), separators=(",", ":"))
    print(len(out), "regions;", os.path.getsize(os.path.join(MAPS, "outline-jp.json")) // 1024, "KB")


if __name__ == "__main__":
    main()
