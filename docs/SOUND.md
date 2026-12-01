# Sound

Everything is synthesized in `kit/audio/synth.py` (numpy/scipy): no samples, no library music → no licensing.
A project either writes `audio/audio.json` (data-driven, preferred) for `kit/audio/score.py`, or its own
`audio/score.py` (see the two PayXa projects) for full control.

## audio.json
```json
{ "bpm": 96, "hit": 18.0,
  "sections": [[0,"intro"],[2.7,"build"],[13.4,"break"],[18,"full"],[27,"mid"],[43.4,"break"],[45.5,"full2"],[92.5,"outro"],[102.6,"end"]],
  "risers": [[15.6,18.0],[43.6,45.5]],
  "music_db": -3, "duck": 0.62,
  "cues": [[18.0,"logo_hit",1.0],[2.36,"click",0.7],[0.25,"typing",0.4,{"d":1.0}],[21,"tick",0.5,{"repeat":8,"every":0.25}]] }
```
- `hit` aligns the bar grid so the main downbeat lands on the logo reveal.
- Sections: `intro` (pad + light hats) · `build` (kick/clap/bass pulse) · `mid` (steady, uncluttered under narration) ·
  `full` / `full2` (groove + arps; full2 adds open hats) · `break` (pad only — put a riser into the next hit) · `outro` · `end` (fade).
- Mix: music is set `music_db` relative to the VO RMS and ducked by `duck` under speech (fast attack, 350 ms release).

## SFX names (cue[1]) and params (cue[3])
`impact{size}` `whoosh{d,up,bright}` `whip` `suck{d}` `swipe` `stamp` `paper_slap` `ui_pop{f}` `click` `tick` `msg_pop`
`denied` `scan_hum{d}` `chime` (notification) `match_lock` (success) `zap` (data/wire) `typing{d}` `glitch{d}` `shimmer{d}`
`thud` `stretch` `logo_hit` `end_sting` `bell{f,d}` · any cue accepts `repeat` + `every`.
Rule: sound only meaningful keyframes (slams, UI events, transitions, logo); ~1 cue per 1–2 s on average.

## Commands
`python kit/audio/score.py projects/<p>` → `python kit/audio/master.py projects/<p>` → stems + `master_mix.wav`.
Check: `ffmpeg -i audio/vo.wav -af ebur128 -f null -` etc. Typical: VO −23, music −34, sfx −30 LUFS before master.
