"""Trilha + SFX sintetizados (stems) e mix sob a voz. Uso: python3 audio.py"""
import numpy as np, subprocess, wave, json

SR = 48000
NF = 3486
DUR = NF / 30
N = int(DUR * SR)
rng = np.random.default_rng(11)

def wav_write(path, x):
    x = np.clip(x, -1, 1)
    with wave.open(path, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())

def load_voice():
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", "voice.mp3", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    v = np.frombuffer(raw, np.float32).copy(); out = np.zeros(N, np.float32); out[:min(N, len(v))] = v[:N]; return out

def env(n, a=0.005, r=0.2):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r)

def lp_fast(x, cutoff):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (f / cutoff) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)
def hp_fast(x, cutoff):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 - 1 / (1 + (f / cutoff) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)

def place(buf, sig, t0, gain=1.0):
    i = int(t0 * SR); j = min(N, i + len(sig))
    if 0 <= i < N and j > i: buf[i:j] += sig[: j - i] * gain

midi = lambda m: 440 * 2 ** ((m - 69) / 12)

# ---------------- instrumentos ----------------
def pluck(f, dur=0.32, bright=0.45):
    n = int(dur * SR); t = np.arange(n) / SR
    s = sum((bright ** k) * np.sin(2 * np.pi * f * (k + 1) * t) / (k + 1) for k in range(5))
    return (s * env(n, 0.003, dur * 0.3)).astype(np.float32)
def marimba(f, dur=0.4):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 30)
    return (s * env(n, 0.002, 0.12)).astype(np.float32)
def pad(fs, dur):
    n = int(dur * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for f in fs:
        for d in (-0.15, 0.15):
            s += np.sin(2 * np.pi * (f + d) * t) + 0.3 * np.sin(2 * np.pi * 2 * (f + d) * t)
    a = np.minimum(1, t / 0.25) * np.clip((dur - t) / 0.3, 0, 1)
    return (s * a / (2 * len(fs))).astype(np.float32)
def kick():
    n = int(0.3 * SR); t = np.arange(n) / SR; f = 48 + 80 * np.exp(-t * 32)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 10)).astype(np.float32)
def hat():
    n = int(0.05 * SR); return hp_fast((rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 90)).astype(np.float32), 7000)
def snap():
    n = int(0.12 * SR); t = np.arange(n) / SR
    return hp_fast((rng.standard_normal(n) * np.exp(-t * 35)).astype(np.float32), 1500) * 0.7

# ---------------- trilha por seções ----------------
music = np.zeros(N, np.float32)
BPM = 100; beat = 60 / BPM
P_CURIO = [(57, [69, 72, 76]), (53, [65, 69, 72]), (60, [67, 72, 76]), (55, [67, 71, 74])]   # Am F C G
P_TENSE = [(57, [69, 72, 76]), (50, [65, 69, 74]), (52, [64, 68, 71]), (57, [69, 72, 76])]   # Am Dm E Am
P_FRIEND = [(60, [72, 76, 79]), (55, [71, 74, 79]), (57, [72, 76, 81]), (53, [72, 77, 81])]  # C G Am F
SECTIONS = [  # (início, fim, progressão, intensidade, bateria)
    (0.0, 16.1, P_CURIO, 1.0, True), (16.1, 30.3, P_TENSE, 1.0, True), (30.3, 31.6, None, 0.4, False),
    (31.6, 50.8, P_FRIEND, 0.9, True), (50.8, 51.6, None, 0.0, False), (51.6, 96.9, P_FRIEND, 1.0, True),
    (96.9, 108.75, P_FRIEND, 1.1, True), (108.75, DUR, P_CURIO, 1.0, True)]
for (a, b, prog, k, drums) in SECTIONS:
    if prog is None:
        if k > 0: place(music, pad([midi(57), midi(64)], b - a), a, 0.5 * k)
        continue
    t = a; i = 0
    while t < b - 0.05:
        bar = int(i // 8); root, chord = prog[bar % len(prog)]
        if i % 8 == 0: place(music, pad([midi(c) for c in chord], min(beat * 4, b - t)) , t, 0.35 * k)
        if i % 2 == 0: place(music, pluck(midi(root - 12), 0.4, 0.3), t, 0.55 * k)
        note = chord[(i * 2 + (i // 3)) % 3] + (12 if i % 4 == 3 else 0)
        if i % 2 == 1 or i % 8 == 0: place(music, marimba(midi(note)), t, 0.28 * k)
        if drums:
            if i % 4 == 0: place(music, kick(), t, 0.6 * k)
            if i % 4 == 2: place(music, snap(), t, 0.25 * k)
            place(music, hat(), t + beat / 2, 0.18 * k)
        t += beat / 2; i += 1
music = lp_fast(music, 6000)

# ---------------- SFX ----------------
sfx = np.zeros(N, np.float32)
def tone(f, dur, decay, harm=1):
    n = int(dur * SR); t = np.arange(n) / SR
    return (sum(np.sin(2 * np.pi * f * h * t) / h for h in range(1, harm + 1)) * env(n, 0.002, decay)).astype(np.float32)
def pix():
    return np.concatenate([tone(1318, 0.09, 0.06, 2), tone(1760, 0.35, 0.12, 2)])
def pop():
    n = int(0.09 * SR); t = np.arange(n) / SR; f = 500 + 900 * t / 0.09
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.03)).astype(np.float32)
def whoosh(d=0.35):
    n = int(d * SR); t = np.arange(n) / SR
    s = rng.standard_normal(n).astype(np.float32); s = lp_fast(hp_fast(s, 400), 3000)
    return (s * np.sin(np.pi * t / d) ** 2 * 0.6).astype(np.float32)
def alert():
    return np.concatenate([tone(880, 0.12, 0.08, 3), tone(660, 0.22, 0.12, 3)]) * 0.7
def buzz():
    n = int(0.25 * SR); t = np.arange(n) / SR
    return (np.sign(np.sin(2 * np.pi * 140 * t)) * 0.25 * env(n, 0.005, 0.12)).astype(np.float32)
def ding():
    return tone(1568, 0.5, 0.18, 3) * 0.8
def coin():
    return np.concatenate([tone(2093, 0.05, 0.03, 1), tone(2637, 0.25, 0.08, 1)]) * 0.6
def thud():
    n = int(0.18 * SR); t = np.arange(n) / SR; f = 90 + 60 * np.exp(-t * 30)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 22)).astype(np.float32)
def tick():
    return tone(2400, 0.04, 0.012, 1) * 0.5
def riser(d):
    n = int(d * SR); t = np.arange(n) / SR; f = 300 + 700 * (t / d) ** 2
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * (t / d) * 0.35).astype(np.float32)
def chime_up():
    return np.concatenate([tone(midi(m), 0.12, 0.1, 2) for m in (72, 76, 79)] + [tone(midi(84), 0.6, 0.25, 2)]) * 0.7
def step():
    n = int(0.06 * SR); return lp_fast((rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 60)).astype(np.float32), 900)

cues = []
cues += [(t, pix(), 1.0) for t in (1.20, 9.5, 9.8, 10.1, 10.4, 10.7)] + [(11.38, chime_up(), 0.8), (110.42, pix(), 1.0)]
cues += [(t, whoosh(), 0.8) for t in (6.55, 9.38, 12.8, 16.12, 22.82, 30.28, 32.58, 35.98, 46.58, 79.08, 84.48, 96.88, 100.38, 105.18, 108.72)]
cues += [(6.7 + i * 0.29, step(), 0.6) for i in range(4)] + [(8.3 + i * 0.29, step(), 0.6) for i in range(4)] + [(7.85, thud(), 0.6)]
cues += [(12.9 + i * 0.06, tick(), 1.0) for i in range(12)] + [(13.75, pop(), 1), (14.55, ding(), 0.8), (14.9, pop(), 0.6)]
cues += [(16.25, pop(), 0.6), (19.5, riser(1.1), 1.0), (20.55, alert(), 1.0), (21.2, thud(), 0.7)]
cues += [(22.9, buzz(), 0.8), (25.35, pop(), 1)] + [(25.75 + i * 0.22, coin(), 1) for i in range(5)]
cues += [(27.3 + i * 0.12, pop(), 0.6) for i in range(3)] + [(t, buzz(), 0.6) for t in (27.8, 28.4, 29.25)] + [(29.1, pop(), 0.6)]
cues += [(30.35, chime_up(), 0.6), (33.75, ding(), 0.7), (34.95, buzz(), 0.6)]
cues += [(37.15, pop(), 1), (38.95, pop(), 0.7), (40.6, riser(0.8), 0.7), (43.95, ding(), 0.9), (44.95, pop(), 0.8)]
cues += [(47.9, riser(0.6), 0.8), (49.6, pop(), 0.7), (52.3, whoosh(0.3), 0.7), (52.8, chime_up(), 0.7)]
cues += [(t, pop(), 0.8) for t in (56.6, 57.25, 58.4, 59.6)]
cues += [(62.55, pop(), 1), (63.75, pop(), 1), (65.65, chime_up(), 0.9), (68.6, riser(0.7), 0.6), (69.9, ding(), 0.9)]
cues += [(74.3, riser(1.1), 0.8), (76.5, ding(), 0.9), (80.35, ding(), 0.8), (81.8, ding(), 0.8)]
cues += [(85.25, pop(), 0.8), (85.4, pop(), 0.8), (87.05, pop(), 0.8), (89.8, ding(), 0.7), (91.1, pop(), 0.8), (94.1, pop(), 0.8), (95.0, chime_up(), 0.8)]
cues += [(98.6, chime_up(), 0.9)] + [(99.1 + i * 0.18, coin(), 0.9) for i in range(4)]
cues += [(t, pop(), 0.9) for t in (101.8, 102.5, 103.0, 103.7, 105.3, 106.3)] + [(106.4, whoosh(0.5), 0.8)]
for t, s, g in cues: place(sfx, s, t, g)

# ---------------- mix (nível travado em relação à voz) ----------------
voice = load_voice()
def gated_rms(x, thr_db=-40):
    hop = SR // 10; fr = x[: len(x) // hop * hop].reshape(-1, hop); r = np.sqrt((fr ** 2).mean(1))
    ref = r.max(); g = r[r > ref * 10 ** (thr_db / 20)]; return float(np.sqrt((g ** 2).mean()))
vr = gated_rms(voice); vp = float(np.abs(voice).max())
music *= (0.5 * vr) / gated_rms(music)
sfx *= min((0.5 * vr) / gated_rms(sfx), 0.7 * vp / float(np.abs(sfx).max()))
db = lambda a, b: 20 * np.log10(a / b)
print(f"música vs voz: {db(gated_rms(music), vr):+.1f} dB | SFX vs voz: {db(gated_rms(sfx), vr):+.1f} dB | pico SFX/voz {np.abs(sfx).max() / vp:.2f}")
wav_write('work/music.wav', music); wav_write('work/sfx.wav', sfx)
mix = voice + music + sfx
wav_write('work/mix_raw.wav', mix / max(1.0, float(np.abs(mix).max())))
