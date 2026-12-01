"""Encode rendered frames + mastered audio into an Instagram/YouTube-ready MP4 (size/fps/duration from config).
usage: python kit/tools/encode.py projects/<name> [--frames dir] [--audio file] [--out file]
"""
import argparse, json, subprocess
from pathlib import Path

ap = argparse.ArgumentParser()
ap.add_argument("project"); ap.add_argument("--frames"); ap.add_argument("--audio"); ap.add_argument("--out")
a = ap.parse_args()
P = Path(a.project).resolve(); cfg = json.loads((P / "config.json").read_text(encoding="utf-8"))
W, H, fps, dur = cfg["width"], cfg["height"], cfg.get("fps", 30), cfg["duration"]
frames = Path(a.frames) if a.frames else P / "renders" / "frames"
audio = Path(a.audio) if a.audio else P / "audio" / "master_mix.wav"
out = Path(a.out) if a.out else P / "renders" / f"{cfg.get('name', P.name)}_{W}x{H}.mp4"
out.parent.mkdir(parents=True, exist_ok=True)
cmd = ["ffmpeg", "-hide_banner", "-v", "error", "-stats", "-y", "-framerate", str(fps), "-i", str(frames / "f_%05d.jpg")]
if audio.exists(): cmd += ["-i", str(audio), "-map", "0:v", "-map", "1:a"]
cmd += ["-vf", f"scale={W}:{H}:in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p",
        "-c:v", "libx264", "-preset", "slow", "-crf", "16", "-maxrate", "18M", "-bufsize", "36M", "-profile:v", "high", "-level", "4.2",
        "-g", str(fps * 2), "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"]
if audio.exists(): cmd += ["-c:a", "aac", "-b:a", "320k", "-ar", "48000"]
cmd += ["-t", str(dur), "-movflags", "+faststart", str(out)]
subprocess.run(cmd, check=True)
print("wrote", out)
