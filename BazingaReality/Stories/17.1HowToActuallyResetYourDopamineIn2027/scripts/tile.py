# tile.py <dir> <prefix> <cols> <rows> : labelled contact sheets sheetN.jpg (640x360 cells)
import sys, glob, os, re
from PIL import Image, ImageDraw, ImageFont
d, pre, C, R = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
fs = sorted(glob.glob(os.path.join(d, pre + "*.png")), key=lambda f: float(re.sub(r".*-([0-9_]+)\.png", r"\1", f).replace("_", ".")))
font = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 26)
for s in range(0, len(fs), C * R):
    sh = Image.new("RGB", (640 * C, 360 * R), "black"); dr = ImageDraw.Draw(sh)
    for k, f in enumerate(fs[s:s + C * R]):
        im = Image.open(f).convert("RGB").resize((640, 360)); x, y = (k % C) * 640, (k // C) * 360
        sh.paste(im, (x, y)); lab = re.sub(r".*-([0-9_]+)\.png", r"\1", f).replace("_", ".")
        dr.rectangle([x, y, x + 110, y + 34], fill="black"); dr.text((x + 6, y + 3), lab, fill="white", font=font)
    sh.save(os.path.join(d, f"sheet{s // (C * R)}.jpg"), quality=88)
print("sheets", (len(fs) + C * R - 1) // (C * R))
