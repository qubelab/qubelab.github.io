/* QUBE World: the background music, played live by the browser (nothing to download).
   One chord progression runs through all five worlds; each world has its own tune and
   instruments, and a change of world waits for the next bar. Silent until start(). */
window.QubeMusic = (() => {
  const S16 = 60 / 112 / 4;                                   // 112 beats a minute
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  const LETTER = {C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11};
  const note = s => 12 * (+s.slice(-1) + 1) + LETTER[s[0]];
  const CHORDS = [[57, 60, 64, 69], [53, 57, 60, 65], [55, 60, 64, 67], [55, 59, 62, 67]];   // Am F C G
  const ROOTS = [45, 41, 48, 43];
  // eight eighth-notes a bar, eight bars; '-' holds, '.' rests
  const tune = s => s.split('|').map(bar => bar.trim().split(/\s+/));
  const WORLDS = [
    {lead: 'p25', vol: .085, drums: 1, arp: .030, tune: tune('A4 . C5 E5 - D5 C5 . | A4 . C5 F5 - E5 C5 . | G4 . C5 E5 - D5 E5 . | D5 - B4 - G4 - . . | A4 . C5 E5 - G5 E5 . | F5 . E5 C5 - A4 C5 . | E5 . D5 C5 - E5 G5 . | G5 - D5 - B4 - . .')},
    {lead: 'p50', vol: .075, drums: 0, arp: .038, tune: tune('E5 - - - C5 - A4 - | C5 - - - F5 - A5 - | G5 - - - E5 - C5 - | D5 - - - G5 - - - | A5 - - - E5 - C5 - | F5 - - - A5 - C6 - | G5 - - - C6 - G5 - | B5 - A5 - G5 - D5 -')},
    {lead: 'p12', vol: .095, drums: 2, arp: .026, tune: tune('A4 C5 . E5 . C5 A4 . | C5 F5 . A5 . F5 C5 . | E5 G5 . C6 . G5 E5 . | D5 G5 . B5 . G5 D5 . | E5 . A5 . E5 C5 . A4 | F5 . C5 . A4 C5 . F5 | G5 . E5 . C5 E5 . G5 | B5 . G5 . D5 B4 . .')},
    {lead: 'p50', vol: .07, drums: 1, arp: .03, tune: tune('A4 C5 E5 A4 C5 E5 A5 - | F4 A4 C5 F4 A4 C5 F5 - | G4 C5 E5 G4 C5 E5 G5 - | G4 B4 D5 G4 B4 D5 G5 - | A5 - E5 C5 - E5 A5 G5 | F5 - C5 A4 - C5 F5 E5 | E5 - G5 C6 - G5 E5 - | D5 - G5 B5 - G5 D5 -')},   // notes in threes, like codons
    {lead: 'p25', vol: .095, drums: 3, arp: .034, tune: tune('E5 - A5 G5 E5 - C5 D5 | F5 - A5 G5 F5 - C5 - | E5 - G5 A5 C6 - G5 E5 | D5 - G5 - B5 - A5 G5 | C6 - B5 A5 E5 - A5 - | A5 - C6 - A5 G5 F5 - | G5 - C6 - E6 - C6 - | D6 - B5 - G5 A5 B5 -')}
  ];

  // A player bound to one audio context, so that it can also be rendered offline.
  const player = (ctx, out) => {
    const pulse = duty => {
      const n = 32, re = new Float32Array(n), im = new Float32Array(n);
      for (let k = 1; k < n; k++) re[k] = 2 / (Math.PI * k) * Math.sin(Math.PI * k * duty);
      return ctx.createPeriodicWave(re, im, {disableNormalization: true});
    };
    const waves = {p12: pulse(.125), p25: pulse(.25), p50: pulse(.5)};
    const noise = ctx.createBuffer(1, ctx.sampleRate * .2, ctx.sampleRate), nd = noise.getChannelData(0);
    for (let i = 0, v = 0; i < nd.length; i++) { if (i % 4 === 0) v = Math.random() * 2 - 1; nd[i] = v; }

    const tone = (wave, freq, t, len, vol, slide, decay) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      waves[wave] ? o.setPeriodicWave(waves[wave]) : (o.type = wave);
      o.frequency.setValueAtTime(freq, t);
      if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + len);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol, t + .006);
      g.gain.setTargetAtTime(vol * .35, t + .006, decay || .3);
      g.gain.setTargetAtTime(0, t + Math.max(.01, len - .02), .008);
      o.connect(g).connect(out);
      o.start(t); o.stop(t + len + .06);
    };
    const hit = (t, vol, len, cut) => {
      const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = noise; f.type = 'highpass'; f.frequency.value = cut;
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(.0005, t + len);
      s.connect(f).connect(g).connect(out);
      s.start(t); s.stop(t + len);
    };
    // one sixteenth-note of music
    const step = (n, world, t) => {
      const w = WORLDS[world], bar = Math.floor(n / 16) % 8, s = n % 16, c = bar % 4, chord = CHORDS[c];
      if (w.drums === 1 ? s % 2 === 0 : true) tone('p12', hz(chord[[0, 1, 2, 3, 2, 1, 2, 3][(w.drums === 1 ? s / 2 : s) % 8]] + 12), t, S16 * .9, w.arp, 0, .07);
      if (w.drums ? s % 2 === 0 : s % 8 === 0) {
        const up = w.drums && [2, 5, 7].includes(s / 2) ? 12 : 0;
        if (w.drums !== 2 || [0, 6, 8, 14].includes(s)) tone('triangle', hz(ROOTS[c] + up), t, S16 * (w.drums ? 1.7 : 7.6), .2, 0, 1);
      }
      if (s % 2 === 0) {
        const line = w.tune[bar], i = s / 2, k = line[i];
        if (k !== '.' && k !== '-') {
          let j = i + 1;
          while (j < 8 && line[j] === '-') j++;
          const len = (j - i) * S16 * 2 * .94, f = hz(note(k));
          tone(w.lead, f, t, len, w.vol, 0, .4);
          tone(w.lead, f, t + S16 * 3, len, w.vol * .25, 0, .3);      // a quiet echo
        }
      }
      const kick = w.drums === 3 ? s % 8 === 0 || s === 10 : w.drums === 2 ? s === 0 || s === 10 : w.drums === 1 && s % 8 === 0;
      if (kick) tone('sine', 150, t, .12, .32, 45, .05);
      if (w.drums && (w.drums === 2 ? s === 8 : s % 8 === 4)) hit(t, .085, .11, 1200);
      if (w.drums ? s % 2 === 0 : s % 8 === 4) hit(t, s % 4 === 2 ? .035 : .018, .04, 6500);
    };
    return {tone, step};
  };

  let ctx, gain, play, timer = 0, n = 0, at = 0, want = 0, world = 0, on = false;
  const ahead = () => {
    if (at < ctx.currentTime) at = ctx.currentTime + .05;       // after a stall, carry on from now
    while (at < ctx.currentTime + .25) {
      if (n % 16 === 0) world = want;
      play.step(n++, world, at);
      at += S16;
    }
  };
  const start = () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!ctx) {
      ctx = new AC();
      gain = ctx.createGain();
      gain.gain.value = 0;
      const limit = ctx.createDynamicsCompressor();
      limit.threshold.value = -12; limit.ratio.value = 8;
      gain.connect(limit).connect(ctx.destination);
      play = player(ctx, gain);
    }
    on = true;
    ctx.resume().catch(() => {});
    gain.gain.cancelScheduledValues(ctx.currentTime);
    gain.gain.setTargetAtTime(.8, ctx.currentTime, .12);
    clearInterval(timer);
    at = 0;
    ahead();
    timer = setInterval(ahead, 60);
  };
  const stop = () => {
    if (!on) return;
    on = false;
    clearInterval(timer);
    gain.gain.cancelScheduledValues(ctx.currentTime);
    gain.gain.setTargetAtTime(0, ctx.currentTime, .06);
    setTimeout(() => { if (!on) ctx.suspend().catch(() => {}); }, 450);
  };
  const sfx = f => (...a) => { if (on && ctx.state === 'running') f(ctx.currentTime, ...a); };
  const chordNow = () => CHORDS[Math.floor(Math.max(0, n - 1) / 16) % 4];
  return {
    start, stop, player, S16,
    world: i => { want = i; },
    jump: sfx(t => play.tone('p50', 220, t, .16, .05, 560)),
    collect: sfx((t, k) => { const c = chordNow(); play.tone('p25', hz(c[k % 4] + 24), t, .06, .07); play.tone('p25', hz(c[(k + 1) % 4] + (k % 4 === 3 ? 36 : 24)), t + .06, .16, .07); }),
    stomp: sfx(t => { play.tone('p50', 180, t, .12, .09, 520); play.tone('p25', 780, t + .07, .08, .05); }),
    hurt: sfx(t => { play.tone('p50', 420, t, .28, .1, 90); play.tone('p12', 300, t + .05, .25, .07, 70); }),
    lost: sfx(t => [3, 2, 1, 0].forEach(i => play.tone('p50', hz(chordNow()[i]), t + .3 + (3 - i) * .16, i ? .15 : .6, .09))),
    unlock: sfx(t => [0, 1, 2, 3].forEach(i => play.tone('p25', hz(chordNow()[i] + 24), t + i * .08, i === 3 ? .5 : .08, .08)))
  };
})();
