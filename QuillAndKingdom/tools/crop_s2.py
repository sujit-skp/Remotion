"""Cut a sharp satellite base map from EOX Sentinel-2 cloudless (2017, CC BY 4.0) for the SatMap component.

Use it when NASA Blue Marble (tools/crop_map.py, 60 px per degree) is too soft — small countries, valleys, cities.

Usage:
  python -I -X utf8 crop_s2.py <name> <lon_w> <lon_e> <lat_s> <lat_n> --zoom <z> [--year 2017|2016] [--width 3840] [--parallel <deg>]

Tiles: https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2017/default/WGS84/{z}/{row}/{col}.jpg — plate carrée, 256 px,
180/2^z degrees per tile (z7 ≈ 182 px/deg, z10 ≈ 1456, z12 ≈ 5825). Downloaded tiles are cached in %TEMP%/s2tiles.
Projection written out is the same as crop_map.py (equirectangular, x squeezed by cos(parallel)), so the JSON drops
straight into SatMap. Licence: the 2016 and 2017 layers are CC BY 4.0 (2018+ are non-commercial — don't use them).
Credit: "Sentinel-2 cloudless - https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2017)".
--gibs: cut NASA Blue Marble Next Generation (500 m, August 2004, public domain, seamless) from NASA GIBS instead
(EPSG:4326 WMTS, 512 px tiles, 288/2^z degrees per tile, z ≤ 7 ≈ 228 px/deg). Use it where the EOX 2016 mosaic shows
its tile patchwork (India's plains). Credit: "NASA Blue Marble Next Generation, via NASA GIBS".
Needs Pillow.
"""
import io, json, math, os, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
MAPS = os.path.join(HERE, "..", "public", "maps")
CACHE = os.path.join(os.environ.get("TEMP", "/tmp"), "s2tiles")
GIBS = "https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/{layer}/default/2004-08-01/500m/{z}/{row}/{col}.jpeg"
URL = "https://tiles.maps.eox.at/wmts/1.0.0/{layer}/default/WGS84/{z}/{row}/{col}.jpg"
LAYERS = {"2017": "s2cloudless-2017", "2016": "s2cloudless"}  # the only CC BY years
CREDIT = ("Sentinel-2 cloudless - https://s2maps.eu by EOX IT Services GmbH "
          "(Contains modified Copernicus Sentinel data {year}), CC BY 4.0")


def tile(layer, z, row, col, url=None):
    path = os.path.join(CACHE, layer, str(z), f"{row}_{col}.jpg")
    if os.path.exists(path) and os.path.getsize(path) > 0:
        return Image.open(path).convert("RGB")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    req = urllib.request.Request((url or URL).format(layer=layer, z=z, row=row, col=col), headers={"User-Agent": "QuillMapTool/1.0"})
    for attempt in range(5):
        try:
            data = urllib.request.urlopen(req, timeout=60).read()
            open(path, "wb").write(data)
            return Image.open(io.BytesIO(data)).convert("RGB")
        except Exception as e:  # noqa: BLE001 — retry with back-off, then give up loudly
            if attempt == 4:
                raise SystemExit(f"tile {z}/{row}/{col} failed: {e}")
            time.sleep(1.5 * (attempt + 1))


def main():
    a = sys.argv[1:]
    name, lon_w, lon_e, lat_s, lat_n = a[0], *map(float, a[1:5])
    z = int(a[a.index("--zoom") + 1])
    year = a[a.index("--year") + 1] if "--year" in a else "2017"
    gibs = "--gibs" in a
    layer = "BlueMarble_NextGeneration" if gibs else LAYERS[year]
    T = 512 if gibs else 256
    width = int(a[a.index("--width") + 1]) if "--width" in a else 3840
    par = float(a[a.index("--parallel") + 1]) if "--parallel" in a else (lat_s + lat_n) / 2
    td = (288 if gibs else 180) / 2 ** z  # degrees per tile
    c0, c1 = math.floor((lon_w + 180) / td), math.floor((lon_e + 180) / td)
    r0, r1 = math.floor((90 - lat_n) / td), math.floor((90 - lat_s) / td)
    jobs = [(r, c) for r in range(r0, r1 + 1) for c in range(c0, c1 + 1)]
    print(f"{name}: z{z}, {len(jobs)} tiles ({c1 - c0 + 1} x {r1 - r0 + 1})")
    canvas = Image.new("RGB", ((c1 - c0 + 1) * T, (r1 - r0 + 1) * T))
    with ThreadPoolExecutor(4) as ex:
        for (r, c), im in zip(jobs, ex.map(lambda rc: tile(layer, z, *rc, url=GIBS if gibs else None), jobs)):
            canvas.paste(im, ((c - c0) * T, (r - r0) * T))
    ppd = T / td
    box = ((lon_w + 180 - c0 * td) * ppd, (90 - lat_n - r0 * td) * ppd, (lon_e + 180 - c0 * td) * ppd, (90 - lat_s - r0 * td) * ppd)
    height = round(width * (lat_n - lat_s) / ((lon_e - lon_w) * math.cos(math.radians(par))))
    out = canvas.resize((width, height), Image.LANCZOS, box=box)
    os.makedirs(MAPS, exist_ok=True)
    out.save(os.path.join(MAPS, f"{name}.jpg"), quality=90)
    meta = {"lonW": lon_w, "lonE": lon_e, "latS": lat_s, "latN": lat_n, "parallel": par, "width": width, "height": height,
            "source": "NASA Blue Marble Next Generation (August 2004), via NASA GIBS, public domain" if gibs else CREDIT.format(year=year)}
    json.dump(meta, open(os.path.join(MAPS, f"{name}.json"), "w"), indent=1)
    raw = (box[2] - box[0]) / width
    print(f"  -> public/maps/{name}.jpg {width}x{height}  (source px per output px: {raw:.2f}{'  UPSCALED' if raw < 1 else ''})")


if __name__ == "__main__":
    main()
