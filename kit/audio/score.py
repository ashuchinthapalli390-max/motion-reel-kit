"""Data-driven score + SFX + mix for any project. No Python editing needed: write <project>/audio/audio.json.

{
  "bpm": 96, "hit": 18.0,                       # main downbeat (logo reveal) — the bar grid is aligned to it
  "sections": [[0,"intro"],[2.7,"build"],[13.4,"break"],[18,"full"],[27,"mid"],[43.4,"break"],[45.5,"full2"],[92.5,"outro"],[102.6,"end"]],
  "risers": [[15.6, 18.0], [43.6, 45.5]],       # [start, peak] noise+tone risers into hits
  "music_db": -3,                               # music RMS relative to VO before ducking
  "duck": 0.62,                                 # 0..1 how much music dips under speech
  "cues": [ [0.0, "shimmer", 0.3], [18.0, "logo_hit", 1.0], [2.36, "click", 0.7],
            [0.25, "typing", 0.4, {"d": 1.0}], [4.35, "impact", 0.7, {"size": 0.6}],
            [21.0, "tick", 0.5, {"repeat": 8, "every": 0.25}] ]
}
Section names: intro | build | mid | full | full2 | break | outro | end
Cue names: any SFX in synth.py — impact(size) whoosh(d,up,bright) whip suck(d) swipe stamp paper_slap ui_pop(f) click tick
  msg_pop denied scan_hum(d) chime match_lock zap typing(d) glitch(d) shimmer(d) thud stretch logo_hit end_sting bell(f,d)
usage: python kit/audio/score.py projects/<name>     -> audio/{vo,music,sfx,mix_premaster}.wav
then:  python kit/audio/master.py projects/<name>    -> audio/master_mix.wav (-14 LUFS, -1 dBTP)
"""
import json, sys
from pathlib import Path
import numpy as np
from scipy.io import wavfile
sys.path.insert(0, str(Path(__file__).resolve().parent))
import synth as s
from synth import SR, T, stereo, place, reverb

P = Path(sys.argv[1]).resolve()
cfg = json.loads((P / "config.json").read_text(encoding="utf-8-sig"))
A = json.loads((P / "audio" / "audio.json").read_text(encoding="utf-8-sig"))
DUR = cfg["duration"]; N = int(SR * DUR)
BPM = A.get("bpm", 96); BEAT = 60 / BPM; BAR = 4 * BEAT; HIT = A.get("hit", 0.0)
BAR0 = HIT - np.ceil(HIT / BAR) * BAR
SECS = sorted(A.get("sections", [[0, "full"]]))
def section(t):
    cur = SECS[0][1]
    for a, name in SECS:
        if t >= a: cur = name
    return cur

def music():
    drums = np.zeros((N, 2)); bass = np.zeros((N, 2)); pads = np.zeros((N, 2)); keys = np.zeros((N, 2))
    K_, C_, HC, HO = s.kick(), s.clap(), s.hat(), s.hat(True)
    nb = int((DUR - BAR0) / BAR) + 2
    for b in range(nb):
        bt = BAR0 + b * BAR; chord, root = s.PROG[b % 4]; sec0 = section(max(bt, 0))
        if sec0 != 'end' and bt < DUR:
            cut = {'intro': 700, 'build': 950, 'break': 1500, 'mid': 1300}.get(sec0, 1700)
            place(pads, s.pad_chord(chord, BAR + 1.2, cut), bt, 0.55 if sec0 == 'break' else 0.4)
        for k in range(16):
            t = bt + k * BEAT / 4
            if t < 0 or t >= DUR: continue
            sec = section(t)
            if sec in ('break', 'end'): continue
            if sec == 'intro':
                if k % 4 == 2: place(drums, HC, t, 0.22, 0.3)
                if k % 8 == 0: place(bass, s.bass_note(root / 2, 0.9), t, 0.5)
            elif sec == 'build':
                if k in (0, 8, 10): place(drums, K_, t, 0.75)
                if k in (4, 12): place(drums, C_, t, 0.45, -0.1)
                if k % 2 == 0: place(drums, HC, t, 0.25, 0.3); place(bass, s.bass_note(root, BEAT / 2.2), t, 0.4)
            elif sec == 'mid':
                if k in (0, 8): place(drums, K_, t, 0.8)
                if k in (4, 12): place(drums, C_, t, 0.45, -0.1)
                if k % 2 == 0: place(drums, HC, t, 0.22, 0.3)
                if k in (0, 6, 8, 14): place(bass, s.bass_note(root, BEAT * 0.7), t, 0.5)
            else:  # full / full2 / outro
                outro = sec == 'outro'
                if k in (0, 6, 8, 11) and not (outro and k in (6, 11)): place(drums, K_, t, 1.0)
                if k in (4, 12): place(drums, C_, t, 0.7 if not outro else 0.45, -0.1)
                if k % 2 == 0 or (b % 2 == 1 and k >= 13): place(drums, HC, t, 0.3, 0.3)
                if sec == 'full2' and k == 14: place(drums, HO, t, 0.32, -0.3)
                if k in (0, 3, 6, 8, 11, 14): place(bass, s.bass_note(root, BEAT * 0.7), t, 0.6)
                if not outro: place(keys, s.pluck(s.ARP[b % 4][k % 4] * (2 if k % 8 >= 4 else 1)), t, 0.18, 0.5 if k % 2 else -0.5)
    pump = np.ones(N)
    for b in range(nb):
        for k in (0, 6, 8, 11):
            t = BAR0 + b * BAR + k * BEAT / 4
            if 0 <= t < DUR and section(t) in ('full', 'full2', 'mid', 'build'):
                i = int(t * SR); seg = 1 - 0.55 * np.exp(-T(0.25) / 0.07); n = min(len(seg), N - i); pump[i:i + n] = np.minimum(pump[i:i + n], seg[:n])
    bass *= pump[:, None]; pads *= (0.4 + 0.6 * pump)[:, None]
    keys = keys + 0.35 * np.roll(keys, int(BEAT * 0.75 * SR), 0)[:, ::-1]
    for a, b in A.get("risers", []):
        place(pads, stereo(s.riser(b - a, 200, 2400)), a, 0.5); place(pads, stereo(s.rev_swell(0.6)), b - 0.6, 0.55)
    mix = reverb(pads, 0.35)[:N] + reverb(keys, 0.3)[:N] + drums + bass
    end = next((a for a, n in SECS if n == 'end'), DUR)
    f = np.ones(N); i = int(min(end, DUR) * SR); f[i:] = np.exp(-T((N - i) / SR) / 0.4); mix *= f[:, None]
    return np.tanh(mix * 0.9)

def sfx():
    bus = np.zeros((N + SR * 4, 2))
    alias = {"whip": lambda **k: s.whoosh(0.3, True, 1.3)}
    for cue in A.get("cues", []):
        t, name, g = cue[0], cue[1], cue[2] if len(cue) > 2 else 0.6
        kw = dict(cue[3]) if len(cue) > 3 else {}
        rep, every = kw.pop("repeat", 1), kw.pop("every", 0.2)
        fn = alias.get(name) or getattr(s, name)
        for r in range(rep): place(bus, fn(**kw), t + r * every, g)
    return bus[:N]

if __name__ == "__main__":
    vo = s.load_vo(P / cfg.get("vo", "voiceover/vo.mp3"), DUR); m = music(); fx = sfx(); d = s.duck_env(vo)
    ref = s.rms_db(vo) if np.max(np.abs(vo)) > 1e-4 else -20.0   # no VO yet -> music at -20 dBFS RMS
    m = m * 10 ** ((ref + A.get("music_db", -3) - s.rms_db(m)) / 20) * (1 - A.get("duck", 0.62) * d)[:, None]
    if np.max(np.abs(fx)) > 0: fx = fx / np.max(np.abs(fx)) * 10 ** (-3 / 20) * max(np.max(np.abs(vo)), 0.35) / 0.9
    mix = vo + m + fx * 0.85
    out = P / "audio"
    for name, x in (("vo", vo), ("music", m), ("sfx", fx * 0.85), ("mix_premaster", mix)):
        wavfile.write(out / f"{name}.wav", SR, x.astype(np.float32))
    print("written", out, "mix peak", round(float(np.max(np.abs(mix))), 3))
