/* Animated logo: an American flag gently waves inside the figure + TROOPER letters.
   Spec: reference/claude-package/CLAUDE_IMPLEMENTATION_PROMPT.md (approved GIF in the same folder).

   - A canvas sits over the static white-and-red logo. Each frame draws a waving flag, then
     keeps it only where the mask is opaque (figure, mop, TROOPER). USA and the tagline are
     not in the mask, so they never change.
   - The flag's strength follows the approved GIF's measured 7.2 s envelope (fade in, hold,
     fade out, a smaller second swell, back to white).
   - Plays once on load, and once per new mouse hover or keyboard focus. Ignored while
     already playing. Reduced motion: static logo only. */
(function () {
  var wrap = document.querySelector('.logo-anim');
  if (!wrap) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var link = wrap.closest('a');
  var img = wrap.querySelector('.brand-logo');
  var canvas = wrap.querySelector('.logo-flag');
  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var DURATION = 7200;
  var MAX_OPACITY = 0.75;  // flag at full strength is 75% opaque over the white logo
  // [ms, strength 0..1], sampled from the approved GIF (one point per 120 ms frame, thinned)
  var ENVELOPE = [
    [0, 0], [240, 0.08], [480, 0.29], [720, 0.64], [960, 1], [4560, 0.96],
    [4800, 0.77], [5040, 0.56], [5280, 0.34], [5640, 0.01], [5880, 0.24],
    [6120, 0.37], [6360, 0.39], [6600, 0.28], [6840, 0.09], [7200, 0]
  ];
  var RED = '#C41230', WHITE = '#FFFFFF', BLUE = '#233A7A', STAR = '#FFFFFF';

  var mask = new Image();
  var flag = document.createElement('canvas');   // flat flag, rebuilt when size changes
  var fctx = flag.getContext('2d');
  var W = 0, H = 0, dpr = 1;
  var playing = false, raf = 0, start = 0;

  function strength(t) {
    for (var i = 1; i < ENVELOPE.length; i++) {
      if (t <= ENVELOPE[i][0]) {
        var a = ENVELOPE[i - 1], b = ENVELOPE[i];
        return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]);
      }
    }
    return 0;
  }

  function star(c, x, y, r) {
    c.beginPath();
    for (var i = 0; i < 10; i++) {
      var rad = i % 2 ? r * 0.42 : r;
      var ang = -Math.PI / 2 + i * Math.PI / 5;
      c.lineTo(x + rad * Math.cos(ang), y + rad * Math.sin(ang));
    }
    c.closePath();
    c.fill();
  }

  // Flat flag over the whole logo box: canton over the figure (upper left), 13 stripes
  // across, matching the approved GIF's layout. Drawn taller than the box so waving never
  // exposes an edge.
  function buildFlag() {
    var pad = Math.round(H * 0.08);
    flag.width = W;
    flag.height = H + pad * 2;
    var stripe = H / 13;
    for (var i = 0; i < 15; i++) {             // extra stripes cover the padding
      fctx.fillStyle = (i % 2 === 0) ? RED : WHITE;
      fctx.fillRect(0, pad + (i - 1) * stripe, W, stripe + 1);
    }
    var cw = W * 0.27, ch = stripe * 7;
    fctx.fillStyle = BLUE;
    fctx.fillRect(0, 0, cw, pad + ch);
    fctx.fillStyle = STAR;
    var r = Math.max(1.5, H * 0.017), cols = 6, rows = 9;
    for (var row = 0; row < rows; row++) {
      for (var col = 0; col < cols; col++) {
        var x = (col + (row % 2 ? 1 : 0.5)) * cw / (cols + 0.5);
        var y = pad + (row + 0.6) * ch / rows;
        star(fctx, x, y, r);
      }
    }
    return pad;
  }

  var pad = 0;
  function resize() {
    var rect = img.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, Math.round(rect.width * dpr));
    H = Math.max(1, Math.round(rect.height * dpr));
    canvas.width = W;
    canvas.height = H;
    pad = buildFlag();
  }

  function drawFrame(t) {
    var s = t / 1000;
    var amp = H * 0.035;                       // vertical wave amplitude
    var step = Math.max(2, Math.round(dpr * 2));
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, W, H);
    for (var x = 0; x < W; x += step) {
      var phase = (x / W) * Math.PI * 2.2 - s * 2.6;
      var dy = Math.sin(phase) * amp;
      ctx.drawImage(flag, x, 0, step, flag.height, x, dy - pad, step, flag.height);
      // soft shading across the folds
      var shade = Math.cos(phase);
      ctx.fillStyle = shade > 0
        ? 'rgba(255,255,255,' + (shade * 0.10).toFixed(3) + ')'
        : 'rgba(0,0,0,' + (-shade * 0.16).toFixed(3) + ')';
      ctx.fillRect(x, 0, step, H);
    }
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(mask, 0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
  }

  function tick(now) {
    var t = now - start;
    if (t >= DURATION) return stop();
    drawFrame(t);
    canvas.style.opacity = (strength(t) * MAX_OPACITY).toFixed(3);
    raf = requestAnimationFrame(tick);
  }

  function play() {
    if (playing || !mask.complete || !mask.naturalWidth) return;
    playing = true;
    resize();
    start = performance.now();
    raf = requestAnimationFrame(tick);
  }

  function stop() {
    cancelAnimationFrame(raf);
    playing = false;
    canvas.style.opacity = '0';
    ctx.clearRect(0, 0, W, H);
  }

  // Replay on each new hover (mouse only: touch taps navigate home as normal) or focus.
  link.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') play(); });
  link.addEventListener('focus', play);

  // A hidden tab would fast-forward through the sequence; just end it cleanly instead.
  document.addEventListener('visibilitychange', function () { if (document.hidden && playing) stop(); });

  mask.onload = function () {
    var go = function () { setTimeout(play, 150); };
    if (img.complete) go(); else img.addEventListener('load', go, { once: true });
  };
  mask.src = wrap.getAttribute('data-flag-mask');
})();
