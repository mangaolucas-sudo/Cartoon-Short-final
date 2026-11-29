"""Synthesized SFX + lounge music for Bento Contaê (shared by the Shorts and TikTok cuts)."""
import numpy as np, subprocess
SR = 48000
rng = np.random.default_rng(11)
T = lambda d: np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR)).astype(np.float32)
def filt(x, lo=None, hi=None, order=4):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); g = np.ones_like(f)
    if hi: g *= 1 / (1 + (f / hi) ** order)
    if lo: g *= 1 - 1 / (1 + (f / lo) ** order)
    return np.fft.irfft(X * g, len(x)).astype(np.float32)
def norm(x, p=1.0): m = np.abs(x).max() or 1; return (x / m * p).astype(np.float32)
def sweep(f0, f1, d, kind="sin", curve=1.0):
    t = T(d); f = f0 + (f1 - f0) * (t / d) ** curve; ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) if kind == "sin" else np.sign(np.sin(ph)) * 0.6 if kind == "sq" else ((ph / np.pi) % 2 - 1)
def env(d, a=0.003, r=0.1): t = T(d); return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r)
def bell(f, d=1.0, dec=3.0):
    t = T(d); return sum(np.sin(2 * np.pi * f * k * t) * np.exp(-t * dec * k ** 0.7) / k ** 1.2 for k in (1, 2.76, 5.4, 8.9)).astype(np.float32)

def boom():
    d = 1.4; t = T(d); s = np.sin(2 * np.pi * np.cumsum(30 + 60 * np.exp(-t * 7)) / SR) * np.exp(-t * 2.2)
    s += filt(noise(d), hi=300) * np.exp(-t * 9) * 0.8
    return norm(s, 1.0)
def pop(f=700):
    d = 0.08; t = T(d); return norm(sweep(f, f * 2.2, d) * np.exp(-t * 55) * np.minimum(1, t / 0.002), 0.8)
def whoosh(d=0.25):
    t = T(d); s = noise(d); out = np.zeros_like(s)
    for i, c in enumerate(np.linspace(600, 4000, 6)):
        seg = slice(int(i / 6 * len(s)), int((i + 1) / 6 * len(s)))
    s = filt(s, lo=500, hi=3500) * np.sin(np.pi * t / d) ** 2
    return norm(s, 0.7)
def clack():
    d = 0.06; t = T(d); s = (np.sin(2 * np.pi * 3100 * t) + 0.7 * np.sin(2 * np.pi * 4700 * t)) * np.exp(-t * 90) + filt(noise(d), lo=2000) * np.exp(-t * 120) * 0.6
    s2 = np.concatenate([s, np.zeros(int(0.025 * SR)), s * 0.6])
    return norm(s2, 0.7)
def toc():
    d = 0.12; t = T(d); s = np.sin(2 * np.pi * 180 * t) * np.exp(-t * 40) + filt(noise(d), hi=1800) * np.exp(-t * 60) * 0.7
    return norm(s, 0.9)
def tick():
    d = 0.02; t = T(d); return norm(np.sign(np.sin(2 * np.pi * 2200 * t)) * np.exp(-t * 200), 0.35)
def roulette(d, k=2.2):
    """tic-tic of the ball slowing down over d seconds"""
    out = np.zeros(int(d * SR) + SR, np.float32); t = 0.0; gap = 0.045
    c = filt(noise(0.015), lo=2500) * env(0.015, 0.0005, 0.004)
    while t < d: i = int(t * SR); out[i:i + len(c)] += c * (0.6 + 0.4 * rng.random()); t += gap; gap *= 1 + 0.035 * k
    return norm(out[:int(d * SR)], 0.6)
def plim(): return norm(bell(2637, 1.2, 2.5) + 0.5 * bell(3520, 1.2, 3), 0.7)
def kaching():
    d = 0.9; t = T(d); s = np.zeros(int(d * SR), np.float32)
    drawer = filt(noise(0.12), lo=800, hi=5000) * np.sin(np.pi * T(0.12) / 0.12); s[:len(drawer)] += drawer * 0.5
    b = bell(2093, 0.8, 2.5) + bell(2637, 0.8, 2.5) * 0.8 + bell(3136, 0.8, 3) * 0.6; i = int(0.09 * SR); s[i:i + len(b)] += b[: len(s) - i]
    return norm(s, 0.9)
def frrrt(d=0.9):
    out = np.zeros(int(d * SR), np.float32); c = filt(noise(0.01), lo=1500, hi=6000) * env(0.01, 0.0005, 0.003)
    for k in range(int(d * 28)): i = int(k / 28 * SR); out[i:i + len(c)] += c * (0.7 + 0.3 * rng.random())
    return norm(out * np.sin(np.pi * T(d) / d) ** 0.3, 0.6)
def buzzer(d=0.32):
    t = T(d); s = (sweep(150, 140, d, "sq") + 0.5 * sweep(300, 280, d, "sq")) * np.minimum(1, t / 0.01) * np.minimum(1, (d - t) / 0.03)
    return norm(filt(s.astype(np.float32), hi=2500), 0.55)
def ding(): return norm(bell(1568, 0.6, 4) + bell(2093, 0.6, 4), 0.6)
def trombone():
    out = []
    for f, d in [(233, 0.26), (220, 0.26), (207, 0.26), (196, 0.7)]:
        t = T(d); ph = 2 * np.pi * np.cumsum(f * (1 + 0.012 * np.sin(2 * np.pi * 6 * t * (t > 0.3)))) / SR
        s = sum(np.sin(k * ph) / k for k in range(1, 9)) * np.minimum(1, t / 0.03) * np.minimum(1, (d - t) / 0.05)
        out.append(filt(s.astype(np.float32), hi=1400))
    return norm(np.concatenate(out), 0.6)
def thud():
    d = 0.3; t = T(d); s = np.sin(2 * np.pi * np.cumsum(55 + 50 * np.exp(-t * 25)) / SR) * np.exp(-t * 14) + filt(noise(d), hi=500) * np.exp(-t * 25) * 0.7
    return norm(s, 0.9)
def boing():
    d = 0.45; t = T(d); f = 220 + 380 * (t / d) + 60 * np.sin(2 * np.pi * 14 * t) * np.exp(-t * 4)
    return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 5) * np.minimum(1, t / 0.005), 0.6)
def scratch():
    d = 0.38; t = T(d); f = 900 + 1600 * np.abs(np.sin(2 * np.pi * 3.2 * t))
    s = filt(noise(d), lo=400, hi=4000) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * np.cumsum(f / 8) / SR))) + 0.3 * np.sin(2 * np.pi * np.cumsum(f) / SR)
    return norm(s * np.minimum(1, t / 0.01) * np.minimum(1, (d - t) / 0.04), 0.8)
def riser(d=1.5):
    t = T(d); s = filt(noise(d), lo=800) * (t / d) ** 2 * 0.6 + sweep(200, 900, d, "saw") * (t / d) ** 2 * 0.3
    return norm(s.astype(np.float32), 0.6)
def ting(): return norm(bell(3136, 0.7, 4), 0.55)
def shimmer(d=0.7):
    out = np.zeros(int(d * SR), np.float32)
    for k, f in enumerate([2093, 2637, 3136, 4186, 3520]):
        b = bell(f, 0.4, 7) * 0.5; i = int(k * 0.07 * SR); out[i:i + len(b)] += b[: len(out) - i]
    return norm(out, 0.45)
def puf():
    d = 0.3; t = T(d); return norm(filt(noise(d), lo=200, hi=1800) * np.exp(-t * 12) * np.minimum(1, t / 0.01), 0.6)
def step(): d = 0.08; t = T(d); return norm(filt(noise(d), hi=900) * np.exp(-t * 50) + np.sin(2 * np.pi * 90 * t) * np.exp(-t * 40) * 0.5, 0.45)
def clap():
    d = 0.05; t = T(d); return filt(noise(d), lo=900, hi=5000) * np.exp(-t * 80)
def applause(d=1.4):
    out = np.zeros(int(d * SR), np.float32); c = clap()
    for k in range(int(d * 45)):
        i = int(rng.random() * (len(out) - len(c))); out[i:i + len(c)] += c * rng.random()
    return norm(out * np.minimum(1, T(d) / 0.05) * np.minimum(1, (d - T(d)) / 0.4).clip(0), 0.6)
def crowd(d, happy=0.4):
    """murmur of a crowd: sobs (falling tones) + cheers (rising), over band-limited noise"""
    out = filt(noise(d), lo=250, hi=1600) * 0.25
    for k in range(int(d * 9)):
        t0 = rng.random() * (d - 0.6); dd = 0.3 + rng.random() * 0.4; t = T(dd)
        if rng.random() < happy: f = (380 + rng.random() * 200) * (1 + 0.35 * t / dd); a = 0.25
        else: f = (330 + rng.random() * 150) * (1 - 0.3 * t / dd) * (1 + 0.04 * np.sin(2 * np.pi * 7 * t)); a = 0.22
        ph = 2 * np.pi * np.cumsum(f) / SR; v = sum(np.sin(k2 * ph) * (0.6 ** k2) for k2 in range(1, 6)) * np.sin(np.pi * t / dd)
        i = int(t0 * SR); out[i:i + len(v)] += filt(v.astype(np.float32), lo=200, hi=2500) * a
    return norm(out, 0.55)
def creak(d=0.9):
    t = T(d); f = 70 + 25 * np.sin(2 * np.pi * 1.3 * t) + 10 * rng.standard_normal(len(t)).cumsum() / np.sqrt(len(t))
    s = sweep(1, 1, d) * 0; ph = np.cumsum(f) / SR; s = (ph % 1 < 0.08).astype(np.float32)
    s = filt(s - s.mean(), lo=300, hi=2500) * np.sin(np.pi * t / d)
    return norm(s, 0.5)
def ticktock(d):
    out = np.zeros(int(d * SR), np.float32); c1 = norm(filt(noise(0.03), lo=2500) * env(0.03, 0.0005, 0.006), 0.5); c2 = norm(filt(noise(0.03), lo=1200, hi=3000) * env(0.03, 0.0005, 0.006), 0.4)
    for k in range(int(d * 2)): i = int(k * 0.5 * SR); c = c1 if k % 2 == 0 else c2; out[i:i + len(c)] += c[: len(out) - i]
    return out
def lowhit():
    d = 1.6; t = T(d); s = (np.sin(2 * np.pi * 55 * t) + 0.5 * np.sin(2 * np.pi * 82.5 * t)) * np.exp(-t * 1.6) * np.minimum(1, t / 0.02)
    return norm(s.astype(np.float32), 0.8)
def notif(): return norm(bell(1760, 0.35, 6) + np.concatenate([np.zeros(int(0.09 * SR)), bell(2349, 0.26, 6)]), 0.6)

# ---------------- music: lounge loop (Am7 - Dm7 - G7 - Cmaj7), walking bass, brushes, e-piano ----------------
def music(dur, bpm=112, seed=3, gaps=()):
    N = int(dur * SR); out = np.zeros(N + SR * 2, np.float32); beat = 60 / bpm; r = np.random.default_rng(seed)
    midi = lambda m: 440 * 2 ** ((m - 69) / 12)
    prog = [(45, [57, 60, 64, 67]), (50, [57, 60, 62, 65]), (43, [55, 59, 62, 65]), (48, [55, 59, 64, 67])]
    def ep(fs, d):
        t = T(d); s = sum(np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 6) for f in fs) * np.exp(-t * 1.8) * np.minimum(1, t / 0.005)
        return (s / len(fs)).astype(np.float32)
    def bass(f, d):
        t = T(d); s = (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 3) * np.minimum(1, t / 0.004)
        return s.astype(np.float32)
    brush = filt(noise(0.12), lo=4000) * env(0.12, 0.002, 0.04)
    kick = (np.sin(2 * np.pi * np.cumsum(50 + 70 * np.exp(-T(0.25) * 30)) / SR) * np.exp(-T(0.25) * 12)).astype(np.float32)
    snap = filt(noise(0.15), lo=1200, hi=6000) * env(0.15, 0.001, 0.05)
    t = 0.0; bar = 0
    while t < dur:
        root, ch = prog[bar % 4]
        for b in range(4):
            tb = t + b * beat; i = int(tb * SR)
            if i >= N: break
            bn = [root, root + 7, root + 12, root + 10][b] if bar % 2 == 0 else [root, root + 3, root + 5, root + 7][b]
            x = bass(midi(bn), beat * 0.95); out[i:i + len(x)] += x * 0.55
            if b in (0, 2): out[i:i + len(kick)] += kick * 0.5
            if b in (1, 3): out[i:i + len(snap)] += snap * 0.3
            for sw in (0, 0.66):
                j = int((tb + sw * beat) * SR); out[j:j + len(brush)] += brush * (0.35 if sw else 0.2)
            if b in (0, 2) or (b == 3 and bar % 2):
                j = int((tb + (0.66 * beat if b == 3 else 0)) * SR); e = ep([midi(m) for m in ch], beat * 1.8); out[j:j + len(e)] += e * 0.28
        t += 4 * beat; bar += 1
    out = out[:N]
    for a, b in gaps:  # hard music stops (silence is an effect)
        i, j = int(a * SR), int(b * SR); f = int(0.01 * SR)
        out[max(0, i - f):i] *= np.linspace(1, 0, min(f, i)); out[i:j] = 0
        if j < N: out[j:j + int(0.25 * SR)] *= np.linspace(0, 1, len(out[j:j + int(0.25 * SR)]))
    return out

def load(path, dur):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    v = np.frombuffer(raw, np.float32).copy(); N = int(dur * SR); o = np.zeros(N, np.float32); o[:min(N, len(v))] = v[:N]; return o
def gated_rms(x, gate=-40):
    w = int(0.05 * SR); n = len(x) // w; r = np.sqrt((x[:n * w].reshape(n, w) ** 2).mean(1) + 1e-12); thr = 10 ** (gate / 20) * r.max()
    return np.sqrt((r[r > thr] ** 2).mean())
def speech_env(v, dur):
    """1 where the voice is talking (50 ms windows, smoothed attack/release)"""
    w = int(0.02 * SR); n = len(v) // w; r = np.sqrt((v[:n * w].reshape(n, w) ** 2).mean(1)); on = (r > r.max() * 0.04).astype(np.float32)
    e = np.zeros(n, np.float32); a = 0.0
    for i in range(n):
        a = a + (on[i] - a) * (0.5 if on[i] > a else 0.06); e[i] = a
    e = np.repeat(e, w); out = np.ones(int(dur * SR), np.float32) * e[-1] if len(e) else np.zeros(int(dur * SR), np.float32); out[:len(e)] = e[:len(out)]
    return out

def write(path, x):
    import wave
    x = np.clip(x, -1, 1); y = (x * 32767).astype(np.int16)
    with wave.open(path, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())

def mix(voice_path, dur, events, gaps, out="mix_raw.wav", music_rel=0.18, duck=0.45, sfx_rel=0.65):
    """voice 100 %, SFX ~65 % of the voice level, music ~18 % ducked under speech. Linear gains + peak limit only."""
    N = int(dur * SR); v = load(voice_path, dur); vr = gated_rms(v); vp = np.abs(v).max()
    sfx = np.zeros(N + SR * 3, np.float32)
    for t0, sig, g in events:
        i = int(t0 * SR)
        if 0 <= i < N: sfx[i:i + len(sig)] += sig[: len(sfx) - i] * g
    sfx = sfx[:N]
    m = music(dur, gaps=gaps)
    sr_ = gated_rms(sfx, -30); sfx *= sfx_rel * vr / max(sr_, 1e-9)
    lim = 0.9 * vp; pk = np.abs(sfx); over = pk > lim; sfx[over] = np.sign(sfx[over]) * (lim + (pk[over] - lim) * 0.2)
    m *= music_rel * vr / gated_rms(m)
    d = speech_env(v, dur); m *= 1 - (1 - duck) * d
    mixed = v + sfx + m; p = np.abs(mixed).max()
    if p > 0.98: mixed *= 0.98 / p
    write(out, mixed); write("stem_music.wav", m); write("stem_sfx.wav", sfx)
    db = lambda a: 20 * np.log10(a)
    print(f"voice rms {db(vr):.1f} dBFS | sfx {db(gated_rms(sfx, -30) / vr):+.1f} dB vs voice | music {db(gated_rms(m) / vr):+.1f} dB vs voice (ducked under speech x{duck})")

# ---- extra SFX for the TikTok cut ----
def flutter(d=1.0):
    t = T(d); return norm(filt(noise(d), lo=300, hi=2500) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 22 * t))) * np.sin(np.pi * t / d), 0.5)
def crickets(d=2.0):
    out = np.zeros(int(d * SR), np.float32); c = np.sin(2 * np.pi * 4300 * T(0.05)) * np.sin(np.pi * T(0.05) / 0.05)
    k = 0.0
    while k < d - 0.3:
        for j in range(3): i = int((k + j * 0.06) * SR); out[i:i + len(c)] += c[: len(out) - i]
        k += 0.55 + 0.1 * rng.random()
    return norm(out, 0.35)
def jingle():
    out = np.zeros(int(0.9 * SR), np.float32)
    for k, f in enumerate([1047, 1319, 1568, 2093]): b = bell(f, 0.5, 5); i = int(k * 0.08 * SR); out[i:i + len(b)] += b[: len(out) - i]
    return norm(out, 0.6)
def coins(d=0.7):
    out = np.zeros(int(d * SR), np.float32)
    for k in range(9): b = bell(2500 + 2500 * rng.random(), 0.25, 14); i = int(rng.random() * (d - 0.25) * SR); out[i:i + len(b)] += b * rng.random()
    return norm(out, 0.55)
def smack():
    d = 0.12; t = T(d); return norm(filt(noise(d), lo=600, hi=4000) * np.exp(-t * 60) + sweep(500, 1300, d) * np.exp(-t * 40) * 0.5, 0.6)
def clink():
    out = np.zeros(int(0.6 * SR), np.float32)
    for k in range(3): b = bell(3800 + 600 * k, 0.3, 12); i = int(k * 0.07 * SR); out[i:i + len(b)] += b
    return norm(out, 0.5)
def snap():
    d = 0.06; t = T(d); return norm(filt(noise(d), lo=1500, hi=7000) * np.exp(-t * 120), 0.8)
def tapestop(d=0.6):
    t = T(d); f = 400 * (1 - t / d) ** 2 + 30; return norm(sweep(1, 1, d) * 0 + np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 - t / d), 0.6)
def ringtone(d=2.0):
    out = np.zeros(int(d * SR), np.float32); notes = [1319, 1568, 1319, 1976, 1760, 1568]; k = 0
    t = 0.0
    while t < d - 0.2: b = bell(notes[k % 6], 0.2, 10); i = int(t * SR); out[i:i + len(b)] += b[: len(out) - i]; t += 0.12; k += 1
    return norm(out, 0.6)
def funkbeat(d, bpm=130):
    out = np.zeros(int(d * SR) + SR, np.float32); beat = 60 / bpm
    kick = (np.sin(2 * np.pi * np.cumsum(45 + 90 * np.exp(-T(0.3) * 28)) / SR) * np.exp(-T(0.3) * 9)).astype(np.float32)
    clp = filt(noise(0.12), lo=900, hi=5000) * np.exp(-T(0.12) * 35)
    for k, (a, b) in enumerate([(0, 'k'), (0.75, 'k'), (1, 'c'), (1.5, 'k'), (2, 'k'), (2.75, 'k'), (3, 'c'), (3.5, 'c')] * 4):
        tt = (k // 8) * 4 * beat + a * beat; i = int(tt * SR)
        if tt < d: s = kick if b == 'k' else clp; out[i:i + len(s)] += s * (1.0 if b == 'k' else 0.7)
    return norm(out[:int(d * SR)], 0.8)
def aww():
    d = 1.2; t = T(d); s = sum(np.sin(2 * np.pi * f * t) for f in (523, 659, 784)) * np.minimum(1, t / 0.2) * np.exp(-t * 1.5)
    return norm(s.astype(np.float32), 0.45)
