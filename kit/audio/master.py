"""Two-pass EBU R128 master: <project>/audio/mix_premaster.wav -> master_mix.wav (-14 LUFS, -1 dBTP; Reels/YouTube safe).
usage: python kit/audio/master.py projects/<name> [--lufs -14]
"""
import json, re, subprocess, sys
from pathlib import Path

H = Path(sys.argv[1]).resolve() / "audio"
lufs = sys.argv[sys.argv.index("--lufs") + 1] if "--lufs" in sys.argv else "-14"
src, dst = H / "mix_premaster.wav", H / "master_mix.wav"
p = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(src), "-af", f"loudnorm=I={lufs}:TP=-1.0:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True)
m = json.loads(re.findall(r"\{[^{}]*\}", p.stderr)[-1])
af = (f"loudnorm=I={lufs}:TP=-1.0:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
      f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,aresample=48000")
subprocess.run(["ffmpeg", "-hide_banner", "-v", "error", "-y", "-i", str(src), "-af", af, "-c:a", "pcm_s24le", str(dst)], check=True)
q = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(dst), "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
i = re.findall(r"I:\s+(-?[\d.]+) LUFS", q); tp = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", q)
print(f"master: {dst}  integrated {i[-1] if i else '?'} LUFS, true peak {tp[-1] if tp else '?'} dBFS")
