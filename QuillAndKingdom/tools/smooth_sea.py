"""Sentinel-2 crops end in a flat blue "no data" area on the open sea, with a hard edge. Blend it away: inside the blue open-sea area the
picture is replaced by a wide blur of itself. Usage: py -3.11 -X utf8 tools/smooth_sea.py <map name> [...]   (once per map; marks the JSON)"""
import json, os, sys, cv2, numpy as np
M = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "maps")
for n in sys.argv[1:]:
    j = json.load(open(f"{M}/{n}.json")); assert not j.get("sea"), n + " already done"
    im = cv2.imdecode(np.fromfile(f"{M}/{n}.jpg", np.uint8), 1).astype(np.float32); sm = cv2.resize(im, None, fx=.125, fy=.125, interpolation=cv2.INTER_AREA)
    m = ((sm[..., 0] > sm[..., 2] + 38) & (sm[..., 0] > sm[..., 1] + 14) & (sm[..., 0] > 85)).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    k, lab, st, _ = cv2.connectedComponentsWithStats(m); m = (lab == 1 + int(np.argmax(st[1:, 4]))).astype(np.uint8); m = cv2.erode(m, np.ones((3, 3), np.uint8)).astype(np.float32)
    g = lambda a: cv2.GaussianBlur(a, (0, 0), 38); b = g(sm * m[..., None]) / np.maximum(g(m), 1e-3)[..., None]
    a = cv2.resize(cv2.GaussianBlur(m, (0, 0), 1.2), im.shape[1::-1])[..., None]; b = cv2.resize(b, im.shape[1::-1], interpolation=cv2.INTER_CUBIC)
    cv2.imencode(".jpg", np.clip(im * (1 - a) + b * a, 0, 255).astype(np.uint8), [1, 91])[1].tofile(f"{M}/{n}.jpg"); j["sea"] = "smoothed"; json.dump(j, open(f"{M}/{n}.json", "w"), indent=1); print(n, "sea", round(float(m.mean()), 2))
