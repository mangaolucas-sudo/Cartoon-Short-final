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
# fill unmatched runs: spread them over the gap between anchors, by syllables
def syl(w): return max(1, len(re.findall(r"[aeiouáéíóúâêôãõà]+", w.lower())))
i = 0
while i < len(S):
    if t[i] is None:
        j = i
        while j < len(S) and t[j] is None: j += 1
        p = t[i - 1][0] + 0.12 if i > 0 else 0.0
        nx = t[j][0] if j < len(S) else p + 0.3 * (j - i)
        if i > 0: t[i - 1] = (t[i - 1][0], p)
        sy = [syl(S[k]) for k in range(i, j)]; tot = sum(sy); c = p
        for k, y in zip(range(i, j), sy): d = (nx - p) * y / tot; t[k] = (c, c + d); c += d
        i = j
    else: i += 1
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
