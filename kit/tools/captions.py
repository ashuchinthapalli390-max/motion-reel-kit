"""Build the kinetic caption track from <project>/script.json.

script.json:
{
  "light": [[13.4, 16.5]],                 # optional: time ranges on light backgrounds (captions turn dark)
  "lines": [
    [0.00, 1.76, ["Mee *first website*", "build chesara?"]],   # [speech start, speech end, chunks]
    [5.66, 9.75, ["*KYC*,@5.66", "business documents,@6.56"]]  # "@t" pins a chunk to a measured word time
  ]
}
Line start/end = the measured speech region (tools/vo_analyze.py). Chunks (<= ~4 words) are placed inside it
proportionally to spoken length (acronyms weigh more), so a caption never appears before its words.
*word* = red highlight. Writes motion/captions.js and <name>_captions.srt.
usage: python kit/tools/captions.py projects/<name>
"""
import json, re, sys
from pathlib import Path

P = Path(sys.argv[1]).resolve()
spec = json.loads((P / "script.json").read_text(encoding="utf-8-sig"))

def weight(s):
    s = s.replace("*", "")
    return max(2.0, len(re.sub(r"[^\w]", "", s)) + 1.5 * s.count(" ") + sum(2.2 * len(w) for w in re.findall(r"\b[A-Z]{2,}\b", s)))

caps = []
for a, b, chunks in spec["lines"]:
    if all(re.search(r"@\d+(\.\d+)?$", c) for c in chunks):
        ts = [float(c.rsplit("@", 1)[1]) for c in chunks] + [b]
        for i, c in enumerate(chunks): caps.append({"t0": ts[i], "t1": ts[i + 1], "text": c.rsplit("@", 1)[0]})
        continue
    ws = [weight(c) for c in chunks]; tot = sum(ws); t = a
    for c, w in zip(chunks, ws):
        d = (b - a) * w / tot; caps.append({"t0": round(t, 2), "t1": round(t + d, 2), "text": c}); t += d
for i, c in enumerate(caps):
    nxt = caps[i + 1]["t0"] if i + 1 < len(caps) else c["t1"] + 0.6
    c["hold"] = round(min(nxt, c["t1"] + 0.6), 2)

(P / "motion").mkdir(exist_ok=True)
(P / "motion" / "captions.js").write_text(
    "window.CAPTION_LIGHT = " + json.dumps(spec.get("light", [])) + ";\nwindow.CAPTIONS = " + json.dumps(caps, ensure_ascii=False, indent=0) + ";\n", encoding="utf-8")
def ts(t): m, s = divmod(t, 60); h, m = divmod(m, 60); return f"{int(h):02d}:{int(m):02d}:{int(s):02d},{int(round((s % 1) * 1000)) % 1000:03d}"
name = json.loads((P / "config.json").read_text(encoding="utf-8-sig")).get("name", P.name)
(P / f"{name}_captions.srt").write_text("\n".join(f"{i+1}\n{ts(c['t0'])} --> {ts(c['hold'])}\n{c['text'].replace('*','')}\n" for i, c in enumerate(caps)), encoding="utf-8")
print(len(caps), "caption chunks ->", P / "motion" / "captions.js")
