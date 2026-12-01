---
name: motion-reel
description: Make voiceover-synced motion-graphics promo videos (Instagram Reels 9:16 or YouTube 16:9) from a voiceover, brand assets, references and product screens, using the motion-reel-kit repo (HTML/CSS/JS scenes rendered frame-exact with headless Edge/Chrome, synthesized license-free score + SFX, kinetic captions). Use for "make a reel/promo/ad/explainer video", "animate this voiceover", "motion graphics", "kinetic typography video", "style frames".
---

# Motion Reel (motion-reel-kit)

Repo root = folder containing `kit/`, `projects/`, `templates/`. All commands run from the repo root.
Deep references (read only when needed): `docs/ENGINE.md` (API + components + motion recipes), `docs/PIPELINE.md`
(captures, Android, mock APIs, troubleshooting), `docs/RULES.md` (design + accuracy rules), `docs/SOUND.md`.
Worked examples: `projects/payxa_reel01` (87 s, style-frame workflow), `projects/payxa_reel02` (104 s, real product
screens, captions, 24 scenes). Copy patterns from them instead of inventing new ones.

## Setup (once)
`npm install` · `pip install -r requirements.txt` · ffmpeg on PATH · Edge or Chrome installed (`BROWSER_PATH` to override).

## Pipeline
1. **Scaffold**: `python kit/tools/new_project.py <name> --format 9:16|16:9 --vo <voiceover.mp3>`
   (sets size + duration = VO + 1 s). Format switch = `config.json` width/height; layout per format in `motion/project.css`
   (`.fmt-9x16` default rules, `.fmt-16x9 ...` overrides). Safe zones: 9:16 content y 200–1420 (captions 1438+);
   16:9 content y 140–800 (captions at H−250).
2. **References**: `python kit/tools/ref_analyze.py <folder>` → read `_analysis/*_sheet_*.jpg` + `*_cuts.txt` and
   `images_sheet.jpg`. Note palette, type roles, motion devices, cut rhythm (cuts/sec), finish (grain, blur, light).
3. **Assets**: search the user's project folders for logos/screens/source (`Get-ChildItem -Recurse` with name filters;
   skip node_modules; never open .env/keys). Logo: `kit/tools/logo_cutout.py` (key bg, split mark/wordmark) and
   `logo_split.py` (pixel layers for an assemble reveal). Real screens: `kit/tools/capture_web.mjs` (public pages),
   Android `kit/tools/android/*.ps1`, local app + `examples/mock_api.mjs` for authenticated UI. Competitor logos:
   `fetch_logos.mjs` from official sites only. See PIPELINE.md.
4. **Voiceover**: `python kit/tools/vo_analyze.py projects/<name>` → speech regions + whisper words. Build
   `script.json` (lines = [start,end,[chunks]], `*red*` keywords, `"chunk@12.3"` pins to a word time), then
   `python kit/tools/captions.py projects/<name>`. Use the approved script's wording; VO is the timing master.
5. **Style frames (if the user wants approval first)**: HTML comps → `kit/tools/render_frames.py` → contact sheet →
   STOP for approval. (Example: `projects/payxa_reel01/styleframes`.)
6. **Build scenes**: markup in `motion/parts/*.html` (one `<section class="frame" id=…><div class="cam …">` per scene,
   ids on everything animated), timeline in `motion/scenes*.js` with absolute VO seconds. Register files in `config.json`.
7. **Review stills often**: `node kit/tools/render.mjs --project projects/<name> --times 1,4.5,9 --out <tmp>` then
   `python kit/tools/sheet.py <tmp> <tmp>/s.jpg 8 200` and look. Fix overflow/overlap before full renders.
   Live preview: `node kit/tools/render.mjs --project projects/<name> --serve 1 --port 8790` → open URL `?t=12.5`.
8. **Sound**: write `audio/audio.json` (bpm, hit, sections, risers, cues) → `python kit/audio/score.py projects/<name>`
   → `python kit/audio/master.py projects/<name>` (−14 LUFS, −1 dBTP). Original synth = no licensing.
9. **Render + encode**: `node kit/tools/render.mjs --project projects/<name>` (resumable, run in background) →
   `python kit/tools/encode.py projects/<name>` → `renders/<name>_<W>x<H>.mp4` (H.264 High, BT.709, AAC 320k).
10. **QC**: `python kit/tools/qc.py <mp4> --hits <key hit times> --sheet <tmp>/qc.jpg` and look at the sheet.
    Report honestly what was/wasn't verified (you cannot hear audio).

## Scene authoring (cheat sheet — full API in docs/ENGINE.md)
```js
S.push((t) => { if (!E.scene('s3', t, 9.1, 20.75)) return;           // visible window (overlap 0.1 s for transitions)
  A('s3cam', t, { x: u => K(u,[[20.4,0],[20.7,-1500,'inE']]) + shake(u,16.45,16,.35), s: [[14.5,1],[20.4,1.05,'ioQ']] });
  A('kyc', t, { s: [[16.2,1.8],[16.45,1,'outE']], o: [[16.2,0],[16.24,1]] });   // slam on the spoken word
  type('label', P(t, 9.12, 9.5)); clip('tag', P(t, 24.3, 24.7, 'outC')); draw('wirePath', P(t, 52, 52.35)); });
```
Velocity motion blur is automatic (`blur:false` to disable). Eases: lin inQ outQ ioQ inC outC ioC inE outE ioE outB outB2 outEl.
Transitions used: whip (cam x out `inE` → next cam in `outE`), vertical whip, iris `clipPath circle()`, red wipe `#fxRed`,
flash `#fxFlash`, zoom-through (cam s→8), squash (cam sy→0.02), light-line handoff (streak rotates into logo slash).

## Non-negotiables
- VO untouched; every visual/caption lands on or after its word. Captions ≤ ~4 words, keywords red.
- Original logo only (cut out, never redrawn). Real product screens where possible; anything recreated, planned or
  illustrative gets an on-screen label ("Concept UI", "Product preview · planned", "Illustrative alert").
- No fabricated metrics/claims; no claims about competitors; competitor logos only from official sources, with a
  provenance file. Never enter passwords/payments; mask secrets; demo data only.
- Vary layouts/transitions; no generic stock/AI filler; check text never overflows the frame or the caption zone.
