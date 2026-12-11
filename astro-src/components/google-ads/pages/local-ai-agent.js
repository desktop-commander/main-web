(function () {
  var top = document.getElementById('top');
  function onScroll() { top.classList.toggle('scrolled', window.scrollY > 8); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Setup command tabs, preselected from the visitor's system
  var tabs = document.querySelector('[data-tabs]');
  if (tabs) {
    var btns = tabs.querySelectorAll('button[data-os]');
    var pick = function (os) {
      btns.forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.os === os)); });
      document.querySelectorAll('[data-pane]').forEach(function (p) { p.hidden = p.dataset.pane !== os; });
    };
    btns.forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.os); }); });
    var ua = navigator.userAgent;
    if (/Mac OS X/.test(ua) && !/iPhone|iPad/.test(ua)) pick('mac');
    else if (/Linux/.test(ua) && !/Android/.test(ua)) pick('linux');
  }



  // Animation player: hero and value blocks play when scrolled into view and loop while visible.
  // data-t = reveal at ms, data-out = dim at ms, data-fin = finish spinner at ms,
  // data-count + data-c = count up at ms, data-type + data-ty = type text at ms.
  // With reduced motion (or no IntersectionObserver) everything stays in its finished state.
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var players = [];
  function Player(el) {
    var self = this, timers = [], loop = +el.dataset.loop || 9000;
    var q = function (sel) { return Array.prototype.slice.call(el.querySelectorAll(sel)); };
    q('[data-count],[data-type]').forEach(function (n) { n.dataset.full = n.textContent; });
    function later(ms, fn) { timers.push(setTimeout(fn, ms)); }
    function clear() { timers.forEach(clearTimeout); timers = []; }
    function count(n) {
      var full = n.dataset.full, target = parseInt(full.replace(/\D/g, ''), 10), dur = +n.dataset.d || 900, t0 = null;
      function tick(ts) {
        if (!self.running) return;
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1), v = Math.round(target * (1 - Math.pow(1 - p, 3)));
        n.textContent = p < 1 ? v.toLocaleString('en-US') : full;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    function type(n) {
      var full = n.dataset.full, i = 0;
      el.classList.add('typing');
      (function step() {
        if (!self.running) return;
        n.textContent = full.slice(0, ++i);
        if (i < full.length) timers.push(setTimeout(step, 55)); else later(500, function () { el.classList.remove('typing'); });
      })();
    }
    function reset() {
      q('.in,.out,.fin').forEach(function (n) { n.classList.remove('in', 'out', 'fin'); });
      q('[data-count]').forEach(function (n) { n.textContent = '0'; });
      q('[data-type]').forEach(function (n) { n.textContent = ''; });
    }
    function run() {
      clear(); reset();
      q('[data-t]').forEach(function (n) { later(+n.dataset.t, function () { n.classList.add('in'); }); });
      q('[data-out]').forEach(function (n) { later(+n.dataset.out, function () { n.classList.add('out'); }); });
      q('[data-fin]').forEach(function (n) { later(+n.dataset.fin, function () { n.classList.add('fin'); }); });
      q('[data-count]').forEach(function (n) { later(+n.dataset.c || 0, function () { count(n); }); });
      q('[data-type]').forEach(function (n) { later(+n.dataset.ty || 0, function () { type(n); }); });
      later(loop, run);
    }
    this.start = function () { if (self.running) return; self.running = true; el.classList.add('play'); run(); };
    this.stop = function () {
      if (!self.running) return; self.running = false; clear();
      el.classList.remove('play', 'typing');
      q('[data-count],[data-type]').forEach(function (n) { n.textContent = n.dataset.full; });
    };
  }
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var p = e.target._player; p.visible = e.isIntersecting;
        if (e.isIntersecting && !document.hidden) p.start(); else p.stop();
      });
    }, { threshold: 0.35 });
    document.querySelectorAll('.anim').forEach(function (el) {
      var p = new Player(el); el._player = p; players.push(p);
      el.classList.add('play'); // hide steps before first view, so it never flashes the end state
      io.observe(el);
    });
    document.addEventListener('visibilitychange', function () {
      players.forEach(function (p) { if (document.hidden) p.stop(); else if (p.visible) p.start(); });
    });
  }


  // Testimonials: visible pause/resume control
  var mq = document.querySelector('[data-mq]'), mqb = document.querySelector('[data-mq-toggle]');
  if (mq && mqb) mqb.addEventListener('click', function () {
    var paused = mq.classList.toggle('paused');
    mqb.setAttribute('aria-pressed', String(paused));
    mqb.querySelector('span').textContent = paused ? 'Resume' : 'Pause';
  });


  // Testimonials: visible pause/resume control
  var mq = document.querySelector('[data-mq]'), mqb = document.querySelector('[data-mq-toggle]');
  if (mq && mqb) mqb.addEventListener('click', function () {
    var paused = mq.classList.toggle('paused');
    mqb.setAttribute('aria-pressed', String(paused));
    mqb.querySelector('span').textContent = paused ? 'Resume' : 'Pause';
  });

  // Copy buttons
  document.querySelectorAll('.copy').forEach(function (c) {
    c.addEventListener('click', function () {
      var text = c.parentNode.querySelector('code').innerText;
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () {
        c.classList.add('done');
        setTimeout(function () { c.classList.remove('done'); }, 1600);
      });
    });
  });
})();
