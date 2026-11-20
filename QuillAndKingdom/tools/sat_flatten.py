"""Remove the patchwork look of an EOX Sentinel-2 cloudless crop (the 2016 mosaic has visible rectangular tiles of
different brightness over India): keep EOX's fine detail, take the broad colour from NASA Blue Marble (seamless).

    out = EOX - blur(EOX) + blur(BlueMarble)      (per channel, Gaussian blur radius r px)

The tile edges become faint lines instead of big light/dark rectangles. Blue Marble is cut with tools/crop_map.py on
the same bounds and parallel (same projection), then resized to the EOX image.

Usage: py -3.11 -I -X utf8 sat_flatten.py <map name> [--radius 40]   (rewrites public/maps/<name>.jpg; keeps
<name>-raw.jpg the first time; the json gets "flattened": true and a Blue Marble credit line)
Needs Pillow + numpy.
"""
import json, os, subprocess, sys

import numpy as np
from PIL import Image, ImageFilter

Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
MAPS = os.path.join(HERE, "..", "public", "maps")


def main():
    a = sys.argv[1:]
    name = a[0]
    r = float(a[a.index("--radius") + 1]) if "--radius" in a else 40.0
    meta_p = os.path.join(MAPS, f"{name}.json")
    meta = json.load(open(meta_p, encoding="utf-8"))
    raw = os.path.join(MAPS, f"{name}-raw.jpg")
    src = os.path.join(MAPS, f"{name}.jpg")
    if not os.path.exists(raw):
        os.replace(src, raw)
    eox = Image.open(raw).convert("RGB")
    tmp = f"_bm_{name}"
    subprocess.run([sys.executable, "-I", "-X", "utf8", os.path.join(HERE, "crop_map.py"), tmp, str(meta["lonW"]), str(meta["lonE"]),
                    str(meta["latS"]), str(meta["latN"]), "--parallel", str(meta["parallel"])], check=True, stdout=subprocess.DEVNULL)
    bm = Image.open(os.path.join(MAPS, f"{tmp}.jpg")).convert("RGB").resize(eox.size, Image.LANCZOS)
    for ext in ("jpg", "json"):
        os.remove(os.path.join(MAPS, f"{tmp}.{ext}"))
    blur = ImageFilter.GaussianBlur(r)
    e = np.asarray(eox, dtype=np.float32)
    eb = np.asarray(eox.filter(blur), dtype=np.float32)
    bb = np.asarray(bm.filter(blur), dtype=np.float32)
    out = np.clip(e - eb + bb, 0, 255).astype(np.uint8)
    Image.fromarray(out).save(src, quality=92)
    meta["flattened"] = True
    meta["source2"] = "broad colour: NASA Blue Marble (public domain)"
    json.dump(meta, open(meta_p, "w", encoding="utf-8"), indent=1)
    print(f"{name}: flattened (r={r}) -> {src}")


if __name__ == "__main__":
    main()
