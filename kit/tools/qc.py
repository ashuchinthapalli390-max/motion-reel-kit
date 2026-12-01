"""QC a finished MP4: frame count, audio length, onset sync at planned hit times, and a frame contact sheet.
usage: python kit/tools/qc.py <video.mp4> [--hits 18.0,45.5] [--every 3.5] [--sheet out.jpg]
"""
import argparse, subprocess, sys
from pathlib import Path
import numpy as np

ap = argparse.ArgumentParser(); ap.add_argument("mp4"); ap.add_argument("--hits", default=""); ap.add_argument("--every", type=float, default=3.5); ap.add_argument("--sheet")
a = ap.parse_args(); SR = 48000
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", a.mp4, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
x = np.frombuffer(raw, np.float32); print("audio seconds", round(len(x) / SR, 3))
if a.hits and len(x):
    hop = 480; e = np.sqrt((x[: len(x) // hop * hop].reshape(-1, hop) ** 2).mean(1)); de = np.diff(np.log10(e + 1e-6))
    for t in map(float, a.hits.split(",")):
        i = int(t * 100); w = de[max(0, i - 8):i + 8]; k = int(np.argmax(w)) - 8
        print(f"hit {t:7.2f}s  onset {t + k / 100:7.2f}s  ({k * 10:+d} ms){'  <-- CHECK' if abs(k) > 3 else ''}")
n = subprocess.run(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries", "stream=nb_read_frames,width,height", "-of", "csv=p=0", a.mp4], capture_output=True, text=True).stdout.strip()
print("video (w,h,frames):", n)
if a.sheet:
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", a.mp4], capture_output=True, text=True).stdout)
    d = Path(a.sheet).with_suffix(""); d.mkdir(parents=True, exist_ok=True)
    for t in np.arange(0.5, dur, a.every):
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", a.mp4, "-frames:v", "1", "-q:v", "3", str(d / f"t_{t:07.2f}.jpg")])
    subprocess.run([sys.executable, str(Path(__file__).parent / "sheet.py"), str(d), a.sheet, "10", "190"])
