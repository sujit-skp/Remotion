"""05 America: outlines for the film's maps, from Natural Earth 1:50m (public domain), plus hand-drawn historical regions.

Usage: python -I -X utf8 america_outlines.py
  → public/maps/outline-us.json       {name: rings}: every US state (camelCase), groups (colonies13, confederacy, usa48,
                                       usa), countries the film names, approximate historical regions
  → public/maps/outline-us-land.json  {"rings": …}: the coastline mask (all country rings, decimated), with +360° copies
                                       of rings west of −150° so maps that run past 180° (Beringia, Pacific) still clip.
Historical borders are approximate (VIDEO-RULES: "historical borders on the maps are approximate"); the engine clips
fills to the coastline, so hand regions only need to be right on land borders.
"""
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))
MAPS = os.path.join(HERE, "..", "public", "maps")


def rings(feature):
    g = feature["geometry"]
    polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
    return [p[0] for p in polys]


def camel(name):
    w = name.replace(".", "").split()
    return w[0].lower() + "".join(x.capitalize() for x in w[1:])


def decimate(ring, step=0.04):
    out = [ring[0]]
    for x, y in ring[1:]:
        if abs(x - out[-1][0]) + abs(y - out[-1][1]) >= step:
            out.append([x, y])
    if out[-1] != ring[-1]:
        out.append(ring[-1])
    return out if len(out) >= 4 else ring


# approximate historical regions (lon, lat)
HAND = {
    # the United States at the Treaty of Paris, 1783: Atlantic to the Mississippi, Great Lakes to Spanish Florida (approximate)
    "usa1783": [[[-67.0, 47.3], [-69.2, 47.4], [-71.5, 45.0], [-74.7, 45.0], [-76.5, 44.2], [-79.0, 43.3], [-79.0, 42.5],
                 [-83.0, 42.0], [-82.5, 45.3], [-84.5, 46.5], [-89.5, 48.0], [-95.2, 49.0], [-95.2, 47.5], [-91.0, 43.0],
                 [-91.2, 40.0], [-89.5, 37.0], [-90.0, 35.0], [-91.2, 31.0], [-87.5, 31.0], [-84.9, 31.0], [-82.0, 30.6],
                 [-81.4, 30.7], [-75.0, 35.0], [-70.0, 41.5], [-67.0, 44.5], [-67.0, 47.3]]],
    # the Louisiana Purchase, 1803 (approximate)
    "louisiana": [[[-89.6, 29.0], [-91.2, 31.0], [-90.0, 35.0], [-89.5, 37.0], [-91.2, 40.0], [-91.0, 43.0], [-95.2, 47.5],
                   [-95.2, 49.0], [-114.0, 49.0], [-113.0, 46.5], [-111.0, 44.5], [-109.5, 42.0], [-106.5, 40.5],
                   [-105.8, 38.5], [-104.0, 37.0], [-100.0, 37.0], [-100.0, 34.5], [-94.0, 33.5], [-94.0, 31.0],
                   [-93.8, 29.6], [-89.6, 29.0]]],
    # Texas as annexed in 1845 (its claimed borders, approximate)
    "texas1845": [[[-94.0, 29.6], [-94.0, 33.5], [-100.0, 34.5], [-100.0, 36.5], [-103.0, 38.0], [-106.0, 42.0], [-106.6, 40.0],
                   [-106.0, 35.0], [-106.6, 31.8], [-104.5, 29.6], [-103.0, 29.0], [-101.5, 29.8], [-99.5, 27.5], [-97.2, 25.9],
                   [-97.3, 27.5], [-94.0, 29.6]]],
    # the Mexican Cession, 1848 (approximate)
    "cession": [[[-124.5, 42.0], [-111.0, 42.0], [-106.0, 42.0], [-106.6, 40.0], [-106.0, 35.0], [-106.6, 31.8],
                 [-108.2, 31.8], [-111.0, 31.3], [-114.8, 32.5], [-117.1, 32.5], [-124.5, 42.0]]],
    # Spanish lands north of the Rio Grande + Florida, c. 1600s–1700s (approximate)
    "spainNA": [[[-124.5, 40.0], [-106.0, 38.0], [-100.0, 33.0], [-94.0, 29.6], [-97.0, 25.0], [-97.0, 18.0], [-87.0, 15.0],
                 [-83.0, 9.0], [-77.0, 7.5], [-92.0, 14.0], [-105.0, 19.0], [-112.0, 28.0], [-117.0, 32.5], [-124.5, 40.0]],
                [[-87.5, 31.0], [-81.4, 30.7], [-80.0, 25.0], [-82.0, 25.0], [-87.5, 30.2], [-87.5, 31.0]]],
    # New France, c. 1750: the St Lawrence, the Great Lakes and the Mississippi valley (approximate)
    "franceNA": [[[-60.0, 50.0], [-66.0, 49.5], [-70.0, 47.0], [-74.5, 45.2], [-79.0, 44.5], [-82.0, 42.0], [-84.0, 41.0],
                  [-86.0, 38.5], [-88.5, 37.0], [-90.0, 34.0], [-91.2, 31.0], [-89.6, 29.0], [-94.0, 29.6], [-94.5, 33.5],
                  [-96.0, 38.0], [-96.5, 42.0], [-95.0, 47.5], [-90.0, 49.5], [-84.0, 50.5], [-72.0, 50.5], [-60.0, 50.0]]],
    # the southern Great Plains of the Dust Bowl, 1930s (approximate)
    "dustbowl": [[[-104.5, 39.0], [-99.0, 39.0], [-98.5, 36.0], [-99.5, 33.5], [-103.5, 33.0], [-105.0, 35.5], [-104.5, 39.0]]],
    # Beringia's exposed land bridge in the last Ice Age, on the Beringia map's 155..225° frame (approximate)
    "beringia": [[[174.0, 66.5], [180.0, 62.5], [187.0, 58.0], [193.0, 56.5], [198.0, 58.0], [196.0, 63.0], [194.0, 66.5],
                  [190.0, 70.0], [184.0, 71.0], [178.0, 70.0], [174.0, 66.5]]],
}


def main():
    a0 = json.load(open(os.path.join(MAPS, "ne_50m_admin_0_countries.geojson"), encoding="utf-8"))
    a1 = json.load(open(os.path.join(MAPS, "ne_50m_admin_1_states_provinces.geojson"), encoding="utf-8"))
    by = {f["properties"]["ADMIN"]: f for f in a0["features"]}
    out = {}
    states = {}
    for f in a1["features"]:
        if f["properties"].get("admin") == "United States of America":
            states[f["properties"]["name"]] = rings(f)
    for name, r in states.items():
        out[camel(name)] = r
    grp = lambda names: [ring for n in names for ring in states[n]]
    out["colonies13"] = grp(["New Hampshire", "Massachusetts", "Maine", "Rhode Island", "Connecticut", "New York", "New Jersey",
                             "Pennsylvania", "Delaware", "Maryland", "Virginia", "West Virginia", "North Carolina",
                             "South Carolina", "Georgia"])
    out["confederacy"] = grp(["South Carolina", "Mississippi", "Florida", "Alabama", "Georgia", "Louisiana", "Texas",
                              "Virginia", "Arkansas", "North Carolina", "Tennessee"])
    out["seceded7"] = grp(["South Carolina", "Mississippi", "Florida", "Alabama", "Georgia", "Louisiana", "Texas"])
    out["usa48"] = grp([n for n in states if n not in ("Alaska", "Hawaii")])
    for admin, key in (("United States of America", "usa"), ("Mexico", "mexico"), ("Canada", "canada"), ("Cuba", "cuba"),
                       ("Haiti", "haiti"), ("United Kingdom", "uk"), ("France", "france"), ("Germany", "germany"),
                       ("Japan", "japan"), ("North Korea", "northKorea"), ("South Korea", "southKorea"),
                       ("Vietnam", "vietnam"), ("Iraq", "iraq"), ("Afghanistan", "afghanistan"), ("Russia", "russia"),
                       ("Philippines", "philippines"), ("Puerto Rico", "puertoRico"), ("Spain", "spain"), ("China", "china"),
                       ("Italy", "italy"), ("Iran", "iran"), ("Poland", "poland"), ("Ireland", "ireland")):
        out[key] = rings(by[admin])
    out.update(HAND)
    out = {k: [[[round(x, 3), round(y, 3)] for x, y in decimate(ring, 0.02)] for ring in v] for k, v in out.items()}
    json.dump(out, open(os.path.join(MAPS, "outline-us.json"), "w"), separators=(",", ":"))
    land = []
    for f in a0["features"]:
        for ring in rings(f):
            if len(ring) < 4:
                continue
            r = [[round(x, 3), round(y, 3)] for x, y in decimate(ring, 0.05)]
            land.append(r)
            if min(x for x, _ in r) < -150:
                land.append([[round(x + 360, 3), y] for x, y in r])
    json.dump({"rings": land}, open(os.path.join(MAPS, "outline-us-land.json"), "w"), separators=(",", ":"))
    print(len(out), "regions;", len(land), "land rings;",
          os.path.getsize(os.path.join(MAPS, "outline-us.json")) // 1024, "KB +",
          os.path.getsize(os.path.join(MAPS, "outline-us-land.json")) // 1024, "KB")


if __name__ == "__main__":
    main()
