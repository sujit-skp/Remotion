"""Crop a reference and draw a labelled coordinate grid (crop coordinates) to plan part cuts."""
import sys
import cv2

src, x0, y0, x1, y1, step, out = sys.argv[1], *map(int, sys.argv[2:7]), sys.argv[7]
img = cv2.imread(src)[y0:y1, x0:x1].copy()
h, w = img.shape[:2]
for x in range(0, w, step):
    cv2.line(img, (x, 0), (x, h), (255, 0, 255) if x % (step * 2) == 0 else (255, 160, 255), 1)
    cv2.putText(img, str(x), (x + 2, 14), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (200, 0, 200), 1)
for y in range(0, h, step):
    cv2.line(img, (0, y), (w, y), (255, 0, 255) if y % (step * 2) == 0 else (255, 160, 255), 1)
    cv2.putText(img, str(y), (2, y - 2), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (200, 0, 200), 1)
cv2.imwrite(out, img)
