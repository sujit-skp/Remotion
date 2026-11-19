import sys, cv2
src, ox, oy, x0, y0, x1, y1, step, sc, out = sys.argv[1], *map(int, sys.argv[2:9]), float(sys.argv[9]), sys.argv[10]
im = cv2.imread(src)[oy + y0:oy + y1, ox + x0:ox + x1]
im = cv2.resize(im, None, fx=sc, fy=sc, interpolation=cv2.INTER_CUBIC)
for v in range(x0 - x0 % step, x1, step):
    X = int((v - x0) * sc)
    cv2.line(im, (X, 0), (X, im.shape[0]), (255, 0, 255), 1)
    if v % (step * 2) == 0: cv2.putText(im, str(v), (X + 2, 12), cv2.FONT_HERSHEY_SIMPLEX, 0.38, (160, 0, 160), 1)
for v in range(y0 - y0 % step, y1, step):
    Y = int((v - y0) * sc)
    cv2.line(im, (0, Y), (im.shape[1], Y), (255, 0, 255), 1)
    if v % (step * 2) == 0: cv2.putText(im, str(v), (2, Y - 2), cv2.FONT_HERSHEY_SIMPLEX, 0.38, (160, 0, 160), 1)
cv2.imwrite(out, im)
