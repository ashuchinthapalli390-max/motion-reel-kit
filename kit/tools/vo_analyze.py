"""Voiceover analysis in one command: duration, pauses, speech regions, and (if faster-whisper is installed)
segment + word timestamps. Writes <project>/vo_analysis.json and prints a compact table to build script.json from.

usage: python kit/tools/vo_analyze.py projects/<name> [--lang en] [--model small] [--no-asr]
Notes
- Mixed-language VO (e.g. Telugu+English): whisper with --lang en returns an English *translation*; its segment
  boundaries still match the spoken lines, so use segments/regions for timing and the approved script for wording.
- Speech regions come from ffmpeg silencedetect (-38 dB, 0.18 s) and are the most reliable line boundaries.
"""
import argparse, json, re, subprocess, sys, wave
from pathlib import Path

ap = argparse.ArgumentParser(); ap.add_argument("project"); ap.add_argument("--lang", default="en"); ap.add_argument("--model", default="small"); ap.add_argument("--no-asr", action="store_true")
a = ap.parse_args()
P = Path(a.project).resolve(); cfg = json.loads((P / "config.json").read_text(encoding="utf-8-sig"))
vo = P / cfg.get("vo", "voiceover/vo.mp3")
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(vo)], capture_output=True, text=True).stdout)
err = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(vo), "-af", "silencedetect=noise=-38dB:d=0.18", "-f", "null", "-"], capture_output=True, text=True).stderr
starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", err)]; ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", err)]
sil = list(zip(starts, ends)); regions = []; t = 0.0
for s0, s1 in sil:
    if s0 - t > 0.12: regions.append([round(t, 2), round(s0, 2)])
    t = s1
if dur - t > 0.12: regions.append([round(t, 2), round(dur, 2)])
out = {"duration": round(dur, 3), "silences": [[round(x, 2), round(y, 2)] for x, y in sil], "speech_regions": regions, "segments": []}
print(f"duration {dur:.2f}s  speech regions: {len(regions)}")
if not a.no_asr:
    try:
        import numpy as np
        from faster_whisper import WhisperModel
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(vo), "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout
        x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
        segs, _ = WhisperModel(a.model, device="cpu", compute_type="int8").transcribe(x, word_timestamps=True, language=a.lang, beam_size=5)
        for sg in segs:
            out["segments"].append({"start": round(sg.start, 2), "end": round(sg.end, 2), "text": sg.text.strip(),
                                    "words": [[w.word.strip(), round(w.start, 2)] for w in sg.words]})
    except ImportError:
        print("faster-whisper not installed (pip install faster-whisper) — regions only")
(P / "vo_analysis.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
for r in regions: print(f"  speech {r[0]:7.2f} - {r[1]:7.2f}")
for sg in out["segments"]:
    print(f"[{sg['start']:6.2f}-{sg['end']:6.2f}] {sg['text']}\n    " + " ".join(f"{w}@{t}" for w, t in sg["words"]))
print("->", P / "vo_analysis.json")
