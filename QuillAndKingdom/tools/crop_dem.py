"""Cut a land + seabed height grid (metres) for a 3D terrain shot, on the same grid as a crop_s2.py satellite crop.

Usage (from QuillAndKingdom/):
  python -P -X utf8 tools/crop_dem.py <name> --sat <satname> [--zoom 8] [--width 1536] [--dem-coast]
  --dem-coast: coastline from the heights only (no photo-based lift/sink); use where coastal water is muddy.

Reads public/maps/<satname>.json (bbox + parallel, written by crop_s2.py) and writes:
  public/maps/<name>.bin   Float32 little-endian heights, row 0 = north, width x height
  public/maps/<name>.json  {width, height, lonW, lonE, latS, latN, parallel, min, max, source}
  public/maps/<satname>-fill.jpg  the satellite crop with its sea pixels painted over with nearby land colour,
                                  so the coastline in the shot comes only from the heights (no dark fringe)
Heights: AWS Terrain Tiles (terrarium PNG, Web Mercator; land SRTM/EU-DEM/GMTED, sea ETOPO1/GEBCO-derived),
https://registry.opendata.aws/terrain-tiles/ . The coastline is made to agree with the satellite image: land in the
image between -8 and 0 m (Dutch polders, the Fens) is lifted to +1 m, sea in the image above 0 m is set to -1 m.
"""
import io, json, math, os, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor

import numpy as np
from PIL import Image, ImageFilter
from scipy.ndimage import binary_dilation

HERE = os.path.dirname(os.path.abspath(__file__))
MAPS = os.path.join(HERE, "..", "public", "maps")
CACHE = os.path.join(os.environ.get("TEMP", "/tmp"), "terrarium")
URL = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"


def tile(z, x, y):
    path = os.path.join(CACHE, str(z), f"{x}_{y}.png")
    if not (os.path.exists(path) and os.path.getsize(path) > 0):
        os.makedirs(os.path.dirname(path), exist_ok=True)
        req = urllib.request.Request(URL.format(z=z, x=x, y=y), headers={"User-Agent": "QuillMapTool/1.0"})
        for attempt in range(5):
            try:
                open(path, "wb").write(urllib.request.urlopen(req, timeout=60).read())
                break
            except Exception as e:  # noqa: BLE001
                if attempt == 4:
                    raise SystemExit(f"tile {z}/{x}/{y} failed: {e}")
                time.sleep(1.5 * (attempt + 1))
    a = np.asarray(Image.open(path).convert("RGB"), dtype=np.float64)
    return a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768


def merc(lon, lat, z):
    n = 2 ** z
    x = (lon + 180) / 360 * n
    y = (1 - np.log(np.tan(np.radians(lat)) + 1 / np.cos(np.radians(lat))) / math.pi) / 2 * n
    return x, y


def main():
    a = sys.argv[1:]
    name = a[0]
    sat = a[a.index("--sat") + 1]
    z = int(a[a.index("--zoom") + 1]) if "--zoom" in a else 8
    width = int(a[a.index("--width") + 1]) if "--width" in a else 1536
    m = json.load(open(os.path.join(MAPS, f"{sat}.json")))
    lonW, lonE, latS, latN, par = m["lonW"], m["lonE"], m["latS"], m["latN"], m["parallel"]
    height = round(width * m["height"] / m["width"])

    x0, y0 = merc(lonW, latN, z)
    x1, y1 = merc(lonE, latS, z)
    cx = range(int(math.floor(x0)), int(math.floor(x1)) + 1)
    cy = range(int(math.floor(y0)), int(math.floor(y1)) + 1)
    jobs = [(x, y) for y in cy for x in cx]
    print(f"{name}: z{z}, {len(jobs)} terrain tiles")
    mosaic = np.zeros((len(cy) * 256, len(cx) * 256))
    with ThreadPoolExecutor(4) as ex:
        for (x, y), t in zip(jobs, ex.map(lambda j: tile(z, *j), jobs)):
            mosaic[(y - cy[0]) * 256:(y - cy[0] + 1) * 256, (x - cx[0]) * 256:(x - cx[0] + 1) * 256] = t

    # output pixel centres -> lon/lat (equirectangular, same as crop_s2) -> mosaic pixel, bilinear
    lon = lonW + (np.arange(width) + 0.5) / width * (lonE - lonW)
    lat = latN - (np.arange(height) + 0.5) / height * (latN - latS)
    LON, LAT = np.meshgrid(lon, lat)
    mx, my = merc(LON, LAT, z)
    px = (mx - cx[0]) * 256 - 0.5
    py = (my - cy[0]) * 256 - 0.5
    ix = np.clip(np.floor(px).astype(int), 0, mosaic.shape[1] - 2)
    iy = np.clip(np.floor(py).astype(int), 0, mosaic.shape[0] - 2)
    fx = np.clip(px - ix, 0, 1)
    fy = np.clip(py - iy, 0, 1)
    h = (mosaic[iy, ix] * (1 - fx) * (1 - fy) + mosaic[iy, ix + 1] * fx * (1 - fy)
         + mosaic[iy + 1, ix] * (1 - fx) * fy + mosaic[iy + 1, ix + 1] * fx * fy)

    # sea mask from the satellite image (Sentinel-2 cloudless sea is dark navy)
    img = Image.open(os.path.join(MAPS, f"{sat}.jpg")).convert("RGB")
    s = np.asarray(img, dtype=np.float32)
    lum = s.mean(axis=2)
    # dark navy open sea, plus the lighter teal coastal band (blue >= green, blue > red)
    sea_px = ((lum < 75) & (s[..., 2] > s[..., 1] + 4) & (s[..., 2] > s[..., 0] + 8)) |              ((lum < 140) & (s[..., 2] >= s[..., 1]) & (s[..., 2] > s[..., 0] + 6))
    sea_img = Image.fromarray((sea_px * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5))
    sea_frac = np.asarray(sea_img.resize((width, height), Image.BOX), dtype=np.float32) / 255
    lifted = (sea_frac < 0.5) & (h <= 0) & (h > -8)  # polders sit at most a few metres below 0
    near_sea = binary_dilation(h < 0, iterations=3)  # inland dark forest/shadow pixels must not become sea
    sunk = (sea_frac >= 0.5) & (h > 0) & (h < 5) & near_sea
    if "--dem-coast" in a:  # trust the heights (muddy coastal water looks like land in the photo: China, Thames)
        lifted[:] = False
        sunk[:] = False
        sea_img = Image.fromarray(np.zeros_like(sea_px, dtype=np.uint8))
    h[lifted] = 1.0
    h[sunk] = -1.0
    print(f"  coast fix: {lifted.sum()} cells lifted to +1 m, {sunk.sum()} cells set to -1 m")

    os.makedirs(MAPS, exist_ok=True)
    h.astype("<f4").tofile(os.path.join(MAPS, f"{name}.bin"))
    json.dump({"width": width, "height": height, "lonW": lonW, "lonE": lonE, "latS": latS, "latN": latN, "parallel": par,
               "min": float(h.min()), "max": float(h.max()),
               "source": "AWS Terrain Tiles (Mapzen terrarium; ETOPO1/GEBCO, SRTM, EU-DEM, GMTED), registry.opendata.aws/terrain-tiles"},
              open(os.path.join(MAPS, f"{name}.json"), "w"), indent=1)

    # satellite with sea painted over by nearby land colour (normalised convolution at growing radii)
    h_up = np.asarray(Image.fromarray(h.astype(np.float32)).resize(img.size, Image.BILINEAR))
    sea_full = (np.asarray(sea_img, dtype=np.float32) / 255 > 0.5) | (h_up < 0.5)
    land = (~sea_full).astype(np.float32)
    out = s.copy()
    todo = sea_full.copy()
    small = (img.width // 4, img.height // 4)
    for r in (2, 6, 16, 40, 100):
        wsum = np.asarray(Image.fromarray((land * 255).astype(np.uint8)).resize(small, Image.BOX)
                          .filter(ImageFilter.GaussianBlur(r)).resize(img.size, Image.BILINEAR), dtype=np.float32) / 255
        for c in range(3):
            num = np.asarray(Image.fromarray((s[..., c] * land).astype(np.uint8)).resize(small, Image.BOX)
                             .filter(ImageFilter.GaussianBlur(r)).resize(img.size, Image.BILINEAR), dtype=np.float32)
            fill = num / np.maximum(wsum, 1e-3)
            ok = todo & (wsum > 0.02)
            out[..., c][ok] = fill[ok]
        todo &= ~(wsum > 0.02)
    out[todo] = s[~sea_full].mean(axis=0)
    Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save(os.path.join(MAPS, f"{sat}-fill.jpg"), quality=90)
    print(f"  -> public/maps/{name}.bin {width}x{height}, {h.min():.0f}..{h.max():.0f} m; public/maps/{sat}-fill.jpg")


if __name__ == "__main__":
    main()
