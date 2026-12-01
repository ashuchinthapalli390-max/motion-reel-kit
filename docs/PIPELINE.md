# Pipeline details, capture recipes, troubleshooting

## Folder per project
```
projects/<name>/
  config.json  script.json  vo_analysis.json  <name>_captions.srt
  voiceover/vo.mp3      assets/ (logos, cutouts)      sources/ (web/, app/, checkout/, logos/ captures)
  motion/ index.html  parts/*.html  scenes*.js  project.css  captions.js
  audio/  audio.json (or score.py)  vo/music/sfx/mix_premaster/master_mix.wav
  renders/ frames/  <name>_<W>x<H>.mp4
```

## Voiceover → script.json
1. `python kit/tools/vo_analyze.py projects/<p>` prints speech regions (silence-based; best line boundaries) and whisper segments/words.
2. Map each approved-script line to a region `[start, end]`; split into ≤4-word chunks; mark keywords `*like this*`.
3. Where whisper's English words match the audio (names, acronyms, English phrases), pin chunks: `"*KYC*,@5.66"` (all chunks of that line must be pinned).
4. Light-background time ranges → `"light": [[a,b]]`.
5. `python kit/tools/captions.py projects/<p>` → `motion/captions.js` + `.srt`.
Key sync rule: slams/hits at the word's start time; captions never before the word.

## Real product footage
- **Public pages**: `node kit/tools/capture_web.mjs projects/<p>/sources/web pages.json` (desktop @2x + mobile @3x, viewport + full page; `WAIT=8000` if the site has intro animations).
- **Android app** (emulator or device via adb): boot `emulator -avd <name> -no-window -no-audio`; do not downgrade an installed newer build; navigate with `kit/tools/android/tap_text.ps1 "Next"`, capture with `app_step.ps1 <name>` (auto-dismisses "not responding" dialogs). Use an unpaired/demo account so no private data appears.
- **Authenticated web UI without logging in**: copy the app's source to a temp folder (exclude `.env*`), point its API base env var at `kit/tools/examples/mock_api.mjs` (dummy data, `/__state/<STATUS>` switches states), run its dev server on localhost, capture states with a script like `examples/capture_checkout.mjs`. Hide dev overlays (`nextjs-portal{display:none}`). Never create real orders/payments.
- **Signed-in dashboards**: only the user can sign in. Ask them to sign in in the browser pane, or recreate the UI from its source (real labels/colours, demo data) and label it on screen.
- **Competitor/partner logos**: `node kit/tools/fetch_logos.mjs projects/<p>/sources/logos logos.json` (official site header at 4x + provenance). Do not use approximate in-app icons as "official logos".
- Mask secrets (API keys, tokens, emails, VPAs) before use: blur box or `••••`.

## Style frames (approval stage)
HTML file with `<section class="frame" id="f1">` comps linking `../../../kit/design/tokens.css` and `qr.js` →
`python kit/tools/render_frames.py <html> <out> f1 f2 …` → `sheet.py` contact sheet → present, wait for approval.

## Render tips
- Full render ≈ 10–25 fps with 6 workers; heavy scenes (large screenshots + blur) are slower. Workers interleave frames.
- Frames are resumable: rerun the same command after a crash/edit; delete frames in a time range to re-render only that range (`--start/--end`).
- `PAGE ERROR` lines in the log = JS errors in a scene; fix before rendering.
- Windows PowerShell 5 writes UTF-8 **with BOM**; tools tolerate it, but prefer writing JSON with an editor/Python.

## Troubleshooting
| Symptom | Fix |
|---|---|
| Text cut at frame edge | lower font-size or `white-space:nowrap` + smaller; check every scene's widest word |
| Element invisible | missing `z` class (z-index auto sits under z-indexed siblings) or opacity key never reaches 1 |
| Scaled + rotated element skews | move rotation from inline `transform` into `A(...{r})` |
| Captions overlap content | keep content above the caption zone (see SKILL safe zones) |
| Cursor misses target | compute with the offset-chain `pos()` helper, not guessed px |
