// Shared helpers for PayXa style frames
// #fN in the URL shows only that frame (used by the renderer); no hash shows all.
(function () {
  const h = location.hash.replace('#', '');
  if (h) {
    document.body.classList.add('single');
    const el = document.getElementById(h);
    if (el) el.classList.add('on');
  }
  // Decorative QR-style pattern (NOT a scannable code) — seeded so it is stable.
  document.querySelectorAll('[data-qr]').forEach((q) => {
    const n = 29, px = +q.dataset.qr || 10;
    let seed = +q.dataset.seed || 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    q.style.gridTemplateColumns = `repeat(${n},${px}px)`;
    const finder = (x, y, ox, oy) => {
      const dx = x - ox, dy = y - oy;
      if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return null;
      if (dx === 0 || dy === 0 || dx === 6 || dy === 6) return 1;
      if (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4) return 1;
      return 0;
    };
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      let v = finder(x, y, 0, 0);
      if (v === null) v = finder(x, y, n - 7, 0);
      if (v === null) v = finder(x, y, 0, n - 7);
      const quiet = (x <= 7 && y <= 7) || (x >= n - 8 && y <= 7) || (x <= 7 && y >= n - 8);
      if (v === null) v = quiet ? 0 : (rnd() > 0.52 ? 1 : 0);
      const b = document.createElement('b');
      b.style.width = b.style.height = px + 'px';
      if (!v) b.className = 'o';
      q.appendChild(b);
    }
  });
})();
