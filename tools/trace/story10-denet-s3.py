import sys, cv2, numpy as np
src, out = sys.argv[1], sys.argv[2]
img = cv2.imread(src); h, w = img.shape[:2]
x0, y0, x1, y1 = 1940, 492, 2440, 1040
b, g, r = [img[:, :, i].astype(int) for i in range(3)]
rope = (r > 140) & (g > 110) & (r > b + 25) & (r - g < 70)
dark = (r + g + b) / 3 < 95
box = np.zeros((h, w), bool); box[y0:y1, x0:x1] = True
m = np.zeros((h, w), np.uint8)
m[rope & box] = 255
d = cv2.dilate(m, np.ones((9, 9), np.uint8))
m[(dark & box) & (d > 0)] = 255  # the rope's dark outline next to rope pixels
m = cv2.dilate(m, np.ones((7, 7), np.uint8))
# rope loops tied round the branch: rope colour only (lighter than the branch), plus the dark rope outline right next to it
top = np.zeros((h, w), bool); top[300:492, 1940:2440] = True
rt = ((r > 170) & (g > 130) & (r > b + 30) & top).astype(np.uint8) * 255
rt_d = cv2.dilate(rt, np.ones((7, 7), np.uint8))
lum = (r + g + b) / 3
rt[(rt_d > 0) & top & (lum < 80)] = 255
m |= cv2.dilate(rt, np.ones((5, 5), np.uint8))
cv2.imwrite(out, cv2.inpaint(img, m, 9, cv2.INPAINT_TELEA))
print("masked", int((m > 0).sum()))
