"""motion-reel-kit synth library: original instruments + SFX (no samples => no licensing).
Outputs (audio/): music.wav, sfx.wav, vo.wav, mix_premaster.wav   (48 kHz stereo float WAV)
Everything here is generated from scratch (no samples, no third-party audio) — no licensing needed.
"""
import numpy as np, subprocess, json
from pathlib import Path
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

HERE = Path(__file__).resolve().parent
rng = np.random.default_rng(7)
TAU = 2 * np.pi

def T(d): return np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR))
def filt(x, f, kind, o=2):
    return sosfilt(butter(o, f, kind, fs=SR, output='sos'), x)
lp = lambda x, f, o=2: filt(x, f, 'low', o)
hp = lambda x, f, o=2: filt(x, f, 'high', o)
bp = lambda x, lo, hi, o=2: filt(x, [lo, hi], 'band', o)
def ex(d, tau): return np.exp(-T(d) / tau)
def norm(x, peak=1.0): m = np.max(np.abs(x)) or 1; return x / m * peak
def saw(f, t): return 2 * ((f * t) % 1.0) - 1
def glide(f0, f1, d, curve=4):
    t = T(d); k = np.exp(-curve * t / d) if curve else 1 - t / d
    f = f1 + (f0 - f1) * k
    return np.sin(TAU * np.cumsum(f) / SR)
def sweep_lp(x, f0, f1):
    """one-pole lowpass with exponential cutoff sweep"""
    n = len(x); fc = f0 * (f1 / f0) ** (np.arange(n) / max(1, n - 1))
    a = np.exp(-TAU * fc / SR); y = np.empty(n); s = 0.0
    for i in range(n):
        s = (1 - a[i]) * x[i] + a[i] * s; y[i] = s
    return y
def stereo(x, pan=0.0):
    a = (pan + 1) * np.pi / 4
    return np.stack([x * np.cos(a), x * np.sin(a)], 1)
def place(bus, x, t, g=1.0, pan=0.0):
    if x.ndim == 1: x = stereo(x, pan)
    i = int(round(t * SR))
    if i >= len(bus): return
    j0 = max(0, -i); i = max(0, i); n = min(len(x) - j0, len(bus) - i)
    if n > 0: bus[i:i + n] += x[j0:j0 + n] * g

IR = None
def reverb(x, wet=0.3, dur=2.2, tone=5000):
    global IR
    if IR is None:
        t = T(dur); env = np.exp(-t / (dur / 6.5))
        IR = np.stack([lp(noise(dur), tone) * env, lp(noise(dur), tone) * env], 1)
        IR[: int(0.012 * SR)] *= np.linspace(0, 1, int(0.012 * SR))[:, None]
        IR /= np.sqrt(np.sum(IR ** 2) / 2)
    if x.ndim == 1: x = stereo(x)
    pad = np.zeros((len(x) + len(IR), 2)); pad[:len(x)] = x
    w = np.stack([fftconvolve(pad[:, c], IR[:, c])[:len(pad)] for c in range(2)], 1)
    return pad * (1 - wet) + w * wet * 0.35

# ======================= INSTRUMENTS =======================
def kick(g=1.0):
    t = T(0.55); f = 44 + 120 * np.exp(-t / 0.032)
    x = np.sin(TAU * np.cumsum(f) / SR) * np.exp(-t / 0.3)
    x += hp(noise(0.55), 2500) * np.exp(-t / 0.004) * 0.25
    return np.tanh(x * 1.6) * g
def clap():
    t = T(0.4); n = bp(noise(0.4), 900, 3200)
    env = sum(np.where(t >= o, np.exp(-(t - o) / 0.006), 0) for o in (0, 0.011, 0.023)) + 0.5 * np.exp(-t / 0.13)
    return n * env * 0.7
def hat(open_=False):
    d = 0.32 if open_ else 0.07
    return hp(noise(d), 7500, 4) * ex(d, 0.2 if open_ else 0.022) * 0.45
def bass_note(f, d):
    t = T(d); env = np.minimum(1, t / 0.006) * np.exp(-t / (d * 0.9))
    x = np.sin(TAU * f * t) + 0.45 * lp(saw(f * 2, t), 500)
    return np.tanh(x * env * 1.3) * 0.8
def pad_chord(freqs, d, cut=1300):
    t = T(d); out = np.zeros((len(t), 2))
    for f in freqs:
        for c, det in enumerate((-6, 7)):
            ff = f * 2 ** (det / 1200)
            out[:, c] += saw(ff, t) + 0.6 * saw(ff * 1.003, t + 0.01)
    env = np.minimum(1, t / 0.9) * np.minimum(1, (d - t) / 1.2).clip(0, 1)
    out = np.stack([lp(out[:, c], cut) for c in range(2)], 1) * env[:, None]
    return out / (len(freqs) * 2.5)
def pluck(f):
    t = T(0.35); x = lp(saw(f, t) + 0.5 * np.sign(np.sin(TAU * f * t)), 2600) * np.exp(-t / 0.09)
    return x * 0.35
def riser(d, f0=180, f1=1800):
    t = T(d); amp = (t / d) ** 2.2
    nz = sweep_lp(hp(noise(d), 300), 400, 9000) * amp
    tone = glide(f0, f1, d, 0) * amp * 0.25
    return (nz * 0.6 + tone) * 0.7
def rev_swell(d):
    x = hp(noise(d), 1500) * np.exp(-T(d) / (d / 4)) + 0.4 * lp(noise(d), 700) * np.exp(-T(d) / (d / 3))
    return x[::-1] * 0.5

# ======================= SFX =======================
def impact(size=1.0):
    d = 1.2 + size; t = T(d)
    boom = np.sin(TAU * np.cumsum(30 + 45 * np.exp(-t / 0.08)) / SR) * np.exp(-t / (0.35 + 0.5 * size))
    body = lp(noise(d), 900) * np.exp(-t / 0.18) * 0.8
    crack = hp(noise(d), 3500) * np.exp(-t / 0.035) * 0.5
    x = np.tanh((boom * 1.2 + body + crack) * 1.4)
    return reverb(x, 0.35 * size + 0.1) * (0.55 + 0.45 * size)
def whoosh(d=0.45, up=True, bright=1.0, pan=(-0.6, 0.6)):
    t = T(d); env = np.sin(np.pi * t / d) ** 2
    if not up: env = env[::-1] * 0 + np.sin(np.pi * t / d) ** 1.5
    f0, f1 = (500, 6000 * bright) if up else (5000 * bright, 400)
    x = sweep_lp(hp(noise(d), 200), f0, f1) * env
    p = np.linspace(pan[0], pan[1], len(t)); a = (p + 1) * np.pi / 4
    return np.stack([x * np.cos(a), x * np.sin(a)], 1) * 1.4
def suck(d=0.38): return whoosh(d, True, 1.2)[::-1] * 0.9
def swipe(): return whoosh(0.22, True, 1.6, (-0.3, 0.4)) * 0.8
def stamp():
    t = T(0.5); x = np.sin(TAU * 78 * t) * np.exp(-t / 0.1) + bp(noise(0.5), 300, 1200) * np.exp(-t / 0.04) * 0.8
    x += bp(noise(0.5), 2000, 6000) * np.exp(-t / 0.02) * 0.3
    return reverb(np.tanh(x * 1.5), 0.15) * 0.8
def paper_slap():
    t = T(0.3); return (bp(noise(0.3), 1200, 6000) * np.exp(-t / 0.045) + np.sin(TAU * 110 * t) * np.exp(-t / 0.06) * 0.6) * 0.6
def ui_pop(f=1318.5):
    t = T(0.25); x = np.sin(TAU * f * t) * np.exp(-t / 0.06) + 0.5 * np.sin(TAU * f * 1.5 * t) * np.exp(-t / 0.05) * (t > 0.045)
    return reverb(x * 0.35, 0.25)
def click(): t = T(0.05); return (hp(noise(0.05), 3000) * np.exp(-t / 0.003) + np.sin(TAU * 2200 * t) * np.exp(-t / 0.006) * 0.5) * 0.45
def tick(): t = T(0.04); return np.sin(TAU * 2600 * t) * np.exp(-t / 0.004) * 0.3
def msg_pop(): t = T(0.18); f = 520 + 900 * (1 - np.exp(-t / 0.02)); return np.sin(TAU * np.cumsum(f) / SR) * np.exp(-t / 0.05) * 0.4
def denied():
    out = np.zeros(int(0.42 * SR))
    for k, f in enumerate((466, 349)):
        t = T(0.16); b = lp(np.sign(np.sin(TAU * f * t)), 1800) * np.exp(-t / 0.08) * 0.25
        i = int(k * 0.2 * SR); out[i:i + len(b)] += b
    return out
def scan_hum(d=1.15):
    t = T(d); x = lp(saw(110, t), 900) * (0.6 + 0.4 * np.sin(TAU * 7 * t)) * 0.25 + np.sin(TAU * 1760 * t) * 0.05
    env = np.minimum(1, t / 0.05) * np.minimum(1, (d - t) / 0.1)
    return x * env
def bell(f, d=1.2, idx=2.5, ratio=3.5):
    t = T(d); m = np.sin(TAU * f * ratio * t) * idx * np.exp(-t / 0.25)
    return np.sin(TAU * f * t + m) * np.exp(-t / (d / 3.2))
def chime():
    out = np.zeros(int(1.4 * SR)); a = bell(987.8) * 0.3; b = bell(1318.5) * 0.3
    out[:len(a)] += a; i = int(0.11 * SR); out[i:i + len(b)] += b[: len(out) - i]
    return reverb(out, 0.3)
def match_lock():
    out = np.zeros(int(0.5 * SR))
    for k, f in enumerate((1046.5, 1568)):
        t = T(0.2); x = lp(np.sign(np.sin(TAU * f * t)), 3500) * np.exp(-t / 0.07) * 0.18
        i = int(k * 0.08 * SR); out[i:i + len(x)] += x
    return reverb(out + np.pad(click(), (0, len(out) - len(click()))), 0.2)
def zap():
    t = T(0.22); x = bp(noise(0.22), 2500, 7000) * (0.5 + 0.5 * np.sign(np.sin(TAU * 60 * t))) * np.exp(-t / 0.06)
    return (x * 0.4 + glide(2400, 180, 0.22) * np.exp(-t / 0.08) * 0.2)
def typing(d):
    out = np.zeros(int(d * SR)); t = 0.0
    while t < d - 0.05:
        c = click() * (0.35 + 0.4 * rng.random()); i = int(t * SR); out[i:i + len(c)] += c[: len(out) - i]
        t += 0.035 + 0.05 * rng.random()
    return out * 0.6
def glitch(d=0.22):
    out = noise(d) * 0; seg = int(0.018 * SR)
    for i in range(0, len(out) - seg, seg):
        if rng.random() > 0.35:
            f = rng.choice([180, 420, 900, 2400]); tt = T(seg / SR)
            out[i:i + seg] = (np.sign(np.sin(TAU * f * tt)) * 0.3 + noise(seg / SR) * 0.2) * rng.random()
    return lp(out, 6000) * 0.8
def shimmer(d=1.6):
    t = T(d); x = sum(np.sin(TAU * f * t + rng.random() * 6) for f in (2093, 3136, 4186, 5274)) / 4
    env = np.minimum(1, t / 0.04) * np.exp(-t / (d / 3)); x = x * env * 0.25 + hp(noise(d), 6000) * env * 0.06
    return reverb(x, 0.5)
def thud(): t = T(0.4); return np.tanh((np.sin(TAU * np.cumsum(60 + 60 * np.exp(-t / 0.03)) / SR) * np.exp(-t / 0.14)) * 1.5) * 0.7
def stretch(): t = T(0.3); return (glide(380, 70, 0.3, 2) * np.exp(-t / 0.15) * 0.4 + bp(noise(0.3), 400, 2000) * np.sin(np.pi * t / 0.3) * 0.3)
def logo_hit():
    x = impact(1.6)
    t = T(2.6); sub = np.sin(TAU * np.cumsum(34 + 30 * np.exp(-t / 0.15)) / SR) * np.exp(-t / 0.9) * 0.9
    y = np.zeros((max(len(x), len(t)), 2)); y[:len(x)] += x; y[:len(t)] += stereo(sub)
    s = shimmer(2.4); y[:len(s)] += s * 1.2
    return y
def end_sting():
    d = 3.0; out = np.zeros(int(d * SR))
    for f in (293.66, 440.0, 587.33, 698.46, 880.0):
        b = bell(f, d, 1.2, 2.0) * 0.12; out[:len(b)] += b
    y = reverb(out, 0.5); im = impact(0.5)
    z = np.zeros((max(len(y), len(im)), 2)); z[:len(y)] += y; z[:len(im)] += im * 0.6
    return z

SR = 48000

# ======================= MUSIC =======================
BPM = 96; BEAT = 60 / BPM; BAR = 4 * BEAT; HIT = 39.62
BAR0 = HIT - 16 * BAR            # bar 0 start (-0.38 s)
D3, F3, A3, Bb2, G2, A2, Cs3, E3 = 146.83, 174.61, 220.0, 116.54, 98.0, 110.0, 138.59, 164.81
PROG = [((D3, F3, A3), 73.42), ((Bb2, D3, F3), 58.27), ((G2, Bb2, D3), 49.0), ((A2, Cs3, E3), 55.0)]
ARP = [[587.3, 698.5, 880, 1174.7], [466.2, 587.3, 698.5, 932.3], [392, 466.2, 587.3, 784], [440, 554.4, 659.3, 880]]

# ======================= MIX HELPERS =======================
def duck_env(vo):
    """speech envelope at 1 kHz control rate: fast attack (30 ms), slow release (350 ms)"""
    hop = 48; a = np.abs(vo).mean(1)
    e = a[: len(a) // hop * hop].reshape(-1, hop).max(1)
    e = np.clip(e / (np.percentile(e, 98) + 1e-9) * 1.6, 0, 1)
    ka, kr = np.exp(-1 / 30), np.exp(-1 / 350)
    out = np.empty_like(e); s = 0.0
    for i, v in enumerate(e):
        s = v + (s - v) * (ka if v > s else kr); out[i] = s
    full = np.repeat(out, hop)
    return np.pad(full, (0, max(0, len(vo) - len(full))), mode='edge')[:len(vo)]

def rms_db(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)


def load_vo(path, dur):
    """decode any audio file to 48 kHz stereo float, padded/cut to dur seconds"""
    import subprocess
    if not Path(path).exists():
        print(f"[synth] no voiceover at {path} -> silent VO track"); return np.zeros((int(SR * dur), 2))
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True).stdout
    v = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
    n = int(SR * dur); out = np.zeros((n, 2)); out[:min(n, len(v))] = v[:n]
    return out
