"""Paint the empty rope net out of s4 (raster inpaint of rope + rope-outline pixels inside the net box)."""
import sys
import cv2
import numpy as np

src, out = sys.argv[1], sys.argv[2]
img = cv2.imread(src)
h, w = img.shape[:2]
# net box in the 2752x1536 image (ref display 2000 wide -> x1.376)
x0, y0, x1, y1 = int(1078 * 1.376), int(150 * 1.376), int(1478 * 1.376), int(775 * 1.376)
b, g, r = [img[:, :, i].astype(int) for i in range(3)]
# sky/cloud/hill/tree colours are blue/green/white: rope pixels are warm (r > b) or dark
warm = (r > b + 12) & (r >= g - 10)
dark = (r + g + b) / 3 < 110
m = np.zeros((h, w), np.uint8)
box = np.zeros((h, w), bool)
box[y0:y1, x0:x1] = True
m[(warm | dark) & box] = 255
# keep the branch: nothing above the branch's underside at the loops (y < 136 display)
m[: int(136 * 1.376), :] = 0
m = cv2.dilate(m, np.ones((7, 7), np.uint8))
res = cv2.inpaint(img, m, 9, cv2.INPAINT_TELEA)
cv2.imwrite(out, res)
cv2.imwrite(out.replace(".png", "-mask.png"), m)
print("masked px", int((m > 0).sum()))
