"""Scaffold a new project from a template.
usage: python kit/tools/new_project.py <name> --format 9:16|16:9 [--vo path/to/voiceover.mp3] [--duration 60]
Creates projects/<name>/ with config.json, motion/(index.html, parts/p1.html, scenes.js), script.json, audio/audio.json.
"""
import argparse, json, shutil, subprocess
from pathlib import Path

R = Path(__file__).resolve().parents[2]
ap = argparse.ArgumentParser(); ap.add_argument("name"); ap.add_argument("--format", default="9:16", choices=["9:16", "16:9"])
ap.add_argument("--vo"); ap.add_argument("--duration", type=float)
a = ap.parse_args()
tpl = R / "templates" / "starter"
dst = R / "projects" / a.name
if dst.exists(): raise SystemExit(f"{dst} exists")
shutil.copytree(tpl, dst, ignore=shutil.ignore_patterns("renders", "*.wav"))
shutil.copy(R / "kit" / "engine" / "index.html", dst / "motion" / "index.html")
cfg = json.loads((dst / "config.json").read_text(encoding="utf-8")); cfg["name"] = a.name
cfg["width"], cfg["height"] = (1080, 1920) if a.format == "9:16" else (1920, 1080)
if a.vo:
    (dst / "voiceover").mkdir(exist_ok=True); ext = Path(a.vo).suffix; shutil.copy(a.vo, dst / "voiceover" / f"vo{ext}"); cfg["vo"] = f"voiceover/vo{ext}"
    if not a.duration:
        d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", a.vo], capture_output=True, text=True).stdout)
        cfg["duration"] = round(d + 1.0, 2)
if a.duration: cfg["duration"] = a.duration
(dst / "config.json").write_text(json.dumps(cfg, indent=1), encoding="utf-8")
print("created", dst, "->", cfg["width"], "x", cfg["height"], "duration", cfg["duration"])
