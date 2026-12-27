/* QUBE World: the hero laboratory scene, animated live in SVG.
   Illustrative only — the traces on the screen are drawn, not measured.
   Everything is drawn on whole scene pixels (the viewBox is 576 x 396), so the
   art never lands between pixels. With JavaScript off the SVG stands still and
   still reads as a laboratory, which is the fallback. */
(() => {
  const el = id => document.getElementById(id);
  const scene = document.querySelector('.game-scene');
  const lewis = el('labLewis');
  const button = el('labAnimationToggle');
  if (!scene || !lewis || !button) return;

  const torso = el('labTorso'), legL = el('labLegL'), legR = el('labLegR');
  const trace = el('labTrace'), bars = el('labBars'), lines = el('labFieldLines');
  const flux = el('labFlux'), glowL = el('labCoilGlowL'), glowR = el('labCoilGlowR');
  const cell = el('labCell'), photons = el('labPhotons'), sample = el('labSampleGlow');
  const lampA = el('labLampA'), lampB = el('labLampB');
  const stars = [...el('labStars').children];
  const caption = el('labCaption'), stageOut = el('labStage');
  const fieldOut = el('labField'), coordOut = el('labCoordinates');

  // Stations are x positions of the sprite group: the magnet, the microscope, the screen.
  const MAGNET = 182, SCOPE = 363, SCREEN = 140, HOME = 122;
  // Each stage: [ends at, walks to, caption, readout, kind of trace]
  const SPEED = 110;                       // scene pixels a second
  const plan = [
    {to: MAGNET, cap: 'MAGNETIC FIELD ON',       read: 'FIELD: ACTIVE',  trace: 'modulated', hold: 4.0},
    {to: SCOPE,  cap: 'SENSING IN A LIVING CELL', read: 'OPTICS: ACTIVE', trace: 'photons',   hold: 2.6},
    {to: SCREEN, cap: 'SPIN DYNAMICS SIMULATED',  read: 'MODEL: RUNNING', trace: 'decay',     hold: 1.8},
    {to: MAGNET, cap: 'RESULT RECORDED',          read: 'DATA: READY',    trace: 'bars',      hold: 3.2}
  ];
  // Walk from the previous station, then stand for `hold`.
  // The first stage starts where the last one ends, so the loop closes without a jump.
  let from = plan[plan.length - 1].to, t0 = 0;
  for (const st of plan) {
    st.start = t0;
    st.walk = Math.abs(st.to - from) / SPEED;
    st.from = from;
    t0 += st.walk + st.hold;
    from = st.to;
  }
  const LOOP = t0;                                  // about 16 seconds

  const pix = v => Math.round(v);                   // keep to whole scene pixels
  const lerp = (a, b, u) => a + (b - a) * u;
  const ease = u => u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);

  // --- the screen in the corner ----------------------------------------------
  const SX = 79, SW = 70, SY = 217;                 // left, width, centre line
  const traceFor = (kind, t) => {
    const pts = [];
    for (let i = 0; i <= 34; i++) {
      const x = SX + i * SW / 34, p = i / 34, s = t * 2 + p * 7;
      let y;
      if (kind === 'modulated')   y = SY - 12 * Math.sin(s) * (0.78 + 0.22 * Math.sin(t * 1.3));
      else if (kind === 'photons') y = SY - (((i * 7 + Math.floor(t * 6)) % 11) < 2 ? 15 : 0) - 2 * Math.sin(s * 3);
      else                         y = SY - 16 * Math.exp(-p * 2.4) * Math.sin(s * 1.9);
      pts.push(pix(x) + ',' + pix(y));
    }
    return pts.join(' ');
  };

  // --- state ------------------------------------------------------------------
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !reduce.matches, inView = true, t = 0, clock = 0, last = 0, raf = 0, shown = -1;

  const draw = () => {
    // which stage, and where Lewis is inside it
    let i = 0;
    while (i < plan.length - 1 && t >= plan[i].start + plan[i].walk + plan[i].hold) i++;
    const st = plan[i], local = t - st.start;
    const walking = local < st.walk && st.walk > 0;
    const x = walking ? lerp(st.from, st.to, ease(local / st.walk)) : st.to;
    const dx = pix(x) - HOME;

    // legs: a step every 0.22 s while walking — the lifted leg swings forward,
    // the planted one trails — otherwise a slow idle breath
    let bob = 0, lift = [0, 0], swing = [0, 0];
    if (walking) {
      const phase = (local / 0.22) % 1, dir = Math.sign(st.to - st.from);
      lift = phase < 0.5 ? [-2, 0] : [0, -2];
      swing = phase < 0.5 ? [2 * dir, -dir] : [-dir, 2 * dir];
      bob = (phase % 0.5) < 0.25 ? -1 : 0;
    } else {
      bob = Math.sin(t * 1.6) > 0.6 ? -1 : 0;
    }
    torso.setAttribute('transform', `translate(${dx},${bob})`);
    legL.setAttribute('transform', `translate(${dx + swing[0]},${bob + lift[0]})`);
    legR.setAttribute('transform', `translate(${dx + swing[1]},${bob + lift[1]})`);

    // the field between the coils, the cell under the objective, the screen
    const pulse = 0.5 + 0.5 * Math.sin(t * 4.2);
    const magnet = st.trace === 'modulated', optics = st.trace === 'photons';
    lines.setAttribute('opacity', (magnet ? 0.45 + 0.55 * pulse : 0).toFixed(2));
    flux.setAttribute('stroke-dashoffset', pix(-t * 26));
    glowL.setAttribute('opacity', (magnet ? 0.10 + 0.20 * pulse : 0).toFixed(2));
    glowR.setAttribute('opacity', (magnet ? 0.10 + 0.20 * pulse : 0).toFixed(2));
    sample.setAttribute('opacity', (magnet ? 0.12 + 0.33 * pulse : 0).toFixed(2));
    cell.style.filter = optics ? `drop-shadow(0 0 ${(3 + 3 * pulse).toFixed(1)}px #8fe4c9)` : 'none';
    photons.setAttribute('opacity', (optics ? 0.35 + 0.65 * pulse : 0).toFixed(2));
    photons.setAttribute('transform', optics ? `translate(0,${-pix((t * 7) % 7)})` : '');
    bars.setAttribute('opacity', st.trace === 'bars' ? 1 : 0);
    trace.setAttribute('opacity', st.trace === 'bars' ? 0 : 1);
    if (st.trace !== 'bars') trace.setAttribute('points', traceFor(st.trace, t));
    else [...bars.children].forEach((b, k) => b.setAttribute('opacity', k === Math.floor(t * 3) % 5 ? 0.55 : 1));

    // lamps and stars
    lampA.setAttribute('opacity', (0.82 + 0.18 * Math.sin(clock * 1.1)).toFixed(2));
    lampB.setAttribute('opacity', (0.82 + 0.18 * Math.sin(clock * 1.1 + 2)).toFixed(2));
    stars.forEach((s, k) => s.setAttribute('opacity', (0.35 + 0.45 * (1 + Math.sin(clock * 1.7 + k * 1.9)) / 2).toFixed(2)));

    // the readouts
    if (i !== shown) {
      shown = i;
      stageOut.textContent = `STAGE 0${i + 1}/0${plan.length}`;
      caption.textContent = st.cap;
      fieldOut.textContent = st.read;
    }
    coordOut.textContent = `X:${String(pix(x)).padStart(3, '0')} Y:286`;
  };

  const frame = now => {
    raf = 0;
    if (last) {
      const dt = Math.min(0.1, (now - last) / 1000);
      t = (t + dt) % LOOP;
      clock += dt;                                 // never wraps: lamps and stars
    }
    last = now;
    draw();
    if (playing && inView && !document.hidden) raf = requestAnimationFrame(frame);
  };
  const run = () => {
    if (raf || !playing || !inView || document.hidden) return;
    last = 0;
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };
  const sync = () => {
    button.textContent = playing ? 'Ⅱ PAUSE' : '▶ PLAY';
    button.setAttribute('aria-label', playing ? 'Pause the laboratory animation' : 'Play the laboratory animation');
  };

  button.hidden = false;
  button.addEventListener('click', () => {
    playing = !playing;
    sync();
    playing ? run() : stop();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(e => {
      inView = e[0].isIntersecting;
      inView ? run() : stop();
    }, {threshold: 0.15}).observe(scene);
  }
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : run());
  reduce.addEventListener?.('change', e => {
    playing = !e.matches;
    sync();
    playing ? run() : stop();
  });

  draw();
  sync();
  run();
})();
