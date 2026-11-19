"""Enhance a photo and cut the person out of it, for thumbnails.

1. Upscale ×4 with Real-ESRGAN (RealESRGAN_x4plus, loaded with spandrel; tiled on the GPU so a 4 GB card is enough).
   No face-restoration model on purpose: GFPGAN-style tools redraw faces and can change a real person's likeness.
2. Light grade: a little contrast, colour and an unsharp mask (natural, not "AI-polished").
3. Cut out with rembg (birefnet-general-lite) at the new resolution, crop to the subject.

Usage (Python 3.11, which has torch + rembg on this machine):
  py -3.11 -X utf8 tools/enhance_cutout.py <model.pth> <out folder> <image> [<image> …] [--max 4800]
Writes <out folder>/<image name>.png (RGBA). Longest side capped at --max px after upscaling.
"""
import os
import sys

import numpy as np
import torch
from PIL import Image, ImageEnhance, ImageFilter
from rembg import new_session, remove
from spandrel import ModelLoader


def upscale(model, im: Image.Image, tile=256, pad=16) -> Image.Image:
    x = torch.from_numpy(np.asarray(im.convert("RGB"), dtype=np.float32) / 255.0).permute(2, 0, 1)[None]
    dev = "cuda" if torch.cuda.is_available() else "cpu"
    x = x.to(dev).half() if dev == "cuda" else x
    _, _, h, w = x.shape
    s = model.scale
    out = torch.zeros((1, 3, h * s, w * s), dtype=x.dtype, device=dev)
    with torch.no_grad():
        for y0 in range(0, h, tile):
            for x0 in range(0, w, tile):
                ya, yb = max(0, y0 - pad), min(h, y0 + tile + pad)
                xa, xb = max(0, x0 - pad), min(w, x0 + tile + pad)
                o = model(x[:, :, ya:yb, xa:xb])
                cy, cx = (y0 - ya) * s, (x0 - xa) * s
                th, tw = (min(h, y0 + tile) - y0) * s, (min(w, x0 + tile) - x0) * s
                out[:, :, y0 * s : y0 * s + th, x0 * s : x0 * s + tw] = o[:, :, cy : cy + th, cx : cx + tw]
    arr = (out[0].float().clamp(0, 1).permute(1, 2, 0).cpu().numpy() * 255).round().astype(np.uint8)
    return Image.fromarray(arr)


def main():
    a = sys.argv[1:]
    mx = int(a[a.index("--max") + 1]) if "--max" in a else 4800
    if "--max" in a:
        i = a.index("--max")
        a = a[:i] + a[i + 2 :]
    model_path, out_dir, imgs = a[0], a[1], a[2:]
    os.makedirs(out_dir, exist_ok=True)
    model = ModelLoader().load_from_file(model_path).model.eval()
    if torch.cuda.is_available():
        model = model.cuda().half()
    ups = []
    for p in imgs:  # pass 1: upscale + grade (GPU)
        im = Image.open(p).convert("RGB")
        up = upscale(model, im)
        if max(up.size) > mx:
            k = mx / max(up.size)
            up = up.resize((round(up.width * k), round(up.height * k)), Image.LANCZOS)
        up = ImageEnhance.Contrast(up).enhance(1.06)
        up = ImageEnhance.Color(up).enhance(1.08)
        up = up.filter(ImageFilter.UnsharpMask(radius=2, percent=60, threshold=3))
        tmp = os.path.join(out_dir, os.path.splitext(os.path.basename(p))[0] + ".up.png")
        up.save(tmp)
        ups.append((p, im.size, tmp))
    del model
    torch.cuda.empty_cache()
    # pass 2: cut out. The mask is computed on a ≤1600 px copy (an 8 GB laptop runs out of memory at full size)
    # and scaled up to the full image.
    sess = new_session("birefnet-general-lite")
    for p, size0, tmp in ups:
        up = Image.open(tmp).convert("RGB")
        k = min(1.0, 1600 / max(up.size))
        small = up.resize((round(up.width * k), round(up.height * k)), Image.LANCZOS) if k < 1 else up
        mask = remove(small, session=sess, only_mask=True).convert("L").resize(up.size, Image.LANCZOS)
        up_size = up.size
        up.putalpha(mask)  # in place: no second full-size copy (RAM)
        cut = up.crop(mask.getbbox())
        del up, small
        name = os.path.splitext(os.path.basename(p))[0]
        cut.save(os.path.join(out_dir, name + ".png"))
        os.remove(tmp)
        print(f"{p}: {size0} -> upscaled {up_size} -> cut-out {cut.size}")

if __name__ == "__main__":
    main()
