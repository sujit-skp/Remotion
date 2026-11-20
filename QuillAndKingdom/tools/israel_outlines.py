"""03 Israel: present-day outlines for the film's maps, from Natural Earth 1:50m (public domain).

Natural Earth draws Israel with the Golan Heights inside one ring (its de-facto view). The film shows the 1949 Green
Line instead, with the Golan, East Jerusalem and the West Bank as occupied/disputed (hatched), like Crimea in 01 Russia.
So the Israel ring is cut along the Golan's western edge (upper Jordan, east shore of the Sea of Galilee — the line is
approximate, like every border on the channel's maps) into `israel` (within the Green Line) and `golan`.
"Palestine" in Natural Earth = `gaza` (small ring) + `westBank` (large ring, East Jerusalem included).

Usage: python -I -X utf8 israel_outlines.py   → public/maps/outline-il.json {name: rings}
"""
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))
MAPS = os.path.join(HERE, "..", "public", "maps")

# Golan's western edge, north to south (approximate): Banias corner → upper Jordan → east shore of the Sea of Galilee
# → the Yarmouk mouth. Starts and ends on Natural Earth's own Israel ring points.
GOLAN_WEST = [(35.603, 33.241), (35.625, 33.20), (35.62, 33.10), (35.63, 32.91), (35.645, 32.84), (35.64, 32.76), (35.62, 32.70), (35.611, 32.682)]


def rings(feature):
    g = feature["geometry"]
    polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
    return [p[0] for p in polys]


def main():
    g = json.load(open(os.path.join(MAPS, "ne_50m_admin_0_countries.geojson"), encoding="utf-8"))
    by = {f["properties"]["ADMIN"]: f for f in g["features"]}
    r = [tuple(round(c, 4) for c in pt) for pt in rings(by["Israel"])[0]]
    near = lambda a, b: abs(a[0] - b[0]) < 0.002 and abs(a[1] - b[1]) < 0.002
    i_south = next(i for i, p in enumerate(r) if near(p, GOLAN_WEST[-1]))  # Yarmouk mouth
    i_north = next(i for i, p in enumerate(r) if near(p, GOLAN_WEST[0]))  # Banias corner
    assert i_south < i_north, (i_south, i_north)
    israel = r[i_south:i_north + 1] + GOLAN_WEST[1:-1] + [r[i_south]]
    golan = r[i_north:-1] + r[0:i_south + 1] + GOLAN_WEST[-2:0:-1] + [r[i_north]]
    pal = sorted(rings(by["Palestine"]), key=len)
    out = {
        "israel": [israel],
        "golan": [golan],
        "gaza": [pal[0]],
        "westBank": [pal[1]],
    }
    for name, key in (("Egypt", "egypt"), ("Syria", "syria"), ("Iraq", "iraq"), ("Jordan", "jordan"), ("Lebanon", "lebanon"), ("Saudi Arabia", "saudi")):
        out[key] = rings(by[name])
    out = {k: [[[round(x, 4), round(y, 4)] for x, y in ring] for ring in v] for k, v in out.items()}
    json.dump(out, open(os.path.join(MAPS, "outline-il.json"), "w"), separators=(",", ":"))
    print({k: [len(x) for x in v] for k, v in out.items()})


if __name__ == "__main__":
    main()
