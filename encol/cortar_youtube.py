"""Monta narracao_youtube.mp3 recortando frases da narração do TikTok (mesma voz)."""
import json, subprocess, re, unicodedata, sys
import numpy as np, soundfile as sf
SR = 48000
def norm(w):
    w = unicodedata.normalize("NFD", w.lower()); w = "".join(c for c in w if unicodedata.category(c) != "Mn"); return re.sub(r"[^a-z0-9]", "", w)
d = json.load(open('timestamps/tiktok.json')); ws = [w for s in d['segments'] for w in s['words']]
keys = [norm(w['w']) for w in ws]
def span(a, b, after=0):
    pa = [norm(x) for x in a.split()]; pb = [norm(x) for x in b.split()]
    for i in range(len(keys)):
        if ws[i]['s'] >= after and keys[i:i + len(pa)] == pa:
            for j in range(i, len(keys)):
                if keys[j:j + len(pb)] == pb:
                    return ws[i]['s'], ws[j + len(pb) - 1]['e'], (ws[j + len(pb)]['s'] if j + len(pb) < len(ws) else 99)
    raise SystemExit(a)
CUTS = [("42 mil", "pronto"), ("anos 90", "do brasil"), ("o dinheiro de um", "do outro"), ("em 1999", "quebrou"), ("710 obras", "paradas"),
        ("e o dinheiro das", "sumiu"), ("e se a sua", "hoje"), ("depois da encol", "afetacao"), ("o dinheiro de cada", "separado"),
        ("se a construtora quebrar os", "predio")]
cuts = [span(*c) for c in CUTS]
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", "narracao_tiktok.mp3", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                                 capture_output=True, check=True).stdout, np.float32).astype(np.float64)
out = []
for i, (s, e, nxt) in enumerate(cuts):
    end = min(e + (0.12 if i == len(cuts) - 1 else 0.10), nxt - 0.02)
    seg = x[max(0, int((s - 0.03) * SR)):min(len(x), int(end * SR))].copy()
    f = int(0.008 * SR); seg[:f] *= np.linspace(0, 1, f); seg[-f * 4:] *= np.linspace(1, 0, f * 4)
    out.append(seg)
    if i < len(cuts) - 1: out.append(np.zeros(int(0.08 * SR)))
y = np.concatenate(out); sf.write('/tmp/claude-0/yt.wav', y.astype(np.float32), SR)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "/tmp/claude-0/yt.wav", "-c:a", "libmp3lame", "-b:a", "192k", "narracao_youtube.mp3"], check=True)
print('youtube', round(len(y) / SR, 2), 's')
