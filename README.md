# motion-reel-kit

Voiceover-synced **motion-graphics promo videos** (Instagram Reels **9:16** and YouTube **16:9**) authored as
HTML/CSS/JS scenes and rendered frame-exact with headless Edge/Chrome. Includes an original synthesized score +
SFX library, kinetic captions, capture tools for real product screens, and two complete worked examples (PayXa).

Built so an AI agent (Claude Code or any other) can produce a new video from: a voiceover + brand assets +
references + product screens. The agent entry point is **`.claude/skills/motion-reel/SKILL.md`**.

```
kit/engine     engine.js (keyframes, easing, motion blur, seek), loader.js, stage.css, captions_layer.js, index.html
kit/design     tokens.css (brand tokens, type, backgrounds, HUD, UI kit), components.css (browser, device, editor…), qr.js
kit/audio      synth.py (instruments + SFX), score.py (audio.json → music/sfx/mix), master.py (−14 LUFS)
kit/tools      new_project, ref_analyze, vo_analyze, captions, render.mjs, render_frames, encode, qc, sheet,
               logo_cutout, logo_split, capture_web, fetch_logos, android/*.ps1, examples/ (mock API + state capture)
templates/starter   4-scene starter that works in both 9:16 and 16:9
projects/payxa_reel01   87.5 s reel: style frames → animation (approved workflow), logo reveal
projects/payxa_reel02   104 s "How PayXa works": live site + real app + real checkout UI, captions, 24 scenes
references/     the design + video references used        brand/   PayXa + CodeXa logo sources
docs/           ENGINE.md, PIPELINE.md, RULES.md, SOUND.md, sample_16x9_starter.mp4
```

## Quick start
```powershell
npm install
pip install -r requirements.txt
python kit/tools/new_project.py my_promo --format 16:9 --vo path\to\voiceover.mp3
python kit/tools/captions.py projects/my_promo
node kit/tools/render.mjs --project projects/my_promo --times 1,4,8 --out stills
python kit/audio/score.py projects/my_promo; python kit/audio/master.py projects/my_promo
node kit/tools/render.mjs --project projects/my_promo
python kit/tools/encode.py projects/my_promo
```
Re-render an example: `node kit/tools/render.mjs --project projects/payxa_reel02` → `python projects/payxa_reel02/audio/score.py`
→ `python kit/audio/master.py projects/payxa_reel02` → `python kit/tools/encode.py projects/payxa_reel02`.

Requirements: Node 18+, Python 3.10+, ffmpeg, Microsoft Edge or Google Chrome. Optional: faster-whisper (transcripts),
Android SDK emulator (app captures).

Notes: third-party logos in `projects/payxa_reel02/sources/logos` are trademarks of their owners, captured from their
official sites for identification only (see `*_source.txt`). Reference images/video are for internal style reference.
