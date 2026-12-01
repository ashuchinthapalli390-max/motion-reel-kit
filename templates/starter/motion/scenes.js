// Starter timeline. All times are absolute seconds on the voiceover. One push() per scene.
// API (kit/engine/engine.js): E.A(id,t,{x,y,s,sx,sy,r,o,bl,blur,mb}) — values are numbers, functions of t,
// or keyframes [[t,v,'ease'],...]. Helpers: E.K E.P E.clip E.draw E.type E.chars E.shake E.scene E.W() E.H().
(function () {
  const { A, K, P, clip, type, shake, $ } = E;
  const S = E.SCENES, W = E.W(), H = E.H();
  const fi = (t0, d = 0.08, v = 1) => [[t0, 0], [t0 + d, v, 'lin']];
  const slam = (t0, from = 1.7, d = 0.17) => [[t0, from], [t0 + d, 1, 'outE']];

  // S1 headline 0.0–3.2
  S.push((t) => {
    if (!E.scene('s1', t, 0, 3.2)) return;
    A('s1cam', t, { x: (u) => K(u, [[2.95, 0], [3.2, -W * 1.4, 'inE']]) + shake(u, 0.9, 20, 0.5), s: [[0, 1.05], [2.9, 1, 'outQ']], mb: 1.2 });
    A('s1flare', t, { s: [[0, 0.2], [0.3, 1.5, 'outB'], [0.7, 1]], o: fi(0, 0.1), blur: false });
    A('s1streak', t, { sx: [[0.05, 0], [0.6, 1, 'outE']], blur: false });
    type('s1k', P(t, 0.2, 0.6));
    A('s1a', t, { x: [[0.3, -W], [0.65, 0, 'outE']], o: fi(0.3, 0.03) });
    A('s1b', t, { s: slam(0.75), o: fi(0.75, 0.03) });
  });

  // S2 product screens 3.0–6.6
  S.push((t) => {
    if (!E.scene('s2', t, 3.0, 6.6)) return;
    A('s2cam', t, { x: (u) => K(u, [[3.0, W * 1.4], [3.28, 0, 'outE'], [6.35, 0], [6.6, -W * 1.4, 'inE']]), s: [[3.3, 1], [6.3, 1.04, 'ioQ']], mb: 1.2 });
    A('s2t', t, { y: [[3.2, 240], [3.5, 0, 'outE']] });
    A('s2br', t, { y: [[3.3, H * 0.5], [3.75, 0, 'outE']], o: fi(3.3, 0.03) });
    const z = K(t, [[4.4, 1], [5.4, 1.6, 'ioC']]);
    $('s2img').style.transform = `translate(${K(t, [[4.4, 0], [5.4, -260, 'ioC']])}px,${K(t, [[4.4, 0], [5.4, -120, 'ioC']])}px) scale(${z})`;
    A('s2ph', t, { y: [[3.6, H * 0.6], [4.1, 0, 'outE']], r: [[3.6, 12], [4.1, 3, 'outE']], o: fi(3.6, 0.03) });
    const br = $('s2br'); const tx = br.offsetLeft + br.offsetWidth * 0.55, ty = br.offsetTop + br.offsetHeight * 0.6;
    A('s2cur', t, { x: [[4.2, tx + 300], [4.55, tx, 'outE']], y: [[4.2, ty + 250], [4.55, ty, 'outE']], o: [[4.2, 0], [4.25, 1], [5.6, 1], [5.8, 0]], mb: 0.5 });
  });

  // S3 three reasons 6.4–9.6
  S.push((t) => {
    if (!E.scene('s3', t, 6.4, 9.6)) return;
    A('s3cam', t, { x: (u) => K(u, [[6.4, W * 1.4], [6.66, 0, 'outE']]) + shake(u, 6.9, 10, 0.3) + shake(u, 7.5, 10, 0.3, 2) + shake(u, 8.1, 10, 0.3, 4), o: [[9.35, 1], [9.6, 0]], mb: 1.2 });
    A('s3t', t, { y: [[6.5, 120], [6.8, 0, 'outE']], o: fi(6.5, 0.1) });
    ['s3c1', 's3c2', 's3c3'].forEach((id, i) => A(id, t, { y: [[6.7 + i * 0.6, H * 0.4], [7.0 + i * 0.6, 0, 'outE']], s: [[6.95 + i * 0.6, 1.06], [7.15 + i * 0.6, 1, 'outB']], o: fi(6.7 + i * 0.6, 0.03) }));
  });

  // S4 logo + end card 9.4–12.5
  S.push((t) => {
    if (!E.scene('s4', t, 9.4, 12.6)) return;
    A('s4cam', t, { x: (u) => shake(u, 9.6, 24, 0.6), y: (u) => shake(u, 9.6, 18, 0.6, 1), s: [[9.4, 1.1], [10.4, 1, 'outE']], o: [[9.4, 0], [9.5, 1]], blur: false });
    A('s4logo', t, { s: [[9.6, 0.7], [10.0, 1, 'outE']], o: fi(9.6, 0.15), bl: [[9.6, 18], [9.95, 0]] });
    A('s4glow', t, { o: [[9.4, 0.3], [9.62, 1.2], [10.4, 0.85]], blur: false });
    clip('s4tag', P(t, 10.3, 10.65, 'outC'));
    A('s4h', t, { y: [[10.8, 60], [11.1, 0, 'outE']], o: fi(10.8, 0.15) });
  });

  // global flash on the logo hit + fade out
  S.push((t) => {
    const fl = t >= 9.6 && t < 9.9 ? 0.85 * Math.pow(1 - (t - 9.6) / 0.3, 2) : 0;
    E.set('fxFlash', { opacity: fl, visibility: fl > 0.001 ? 'visible' : 'hidden' });
    const bk = K(t, [[12.0, 0], [12.5, 1, 'ioQ']]);
    E.set('fxBlack', { opacity: bk, visibility: bk > 0.001 ? 'visible' : 'hidden' });
  });
})();
