# script words + whisper times, snapped to silence-detected speech segments -> work/words.json
import json, re, sys, difflib, unicodedata
script, asr, phr, out = sys.argv[1:5]
norm = lambda w: re.sub(r"[^a-z0-9]", "", "".join(c for c in unicodedata.normalize("NFD", w.lower()) if unicodedata.category(c) != "Mn"))
S = open(script).read().split(); A = json.load(open(asr)); segs = json.load(open(phr))["segments"]
a_n = [norm(re.sub(r"BRUNE|ARINE|Nove", "", w["w"])) for w in A]; s_n = [norm(w) for w in S]
sm = difflib.SequenceMatcher(None, s_n, a_n, autojunk=False)
t = [None] * len(S)
for i, j, n in sm.get_matching_blocks():
    for k in range(n): t[i + k] = (A[j + k]["s"], A[j + k]["e"])
# fill gaps by interpolation
for i in range(len(S)):
    if t[i] is None:
        p = next((t[k][1] for k in range(i - 1, -1, -1) if t[k]), 0); nx = next((t[k][0] for k in range(i + 1, len(S)) if t[k]), p + 0.4)
        t[i] = (p, nx)
W = [{"w": w, "s": s, "e": e} for w, (s, e) in zip(S, t)]
# snap: a word whose start is within 0.35 s after a segment start, and that follows a pause, starts at the segment
starts = [s for s, e in segs]
for i, w in enumerate(W):
    if i == 0 or re.search(r"[.,!?…]$", W[i - 1]["w"]):
        c = min(starts, key=lambda s: abs(s - w["s"]))
        if abs(c - w["s"]) < 0.5: w["s"] = round(c, 3)
for i in range(len(W) - 1): W[i]["e"] = round(min(W[i]["e"], W[i + 1]["s"]), 3)
json.dump(W, open(out, "w"), ensure_ascii=False, indent=0)
for w in W: print(f"{w['s']:6.2f} f{int(w['s']*30):4d} {w['w']}")
missing = sum(1 for i in range(len(S)) if not any(i >= a and i < a + n for a, _, n in sm.get_matching_blocks()))
print("unmatched", missing)
