"""Word-timestamp transcription (faster-whisper). usage: python transcribe.py <16k mono wav> <out.json> [lang]"""
import sys, json, wave
import numpy as np
from faster_whisper import WhisperModel

audio, out = sys.argv[1], sys.argv[2]
lang = sys.argv[3] if len(sys.argv) > 3 else "en"
w = wave.open(audio)
a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
model = WhisperModel("small", device="cpu", compute_type="int8")
segs, _ = model.transcribe(a, word_timestamps=True, language=lang, beam_size=5, vad_filter=False)
data = []
for s in segs:
    data.append({"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip(),
                 "words": [{"w": x.word.strip(), "s": round(x.start, 2), "e": round(x.end, 2)} for x in s.words]})
    print(f"[{s.start:6.2f}-{s.end:6.2f}] {s.text.strip()}")
json.dump(data, open(out, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
