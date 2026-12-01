"""Contact sheet of rendered stills: python sheet.py <dir> <out.jpg> [cols] [width]"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

d = Path(sys.argv[1]); out = sys.argv[2]
cols = int(sys.argv[3]) if len(sys.argv) > 3 else 6
W = int(sys.argv[4]) if len(sys.argv) > 4 else 300
H = W * 16 // 9
files = sorted(d.glob("*.jpg"), key=lambda p: float(p.stem.split("_")[1]) if p.stem.startswith("t_") else p.stem)
rows = -(-len(files) // cols)
sheet = Image.new("RGB", (cols * (W + 8) + 8, rows * (H + 30) + 8), (45, 45, 45))
dr = ImageDraw.Draw(sheet); f = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 18)
for i, p in enumerate(files):
    x = 8 + (i % cols) * (W + 8); y = 8 + (i // cols) * (H + 30)
    sheet.paste(Image.open(p).convert("RGB").resize((W, H), Image.LANCZOS), (x, y))
    dr.text((x, y + H + 4), p.stem, font=f, fill=(255, 220, 0))
sheet.save(out, quality=88)
print(sheet.size, len(files))
