"""Turn a real portrait photo into a flat 'vectorized' cartoon portrait (head and shoulders, square PNG).

py -3.11 scripts/vector-portrait.py <photo> <out.png> [--colors 7] [--crop x,y,side]
Face found with OpenCV's Haar cascade; crop = square around the face. Flat colour = bilateral smoothing +
k-means; ink = adaptive-threshold edges. Black-and-white photos get a warm duotone so they read as colour.
"""
import argparse, cv2, numpy as np

ap = argparse.ArgumentParser()
ap.add_argument("src"); ap.add_argument("out")
ap.add_argument("--colors", type=int, default=7)
ap.add_argument("--size", type=int, default=1024)
ap.add_argument("--crop", help="x,y,side in source pixels (skips face detection)")
a = ap.parse_args()

img = cv2.imdecode(np.fromfile(a.src, np.uint8), cv2.IMREAD_COLOR)
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
faces = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml").detectMultiScale(
    gray, 1.1, 5, minSize=(gray.shape[1] // 6, gray.shape[1] // 6))
h, w = gray.shape
if a.crop:
    x, y, side = map(int, a.crop.split(",")); cx, cy = x + side / 2, y + side / 2
elif len(faces):
    x, y, fw, fh = max(faces, key=lambda f: f[2] * f[3])
    cx, cy, side = x + fw / 2, y + fh * 0.75, fw * 2.6
else:
    cx, cy, side = w / 2, h * 0.4, min(w, h)
if side > w:  # a narrow photo whose face fills the width: pad the sides with the edge colours
    pad = int((side - w) / 2) + 1
    img = cv2.copyMakeBorder(img, 0, 0, pad, pad, cv2.BORDER_REPLICATE); cx += pad; h, w = img.shape[:2]
side = min(side, w, h)
x0 = int(np.clip(cx - side / 2, 0, w - side)); y0 = int(np.clip(cy - side / 2, 0, h - side))
img = cv2.resize(img[y0:y0 + int(side), x0:x0 + int(side)], (a.size, a.size), interpolation=cv2.INTER_CUBIC)

# black-and-white source → warm duotone (shadow navy, light cream) so the portrait isn't grey
b, g, r = cv2.split(img.astype(np.float32))
if np.abs(r - b).mean() < 6:
    t = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32)[..., None] / 255
    dark, mid, light = np.array([70, 40, 30]), np.array([110, 150, 205]), np.array([215, 240, 252])  # BGR
    img = np.where(t < 0.5, dark + (mid - dark) * (t / 0.5), mid + (light - mid) * ((t - 0.5) / 0.5)).astype(np.uint8)

smooth = img
for _ in range(4):
    smooth = cv2.bilateralFilter(smooth, 9, 60, 9)
Z = smooth.reshape(-1, 3).astype(np.float32)
_, labels, centers = cv2.kmeans(Z, a.colors, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 20, 1.0), 3, cv2.KMEANS_PP_CENTERS)
flat = centers.astype(np.uint8)[labels.flatten()].reshape(smooth.shape)
flat = cv2.medianBlur(flat, 7)
hsv = cv2.cvtColor(flat, cv2.COLOR_BGR2HSV).astype(np.float32)
hsv[..., 1] = np.clip(hsv[..., 1] * 1.35, 0, 255); hsv[..., 2] = np.clip(hsv[..., 2] * 1.08, 0, 255)
flat = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR)

edges = cv2.adaptiveThreshold(cv2.medianBlur(cv2.cvtColor(img, cv2.COLOR_BGR2GRAY), 7), 255,
                              cv2.ADAPTIVE_THRESH_MEAN_C, cv2.THRESH_BINARY, 11, 7)
edges = cv2.morphologyEx(edges, cv2.MORPH_OPEN, np.ones((2, 2), np.uint8))
out = flat.copy(); out[edges == 0] = (out[edges == 0] * 0.25).astype(np.uint8)
cv2.imencode(".png", out)[1].tofile(a.out)
print(a.out, "face" if len(faces) else "no face (centre crop)")
