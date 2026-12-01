"""PayXa Reel 01 score + SFX cue sheet (uses kit/audio/synth.py). Run: python projects/payxa_reel01/audio/score.py"""
import sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[2] / 'kit' / 'audio'))
from synth import *
import synth
HERE = Path(__file__).resolve().parent  # re-set: synth also defines HERE

DUR = 87.5; N = int(SR * DUR)

BPM = 96; BEAT = 60 / BPM; BAR = 4 * BEAT; HIT = 39.62
BAR0 = HIT - 16 * BAR            # bar 0 start (-0.38 s)
D3, F3, A3, Bb2, G2, A2, Cs3, E3 = 146.83, 174.61, 220.0, 116.54, 98.0, 110.0, 138.59, 164.81
PROG = [((D3, F3, A3), 73.42), ((Bb2, D3, F3), 58.27), ((G2, Bb2, D3), 49.0), ((A2, Cs3, E3), 55.0)]
ARP = [[587.3, 698.5, 880, 1174.7], [466.2, 587.3, 698.5, 932.3], [392, 466.2, 587.3, 784], [440, 554.4, 659.3, 880]]

def section(t):
    if t < 9.5: return 'intro'
    if t < 22.9: return 'build1'
    if t < 35.3: return 'build2'
    if t < HIT: return 'break'
    if t < 63.5: return 'full'
    if t < 74.3: return 'full2'
    if t < 77.6: return 'break2'
    if t < 86.2: return 'outro'
    return 'end'

def music():
    drums = np.zeros((N, 2)); bass = np.zeros((N, 2)); pads = np.zeros((N, 2)); keys = np.zeros((N, 2))
    K, C, HC, HO = kick(), clap(), hat(), hat(True)
    for b in range(0, 37):
        bt = BAR0 + b * BAR; chord, root = PROG[b % 4]
        if -0.5 < bt < 87.5:
            sec = section(max(bt, 0))
            cut = {'intro': 700, 'build1': 900, 'build2': 1200, 'break': 1500, 'break2': 1500}.get(sec, 1700)
            if sec != 'end': place(pads, pad_chord(chord, BAR + 1.2, cut), bt, 0.55 if sec in ('break', 'break2') else 0.4)
        for s in range(16):
            t = bt + s * BEAT / 4
            if t < 0 or t >= 87.5: continue
            sec = section(t)
            if sec in ('break', 'break2', 'end'): continue
            if sec == 'intro':
                if s % 4 == 2 and t > 4.6: place(drums, HC, t, 0.25, 0.3)
                if s == 0 and t > 2: place(drums, K, t, 0.35)
                if s % 8 == 0: place(bass, bass_note(root / 2, 0.9), t, 0.5)
                continue
            if sec == 'build1':
                if s in (0, 8): place(drums, K, t, 0.7)
                if s % 2 == 0: place(drums, HC, t, 0.28, 0.3)
                if s % 2 == 0: place(bass, bass_note(root, BEAT / 2.2), t, 0.35)
                continue
            if sec == 'build2':
                if s in (0, 8, 10): place(drums, K, t, 0.8)
                if s in (4, 12): place(drums, C, t, 0.55, -0.1)
                place(drums, HC, t, 0.18 + 0.12 * (s % 2 == 0), 0.3)
                if s % 2 == 0: place(bass, bass_note(root, BEAT / 2.2), t, 0.45)
                if b % 2 == 1 and s % 2 == 0: place(keys, pluck(ARP[b % 4][(s // 2) % 4]), t, 0.25, 0.4 if s % 4 else -0.4)
                continue
            # full grooves + outro
            outro = sec == 'outro'
            if s in (0, 6, 8, 11) and not (outro and s in (6, 11)): place(drums, K, t, 1.0)
            if s in (4, 12): place(drums, C, t, 0.7 if not outro else 0.5, -0.1)
            if s % 2 == 0 or (b % 2 == 1 and s >= 13): place(drums, HC, t, 0.3, 0.3)
            if sec == 'full2' and s == 14: place(drums, HO, t, 0.35, -0.3)
            if s in (0, 3, 6, 8, 11, 14): place(bass, bass_note(root, BEAT * 0.7), t, 0.6)
            if not outro: place(keys, pluck(ARP[b % 4][s % 4] * (2 if s % 8 >= 4 else 1)), t, 0.2, 0.5 if s % 2 else -0.5)
    # sidechain pump on bass/pads from kick positions in the grooves
    pump = np.ones(N)
    for b in range(37):
        for s in (0, 6, 8, 11):
            t = BAR0 + b * BAR + s * BEAT / 4
            if section(max(t, 0)) in ('full', 'full2', 'build2'):
                i = int(t * SR)
                if 0 <= i < N:
                    seg = 1 - 0.55 * np.exp(-T(0.25) / 0.07); n = min(len(seg), N - i); pump[i:i + n] = np.minimum(pump[i:i + n], seg[:n])
    bass *= pump[:, None]; pads *= (0.4 + 0.6 * pump)[:, None]
    keys = keys + 0.35 * np.roll(keys, int(BEAT * 0.75 * SR), 0)[:, ::-1]  # ping-pong delay
    # risers + drop accents
    place(pads, stereo(riser(HIT - 37.3)), 37.3, 0.55)
    place(pads, stereo(rev_swell(0.75)), HIT - 0.75, 0.6)
    place(pads, stereo(riser(77.6 - 75.6, 200, 2400)), 75.6, 0.5)
    place(pads, stereo(riser(1.4, 150, 900)), 21.5, 0.25)
    mix = reverb(pads, 0.35)[:N] + reverb(keys, 0.3)[:N] + drums + bass
    # gentle fade at the very end
    f = np.ones(N); i = int(86.2 * SR); f[i:] = np.exp(-T((N - i) / SR) / 0.35); mix *= f[:, None]
    return np.tanh(mix * 0.9)

# ======================= SFX CUE SHEET =======================
def sfx():
    bus = np.zeros((N + SR * 3, 2))
    W = lambda d=0.45, up=True, b=1.0: whoosh(d, up, b)
    cues = [
        (0.0, shimmer(1.2), 0.35), (0.6, W(0.28), 0.5), (0.86, impact(0.6), 0.8),
        (3.54, ui_pop(1318.5), 0.7), (3.96, ui_pop(1480), 0.7), (4.2, ui_pop(1661), 0.7), (4.55, W(0.32, True, 1.3), 0.9),
        (6.48, paper_slap(), 0.8), (6.78, paper_slap(), 0.7), (7.95, swipe(), 0.6), (8.45, stamp(), 0.9), (8.85, W(0.3, True, 1.2), 0.7),
        (10.78, click(), 0.6), (11.5, click(), 0.6), (12.32, click(), 0.6), (12.96, click(), 0.6), (13.35, denied(), 0.7),
        (14.35, W(0.35, False), 0.6), (16.2, stamp(), 1.0), (16.6, click(), 0.5), (17.1, W(0.3), 0.5), (17.4, impact(0.35), 0.6),
        (18.12, W(0.3), 0.5), (18.42, impact(0.5), 0.7), (19.75, swipe(), 0.6), (20.42, W(0.3, False), 0.6), (20.72, glitch(), 0.7),
        (21.98, impact(0.5), 0.7), (22.78, glitch(0.14), 0.7),
        (23.9, impact(0.9), 0.85), (24.95, W(0.5, True, 0.9), 0.6), (25.75, scan_hum(), 0.7), (26.34, ui_pop(1760), 0.5),
        (27.25, msg_pop(), 0.8), (27.72, msg_pop(), 0.6), (28.86, msg_pop(), 0.8), (29.35, W(0.3, True, 1.3), 0.9),
        (30.75, impact(0.3), 0.55), (31.52, impact(0.3), 0.55), (32.3, thud(), 0.7), (33.55, impact(0.9), 0.85),
        (34.3, stretch(), 0.7), (34.46, impact(1.0), 0.9), (35.05, click(), 0.6), (35.18, suck(0.38), 0.8),
        (35.5, shimmer(1.8), 0.45), (38.98, W(0.55, True, 0.8), 0.4), (HIT, logo_hit(), 1.0), (39.86, click(), 0.5),
        (40.94, W(0.28), 0.45), (41.33, swipe(), 0.5), (42.4, W(0.28), 0.4), (43.88, W(0.3, True, 1.3), 0.8),
        (44.4, W(0.5, True, 0.8), 0.5), (45.12, impact(0.5), 0.7), (45.5, click(), 0.7), (46.0, suck(0.43), 0.7),
        (46.55, W(0.55, True, 0.8), 0.5), (48.78, chime(), 0.9), (48.78, impact(0.3), 0.45), (50.2, W(0.3, False, 1.2), 0.8),
        (51.94, impact(0.5), 0.7), (52.0, zap(), 0.6), (52.32, match_lock(), 0.9), (54.84, W(0.25), 0.4), (55.7, ui_pop(660), 0.5),
        (56.35, W(0.3, True, 1.2), 0.8), (58.0, zap(), 0.55), (58.45, typing(1.6), 0.5), (59.06, zap(), 0.55), (60.3, zap(), 0.55),
        (62.54, shimmer(1.4), 0.4), (63.3, suck(0.3), 0.7),
        (63.68, impact(0.6), 0.75), (64.96, impact(0.6), 0.75), (66.5, impact(0.85), 0.85),
        (68.3, impact(0.5), 0.6), (68.3, shimmer(1.6), 0.4), (69.22, impact(0.3), 0.55), (70.32, impact(0.3), 0.55),
        (71.18, impact(0.3), 0.55), (71.56, impact(0.55), 0.65), (73.05, shimmer(1.2), 0.35), (74.18, W(0.3, True, 1.2), 0.8),
        (76.5, ui_pop(880), 0.6), (77.32, impact(0.9), 0.85), (77.6, logo_hit(), 0.85), (78.05, suck(0.33), 0.7),
        (78.38, shimmer(1.6), 0.4), (79.9, W(0.45, True, 0.8), 0.5), (80.14, typing(0.6), 0.45), (81.25, click(), 0.8),
        (81.3, ui_pop(1318.5), 0.5), (82.6, click(), 0.8), (82.62, click(), 0.4), (82.65, bell(1568, 0.9, 1.5, 2.0) * 0.25, 0.6),
        (86.25, end_sting(), 0.9),
    ]
    for t, x, g in cues: place(bus, x, t, g)
    for k in range(int((22.75 - 21.0) / 0.25) + 1): place(bus, tick(), 21.0 + k * 0.25, 0.6)
    return bus[:N]


if __name__ == '__main__':
    vo = load_vo(HERE.parent / 'voiceover' / 'vo.flac', DUR)
    m = music(); s = sfx(); d = duck_env(vo)
    m = m * 10 ** ((rms_db(vo) - 3 - rms_db(m)) / 20) * (1 - 0.62 * d)[:, None]
    s = s / np.max(np.abs(s)) * 10 ** (-3 / 20) * np.max(np.abs(vo)) / 0.9
    mix = vo + m + s * 0.85
    for name, x in (('vo', vo), ('music', m), ('sfx', s * 0.85), ('mix_premaster', mix)):
        wavfile.write(HERE / f'{name}.wav', SR, x.astype(np.float32))
    print('written; mix peak', round(float(np.max(np.abs(mix))), 3))
