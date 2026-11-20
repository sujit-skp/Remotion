"""Tile stills into labelled contact sheets (4 columns x 3 rows, 640x360 each) for the stills check.

    python -X utf8 scripts/tile.py <dir with OT-PartN-<t>.png> [cols rows]

Writes <dir>/sheet-00.jpg, sheet-01.jpg … The label is the absolute voice time of the still.
"""
import re, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

d = Path(sys.argv[1])
cols = int(sys.argv[2]) if len(sys.argv) > 2 else 4
rows = int(sys.argv[3]) if len(sys.argv) > 3 else 3
W, H = 640, 360
files = sorted((f for f in d.glob("*.png")), key=lambda f: float(re.sub(r"^.*-([0-9_]+)\.png$", r"\1", f.name).replace("_", ".")))
font = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 26)
for f in d.glob("sheet-*.jpg"): f.unlink()
per = cols * rows
for s in range(0, len(files), per):
    sheet = Image.new("RGB", (cols * W, rows * H), "black")
    for k, f in enumerate(files[s:s + per]):
        im = Image.open(f).convert("RGB").resize((W, H))
        dr = ImageDraw.Draw(im)
        lab = re.sub(r"^.*-([0-9_]+)\.png$", r"\1", f.name).replace("_", ".")
        dr.rectangle([0, 0, 110, 34], fill=(0, 0, 0))
        dr.text((6, 3), lab, fill=(255, 255, 255), font=font)
        sheet.paste(im, ((k % cols) * W, (k // cols) * H))
    sheet.save(d / f"sheet-{s // per:02d}.jpg", quality=88)
print(f"{len(files)} stills -> {((len(files) - 1) // per) + 1} sheets in {d}")
