#!/usr/bin/env bash
# Story 18.1 contact sheets through the SD-QA comp (one frame per step), GPU path. Run from BazingaReality/:
#   bash "Stories/18.1…/scripts/stills.sh" <bundleDir> <from s> <to s> <step s> <outDir> [scale=0.5]
# → <outDir>/tSSS.SS.jpg (named by film time) + sheet0.jpg … (4×5, labelled).
set -u
B=$1; A=$2; Z=$3; ST=$4; OUT=$5; SC=${6:-0.5}
rm -rf "$OUT/raw"; mkdir -p "$OUT/raw"; rm -f "$OUT"/t*.jpg "$OUT"/sheet*.jpg
N=$(python -c "import math; print(math.ceil(($Z-$A)/$ST-0.02))")  # up to the last second of the part
npx remotion render "$B" SD-QA "$OUT/raw" --sequence --image-format=jpeg --jpeg-quality=90 --frames=0-$((N-1)) --scale=$SC --gl=angle --concurrency=3 \
  --props="{\"qaLayer\":\"all\",\"start\":$A,\"step\":$ST}" --log=info > "$OUT/log.txt" 2>&1 || { grep -aE "Error|error" "$OUT/log.txt" | head -5; }
python -X utf8 - "$OUT" "$A" "$ST" <<'PY'
import sys, glob, os
from PIL import Image, ImageDraw, ImageFont
out, a, st = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
fs = sorted(glob.glob(out + "/raw/*.jp*g"))
font = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 22)
names = []
for i, f in enumerate(fs):
    n = f"{out}/t{a + i * st:07.2f}.jpg"; os.replace(f, n); names.append(n)
for s in range(0, len(names), 20):
    sheet = Image.new("RGB", (4 * 484, 5 * 274), "black")
    for k, n in enumerate(names[s:s + 20]):
        im = Image.open(n).convert("RGB").resize((480, 270)); d = ImageDraw.Draw(im)
        d.rectangle((0, 0, 84, 26), fill="black"); d.text((5, 1), os.path.basename(n)[1:-4], font=font, fill="white")
        sheet.paste(im, ((k % 4) * 484, (k // 4) * 274))
    sheet.save(f"{out}/sheet{s // 20}.jpg", quality=88)
print(len(names), "stills in", out)
PY
rmdir "$OUT/raw" 2>/dev/null
