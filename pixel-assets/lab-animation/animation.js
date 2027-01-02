/* QUBE World: the hero scene. Lewis walks through five worlds (the lab, the night sky,
   a living cell, proteins, the world of spins); visitors can make him jump and collect spins.
   Illustrative only: nothing here is a simulation or measured data.
   Drawn on a canvas in scene pixels (576 x 396) over the original SVG laboratory, which
   stays as the picture when JavaScript is off and is reused here as the first world. */
(() => {
  const el = id => document.getElementById(id);
  const scene = document.querySelector('.game-scene'), svg = scene?.querySelector('svg');
  const pauseBtn = el('labAnimationToggle'), jumpBtn = el('labJump'), musicBtn = el('labMusic');
  if (!svg || !pauseBtn || !jumpBtn || !musicBtn) return;
  const caption = el('labCaption'), stageOut = el('labStage'), countOut = el('labCount'), hint = el('labHint'), heartsOut = el('labHearts');
  const unlocked = document.querySelector('.float-label'), film = el('academyFilm'), music = window.QubeMusic;

  const W = 576, H = 396, K = 2, FLOOR = 286, LX = 158, SPEED = 82, GOAL = 20;
  const canvas = document.createElement('canvas');
  canvas.width = W * K; canvas.height = H * K;
  canvas.setAttribute('aria-hidden', 'true');
  let g = canvas.getContext('2d');
  g.imageSmoothingEnabled = false;
  const MINT = '#8ef5d3', VIOLET = '#c8b6ff', GOLD = '#ffdc91', PINK = '#efabc5', CYAN = '#91fff1';
  const PIXEL = getComputedStyle(document.documentElement).getPropertyValue('--pixel') || 'monospace';

  // --- drawing tools -------------------------------------------------------------
  const r = Math.round;
  const box = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(r(x), r(y), w, h); };
  const faded = (a, f) => { const o = g.globalAlpha; g.globalAlpha = o * a; f(); g.globalAlpha = o; };
  const rnd = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
  const mod = (a, b) => ((a % b) + b) % b;
  const line = (x0, y0, x1, y1, s, c) => {
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) / s));
    for (let i = 0; i <= n; i++) box(x0 + (x1 - x0) * i / n - s / 2, y0 + (y1 - y0) * i / n - s / 2, s, s, c);
  };
  const ring = (x, y, rx, ry, s, c, gap) => {
    const n = Math.ceil(2 * Math.PI * Math.max(rx, ry) / s);
    for (let i = 0; i < n; i++) if (!gap || i % gap) box(x + rx * Math.cos(i / n * 2 * Math.PI) - s / 2, y + ry * Math.sin(i / n * 2 * Math.PI) - s / 2, s, s, c);
  };
  const disc = (x, y, rx, ry, s, c) => {                         // a filled ellipse in pixel rows
    for (let j = -ry; j < ry; j += s) { const h = r(rx * Math.sqrt(1 - ((j + s / 2) / ry) ** 2) / s) * s; box(x - h, y + j, 2 * h, s, c); }
  };
  const art = (rows, x, y, s, pal, flip) => rows.forEach((row, j) => [...row].forEach((k, i) => {
    if (pal[k]) box(x + (flip ? row.length - 1 - i : i) * s, y + j * s, s, s, pal[k]);
  }));
  // repeat something every `step` pixels on a layer that moves at `rate` of the walking speed
  const layer = (ox, rate, step, f) => {
    const shift = -ox * rate, a = Math.floor(shift / step) - 2, b = a + Math.ceil(W / step) + 4;
    for (let i = a; i <= b; i++) f(r(i * step - shift), i);
  };
  const sky = bands => bands.forEach(([y, h, c]) => box(0, y, W, h, c));
  const twinkle = (ox, n, t) => layer(ox, .06, 72, (x, i) => {
    for (let k = 0; k < n; k++) faded(.3 + .6 * Math.abs(Math.sin(t * 1.1 + i * 2 + k * 1.7)), () => box(x + rnd(i * 9 + k) * 70, 10 + rnd(i * 5 + k * 3) * 190, 3, 3, k % 2 ? '#f1dbb7' : '#cdf4ee'));
  });

  // --- world 1: the laboratory (the SVG, with its live parts drawn on top) ---------
  let lab = null;
  {
    const copy = svg.cloneNode(true);
    copy.querySelectorAll('#labLewis,#labTrace,#labBars,#labPhotons,#labFieldLines').forEach(n => n.remove());
    copy.setAttribute('width', W * K); copy.setAttribute('height', H * K);
    const im = new Image();
    im.onload = () => { lab = im; draw(); };
    im.src = 'data:image/svg+xml,' + encodeURIComponent(new XMLSerializer().serializeToString(copy));
  }
  const drawLab = (ox, t) => {
    if (lab) g.drawImage(lab, ox, 0, W, H);
    const pulse = .5 + .5 * Math.sin(t * 4.2);
    let py = 0;
    for (let i = 0; i < 24; i++) {                                // the screen: a decaying oscillation, redrawn
      const u = i / 23, y = 217 - 16 * Math.exp(-u * 2.2) * Math.cos(u * 15);
      if (u <= mod(t * .5, 1.25)) line(ox + 80 + u * 68, i ? py : y, ox + 80 + u * 68, y, 3, CYAN);
      py = y;
    }
    faded(.45 + .55 * pulse, () => { for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) box(ox + 259 + mod(i * 9 + t * 22, 58), 223 + j * 10, 5, 2, '#ffe3a3'); });
    faded(.15 + .35 * pulse, () => { box(ox + 268, 224, 40, 31, '#eafff8'); box(ox + 248, 216, 9, 46, '#ffe3a3'); box(ox + 319, 216, 9, 46, '#ffe3a3'); });
    for (let i = 0; i < 4; i++) { const u = mod(t * .6 + i / 4, 1); faded(1 - u, () => box(ox + 458 + i * 5, 246 - u * 34, 3, 3, '#d8fff2')); }
  };

  // --- world 2: a night sky, the Earth's field and a migrating robin ---------------
  const ROBIN = ['...........bbb.', '..........bbkby', 'bb.....bbbboob.', '.bbbbbbbbboooo.', '..bbbbbbbbooo..', '....wwwwwwoo...', '......wwww.....'];
  const RPAL = {b: '#8a6a52', k: '#16182e', y: '#f2c879', o: '#f08a4b', w: '#e9e1d6'};
  const drawSky = (ox, t) => {
    sky([[0, 60, '#131a45'], [60, 50, '#1b2157'], [110, 50, '#2a2a6b'], [160, 46, '#43357c'], [206, 40, '#67438a'], [246, 60, '#8d5594']]);
    twinkle(ox, 4, t);
    disc(430 + ox * .05, 72, 36, 36, 4, '#f5d4ee'); box(440 + ox * .05, 56, 12, 8, '#deafdc'); box(416 + ox * .05, 80, 16, 8, '#deafdc'); box(436 + ox * .05, 88, 8, 4, '#deafdc');
    layer(ox, .25, 150, (x, i) => { const h = 60 + rnd(i) * 50; for (let j = 0; j < h; j += 8) box(x + 75 - (j + 8) * 1.1, 282 - h + j, r((j + 8) * 2.2), 8, j < 16 && h > 85 ? '#8f86c4' : '#3a3470'); });
    // field lines: long arcs from one horizon to the other, with a pulse travelling along them
    for (let k = 0; k < 4; k++) for (let i = 0; i <= 60; i++) {
      const u = i / 60, glow = mod(u * 3 - t * .45 + k * .3, 1);
      faded(.25 + .75 * glow ** 3, () => box(-70 + u * 716, 292 - (70 + k * 62) * Math.sin(Math.PI * u) ** .8, 4, 3, glow > .8 ? '#e8fff8' : MINT));
    }
    layer(ox, .6, 46, (x, i) => { if (rnd(i * 3) < .25) return; const h = 46 + rnd(i) * 40; box(x + 20, 270, 6, 16, '#1f1a3e'); for (let j = 0; j < h; j += 7) box(x + 23 - 4 - (j % 21) * .5 - j * .2, 276 - h + j, r(8 + (j % 21) + j * .4), 7, '#211f4b'); });
    box(0, 280, W, 116, '#1a2c3d'); box(0, 280, W, 8, '#3f8f78'); box(0, 288, W, 6, '#2a6459');
    layer(ox, 1, 32, (x, i) => {
      box(x + rnd(i) * 20, 274, 3, 7, '#57b391'); box(x + rnd(i) * 20 + 5, 277, 3, 4, '#57b391');
      if (i % 3 === 0) { box(x + 8, 270, 2, 10, '#57b391'); box(x + 5, 265, 8, 6, [PINK, GOLD, VIOLET][mod(i / 3, 3)]); }
      box(x + rnd(i + 4) * 24, 306 + rnd(i) * 70, 8, 5, '#24405a');
    });
    const bx = 330 + 46 * Math.sin(t * .7), by = 128 + 20 * Math.sin(t * 1.3), up = mod(t * 5, 1) < .5;
    box(bx + 20, by + (up ? -16 : 12), 16, 20, '#6a4e3e'); box(bx + (up ? 14 : 16), by + (up ? -20 : 30), 14, 8, '#6a4e3e');
    art(ROBIN, bx, by, 4, RPAL);
    box(bx + 20, by + 12, 16, 6, '#6a4e3e');
  };

  // --- world 3: inside a living cell -------------------------------------------------
  const drawCell = (ox, t) => {
    sky([[0, 70, '#0d2a44'], [70, 80, '#10344c'], [150, 80, '#134050'], [230, 60, '#184c54']]);
    const nx = 330 + ox * .18;                                    // the nucleus, far away
    disc(nx + 60, 128, 120, 92, 5, '#2b3a72'); disc(nx + 60, 128, 110, 82, 5, '#35468a'); disc(nx + 90, 110, 36, 28, 5, '#5566ad');
    for (let i = 0; i < 9; i++) box(nx + 60 + 114 * Math.cos(i * .7) - 5, 128 + 86 * Math.sin(i * .7) - 5, 10, 10, '#8f9ddb');
    for (let k = 0; k < 21; k++) {                                // DNA turning inside it
      const a = k * .42 + t * 1.3, y = 140, d = 20 * Math.sin(a), e = 20 * Math.sin(a + 2.4), x = nx - 22 + k * 8;
      if (k % 2 === 0) box(x + 1, y + Math.min(d, e), 3, r(Math.abs(d - e)), '#8fa6d8');
      box(x, y + d, 6, 6, Math.cos(a) > 0 ? MINT : '#4fae9a'); box(x, y + e, 6, 6, Math.cos(a + 2.4) > 0 ? VIOLET : '#8577b8');
    }
    layer(ox, .4, 250, (x, i) => {                                // mitochondria
      const y = 74 + rnd(i) * 110 + 5 * Math.sin(t + i);
      disc(x + 60, y, 46, 23, 4, '#a3546f'); disc(x + 60, y, 40, 17, 4, '#e58a8f');
      for (let k = 0; k < 5; k++) box(x + 30 + k * 14, y + (k % 2 ? -13 : -3), 5, 16, '#a3546f');
    });
    layer(ox, .7, 480, (x, i) => {                                // a microtubule, and a motor protein carrying a vesicle
      for (let k = 0; k < 60; k++) { box(x + k * 8, 214, 7, 7, k % 2 ? '#4f8fb0' : '#6fb4cf'); box(x + k * 8 + 3, 221, 7, 6, k % 2 ? '#2f6482' : '#3f7a99'); }
      const m = x + mod(t * 34 + i * 90, 480), s = mod(t * 4.25, 2) < 1 ? 1 : -1;          // one step of 8 pixels at a time
      line(m, 196, m - 5 * s, 211, 4, GOLD); line(m, 196, m + 6 * s, 211, 4, '#e0a95c'); box(m - 8 * s - 2, 208, 8, 6, GOLD); box(m + 6 * s - 4, 208, 8, 6, '#e0a95c');
      line(m, 196, m, 184, 3, GOLD); disc(m, 168, 18, 18, 4, '#8577b8'); disc(m, 168, 13, 13, 4, '#c8b6ff'); box(m - 7, 160, 5, 5, '#fff');
    });
    layer(ox, .8, 90, (x, i) => { const y = 50 + rnd(i * 7) * 180 + 8 * Math.sin(t * 1.4 + i); disc(x + 30, y, 9, 9, 3, ['#ffcf8a', '#8ee6dc', '#d9b3f5'][mod(i, 3)]); box(x + 26, y - 6, 4, 4, '#fff'); });
    // the floor is a membrane: two rows of lipids, with a channel now and then
    box(0, 282, W, 114, '#0c2438');
    layer(ox, 1, 12, x => { box(x + 3, 291, 2, 15, '#d9a45f'); box(x + 7, 291, 2, 13, '#d9a45f'); box(x + 3, 309, 2, 13, '#b9854c'); box(x + 7, 307, 2, 15, '#b9854c'); box(x + 1, 281, 10, 10, '#ffcf8a'); box(x + 3, 283, 3, 3, '#fff1cf'); box(x + 1, 322, 10, 10, '#d9a45f'); });
    layer(ox, 1, 240, (x, i) => {
      box(x + 100, 276, 15, 62, '#7d6bc7'); box(x + 125, 276, 15, 62, '#7d6bc7'); box(x + 103, 279, 5, 56, '#b7a8f2'); box(x + 128, 279, 5, 56, '#b7a8f2'); box(x + 115, 281, 10, 51, '#0c2438');
      for (let k = 0; k < 3; k++) box(x + 117, 282 + mod(t * 30 + k * 18, 50), 6, 6, GOLD);
    });
  };

  // --- world 4: proteins, in three parts: making one, looking inside one, improving one -----
  const PART = [0, 500, 990, 1476];
  const BEADS = [MINT, VIOLET, GOLD, PINK, CYAN, '#ff9d6b'];
  const ease = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
  const words = (s, x, y, c, z) => { g.font = `${z}px ${PIXEL}`; g.textAlign = 'center'; g.fillStyle = c; g.fillText(s, r(x), r(y)); };
  const glow = (x, y, R, c, a) => { for (let i = 2; i < 5; i++) faded(a, () => disc(x, y, r(R * i / 8) * 2, r(R * i / 8) * 2, 4, c)); };
  const bead = (x, y, R, c) => { disc(x, y, R + 2, R + 2, 2, '#14122e'); disc(x, y, R, R, 2, c); box(x - R * .5, y - R * .55, 3, 3, '#fff'); };
  const chain = (pts, colour, R) => { pts.forEach((p, i) => { if (i) line(...pts[i - 1], ...p, 4, '#eef0ff'); }); pts.forEach((p, i) => bead(...p, R, colour(i))); };
  // a right-handed helix as a ribbon: the far side first, then the near side
  const helix = (x0, y0, x1, y1, turns, amp, near, far) => {
    const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, n = Math.round(L / 1.5);
    for (const front of [false, true]) for (let i = 0; i <= n; i++) {
      const a = i / n * turns * 2 * Math.PI, s = Math.sin(a) * amp, x = x0 + ux * i / n * L - uy * s, y = y0 + uy * i / n * L + ux * s;
      if (Math.cos(a) > 0 !== front) continue;
      line(x - ux * 6, y - uy * 6, x + ux * 6, y + uy * 6, 4, front ? near : far);
      if (front && i % 2 === 0) box(x - ux * 6 - 2, y - uy * 6 - 2, 3, 3, 'rgba(255,255,255,.45)');
    }
  };
  const strand = (x0, y0, x1, y1, w, c, edge) => {               // an arrow: one strand of a sheet
    const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L;
    for (let i = 0; i < L; i += 2) {
      const h = i > L - 22 ? (L - i) * w / 13 : w, x = x0 + ux * i, y = y0 + uy * i;
      line(x - uy * h, y + ux * h, x + uy * h, y - ux * h, 3, c);
      box(x + uy * h - 1, y - ux * h - 1, 3, 3, edge); box(x - uy * h - 1, y + ux * h - 1, 3, 3, edge);
    }
  };
  // parts that never change are drawn once and kept
  const keep = (w, h, f) => {
    let c = null;
    return (x, y) => {
      if (!c) { c = document.createElement('canvas'); c.width = w * K; c.height = h * K; const o = g; g = c.getContext('2d'); g.scale(K, K); f(); g = o; }
      g.drawImage(c, r(x), r(y), w, h);
    };
  };
  const farHelix = [['#7a63c4', '#4a3a8c'], ['#3b6aa8', '#234577']].map(c => keep(130, 70, () => helix(20, 44, 110, 26, 4, 13, ...c)));
  const farSheet = keep(150, 90, () => { strand(12, 24, 132, 14, 8, '#3b6aa8', '#234577'); strand(136, 46, 14, 56, 8, '#345f99', '#234577'); });

  // part 1: a ribosome reads the messenger RNA (the floor) three letters at a time
  const CODONS = ['AUG', 'GCU', 'UUC', 'CAA', 'GGA', 'UGG', 'UUA', 'CGU', 'GAA', 'UCU', 'AAA'], PAIR = {A: 'U', U: 'A', G: 'C', C: 'G'};
  const LETTERS = {A: MINT, U: PINK, G: GOLD, C: VIOLET};
  const bigHalf = keep(190, 176, () => {
    disc(95, 88, 90, 84, 4, '#3d5fa8'); disc(95, 84, 82, 76, 4, '#4f7bcb'); disc(66, 50, 36, 22, 4, '#6f9be3');
    for (let i = 0; i < 22; i++) disc(28 + rnd(i * 2) * 134, 34 + rnd(i * 5) * 82, 5, 5, 3, i % 2 ? '#436db9' : '#6793dd');
    box(23, 106, 144, 70, '#16183a'); box(27, 102, 136, 4, '#16183a');
    box(136, 0, 18, 110, '#16183a');                              // the tunnel that the new chain leaves by
  });
  const smallHalf = keep(190, 64, () => { disc(95, 22, 82, 40, 4, '#2f4a8c'); disc(95, 18, 74, 33, 4, '#3f63b0'); for (let i = 0; i < 9; i++) disc(34 + rnd(i * 4) * 120, 12 + rnd(i * 6) * 26, 4, 4, 2, '#5478c6'); });
  const drawMaking = (ox, t, p) => {
    sky([[0, 70, '#1b1040'], [70, 70, '#25164f'], [140, 70, '#331d5e'], [210, 76, '#45276a']]);
    layer(ox, .3, 60, (x, i) => faded(.35, () => disc(x + 30, 30 + rnd(i * 3) * 210, 12, 12, 4, '#4b3585')));
    layer(ox, .5, 230, (x, i) => faded(.6, () => farHelix[0](x + 60, 30 + rnd(i) * 130 + 5 * Math.sin(t + i))));
    const go = Math.max(0, Math.min(4, (p + 190) / 95)), k = Math.floor(go) + ease((go % 1) * 3 - 2);   // it moves on by one codon at a time
    const at = Math.floor(k + .01), cx = ox + (3 + k) * 48 + 24;
    box(0, 286, W, 110, '#120b2b');
    smallHalf(cx - 95, 312);
    bigHalf(cx - 95, 104);
    words('RIBOSOME', cx - 22, 166, '#e9f2ff', 11);
    for (let s = -1; s < 2; s++) {                                // transfer RNAs in the three sites; the left one is empty and leaving
      const c = 3 + at + s, x = ox + c * 48 + 24, lift = s < 0 ? -6 * (k - at) : 0;
      if (Math.abs(x - cx) > 66) continue;
      box(x - 3, 232 + lift, 6, 46, GOLD); box(x - 11, 244 + lift, 22, 7, GOLD); box(x - 11, 251 + lift, 5, 8, '#e0a95c'); box(x + 6, 251 + lift, 5, 8, '#e0a95c');
      [...CODONS[c]].forEach((b, j) => box(x - 21 + j * 15, 278 + lift, 12, 7, LETTERS[PAIR[b]]));
      if (s > 0) bead(x, 224, 7, BEADS[c % 6]);
    }
    const px = ox + (3 + at) * 48 + 24, lean = [[0, 224], [22, 212], [43, 198], [50, 174], [50, 150], [50, 126], [52, 102], [66, 82], [87, 74], [104, 88]];
    chain(lean.slice(0, 4 + at).map(([a, b], i) => [(i ? cx + (i > 5 ? 2 * Math.sin(t * 2 + i) : 0) : px) + a, b]), i => BEADS[(3 + at - i) % 6], 7);
    box(0, 286, W, 5, PINK);
    CODONS.forEach((c, i) => {
      const x = ox + i * 48;
      [...c].forEach((b, j) => { box(x + 1 + j * 15 + 1, 291, 14, 22, LETTERS[b]); box(x + 2 + j * 15, 310, 14, 3, 'rgba(0,0,0,.25)'); words(b, x + 9 + j * 15, 306, '#171a3c', 11); });
      box(x + 2, 316, 44, 4, BEADS[i % 6]);
    });
  };

  // part 2: inside a light-sensing protein of the LOV family (simplified). Blue light excites the flavin
  // in the middle; the last helix then lets go of the sheet, and comes back in the dark
  const lovFold = keep(300, 200, () => {
    helix(70, 26, 232, 20, 7, 15, VIOLET, '#7a63c4'); helix(40, 168, 46, 62, 5, 14, '#8fb8ff', '#4d74bd');
    for (let i = 0; i < 5; i++) { const y = 62 + i * 27; i % 2 ? strand(224, y + 4, 84, y - 2, 9, '#4fb6a2', '#2c7d72') : strand(80, y - 2, 224, y + 4, 9, '#6fd8c0', '#3a9686'); }
  });
  const flavin = (x, y, c) => {                                   // three fused rings with their nitrogens (blue) and oxygens (red)
    const R = 15, D = 26, v = (cx, k) => [cx + R * Math.cos(k * Math.PI / 3 - Math.PI / 2), y + R * Math.sin(k * Math.PI / 3 - Math.PI / 2)];   // corner 0 is the top, then clockwise
    for (const cx of [x - D, x, x + D]) for (let k = 0; k < 6; k++) line(...v(cx, k), ...v(cx, k + 1), 3, c);
    const arm = (cx, k, far) => { const [a, b] = v(cx, k), e = [cx + (a - cx) * far, y + (b - y) * far]; line(a, b, ...e, 3, c); return e; };
    arm(x - D, 4, 1.6); arm(x - D, 5, 1.6);                        // two methyl groups
    for (const k of [0, 2]) { const e = arm(x + D, k, 1.65); box(e[0] - 3, e[1] - 3, 6, 6, '#ff7f8f'); }
    for (const [cx, k] of [[x, 0], [x, 3], [x + D, 1], [x + D, 3]]) { const e = v(cx, k); box(e[0] - 3, e[1] - 3, 6, 6, '#6fa8ff'); }
    for (let k = 0; k < 3; k++) box(x - 2 + (k % 2 ? 4 : 0), y + R + 3 + k * 4, 4, 5, c);   // the tail
  };
  const drawInside = (ox, t) => {
    sky([[0, 80, '#07142f'], [80, 80, '#0a1d40'], [160, 70, '#0e2850'], [230, 56, '#133460']]);
    layer(ox, .4, 260, (x, i) => faded(.45, () => i % 2 ? farHelix[1](x + 40, 20 + rnd(i) * 150) : farSheet(x + 20, 30 + rnd(i) * 130)));
    const c = mod(t, 6), lit = ease((c - 1.1) * 4) * (1 - ease((c - 4.4) * 1.5)), open = ease((c - 1.4) / .9) * (1 - ease((c - 4.5) / .9));
    const fx = ox + 752, fy = 156;
    lovFold(ox + 600, 40);
    // the last helix, joined to the end of the last strand
    const hx = ox + 838, hy = 214, a = .1 + .85 * open, reach = 118 - 44 * open, sx = Math.sin(a), sy = -Math.cos(a);
    for (let i = 0; i < 9; i++) { const u = i / 8; box(ox + 822 + u * 16 - 2, 212 + 14 * Math.sin(u * Math.PI) + 2 * u - 2, 4, 4, '#e7e2ff'); }
    helix(hx, hy, hx + sx * reach, hy + sy * reach, reach / 26, 15, PINK, '#a5587a');
    for (let i = 0; i < 14 * open; i++) { const d = reach + 4 + i * 5, w = 7 * Math.sin(i * .9 + t * 3); box(hx + sx * d - sy * w - 2, hy + sy * d + sx * w - 2, 5, 5, PINK); }   // its far end comes undone
    if (lit > 0) glow(fx, fy, 76, '#5fa8ff', .17 * lit);
    faded(.82, () => box(fx - 54, fy - 32, 108, 82, '#07102a'));
    flavin(fx, fy, lit > .5 ? '#fff3c4' : GOLD);
    words('FLAVIN', fx, fy + 46, '#fff3c4', 10);
    if (c < 1.2) for (let i = 0; i < 9; i++) { const u = c / 1.2 - i * .035; if (u > 0) box(ox + 560 + u * (fx - ox - 560) - 3, 6 + u * (fy - 6) + 6 * Math.sin(u * 40) - 2, 7, 5, i ? '#5fa8ff' : '#d9edff'); }
    box(0, 286, W, 110, '#050d22'); box(0, 286, W, 5, '#6fd8c0');
    const n = []; for (let i = 0; i < 18; i++) n.push([ox + 482 + i * 30, 306 + (i % 2) * 10]);
    chain(n, i => BEADS[(i * 5 + 2) % 6], 9);
  };

  // part 3: change one amino acid, test many copies, keep the brightest, and go round again
  const barrel = [0, 1, 2].map(k => keep(76, 80, () => {
    const [c, back, edge, core] = [['#4b6f86', '#2f4a60', '#3b566c', '#8a8f6a'], ['#62b7a6', '#33796f', '#47907f', '#ffd27a'], ['#8ef5d3', '#3fae95', '#5cc9ad', '#fff6c9']][k];
    disc(38, 13, 32, 9, 3, back); for (let i = 0; i < 4; i++) box(12 + i * 15, 14, 8, 52, back); disc(38, 67, 32, 9, 3, back);
    line(34, 20, 42, 58, 7, core);
    for (let i = 0; i < 4; i++) {
      const q = 8 + i * 17, up = i % 2;
      box(q, 16, 11, 50, c); box(q, 16, 3, 50, edge);
      for (let j = 0; j < 7; j++) box(q - 5 + j * 1.6, up ? 14 - j * 2.1 : 64 + j * 2.1, 21 - j * 3.2, 3, c);
    }
  }));
  const drawImproving = (ox, t) => {
    sky([[0, 80, '#1a1238'], [80, 80, '#231848'], [160, 70, '#2e1f58'], [230, 56, '#3a2766']]);
    layer(ox, .5, 62, x => box(x, 0, 2, 286, 'rgba(200,182,255,.08)')); for (let i = 1; i < 5; i++) box(0, i * 58, W, 2, 'rgba(200,182,255,.08)');
    // the claw brings a new amino acid for the gap in the chain
    const c = mod(t, 5), down = ease(c / 1.1) * (1 - ease((c - 1.5) / .9)), set = c > 1.3, cx = ox + 1072, y = 52 + 62 * down, gone = ease((c - 4.4) / .5);
    if (set && c < 3) glow(cx, 128, 34, '#ff9d6b', .16 * (3 - c));
    chain([-50, -25, 0, 25, 50].map(d => [cx + d, 128]), i => [MINT, VIOLET, '#3a2f63', PINK, GOLD][i], 9);
    if (set) faded(1 - gone, () => bead(cx, 128, 9, '#ff9d6b'));
    ring(cx, 128, 12, 12, 3, '#fff', 2);
    box(cx - 2, 0, 5, y, '#8d86b8'); box(cx - 12, y - 4, 25, 9, '#c9c4e6'); box(cx - 15, y + 4, 5, 15, '#c9c4e6'); box(cx + 11, y + 4, 5, 15, '#c9c4e6');
    if (!set) bead(cx, y + 14, 9, '#ff9d6b');
    for (let k = 0; k < 3; k++) {
      const x = ox + 1188 + k * 106, pulse = .5 + .5 * Math.sin(t * 2.4 + k);
      if (k) glow(x, 124, 34 + k * 12, MINT, (.05 + .03 * pulse) * k);
      barrel[k](x - 38, 84);
      words(`ROUND ${k + 1}`, x, 190, '#e7e2ff', 10);
      if (k < 2) { box(x + 44, 122, 12, 4, GOLD); box(x + 52, 118, 4, 12, GOLD); box(x + 56, 121, 4, 6, GOLD); }
      if (k === 2) for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4 + t * .3; box(x + 46 * Math.cos(q) - 2, 124 + 50 * Math.sin(q) - 2, 5, 5, '#eafff8'); }
    }
    // a plate with a different version of the protein in each well
    const px = ox + 1296, best = 3 + 7 * Math.floor(mod(t / 2.5, 4));
    box(px, 208, 138, 78, '#14122e'); box(px + 4, 212, 130, 70, '#d9d4f2');
    for (let i = 0; i < 32; i++) {
      const x = px + 16 + (i % 8) * 15, y = 223 + Math.floor(i / 8) * 16, b = rnd(i * 3 + 5);
      if (i === best) glow(x, y, 16, '#2fd9a4', .2);
      disc(x, y, 5, 5, 2, i === best ? '#1fd39b' : b > .6 ? '#7cc9b0' : '#8f89b5');
    }
    box(0, 286, W, 110, '#171031'); box(0, 286, W, 10, '#8a78c9'); box(0, 296, W, 6, '#5a4a96');
    layer(ox, 1, 50, x => box(x + 8, 318, 36, 26, '#231a47'));
  };
  const drawProtein = (ox, t) => [drawMaking, drawInside, drawImproving].forEach((f, k) => {
    const a = ox + PART[k], b = ox + PART[k + 1];
    if (a > W + 24 || b < -24) return;
    const jag = (e, j) => e % 3 ? 12 * Math.floor(rnd(j + e * 50) * 4) - 18 : 0;   // the parts meet along a ragged edge
    g.save(); g.beginPath();
    for (let j = 0; j < H / 12; j++) { const l = a + jag(k, j); g.rect(l, j * 12, b + jag(k + 1, j) - l, 12); }
    g.clip(); f(ox, t, LX - ox); g.restore();
  });

  // --- world 5: spins in a magnetic field ----------------------------------------------
  const spinBall = (x, y, R, t, c) => {
    disc(x, y, R, R, 4, '#241f55'); ring(x, y, R, R, 4, '#9d8fe0'); ring(x, y, R, R * .28, 3, '#5d52a3', 2);
    // the electron's moment turns counter-clockwise about the field, seen from above
    const a = t * 2.4, X = x + R * .55 * Math.sin(a), Y = y - R * .74 + R * .16 * Math.cos(a);
    for (let k = 1; k < 9; k++) { const b = a - k * .16; faded(1 - k / 9, () => box(x + R * .55 * Math.sin(b) - 2, y - R * .74 + R * .16 * Math.cos(b) - 2, 4, 4, CYAN)); }
    line(x, y, X, Y, 6, c); box(X - 6, Y - 6, 12, 12, c); box(X - 3, Y - 9, 6, 4, c); box(x - 4, y - 4, 8, 8, '#fff');
  };
  const drawSpin = (ox, t) => {
    sky([[0, 90, '#120f33'], [90, 70, '#1b1447'], [160, 60, '#2a1a5e'], [220, 40, '#43246f'], [260, 24, '#6b347f']]);
    twinkle(ox, 5, t);
    layer(ox, .3, 64, x => { for (let j = 0; j < 9; j++) faded(.5, () => box(x + 30, 262 - mod(j * 30 + t * 34, 270), 3, 14, VIOLET)); faded(.8, () => { box(x + 25, 12, 13, 3, VIOLET); box(x + 28, 8, 7, 4, VIOLET); box(x + 30, 4, 3, 4, VIOLET); }); });
    layer(ox, .5, 330, (x, i) => {                                // spins in pairs
      faded(.5, () => { for (let k = 0; k < 12; k++) box(x + 78 + k * 9, 124 + 8 * Math.sin(k * .9 + t * 5), 4, 4, CYAN); });
      spinBall(x + 40, 124, 46, t + i, GOLD); spinBall(x + 210, 124, 46, t + i + 1.3, MINT);
    });
    box(0, 280, W, 116, '#150f38'); box(0, 280, W, 4, '#ff9fd0');
    for (let j = 0; j < 7; j++) box(0, 288 + j * j * 2.4 + j * 3, W, 2, '#5b3b96');
    const s = mod(-ox, 48);                                       // the floor grid, in perspective
    for (let i = -14; i < 28; i++) { const x = i * 48 - s; for (let y = 284; y < 396; y += 6) box(LX + (x - LX) * (1 + (y - 284) / 90), y, 3, 6, '#5b3b96'); }
  };

  const worlds = [
    {name: 'THE LAB', cap: 'IT STARTS IN THE LAB', w: 576, draw: drawLab},
    {name: 'THE NIGHT SKY', cap: 'MIGRATING BIRDS SENSE EARTH\u2019S FIELD', w: 984, draw: drawSky},
    {name: 'THE LIVING CELL', cap: 'INSIDE A LIVING CELL', w: 984, draw: drawCell},
    {name: 'PROTEIN WORKSHOP', caps: ['THREE LETTERS SPELL ONE AMINO ACID', 'BLUE LIGHT SWITCHES THIS PROTEIN ON', 'CHANGE ONE AMINO ACID, THEN TEST AGAIN'], w: 1476, draw: drawProtein},
    {name: 'THE SPIN WORLD', cap: 'SPINS RESPOND TO MAGNETIC FIELDS', w: 984, draw: drawSpin}
  ];
  let LAP = 0;
  for (const w of worlds) { w.x = LAP; LAP += w.w; }

  // --- spins to collect: [x, y]; the high ones need a jump ----------------------------
  const coins = [];
  const arc = (x, n) => { for (let i = 0; i < n; i++) coins.push({x: x + (i - (n - 1) / 2) * 30, y: 92 + 10 * Math.abs(i - (n - 1) / 2) ** 2, high: i === (n - 1) / 2}); };
  const row = (x, n) => { for (let i = 0; i < n; i++) coins.push({x: x + i * 30, y: 226}); };
  arc(400, 3);
  for (const k of [1, 2, 4]) { const x = worlds[k].x; row(x + 120, 2); arc(x + 340, 3); row(x + 520, 2); arc(x + 740, 3); }
  for (const x of [60, 430, 850, 1080]) row(worlds[3].x + x, 2);
  for (const x of [200, 600, 960, 1360]) arc(worlds[3].x + x, 3);
  const drawCoin = (x, y, t, up) => {
    const w = Math.abs(Math.cos(t * 2.6)), h = Math.max(2, r(12 * w)), c = up ? MINT : VIOLET;   // it turns as it waits
    y += 3 * Math.sin(t * 3);
    faded(.25, () => disc(x, y, 17, 17, 4, c));
    box(x - h, y - 9, h * 2, 18, c); box(x - r(h * .7), y - 12, r(h * .7) * 2, 24, c);
    if (w > .45) { box(x - 1, y - 7, 3, 14, '#17203f'); const a = up ? -7 : 4; box(x - 4, y + (up ? -4 : 2), 9, 3, '#17203f'); box(x - 1, y + a, 3, 3, '#17203f'); }
  };

  // --- enemies: each a real nuisance to this research (one kind a world, three among the proteins) ---
  const FOES = [
    {name: 'STATIC', note: 'STATIC CAN HIDE A WEAK SIGNAL', c: '#ff5d73', pal: {o: '#4a1024', r: '#ff5d73', d: '#c93a55', w: '#fff', k: '#16182e', y: '#ffdc91'},
      rows: ['....y.....y....', '...yy....yy....', '..yyo.oo.yyo...', '..oyyooooyyooo.', '.orrrrrrrrrrrro', 'orrwwwrrrwwwrro', 'orrwkkrrrwkkrro', 'orrwkkrrrwkkrro', 'orrrrrrrrrrrrro', 'orrowowowowodro', '.orrwowowowrdo.', '.oddddddddddo..', '..ooo....ooo...']},
    {name: 'RADIO NOISE', note: 'RADIO NOISE CAN CONFUSE A ROBIN\u2019S COMPASS', c: '#8d7bd0', pal: {o: '#1d1230', b: '#6a5aa8', l: '#8d7bd0', w: '#fff', k: '#16182e', r: '#ff5d73', g: '#c9c4e6', y: '#ffdc91'},
      rows: ['.............r.', '............g..', '...........g...', '..ooooooooogooo', '.olllllllllllbo', '.olwwwllllwwwbo', '.olwkkllllwkkbo', '.olwwwllllwwwbo', '.olllllllllllbo', '.olkkkkkkkklybo', '.olkgkgkgkkllbo', '.olkkkkkkkklybo', '.obbbbbbbbbbbbo', '..ooooooooooooo', '...oo......oo..']},
    {name: 'ROGUE RADICAL', note: 'REACTIVE RADICALS CAN DAMAGE CELLS', c: '#ff7a4d', pal: {o: '#5a1420', r: '#ff7a4d', d: '#d9502f', w: '#fff', k: '#16182e', y: '#ffe08a'},
      rows: ['....ooooooo....', '..oorrrrrrroo..', '.orrryyrrrrrro.', '.orryyrrrrrrro.', 'orkrrrrrrrkrrro', 'orrkkrrrkkrrrdo', 'orrwwkrkwwrrrdo', 'orrwkkrkkwrrddo', 'orrrrrrrrrrrddo', '.orrkkkkkkrddo.', '.orrrwkwkrrddo.', '..oodddddddoo..', '....ooooooo....']},
    {name: 'DECOHERENCE', note: 'SPINS LOSE COHERENCE TO THEIR SURROUNDINGS', c: '#e4e1f7', pal: {o: '#2b2350', g: '#b9b4dc', l: '#e4e1f7', w: '#fff', k: '#16182e', c: '#91fff1'},
      rows: ['....oooooo.....', '..oolllllloo...', '.ollllllgglgo..', '.olkkllkkgggo.c', 'ollkwllkwggggo.', 'ollkkllkkgggo.c', 'olllllllllggo..', 'ollllkkllggggo.', 'ollllkklllggo.c', 'olglllllgggggo.', '.ogglggglggo..c', 'ogo.oggo.ogo...', '.o...oo...o..c.']},
    {name: 'MISFOLD', note: 'BADLY FOLDED PROTEINS OFTEN FAIL', c: '#ffb057', pal: {o: '#3a0f2a', a: '#ff6f91', b: '#ffb057', c: '#b06bff', w: '#fff', k: '#16182e'},
      rows: ['....ooo.ooo....', '..ooaaaobbboo..', '.oaaoobbooccco.', 'oaaobbbaaaoocco', 'oaokkwbbkkwobco', 'obokkwaakkwoaao', 'obbboooccoaaabo', 'occobbbbccobbao', 'ocaaokkkkkocbbo', '.oaaakwkwkccbo.', '..oobbbcccaoo..', '....ooooooo....']},
    {name: 'PROTEASE', note: 'PROTEASES CUT PROTEINS INTO PIECES', c: '#6fdc6a', pal: {o: '#0d2b1d', g: '#6fdc6a', d: '#3c9c4a', w: '#fff', k: '#16182e', r: '#7c1f3a'},
      rows: ['....oooooo.....', '..oogggggdoo...', '.oggggkkggddo..', '.owowggkkggddo.', '.orrrowggggddo.', 'orrrrrowgggddo.', 'orrrrrrgggggdo.', 'orrrrrowgggddo.', '.orrrowggggddo.', '.owowggggggddo.', '.ogggggggdddo..', '..oodddddddoo..', '...oo.ooo.oo...']},
    {name: 'STOP CODON', note: 'AN EARLY STOP CODON ENDS THE CHAIN', c: '#ff4d5e', pal: {o: '#4a0d18', r: '#ff4d5e', d: '#c42d43', w: '#fff', k: '#16182e'},
      rows: ['....ooooooo....', '..oorrrrrrroo..', '.orrrrrrrrrddo.', 'orrkwrrrrkwrddo', 'orrkkrrrrkkrddo', 'orrrrrrrrrrrddo', 'orwwwwwwwwwwwdo', 'orwkwkwkkkwkkdo', 'orwwwwwwwwwwwdo', '.orrrrrrrrrddo.', '..oodddddddoo..', '....ooooooo....', '....oo...oo....']}
  ];
  // `from`: the lap on which this one first turns up, so that each lap is a little harder
  const foes = [{kind: 0, home: 500, from: 0}];
  for (const [k, kind] of [[1, 1], [2, 2], [4, 3]]) foes.push({kind, home: worlds[k].x + 630, from: 0}, {kind, home: worlds[k].x + 230, from: 1}, {kind, home: worlds[k].x + 440, from: 2, brisk: true});
  for (const [kind, x, from] of [[4, 330, 0], [5, 760, 0], [6, 1220, 0], [5, 510, 1], [6, 1090, 2]]) foes.push({kind, home: worlds[3].x + x, from, brisk: from > 1});
  const foeX = f => f.home + (f.brisk ? 16 : 10) * Math.sin(t * (f.brisk ? 2.4 : 1.5) + f.home);
  const drawFoe = (f, x, named) => {
    const k = FOES[f.kind], h = k.rows.length * 3, hop = f.kind === 3 ? 5 + 3 * Math.sin(t * 3) : 2 * Math.abs(Math.sin(t * 7)), y = FLOOR + 1 - h - hop;
    faded(.35, () => box(x - 18, FLOOR - 1, 36, 4, '#05081a'));
    if (f.kind === 0) for (let i = 0; i < 6; i++) if (mod(t * 9 + i * 2.3, 3) < 1.4) box(x + (i % 2 ? 27 : -31) + (i % 3) * 3, y + 10 + i * 4, 3, 5, GOLD);
    if (f.kind === 1) for (let i = 0; i < 3; i++) { const R = 9 + mod(t * 18 + i * 9, 27); faded(1 - R / 38, () => { for (let a = -1; a <= 1; a += .18) { box(x + 18 + R * Math.cos(a), y + 3 + R * Math.sin(a), 3, 3, '#ff9fb0'); } }); }
    art(k.rows, x - 22, y, 3, k.pal);
    if (f.kind === 2) { const a = t * 3, ex = x + 30 * Math.cos(a), ey = y + 19 + 15 * Math.sin(a); faded(.35, () => box(ex - 7, ey - 7, 14, 14, '#ffe08a')); box(ex - 3, ey - 3, 6, 6, '#fff3c4'); }   // the unpaired electron
    if (!named) return;
    g.font = `11px ${PIXEL}`; g.textAlign = 'center';
    const w = g.measureText(k.name).width;
    box(x - w / 2 - 7, y - 30, w + 14, 19, 'rgba(15,21,43,.9)');
    g.fillStyle = '#ffb3c0'; g.fillText(k.name, r(x), r(y - 16));
  };

  // --- Lewis: 16 positions of one walking cycle, then the jump; two sprite pixels to a scene pixel
  const sprite = new Image(), FW = 92, FH = 140, CYCLE = 86;      // CYCLE: ground covered by two steps
  sprite.onload = () => draw();
  sprite.src = 'pixel-assets/sprites/lewis-walk.png';
  const drawLewis = (y, step, air) => {
    faded(.35 * (1 - y / 160), () => disc(LX, FLOOR + 1, 24 - r(y / 12), 4, 2, '#05081a'));
    if (sprite.complete && sprite.naturalWidth) g.drawImage(sprite, (air ? 16 : Math.floor(step * 16) % 16) * FW * 2, 0, FW * 2, FH * 2, LX - 43, FLOOR - 136 - r(y), FW, FH);
  };

  // --- the heart won for a full set of spins: it rises from Lewis and fades -----------------
  const HEART = ['.oo...oo.', 'oppo.oppo', 'opwpopppo', 'opppppppo', 'opppppppo', '.opppppo.', '..opppo..', '...opo...', '....o....'];
  const drawHeart = age => {
    const s = age < .15 ? 4 : age < .3 ? 7 : 6, x = LX - 4.5 * s, y = Math.max(74, 128 - age * 60) - 4.5 * s;
    faded(Math.min(1, (2 - age) * 2), () => art(HEART, x, y, s, {o: '#5a1f3c', p: '#ff6f96', w: '#ffe3ec'}));
  };

  // --- the gate between two worlds ------------------------------------------------------------
  const drawGate = (x, t) => {
    faded(.16, () => box(x - 26, 0, 52, H, CYAN)); faded(.28, () => box(x - 15, 0, 30, H, CYAN));
    for (let j = 0; j < 34; j++) { const y = mod(j * 12 + t * 50, H + 12) - 12, c = [MINT, VIOLET, GOLD, PINK][j % 4]; box(x - 7 + 4 * Math.sin(j + t * 4), y, 14, 12, c); }
    box(x - 2, 0, 4, H, '#f2fffb');
  };

  // --- state ------------------------------------------------------------------------------------
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const G = 980, JUMP = 420;                                       // 90 scene pixels high, 0.86 s in the air
  let playing = !reduce.matches, inView = true, t = 0, pos = LX, y = 0, vy = 0, stride = 0;
  let last = 0, raf = 0, shown = -1, banner = 0, found = 0, lastTap = -99, sparks = [], hearts = 3, heartAge = 9, lap = 0, safe = 0, lost = 0, note = 0, noted = -1, met = [], musicOn = false, resume = false;

  const draw = () => {
    const cam = pos - LX;
    g.setTransform(K, 0, 0, K, 0, 0);
    const gates = [];
    for (const lap of [-LAP, 0, LAP]) for (const w of worlds) {
      const ox = w.x + lap - cam;
      if (ox >= W || ox + w.w <= 0) continue;
      g.save();
      g.beginPath(); g.rect(r(ox), 0, w.w, H); g.clip();
      w.draw(r(ox), t);
      g.restore();
      gates.push(ox);
    }
    for (const ox of gates) if (ox > -40) drawGate(r(ox), t);
    coins.forEach((c, i) => { if (!c.got) { const x = mod(c.x - cam + 60, LAP) - 60; if (x < W + 30) drawCoin(r(x), c.y, t + i * .2, i % 2 === 0); } });
    for (const f of foes) if (!f.gone && f.from <= lap) { const x = mod(foeX(f) - cam + 80, LAP) - 80; if (x < W + 60) drawFoe(f, r(x), note > 0 && noted === f.kind); }
    if (lost > 0 || safe <= 0 || mod(safe * 8, 1) < .6) drawLewis(y, stride, y > 0);
    for (const s of sparks) faded(1 - s.age / .6, () => box(s.x, s.y, 5, 5, s.c));
    if (heartAge < 2) drawHeart(heartAge);
    if (lost > 0) {                                                // out of hearts: a moment of static
      for (let i = 0; i < 150; i++) faded(.1 + .2 * rnd(i + Math.floor(t * 3)), () => box(rnd(i * 3 + Math.floor(t * 3)) * W, rnd(i * 7 + Math.floor(t * 3)) * H, 10 + rnd(i) * 60, 4, i % 3 ? '#0b1030' : '#dfe1f7'));
      box(W / 2 - 150, 64, 300, 74, 'rgba(15,21,43,.95)'); box(W / 2 - 150, 64, 300, 4, PINK); box(W / 2 - 150, 134, 300, 4, PINK);
      g.textAlign = 'center'; g.font = `20px ${PIXEL}`; g.fillStyle = '#fff'; g.fillText('SIGNAL LOST!', W / 2, 98);
      g.font = `12px ${PIXEL}`; g.fillStyle = MINT; g.fillText('TRY AGAIN', W / 2, 122);
    }
    if (banner > 0 && lost <= 0) faded(Math.min(1, banner * 3, (2 - banner) * 5), () => {
      const name = worlds[shown].name;
      g.font = `22px ${PIXEL}`; g.textAlign = 'left';
      g.fillStyle = '#171a3c'; g.fillText(name, 25, 97);
      g.fillStyle = '#fff'; g.fillText(name, 22, 94);
    });
  };

  const jump = mine => {
    if (mine) { lastTap = t; hint.hidden = true; }
    if (y > 0 || !playing || lost > 0) return;
    vy = JUMP; y = .01;
    music?.jump();
  };
  const count = () => { countOut.textContent = `SPINS ${String(found).padStart(2, '0')}/${GOAL}`; };
  const showHearts = how => {
    if (!heartsOut) return;
    heartsOut.textContent = hearts > 6 ? `♥ × ${hearts}` : Array(hearts).fill('♥').join(' ') || '♡';
    heartsOut.classList.remove('is-new', 'is-hurt'); void heartsOut.offsetWidth; heartsOut.classList.add(how);
  };
  const burst = (x, h, a, b) => { for (let k = 0; k < 8; k++) sparks.push({x, y: h, u: 90 * Math.cos(k * .785), v: 90 * Math.sin(k * .785), age: 0, c: k % 2 ? a : b}); };
  const win = n => {
    found += n;
    if (found >= GOAL) {
      found -= GOAL; hearts++; heartAge = 0; music?.unlock(); showHearts('is-new');
      if (unlocked) { unlocked.classList.remove('is-unlocked'); void unlocked.offsetWidth; unlocked.classList.add('is-unlocked'); }
    } else music?.collect(found);
    count();
  };
  const meet = () => {
    for (const f of foes) {
      if (f.gone || f.from > lap) continue;
      const dx = mod(foeX(f) - pos + 100, LAP) - 100;
      if (dx < 250 && dx > 0 && !met[f.kind]) { met[f.kind] = true; noted = f.kind; note = f.kind > 3 ? 2.8 : 4.5; caption.textContent = FOES[f.kind].note; }
      if (Math.abs(dx) > 26) continue;
      if (vy < 0 && y < 38) {                                       // landed on it
        f.gone = true; vy = 260; burst(LX + dx, FLOOR - 20, GOLD, FOES[f.kind].c); music?.stomp(); win(2);
      } else if (y < 26 && vy >= 0 && Math.abs(dx) < 21 && safe <= 0) {
        hearts--; safe = 1.8; burst(LX, FLOOR - 70, PINK, '#fff'); music?.hurt(); showHearts('is-hurt');
        if (hearts <= 0) { lost = 2.2; music?.lost(); }
        return;
      }
    }
  };
  const update = dt => {
    t += dt; heartAge += dt; safe -= dt;
    if (note > 0) note -= dt;
    if (lost > 0) {                                                 // then on he goes, with three hearts and fewer enemies
      if ((lost -= dt) <= 0) { hearts = 3; safe = 2.5; lap = 0; showHearts('is-new'); }
      return;
    }
    banner -= dt;
    const before = pos;
    pos = mod(pos + SPEED * dt, LAP);
    if (pos < before) { lap++; coins.forEach(c => { c.got = false; }); foes.forEach(f => { f.gone = false; }); }   // a new lap: everything is back
    if (y > 0) { y += vy * dt - G * dt * dt / 2; vy -= G * dt; if (y <= 0) { y = 0; vy = 0; } } else stride = (stride + dt * SPEED / CYCLE) % 1;
    // until somebody plays, he jumps for the high spins, and over or onto the enemies, himself
    if (y === 0 && t - lastTap > 12 && foes.some((f, i) => { const d = mod(foeX(f) - pos, LAP); return !f.gone && f.from <= lap && d > 27 && d < (i % 2 || f.brisk ? 36 : 64); })) jump();
    if (y === 0 && t - lastTap > 12 && coins.some(c => c.high && !c.got && Math.abs(mod(c.x - pos, LAP) - SPEED * JUMP / G) < 3)) jump();
    coins.forEach((c, i) => {
      const dx = mod(c.x - pos + 100, LAP) - 100;
      if (c.got || Math.abs(dx) > 26 || c.y < FLOOR - 148 - y || c.y > FLOOR - y) return;
      c.got = true;
      burst(LX + dx, c.y, GOLD, i % 2 ? VIOLET : MINT);
      win(1);
    });
    meet();
    sparks = sparks.filter(s => { s.age += dt; s.x += s.u * dt; s.y += s.v * dt; return s.age < .6; });
    place();
  };
  const place = () => {
    const i = worlds.findIndex(w => pos < w.x + w.w);
    if (i !== shown) { shown = i; banner = 2; note = 0; stageOut.textContent = `WORLD ${i + 1}/${worlds.length}`; music?.world(i); }
    const w = worlds[i], cap = w.caps ? w.caps[pos - w.x < PART[1] ? 0 : pos - w.x < PART[2] ? 1 : 2] : w.cap;
    if (note <= 0 && caption.textContent !== cap) caption.textContent = cap;
  };

  const frame = now => {
    raf = 0;
    if (last) update(Math.min(.05, (now - last) / 1000));
    last = now;
    draw();
    run();
  };
  const run = () => { if (!raf && playing && inView && !document.hidden) raf = requestAnimationFrame(frame); };
  // start or stop whatever should be running now
  const sync = () => {
    if (!(playing && inView && !document.hidden)) { cancelAnimationFrame(raf); raf = 0; last = 0; }
    run();
    if (music) musicOn && inView && !document.hidden ? music.start() : music.stop();
    pauseBtn.textContent = playing ? 'Ⅱ PAUSE' : '▶ PLAY';
    pauseBtn.setAttribute('aria-label', playing ? 'Pause the animation' : 'Play the animation');
    musicBtn.textContent = musicOn ? '♪ MUSIC OFF' : '♪ MUSIC ON';
    musicBtn.dataset.on = musicOn;
    jumpBtn.disabled = !playing;
  };
  const setPlaying = v => {
    if (v === playing) return;
    playing = v;
    hint.hidden = !v || lastTap > 0;
    if (!v) { resume = musicOn; musicOn = false; } else if (resume) { musicOn = true; resume = false; }
    sync();
  };

  pauseBtn.addEventListener('click', () => setPlaying(!playing));
  jumpBtn.addEventListener('click', () => jump(true));
  canvas.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button === 0) jump(true); });
  canvas.addEventListener('click', e => { if (e.pointerType !== 'mouse') jump(true); });   // a tap, not a scroll
  musicBtn.addEventListener('click', () => {
    musicOn = !musicOn; resume = false;
    if (musicOn && film) film.muted = true;                         // one soundtrack at a time
    sync();
  });
  film?.addEventListener('volumechange', () => { if (!film.muted && musicOn) { musicOn = false; sync(); } });
  if ('IntersectionObserver' in window) new IntersectionObserver(e => { inView = e[e.length - 1].isIntersecting; sync(); }, {threshold: .15}).observe(scene);
  document.addEventListener('visibilitychange', sync);
  reduce.addEventListener?.('change', e => setPlaying(!e.matches));

  scene.append(canvas);
  scene.classList.add('is-live');
  el('labControls').hidden = false;
  if (!music || !(window.AudioContext || window.webkitAudioContext)) musicBtn.hidden = true;
  hint.hidden = !playing;
  place(); count(); draw(); sync();
  document.fonts?.ready.then(draw);
})();
