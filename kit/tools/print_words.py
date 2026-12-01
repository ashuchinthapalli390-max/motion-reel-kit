import json, sys
d = json.load(open(sys.argv[1], encoding="utf-8"))
for s in d:
    print(" ".join(f"{w['w']}@{w['s']}" for w in s["words"]))
