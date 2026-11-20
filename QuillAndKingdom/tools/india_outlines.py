"""04 India: present-day outlines for the film's maps, from Natural Earth 1:50m (public domain).

Natural Earth's default view draws India and Pakistan along the lines each actually administers (the Line of Control
in Kashmir; Aksai Chin with China). The film keeps those fills, and lays the whole former princely state of Jammu and
Kashmir over them as one hatched "disputed" region (approximate, like every border on the channel's maps), with the
Line of Control drawn as a dashed line — the same treatment as Crimea (01 Russia) and the Golan (03 Israel).
India and Pakistan each claim all of it; China holds Aksai Chin, which India claims.

Usage: python -I -X utf8 india_outlines.py   → public/maps/outline-in.json {name: rings}  (+ "loc": [line points])
The film's coastline mask public/maps/outline-in-land.json (all Natural Earth country rings in lon -5..135, lat -20..58)
was made once with a short inline script (see Stories/04_India/plan.md).
"""
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))
MAPS = os.path.join(HERE, "..", "public", "maps")

# the former princely state of Jammu and Kashmir, incl. Gilgit-Baltistan and Aksai Chin (approximate)
KASHMIR = [(73.3, 32.9), (73.6, 33.6), (73.4, 34.3), (73.0, 34.9), (72.6, 35.4), (72.5, 36.0), (73.0, 36.6), (74.0, 36.9),
           (74.9, 37.05), (75.8, 36.9), (76.5, 36.0), (77.8, 35.6), (78.4, 35.9), (79.5, 35.9), (80.3, 35.5), (80.2, 34.9),
           (79.0, 34.3), (78.75, 34.0), (78.9, 33.4), (79.2, 32.8), (78.7, 32.5), (78.3, 32.5), (77.8, 32.6), (77.0, 32.9),
           (76.3, 32.8), (75.9, 32.5), (75.6, 32.3), (75.0, 32.25), (74.6, 32.5), (74.2, 32.6), (73.7, 32.7), (73.3, 32.9)]


def rings(feature):
    g = feature["geometry"]
    polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
    return [p[0] for p in polys]


def main():
    g = json.load(open(os.path.join(MAPS, "ne_50m_admin_0_countries.geojson"), encoding="utf-8"))
    by = {f["properties"]["ADMIN"]: f for f in g["features"]}
    out = {}
    for name, key in (("India", "india"), ("Pakistan", "pakistan"), ("Bangladesh", "bangladesh"), ("Afghanistan", "afghanistan"),
                      ("Nepal", "nepal"), ("Sri Lanka", "sriLanka"), ("Bhutan", "bhutan"), ("Myanmar", "myanmar"), ("Iran", "iran"),
                      ("China", "china"), ("Siachen Glacier", "siachen")):
        out[key] = rings(by[name])
    out["kashmir"] = [KASHMIR]
    # Line of Control ≈ India's administered edge from the Chenab (near Jammu) to the Siachen area (NJ9842)
    india = max(rings(by["India"]), key=len)
    i0 = min(range(len(india)), key=lambda i: (india[i][0] - 74.66) ** 2 + (india[i][1] - 32.52) ** 2)
    i1 = min(range(len(india)), key=lambda i: (india[i][0] - 77.85) ** 2 + (india[i][1] - 35.46) ** 2)
    seg = india[i0:i1 + 1] if i0 < i1 else india[i1:i0 + 1][::-1]
    out = {k: [[[round(x, 4), round(y, 4)] for x, y in ring] for ring in v] for k, v in out.items()}
    out["loc"] = [[[round(x, 4), round(y, 4)] for x, y in seg]]
    json.dump(out, open(os.path.join(MAPS, "outline-in.json"), "w"), separators=(",", ":"))
    print({k: [len(x) for x in v] for k, v in out.items()})


if __name__ == "__main__":
    main()
