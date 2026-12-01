# Design + accuracy rules (what made the PayXa reels work)

## Visual language (from the references in `references/`)
- 3-colour system: near-black `#080808`, signal red `#ED172B`, off-white `#F2EFEA` (override per brand in tokens.css `:root`).
  Rotate backgrounds black → paper → red across cuts for rhythm.
- Type roles: wide 900 for shouts, condensed (Anton) for stacks/posters, mono caps for labels/UI, one serif italic for soft asides.
  Words big enough to nearly touch the frame edges — but never cut.
- Editorial micro-type: HUD corners (scene no., running timecode, vol./year), crosshairs, checker strips, barcode, stamps.
- Light: one signature red light line + flare that wipes, reveals, and becomes the logo's slash. Grain + vignette always.
- Cut rhythm: a new visual idea every ~1.5–3 s; inside long lines, change state (word builds, UI states) rather than hold.
- Never repeat the same transition twice in a row; vary whip / iris / wipe / zoom-through / squash / light-line handoff.

## Product + brand accuracy
- Logo: original file only; background keyed out; split into layers for animation; final frame must equal the original.
- Show real screens (live site, real app, real UI code with demo data). Recreated/planned/illustrative → labelled on screen.
- Don't claim unverified features (check the codebase/docs; e.g. "drag & drop" not in code → "Product preview · planned").
- Payment/fintech: don't show alert-based matching as bank-confirmed settlement; demo QR must be non-payable and labelled.
- Competitors: logos from official sources only, shown as identification; never attach statuses, fees or waiting times to them.
- No invented numbers (ETA, fees, users). Use dummy data clearly (Demo Store, ORD_4829, ₹999).

## Quality gates before final render
1. Stills sheet of every scene (≥ 2 times per scene) — no overflow, overlaps, or caption collisions.
2. Captions: every chunk on/after its word; keywords highlighted; readable on that background.
3. Sync: big hits on the spoken word (qc.py onset within ±2 frames).
4. Audio: VO clear; music −8 to −12 LU under VO; master −14 LUFS / −1 dBTP.
5. Final MP4 decoded and sampled (qc sheet), not just the frame folder.
