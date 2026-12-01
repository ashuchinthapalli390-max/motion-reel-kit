// Shared project loader. Every project's motion/index.html is identical; all per-project
// settings live in <project>/config.json:
//   { "name", "width", "height", "fps", "duration",
//     "parts": ["parts/p1.html", ...], "scripts": ["scenes.js", ...], "css": ["project.css"],
//     "captions": true|false }
// After load: window.CFG, window.READY = true, and seek(t) renders time t (seconds).
(async () => {
  const cfg = (window.CFG = await (await fetch('../config.json')).json());
  const W = cfg.width || 1080, H = cfg.height || 1920;
  const root = document.documentElement;
  root.style.setProperty('--W', W + 'px'); root.style.setProperty('--H', H + 'px');
  document.body.classList.add(W > H ? 'fmt-16x9' : W === H ? 'fmt-1x1' : 'fmt-9x16');
  window.DURATION = cfg.duration;
  for (const href of cfg.css || []) {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l);
  }
  const stage = document.getElementById('stage');
  for (const p of cfg.parts || []) stage.insertAdjacentHTML('beforeend', await (await fetch(p)).text());
  stage.insertAdjacentHTML('beforeend',
    (cfg.captions ? '<div id="caps"></div>' : '') +
    '<div class="fx" id="fxBlack"></div><div class="fx" id="fxRed"></div><div class="fx" id="fxFlash"></div>');
  const load = (src) => new Promise((r) => { const e = document.createElement('script'); e.src = src; e.onload = r; e.onerror = () => { console.error('missing script', src); r(); }; document.body.appendChild(e); });
  await load('../../../kit/design/qr.js');
  const fonts = ['900 100px Archivo', '800 50px Archivo', '100px Anton', 'italic 100px "Instrument Serif"', '500 20px "JetBrains Mono"', '700 20px Inter', '800 20px Inter'];
  for (const f of fonts) { try { await document.fonts.load(f); } catch (e) {} }
  await document.fonts.ready;
  await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r)))));
  if (cfg.captions) { await load('captions.js'); }
  for (const s of cfg.scripts || []) await load(s);
  if (cfg.captions) await load('../../../kit/engine/captions_layer.js');
  window.READY = true;
  const q = new URLSearchParams(location.search);
  seek(q.has('t') ? +q.get('t') : 0);
})();
