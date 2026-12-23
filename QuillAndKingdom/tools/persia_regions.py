"""Approximate extents at chosen dates for the 15 Persia terrain maps (VIDEO-RULES §4: a dated map shows the borders of
that date, never today's outlines).

Each era is a union of rough hand-drawn polygons (lon, lat) that may run out over the sea freely; the union is clipped
to real land (Natural Earth 1:50m countries, public domain, public/maps/ne_50m_admin_0_countries.geojson), so the
coastlines come from the data and only the inland borders are hand-placed. Borders are approximate (the description
says so). "iran" = today's Iran straight from Natural Earth.

Usage (from QuillAndKingdom/): python -P -X utf8 tools/persia_regions.py
Writes src/stories/persia/regions.json  {"<era>": [[[lon, lat], ...], ...], ...}  (outer rings, evenodd fill).
Needs shapely (pip install --user shapely).
"""
import json, os

from shapely.geometry import Polygon, box, shape
from shapely.ops import unary_union

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..")
NE = os.path.join(ROOT, "public", "maps", "ne_50m_admin_0_countries.geojson")
OUT = os.path.join(ROOT, "src", "stories", "persia", "regions.json")
BBOX = box(18, 12, 78, 47)

# Achaemenid Empire at its widest, c. 500 BC (Darius I): Thrace + Anatolia + Levant + Egypt + Mesopotamia + Iran +
# Central Asia to the Jaxartes + the Indus valley
ACH = [
    [(22.0, 41.0), (26.5, 42.5), (28.8, 44.0), (29.5, 41.4), (36.0, 41.8), (41.5, 41.6), (44.0, 42.6), (47.5, 41.8),
     (50.0, 40.6), (53.0, 40.0), (56.0, 41.6), (60.0, 43.5), (64.0, 43.0), (68.5, 42.5), (71.0, 41.0), (71.5, 38.0),
     (72.5, 36.0), (74.5, 34.0), (74.0, 30.5), (71.5, 27.0), (69.0, 24.0), (66.0, 24.5), (60.0, 24.5), (57.0, 25.0),
     (53.0, 26.0), (50.0, 28.5), (48.0, 29.5), (46.0, 30.0), (43.0, 31.0), (39.5, 31.5), (37.0, 29.5), (35.0, 29.0),
     (34.5, 28.0), (33.0, 26.0), (32.5, 24.0), (31.0, 22.0), (29.0, 22.5), (28.5, 26.0), (25.0, 29.5), (24.5, 32.0),
     (28.0, 34.0), (26.0, 35.5), (25.5, 37.5), (25.0, 40.0), (22.0, 41.0)],
]
# Sasanian Empire c. 600 (before Khosrow II's conquests): Mesopotamia + the plateau + the Caucasus south of the range +
# Central Asia to the Oxus
SAS = [
    [(38.5, 37.0), (41.5, 38.5), (42.5, 41.5), (45.0, 42.5), (48.5, 42.0), (50.0, 40.5), (53.5, 40.0), (56.0, 39.5),
     (60.0, 40.0), (63.0, 39.0), (66.5, 37.5), (69.0, 36.5), (70.0, 33.5), (68.5, 30.0), (67.0, 25.5), (62.0, 25.0),
     (57.0, 25.0), (53.0, 26.0), (50.0, 28.5), (48.0, 29.5), (46.0, 29.5), (44.0, 30.5), (41.5, 32.0), (39.5, 34.5),
     (38.5, 37.0)],
]
# Safavid Iran c. 1600 (Abbas I): the plateau, the Caucasus khanates to Georgia, Herat and Kandahar, Iraq lost again
SAF = [
    [(44.0, 39.6), (43.6, 41.2), (46.5, 41.9), (48.5, 41.8), (50.0, 40.5), (53.0, 39.5), (55.5, 38.2), (57.5, 38.0),
     (60.5, 36.8), (62.5, 35.5), (63.5, 34.5), (65.0, 33.5), (66.5, 31.5), (65.5, 29.5), (62.0, 26.5), (61.5, 25.0),
     (57.5, 25.5), (54.0, 26.5), (51.0, 27.8), (49.0, 30.0), (48.0, 30.5), (47.5, 31.5), (46.2, 33.0), (45.5, 34.0),
     (45.8, 35.8), (44.8, 37.2), (44.3, 38.4), (44.0, 39.6)],
]
# Qajar Iran before 1813: today's Iran + the Caucasus khanates (Erivan, Nakhchivan, Karabakh, Shirvan, Baku, Ganja,
# Talysh) up to the Caucasus range; Georgia under Russia since 1801 is left out
QAJ1800 = [
    [(44.0, 39.6), (43.4, 41.0), (45.0, 41.2), (46.5, 41.3), (47.8, 41.6), (48.8, 41.9), (49.8, 40.6), (49.3, 39.0),
     (48.6, 38.4), (48.0, 38.5), (46.5, 38.9), (45.0, 39.4), (44.0, 39.6)],
]
# the lands lost in 1813 + 1828 (for the red "lost" overlay)
LOST = QAJ1800

CONSTANTINOPLE_CUT = None


def land():
    gj = json.load(open(NE, encoding="utf-8"))
    return unary_union([shape(f["geometry"]) for f in gj["features"]]).intersection(BBOX)


def country(name):
    gj = json.load(open(NE, encoding="utf-8"))
    for f in gj["features"]:
        if f["properties"].get("NAME") == name or f["properties"].get("ADMIN") == name:
            return shape(f["geometry"])
    raise SystemExit(f"country not found: {name}")


def rings(geom, tol=0.03):
    geom = geom.simplify(tol, preserve_topology=True)
    polys = [geom] if geom.geom_type == "Polygon" else list(geom.geoms)
    out = []
    for p in polys:
        if p.area < 0.05:
            continue
        out.append([[round(x, 3), round(y, 3)] for x, y in p.exterior.coords])
    return out


def main():
    L = land()
    iran = country("Iran")
    eras = {
        "ach500": unary_union([Polygon(p) for p in ACH]).intersection(L),
        "sas600": unary_union([Polygon(p) for p in SAS]).intersection(L),
        "saf1600": unary_union([Polygon(p) for p in SAF]).intersection(L),
        "qaj1800": unary_union([iran, *[Polygon(p) for p in QAJ1800]]).intersection(L),
        "lost1828": unary_union([Polygon(p) for p in LOST]).difference(iran).intersection(L),
        "iran": iran,
    }
    data = {k: rings(v) for k, v in eras.items()}
    json.dump(data, open(OUT, "w", encoding="utf-8"))
    for k, v in data.items():
        print(f"{k:9s} {len(v)} rings, {sum(len(r) for r in v)} points")


if __name__ == "__main__":
    main()
