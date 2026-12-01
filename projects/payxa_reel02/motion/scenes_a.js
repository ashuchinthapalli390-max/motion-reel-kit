// PayXa Reel 02 — scenes 1-9 (absolute VO seconds)
(function () {
  const { A, K, P, clip, draw, type, chars, shake, $ } = E;
  const S = E.SCENES;
  const pop = (t0, d = 0.25, e = 'outB') => [[t0, 0], [t0 + d, 1, e]];
  const fi = (t0, d = 0.08, v = 1) => [[t0, 0], [t0 + d, v, 'lin']];
  const slam = (t0, from = 1.7, d = 0.17) => [[t0, from], [t0 + d, 1, 'outE']];
  const sh = (u, list) => list.reduce((a, [t0, amp, ax]) => a + shake(u, t0, amp, 0.4, ax || 0), 0);
  // tangled polyline -> straight as k goes 1 -> 0
  const tangle = (x0, x1, y, amp, k, seed, n = 90) => {
    let d = '';
    for (let i = 0; i <= n; i++) {
      const u = i / n, x = x0 + (x1 - x0) * u;
      const yy = y + k * amp * (Math.sin(u * 23 + seed) * 0.6 + Math.sin(u * 51 + seed * 2) * 0.3 + Math.sin(u * 7 + seed * 3) * 0.5) * Math.sin(Math.PI * u);
      const xx = x + k * amp * 0.5 * Math.cos(u * 31 + seed);
      d += (i ? 'L' : 'M') + xx.toFixed(1) + ' ' + yy.toFixed(1);
    }
    return d;
  };

  // ---------- SC01 FIRST WEBSITE 0.00–2.85 ----------
  S.push((t) => {
    if (!E.scene('c1', t, 0, 2.85)) return;
    A('c1cam', t, { x: (u) => K(u, [[2.62, 0], [2.85, -1500, 'inE']]) + shake(u, 2.48, 12, 0.3), s: [[0, 1.06], [2.6, 1, 'outQ']], mb: 1.2 });
    type('c1m', P(t, 0.0, 0.35));
    A('c1w1', t, { y: [[0.0, 150], [0.3, 0, 'outE']] });
    A('c1w2', t, { y: [[0.22, 150], [0.55, 0, 'outE']] });
    A('c1ed', t, { x: [[0.05, -760], [0.45, 0, 'outE']], o: fi(0.05, 0.03) });
    type('c1code', P(t, 0.25, 1.3));
    A('c1br', t, { y: [[0.7, 900], [1.15, 0, 'outE']], r: [[0.7, 6], [1.15, 0, 'outE']], o: fi(0.7, 0.03) });
    A('c1built', t, { s: [[1.2, 2.2], [1.36, 1, 'outE']], o: fi(1.2, 0.03), r: -6 });
    A('c1cur', t, { x: [[1.9, 140], [2.3, 0, 'outE']], y: [[1.9, 180], [2.3, 0, 'outE']], o: fi(1.9, 0.05), mb: 0.5 });
    A('c1ring', t, { s: [[2.36, 0.3], [2.7, 1.5, 'outQ']], o: [[2.36, 0], [2.37, 1], [2.7, 0]], blur: false });
    A('c1pay', t, { s: [[2.34, 1], [2.38, 0.95], [2.5, 1, 'outB']], blur: false });
    A('c1err', t, { y: [[2.45, 60], [2.62, 0, 'outB']], o: fi(2.45, 0.05), x: (u) => (u > 2.5 && u < 2.75 ? Math.sin(u * 90) * 6 : 0) });
  });

  // ---------- SC02a PAYMENT GATEWAY LOGO WALL 2.75–5.6 ----------
  S.push((t) => {
    if (!E.scene('c2', t, 2.75, 5.6)) return;
    A('c2cam', t, { x: (u) => K(u, [[2.75, 1500], [3.0, 0, 'outE']]) + sh(u, [[4.35, 18]]), y: (u) => sh(u, [[4.35, 14, 1]]), s: [[2.9, 1], [5.6, 1.06, 'ioQ']], sy: [[5.35, 1], [5.6, 0.02, 'inE']], mb: 1.2 });
    type('c2m', P(t, 2.9, 3.3));
    A('c2w1', t, { y: [[2.9, 150], [3.2, 0, 'outE']] });
    A('c2w2', t, { y: [[3.05, 150], [3.35, 0, 'outE']] });
    [['c2l1', 3.2, -1], ['c2l2', 3.42, 1], ['c2l3', 3.64, -1], ['c2l4', 3.86, 1]].forEach(([id, t0, s], i) =>
      A(id, t, { x: [[t0, s * 1100], [t0 + 0.34, 0, 'outE']], r: (u) => K(u, [[t0, s * 12], [t0 + 0.4, s * (i % 2 ? 2 : -2), 'outB']]) + (u > 4.3 ? s * 1.5 * Math.sin((u - 4.3) * 3) : 0), o: fi(t0, 0.03) }));
    const k = P(t, 3.9, 4.6, 'outC');
    $('c2tp').setAttribute('d', tangle(40, 1040, 940, 260 * k, 1, 1.3));
    $('c2tp').style.opacity = k;
    draw('c2tp', P(t, 3.9, 4.8, 'ioC'));
    A('c2q', t, { s: [[4.35, 0], [4.6, 1, 'outB2']], r: [[4.35, -30], [4.62, 8, 'outB']], o: fi(4.35, 0.03) });
    A('c2note', t, { o: fi(3.5, 0.3, 0.45) });
  });

  // ---------- SC02b ONBOARDING CHALLENGES 5.55–10.0 ----------
  S.push((t) => {
    if (!E.scene('c3', t, 5.55, 10.0)) return;
    const hits = [[5.7, 14], [6.6, 12, 2], [7.78, 12, 4], [8.66, 14, 6]];
    A('c3cam', t, { x: (u) => sh(u, hits) + K(u, [[9.75, 0], [10.0, -1500, 'inE']]), y: (u) => K(u, [[5.55, -1700], [5.8, 0, 'outE']]) + sh(u, hits.map(([a, b, c]) => [a, b, c + 1])), s: [[5.8, 1], [9.7, 1.05, 'ioQ']], mb: 1.2 });
    const word = (id, a, b) => A(id, t, { y: [[a, 300], [a + 0.22, 0, 'outE'], [b - 0.05, 0], [b + 0.15, -300, 'inC']] });
    word('c3k1', 5.66, 6.56); word('c3k2', 6.56, 7.74); word('c3k3', 7.74, 8.62); word('c3k4', 8.62, 99);
    A('c3d1', t, { y: [[5.66, 1200], [6.0, 0, 'outE']], r: [[5.66, -20], [6.05, -4, 'outB']], o: fi(5.66, 0.03) });
    A('c3d2', t, { y: [[6.56, 1200], [6.9, 0, 'outE']], r: [[6.56, 18], [6.95, 3, 'outB']], o: fi(6.56, 0.03) });
    A('c3d3', t, { x: [[7.74, -1100], [8.08, 0, 'outE']], r: [[7.74, -8], [8.1, -2, 'outB']], o: fi(7.74, 0.03) });
    $('c3spin').textContent = '◔◑◕●'[Math.floor(t * 6) % 4];
    A('c3d4', t, { s: [[8.62, 0], [8.9, 1, 'outB2']], r: [[8.62, 20], [8.95, 4, 'outB']], o: fi(8.62, 0.03) });
  });

  // ---------- SC02c BEGINNER DEVELOPERS 9.95–13.45 ----------
  S.push((t) => {
    if (!E.scene('c4', t, 9.95, 13.45)) return;
    A('c4cam', t, { x: (u) => K(u, [[9.95, 1500], [10.2, 0, 'outE']]) + sh(u, [[10.75, 16], [12.15, 20, 3]]), y: (u) => sh(u, [[10.75, 12, 1], [12.15, 16, 4]]), s: [[10.2, 1.04], [13.3, 1, 'outQ']], o: [[13.22, 1], [13.45, 0]], mb: 1.2 });
    A('c4col', t, { sy: [[10.0, 0], [10.35, 1, 'outE']], blur: false }); $('c4col').style.transformOrigin = 'top';
    A('c4b', t, { s: slam(10.63, 1.6), o: fi(10.63, 0.03) });
    A('c4d', t, { x: [[11.08, -1100], [11.35, 0, 'outE']], o: fi(11.08, 0.03) });
    type('c4m', P(t, 11.4, 12.0));
    $('c4bar').style.width = (100 * P(t, 11.5, 12.6, 'outC')).toFixed(1) + '%';
    A('c4lvl', t, { o: t > 12.1 ? (Math.floor(t * 6) % 2 ? 1 : 0.35) : 0, blur: false });
    A('c4ch', t, { s: slam(12.12, 1.5), o: fi(12.12, 0.03) });
    A('c4code', t, { r: [[12.3, -40], [12.6, 0, 'outB']], s: pop(12.3, 0.3, 'outB2'), o: fi(12.3, 0.03) });
  });

  // ---------- SC03 WHAT IF IT WAS SIMPLE 13.4–16.5 ----------
  S.push((t) => {
    if (!E.scene('c5', t, 13.4, 16.5)) return;
    A('c5cam', t, { o: [[13.4, 0], [13.55, 1]], s: [[13.4, 1.05], [16.2, 1, 'outQ']], blur: false });
    A('c5a', t, { y: [[13.56, 80], [13.86, 0, 'outE']], o: fi(13.56, 0.1) });
    const k = 1 - P(t, 14.2, 15.3, 'ioC');
    $('c5line').setAttribute('d', tangle(60, 1020, 210, 170 * k, 1, 2.1, 140));
    draw('c5line', P(t, 13.6, 14.3, 'outC'));
    $('c5line').style.stroke = t > 15.25 ? '#ED172B' : '#080808';
    A('c5s', t, { y: [[14.8, 500], [15.12, 0, 'outE']], o: fi(14.8, 0.03), sx: [[14.8, 1.2], [15.2, 1, 'outE']] });
    // exit: line becomes the light line of the reveal
    A('c5cam', t, { o: [[13.4, 0], [13.55, 1], [16.25, 1], [16.5, 0]], s: [[13.4, 1.05], [16.2, 1, 'outQ']], blur: false });
  });

  // ---------- SC04 REVEAL 16.45–19.05 ----------
  const sparks = [];
  S.push((t) => {
    if (!E.scene('c6', t, 16.45, 19.05)) return;
    if (!sparks.length) {
      const box = $('c6sparks');
      for (let i = 0; i < 22; i++) {
        const d = document.createElement('div'); d.className = 'spark'; Object.assign(d.style, { position: 'absolute', left: '541px', top: '849px', width: '6px', height: '6px', borderRadius: '50%', background: '#ffd3d6', boxShadow: '0 0 10px 3px rgba(237,23,43,.9)', zIndex: 6 });
        box.appendChild(d); sparks.push({ el: d, a: E.rnd(i + 9) * Math.PI * 2, v: 500 + E.rnd(i + 50) * 900, s: 0.5 + E.rnd(i + 90) });
      }
    }
    const HIT = 18.0;
    A('c6cam', t, { x: (u) => shake(u, HIT, 26, 0.6), y: (u) => shake(u, HIT, 20, 0.6, 1), s: [[16.45, 1], [18.8, 1.06], [19.05, 1.9, 'inC']], o: [[18.82, 1], [19.05, 0]], blur: false });
    A('c6streak', t, { r: [[16.45, 0], [16.95, -43.2, 'ioC']], sx: [[16.45, 0], [16.75, 1, 'outC']], o: [[16.45, 1], [17.55, 1], [17.85, 0]], blur: false });
    A('c6flare', t, { s: [[16.45, 0.3], [16.7, 1.5, 'outB'], [17.9, 1.8], [HIT, 3], [18.3, 0, 'outC']], o: [[17.95, 1], [18.3, 0]], blur: false });
    $('c6and').style.letterSpacing = E.lerp(1.0, 0.5, P(t, 16.63, 17.2, 'outE')).toFixed(3) + 'em';
    A('c6and', t, { o: [[16.63, 0], [16.9, 0.9], [17.3, 0.9], [17.5, 0]] });
    A('c6build', t, { o: [[17.36, 0], [17.6, 0.85]], y: [[17.36, 20], [17.7, 0, 'outE']] });
    $('c6slash').style.clipPath = `circle(${E.lerp(0, 75, P(t, 16.9, 17.6, 'outC')).toFixed(2)}% at 50.5% 53.8%)`;
    A('c6p', t, { x: [[17.4, -440], [17.95, 0, 'outE']], y: [[17.4, 410], [17.95, 0, 'outE']], o: fi(17.4, 0.06) });
    A('c6a', t, { x: [[17.45, 440], [17.98, 0, 'outE']], y: [[17.45, -410], [17.98, 0, 'outE']], o: fi(17.45, 0.06) });
    A('c6tri', t, { s: [[HIT, 0], [HIT + 0.25, 1, 'outB2']], o: fi(HIT, 0.02) });
    A('c6echo', t, { s: [[HIT, 1], [18.7, 1.45, 'outC']], o: [[HIT - 0.01, 0], [HIT, 0.5], [18.7, 0]], blur: false });
    A('c6word', t, { y: [[18.05, 200], [18.45, 0, 'outE']] });
    A('c6rays', t, { o: [[16.45, 0.2], [HIT, 0.5], [HIT + 0.05, 1.3], [19, 0.8]], r: (u) => (u - 16.45) * 5, blur: false });
    A('c6glow', t, { o: [[16.45, 0.4], [HIT, 0.8], [HIT + 0.05, 1.25], [19, 1]], s: [[HIT, 1.2], [18.7, 1, 'outC']], blur: false });
    for (const sp of sparks) {
      const u = t - HIT;
      if (u < 0 || u > 0.9) { sp.el.style.opacity = 0; continue; }
      const d = (q) => sp.v * q * (1 - q * 0.55);
      A(sp.el, t, { x: (w) => Math.cos(sp.a) * d(Math.max(0, w - HIT)), y: (w) => Math.sin(sp.a) * d(Math.max(0, w - HIT)) + 260 * Math.pow(Math.max(0, w - HIT), 2), s: sp.s, o: 1 - u / 0.9, mb: 0.6 });
    }
  });

  // ---------- SC05 FREE / SIMPLE / EASY 19.0–22.5 ----------
  S.push((t) => {
    if (!E.scene('c7', t, 19.0, 22.5)) return;
    A('c7cam', t, { o: [[19.0, 0], [19.15, 1]], x: (u) => K(u, [[22.25, 0], [22.5, -1500, 'inE']]) + sh(u, [[19.2, 12], [20.15, 12, 2], [21.45, 12, 4]]), s: [[19.0, 1.05], [22.2, 1, 'outQ']], mb: 1.2 });
    A('c7logo', t, { o: fi(19.05, 0.3), y: [[19.05, -30], [19.4, 0, 'outE']] });
    A('c7b1', t, { x: [[19.02, -1100], [19.3, 0, 'outE']], o: fi(19.02, 0.03) });
    A('c7b2', t, { x: [[19.96, 1100], [20.24, 0, 'outE']], o: fi(19.96, 0.03) });
    A('c7b3', t, { x: [[21.28, -1100], [21.56, 0, 'outE']], o: fi(21.28, 0.03) });
  });

  // ---------- SC06 DIRECT UPI PLATFORM 22.45–27.05 ----------
  S.push((t) => {
    if (!E.scene('c8', t, 22.45, 27.05)) return;
    A('c8cam', t, { x: (u) => K(u, [[22.45, 1500], [22.72, 0, 'outE']]) + sh(u, [[24.55, 14]]), y: (u) => sh(u, [[24.55, 10, 1]]), s: [[22.7, 1], [26.8, 1.04, 'ioQ']], o: [[26.82, 1], [27.05, 0]], mb: 1.2 });
    A('c8br', t, { y: [[22.6, 900], [23.1, 0, 'outE']], o: fi(22.6, 0.03) });
    $('c8br').style.transform = `perspective(2000px) rotateX(${K(t, [[22.6, 30], [23.2, 8, 'outE'], [27, 4]])}deg) rotateY(${K(t, [[22.6, -14], [27, -6, 'lin']])}deg)`;
    A('c8img', t, { y: (u) => -K(u, [[23.4, 0], [26.9, 520, 'ioQ']]), blur: false });
    type('c8m', P(t, 22.52, 23.3));
    A('c8code', t, { s: pop(22.6, 0.3, 'outB2'), o: fi(22.6, 0.03) });
    A('c8tag', t, { sx: [[24.3, 0], [24.58, 1, 'outE']], blur: false });
    clip('c8d', P(t, 24.35, 24.7, 'outC'));
    A('c8p', t, { y: [[25.3, 120], [25.65, 0, 'outE']], o: fi(25.3, 0.1) });
  });

  // ---------- SC07 HOW DOES PAYXA WORK 26.95–29.3 ----------
  S.push((t) => {
    if (!E.scene('c9', t, 26.95, 29.3)) return;
    A('c9cam', t, { o: [[26.95, 0], [27.1, 1]], y: (u) => K(u, [[29.05, 0], [29.3, -1800, 'inE']]), s: [[27.0, 1.05], [29.0, 1, 'outQ']], mb: 1.2 });
    A('c9a', t, { y: [[27.08, 150], [27.38, 0, 'outE']] });
    A('c9logo', t, { y: [[27.9, 200], [28.2, 0, 'outE']] });
    A('c9b', t, { y: [[28.4, 160], [28.7, 0, 'outE']] });
    [...$('c9steps').children].forEach((c, i) => A(c, t, { x: [[27.6 + i * 0.12, 1100], [27.9 + i * 0.12, 0, 'outE']], o: fi(27.6 + i * 0.12, 0.05) }));
  });
})();
