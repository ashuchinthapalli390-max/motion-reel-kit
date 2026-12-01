"""PayXa Reel 02 soundtrack — original synthesized score + SFX (same instrument family as Reel 01),
mixed under the original Reel 02 voiceover. No samples / library audio -> nothing to license.
Outputs (this folder): music.wav, sfx.wav, vo.wav, mix_premaster.wav
"""
import sys, subprocess
from pathlib import Path
import numpy as np
from scipy.io import wavfile

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[2] / "kit" / "audio"))
import synth as s1  # kit instrument + SFX library
from synth import (SR, T, stereo, place, reverb, kick, clap, hat, bass_note, pad_chord, pluck, riser, rev_swell,
                   impact, whoosh, suck, swipe, stamp, paper_slap, ui_pop, click, tick, msg_pop, denied, scan_hum,
                   bell, chime, match_lock, zap, typing, glitch, shimmer, thud, stretch, logo_hit, end_sting, rms_db)

DUR = 104.0; N = int(SR * DUR)
VO_SRC = HERE.parent / "voiceover" / "vo.mp3"

BPM = 96; BEAT = 60 / BPM; BAR = 4 * BEAT; HIT = 18.0
BAR0 = HIT - 8 * BAR  # -2.0 s
PROG, ARP = s1.PROG, s1.ARP

def section(t):
    if t < 2.7: return 'intro'
    if t < 13.4: return 'build1'
    if t < HIT: return 'break'
    if t < 27.0: return 'full'
    if t < 43.4: return 'mid'
    if t < 45.5: return 'break'
    if t < 71.6: return 'full2'
    if t < 89.6: return 'full'
    if t < 92.52: return 'break'
    if t < 102.6: return 'outro'
    return 'end'

def music():
    drums = np.zeros((N, 2)); bass = np.zeros((N, 2)); pads = np.zeros((N, 2)); keys = np.zeros((N, 2))
    K_, C_, HC, HO = kick(), clap(), hat(), hat(True)
    nb = int((DUR - BAR0) / BAR) + 2
    for b in range(nb):
        bt = BAR0 + b * BAR; chord, root = PROG[b % 4]
        sec0 = section(max(bt, 0))
        if sec0 != 'end' and bt < DUR:
            cut = {'intro': 700, 'build1': 950, 'break': 1500, 'mid': 1300}.get(sec0, 1700)
            place(pads, pad_chord(chord, BAR + 1.2, cut), bt, 0.55 if sec0 == 'break' else 0.4)
        for s in range(16):
            t = bt + s * BEAT / 4
            if t < 0 or t >= DUR: continue
            sec = section(t)
            if sec in ('break', 'end'): continue
            if sec == 'intro':
                if s % 4 == 2: place(drums, HC, t, 0.22, 0.3)
                if s % 8 == 0: place(bass, bass_note(root / 2, 0.9), t, 0.5)
                continue
            if sec == 'build1':
                if s in (0, 8, 10): place(drums, K_, t, 0.75)
                if s in (4, 12): place(drums, C_, t, 0.45, -0.1)
                if s % 2 == 0: place(drums, HC, t, 0.25, 0.3)
                if s % 2 == 0: place(bass, bass_note(root, BEAT / 2.2), t, 0.4)
                continue
            if sec == 'mid':  # product walkthrough: steady, uncluttered under narration
                if s in (0, 8): place(drums, K_, t, 0.8)
                if s in (4, 12): place(drums, C_, t, 0.45, -0.1)
                if s % 2 == 0: place(drums, HC, t, 0.22, 0.3)
                if s in (0, 6, 8, 14): place(bass, bass_note(root, BEAT * 0.7), t, 0.5)
                continue
            outro = sec == 'outro'
            if s in (0, 6, 8, 11) and not (outro and s in (6, 11)): place(drums, K_, t, 1.0)
            if s in (4, 12): place(drums, C_, t, 0.7 if not outro else 0.45, -0.1)
            if s % 2 == 0 or (b % 2 == 1 and s >= 13): place(drums, HC, t, 0.3, 0.3)
            if sec == 'full2' and s == 14: place(drums, HO, t, 0.32, -0.3)
            if s in (0, 3, 6, 8, 11, 14): place(bass, bass_note(root, BEAT * 0.7), t, 0.6)
            if not outro: place(keys, pluck(ARP[b % 4][s % 4] * (2 if s % 8 >= 4 else 1)), t, 0.18, 0.5 if s % 2 else -0.5)
    pump = np.ones(N)
    for b in range(nb):
        for s in (0, 6, 8, 11):
            t = BAR0 + b * BAR + s * BEAT / 4
            if 0 <= t < DUR and section(t) in ('full', 'full2', 'mid', 'build1'):
                i = int(t * SR); seg = 1 - 0.55 * np.exp(-T(0.25) / 0.07); n = min(len(seg), N - i); pump[i:i + n] = np.minimum(pump[i:i + n], seg[:n])
    bass *= pump[:, None]; pads *= (0.4 + 0.6 * pump)[:, None]
    keys = keys + 0.35 * np.roll(keys, int(BEAT * 0.75 * SR), 0)[:, ::-1]
    place(pads, stereo(riser(HIT - 15.6)), 15.6, 0.5)
    place(pads, stereo(rev_swell(0.75)), HIT - 0.75, 0.6)
    place(pads, stereo(riser(45.5 - 43.6, 220, 2600)), 43.6, 0.55)
    place(pads, stereo(rev_swell(0.5)), 45.0, 0.5)
    place(pads, stereo(riser(92.52 - 90.6, 200, 2400)), 90.6, 0.5)
    mix = reverb(pads, 0.35)[:N] + reverb(keys, 0.3)[:N] + drums + bass
    f = np.ones(N); i = int(102.6 * SR); f[i:] = np.exp(-T((N - i) / SR) / 0.4); mix *= f[:, None]
    return np.tanh(mix * 0.9)

def sfx():
    bus = np.zeros((N + SR * 3, 2))
    W = lambda d=0.45, up=True, b=1.0: whoosh(d, up, b)
    cues = [
        (0.0, shimmer(1.0), 0.3), (0.05, W(0.35), 0.4), (0.25, typing(1.05), 0.38), (0.7, W(0.4, True, 0.8), 0.4), (1.2, stamp(), 0.45),
        (2.36, click(), 0.7), (2.45, denied(), 0.55), (2.62, W(0.3, True, 1.3), 0.8),
        (3.2, paper_slap(), 0.5), (3.42, paper_slap(), 0.5), (3.64, paper_slap(), 0.5), (3.86, paper_slap(), 0.5),
        (4.35, impact(0.6), 0.7), (5.35, W(0.3, False), 0.55),
        (5.66, stamp(), 0.8), (6.56, paper_slap(), 0.7), (7.74, W(0.3), 0.45), (8.62, impact(0.5), 0.7), (9.75, W(0.3, True, 1.3), 0.8),
        (10.63, impact(0.6), 0.75), (11.08, W(0.28), 0.45), (12.12, impact(0.7), 0.8), (12.3, ui_pop(880), 0.4),
        (13.55, W(0.8, True, 0.6), 0.35), (14.8, thud(), 0.6), (16.25, suck(0.25), 0.6),
        (16.45, shimmer(1.6), 0.45), (17.4, W(0.55, True, 0.8), 0.4), (HIT, logo_hit(), 1.0),
        (19.02, impact(0.3), 0.5), (19.96, impact(0.3), 0.5), (21.28, impact(0.3), 0.5), (22.25, W(0.3, True, 1.3), 0.75),
        (22.6, W(0.5, True, 0.8), 0.45), (24.3, swipe(), 0.5), (27.08, W(0.3), 0.4), (29.05, W(0.3, False, 1.2), 0.7),
        (29.35, W(0.4), 0.45), (30.2, W(0.6, True, 0.7), 0.35), (31.25, click(), 0.7), (31.65, W(0.3, True, 1.3), 0.75),
        (32.4, typing(1.0), 0.4), (33.47, click(), 0.6), (33.6, W(0.5, True, 0.9), 0.5), (35.7, W(0.3, False, 1.2), 0.7),
        (36.0, W(0.55, True, 0.8), 0.5), (37.85, ui_pop(1318.5), 0.45), (39.41, ui_pop(1480), 0.45), (40.35, swipe(), 0.45),
        (40.75, ui_pop(1760), 0.4), (41.26, W(0.35), 0.45), (41.7, typing(0.6), 0.4), (43.25, suck(0.25), 0.55),
        (43.6, shimmer(1.6), 0.35), (45.5, impact(1.1), 0.95), (46.35, W(0.3, False, 1.2), 0.75),
        (46.6, W(0.35), 0.45), (46.9, typing(0.95), 0.35), (47.92, W(0.3), 0.45), (48.3, W(0.45, True, 0.6), 0.35),
        (48.78, thud(), 0.5), (48.8, click(), 0.6), (49.45, click(), 0.8), (49.5, ui_pop(1760), 0.45), (49.48, impact(0.25), 0.45),
        (49.82, click(), 0.7), (49.85, thud(), 0.45), (49.8, impact(0.25), 0.45), (50.3, impact(0.35), 0.5),
        (51.1, W(0.3), 0.45), (51.15, typing(1.1), 0.35), (52.35, match_lock(), 0.8), (53.1, W(0.3, True, 1.3), 0.75),
        (56.72, suck(0.23), 0.55), (56.9, W(0.3, False), 0.5), (57.45, click(), 0.75), (57.65, W(0.35, True, 1.1), 0.45),
        (58.15, W(0.45, True, 0.6), 0.35), (58.6, scan_hum(1.3), 0.6), (60.03, W(0.5, True, 0.8), 0.5),
        (62.75, W(0.3, False, 1.2), 0.75), (63.19, W(0.55, True, 0.8), 0.45), (65.03, chime(), 0.85), (65.2, impact(0.3), 0.45),
        (67.58, zap(), 0.55), (68.2, match_lock(), 0.75), (69.2, ui_pop(1318.5), 0.45), (71.45, suck(0.25), 0.55),
        (71.7, impact(0.4), 0.55), (71.86, zap(), 0.45), (72.66, zap(), 0.45), (73.3, zap(), 0.45), (74.56, shimmer(1.4), 0.4), (75.46, impact(0.3), 0.45),
        (77.2, impact(0.5), 0.65), (78.5, impact(0.6), 0.7), (80.02, W(0.3, True, 1.2), 0.6), (80.15, impact(0.4), 0.5), (80.9, stamp(), 0.6),
        (81.9, W(0.3, True, 1.3), 0.75), (83.8, W(0.3, True, 1.2), 0.55), (84.45, impact(0.6), 0.75), (84.78, stretch(), 0.6), (85.15, suck(0.25), 0.55),
        (85.4, impact(0.5), 0.6), (85.4, shimmer(1.6), 0.4), (86.2, impact(0.3), 0.5), (87.32, impact(0.3), 0.5), (88.2, impact(0.3), 0.5),
        (88.56, impact(0.5), 0.6), (89.4, W(0.3, True, 1.2), 0.75), (91.64, ui_pop(880), 0.55), (92.3, impact(0.9), 0.85),
        (92.52, logo_hit(), 0.85), (93.0, suck(0.3), 0.65), (93.25, shimmer(1.6), 0.4), (94.0, W(0.45, True, 0.8), 0.5),
        (94.6, typing(0.7), 0.45), (95.93, click(), 0.8), (96.0, ui_pop(1318.5), 0.5), (97.35, click(), 0.8), (97.37, click(), 0.4),
        (97.4, bell(1568, 0.9, 1.5, 2.0) * 0.25, 0.6), (100.94, shimmer(1.6), 0.35), (102.7, end_sting(), 0.9),
    ]
    for t, x, g in cues: place(bus, x, t, g)
    for i in range(8): place(bus, thud(), 82.55 + i * 0.06 + 0.28, 0.28)          # BUILDING blocks land
    for i in range(5): place(bus, tick(), 27.6 + i * 0.12, 0.5)                    # step chips
    for i in range(7): place(bus, tick(), 54.4 + i * 0.27, 0.45)                   # method selection
    for i in range(5): place(bus, msg_pop(), 60.4 + i * 0.2, 0.35)                 # UPI app chips
    for i in range(6): place(bus, zap() * 0.5, 74.6 + i * 0.3, 0.3)               # data pulses
    return bus[:N]

def load_vo():
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(VO_SRC), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True).stdout
    v = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
    out = np.zeros((N, 2)); out[:min(N, len(v))] = v[:N]
    return out

def duck_env(vo):
    hop = 48; a = np.abs(vo).mean(1)
    e = a[: len(a) // hop * hop].reshape(-1, hop).max(1)
    e = np.clip(e / (np.percentile(e, 98) + 1e-9) * 1.6, 0, 1)
    ka, kr = np.exp(-1 / 30), np.exp(-1 / 350)
    out = np.empty_like(e); s = 0.0
    for i, v in enumerate(e):
        s = v + (s - v) * (ka if v > s else kr); out[i] = s
    full = np.repeat(out, hop)
    return np.pad(full, (0, N - len(full)), mode='edge')[:N]

if __name__ == "__main__":
    vo = load_vo(); m = music(); s = sfx(); d = duck_env(vo)
    m = m * 10 ** ((rms_db(vo) - 3 - rms_db(m)) / 20) * (1 - 0.62 * d)[:, None]
    s = s / np.max(np.abs(s)) * 10 ** (-3 / 20) * np.max(np.abs(vo)) / 0.9
    mix = vo + m + s * 0.85
    for name, x in (("vo", vo), ("music", m), ("sfx", s * 0.85), ("mix_premaster", mix)):
        wavfile.write(HERE / f"{name}.wav", SR, x.astype(np.float32))
    print("written; mix peak", round(float(np.max(np.abs(mix))), 3))
