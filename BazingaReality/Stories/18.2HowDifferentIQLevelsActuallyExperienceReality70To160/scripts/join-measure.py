# join-measure.py <dir with a*.png (tail of part N-1) and b/*.png (head of part N)>: % of the picture that changes from frame to
# frame across the join. A cut inside a running zoom gives a smooth row of numbers; a real jump gives one value that sticks out.
import sys, glob
import numpy as np
from PIL import Image
a = sorted(glob.glob(sys.argv[1] + "/a*.png"))[-6:]; b = sorted(glob.glob(sys.argv[1] + "/b/*.png")); f = a + b
im = [np.asarray(Image.open(x).convert("RGB").resize((960, 540))).astype(int) for x in f]
for i in range(1, len(f)):
    d = np.abs(im[i] - im[i - 1]).max(2); print("%.1f%%" % ((d > 24).mean() * 100), "<-- JOIN" if i == len(a) else "")
s = Image.new("RGB", (1920, 540)); [s.paste(Image.open(q).convert("RGB").resize((960, 540)), (k * 960, 0)) for k, q in enumerate([a[-1], b[0]])]; s.save(sys.argv[1] + "/sheet.jpg")
