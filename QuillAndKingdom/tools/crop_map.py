"""Cut a satellite base map for a region out of NASA Blue Marble (public domain) for the SatMap component.

Usage:
  python -I -X utf8 crop_map.py <name> <lon_w> <lon_e> <lat_s> <lat_n> [--width 3840] [--parallel <deg>]

Projection: equirectangular with a standard parallel (default: the middle latitude), i.e. x is squeezed by
cos(parallel) so high-latitude regions don't look stretched. Longitudes may run past 180 (e.g. 20..190 for Russia).
Writes public/maps/<name>.jpg and public/maps/<name>.json ({lonW, lonE, latS, latN, parallel, width, height}).
Needs Pillow (path given by $PYLIB if not installed).
"""
import json, math, os, sys

if os.environ.get("PYLIB"):
    sys.path.insert(0, os.environ["PYLIB"])
from PIL import Image  # noqa: E402

Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
MAPS = os.path.join(HERE, "..", "public", "maps")
SRC = os.path.join(MAPS, "bluemarble-topo-bathy-21600.jpg")


def main():
    a = sys.argv[1:]
    name, lon_w, lon_e, lat_s, lat_n = a[0], *map(float, a[1:5])
    width = int(a[a.index("--width") + 1]) if "--width" in a else 3840
    par = float(a[a.index("--parallel") + 1]) if "--parallel" in a else (lat_s + lat_n) / 2
    im = Image.open(SRC)
    W, H = im.size  # 21600 x 10800, 60 px per degree
    ppd = W / 360
    # source pixels needed; use JPEG draft (1/2, 1/4…) when the output is much smaller than the source
    need = (lon_e - lon_w) * ppd
    scale = 1
    while need / (scale * 2) >= width * 1.1 and scale < 8:
        scale *= 2
    if scale > 1:
        im.draft("RGB", (W // scale, H // scale))
    im = im.convert("RGB")
    w, h = im.size
    ppd = w / 360
    x0 = (lon_w + 180) * ppd
    x1 = (lon_e + 180) * ppd
    y0 = (90 - lat_n) * ppd
    y1 = (90 - lat_s) * ppd
    if x1 <= w:
        crop = im.crop((round(x0), round(y0), round(x1), round(y1)))
    else:  # wraps past 180°: stitch the two pieces
        left = im.crop((round(x0), round(y0), w, round(y1)))
        right = im.crop((0, round(y0), round(x1 - w), round(y1)))
        crop = Image.new("RGB", (left.width + right.width, left.height))
        crop.paste(left, (0, 0))
        crop.paste(right, (left.width, 0))
    k = math.cos(math.radians(par))
    out_w = width
    out_h = round(width * crop.height / (crop.width * k))
    crop = crop.resize((out_w, out_h), Image.LANCZOS)
    os.makedirs(MAPS, exist_ok=True)
    crop.save(os.path.join(MAPS, name + ".jpg"), quality=90)
    meta = {"lonW": lon_w, "lonE": lon_e, "latS": lat_s, "latN": lat_n, "parallel": par, "width": out_w, "height": out_h,
            "source": "NASA Blue Marble Next Generation (July 2004, topo + bathy), public domain"}
    json.dump(meta, open(os.path.join(MAPS, name + ".json"), "w"), indent=1)
    print(name, out_w, "x", out_h, f"(draft 1/{scale})")


if __name__ == "__main__":
    main()
