"""Separate the original PayXa logo from its dark background without redrawing it.

Alpha is derived from luminance/red level of the ORIGINAL pixels; colours are
un-premultiplied against the dark backdrop so the mark keeps its exact look.
Outputs: full lockup, mark only (PXA symbol), wordmark only (PayXa).
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

src = Path(sys.argv[1])
out = Path(sys.argv[2])
im = np.asarray(Image.open(src).convert("RGB")).astype(np.float32)

r, g, b = im[..., 0], im[..., 1], im[..., 2]
# background is near-black with a dark red glow (r up to ~75, g/b < 20)
lum = np.maximum(r * 0.75, np.maximum(g, b) * 1.0)
alpha = np.clip((np.maximum(r, g * 1.4) - 100) / 80.0, 0, 1)
# white/grey parts of the mark have high g/b -> fully opaque
alpha = np.maximum(alpha, np.clip((np.minimum(g, b) - 40) / 60.0, 0, 1))

# estimate local background colour and remove it (un-premultiply)
bg = np.array([30, 3, 5], np.float32)
a3 = alpha[..., None]
col = np.where(a3 > 0.02, (im - bg * (1 - a3)) / np.maximum(a3, 1e-3), 0)
col = np.clip(col, 0, 255)
rgba = np.dstack([col, alpha * 255]).astype(np.uint8)
full = Image.fromarray(rgba, "RGBA")

def crop(img, box):
    c = img.crop(box)
    bb = c.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
    return c.crop(bb) if bb else c

H = im.shape[0]
# find the gap row between symbol and wordmark
rows = (alpha > 0.5).sum(axis=1)
mid_lo, mid_hi = int(H * 0.50), int(H * 0.60)
gap = mid_lo + int(np.argmin(rows[mid_lo:mid_hi]))

crop(full, (0, 0, full.width, full.height)).save(out / "payxa_logo_lockup.png")
crop(full, (0, 0, full.width, gap)).save(out / "payxa_mark.png")
crop(full, (0, gap, full.width, full.height)).save(out / "payxa_wordmark.png")
print("gap row", gap, "sizes", [Image.open(out / n).size for n in
      ("payxa_logo_lockup.png", "payxa_mark.png", "payxa_wordmark.png")])

