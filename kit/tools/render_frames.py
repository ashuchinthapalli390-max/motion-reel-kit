"""Render STYLE FRAMES (static design comps) from an HTML file to PNG with headless Edge/Chrome.
Style-frame HTML = sections <section class="frame" id="f1">..., and kit/design/qr.js (shows only #id when the URL hash is #id).
usage: python kit/tools/render_frames.py <frames.html> <out_dir> f1 f2 ... [--size 1080x1920]
Then: python kit/tools/sheet.py <out_dir> <out_dir>/contact_sheet.jpg 6 300   -> present for approval.
Example: projects/payxa_reel01/styleframes/frames_a.html (links ../../../kit/design/tokens.css).
"""
import os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

args = [a for a in sys.argv[1:] if not a.startswith("--")]
size = sys.argv[sys.argv.index("--size") + 1] if "--size" in sys.argv else "1080x1920"
W, H = size.split("x")
html, out, ids = Path(args[0]).resolve(), Path(args[1]).resolve(), args[2:]
out.mkdir(parents=True, exist_ok=True)
EDGE = next(p for p in [os.environ.get("BROWSER_PATH", ""), r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
                        r"C:\Program Files\Google\Chrome\Application\chrome.exe", "/usr/bin/google-chrome", "/usr/bin/chromium"] if p and Path(p).exists())

def render(fid):
    prof = Path(os.environ.get("TEMP", "/tmp")) / f"mrk_edge_{fid}"
    png = out / f"{fid}.png"
    subprocess.run([EDGE, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run", f"--user-data-dir={prof}",
                    "--force-device-scale-factor=1", f"--window-size={W},{H}", "--virtual-time-budget=9000",
                    "--allow-file-access-from-files", f"--screenshot={png}", html.as_uri() + "#" + fid], capture_output=True, timeout=120)
    return fid, png.exists()

with ThreadPoolExecutor(4) as ex:
    for fid, ok in ex.map(render, ids): print(fid, "ok" if ok else "FAILED")
