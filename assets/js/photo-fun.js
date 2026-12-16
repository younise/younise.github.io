/* Photo easter eggs on the homepage and About page.
   Clicks are counted, then the count decides what happens:
   1 click        -> speech bubble "Thanks for stopping by!"
   2 or more      -> confetti in the site colours
   Hover still waves (CSS). Respects "reduce motion". */
(function () {
  var WAIT = 380;                       // ms to wait for another click before acting
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var COLORS = ['#1a2836', '#f2e8d4', '#7cafd0', '#ff8c00', '#9fd3f5'];

  document.querySelectorAll('.has-wave').forEach(function (wrap) {
    var photo = wrap.querySelector('img');
    if (!photo) return;
    photo.setAttribute('tabindex', '0');
    photo.setAttribute('role', 'button');
    photo.setAttribute('aria-label', 'Emad Younis. Click once or twice');
    photo.setAttribute('draggable', 'false');

    var count = 0, timer;
    function press() {
      count++;
      clearTimeout(timer);
      timer = setTimeout(function () {
        var n = count; count = 0;
        if (n === 1) bubble(wrap); else confetti(photo);
      }, WAIT);
    }
    photo.addEventListener('click', press);
    photo.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); press(); }
    });
  });

  /* 1: speech bubble */
  function bubble(wrap) {
    var b = wrap.querySelector('.photo-bubble');
    if (!b) {
      b = document.createElement('span');
      b.className = 'photo-bubble';
      b.setAttribute('role', 'status');
      b.textContent = 'Thanks for stopping by!';
      wrap.appendChild(b);
    }
    b.classList.remove('show'); void b.offsetWidth; b.classList.add('show');
    clearTimeout(b._t);
    b._t = setTimeout(function () { b.classList.remove('show'); }, 2400);
  }

  /* 2: confetti from the photo */
  function confetti(photo) {
    if (reduce) { bubble(photo.closest('.has-wave')); return; }
    var cv = document.createElement('canvas');
    cv.className = 'photo-confetti';
    document.body.appendChild(cv);
    var dpr = window.devicePixelRatio || 1, w = innerWidth, h = innerHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    var ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);
    var r = photo.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var parts = [];
    for (var k = 0; k < 90; k++) {
      var a = Math.random() * Math.PI * 2, s = 4 + Math.random() * 8;
      parts.push({ x: cx, y: cy, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 4, r: Math.random() * 6,
        vr: (Math.random() - 0.5) * 0.3, w: 6 + Math.random() * 6, h: 4 + Math.random() * 5,
        c: COLORS[k % COLORS.length], life: 70 + Math.random() * 40 });
    }
    (function tick() {
      ctx.clearRect(0, 0, w, h);
      parts.forEach(function (q) {
        q.vy += 0.28; q.x += q.vx; q.y += q.vy; q.vx *= 0.985; q.r += q.vr; q.life--;
        ctx.save(); ctx.globalAlpha = Math.max(0, Math.min(1, q.life / 25));
        ctx.translate(q.x, q.y); ctx.rotate(q.r); ctx.fillStyle = q.c;
        ctx.fillRect(-q.w / 2, -q.h / 2, q.w, q.h);
        if (q.c === '#f2e8d4') { ctx.strokeStyle = '#d9ccb0'; ctx.lineWidth = 1; ctx.strokeRect(-q.w / 2, -q.h / 2, q.w, q.h); }
        ctx.restore();
      });
      parts = parts.filter(function (q) { return q.life > 0; });
      if (parts.length) requestAnimationFrame(tick); else cv.remove();
    })();
  }

})();
