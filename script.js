(function () {
  document.documentElement.classList.add('js');

  // Scroll progress bar
  var bar = document.getElementById('progress');
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    if (bar) bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Project filters
  var buttons = document.querySelectorAll('.filter');
  var cards = document.querySelectorAll('.proj-card');

  function renumber() {
    var n = 0;
    cards.forEach(function (c) {
      if (!c.hidden) {
        n += 1;
        c.querySelector('.proj-num').textContent = String(n).padStart(2, '0');
      }
    });
  }

  buttons.forEach(function (btn) {
    var f = btn.dataset.filter;
    var count = f === 'all' ? cards.length : document.querySelectorAll('.proj-card[data-cat="' + f + '"]').length;
    btn.querySelector('span').textContent = count;
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      cards.forEach(function (c) { c.hidden = !(f === 'all' || c.dataset.cat === f); });
      renumber();
    });
  });

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
