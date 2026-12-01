"""Reference analysis in one command: for every video in a folder -> timestamped contact sheets (2 fps, 4x4 tiles)
+ scene-cut times; for all images -> one labelled contact sheet. Read the JPGs it writes, not the raw video.
usage: python kit/tools/ref_analyze.py references [--out references/_analysis] [--fps 2]
"""
import argparse, re, subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ap = argparse.ArgumentParser(); ap.add_argument("folder"); ap.add_argument("--out"); ap.add_argument("--fps", type=float, default=2)
a = ap.parse_args(); F = Path(a.folder); O = Path(a.out or F / "_analysis"); O.mkdir(parents=True, exist_ok=True)
font = next((f for f in ["C:/Windows/Fonts/arialbd.ttf", "/System/Library/Fonts/Helvetica.ttc", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"] if Path(f).exists()), None)
for v in [p for p in F.iterdir() if p.suffix.lower() in (".mp4", ".mov", ".webm", ".mkv")]:
    stem = re.sub(r"\W+", "_", v.stem)[:40]
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(v), "-vf", f"fps={a.fps},scale=480:-1,tile=4x4", str(O / f"{stem}_sheet_%02d.jpg")])
    err = subprocess.run(["ffmpeg", "-i", str(v), "-vf", "select='gt(scene,0.3)',showinfo", "-an", "-f", "null", "-"], capture_output=True, text=True).stderr
    cuts = [float(x) for x in re.findall(r"pts_time:([\d.]+)", err)]
    (O / f"{stem}_cuts.txt").write_text("\n".join(f"{c:.2f}" for c in cuts), encoding="utf-8")
    print(f"{v.name}: {len(cuts)} cuts; sheets -> {O}/{stem}_sheet_*.jpg (each tile = {1 / a.fps:.2f}s, 16 tiles/sheet)")
imgs = [p for p in sorted(F.iterdir()) if p.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp")]
if imgs:
    W, cols = 300, 5; rows = -(-len(imgs) // cols); th = [Image.open(p).convert("RGB") for p in imgs]
    th = [im.resize((W, int(W * im.height / im.width))) for im in th]; Hh = max(im.height for im in th)
    sheet = Image.new("RGB", (cols * (W + 8) + 8, rows * (Hh + 30) + 8), (40, 40, 40)); d = ImageDraw.Draw(sheet)
    f = ImageFont.truetype(font, 15) if font else None
    for i, (p, im) in enumerate(zip(imgs, th)):
        x = 8 + (i % cols) * (W + 8); y = 8 + (i // cols) * (Hh + 30); sheet.paste(im, (x, y)); d.text((x, y + Hh + 4), p.name[:38], font=f, fill=(255, 220, 0))
    sheet.save(O / "images_sheet.jpg", quality=85); print(f"{len(imgs)} images -> {O / 'images_sheet.jpg'}")
