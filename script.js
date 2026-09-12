
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // scroll progress bar
    const progressBar = document.getElementById('progress');
    const updateProgress = () => {
      const h = document.documentElement;
      const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
      progressBar.style.width = scrolled + '%';
    };
    document.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    // scroll reveal with per-group stagger
    const groups = [
      document.querySelectorAll('.projects-grid .proj-card'),
      document.querySelectorAll('.repo-grid .repo-card'),
      document.querySelectorAll('.stack .stack-layer'),
      document.querySelectorAll('.two-col .info-card'),
    ];
    groups.forEach(group => {
      group.forEach((el, i) => {
        el.classList.add('reveal');
        el.style.transitionDelay = reduceMotion ? '0s' : (i * 0.09) + 's';
      });
    });

    const revealEls = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));

    // animated stat counters
    const counters = document.querySelectorAll('[data-count]');
    const countIo = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        countIo.unobserve(e.target);
        const target = parseInt(e.target.getAttribute('data-count'), 10);
        const suffix = e.target.getAttribute('data-suffix') || '';
        if (reduceMotion) { e.target.textContent = target + suffix; return; }
        const duration = 900;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          e.target.textContent = Math.round(eased * target) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.5 });
    counters.forEach(c => countIo.observe(c));

    // cursor-reactive background glow (hero region)
    if (!reduceMotion) {
      document.addEventListener('pointermove', (e) => {
        document.body.style.setProperty('--mx', e.clientX + 'px');
        document.body.style.setProperty('--my', e.clientY + 'px');
      }, { passive: true });
    }

    // magnetic buttons
    if (!reduceMotion) {
      document.querySelectorAll('.magnetic').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
          const r = btn.getBoundingClientRect();
          const x = e.clientX - r.left - r.width / 2;
          const y = e.clientY - r.top - r.height / 2;
          btn.style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
        });
        btn.addEventListener('mouseleave', () => { btn.style.transform = 'translate(0,0)'; });
      });
    }

    // subtle 3D tilt + glow position on project cards
    if (!reduceMotion) {
      document.querySelectorAll('.proj-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          const px = e.clientX - r.left, py = e.clientY - r.top;
          const rx = ((py / r.height) - 0.5) * -6;
          const ry = ((px / r.width) - 0.5) * 6;
          card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
          card.style.setProperty('--px', px + 'px');
          card.style.setProperty('--py', py + 'px');
        });
        card.addEventListener('mouseleave', () => { card.style.transform = ''; });
      });
    }

    // mobile nav toggle (simple show/hide of links as a stacked menu)
    const toggle = document.querySelector('.nav-toggle');
    if (toggle) {
      toggle.addEventListener('click', () => {
        const links = document.querySelector('.nav-links');
        links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
      });
    }
  
