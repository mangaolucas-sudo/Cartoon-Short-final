"""Acelera a narração antes de montar o vídeo (mais retenção):
1. encurta as pausas: nos primeiros 6 s nenhuma pausa passa de 0,06 s; depois, de 0,17 s (voz sem pausas);
2. acelera a fala sem mudar o tom (ffmpeg atempo): 1,08x no gancho (0–6 s) e 1,0x no resto (TikTok > 65 s);
3. começa na primeira palavra (sem silêncio no início).
Uso: python3 acelerar.py entrada.mp3 saida.mp3"""
import subprocess, sys, os
import numpy as np, soundfile as sf

SR = 48000
HOOK = 6.0


def load(path):
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                       capture_output=True, check=True).stdout
    return np.frombuffer(b, np.float32).astype(np.float64)


def tighten(x):
    win = int(SR * 0.02)
    n = len(x) // win
    rms = np.sqrt(np.mean(x[: n * win].reshape(n, win) ** 2, axis=1))
    thr = max(10 ** (-42 / 20), np.percentile(rms, 95) * 10 ** (-32 / 20))
    voiced = rms > thr
    # começa na primeira palavra
    first = int(np.argmax(voiced))
    out, i = [], first
    while i < n:
        if voiced[i]:
            j = i
            while j < n and voiced[j]: j += 1
            out.append(x[i * win: j * win]); i = j
        else:
            j = i
            while j < n and not voiced[j]: j += 1
            t_now = sum(len(o) for o in out) / SR
            keep = 0.06 if t_now < HOOK else float(os.environ.get("KEEP", "0.08"))
            gap = min((j - i) * win, int(SR * keep)) if j < n else min((j - i) * win, int(SR * 0.3))
            out.append(x[i * win: i * win + gap]); i = j
    return np.concatenate(out)


def atempo(x, rate):
    sf.write("/tmp/_in.wav", x.astype(np.float32), SR)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "/tmp/_in.wav", "-af", f"atempo={rate}", "/tmp/_out.wav"], check=True)
    y, _ = sf.read("/tmp/_out.wav")
    return y


src, dst = sys.argv[1], sys.argv[2]
x = load(src)
y = tighten(x)
cut = int(SR * HOOK * 1.0)
y = np.concatenate([atempo(y[:cut], 1.08), atempo(y[cut:], 1.05)])
sf.write("/tmp/_final.wav", y.astype(np.float32), SR)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "/tmp/_final.wav", "-c:a", "libmp3lame", "-b:a", "192k", dst], check=True)
print(f"{src}: {len(x) / SR:.2f}s -> {len(y) / SR:.2f}s ({(1 - len(y) / len(x)) * 100:.1f}% mais curto)")
