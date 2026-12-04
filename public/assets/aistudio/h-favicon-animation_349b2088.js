/*
 * Animated favicon for the orange "h" logo.
 * Plays the ball-drop once when the page loads, then stays on the final logo.
 * Works in Chrome, Edge and Firefox. Safari keeps showing your static favicon.ico.
 *
 * Usage: put this file on your site and add, at the end of <body>:
 *   <script src="/h-favicon-animation.js"></script>
 * Keep your normal <link rel="icon" href="/favicon.ico"> in <head> as the fallback.
 */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var SIZE = 64;
  var BRAND = '#F84F22', INK = '#000000';
  // Logo paths in the original 1157 x 1360 artwork coordinates
  var STEM = new Path2D('M 170 253 H 396 Q 404 253 404 261 V 1120 Q 404 1128 396 1128 H 170 Q 162 1128 162 1120 V 261 Q 162 253 170 253 Z');
  var CUT = new Path2D('M 316 664 C 345 633 375 607 404 585 L 404 650 L 330 690 Z');
  var ARCH = new Path2D('M 398 1128 L 398 910 C 398 815 475 750 570 750 C 665 750 742 815 742 910 L 742 1120 Q 742 1128 750 1128 L 950 1128 Q 958 1128 958 1120 L 958 930 C 958 720 790 560 575 560 C 475 560 360 618 316 664 L 316 1128 Z');

  // Same physics as the full-screen reveal
  var G = 4200, FLOOR = 1128, REST = 535, START = -260, E_FLOOR = 0.55, E_REST = 0.34;
  var APEX = 415, LAUNCH = Math.sqrt(2 * G * (FLOOR - APEX)), H_RISE = 1200, H_DUR = 0.62;

  var canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIZE;
  var ctx = canvas.getContext('2d');

  var link = document.querySelector('link[rel~="icon"]');
  if (!link) { link = document.createElement('link'); link.rel = 'icon'; document.head.appendChild(link); }
  var original = link.href;

  var s = { y: START, v: 0, hits: 0, mode: 'floor', squash: 0, hStart: null, t: 0, done: false };

  function step(dt) {
    s.t += dt; s.v += G * dt; s.y += s.v * dt;
    if (s.mode === 'air' && s.v > 0 && s.y < REST) s.mode = 'rest';
    var ground = s.mode === 'rest' ? REST : FLOOR;
    if (s.mode !== 'air' && s.y >= ground) {
      s.y = ground;
      var impact = s.v;
      s.squash = Math.min(0.3, impact / 11000);
      if (s.mode === 'floor') {
        s.hits++;
        if (s.hits < 3) s.v = -impact * E_FLOOR;
        else { s.v = -LAUNCH; s.mode = 'air'; s.hStart = s.t - 0.06; }
      } else {
        s.v = -impact * E_REST;
        if (Math.abs(s.v) < 140) { s.v = 0; s.done = true; }
      }
    }
    s.squash *= Math.exp(-dt * 16);
  }

  function draw() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, SIZE, SIZE);
    ctx.fillStyle = INK;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(0, 0, SIZE, SIZE, 12); else ctx.rect(0, 0, SIZE, SIZE);
    ctx.fill();

    // fit the logo into the square with a small margin
    var k = SIZE / 1100;
    ctx.setTransform(k, 0, 0, k, -33 * k, -126 * k);

    if (s.hStart !== null) {
      var p = Math.min(1, Math.max(0, (s.t - s.hStart) / H_DUR));
      var off = H_RISE * Math.pow(1 - p, 3);
      ctx.save();
      ctx.beginPath(); ctx.rect(0, -1000, 1200, 2128); ctx.clip();
      ctx.translate(0, off);
      ctx.fillStyle = BRAND; ctx.fill(STEM);
      ctx.fillStyle = INK; ctx.fill(CUT);
      ctx.fillStyle = BRAND; ctx.fill(ARCH);
      ctx.restore();
    }

    var stretch = s.done ? 0 : Math.min(0.07, Math.abs(s.v) / 50000);
    ctx.save();
    ctx.translate(849, s.y);
    ctx.scale(1 + s.squash * 0.85 - stretch * 0.6, 1 - s.squash + stretch);
    ctx.fillStyle = BRAND;
    ctx.beginPath(); ctx.arc(0, -155, 155, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    link.href = canvas.toDataURL('image/png');
  }

  var FPS = 30, last = Date.now();
  var timer = setInterval(function () {
    var now = Date.now();
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    for (var i = 0; i < 4; i++) step(dt / 4);
    draw();
    if (s.done && s.hStart !== null && s.t - s.hStart >= H_DUR) {
      clearInterval(timer);
      s.squash = 0; draw();
      // hand back the crisp static icon once the animation has finished
      setTimeout(function () { if (original) link.href = original; }, 400);
    }
  }, 1000 / FPS);
})();
