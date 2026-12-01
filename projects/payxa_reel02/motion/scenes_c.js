// PayXa Reel 02 — scenes 17-24 + global FX
(function () {
  const { A, K, P, clip, draw, type, shake, $ } = E;
  const S = E.SCENES;
  const pop = (t0, d = 0.25, e = 'outB') => [[t0, 0], [t0 + d, 1, e]];
  const fi = (t0, d = 0.08, v = 1) => [[t0, 0], [t0 + d, v, 'lin']];
  const slam = (t0, from = 1.7, d = 0.17) => [[t0, from], [t0 + d, 1, 'outE']];
  const sh = (u, list) => list.reduce((a, [t0, amp, ax]) => a + shake(u, t0, amp, 0.4, ax || 0), 0);
  const swap = (id, a, b, t, d = 110) => A(id, t, { y: [[a, d * 2], [a + 0.24, 0, 'outE'], [b - 0.04, 0], [b + 0.16, -d * 2, 'inC']] });
  const pos = (el, stop) => { el = $(el); let x = 0, y = 0; while (el && el !== stop) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; } return { x, y, w: $(el) ? 0 : 0 }; };
  const box = (id, stop) => { const p = pos(id, stop), e = $(id); return { x: p.x, y: p.y, w: e.offsetWidth, h: e.offsetHeight, cx: p.x + e.offsetWidth / 2, cy: p.y + e.offsetHeight / 2 }; };

  // ---------- SC15 CHECKOUT 56.9–63.0 ----------
  S.push((t) => {
    if (!E.scene('c17', t, 56.9, 63.0)) return;
    const cam = $('c17cam');
    A(cam, t, { y: (u) => K(u, [[56.9, 1800], [57.15, 0, 'outE'], [62.75, 0], [63.0, -1800, 'inE']]), s: [[57.1, 1], [62.7, 1.04, 'ioQ']], mb: 1.2 });
    A('c17tag', t, { x: [[56.95, -500], [57.25, 0, 'outE']], o: fi(56.95, 0.05) });
    swap('c17w1', 56.96, 59.95, t); swap('c17w2', 60.03, 99, t);
    A('c17br', t, { y: [[57.0, 700], [57.35, 0, 'outE']], x: [[60.0, 0], [60.4, -260, 'ioC']], s: [[60.0, 1], [60.4, 0.82, 'ioC']], o: [[57.0, 0], [57.03, 1], [60.0, 1], [60.4, 0.28]] });
    const pay = box('c17pay', cam);
    A('c17cur', t, { x: [[57.05, pay.cx + 260], [57.4, pay.cx - 10, 'outE'], [57.9, pay.cx - 10], [58.1, pay.cx + 420]], y: [[57.05, pay.cy + 220], [57.4, pay.cy - 6, 'outE']], o: [[57.05, 0], [57.1, 1], [57.85, 1], [58.0, 0]], mb: 0.5 });
    $('c17ring').style.left = pay.cx - 45 + 'px'; $('c17ring').style.top = pay.cy - 45 + 'px';
    A('c17ring', t, { s: [[57.45, 0.3], [57.8, 1.6, 'outQ']], o: [[57.45, 0], [57.46, 1], [57.8, 0]], blur: false });
    A('c17pay', t, { s: [[57.44, 1], [57.48, 0.95], [57.6, 1, 'outB']], blur: false });
    const ck = t > 57.65;
    $('c17store').style.opacity = ck ? 0 : 1;
    A('c17ck', t, { o: [[57.62, 0], [57.75, 1]], s: [[57.62, 1.08], [57.9, 1, 'outE']], blur: false });
    $('c17url').innerHTML = ck ? '🔒 <b>checkout.payxa.in</b>/c/cs_demo_reel02' : 'demostore.in';
    const z = K(t, [[58.15, 1], [58.6, 1.9, 'ioC']]);
    $('c17img').style.transform = `translate(${K(t, [[58.15, 0], [58.6, -646, 'ioC']])}px,${K(t, [[58.15, 0], [58.6, -273, 'ioC']])}px) scale(${z})`;
    const sc = $('c17scan');
    if (t < 58.6 || t > 60.0) sc.style.opacity = 0;
    else { sc.style.opacity = 1; sc.style.left = '390px'; sc.style.top = (690 + 280 * (0.5 - 0.5 * Math.cos((t - 58.6) * 4.4))).toFixed(1) + 'px'; }
    A('c17demo', t, { o: t > 58.5 && t < 60.0 ? 1 : 0, blur: false });
    A('c17ph', t, { y: [[60.03, 1300], [60.5, 0, 'outE']], r: [[60.03, 10], [60.5, 2, 'outE']], o: fi(60.03, 0.03) });
    $('c17ph').style.transform = `perspective(2000px) rotateY(${K(t, [[60.03, -30], [60.6, -10, 'outE'], [63, -5]])}deg)`;
    [...$('c17apps').children].forEach((c, i) => A(c, t, { x: [[60.4 + i * 0.2, -700], [60.68 + i * 0.2, 0, 'outE']], o: fi(60.4 + i * 0.2, 0.04) }));
    A('c17live', t, { o: t > 57.8 && t < 60.0 ? 0.5 : 0, blur: false });
  });

  // ---------- SC16 DETECT + MATCH 62.95–71.7 ----------
  S.push((t) => {
    if (!E.scene('c18', t, 62.95, 71.7)) return;
    A('c18cam', t, { y: (u) => K(u, [[62.95, 1800], [63.2, 0, 'outE']]) + sh(u, [[65.2, 12, 1], [67.7, 12, 3]]), x: (u) => sh(u, [[65.2, 14], [67.7, 14, 2]]), s: [[63.2, 1], [71.4, 1.04, 'ioQ'], [71.7, 0.7, 'inC']], o: [[71.45, 1], [71.7, 0]], mb: 1.2 });
    swap('c18w1', 63.19, 67.5, t); swap('c18w2', 67.58, 99, t);
    A('c18ph', t, { y: [[63.19, 1300], [63.75, 0, 'outE']], r: [[63.19, -10], [63.75, -2, 'outE']], o: fi(63.19, 0.03) });
    A('c18note', t, { y: [[65.03, -700], [65.4, 0, 'outB']], o: fi(65.03, 0.03), s: [[65.4, 1.04], [65.7, 1, 'outQ']] });
    draw('c18line', P(t, 63.3, 69.5, 'lin'));
    [['c18n1', 63.3], ['c18n2', 63.65], ['c18n3', 65.03], ['c18n4', 67.58], ['c18n5', 69.2]].forEach(([id, t0]) =>
      A(id, t, { x: [[t0, 700], [t0 + 0.32, 0, 'outE']], o: fi(t0, 0.03), s: [[t0 + 0.3, 1], [t0 + 0.36, 1.03], [t0 + 0.5, 1]] }));
    const pills = [...$('c18n4').querySelectorAll('.pill')];
    pills.forEach((p, i) => A(p, t, { s: pop(68.2 + i * 0.22, 0.25, 'outB2'), blur: false }));
    A('c18foot', t, { o: fi(68.0, 0.3, 0.55) });
  });

  // ---------- SC17 EVERYTHING CONNECTED 71.65–76.9 ----------
  S.push((t) => {
    if (!E.scene('c19', t, 71.65, 76.9)) return;
    A('c19cam', t, { o: [[71.65, 0], [71.8, 1], [76.65, 1], [76.9, 0]], s: [[71.65, 1.08], [72.4, 1, 'outE'], [76.6, 1.03], [76.9, 1.5, 'inC']], blur: false });
    swap('c19w1', 71.86, 72.62, t); swap('c19w2', 72.66, 73.26, t); swap('c19w3', 73.3, 74.52, t); swap('c19w4', 74.56, 99, t);
    A('c19core', t, { s: pop(71.7, 0.35, 'outB2'), o: fi(71.7, 0.03) });
    for (let i = 1; i <= 6; i++) {
      A('c19s' + i, t, { s: pop(71.75 + i * 0.07, 0.3), o: fi(71.75 + i * 0.07, 0.04) });
      draw('c19l' + i, P(t, 71.85 + i * 0.05, 72.35 + i * 0.05, 'outC'));
    }
    const hi = { 3: [71.86, 72.66], 4: [72.66, 73.3], 6: [73.3, 74.56] };
    for (let i = 1; i <= 6; i++) $('c19s' + i).classList.toggle('on', (hi[i] && t >= hi[i][0] && t < hi[i][1]) || t >= 74.56);
    for (let i = 1; i <= 6; i++) {
      const pth = $('c19l' + i), d = $('c19p' + i);
      if (t < 74.56) { d.style.opacity = 0; continue; }
      const q = ((t - 74.56) / 0.9 + i * 0.13) % 1; const L = pth.getTotalLength(); const pt = pth.getPointAtLength(L * q);
      d.setAttribute('cx', pt.x); d.setAttribute('cy', pt.y); d.style.opacity = 1;
    }
    type('c19one', P(t, 75.46, 76.0));
    A('c19glow', t, { o: [[71.65, 0.5], [75.46, 0.8], [75.6, 1.2], [76.5, 0.9]], blur: false });
  });

  // ---------- SC18 BUILT FOR YOU 76.85–82.15 ----------
  S.push((t) => {
    if (!E.scene('c20', t, 76.85, 82.15)) return;
    $('c20band').style.zIndex = 4; $('c20y1').style.zIndex = 5; $('c20stamp').style.zIndex = 6; $('c20band').style.transformOrigin = 'bottom';
    A('c20cam', t, { o: [[76.85, 0], [77.0, 1]], x: (u) => K(u, [[81.9, 0], [82.15, -1500, 'inE']]) + sh(u, [[77.37, 16], [78.67, 16, 2], [80.4, 14, 4]]), y: (u) => sh(u, [[77.37, 12, 1], [78.67, 12, 3]]), mb: 1.2 });
    A('c20b', t, { s: slam(77.2), o: fi(77.2, 0.03) });
    A('c20or', t, { y: [[77.82, 40], [78.1, 0, 'outE']], o: fi(77.82, 0.15) });
    A('c20e', t, { s: slam(78.5), o: fi(78.5, 0.03) });
    A('c20roles', t, { x: (u) => -((u - 77.0) * 170) % 1600, o: fi(78.9, 0.3, 0.9), blur: false });
    A('c20band', t, { sy: [[80.02, 0], [80.32, 1, 'outE']], blur: false });
    A('c20y1', t, { y: [[80.15, 140], [80.45, 0, 'outE']], o: fi(80.15, 0.05) });
    A('c20stamp', t, { sx: [[80.9, 0], [81.2, 1, 'outE']], blur: false });
  });

  // ---------- SC19 SPEND MORE TIME BUILDING 82.1–85.4 ----------
  S.push((t) => {
    if (!E.scene('c21', t, 82.1, 85.4)) return;
    $('c21red').style.transformOrigin = 'bottom';
    A('c21cam', t, { x: (u) => K(u, [[82.1, 1500], [82.35, 0, 'outE']]) + sh(u, [[84.6, 22], [84.95, 26, 3]]), y: (u) => sh(u, [[84.6, 16, 1], [84.95, 20, 4]]), s: [[85.1, 1], [85.4, 1.3, 'inC']], o: [[85.2, 1], [85.4, 0]], mb: 1.2 });
    type('c21m1', P(t, 82.28, 82.7));
    [...$('c21build').children].forEach((c, i) => A(c, t, { y: [[82.55 + i * 0.06, -950], [82.85 + i * 0.06, 0, 'outB']], r: [[82.55 + i * 0.06, (i % 2 ? 1 : -1) * 18], [82.9 + i * 0.06, 0, 'outB']], o: fi(82.55 + i * 0.06, 0.03), mb: 0.7 }));
    A('c21red', t, { sy: [[83.8, 0], [84.05, 1, 'outE']], blur: false });
    type('c21m2', P(t, 83.95, 84.25));
    A('c21wait', t, { s: slam(84.45, 1.5), o: fi(84.45, 0.03) });
    A('c21barbox', t, { o: fi(84.2, 0.1) });
    $('c21bar').style.width = (2 + 2 * Math.sin(t * 9) ** 2).toFixed(2) + '%';
    A('c21strike', t, { sx: [[84.78, 0], [84.95, 1, 'outE']], blur: false });
  });

  // ---------- SC20 BRAND 85.3–89.65 ----------
  S.push((t) => {
    if (!E.scene('c22', t, 85.3, 89.65)) return;
    const hits = [[86.36, 12], [87.48, 12, 2], [88.36, 12, 4], [88.72, 10, 6]];
    A('c22cam', t, { x: (u) => sh(u, hits), y: (u) => sh(u, hits.map(([a, b, c]) => [a, b * 0.7, (c || 0) + 1])), s: [[85.3, 1.05], [89.4, 1, 'outQ']], blur: false });
    A('c22logo', t, { s: [[85.4, 0.8], [85.9, 1, 'outE']], o: fi(85.4, 0.2), bl: [[85.4, 16], [85.8, 0]] });
    A('c22streak', t, { sx: [[85.55, 0], [86.05, 1, 'outE']], blur: false });
    A('c22glow', t, { o: [[85.3, 0.3], [85.9, 0.9]], blur: false });
    A('c22l1', t, { s: slam(86.2, 1.6), o: fi(86.2, 0.03) });
    A('c22l2', t, { s: slam(87.32, 1.6), o: fi(87.32, 0.03) });
    A('c22l3', t, { s: slam(88.2, 1.6), o: fi(88.2, 0.03) });
    A('c22l4', t, { s: slam(88.56, 1.6), o: fi(88.56, 0.03) });
  });

  // ---------- SC21 COMING SOON 89.6–93.3 ----------
  S.push((t) => {
    if (!E.scene('c23', t, 89.6, 93.3)) return;
    const hits = [[92.47, 26], [92.69, 32, 3]];
    A('c23cam', t, { x: (u) => sh(u, hits), y: (u) => sh(u, hits.map(([a, b, c]) => [a, b * 0.7, (c || 0) + 1])), s: [[89.6, 1], [92.95, 1.03, 'lin'], [93.3, 8, 'inE']], blur: false });
    A('c23serif', t, { y: [[89.6, 560], [92.0, 560], [92.25, 0, 'ioC']], s: [[89.6, 1.12], [92.0, 1.12], [92.25, 1, 'ioC']], sb: 60 });
    const ws = [89.71, 89.9, 90.16, 90.42, 90.7, 90.92];
    [...$('c23serif').children].forEach((w, i) => A(w, t, { y: [[ws[i], 30], [ws[i] + 0.3, 0, 'outE']], o: fi(ws[i], 0.2), bl: [[ws[i], 8], [ws[i] + 0.25, 0]] }));
    A('c23chip', t, { y: [[91.64, -360], [92.1, -360], [92.32, 0, 'ioC']], s: [[91.6, 0], [91.9, 1.5, 'outB2'], [92.1, 1.5], [92.32, 1, 'ioC']], o: fi(91.6, 0.04) });
    A('c23coming', t, { s: slam(92.3, 1.5), o: fi(92.3, 0.03) });
    A('c23cg', t, { y: [[92.33, 0], [92.8, -70, 'outC']], o: [[92.33, 0], [92.43, 0.5], [92.8, 0.22]], blur: false });
    A('c23soon', t, { s: slam(92.52, 1.6), o: fi(92.52, 0.03) });
    A('c23e1', t, { y: [[92.54, -320], [92.85, 0, 'outE']], o: [[92.54, 0], [92.6, 0.25]] });
  });

  // ---------- SC22 END CARD 93.2–104 ----------
  S.push((t) => {
    if (!E.scene('c24', t, 93.2, 104.1)) return;
    const cam = $('c24cam');
    A(cam, t, { o: [[93.2, 0], [93.4, 1]], s: [[93.2, 1.08], [94.6, 1, 'outE']], blur: false });
    A('c24logo', t, { s: [[93.25, 0.8], [93.75, 1, 'outE']], o: fi(93.25, 0.25), bl: [[93.25, 14], [93.65, 0]] });
    A('c24t1', t, { y: [[93.4, 40], [93.7, 0, 'outE']], o: fi(93.4, 0.15) });
    A('c24t2', t, { y: [[93.55, 40], [93.85, 0, 'outE']], o: fi(93.55, 0.15) });
    clip('c24cs', P(t, 93.7, 94.05, 'outC'));
    A('c24card', t, { y: [[94.0, 520], [94.45, 0, 'outE']], o: fi(94.0, 0.05) });
    type('c24handle', P(t, 94.6, 95.3));
    const fb = box('c24follow', cam), tg = box('c24tog', cam);
    A('c24cur', t, {
      x: [[95.4, fb.cx + 300], [95.85, fb.cx, 'outE'], [96.9, fb.cx], [97.3, tg.cx, 'ioC']],
      y: [[95.4, fb.cy + 300], [95.85, fb.cy, 'outE'], [96.9, fb.cy], [97.3, tg.cy, 'ioC']],
      o: [[95.4, 0], [95.45, 1], [98.1, 1], [98.3, 0]], mb: 0.5,
    });
    const f = $('c24follow');
    if (t > 95.98) { f.textContent = 'Following ✓'; f.style.background = '#262626'; f.style.boxShadow = 'none'; }
    else { f.textContent = 'Follow'; f.style.background = '#ED172B'; f.style.boxShadow = '0 14px 30px rgba(237,23,43,.4)'; }
    A(f, t, { s: [[95.93, 1], [95.98, 0.96], [96.12, 1, 'outB']], blur: false });
    const second = t > 96.6, tc = second ? 97.35 : 95.93, rc = second ? tg : fb;
    $('c24rip').style.left = rc.cx - 50 + 'px'; $('c24rip').style.top = rc.cy - 50 + 'px';
    A('c24rip', t, { s: [[tc, 0.2], [tc + 0.4, 1.3, 'outQ']], o: [[tc, 0], [tc + 0.01, 1], [tc + 0.4, 0]], blur: false });
    $('c24knob').style.left = E.lerp(5, 43, P(t, 97.37, 97.52, 'outB')) + 'px';
    $('c24tog').style.background = t > 97.38 ? '#ED172B' : '#3a3a3a';
    const bu = t - 97.4;
    A('c24bell', t, { r: bu > 0 && bu < 0.9 ? 22 * Math.sin(bu * 30) * (1 - bu / 0.9) : 0, blur: false });
    A('c24cx', t, { y: [[100.94, 60], [101.35, 0, 'outE']], o: fi(100.94, 0.3) });
    A('c24glow', t, { o: (u) => 0.75 + 0.1 * Math.sin(u * 1.5), blur: false });
  });

  // ---------- GLOBAL FX ----------
  const pulse = (t, t0, peak, dur) => (t >= t0 && t < t0 + dur ? peak * Math.pow(1 - (t - t0) / dur, 2) : 0);
  S.push((t) => {
    const fl = pulse(t, 18.0, 0.9, 0.3) + pulse(t, 45.5, 0.6, 0.2) + pulse(t, 85.38, 0.5, 0.18) + pulse(t, 92.52, 0.3, 0.12) + pulse(t, 80.02, 0.25, 0.12);
    E.set('fxFlash', { opacity: Math.min(1, fl), visibility: fl > 0.001 ? 'visible' : 'hidden' });
    const bk = K(t, [[103.4, 0], [104.0, 1, 'ioQ']]);
    E.set('fxBlack', { opacity: Math.min(1, bk), visibility: bk > 0.001 ? 'visible' : 'hidden' });
    const on = t > 89.4 && t < 89.65;
    E.set('fxRed', { visibility: on ? 'visible' : 'hidden', opacity: 1, translate: `0 ${K(t, [[89.4, 1920], [89.64, 0, 'inC']])}px` });
  });
})();
