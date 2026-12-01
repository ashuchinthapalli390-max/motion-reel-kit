// PayXa — scenes 9-17 + global FX
(function () {
  const { A, K, P, clip, draw, type, shake, $ } = E;
  const S = E.SCENES;
  const pop = (t0, d = 0.25, e = 'outB') => [[t0, 0], [t0 + d, 1, e]];
  const fadeIn = (t0, d = 0.08, v = 1) => [[t0, 0], [t0 + d, v, 'lin']];
  const slam = (t0, from = 1.7, d = 0.17) => [[t0, from], [t0 + d, 1, 'outE']];
  const multi = (u, list) => list.reduce((a, [t0, amp, ax]) => a + shake(u, t0, amp, 0.4, ax || 0), 0);

  // ---------------- S9 TAGLINE  40.8 – 44.15 ----------------
  S.push((t) => {
    if (!E.scene('s9', t, 40.8, 44.15)) return;
    A('s9cam', t, { o: [[40.8, 0], [41.0, 1]], x: [[43.88, 0], [44.15, 1500, 'inE']], s: [[40.8, 1.06], [43.8, 1, 'outQ']], mb: 1.2 });
    A('s9logo', t, { o: fadeIn(40.85, 0.3), y: [[40.85, -30], [41.2, 0, 'outE']] });
    type('s9plat', P(t, 41.0, 41.4));
    A('s9rule', t, { sx: [[40.9, 0], [41.4, 1, 'outE']], blur: false });
    A('s9a', t, { s: pop(40.8, 0.28), o: fadeIn(40.8, 0.04) });
    A('s9smart', t, { x: [[40.94, -1200], [41.2, 0, 'outE']], o: fadeIn(40.94, 0.03) });
    A('s9tagbox', t, { sx: [[41.33, 0], [41.6, 1, 'outE']], blur: false });
    clip('s9direct', P(t, 41.36, 41.75, 'outC'));
    A('s9direct', t, { s: [[41.78, 1], [41.84, 1.08], [42.05, 1, 'outB']], blur: false });
    A('s9pay', t, { x: [[42.4, 1200], [42.66, 0, 'outE']], o: fadeIn(42.4, 0.03) });
    A('s9auto', t, { x: [[42.66, -1200], [42.92, 0, 'outE']], o: fadeIn(42.66, 0.03) });
    A('s9node', t, { s: pop(43.3, 0.25, 'outB2'), o: fadeIn(43.3, 0.03), blur: false });
    A('s9line', t, { sx: [[43.32, 0], [43.8, 1, 'outE']], blur: false });
    type('s9m', P(t, 43.36, 43.85));
  });

  // ---------------- S10 CUSTOMER PAYS  44.05 – 46.45 ----------------
  S.push((t) => {
    if (!E.scene('s10', t, 44.05, 46.45)) return;
    A('s10cam', t, { x: (u) => K(u, [[44.05, -1500], [44.32, 0, 'outE']]) + shake(u, 45.3, 18, 0.4), y: (u) => shake(u, 45.3, 14, 0.4, 1), s: [[44.3, 1], [46.4, 1.04, 'ioQ']], mb: 1.2 });
    type('s10m', P(t, 44.2, 44.55));
    A('s10l1', t, { y: [[44.26, 120], [44.56, 0, 'outE']] });
    A('s10l2', t, { y: [[44.86, 160], [45.12, 0, 'outE']] });
    A('s10upi', t, { s: slam(45.12, 2.2, 0.2), o: fadeIn(45.12, 0.03) });
    A('s10ghost', t, { x: [[45.15, -360], [45.8, 0, 'outE']], o: [[45.15, 0], [45.3, 0.25]] });
    const rx = K(t, [[44.4, 72], [45.0, 6, 'outE']]);
    $('s10win').style.transform = `perspective(2200px) rotateX(${rx}deg) rotateZ(-2.5deg)`;
    A('s10win', t, { y: [[44.4, 520], [45.0, 0, 'outE']], o: fadeIn(44.4, 0.05) });
    A('s10cur', t, { x: [[45.0, 320], [45.42, 0, 'outE']], y: [[45.0, 260], [45.42, 0, 'outE']], o: fadeIn(45.0, 0.05) });
    A('s10btn', t, { s: [[45.45, 1], [45.5, 0.94], [45.68, 1, 'outB']], blur: false });
    A('s10r1', t, { s: [[45.5, 0.3], [45.85, 1.6, 'outQ']], o: [[45.5, 0], [45.51, 1], [45.85, 0]], blur: false });
    A('s10r2', t, { s: [[45.55, 0.3], [45.95, 1.6, 'outQ']], o: [[45.55, 0], [45.56, 0.6], [45.95, 0]], blur: false });
    $('s10status').textContent = t > 45.6 ? 'Payment initiated in UPI app…' : 'Waiting for payment…';
    A('s10dot', t, { o: Math.floor(t * 3) % 2 ? 1 : 0.3, blur: false });
    A('s10concept', t, { o: fadeIn(44.6, 0.3, 0.75) });
    A('s10iris', t, { s: [[46.0, 0], [46.43, 440, 'inC']], blur: false });
  });

  // ---------------- S11 MERCHANT APP  46.4 – 50.45 ----------------
  S.push((t) => {
    if (!E.scene('s11', t, 46.4, 50.45)) return;
    A('s11cam', t, { y: (u) => K(u, [[50.2, 0], [50.45, -1700, 'inE']]) + shake(u, 48.78, 16, 0.4, 1), x: (u) => shake(u, 48.78, 18, 0.4), s: [[46.4, 1.05], [50.2, 1, 'outQ']], mb: 1.2 });
    type('s11m', P(t, 46.5, 47.05));
    A('s11phone', t, { y: [[46.55, 1300], [47.2, 0, 'outE']], r: [[46.55, -12], [47.2, -3, 'outE']], o: fadeIn(46.55, 0.03) });
    [47.3, 47.42, 47.54].forEach((t0, i) => A('s11r' + (i + 1), t, { x: [[t0, 220], [t0 + 0.3, 0, 'outE']], o: fadeIn(t0, 0.1) }));
    A('s11listen', t, { o: 0.65 + 0.35 * Math.sin(t * 6), blur: false });
    const cp = P(t, 48.8, 49.4, 'outC');
    $('s11total').textContent = '₹' + Math.round(E.lerp(16921, 18420, cp)).toLocaleString('en-IN');
    $('s11cnt').textContent = (t > 48.8 ? 23 : 22) + ' alerts';
    A('s11det', t, { s: slam(48.44, 1.6), o: fadeIn(48.44, 0.03) });
    clip('s11serif', P(t, 48.66, 49.3, 'ioQ'));
    A('s11alert', t, { y: [[48.44, -760], [48.8, 0, 'outB']], r: -3, o: fadeIn(48.44, 0.03), s: [[48.8, 1.03], [49.1, 1, 'outQ']] });
    A('s11vert', t, { y: (u) => -(u - 46.4) * 40, blur: false });
    A('s11glow', t, { o: [[46.4, 0.5], [48.8, 1.1], [49.6, 0.75]], blur: false });
  });

  // ---------------- S12 MATCH + REVIEW  50.4 – 56.62 ----------------
  S.push((t) => {
    if (!E.scene('s12', t, 50.4, 56.62)) return;
    A('s12cam', t, { y: (u) => K(u, [[50.4, 1700], [50.68, 0, 'outE'], [56.35, 0], [56.62, -1800, 'inE']]) + shake(u, 52.12, 14, 0.4, 1), x: (u) => shake(u, 52.12, 18, 0.4), s: [[50.7, 1], [56.3, 1.04, 'ioQ']], mb: 1.2 });
    type('s12m', P(t, 50.6, 51.15));
    A('s12c1', t, { x: [[50.7, -700], [51.05, 0, 'outE']], o: fadeIn(50.7, 0.03) });
    A('s12c2', t, { x: [[51.25, 700], [51.6, 0, 'outE']], o: fadeIn(51.25, 0.03) });
    A('s12match', t, { s: slam(51.94, 1.7, 0.18), o: fadeIn(51.94, 0.03) });
    A('s12trail', t, { x: [[51.94, -260], [52.5, -70, 'outE']], o: [[51.94, 0], [52.0, 0.5], [52.55, 0]] });
    draw('s12w1', P(t, 52.0, 52.35, 'ioC')); draw('s12w2', P(t, 52.0, 52.35, 'ioC'));
    A('s12n1', t, { s: pop(51.96, 0.22, 'outB2'), o: fadeIn(51.96, 0.03), blur: false });
    A('s12n2', t, { s: pop(51.96, 0.22, 'outB2'), o: fadeIn(51.96, 0.03), blur: false });
    A('s12pill', t, { s: [[52.32, 0], [52.56, 1, 'outB2']], o: fadeIn(52.32, 0.03) });
    $('s12pilli').style.boxShadow = `0 0 ${40 + 30 * Math.max(0, Math.sin((t - 52.3) * 4))}px rgba(237,23,43,.7)`;
    clip('s12serif', P(t, 52.4, 53.0, 'ioQ'));
    A('s12foot', t, { o: fadeIn(52.75, 0.3, 0.5) });
    A('s12rv1', t, { x: [[54.84, -900], [55.06, 0, 'outE']], o: fadeIn(54.84, 0.03) });
    A('s12rv2', t, { s: [[55.14, 1.6], [55.3, 1, 'outE']], o: fadeIn(55.14, 0.03) });
    A('s12rv3', t, { x: [[55.42, 900], [55.64, 0, 'outE']], o: fadeIn(55.42, 0.03) });
    A('s12list', t, { y: [[54.9, 220], [55.2, 0, 'outE']], o: fadeIn(54.9, 0.05) });
    [55.0, 55.22, 55.46].forEach((t0, i) => A('s12s' + (i + 1), t, { x: [[t0, 120], [t0 + 0.25, 0, 'outE']], o: fadeIn(t0, 0.1) }));
    A('s12revp', t, { s: t > 55.7 ? 1 + 0.05 * Math.max(0, Math.sin((t - 55.7) * 7)) : 1, blur: false });
  });

  // ---------------- S13 API / WEBHOOKS / DASHBOARD  56.5 – 63.55 ----------------
  S.push((t) => {
    if (!E.scene('s13', t, 56.5, 63.55)) return;
    A('s13cam', t, { y: [[56.5, 1700], [56.78, 0, 'outE']], s: [[56.8, 1], [63.3, 1.04, 'ioQ'], [63.55, 0.55, 'inC']], o: [[63.3, 1], [63.55, 0]], mb: 1.2 });
    type('s13m', P(t, 56.7, 57.4));
    A('s13dev', t, { y: [[56.72, 260], [57.0, 0, 'outE'], [61.2, 0], [61.45, -260, 'inC']] });
    A('s13fr', t, { y: [[57.4, 260], [57.68, 0, 'outE'], [61.25, 0], [61.5, -260, 'inC']] });
    A('s13ev', t, { y: [[61.3, 260], [61.58, 0, 'outE']] });
    A('s13con', t, { y: [[61.62, 260], [61.9, 0, 'outE']] });
    type('s13one', P(t, 62.5, 63.0));
    A('s13n1', t, { s: pop(57.5, 0.28), o: fadeIn(57.5, 0.04) });
    A('s13n2', t, { s: pop(58.0, 0.3, 'outB2'), o: fadeIn(58.0, 0.04) });
    A('s13n3', t, { s: pop(59.06, 0.28), o: fadeIn(59.06, 0.04) });
    A('s13n4', t, { s: pop(60.36, 0.28), o: fadeIn(60.36, 0.04) });
    draw('s13w1', P(t, 58.0, 58.32, 'ioC')); draw('s13w2', P(t, 59.0, 59.32, 'ioC')); draw('s13w3', P(t, 60.3, 60.62, 'ioC'));
    ['s13w1', 's13w2', 's13w3'].forEach((id) => ($(id).style.strokeWidth = t > 62.54 && t < 62.95 ? 7 : 3.5));
    const pulse = $('s13pulse');
    if (t < 60.65) pulse.style.opacity = 0;
    else {
      const paths = ['s13w1', 's13w2', 's13w3'].map($); const q = ((t - 60.65) / 1.3) % 1;
      const seg = Math.min(2, Math.floor(q * 3)); const lq = q * 3 - seg; const p = paths[seg];
      const pt = p.getPointAtLength(p.getTotalLength() * lq);
      pulse.setAttribute('cx', pt.x); pulse.setAttribute('cy', pt.y); pulse.style.opacity = 1;
    }
    A('s13code', t, { y: [[58.25, 220], [58.55, 0, 'outE']], o: fadeIn(58.25, 0.05) });
    type('s13codetxt', P(t, 58.45, 60.1));
    A('s13dash', t, { y: [[60.3, 220], [60.6, 0, 'outE']], o: fadeIn(60.3, 0.05) });
    $('s13num').textContent = '₹' + Math.round(18420 * P(t, 60.4, 61.25, 'outC')).toLocaleString('en-IN');
    [...$('s13bars').children].forEach((b, i) => A(b, t, { sy: [[60.5 + i * 0.06, 0], [60.85 + i * 0.06, 1, 'outB']], blur: false }));
  });

  // ---------------- S14 BENEFITS  63.5 – 68.32 ----------------
  S.push((t) => {
    if (!E.scene('s14', t, 63.5, 68.32)) return;
    const hits = [[63.85, 20], [65.13, 20, 2], [66.67, 22, 4]];
    A('s14cam', t, { x: (u) => multi(u, hits), y: (u) => multi(u, hits.map(([a, b, c]) => [a, b * 0.7, (c || 0) + 1])), s: [[63.5, 1.05], [68.2, 1, 'outQ']], blur: false });
    A('s14rough', t, { y: [[63.5, -1920], [63.8, 0, 'outE']] });
    A('s14dr', t, { o: fadeIn(64.3, 0.3, 0.6) });
    A('s14less', t, { s: slam(63.68), o: fadeIn(63.68, 0.03) });
    A('s14man', t, { x: [[63.88, -1000], [64.12, 0, 'outE']], o: fadeIn(63.88, 0.03) });
    A('s14smart', t, { s: slam(64.96), o: fadeIn(64.96, 0.03) });
    draw('s14scrib', P(t, 65.15, 65.6, 'ioC'));
    A('s14track', t, { x: [[65.34, 1000], [65.58, 0, 'outE']], o: fadeIn(65.34, 0.03) });
    A('s14more', t, { s: slam(66.5), o: fadeIn(66.5, 0.03) });
    clip('s14biz', P(t, 67.0, 67.7, 'ioQ'));
    A('s14rule', t, { sx: [[67.4, 0], [67.9, 1, 'outE']], blur: false });
    A('s14note', t, { o: fadeIn(67.6, 0.3, 0.6) });
    A('s14cross', t, { o: fadeIn(64.0, 0.3), r: (u) => (u - 64) * 30, blur: false });
    A('s14chev', t, { x: [[66.7, -220], [66.95, 0, 'outE']], o: fadeIn(66.7, 0.05) });
    A('s14est', t, { o: fadeIn(67.0, 0.3, 0.6) });
  });

  // ---------------- S15 BRAND STATEMENT  68.3 – 74.45 ----------------
  S.push((t) => {
    if (!E.scene('s15', t, 68.3, 74.45)) return;
    const hits = [[69.38, 12], [70.48, 12, 2], [71.32, 12, 4], [71.7, 10, 6]];
    A('s15cam', t, { x: (u) => multi(u, hits), y: (u) => multi(u, hits.map(([a, b, c]) => [a, b * 0.7, (c || 0) + 1])), s: [[68.3, 1.04], [74.2, 1, 'outQ']], blur: false });
    A('s15logo', t, { s: [[68.42, 0.85], [68.95, 1, 'outE']], o: fadeIn(68.42, 0.25), bl: [[68.42, 16], [68.85, 0]] });
    A('s15streak', t, { sx: [[68.6, 0], [69.1, 1, 'outE']], blur: false });
    A('s15glow', t, { o: [[68.3, 0.3], [68.9, 0.85]], blur: false });
    A('s15l1', t, { s: slam(69.22, 1.6), o: fadeIn(69.22, 0.03) });
    A('s15l2', t, { s: slam(70.32, 1.6), o: fadeIn(70.32, 0.03) });
    A('s15l3', t, { s: slam(71.18, 1.6), o: fadeIn(71.18, 0.03) });
    A('s15l4', t, { s: slam(71.56, 1.6), o: fadeIn(71.56, 0.03) });
    A('s15rule', t, { sx: [[72.4, 0], [72.8, 1, 'outE']], blur: false });
    $('s15pb').style.letterSpacing = E.lerp(1.2, 0.5, P(t, 72.5, 73.1, 'outE')).toFixed(3) + 'em';
    A('s15pb', t, { o: fadeIn(72.5, 0.25, 0.7) });
    $('s15cx').style.letterSpacing = E.lerp(0.5, 0.06, P(t, 73.05, 73.6, 'outE')).toFixed(3) + 'em';
    A('s15cx', t, { o: fadeIn(73.05, 0.2), bl: [[73.05, 10], [73.4, 0]] });
    A('s15ck1', t, { x: [[73.0, -320], [73.35, 0, 'outE']], o: fadeIn(73.0, 0.05, 0.9) });
    A('s15ck2', t, { x: [[73.0, 320], [73.35, 0, 'outE']], o: fadeIn(73.0, 0.05, 0.9) });
  });

  // ---------------- S16 COMING SOON  74.38 – 78.38 ----------------
  S.push((t) => {
    if (!E.scene('s16', t, 74.38, 78.38)) return;
    const hits = [[77.48, 26], [77.76, 32, 3]];
    A('s16cam', t, { x: (u) => multi(u, hits), y: (u) => multi(u, hits.map(([a, b, c]) => [a, b * 0.7, (c || 0) + 1])), s: [[74.4, 1], [78.0, 1.03, 'lin'], [78.38, 8, 'inE']], blur: false });
    A('s16serif', t, { y: [[74.4, 560], [77.12, 560], [77.36, 0, 'ioC']], s: [[74.4, 1.38], [77.12, 1.38], [77.36, 1, 'ioC']], sb: 60 });
    const ws = [74.56, 74.7, 75.04, 75.44, 75.7, 75.9];
    [...$('s16serif').children].forEach((w, i) => A(w, t, { y: [[ws[i], 30], [ws[i] + 0.3, 0, 'outE']], o: fadeIn(ws[i], 0.2), bl: [[ws[i], 8], [ws[i] + 0.25, 0]] }));
    A('s16chip', t, { y: [[76.54, -440], [77.22, -440], [77.48, 0, 'ioC']], s: [[76.5, 0], [76.8, 1.6, 'outB2'], [77.22, 1.6], [77.48, 1, 'ioC']], o: fadeIn(76.5, 0.04) });
    type('s16upd', P(t, 76.7, 77.3));
    A('s16coming', t, { s: slam(77.32, 1.5), o: fadeIn(77.32, 0.03) });
    A('s16cg', t, { y: [[77.35, 0], [77.9, -70, 'outC']], o: [[77.35, 0], [77.45, 0.5], [77.9, 0.22]], blur: false });
    A('s16soon', t, { s: slam(77.6, 1.6), o: fadeIn(77.6, 0.03) });
    A('s16e1', t, { y: [[77.62, -320], [77.95, 0, 'outE']], o: [[77.62, 0], [77.7, 0.25]] });
    A('s16e2', t, { y: [[77.66, -420], [78.02, 0, 'outE']], o: [[77.66, 0], [77.75, 0.14]] });
  });

  // ---------------- S17 END CARD  78.3 – 87.5 ----------------
  S.push((t) => {
    if (!E.scene('s17', t, 78.3, 87.6)) return;
    A('s17cam', t, { o: [[78.3, 0], [78.5, 1]], s: [[78.3, 1.08], [80.0, 1, 'outE']], blur: false });
    A('s17logo', t, { s: [[78.38, 0.8], [78.95, 1, 'outE']], o: fadeIn(78.38, 0.25), bl: [[78.38, 14], [78.8, 0]] });
    A('s17t1', t, { y: [[78.72, 40], [79.0, 0, 'outE']], o: fadeIn(78.72, 0.15) });
    A('s17t2', t, { y: [[79.06, 40], [79.34, 0, 'outE']], o: fadeIn(79.06, 0.15) });
    clip('s17cs', P(t, 79.4, 79.75, 'outC'));
    A('s17card', t, { y: [[79.9, 520], [80.35, 0, 'outE']], o: fadeIn(79.9, 0.05) });
    type('s17handle', P(t, 80.14, 80.75));
    // cursor: to Follow (click 81.25) then to the notification toggle (click 82.6)
    A('s17cur', t, {
      x: [[80.7, 320], [81.15, 0, 'outE'], [82.2, 0], [82.55, 364, 'ioC']],
      y: [[80.7, 320], [81.15, 0, 'outE'], [82.2, 0], [82.55, 95, 'ioC']],
      o: [[80.7, 0], [80.75, 1], [83.4, 1], [83.6, 0]], mb: 0.5,
    });
    const f = $('s17follow');
    if (t > 81.3) { f.textContent = 'Following ✓'; f.style.background = '#262626'; f.style.boxShadow = 'none'; }
    else { f.textContent = 'Follow'; f.style.background = 'var(--red)'; f.style.boxShadow = '0 14px 30px rgba(237,23,43,.4)'; }
    A(f, t, { s: [[81.25, 1], [81.3, 0.96], [81.45, 1, 'outB']], blur: false });
    const rip = $('s17rip'); const c2 = t > 82.0;
    rip.style.left = (c2 ? 889 : 525) - 50 + 'px'; rip.style.top = (c2 ? 1368 : 1273) - 50 + 'px';
    const tc = c2 ? 82.6 : 81.25;
    A(rip, t, { s: [[tc, 0.2], [tc + 0.4, 1.3, 'outQ']], o: [[tc, 0], [tc + 0.01, 1], [tc + 0.4, 0]], blur: false });
    const kp = P(t, 82.6, 82.75, 'outB');
    $('s17knob').style.left = E.lerp(5, 43, kp) + 'px';
    $('s17tog').style.background = t > 82.62 ? 'var(--red)' : '#3a3a3a';
    const bu = t - 82.65;
    A('s17bell', t, { r: bu > 0 && bu < 0.9 ? 22 * Math.sin(bu * 30) * (1 - bu / 0.9) : 0, blur: false });
    clip('s17stay', P(t, 84.12, 85.2, 'ioQ'));
    A('s17pb', t, { o: fadeIn(85.0, 0.4, 0.65) });
    A('s17glow', t, { o: (u) => 0.75 + 0.1 * Math.sin(u * 1.5), blur: false });
  });

  // ---------------- GLOBAL FX ----------------
  const pulse = (t, t0, peak, dur) => (t >= t0 && t < t0 + dur ? peak * Math.pow(1 - (t - t0) / dur, 2) : 0);
  S.push((t) => {
    const fl = pulse(t, 20.7, 0.5, 0.15) + pulse(t, 39.62, 0.9, 0.3) + pulse(t, 63.52, 0.35, 0.12) + pulse(t, 68.3, 0.6, 0.18) + pulse(t, 77.6, 0.3, 0.12);
    E.set('fxFlash', { opacity: Math.min(1, fl), visibility: fl > 0.001 ? 'visible' : 'hidden' });
    const bk = (t > 22.92 && t < 23.0 ? 1 : 0) + K(t, [[86.95, 0], [87.5, 1, 'ioQ']]);
    E.set('fxBlack', { opacity: Math.min(1, bk), visibility: bk > 0.001 ? 'visible' : 'hidden' });
    const on = t > 74.18 && t < 74.45;
    E.set('fxRed', { visibility: on ? 'visible' : 'hidden', opacity: 1, translate: `0 ${K(t, [[74.18, 1920], [74.42, 0, 'inC']])}px` });
  });
})();
