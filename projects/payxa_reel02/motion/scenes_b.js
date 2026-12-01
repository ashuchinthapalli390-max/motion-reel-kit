// PayXa Reel 02 — scenes 10-16 (login, business setup, merchant app, integration)
(function () {
  const { A, K, P, clip, draw, type, shake, $ } = E;
  const S = E.SCENES;
  const pop = (t0, d = 0.25, e = 'outB') => [[t0, 0], [t0 + d, 1, e]];
  const fi = (t0, d = 0.08, v = 1) => [[t0, 0], [t0 + d, v, 'lin']];
  const slam = (t0, from = 1.7, d = 0.17) => [[t0, from], [t0 + d, 1, 'outE']];
  const sh = (u, list) => list.reduce((a, [t0, amp, ax]) => a + shake(u, t0, amp, 0.4, ax || 0), 0);
  const swap = (id, a, b, t, d = 150) => A(id, t, { y: [[a, d * 2], [a + 0.24, 0, 'outE'], [b - 0.04, 0], [b + 0.16, -d * 2, 'inC']] });
  const show = (ids, t, list) => ids.forEach((id, i) => { const [a, b] = list[i]; $(id).style.opacity = t >= a && t < b ? 1 : 0; });

  // ---------- SC08 LOGIN 29.2–31.9 ----------
  S.push((t) => {
    if (!E.scene('c10', t, 29.2, 31.9)) return;
    A('c10cam', t, { y: (u) => K(u, [[29.2, 1800], [29.45, 0, 'outE']]), x: (u) => K(u, [[31.65, 0], [31.9, -1500, 'inE']]), s: [[29.4, 1], [31.6, 1.04, 'ioQ']], mb: 1.2 });
    A('c10tag', t, { x: [[29.3, -500], [29.6, 0, 'outE']], o: fi(29.3, 0.05) });
    A('c10w', t, { y: [[30.1, 170], [30.4, 0, 'outE']] });
    A('c10br', t, { y: [[29.35, 700], [29.8, 0, 'outE']], o: fi(29.35, 0.03) });
    const z = K(t, [[30.2, 1], [30.9, 2.2, 'ioC']]);
    const tx = K(t, [[30.2, 0], [30.9, 140, 'ioC']]), ty = K(t, [[30.2, 0], [30.9, -146, 'ioC']]);
    $('c10img').style.transform = `translate(${tx}px,${ty}px) scale(${z})`;
    A('c10ph', t, { x: [[29.7, 600], [30.2, 0, 'outE'], [30.5, 0], [30.75, 600, 'inC']], r: [[29.7, 14], [30.2, 5, 'outE']], o: fi(29.7, 0.03) });
    A('c10cur', t, { x: [[30.85, 260], [31.2, 0, 'outE']], y: [[30.85, 220], [31.2, 0, 'outE']], o: fi(30.85, 0.05), mb: 0.5 });
    A('c10ring', t, { s: [[31.25, 0.3], [31.6, 1.5, 'outQ']], o: [[31.25, 0], [31.26, 1], [31.6, 0]], blur: false });
    A('c10live', t, { o: fi(29.9, 0.3, 0.5) });
  });

  // ---------- SC09 BUSINESS SETUP + DASHBOARD 31.85–35.95 ----------
  S.push((t) => {
    if (!E.scene('c11', t, 31.85, 35.95)) return;
    A('c11cam', t, { x: (u) => K(u, [[31.85, 1500], [32.1, 0, 'outE']]), y: (u) => K(u, [[35.7, 0], [35.95, -1800, 'inE']]), s: [[32.1, 1], [35.6, 1.04, 'ioQ']], mb: 1.2 });
    A('c11tag', t, { x: [[32.0, -500], [32.3, 0, 'outE']], o: fi(32.0, 0.05) });
    swap('c11w1', 32.04, 33.6, t); swap('c11w2', 33.64, 99, t);
    A('c11ob', t, { y: [[32.05, 800], [32.45, 0, 'outE']], o: fi(32.05, 0.03), s: [[33.55, 1], [33.85, 0.9, 'inC']] });
    type('c11f1', P(t, 32.4, 32.85)); type('c11f2', P(t, 32.85, 33.2)); type('c11f3', P(t, 33.1, 33.4));
    ['c11f1', 'c11f2', 'c11f3'].forEach((id, i) => $(id).classList.toggle('on', t >= [32.4, 32.85, 33.1][i] && t < [32.85, 33.1, 33.5][i]));
    A('c11btn', t, { s: [[33.45, 1], [33.5, 0.95], [33.62, 1, 'outB']], blur: false });
    const dp = K(t, [[33.6, 1], [34.15, 0, 'outE']]);
    A('c11dash', t, { x: (u) => 1100 * K(u, [[33.6, 1], [34.15, 0, 'outE']]), o: fi(33.6, 0.03) });
    $('c11dash').style.transform = `perspective(2200px) rotateY(${-35 * dp}deg)`;
    A('c11prev', t, { o: fi(34.0, 0.25) });
  });

  // ---------- SC10 MERCHANT APP 35.9–43.5 ----------
  S.push((t) => {
    if (!E.scene('c12', t, 35.9, 43.5)) return;
    A('c12cam', t, { y: (u) => K(u, [[35.9, 1800], [36.15, 0, 'outE']]), s: [[36.1, 1], [43.2, 1.05, 'ioQ']], o: [[43.25, 1], [43.5, 0]], mb: 1.2 });
    A('c12tag', t, { x: [[36.0, -500], [36.3, 0, 'outE']], o: fi(36.0, 0.05) });
    swap('c12w1', 36.0, 39.35, t, 330); swap('c12w2', 39.41, 41.2, t, 330); swap('c12w3', 41.26, 99, t, 330);
    A('c12ph', t, { y: [[35.99, 1300], [36.6, 0, 'outE']], r: [[35.99, 10], [36.6, 0, 'outE']], o: fi(35.99, 0.03) });
    $('c12ph').style.transform = `perspective(2000px) rotateY(${K(t, [[36, -28], [36.7, -10, 'outE'], [43.4, -4, 'lin']])}deg)`;
    // real screen sequence: welcome -> connect phone -> permissions -> listener access
    const cut = (a, b) => (t >= a && t < b ? 1 : 0);
    $('c12s1').style.opacity = cut(0, 37.85); $('c12s2').style.opacity = cut(37.85, 39.41);
    $('c12s3').style.opacity = cut(39.41, 40.35); $('c12s4').style.opacity = cut(40.35, 99);
    A('c12s2', t, { y: [[37.85, 120], [38.1, 0, 'outE']], blur: false });
    A('c12s3', t, { y: [[39.41, 120], [39.66, 0, 'outE']], blur: false });
    A('c12s4', t, { y: [[40.35, 300], [40.6, 0, 'outE']], blur: false });
    // highlight "Enable Listener Access" on the real screen
    A('c12ring', t, { o: t > 40.7 && t < 41.3 ? 1 : 0, s: [[40.7, 1.3], [40.95, 1, 'outE']], blur: false });
    $('c12ring').style.left = '579px'; $('c12ring').style.top = '842px'; $('c12ring').style.width = '380px'; $('c12ring').style.height = '78px';
    A('c12glow', t, { o: [[36, 0.4], [37, 0.75]], blur: false });
    A('c12live', t, { o: fi(36.8, 0.3, 0.5) });
    A('c12upi', t, { x: [[41.26, -900], [41.65, 0, 'outE']], r: [[41.26, -8], [41.7, -2, 'outB']], o: fi(41.26, 0.03) });
    type('c12vpa', P(t, 41.7, 42.3));
    A('c12prev', t, { o: fi(41.8, 0.25) });
  });

  // element position inside its cam (ignores transforms) — for cursor / drag targets
  const pos = (el, stop) => { el = $(el); let x = 0, y = 0; while (el && el !== stop) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; } return { x, y }; };

  // ---------- SC11 THE INTERESTING PART 43.45–45.5 ----------
  S.push((t) => {
    if (!E.scene('c13', t, 43.45, 45.5)) return;
    A('c13cam', t, { s: [[43.45, 1], [45.3, 1.08, 'lin'], [45.5, 1.6, 'inC']], o: [[45.3, 1], [45.5, 0]], blur: false });
    $('c13m').style.letterSpacing = E.lerp(1, 0.42, P(t, 43.58, 44.1, 'outE')).toFixed(3) + 'em';
    A('c13m', t, { o: fi(43.58, 0.3) });
    A('c13s1', t, { y: [[44.26, 40], [44.6, 0, 'outE']], o: fi(44.26, 0.25), bl: [[44.26, 12], [44.55, 0]] });
    A('c13s2', t, { y: [[44.75, 40], [45.05, 0, 'outE']], o: fi(44.75, 0.2), bl: [[44.75, 12], [45.0, 0]] });
    A('c13streak', t, { sx: [[43.6, 0], [44.2, 1, 'outE']], blur: false });
    A('c13glow', t, { o: [[43.45, 0.2], [45.3, 0.9, 'inQ']], blur: false });
  });

  // ---------- SC12 INTEGRATION! 45.45–46.6 ----------
  S.push((t) => {
    if (!E.scene('c14', t, 45.45, 46.6)) return;
    A('c14cam', t, { x: (u) => shake(u, 45.62, 34, 0.5), y: (u) => shake(u, 45.62, 26, 0.5, 1) + K(u, [[46.35, 0], [46.6, -1900, 'inE']]), mb: 1.2 });
    A('c14w', t, { s: slam(45.5, 2.6, 0.14), o: fi(45.5, 0.02) });
    A('c14e1', t, { y: [[45.56, 220], [45.85, 0, 'outE']], o: [[45.56, 0], [45.62, 0.3]] });
    A('c14e2', t, { y: [[45.58, -220], [45.88, 0, 'outE']], o: [[45.58, 0], [45.64, 0.3]] });
    A('c14x', t, { s: [[45.8, 0], [46.0, 1, 'outB2']], r: [[45.8, -30], [46.05, 6, 'outB']] });
  });

  // ---------- SC13 FOUR WAYS TO INTEGRATE 46.5–53.35 ----------
  S.push((t) => {
    if (!E.scene('c15', t, 46.5, 53.35)) return;
    const cam = $('c15cam');
    A(cam, t, { y: (u) => K(u, [[46.5, 1900], [46.76, 0, 'outE']]), x: (u) => K(u, [[53.1, 0], [53.35, -1500, 'inE']]) + shake(u, 49.48, 10, 0.3) + shake(u, 49.8, 10, 0.3, 2) + shake(u, 50.3, 12, 0.35, 4), s: [[46.8, 1], [53, 1.03, 'ioQ']], mb: 1.2 });
    A('c15tag', t, { x: [[46.55, -500], [46.85, 0, 'outE']], o: fi(46.55, 0.05) });
    swap('c15m1', 46.59, 47.88, t, 110); swap('c15m2', 47.92, 49.07, t, 110); swap('c15m3', 49.11, 51.06, t, 110); swap('c15m4', 51.1, 99, t, 110);
    A('c15cp1', t, { s: slam(49.48, 1.6), o: fi(49.48, 0.03) }); A('c15cp2', t, { s: slam(49.8, 1.6), o: fi(49.8, 0.03) }); A('c15cp3', t, { s: slam(50.3, 1.6), o: fi(50.3, 0.03) });
    A('c15dash', t, { y: [[46.6, 900], [47.0, 0, 'outE']], o: fi(46.6, 0.03) });
    type('c15js', P(t, 46.9, 47.85));
    // drag & drop beat (product preview)
    A('c15web', t, { x: [[47.92, 1000], [48.22, 0, 'outE'], [49.0, 0], [49.25, 1100, 'inC']], o: fi(47.92, 0.03) });
    A('c15pal', t, { y: [[47.95, 500], [48.25, 0, 'outE'], [49.0, 0], [49.2, 500, 'inC']], o: [[47.95, 0], [47.98, 1], [49.15, 1], [49.2, 0]] });
    A('c15prev', t, { o: t > 48.0 && t < 49.05 ? 1 : 0, blur: false });
    const d0 = pos('c15drag', cam), slot = pos('c15slot', cam), web = pos('c15web', cam);
    const sl = $('c15slot'), dr = $('c15drag'); const tx = slot.x + sl.offsetWidth / 2 - (d0.x + dr.offsetWidth / 2), ty = slot.y + sl.offsetHeight / 2 - (d0.y + dr.offsetHeight / 2);
    A('c15drag', t, { x: [[48.3, 0], [48.75, tx, 'ioC']], y: [[48.3, 0], [48.75, ty, 'ioC']], s: [[48.25, 1], [48.35, 1.08], [48.75, 1.08], [48.85, 1, 'outB']], r: [[48.3, 0], [48.5, -4], [48.75, 0]], o: [[47.95, 0], [48.0, 1], [49.0, 1], [49.1, 0]], mb: 0.5 });
    $('c15slot').style.opacity = t > 48.78 ? 0 : 1;
    // copy -> paste
    const cp = pos('c15copy', cam);
    $('c15copy').innerHTML = t > 49.5 && t < 51.0 ? '<span style="color:#2bd67b">✓ Copied!</span>' : '⧉ Copy Code';
    A('c15ed', t, { y: [[49.55, 500], [49.85, 0, 'outE']], o: fi(49.55, 0.03) });
    A('c15hl', t, { o: t > 49.9 ? 1 : 0, blur: false });
    $('c15hl').style.background = `rgba(237,23,43,${(0.18 + 0.4 * Math.max(0, 1 - (t - 49.9) / 0.5)).toFixed(3)})`;
    // API beat
    const api = t > 51.1;
    $('c15t1').classList.toggle('on', !api); $('c15t2').classList.toggle('on', api);
    $('c15paste').style.opacity = api ? 0 : 1; $('c15node').style.opacity = api ? 1 : 0;
    type('c15node', P(t, 51.15, 52.2));
    [...$('c15tabs').children].forEach((s, i) => s.classList.toggle('on', api ? i === 5 : i === 0));
    $('c15js').style.opacity = api ? 0 : 1; $('c15curl').style.opacity = api ? 1 : 0; $('c15curl').style.position = api ? 'static' : 'absolute';
    type('c15curl', P(t, 51.2, 52.3));
    A('c15resp', t, { s: [[52.35, 0], [52.6, 1, 'outB2']], o: fi(52.35, 0.03) });
    A('c15src', t, { o: (t > 47.0 && t < 47.9) || (t > 51.2 && t < 52.3) ? 0.9 : 0, blur: false });
    $('c15src').style.top = t > 51 ? '470px' : '1040px';
    // cursor path: copy button (49.45) -> editor (49.85)
    A('c15cur', t, {
      x: [[49.1, cp.x + 300], [49.42, cp.x + 40, 'outE'], [49.6, cp.x + 40], [49.85, 520, 'ioC']],
      y: [[49.1, cp.y + 260], [49.42, cp.y + 10, 'outE'], [49.6, cp.y + 10], [49.85, 1180, 'ioC']],
      o: [[49.1, 0], [49.15, 1], [50.4, 1], [50.6, 0]], mb: 0.5,
    });
  });

  // ---------- SC14 CHOOSE YOUR METHOD 53.3–56.95 ----------
  S.push((t) => {
    if (!E.scene('c16', t, 53.3, 56.95)) return;
    A('c16cam', t, { x: (u) => K(u, [[53.3, 1500], [53.56, 0, 'outE']]), s: [[53.5, 1], [56.7, 1.04, 'ioQ']], o: [[56.72, 1], [56.95, 0]], mb: 1.2 });
    A('c16w', t, { y: [[53.45, 220], [53.75, 0, 'outE']] });
    const chips = [...$('c16grid').children];
    chips.forEach((c, i) => A(c, t, { x: [[53.6 + i * 0.08, i % 2 ? 900 : -900], [53.9 + i * 0.08, 0, 'outE']], o: fi(53.6 + i * 0.08, 0.04) }));
    const order = [0, 2, 5, 1, 4, 3, 0];
    const k = t < 54.4 ? -1 : t > 56.1 ? 0 : order[Math.min(order.length - 1, Math.floor((t - 54.4) / 0.27))];
    chips.forEach((c, i) => c.classList.toggle('on', i === k));
    A('c16src', t, { o: fi(54.2, 0.3, 0.5) });
  });
})();
