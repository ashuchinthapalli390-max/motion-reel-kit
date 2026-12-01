"""usage: python kit/tools/logo_split.py <assets dir> [mark.png]
Split the ORIGINAL PayXa mark into its own pixel layers for the reveal animation.

Every pixel of payxa_mark.png goes to exactly one layer, so stacking the layers
at the same position reproduces the original mark exactly (no redrawing).
Layers: P (white shape left of the slash), slash (big red stroke),
A (white shape right of the slash), tri (small red triangle).
"""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

import sys
A = Path(sys.argv[1] if len(sys.argv) > 1 else "assets").resolve()  # folder containing payxa_mark.png-style <mark>.png
MARK = sys.argv[2] if len(sys.argv) > 2 else "payxa_mark.png"
im = np.asarray(Image.open(A / MARK).convert("RGBA")).astype(np.int32)
r, g, b, a = im[..., 0], im[..., 1], im[..., 2], im[..., 3]
vis = a > 0
red = vis & (r > g + 70) & (r > b + 60)

lab, n = ndimage.label(red)
sizes = ndimage.sum(red, lab, range(1, n + 1))
order = np.argsort(sizes)[::-1] + 1
slash = lab == order[0]
# grow the slash slightly to absorb its anti-aliased edge pixels
slash_core = slash.copy()
slash = ndimage.binary_dilation(slash, iterations=2) & vis & (r > g + 25)

# slash axis via PCA -> classify the white pixels as left/right of it
ys, xs = np.nonzero(slash_core)
cx, cy = xs.mean(), ys.mean()
cov = np.cov(np.vstack([xs - cx, ys - cy]))
w, v = np.linalg.eigh(cov)
d = v[:, np.argmax(w)]                     # axis direction (dx, dy)
H, W = r.shape
yy, xx = np.mgrid[0:H, 0:W]
side = (xx - cx) * d[1] - (yy - cy) * d[0]  # cross product sign

rest = vis & ~slash
# small red triangle = remaining red components on the right side of the axis
tri = rest & red & (side * np.sign(side[H // 2, W - 1]) > 0)
tri = ndimage.binary_dilation(tri, iterations=2) & rest & (r > g + 25)
rest = rest & ~tri
right_sign = np.sign(side[H // 2, W - 1])
A_ = rest & (side * right_sign > 0)
P_ = rest & ~A_

def save(mask, name):
    out = im.copy()
    out[..., 3] = np.where(mask, a, 0)
    Image.fromarray(out.astype(np.uint8), "RGBA").save(A / name)

save(P_, "mark_p.png"); save(slash, "mark_slash.png"); save(A_, "mark_a.png"); save(tri, "mark_tri.png")
assert not np.any((P_ & slash) | (P_ & A_) | (slash & A_) | (tri & (P_ | A_ | slash)))
assert np.all((P_ | slash | A_ | tri) == vis)
ang = np.degrees(np.arctan2(d[1], d[0]))
print(f"layers ok, slash centre=({cx:.0f},{cy:.0f}) of {W}x{H}, axis angle={ang:.1f}deg")
