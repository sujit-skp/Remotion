"""Brighten dark satellite crops (Sentinel-2 / GIBS) in place, once: lifts the shadows and the colour, keeps snow from burning out.
Usage: python -P -X utf8 tools/brighten_map.py fi-nord 0.62 1.25   (name, gamma, colour) ; marks the JSON with "graded" and refuses a second pass."""
import json, os, sys
from PIL import Image, ImageEnhance
M = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "maps"); n, g, c = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
j = json.load(open(f"{M}/{n}.json")); assert not j.get("graded"), "already graded"
im = Image.open(f"{M}/{n}.jpg").convert("RGB").point([round(255 * (v / 255) ** g) for v in range(256)] * 3)
ImageEnhance.Color(im).enhance(c).save(f"{M}/{n}.jpg", quality=90); j["graded"] = [g, c]; json.dump(j, open(f"{M}/{n}.json", "w"), indent=1); print(n, "graded")
