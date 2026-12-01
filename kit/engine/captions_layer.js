// Kinetic caption layer: word-by-word mask reveal, *red* keyword highlight, timed to the VO.
(function () {
  const box = document.getElementById('caps');
  const LIGHT = window.CAPTION_LIGHT || []; // [[t0,t1],...] scenes on light backgrounds (set by captions.js)
  let cur = -1;
  function build(c) {
    const words = c.text.split(' ');
    let red = false;
    const html = words.map((w) => {
      const start = w.startsWith('*'); if (start) red = true;
      const isRed = red; const end = w.replace(/[.,!?…]+$/, '').endsWith('*'); if (end) red = false;
      return `<span class="w${isRed ? ' red' : ''}"><span>${w.replace(/\*/g, '')}</span></span>`;
    }).join('');
    box.innerHTML = `<div class="line">${html}</div>`;
  }
  E.SCENES.push((t) => {
    const i = CAPTIONS.findIndex((c) => t >= c.t0 && t < c.hold);
    box.classList.toggle('ink', LIGHT.some(([a, b]) => t >= a && t < b));
    if (i < 0) { box.style.visibility = 'hidden'; cur = -1; return; }
    box.style.visibility = 'visible';
    const c = CAPTIONS[i];
    if (i !== cur) { build(c); cur = i; }
    const ws = [...box.querySelectorAll('.w > span')];
    const span = Math.max(0.12, (c.t1 - c.t0) * 0.55);
    ws.forEach((s, k) => {
      const t0 = c.t0 + (span * k) / Math.max(1, ws.length);
      E.A(s, t, { y: [[t0, 62], [t0 + 0.22, 0, 'outE']], o: [[t0, 0], [t0 + 0.06, 1]], mb: 0.6 });
    });
    // gentle exit when the next chunk is not adjacent
    const out = c.hold - c.t1 > 0.15 ? E.P(t, c.hold - 0.14, c.hold, 'inQ') : 0;
    box.style.opacity = 1 - out;
  });
})();
