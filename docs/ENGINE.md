# Engine, components and motion recipes

## How rendering works
`projects/<p>/motion/index.html` (identical everywhere) loads `kit/design/tokens.css`, `kit/engine/stage.css`,
`kit/design/components.css`, `kit/engine/engine.js`, then `kit/engine/loader.js`, which reads `../config.json`,
sets `--W/--H` + body class `fmt-9x16|fmt-16x9`, injects `parts`, adds `#caps #fxBlack #fxRed #fxFlash`, waits
for fonts/images, loads `captions.js` → `scripts` → caption layer, sets `window.READY`. `render.mjs` calls
`seek(t)` per frame and screenshots — fully deterministic (no CSS animations/transitions; everything is a function of t).

## config.json
```json
{ "name": "x", "width": 1080, "height": 1920, "fps": 30, "duration": 60,
  "vo": "voiceover/vo.mp3", "parts": ["parts/p1.html"], "scripts": ["scenes.js"], "css": ["project.css"], "captions": true }
```

## engine.js API (`const { A, K, P, clip, draw, type, chars, shake, $ } = E;`)
| Call | Does |
|---|---|
| `E.SCENES.push(fn)` | register a per-frame function `fn(t)` (scene, FX, global layers) |
| `E.scene(id, t, t0, t1)` | show section `id` only for t∈[t0,t1); returns bool |
| `A(el, t, spec)` | animate `x y` (px, translate) `s sx sy` (scale) `r` (deg) `o` (opacity) `bl` (blur px); value = number, `u=>…`, or keys `[[t,v,'ease'],…]`. Auto motion blur from velocity; `mb` multiplier, `sb` scale-blur factor, `blur:false` off. Uses CSS individual `translate/scale/rotate`, so an element's own `transform` stays (careful: scale applies before `transform` → put rotations in `r` when also scaling) |
| `K(t, keys)` | sample keyframes (ease on a key = ease into it) |
| `P(t, t0, t1, ease)` | progress 0..1 |
| `clip(el, p, 'r'/'l'/'u'/'d')` | inset reveal |
| `draw(path, p)` | SVG stroke draw-on |
| `type(el, p)` | typewriter across nested text nodes (keeps syntax-colour spans) |
| `chars(el)` | split to per-char spans (stagger letters) |
| `shake(t, t0, amp, dur, axis)` | decaying camera shake |
| `E.set(el, css)` · `E.rnd(n)` · `E.W()` `E.H()` · `E.tc(t)` | misc |
HUD `.tr` timecode is filled automatically each frame.

## Scene skeleton
```html
<section class="frame" id="s5">                     <!-- add class="frame light" on light scenes (HUD turns dark) -->
 <div class="cam bg-dark dotgrid" id="s5cam"> …content… </div>   <!-- animate the cam for camera moves/transitions -->
 <div class="vig"></div>
 <div class="hud"><span class="tl">Brand — SC.05</span><span class="tr"></span><span class="bl">…</span><span class="br">Vol.001</span></div>
</section>
```

## Components (kit/design)
- Backgrounds: `bg-dark bg-black bg-paper bg-red bg-mono` + `dotgrid linegrid` overlays; `vig` / `vig soft`, `halftone`, animated grain (automatic).
- Type: `wide` (Archivo 125% 900), `wide-n` (100%), `cond` (Anton), `mono` (JetBrains Mono caps), `serif` (Instrument Serif italic); colour `red paper ink`; `outline outline-ink outline-red`; `tag` (red box), `dot` (red full stop).
- Light: `streak` (red light line), `flare`, `glow-red`, `rays` (see reel01 p2).
- UI kit: `card` (`.light`, `.redc`), `pill ok|wait|rev`, `phone` / `device` (+ `.scr` img), `browser` (`.light-browser`, `.bar .url .view img`), `editor` (`.tabs .tab.on pre .ln k1..k6 .hl`), `lcard` (logo tile), `doc` (document card), `steptag`, `preview-tag`, `concept`, `chipx`, `cursor`, `ring`, `wire2` + `dotp` (SVG wires + travelling dots), `node`, `qr[data-qr]` (decorative, non-scannable), `corners`, `mask` (overflow-hidden wrapper for reveal/swaps).
- Layout helpers: `abs`, `z1..z9`.

## Motion recipes (see the example projects for working code)
- **Slam**: `s: [[t,1.7],[t+.17,1,'outE']]` + camera `shake(t+.17)`.
- **Mask rise**: element inside `.mask`, `y: [[t,150],[t+.3,0,'outE']]`.
- **Headline swap** (one slot, several words): each word `y: [[a,2d],[a+.24,0,'outE'],[b-.04,0],[b+.16,-2d,'inC']]` (reel02 `swap()`).
- **Whip transition**: scene A cam `x→-1500 inE` over 0.25 s; scene B cam `x 1500→0 outE`, windows overlap 0.1 s. Vertical: use `y`.
- **Iris out**: `cam.style.clipPath = circle(r px at x y)` shrinking to a point → next scene starts from a flare there.
- **Logo assemble**: `logo_split.py` layers → slash revealed by `clipPath circle` growing from the flare; P/A slide along the slash axis; hit = flash + echo scale + sparks + rays (reel01 S8 / reel02 c6).
- **Cursor click**: compute target with an offset-chain `pos()` helper (reel02 scenes_b/c), move cursor `outE`, ring `s .3→1.5`, button press `s 1→.95→1`.
- **Device/browser**: perspective via `el.style.transform = perspective(...) rotateY(...)` per frame; screenshot zoom via the inner `img` transform.
- **Ecosystem graph**: SVG paths drawn with `draw()`, pulses with `getPointAtLength` (reel02 c19).
- **Kinetic captions**: automatic from `captions.js` (word mask-rise, red keywords, dark on light ranges).
