"""Approximate Ottoman extents at chosen dates for the 14 Ottoman Empire terrain maps (VIDEO-RULES §4: a dated map shows
the borders of that date, never today's outlines).

Each era is a union of rough hand-drawn polygons (lon, lat) that may run out over the sea freely; the union is clipped
to real land (Natural Earth 1:50m countries, public domain, public/maps/ne_50m_admin_0_countries.geojson), so the
coastlines come from the data and only the inland borders are hand-placed. Borders are approximate (the description
says so); vassal states (Wallachia, Moldavia, Transylvania, the Crimean Khanate) are included in the coloured area
where the script speaks of the empire's reach.

Usage (from QuillAndKingdom/): python -P -X utf8 tools/ottoman_regions.py
Writes src/stories/ottoman/regions.json  {"<era>": [[[lon, lat], ...], ...], ...}  (outer rings, evenodd fill).
Needs shapely (pip install --user shapely).
"""
import json, os

from shapely.geometry import Polygon, box, shape
from shapely.ops import unary_union

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..")
NE = os.path.join(ROOT, "public", "maps", "ne_50m_admin_0_countries.geojson")
OUT = os.path.join(ROOT, "src", "stories", "ottoman", "regions.json")
BBOX = box(-8, 8, 66, 54)

# Constantinople stayed Byzantine until 1453: cut it out of the earlier eras
CONST = [(28.55, 40.95), (29.12, 40.95), (29.12, 41.3), (28.55, 41.3)]

BALKANS_1683 = [(19.3, 39.6), (19.0, 41.5), (18.4, 42.5), (17.2, 43.4), (15.8, 44.4), (15.8, 45.2), (16.8, 46.4), (17.6, 47.4),
                (18.2, 48.0), (19.9, 48.3), (21.8, 48.4), (23.0, 48.0), (24.6, 47.9), (26.2, 48.4), (26.6, 49.2), (28.4, 49.0),
                (30.4, 48.2), (30.3, 46.0), (29.7, 45.2), (28.7, 44.5), (28.3, 43.0), (28.0, 41.7), (29.3, 41.3), (26.2, 40.6),
                (24.0, 40.2), (23.7, 39.8), (23.2, 37.6), (23.2, 36.3), (21.6, 36.6), (21.0, 38.0), (20.6, 39.0)]
AEGEAN = [(22.8, 35.0), (28.6, 35.0), (28.6, 40.5), (25.5, 40.5), (23.4, 38.5), (22.8, 36.0)]
CRIMEA = [(30.4, 48.0), (31.5, 47.6), (35.0, 47.6), (38.0, 47.6), (39.5, 47.3), (39.0, 46.4), (37.4, 45.3), (36.0, 44.2),
          (33.0, 44.2), (32.2, 45.6), (30.2, 45.8)]
ANATOLIA_LEVANT_IRAQ = [(25.8, 39.9), (26.2, 38.0), (27.0, 36.5), (29.0, 36.0), (32.0, 35.9), (32.0, 34.4), (34.8, 34.4), (35.0, 32.5),
                        (34.3, 31.3), (34.9, 29.5), (36.5, 29.3), (37.5, 31.5), (39.0, 32.5), (41.0, 33.5), (43.5, 31.5), (46.5, 30.0),
                        (48.5, 29.9), (48.0, 31.0), (47.0, 32.5), (46.0, 33.5), (45.4, 35.0), (45.9, 35.8), (44.8, 37.2), (44.4, 38.4),
                        (44.0, 39.5), (43.6, 41.0), (42.6, 41.6), (41.5, 41.6), (40.5, 41.4), (37.0, 41.4), (35.0, 42.2), (33.0, 42.1),
                        (31.0, 41.3), (29.2, 41.3), (28.0, 41.6), (26.2, 41.7), (26.0, 40.6)]
HEJAZ = [(34.9, 29.4), (36.6, 29.2), (38.2, 27.0), (39.7, 24.6), (40.6, 22.5), (41.6, 19.6), (41.0, 19.0), (39.0, 20.5), (37.2, 24.0),
         (35.5, 27.5)]
EGYPT = [(24.9, 31.7), (34.3, 31.4), (34.9, 29.5), (34.0, 27.5), (36.9, 22.0), (25.0, 22.0)]
TRIPOLI = [(25.0, 31.8), (25.0, 29.5), (19.0, 29.0), (15.0, 29.5), (11.5, 30.5), (10.2, 31.8), (11.6, 33.2), (15.0, 33.0), (20.0, 33.0)]
TUNIS = [(8.3, 37.0), (11.2, 37.3), (11.4, 33.0), (9.5, 31.5), (7.6, 33.5), (8.3, 35.0)]
ALGIERS = [(8.3, 37.0), (8.3, 34.8), (7.6, 33.5), (3.0, 33.0), (-1.7, 34.2), (-2.2, 35.2), (3.0, 37.2)]

ERAS = {
    # Osman's lordship around Sogut, about 1300
    "osman1300": ([[(29.45, 40.25), (29.7, 40.42), (30.05, 40.5), (30.35, 40.45), (30.62, 40.3), (30.85, 40.05), (30.75, 39.78), (30.45, 39.6), (30.05, 39.62), (29.7, 39.72), (29.45, 39.95)]], [CONST]),
    # after Edirne (c. 1369): Thrace + north-west Anatolia to Ankara; Constantinople still Byzantine
    "e1370": ([[(26.0, 40.3), (26.3, 41.0), (26.2, 41.8), (27.3, 42.1), (28.0, 41.6), (28.4, 41.1)],
               [(26.6, 39.4), (27.0, 40.4), (28.5, 40.4), (29.3, 40.9), (30.6, 41.1), (31.6, 40.9), (33.2, 40.2), (33.0, 39.5),
                (31.0, 39.3), (29.4, 39.2), (27.6, 39.0)]], [CONST]),
    # Bayezid I at his height, before Ankara 1402 (with vassal Serbia)
    "e1402": ([[(19.4, 40.6), (19.7, 42.0), (20.8, 43.2), (22.5, 44.4), (25.0, 43.75), (27.9, 44.1), (28.7, 43.6), (28.1, 41.6),
                (28.6, 41.2), (26.4, 40.6), (24.0, 40.4), (22.9, 39.4), (21.6, 39.2), (20.4, 39.8)],
               [(26.2, 39.8), (26.5, 38.0), (27.2, 37.0), (29.5, 36.5), (32.5, 36.1), (34.5, 36.6), (36.0, 37.2), (38.3, 38.3),
                (39.5, 39.7), (39.0, 41.0), (36.0, 41.8), (33.0, 42.1), (29.5, 41.3), (26.4, 40.7)]], [CONST]),
    # Timur's realm about 1400 (Iran, the Caucasus edge, Central Asia) — approximate
    "timur1400": ([[(42.5, 37.0), (43.8, 40.5), (46.5, 42.5), (50.0, 45.0), (56.0, 46.0), (64.0, 46.0), (64.0, 26.0), (57.0, 25.5),
                    (52.0, 27.0), (48.5, 29.5), (45.5, 32.5), (42.5, 35.0)]], []),
    # Safavid Iran about 1510 (with Iraq, taken 1508) — approximate
    "safavid1510": ([[(43.6, 39.8), (45.5, 41.5), (49.5, 41.8), (53.0, 38.0), (60.0, 37.5), (61.0, 31.0), (62.0, 26.0), (57.0, 25.5),
                      (52.0, 27.0), (48.5, 30.0), (46.0, 32.5), (43.5, 34.5), (42.6, 37.0), (43.8, 39.0)]], []),
    # the Mamluk Sultanate about 1500: Egypt, the Levant, the Hejaz — approximate
    "mamluk1500": ([[(24.9, 31.7), (34.3, 31.4), (34.9, 29.5), (34.0, 27.5), (36.9, 22.0), (25.0, 22.0)],
                    [(34.3, 31.3), (35.0, 32.5), (35.7, 34.5), (35.9, 36.6), (37.5, 37.3), (38.6, 36.9), (40.0, 35.6), (38.6, 33.6),
                     (37.0, 31.0), (36.6, 29.2), (34.9, 29.4)], HEJAZ], []),
    # Selim I's empire at his death, 1520 (with the vassal principalities and the Crimea)
    "e1520": ([[(19.3, 39.6), (19.0, 41.5), (18.4, 42.5), (17.2, 43.4), (15.8, 44.4), (16.5, 45.1), (19.0, 44.9), (21.5, 44.6),
                (22.5, 45.0), (25.5, 45.6), (26.5, 46.5), (26.2, 48.2), (28.2, 48.3), (29.8, 46.4), (29.7, 45.2), (28.7, 44.5),
                (28.3, 43.0), (28.0, 41.7), (29.3, 41.3), (26.2, 40.6), (24.0, 40.2), (23.7, 39.8), (23.2, 37.6), (23.2, 36.3),
                (21.6, 36.6), (21.0, 38.0), (20.6, 39.0)],
               CRIMEA,
               [(25.8, 39.9), (26.2, 38.0), (27.0, 36.5), (29.0, 36.0), (32.0, 35.9), (34.8, 36.3), (35.0, 32.5), (34.3, 31.3),
                (34.9, 29.5), (36.5, 29.3), (37.5, 31.5), (39.0, 33.0), (40.5, 35.0), (42.0, 37.0), (42.5, 38.6), (42.0, 40.0),
                (41.5, 41.6), (40.5, 41.4), (37.0, 41.4), (35.0, 42.2), (33.0, 42.1), (31.0, 41.3), (29.2, 41.3), (28.0, 41.6),
                (26.2, 41.7), (26.0, 40.6)],
               HEJAZ, EGYPT], []),
    # after Karlowitz 1699: Hungary, Transylvania and Podolia lost; the Banat, Wallachia, Moldavia and the Crimea kept
    "e1699": ([[(19.3, 39.6), (19.0, 41.5), (18.4, 42.5), (17.2, 43.4), (15.8, 44.4), (16.5, 45.1), (19.0, 44.9), (20.5, 45.3),
                (21.0, 45.9), (22.5, 45.9), (25.5, 45.6), (26.5, 46.5), (26.2, 48.2), (28.2, 48.3), (30.4, 48.0), (30.3, 46.0),
                (29.7, 45.2), (28.7, 44.5), (28.3, 43.0), (28.0, 41.7), (29.3, 41.3), (26.2, 40.6), (24.0, 40.2), (23.7, 39.8),
                (23.2, 37.6), (23.2, 36.3), (21.6, 36.6), (21.0, 38.0), (20.6, 39.0)],
               AEGEAN, CRIMEA, ANATOLIA_LEVANT_IRAQ, HEJAZ, EGYPT, TRIPOLI, TUNIS, ALGIERS], []),
    # the Crimean Khanate on its own (independent 1774, annexed by Russia 1783)
    "crimea": ([CRIMEA], []),
    # at its widest reach in Europe, before Vienna 1683 (with the vassal states and the North African regencies)
    "e1683": ([BALKANS_1683, AEGEAN, CRIMEA, ANATOLIA_LEVANT_IRAQ, HEJAZ, EGYPT, TRIPOLI, TUNIS, ALGIERS], []),
}


def main():
    feats = json.load(open(NE, encoding="utf-8"))["features"]
    land = unary_union([shape(f["geometry"]).buffer(0) for f in feats]).intersection(BBOX)
    out = {}
    for name, (polys, holes) in ERAS.items():
        g = unary_union([Polygon(p).buffer(0) for p in polys])
        for h in holes:
            g = g.difference(Polygon(h))
        g = g.intersection(land).simplify(0.02, preserve_topology=True)
        parts = list(g.geoms) if hasattr(g, "geoms") else [g]
        rings = [[[round(x, 3), round(y, 3)] for x, y in p.exterior.coords] for p in parts if p.geom_type == "Polygon" and p.area > 0.01]
        out[name] = rings
        print(f"{name:10s} {len(rings):3d} rings, {sum(len(r) for r in rings):5d} points, area {g.area:7.1f} sq deg")
    json.dump(out, open(OUT, "w", encoding="utf-8"), separators=(",", ":"))
    print("->", OUT)


if __name__ == "__main__":
    main()
