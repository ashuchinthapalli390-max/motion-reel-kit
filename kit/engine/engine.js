// PayXa motion engine — deterministic, time-addressable animation (seek(t) -> exact frame)
(function () {
  const E = (window.E = {});
  const clamp = (E.clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)));
  const ease = (E.ease = {
    lin: (x) => x,
    inQ: (x) => x * x, outQ: (x) => 1 - (1 - x) * (1 - x), ioQ: (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2),
    inC: (x) => x * x * x, outC: (x) => 1 - Math.pow(1 - x, 3), ioC: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
    inE: (x) => (x <= 0 ? 0 : Math.pow(2, 10 * x - 10)), outE: (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x)),
    ioE: (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2),
    outB: (x) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); },
    outB2: (x) => { const c1 = 3, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); },
    outEl: (x) => (x <= 0 ? 0 : x >= 1 ? 1 : Math.pow(2, -10 * x) * Math.sin(((x * 10 - 0.75) * 2 * Math.PI) / 3) + 1),
    step: (x) => (x < 1 ? 0 : 1),
  });
  E.$ = (id) => (typeof id === 'string' ? document.getElementById(id) : id);
  E.P = (t, t0, t1, e = 'lin') => ease[e](clamp((t - t0) / (t1 - t0)));
  E.lerp = (a, b, p) => a + (b - a) * p;

  // keyframes: [[t, v, easeIntoThisKey], ...]  | number | function(t)
  E.K = function (t, keys) {
    if (keys === undefined) return undefined;
    if (typeof keys === 'number') return keys;
    if (typeof keys === 'function') return keys(t);
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      const [t1, v1, e] = keys[i];
      if (t <= t1) {
        const [t0, v0] = keys[i - 1];
        const p = t1 === t0 ? 1 : (t - t0) / (t1 - t0);
        return v0 + (v1 - v0) * ease[e || 'outC'](p);
      }
    }
    return keys[keys.length - 1][1];
  };

  // deterministic noise
  E.rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  E.shake = (t, t0, amp, dur = 0.45, axis = 0) => {
    if (t < t0 || t > t0 + dur) return 0;
    const k = 1 - (t - t0) / dur;
    const f = Math.floor((t - t0) * 60);
    return (E.rnd(f * 3.1 + axis * 17 + t0) * 2 - 1) * amp * k * k;
  };

  // ---------- motion blur filters ----------
  const NS = 'http://www.w3.org/2000/svg';
  let defs, fid = 0;
  E.blur = function (el, bx, by) {
    if (el._base === undefined) { const cs = getComputedStyle(el).filter; el._base = cs && cs !== 'none' ? cs : ''; }
    if (bx < 0.35 && by < 0.35) { el.style.filter = el._base || ''; return; }
    if (!el._mb) {
      defs = defs || document.querySelector('#mbdefs defs');
      const f = document.createElementNS(NS, 'filter');
      const id = 'mb' + fid++;
      f.setAttribute('id', id); f.setAttribute('x', '-60%'); f.setAttribute('y', '-60%');
      f.setAttribute('width', '220%'); f.setAttribute('height', '220%');
      f.setAttribute('color-interpolation-filters', 'sRGB');
      const g = document.createElementNS(NS, 'feGaussianBlur');
      f.appendChild(g); defs.appendChild(f); el._mb = { id, g };
    }
    el._mb.g.setAttribute('stdDeviation', `${bx.toFixed(2)} ${by.toFixed(2)}`);
    el.style.filter = `url(#${el._mb.id}) ${el._base}`.trim();
  };

  // animate one element: x,y (px) s,sx,sy r(deg) o bl(iso blur) ; auto motion blur from velocity
  E.A = function (el, t, s) {
    el = E.$(el); if (!el) return;
    const v = (k, tt) => E.K(tt, s[k]);
    const x = v('x', t) || 0, y = v('y', t) || 0;
    const sc = v('s', t), sx = v('sx', t), sy = v('sy', t), r = v('r', t), o = v('o', t);
    const S = sc === undefined ? 1 : sc;
    el.style.translate = `${x}px ${y}px`;
    el.style.scale = `${(sx === undefined ? 1 : sx) * S} ${(sy === undefined ? 1 : sy) * S}`;
    el.style.rotate = `${r || 0}deg`;
    if (o !== undefined) { el.style.opacity = clamp(o); el.style.visibility = o <= 0.001 ? 'hidden' : 'visible'; }
    let bx = 0, by = 0;
    if (s.blur !== false) {
      const dt = 1 / 60, m = (s.mb === undefined ? 1 : s.mb) * 0.42;
      bx = Math.abs(x - (v('x', t - dt) || 0)) * m;
      by = Math.abs(y - (v('y', t - dt) || 0)) * m;
      if (sc !== undefined) { const d = Math.abs(sc - v('s', t - dt)) * (s.sb || 260) * m; bx += d; by += d; }
      if (sx !== undefined) bx += Math.abs(sx - v('sx', t - dt)) * (s.sb || 260) * m;
      bx = Math.min(bx, 110); by = Math.min(by, 110);
    }
    const bl = v('bl', t) || 0;
    E.blur(el, bx + bl, by + bl);
  };

  // reveal helpers
  E.clip = (el, p, dir = 'r') => {
    el = E.$(el); const q = ((1 - clamp(p)) * 100).toFixed(3) + '%';
    el.style.clipPath = dir === 'r' ? `inset(-20% ${q} -20% -2%)` : dir === 'l' ? `inset(-20% -2% -20% ${q})`
      : dir === 'u' ? `inset(${q} -5% -5% -5%)` : `inset(-5% -5% ${q} -5%)`;
  };
  E.draw = (path, p) => {
    path = E.$(path); if (!path._len) path._len = path.getTotalLength();
    path.style.strokeDasharray = path._len; path.style.strokeDashoffset = path._len * (1 - clamp(p));
  };
  // typewriter across nested text nodes
  E.type = (el, p) => {
    el = E.$(el);
    if (!el._tn) {
      el._tn = []; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let n; while ((n = w.nextNode())) el._tn.push([n, n.nodeValue]);
      el._len = el._tn.reduce((a, [, s]) => a + s.length, 0);
    }
    let k = Math.round(el._len * clamp(p));
    for (const [n, s] of el._tn) { const take = Math.min(k, s.length); n.nodeValue = s.slice(0, take); k -= take; }
  };
  // split element text into per-char spans (keeps child elements' text styled by wrapping each text node)
  E.chars = (el) => {
    el = E.$(el); if (el._ch) return el._ch;
    const out = []; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const nodes = [];
    let n; while ((n = w.nextNode())) nodes.push(n);
    for (const tn of nodes) {
      const frag = document.createDocumentFragment();
      for (const c of tn.nodeValue) {
        const s = document.createElement('span'); s.textContent = c; s.style.display = 'inline-block';
        if (c === ' ') s.style.width = '.28em';
        frag.appendChild(s); out.push(s);
      }
      tn.parentNode.replaceChild(frag, tn);
    }
    return (el._ch = out);
  };
  E.set = (el, css) => { el = E.$(el); Object.assign(el.style, css); };
  E.count = (el, v, fmt) => { el = E.$(el); el.textContent = fmt(v); };

  // scene visibility
  E.scene = (id, t, t0, t1) => { const el = E.$(id); const on = t >= t0 && t < t1; el.style.display = on ? 'block' : 'none'; return on; };

  const FPS = () => (window.CFG && CFG.fps) || 30;
  E.W = () => (window.CFG && CFG.width) || 1080;
  E.H = () => (window.CFG && CFG.height) || 1920;
  E.tc = (t) => {
    const f = Math.round(t * FPS()); const ff = f % FPS(), s = Math.floor(f / FPS()) % 60, m = Math.floor(f / FPS() / 60);
    return `00:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}:${String(ff).padStart(2, '0')}`;
  };
  E.SCENES = [];
  window.seek = function (t) {
    const f = Math.round(t * FPS());
    document.documentElement.style.setProperty('--gx', Math.floor(E.rnd(f) * 300) + 'px');
    document.documentElement.style.setProperty('--gy', Math.floor(E.rnd(f + 99) * 300) + 'px');
    for (const fn of E.SCENES) fn(t);
    document.querySelectorAll('.frame').forEach((s) => {
      if (s.style.display === 'block') { const tr = s.querySelector('.hud .tr'); if (tr) tr.textContent = E.tc(t); }
    });
    return true;
  };
})();
