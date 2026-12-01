// PayXa — scenes 1-8 (times are absolute seconds on the voiceover timeline)
(function () {
  const { A, K, P, clip, draw, type, chars, shake, $ } = E;
  const S = E.SCENES;
  const pop = (t0, d = 0.25, e = 'outB') => [[t0, 0], [t0 + d, 1, e]];
  const fadeIn = (t0, d = 0.08, v = 1) => [[t0, 0], [t0 + d, v, 'lin']];

  // ---------------- S1 ONLINE / ORDERS  0.00 – 4.85 ----------------
  S.push((t) => {
    if (!E.scene('s1', t, 0, 4.85)) return;
    A('s1cam', t, {
      x: (u) => K(u, [[4.55, 0], [4.85, -1500, 'inE']]) + shake(u, 0.86, 24, 0.5),
      y: (u) => shake(u, 0.86, 18, 0.5, 1), s: [[0, 1], [4.5, 1.05, 'ioQ']], mb: 1.2,
    });
    A('s1flare', t, { o: fadeIn(0, 0.12), s: [[0, 0.2], [0.25, 1.5, 'outB'], [0.7, 1]], blur: false });
    A('s1streak', t, { sx: [[0.05, 0], [0.6, 1, 'outE']], blur: false });
    A('s1glow', t, { o: [[0, 0], [0.8, 0.7], [4.8, 0.85]], s: (u) => 1 + 0.04 * Math.sin(u * 2) });
    A('s1l1', t, { x: [[0, -900], [0.42, 0, 'outE']], o: fadeIn(0, 0.05) });
    A('s1l2', t, { x: [[0.18, 1000], [0.55, 0, 'outE']], o: fadeIn(0.18, 0.05) });
    A('s1is', t, { s: pop(0.5, 0.3), r: [[0.5, -30], [0.8, 0, 'outB']], o: fadeIn(0.5, 0.05) });
    A('s1online', t, { x: [[0.62, -1250], [0.86, 0, 'outE']], sx: [[0.62, 1.3], [0.9, 1, 'outE']], o: fadeIn(0.62, 0.03), mb: 1.3 });
    A('s1trail', t, { x: [[0.62, -1250], [0.95, -40, 'outE'], [1.4, -160]], o: [[0.62, 0], [0.72, 0.55], [1.35, 0]] });
    A('s1dot', t, { s: pop(0.88, 0.3, 'outB2') });
    type('s1url', P(t, 1.8, 2.6)); A('s1url', t, { o: fadeIn(1.8, 0.1, 0.7) });
    A('s1live', t, { o: (u) => (u < 2.4 ? 0 : Math.floor(u * 3) % 2 ? 1 : 0.35) });
    A('s1orders', t, { y: [[3.3, 220], [3.9, 0, 'outE']], o: [[3.3, 0], [3.9, 0.13]] });
    type('s1olabel', P(t, 3.5, 3.95)); A('s1olabel', t, { o: fadeIn(3.5, 0.05, 0.75) });
    [['s1t1', 3.54], ['s1t2', 3.96], ['s1t3', 4.2]].forEach(([id, t0]) =>
      A(id, t, { x: [[t0, 1150], [t0 + 0.36, 0, 'outE']], o: fadeIn(t0, 0.03), s: [[t0 + 0.3, 1], [t0 + 0.36, 1.03], [t0 + 0.5, 1]] }));
  });

  // ---------------- S2 CHECKING SCREENSHOTS  4.75 – 9.15 ----------------
  S.push((t) => {
    if (!E.scene('s2', t, 4.75, 9.15)) return;
    A('s2cam', t, {
      x: (u) => K(u, [[4.75, 1500], [5.05, 0, 'outE']]) + shake(u, 8.6, 20, 0.4),
      y: (u) => shake(u, 8.6, 14, 0.4, 1) + shake(u, 6.95, 10, 0.3, 2), s: [[5.0, 1], [8.8, 1.04, 'ioQ']], mb: 1.2,
    });
    A('s2rule1', t, { sx: [[4.9, 0], [5.3, 1, 'outE']], blur: false });
    A('s2rule2', t, { sx: [[5.9, 0], [6.4, 1, 'outE']], blur: false });
    type('s2m1', P(t, 5.0, 5.5)); type('s2m2', P(t, 5.1, 5.6));
    A('s2but', t, { y: [[5.02, 70], [5.32, 0, 'outE']], o: fadeIn(5.02) });
    chars('s2check').forEach((c, i) => { const t0 = 6.0 + i * 0.035; A(c, t, { y: [[t0, 300], [t0 + 0.32, 0, 'outE']], o: fadeIn(t0, 0.05) }); });
    [['s2sh1', 6.48, -28], ['s2sh2', 6.62, 22], ['s2sh3', 6.78, -12]].forEach(([id, t0, r0]) =>
      A(id, t, { y: [[t0, -1500], [t0 + 0.45, 0, 'outB']], r: [[t0, r0], [t0 + 0.5, 0, 'outB']], o: fadeIn(t0, 0.02) }));
    A('s2loupe', t, { s: [[7.3, 0], [7.65, 1, 'outB']], o: fadeIn(7.3, 0.05), x: [[7.65, 0], [8.8, -30, 'ioQ']], y: [[7.65, 0], [8.8, 15, 'ioQ']] });
    clip('s2bar', P(t, 7.95, 8.28, 'outC'));
    A('s2bar', t, { sy: [[8.85, 1], [9.13, 34, 'inQ']], blur: false });
    A('s2bartxt', t, { x: [[7.95, -260], [8.35, 0, 'outE']], o: [[7.95, 0], [8.05, 1], [8.85, 1], [8.95, 0]] });
    A('s2shots', t, { s: [[8.45, 1.7], [8.6, 1, 'outE']], o: fadeIn(8.45, 0.04) });
    A('s2note', t, { o: fadeIn(8.65, 0.2, 0.7) });
  });

  // ---------------- S3 GATEWAYS / KYC STACK  9.1 – 20.75 ----------------
  S.push((t) => {
    if (!E.scene('s3', t, 9.1, 20.75)) return;
    A('s3cam', t, {
      x: (u) => shake(u, 16.45, 16, 0.35) + shake(u, 17.4, 12, 0.3, 3) + shake(u, 18.42, 16, 0.35, 5),
      y: (u) => K(u, [[14.5, 0], [20.4, -30, 'ioQ']]) + shake(u, 16.45, 12, 0.35, 1) + shake(u, 18.42, 12, 0.35, 6),
      s: [[14.5, 1], [20.4, 1.05, 'ioQ']], sy: [[20.42, 1], [20.74, 0.015, 'inE']], blur: false,
    });
    const p = P(t, 9.1, 9.55, 'ioE');
    E.set('s3col', { left: E.lerp(0, 790, p) + 'px', width: E.lerp(1080, 290, p) + 'px' });
    type('s3vert', P(t, 9.5, 10.4));
    A('s3globe', t, { o: fadeIn(9.7, 0.3), r: (u) => (u - 9.7) * 12, blur: false });
    A('s3vol', t, { o: fadeIn(9.8, 0.3) });
    type('s3m', P(t, 9.12, 9.5));
    A('s3h1', t, { y: [[9.34, 100], [9.7, 0, 'outE']] });
    A('s3h2', t, { y: [[9.64, 100], [10.0, 0, 'outE']] });
    [10.78, 11.5, 12.32, 12.96].forEach((t0, i) => {
      const id = 's3g' + (i + 1);
      A(id, t, { x: [[t0, -900], [t0 + 0.34, 0, 'outE'], [14.35 + i * 0.04, 0], [14.68 + i * 0.04, -1150, 'inE']], o: fadeIn(t0, 0.03) });
      $(id).style.borderColor = t > 13.32 + i * 0.07 && t < 14.4 ? '#ED172B' : '';
      $(id).querySelector('em').textContent = t > 13.32 + i * 0.07 ? 'Pending' : 'Sign-up';
    });
    A('s3but', t, { y: [[14.6, 90], [14.9, 0, 'outE'], [15.95, 0], [16.18, -140, 'inC']], o: [[14.6, 0], [14.68, 1], [16.0, 1], [16.18, 0]] });
    A('s3kyc', t, { s: [[16.2, 1.8], [16.45, 1, 'outE']], o: fadeIn(16.2, 0.04) });
    draw('s3scrib', P(t, 16.45, 16.95, 'ioC'));
    A('s3st1', t, { s: [[16.6, 2.4], [16.74, 1, 'outE']], o: fadeIn(16.6, 0.03), r: -4 });
    A('s3appr', t, { x: [[17.1, -1100], [17.4, 0, 'outE']], o: fadeIn(17.1, 0.03) });
    A('s3st2', t, { s: [[17.55, 2.4], [17.69, 1, 'outE']], o: fadeIn(17.55, 0.03), r: 3 });
    A('s3chg', t, { y: [[18.12, 380], [18.42, 0, 'outE']], o: fadeIn(18.12, 0.03) });
    A('s3st3', t, { s: [[18.75, 2.4], [18.89, 1, 'outE']], o: fadeIn(18.75, 0.03), r: -4 });
    chars('s3int').forEach((c, i) => { const t0 = 19.3 + i * 0.03; A(c, t, { y: [[t0, 60], [t0 + 0.22, 0, 'outE']], o: fadeIn(t0, 0.06) }); });
    A('s3strike', t, { sx: [[19.75, 0], [20.0, 1, 'outE']], blur: false });
    A('s3st4', t, { s: [[20.05, 2.4], [20.19, 1, 'outE']], o: fadeIn(20.05, 0.03), r: 2 });
    A('s3note', t, { o: fadeIn(15.0, 0.4, 0.6) }); A('s3bar', t, { o: fadeIn(15.2, 0.4, 0.6) });
  });

  // ---------------- S4 SETUP / ETA  20.75 – 22.98 ----------------
  S.push((t) => {
    if (!E.scene('s4', t, 20.75, 22.98)) return;
    const fl = (u, a, b) => (u < a ? 0 : u > b ? 1 : E.rnd(Math.floor(u * 30) + 7) > 0.45 ? 1 : 0.15);
    const gl = t > 22.78 ? (E.rnd(Math.floor(t * 60)) * 2 - 1) * 70 : 0;
    A('s4cam', t, { o: fl(t, 20.75, 20.88), x: gl, s: [[20.75, 1.03], [22.8, 1, 'outQ']], blur: false });
    A('s4setup', t, { o: fl(t, 20.84, 21.1), x: (u) => (u < 21.1 ? (E.rnd(Math.floor(u * 30)) - 0.5) * 30 : 0), blur: false });
    A('s4g1', t, { y: [[20.84, -40], [22.95, 30, 'lin']], o: fadeIn(20.9, 0.2, 0.07) });
    A('s4g2', t, { y: [[20.84, 40], [22.95, -20, 'lin']], o: fadeIn(20.9, 0.2, 0.12) });
    type('s4m', P(t, 20.84, 22.3));
    A('s4cur', t, { o: Math.floor(t * 2.5) % 2 ? 1 : 0, blur: false });
    const pp = P(t, 21.0, 22.9, 'outQ');
    $('s4fill').style.width = (2.2 * pp).toFixed(2) + '%';
    $('s4pct').textContent = Math.round(2 * pp) + '%';
    const secs = 26639 + Math.max(0, Math.floor((t - 21) * 9000));
    const hh = Math.floor(secs / 3600), mm = Math.floor(secs / 60) % 60, ss = secs % 60;
    $('s4eta').textContent = [hh, mm, ss].map((v) => String(v).padStart(2, '0')).join(':');
    const ht = Math.max(0, t - 20.9);
    A('s4hg', t, { r: 180 * (Math.floor(ht) + E.ease.ioC(Math.min(1, (ht % 1) / 0.45))), blur: false });
    [21.4, 21.55, 21.7, 21.85].forEach((t0, i) => A('s4c' + (i + 1), t, { x: [[t0, -70], [t0 + 0.25, 0, 'outE']], o: fadeIn(t0, 0.12) }));
    A('s4still', t, { s: [[21.98, 1.6], [22.14, 1, 'outE']], o: fadeIn(21.98, 0.03) });
    A('s4wait', t, { y: [[22.12, 140], [22.36, 0, 'outE']], o: fadeIn(22.12, 0.04) });
  });

  // ---------------- S5 DIRECT UPI  22.98 – 29.62 ----------------
  S.push((t) => {
    if (!E.scene('s5', t, 22.98, 29.62)) return;
    A('s5cam', t, {
      x: (u) => K(u, [[29.35, 0], [29.62, 1500, 'inE']]) + shake(u, 24.15, 22, 0.45),
      y: (u) => shake(u, 24.15, 16, 0.45, 1), s: [[23.0, 1], [29.3, 1.04, 'ioQ']], mb: 1.2,
    });
    type('s5m', P(t, 23.0, 23.45)); A('s5m', t, { o: 0.7 });
    clip('s5direct', P(t, 23.72, 24.05, 'outC')); A('s5direct', t, { x: [[23.72, -50], [24.05, 0, 'outE']] });
    A('s5upi', t, { s: [[23.9, 2.6], [24.15, 1, 'outE']], o: fadeIn(23.9, 0.03) });
    A('s5glow', t, { o: [[23.0, 0.3], [24.15, 1.1, 'outC'], [25.2, 0.8]], blur: false });
    A('s5phone', t, { x: [[24.95, 760], [25.6, 0, 'outE']], o: fadeIn(24.95, 0.03) });
    const ry = K(t, [[24.95, -80], [25.6, -18, 'outE'], [29.3, -11, 'lin']]);
    $('s5phone').style.transform = `perspective(1800px) rotateY(${ry}deg) rotateZ(4deg)`;
    const sc = $('s5scan');
    if (t < 25.75) sc.style.opacity = 0; else { sc.style.opacity = 1; sc.style.top = (6 + 86 * (0.5 - 0.5 * Math.cos((t - 25.75) * 4.2))).toFixed(2) + '%'; }
    A('s5lbl', t, { o: fadeIn(27.15, 0.1, 0.6) });
    A('s5b1', t, { s: [[27.25, 0.4], [27.5, 1, 'outB']], o: fadeIn(27.25, 0.05) });
    A('s5thumb', t, { s: [[27.72, 0.4], [28.0, 1, 'outB']], r: [[27.72, -14], [28.05, -3, 'outB']], o: fadeIn(27.72, 0.05) });
    A('s5b2', t, { s: [[28.86, 0.4], [29.1, 1, 'outB']], o: fadeIn(28.86, 0.05) });
  });

  // ---------------- S6 RECEIVED? MATCHED? MANUALLY?!  29.5 – 35.6 ----------------
  S.push((t) => {
    if (!E.scene('s6', t, 29.5, 35.6)) return;
    A('s6cam', t, {
      x: (u) => K(u, [[29.5, -1500], [29.8, 0, 'outE']]) + shake(u, 34.45, 30, 0.5) + shake(u, 33.85, 18, 0.35, 4),
      y: (u) => shake(u, 34.45, 22, 0.5, 1) + shake(u, 33.85, 14, 0.35, 5), s: [[29.8, 1], [35.2, 1.05, 'ioQ']], mb: 1.2,
    });
    const r = K(t, [[35.18, 1500], [35.56, 0, 'inC']]);
    $('s6cam').style.clipPath = t > 35.18 ? `circle(${r.toFixed(1)}px at 540px 1200px)` : '';
    A('s6ledger', t, { y: (u) => -(u - 29.5) * 55, blur: false });
    type('s6m', P(t, 30.3, 30.95));
    A('s6rec', t, { x: [[30.75, -1200], [31.0, 0, 'outE']], o: fadeIn(30.75, 0.03) });
    A('s6mat', t, { x: [[31.52, 1200], [31.77, 0, 'outE']], o: fadeIn(31.52, 0.03) });
    A('s6q2', t, { y: [[31.95, -1100], [32.3, 0, 'outB']], r: (u) => K(u, [[31.95, -50], [32.35, 0, 'outB']]) + (u > 32.3 ? 6 * Math.sin((u - 32.3) * 9) * Math.exp(-(u - 32.3) * 2.2) : 0), o: fadeIn(31.95, 0.03) });
    A('s6burst', t, { s: [[33.55, 0], [33.85, 1, 'outB2']], r: (u) => (u - 33.55) * 7, o: fadeIn(33.55, 0.02), blur: false });
    A('s6q1', t, { y: [[33.62, -1300], [34.0, 0, 'outB']], r: (u) => K(u, [[33.62, 40], [34.05, 0, 'outB']]) + (u > 34 ? 5 * Math.sin((u - 34) * 8) * Math.exp(-(u - 34) * 2) : 0), o: fadeIn(33.62, 0.03) });
    type('s6m2', P(t, 33.3, 33.95)); A('s6m2', t, { o: fadeIn(33.3, 0.03) });
    A('s6man', t, { sx: [[34.3, 0.25], [34.46, 1.2, 'outE'], [34.72, 1, 'outB']], sy: [[34.3, 1.7], [34.46, 0.9, 'outE'], [34.72, 1, 'outB']], o: fadeIn(34.3, 0.03) });
    A('s6qe', t, { s: [[34.6, 0], [34.85, 1, 'outB2']], r: [[34.6, -40], [34.85, 0, 'outB']] });
    A('s6cur', t, { x: [[34.72, 260], [35.02, 0, 'outE']], y: [[34.72, 200], [35.02, 0, 'outE']], o: fadeIn(34.72, 0.05) });
    A('s6rip1', t, { s: [[35.05, 0.3], [35.4, 1.5, 'outQ']], o: [[35.05, 0], [35.06, 1], [35.4, 0]], blur: false });
    A('s6rip2', t, { s: [[35.1, 0.3], [35.48, 1.5, 'outQ']], o: [[35.1, 0], [35.11, 0.5], [35.48, 0]], blur: false });
  });

  // ---------------- S7 DESERVES SOMETHING BETTER  35.5 – 38.45 ----------------
  S.push((t) => {
    if (!E.scene('s7', t, 35.5, 38.45)) return;
    A('s7cam', t, { o: [[38.05, 1], [38.3, 0]], s: [[35.9, 1], [38.3, 1.04, 'ioQ']], blur: false });
    A('s7flare', t, { s: [[35.5, 0.2], [35.68, 1.7, 'outB'], [35.95, 1]], o: fadeIn(35.5, 0.04), y: [[38.05, 0], [38.4, -350, 'ioC']], x: [[38.05, 0], [38.4, 4, 'ioC']] });
    A('s7streak', t, { sx: [[35.6, 0], [36.05, 1, 'outE'], [38.05, 1], [38.4, 1.36, 'ioC']], r: [[38.05, 0], [38.4, -43.2, 'ioC']], y: [[38.05, 0], [38.4, -350, 'ioC']], x: [[38.05, 0], [38.4, 4, 'ioC']], mb: 0.4 });
    $('s7m').style.letterSpacing = E.lerp(1.1, 0.42, P(t, 35.98, 36.8, 'outE')).toFixed(3) + 'em';
    A('s7m', t, { o: fadeIn(35.98, 0.35, 0.85) });
    A('s7some', t, { y: [[37.0, 40], [37.4, 0, 'outE']], o: fadeIn(37.0, 0.2), bl: [[37.0, 14], [37.35, 0]] });
    A('s7better', t, { y: [[37.45, 190], [37.85, 0, 'outE']] });
    A('s7refl', t, { o: fadeIn(37.7, 0.3) });
    A('s7m2', t, { o: fadeIn(37.9, 0.3, 0.4) });
    A('s7glow', t, { o: [[35.6, 0], [36.2, 0.35], [37.5, 0.55]], blur: false });
  });

  // ---------------- S8 LOGO REVEAL  38.4 – 40.95 ----------------
  const sparks = [];
  S.push((t) => {
    if (!E.scene('s8', t, 38.4, 40.95)) return;
    if (!sparks.length) {
      const box = $('s8sparks');
      for (let i = 0; i < 22; i++) {
        const d = document.createElement('div'); d.className = 'spark'; d.style.left = '541px'; d.style.top = '849px';
        box.appendChild(d); sparks.push({ el: d, a: E.rnd(i + 3) * Math.PI * 2, v: 500 + E.rnd(i + 40) * 900, s: 0.5 + E.rnd(i + 80) });
      }
    }
    const HIT = 39.62;
    A('s8cam', t, {
      x: (u) => shake(u, HIT, 28, 0.6), y: (u) => shake(u, HIT, 22, 0.6, 1),
      s: [[38.4, 1], [40.62, 1.07, 'lin'], [40.95, 2.3, 'inC']], o: [[40.7, 1], [40.95, 0]], blur: false,
    });
    A('s8streak', t, { r: -43.2, sx: [[38.4, 0.734], [38.8, 1, 'outC']], o: [[38.4, 1], [39.3, 1], [39.6, 0]], blur: false });
    A('s8flare', t, { s: [[38.4, 1], [39.55, 1.6], [HIT, 3], [39.9, 0, 'outC']], o: [[39.6, 1], [39.9, 0]], blur: false });
    $('s8intro').style.letterSpacing = E.lerp(1.2, 0.5, P(t, 38.96, 39.6, 'outE')).toFixed(3) + 'em';
    A('s8intro', t, { o: fadeIn(38.96, 0.3, 0.85) });
    const cr = E.lerp(0, 75, P(t, 38.5, 39.25, 'outC'));
    $('s8slash').style.clipPath = `circle(${cr.toFixed(2)}% at 50.5% 53.8%)`;
    A('s8p', t, { x: [[38.98, -440], [39.55, 0, 'outE']], y: [[38.98, 410], [39.55, 0, 'outE']], o: fadeIn(38.98, 0.06) });
    A('s8a', t, { x: [[39.02, 440], [39.58, 0, 'outE']], y: [[39.02, -410], [39.58, 0, 'outE']], o: fadeIn(39.02, 0.06) });
    A('s8tri', t, { s: [[HIT, 0], [HIT + 0.25, 1, 'outB2']], o: fadeIn(HIT, 0.02) });
    A('s8echo', t, { s: [[HIT, 1], [40.3, 1.45, 'outC']], o: [[HIT - 0.01, 0], [HIT, 0.5], [40.3, 0]], blur: false });
    A('s8word', t, { y: [[39.66, 200], [40.05, 0, 'outE']] });
    A('s8corners', t, { s: [[39.86, 1.25], [40.12, 1, 'outE']], o: fadeIn(39.86, 0.04), blur: false });
    type('s8sub', P(t, 40.15, 40.6));
    A('s8rays', t, { o: [[38.4, 0.3], [HIT, 0.5], [HIT + 0.05, 1.3], [40.6, 0.8]], r: (u) => (u - 38.4) * 5, s: [[HIT, 1], [40.4, 1.08, 'outC']], blur: false });
    A('s8glow', t, { o: [[38.4, 0.5], [HIT, 0.8], [HIT + 0.05, 1.25], [40.6, 1]], s: [[HIT, 1.2], [40.3, 1, 'outC']], blur: false });
    for (const sp of sparks) {
      const u = t - HIT;
      if (u < 0 || u > 0.9) { sp.el.style.opacity = 0; continue; }
      const d = (q) => sp.v * q * (1 - q * 0.55);
      A(sp.el, t, { x: (w) => Math.cos(sp.a) * d(Math.max(0, w - HIT)), y: (w) => Math.sin(sp.a) * d(Math.max(0, w - HIT)) + 260 * Math.pow(Math.max(0, w - HIT), 2), s: sp.s, o: 1 - u / 0.9, mb: 0.6 });
    }
  });
})();
