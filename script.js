(function () {
  'use strict';

  /* =========================================================
     DATA ARRAYS (Edit content here)
     ========================================================= */
  const ROLES_DATA = {
    flutter: {
      label: 'Flutter / Mobile',
      tagline:
        'I ship mobile and web products end to end: Flutter apps, Node.js APIs, MongoDB and AI integrations. Open to fresher SDE, Flutter and full-stack roles.',
      resumeUrl: 'assets/resumes/Tanuj_Darokar_Flutter.pdf',
      priorityTags: ['mobile', 'ai', 'full-stack', 'web']
    },
    web: {
      label: 'Full-Stack / Web',
      tagline:
        'I build responsive React.js web apps, RESTful Node.js & Express APIs, and MongoDB backends end to end. Open to fresher full-stack, web and SDE roles.',
      resumeUrl: 'assets/resumes/Tanuj_Darokar_Web.pdf',
      priorityTags: ['full-stack', 'web', 'ai', 'mobile']
    },
    sde: {
      label: 'SDE / Backend',
      tagline:
        'I engineer reliable backend services in Node.js, FastAPI and C++ with 400+ DSA problems solved. Open to fresher SDE, backend and full-stack roles.',
      resumeUrl: 'assets/resumes/Tanuj_Darokar_SDE.pdf',
      priorityTags: ['ai', 'full-stack', 'mobile', 'web']
    }
  };

  const SKILLS_DATA = [
    {
      header: 'LNG · 8',
      items: [
        { name: 'Dart', projects: 'Women SOS, Talent Match AI, Skill Bridge AI, AI Study Assistant' },
        { name: 'JavaScript ES6+', projects: 'Hospital Management, Hotel Booking System, CareerConnect, AppSphere' },
        { name: 'C++', projects: '400+ DSA Problems (LeetCode)' },
        { name: 'Python', projects: 'Talent Match AI, AppleSupport AI' },
        { name: 'HTML5', projects: 'CareerConnect, AppSphere' },
        { name: 'CSS3', projects: 'CareerConnect, AppSphere' }
      ]
    },
    {
      header: 'UI · 6',
      items: [
        { name: 'Flutter', projects: 'Women SOS, Talent Match AI, Skill Bridge AI, AI Study Assistant' },
        { name: 'React.js', projects: 'Hospital Management, Hotel Booking System, Zidio Intern' },
        { name: 'Bootstrap', projects: 'CareerConnect, Web Prototypes' },
        { name: 'Responsive Design', projects: 'AppSphere, CareerConnect, Hospital Management' },
        { name: 'Accessibility', projects: 'CareerConnect, AppSphere, Portfolio' }
      ]
    },
    {
      header: 'STATE · 5',
      items: [
        { name: 'Provider', projects: 'AI Study Assistant, Women SOS' },
        { name: 'Riverpod', projects: 'Skill Bridge AI, Talent Match AI' },
        { name: 'setState', projects: 'Flutter Core Components' },
        { name: 'Context API / Redux', projects: 'Hospital Management, Hotel Booking System' },
        { name: 'MVC', projects: 'Node.js & Express APIs' }
      ]
    },
    {
      header: 'API · 6',
      items: [
        { name: 'Node.js', projects: 'Women SOS, Hospital Management, Hotel Booking System, Zidio Intern' },
        { name: 'Express.js', projects: 'Skill Bridge AI, Hospital Management, Hotel Booking System' },
        { name: 'FastAPI', projects: 'AppleSupport AI' },
        { name: 'REST', projects: 'Women SOS, Hospital Management, Hotel Booking System, Zidio Intern' },
        { name: 'JWT Auth', projects: 'Talent Match AI, Hospital Management, Hotel Booking System' },
        { name: 'CRUD', projects: 'Hospital Management, Hotel Booking System, Zidio Intern' }
      ]
    },
    {
      header: 'DB + AI · 7',
      items: [
        { name: 'MongoDB', projects: 'Women SOS, Hospital Management, Hotel Booking System, Zidio Intern' },
        { name: 'Firestore', projects: 'Mobile Real-time Sync Prototypes' },
        { name: 'Gemini API', projects: 'Skill Bridge AI' },
        { name: 'Groq API', projects: 'AI Study Assistant' },
        { name: 'scikit-learn', projects: 'AppleSupport AI' },
        { name: 'FAISS', projects: 'AppleSupport AI' },
        { name: 'Sentence Transformers', projects: 'Talent Match AI' }
      ]
    },
    {
      header: 'TOOLS · 8',
      items: [
        { name: 'Git', projects: 'All Projects' },
        { name: 'GitHub', projects: 'All Projects, AppSphere' },
        { name: 'Postman', projects: 'Women SOS, Hospital Management, Hotel Booking System, AppleSupport AI' },
        { name: 'pytest', projects: 'AppleSupport AI' },
        { name: 'VS Code', projects: 'Web, Backend & AI Projects' },
        { name: 'Android Studio', projects: 'Women SOS, Talent Match AI, Skill Bridge AI, AI Study Assistant' },
        { name: 'Web Crypto API', projects: 'CareerConnect' },
        { name: 'CSP', projects: 'CareerConnect, AppSphere' }
      ]
    }
  ];

  // TODO: Replace placeholder GitHub and Live Demo URLs with your actual project repositories and live deployments.
  const PROJECTS_DATA = [
    {
      id: 'CASE-001',
      categoryLabel: 'CASE-001 · MOBILE',
      tags: ['mobile'],
      title: 'Women SOS',
      description: 'One-tap emergency alerts with live location shared to trusted contacts in under 10 seconds.',
      stack: ['Flutter', 'Node.js', 'MongoDB', 'OpenStreetMap'],
      problem: 'During emergencies, multi-step calling or messaging wastes critical seconds and fails to transmit real-time coordinates reliably.',
      solution: 'Built a single-tap Flutter SOS workflow backed by Node.js and MongoDB that resolves GPS coordinates on OpenStreetMap and dispatches alerts immediately.',
      outcome: 'Delivers live location and emergency notifications to trusted contacts in under 10 seconds.',
      githubUrl: 'https://github.com/placeholder-username/women-sos',
      demoUrl: 'https://example.com/women-sos'
    },
    {
      id: 'CASE-002',
      categoryLabel: 'CASE-002 · MOBILE + AI',
      tags: ['mobile', 'ai'],
      title: 'Talent Match AI',
      description: 'Resume screening and candidate ranking with semantic search across Admin, Recruiter and Candidate roles.',
      stack: ['Flutter', 'Python', 'JWT', 'Sentence Transformers'],
      problem: 'Keyword-based resume screening overlooks qualified candidates who phrase equivalent skills differently.',
      solution: 'Implemented semantic embedding matching with Sentence Transformers in Python and a role-based Flutter client secured by JWT authentication.',
      outcome: 'Ranks applicants by contextual skill similarity across Admin, Recruiter and Candidate workflows.',
      githubUrl: 'https://github.com/placeholder-username/talent-match-ai',
      demoUrl: 'https://example.com/talent-match-ai'
    },
    {
      id: 'CASE-003',
      categoryLabel: 'CASE-003 · MOBILE + AI',
      tags: ['mobile', 'ai'],
      title: 'Skill Bridge AI',
      description: 'Career growth app with Gemini-powered resume analysis, learning paths and interview prep chatbot.',
      stack: ['Flutter', 'Express', 'Gemini API'],
      problem: 'Students and freshers struggle to identify concrete skill gaps between their current resume and target engineering roles.',
      solution: 'Created a Flutter app connected to an Express.js service using Gemini API to analyze resumes, generate tailored roadmaps and run mock Q&A.',
      outcome: 'Provides structured gap reports, learning milestones and interactive interview practice in one mobile workspace.',
      githubUrl: 'https://github.com/placeholder-username/skill-bridge-ai',
      demoUrl: 'https://example.com/skill-bridge-ai'
    },
    {
      id: 'CASE-004',
      categoryLabel: 'CASE-004 · MOBILE + AI',
      tags: ['mobile', 'ai'],
      title: 'AI Study Assistant',
      description: 'Note summaries, quiz generation, study plans and progress analytics via the Groq API.',
      stack: ['Flutter', 'Provider', 'Groq API'],
      problem: 'Reviewing dense lecture notes manually makes active recall and consistent exam planning slow.',
      solution: 'Engineered a Flutter client with Provider state management integrated with low-latency Groq inference for instant summaries, quizzes and schedules.',
      outcome: 'Turns raw study notes into structured revision plans, practice quizzes and completion metrics.',
      githubUrl: 'https://github.com/placeholder-username/ai-study-assistant',
      demoUrl: 'https://example.com/ai-study-assistant'
    },
    {
      id: 'CASE-005',
      categoryLabel: 'CASE-005 · FULL-STACK',
      tags: ['full-stack'],
      title: 'Hospital Management',
      description: 'Patient registration, doctor scheduling and role-based access control.',
      stack: ['React', 'Node.js', 'MongoDB'],
      problem: 'Paper-based or fragmented clinic records cause scheduling conflicts and slow patient intake.',
      solution: 'Developed a MERN application separating Admin, Doctor and Patient views with protected routes, appointment slots and persistent records.',
      outcome: 'Streamlines intake, doctor availability tracking and role-scoped medical workflows.',
      githubUrl: 'https://github.com/placeholder-username/hospital-management',
      demoUrl: 'https://example.com/hospital-management'
    },
    {
      id: 'CASE-006',
      categoryLabel: 'CASE-006 · FULL-STACK',
      tags: ['full-stack'],
      title: 'Hotel Booking System',
      description: 'Real-time room availability, search filters, admin dashboard and payments.',
      stack: ['React', 'Node.js', 'MongoDB'],
      problem: 'Manual reservation tracking risks double-bookings and lacks instant price and amenity filtering.',
      solution: 'Built a full-stack React, Node.js and MongoDB booking platform with date-range availability checks, admin room management and payment flow.',
      outcome: 'Supports real-time room discovery, filtered search and end-to-end reservation management.',
      githubUrl: 'https://github.com/placeholder-username/hotel-booking-system',
      demoUrl: 'https://example.com/hotel-booking-system'
    },
    {
      id: 'CASE-007',
      categoryLabel: 'CASE-007 · AI + BACKEND',
      tags: ['ai'],
      title: 'AppleSupport AI',
      description: 'Support agent with query classification, semantic ticket retrieval, human escalation and a pytest-verified test bench.',
      stack: ['FastAPI', 'FAISS', 'scikit-learn'],
      problem: 'High-volume support queues require accurate triage between self-serve knowledge answers and urgent human escalations.',
      solution: 'Combined a scikit-learn query classifier, FAISS vector retrieval over support tickets and FastAPI endpoints with automated pytest verification.',
      outcome: 'Delivers fast semantic resolution with deterministic escalation paths verified by a pytest suite.',
      githubUrl: 'https://github.com/placeholder-username/applesupport-ai',
      demoUrl: 'https://example.com/applesupport-ai'
    },
    {
      id: 'CASE-008',
      categoryLabel: 'CASE-008 · WEB',
      tags: ['web'],
      title: 'CareerConnect',
      description: '40+ job and internship listings, multi-criteria filters and five-language support.',
      stack: ['JavaScript', 'Web Crypto', 'i18n'],
      problem: 'Early-career applicants need a fast, accessible job board that works across regional languages without heavy frameworks.',
      solution: 'Authored a vanilla JavaScript portal featuring multi-criteria filtering, Web Crypto utilities and a 5-language i18n dictionary.',
      outcome: 'Serves 40+ curated listings with instant filtering and localized UI switching.',
      githubUrl: 'https://github.com/placeholder-username/careerconnect',
      demoUrl: 'https://example.com/careerconnect'
    },
    {
      id: 'CASE-009',
      categoryLabel: 'CASE-009 · WEB',
      tags: ['web'],
      title: 'AppSphere',
      description: 'Showcase for 9+ Android, AI and web apps with live search, filters and dark/light themes.',
      stack: ['HTML/CSS/JS', 'Canvas', 'GitHub Pages'],
      problem: 'Presenting mobile, AI and web builds in a single place often feels cluttered without structured search and filtering.',
      solution: 'Created a zero-dependency static showcase with Canvas visuals, live search, category filters and theme switching deployed on GitHub Pages.',
      outcome: 'Catalogs 9+ shipped apps with instant client-side discovery and zero build overhead.',
      githubUrl: 'https://github.com/placeholder-username/appsphere',
      demoUrl: 'https://example.com/appsphere'
    }
  ];

  const CERTS_DATA = {
    certifications: [
      { key: 'CRED-01', value: 'MongoDB Certified Developer (2025)' },
      { key: 'CRED-02', value: 'Flutter Development Certification' },
      { key: 'CRED-03', value: 'J.P. Morgan & Accenture Software Engineering Virtual Experience (Forage)' }
    ],
    scoreboard: [
      { key: 'EVENT', value: 'Prompt Wars Hackathon' },
      { key: 'VENUE', value: 'Google Office, Gurugram (on-site)' },
      { key: 'DSA', value: '400+ problems solved in C++' },
      { key: 'LEETCODE', value: 'Tanuj_Darokar' }
    ]
  };

  const TYPEWRITER_ROLES = [
    'Flutter & Full-Stack Developer',
    'Software Engineer',
    'AI App Builder'
  ];

  const FILTER_LABELS = [
    { id: 'all', label: 'All' },
    { id: 'mobile', label: 'Mobile' },
    { id: 'ai', label: 'AI' },
    { id: 'full-stack', label: 'Full-stack' },
    { id: 'web', label: 'Web' }
  ];

  const FLAG_META = {
    logo: 'Logo sequence unlocked (5x click)',
    shell: 'Hidden shell accessed',
    konami: 'Konami code activated',
    sections: 'All portfolio sections visited',
    email: 'Contact email copied',
    filters: 'All project filters explored'
  };

  /* =========================================================
     STATE & SAFE STORAGE
     ========================================================= */
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let activeRole = 'flutter';
  let activeFilter = 'all';
  let logoClicks = 0;
  let lastModalTrigger = null;
  let lastShellTrigger = null;

  const visitedSections = new Set();
  const usedFilters = new Set(['all']);
  const unlockedFlags = new Set();

  function safeGetSession(key) {
    try {
      return window.sessionStorage.getItem(key);
    } catch (_err) {
      return null;
    }
  }

  function safeSetSession(key, value) {
    try {
      window.sessionStorage.setItem(key, value);
    } catch (_err) {
      /* Ignore storage quota or private mode restrictions */
    }
  }

  /* =========================================================
     TOASTS & FLAGS
     ========================================================= */
  const toastContainer = document.getElementById('toast-container');
  const flagsCounter = document.getElementById('flags-counter');

  function showToast(message) {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    window.setTimeout(function () {
      toast.remove();
    }, 3200);
  }

  function updateFlagsUI() {
    if (flagsCounter) {
      flagsCounter.textContent = 'FLAGS ' + unlockedFlags.size + '/6';
    }
  }

  function unlockFlag(flagKey) {
    if (unlockedFlags.has(flagKey)) return;
    unlockedFlags.add(flagKey);
    safeSetSession('td_flags', JSON.stringify(Array.from(unlockedFlags)));
    updateFlagsUI();
    showToast('FLAG ' + unlockedFlags.size + '/6: ' + (FLAG_META[flagKey] || flagKey));
  }

  (function restoreFlags() {
    const saved = safeGetSession('td_flags');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          parsed.forEach(function (k) {
            if (FLAG_META[k]) unlockedFlags.add(k);
          });
        }
      } catch (_err) {
        /* Ignore malformed JSON */
      }
    }
    updateFlagsUI();
  })();

  /* =========================================================
     BOOT PRELOADER
     ========================================================= */
  (function initBootScreen() {
    const bootScreen = document.getElementById('boot-screen');
    const bootFill = document.getElementById('boot-progress-fill');
    if (!bootScreen) return;

    if (prefersReducedMotion || safeGetSession('td_boot_seen') === '1') {
      bootScreen.classList.add('hidden');
      bootScreen.setAttribute('aria-hidden', 'true');
      return;
    }

    let dismissed = false;
    function dismissBoot() {
      if (dismissed) return;
      dismissed = true;
      safeSetSession('td_boot_seen', '1');
      bootScreen.classList.add('hidden');
      bootScreen.setAttribute('aria-hidden', 'true');
      document.removeEventListener('keydown', onBootKey);
    }

    function onBootKey() {
      dismissBoot();
    }

    window.requestAnimationFrame(function () {
      if (bootFill) bootFill.style.width = '100%';
    });

    bootScreen.addEventListener('click', dismissBoot);
    document.addEventListener('keydown', onBootKey);
    window.setTimeout(dismissBoot, 2500);
  })();

  /* =========================================================
     NAVBAR, MOBILE MENU & SCROLL PROGRESS
     ========================================================= */
  (function initNavAndScroll() {
    const progressFill = document.getElementById('scroll-progress-fill');
    const hamburger = document.getElementById('nav-hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLogo = document.getElementById('nav-logo');

    function updateProgress() {
      if (!progressFill) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      progressFill.style.width = pct.toFixed(2) + '%';
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();

    if (hamburger && navMenu) {
      hamburger.addEventListener('click', function () {
        const isOpen = navMenu.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });

      navMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          navMenu.classList.remove('open');
          hamburger.setAttribute('aria-expanded', 'false');
        });
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && navMenu.classList.contains('open')) {
          navMenu.classList.remove('open');
          hamburger.setAttribute('aria-expanded', 'false');
          hamburger.focus();
        }
      });
    }

    if (navLogo) {
      navLogo.addEventListener('click', function () {
        logoClicks += 1;
        if (logoClicks >= 5) {
          unlockFlag('logo');
        }
      });
    }
  })();

  /* =========================================================
     LIVE IST CLOCK
     ========================================================= */
  (function initISTClock() {
    const clockEl = document.getElementById('ist-clock');
    if (!clockEl) return;

    const formatter = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });

    function tick() {
      clockEl.textContent = formatter.format(new Date()) + ' IST';
    }

    tick();
    window.setInterval(tick, 1000);
  })();

  /* =========================================================
     TYPEWRITER
     ========================================================= */
  (function initTypewriter() {
    const target = document.getElementById('typewriter-text');
    if (!target) return;

    if (prefersReducedMotion) {
      target.textContent = TYPEWRITER_ROLES[0];
      return;
    }

    let roleIdx = 0;
    let charIdx = TYPEWRITER_ROLES[0].length;
    let deleting = false;

    function step() {
      const current = TYPEWRITER_ROLES[roleIdx];
      if (!deleting) {
        if (charIdx < current.length) {
          charIdx += 1;
          target.textContent = current.slice(0, charIdx);
          window.setTimeout(step, 55);
        } else {
          deleting = true;
          window.setTimeout(step, 1800);
        }
      } else {
        if (charIdx > 0) {
          charIdx -= 1;
          target.textContent = current.slice(0, charIdx);
          window.setTimeout(step, 32);
        } else {
          deleting = false;
          roleIdx = (roleIdx + 1) % TYPEWRITER_ROLES.length;
          window.setTimeout(step, 350);
        }
      }
    }

    window.setTimeout(step, 1800);
  })();

  /* =========================================================
     STATS COUNT-UP & REVEAL ON SCROLL
     ========================================================= */
  (function initObservers() {
    const reveals = document.querySelectorAll('.reveal');
    const statValues = document.querySelectorAll('.stat-value[data-target]');
    const sections = ['about', 'experience', 'skills', 'projects', 'certs', 'contact'];

    function animateStat(el) {
      if (el.dataset.counted === '1') return;
      el.dataset.counted = '1';
      const target = Number(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      if (prefersReducedMotion || !target) {
        el.textContent = target + suffix;
        return;
      }
      const duration = 900;
      const start = performance.now();
      function frame(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (progress < 1) {
          window.requestAnimationFrame(frame);
        } else {
          el.textContent = target + suffix;
        }
      }
      window.requestAnimationFrame(frame);
    }

    if (typeof window.IntersectionObserver !== 'function') {
      reveals.forEach(function (el) { el.classList.add('is-visible'); });
      statValues.forEach(animateStat);
      return;
    }

    const revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        entry.target.querySelectorAll('.stat-value[data-target]').forEach(animateStat);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    reveals.forEach(function (el) { revealObserver.observe(el); });

    const sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        if (id && !visitedSections.has(id)) {
          visitedSections.add(id);
          if (visitedSections.size === sections.length) {
            unlockFlag('sections');
          }
        }
      });
    }, { threshold: 0.25 });

    sections.forEach(function (id) {
      const node = document.getElementById(id);
      if (node) sectionObserver.observe(node);
    });
  })();

  /* =========================================================
     RENDER SKILLS, PROJECTS & CERTS
     ========================================================= */
  function renderSkills() {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;
    grid.innerHTML = '';

    SKILLS_DATA.forEach(function (group) {
      const card = document.createElement('div');
      card.className = 'card reveal is-visible';

      const head = document.createElement('p');
      head.className = 'skill-card-head';
      head.textContent = group.header;

      const list = document.createElement('div');
      list.className = 'chip-list';

      group.items.forEach(function (skill) {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'chip skill-chip';
        chip.textContent = skill.name;

        const tooltip = document.createElement('span');
        tooltip.className = 'skill-tooltip';
        tooltip.setAttribute('role', 'tooltip');
        tooltip.textContent = 'USED IN: ' + skill.projects;

        chip.appendChild(tooltip);
        list.appendChild(chip);
      });

      card.appendChild(head);
      card.appendChild(list);
      grid.appendChild(card);
    });
  }

  function getOrderedProjects() {
    const roleCfg = ROLES_DATA[activeRole] || ROLES_DATA.flutter;
    const priority = roleCfg.priorityTags;

    return PROJECTS_DATA.slice().sort(function (a, b) {
      const aRank = Math.min.apply(null, a.tags.map(function (t) {
        const idx = priority.indexOf(t);
        return idx === -1 ? 99 : idx;
      }));
      const bRank = Math.min.apply(null, b.tags.map(function (t) {
        const idx = priority.indexOf(t);
        return idx === -1 ? 99 : idx;
      }));
      if (aRank !== bRank) return aRank - bRank;
      return PROJECTS_DATA.indexOf(a) - PROJECTS_DATA.indexOf(b);
    });
  }

  function getFilteredProjects() {
    const ordered = getOrderedProjects();
    if (activeFilter === 'all') return ordered;
    return ordered.filter(function (p) {
      return p.tags.indexOf(activeFilter) !== -1;
    });
  }

  function updateFilterLabels(count) {
    const buttons = document.querySelectorAll('#project-filters .filter-chip');
    buttons.forEach(function (btn) {
      const filterId = btn.dataset.filter;
      const meta = FILTER_LABELS.find(function (f) { return f.id === filterId; });
      const baseLabel = meta ? meta.label : filterId;
      const isActive = filterId === activeFilter;

      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      btn.textContent = isActive ? baseLabel + ' · ' + count : baseLabel;
    });
  }

  function renderProjects(animate) {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const list = getFilteredProjects();
    updateFilterLabels(list.length);

    const commit = function () {
      grid.innerHTML = '';
      list.forEach(function (proj) {
        const card = document.createElement('article');
        card.className = 'card project-card';

        const band = document.createElement('div');
        band.className = 'project-band';
        const caseSpan = document.createElement('span');
        caseSpan.className = 'project-case';
        caseSpan.textContent = proj.categoryLabel;
        band.appendChild(caseSpan);

        const body = document.createElement('div');
        body.className = 'project-body';

        const title = document.createElement('h3');
        title.className = 'project-title';
        title.textContent = proj.title;

        const desc = document.createElement('p');
        desc.className = 'project-desc';
        desc.textContent = proj.description;

        const stackList = document.createElement('div');
        stackList.className = 'chip-list';
        proj.stack.forEach(function (tech) {
          const c = document.createElement('span');
          c.className = 'chip';
          c.textContent = tech;
          stackList.appendChild(c);
        });

        const actions = document.createElement('div');
        actions.className = 'project-actions';

        const reportBtn = document.createElement('button');
        reportBtn.type = 'button';
        reportBtn.className = 'btn btn-primary report-btn';
        reportBtn.dataset.projectId = proj.id;
        reportBtn.textContent = 'View Report';

        const ghLink = document.createElement('a');
        ghLink.href = proj.githubUrl;
        ghLink.target = '_blank';
        ghLink.rel = 'noopener noreferrer';
        ghLink.className = 'btn btn-secondary';
        ghLink.textContent = 'GitHub';

        const demoLink = document.createElement('a');
        demoLink.href = proj.demoUrl;
        demoLink.target = '_blank';
        demoLink.rel = 'noopener noreferrer';
        demoLink.className = 'btn btn-secondary';
        demoLink.textContent = 'Live Demo';

        actions.appendChild(reportBtn);
        actions.appendChild(ghLink);
        actions.appendChild(demoLink);

        body.appendChild(title);
        body.appendChild(desc);
        body.appendChild(stackList);
        body.appendChild(actions);

        card.appendChild(band);
        card.appendChild(body);
        grid.appendChild(card);
      });
    };

    if (animate && !prefersReducedMotion && grid.children.length > 0) {
      Array.from(grid.children).forEach(function (c) {
        c.classList.add('filtering-out');
      });
      window.setTimeout(commit, 150);
    } else {
      commit();
    }
  }

  function renderCerts() {
    const grid = document.getElementById('certs-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const sections = [
      { title: 'CERTIFICATIONS', rows: CERTS_DATA.certifications },
      { title: 'SCOREBOARD', rows: CERTS_DATA.scoreboard }
    ];

    sections.forEach(function (sec) {
      const card = document.createElement('div');
      card.className = 'card reveal is-visible';

      const head = document.createElement('h3');
      head.className = 'card-mono-label';
      head.textContent = sec.title;
      card.appendChild(head);

      sec.rows.forEach(function (r) {
        const row = document.createElement('div');
        row.className = 'kv-row';

        const keyEl = document.createElement('span');
        keyEl.className = 'kv-key';
        keyEl.textContent = r.key;

        const valEl = document.createElement('span');
        valEl.className = 'kv-val';
        valEl.textContent = r.value;

        row.appendChild(keyEl);
        row.appendChild(valEl);
        card.appendChild(row);
      });

      grid.appendChild(card);
    });
  }

  renderSkills();
  renderCerts();

  /* =========================================================
     ROLE SWITCHER & FILTER CHIPS
     ========================================================= */
  (function initRoleAndFilters() {
    const taglineEl = document.getElementById('hero-tagline');
    const resumeBtn = document.getElementById('nav-resume-btn');
    const roleBtns = document.querySelectorAll('.role-chip');
    const filterContainer = document.getElementById('project-filters');

    function applyRole(roleKey, persist) {
      if (!ROLES_DATA[roleKey]) return;
      activeRole = roleKey;
      const cfg = ROLES_DATA[roleKey];

      if (taglineEl) taglineEl.textContent = cfg.tagline;
      if (resumeBtn) resumeBtn.setAttribute('href', cfg.resumeUrl);

      roleBtns.forEach(function (btn) {
        const isMatch = btn.dataset.role === roleKey;
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      });

      if (persist) {
        safeSetSession('td_active_role', roleKey);
      }

      renderProjects(true);
    }

    const savedRole = safeGetSession('td_active_role');
    if (savedRole && ROLES_DATA[savedRole]) {
      activeRole = savedRole;
    }

    applyRole(activeRole, false);

    roleBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyRole(btn.dataset.role, true);
      });
    });

    if (filterContainer) {
      filterContainer.addEventListener('click', function (e) {
        const btn = e.target.closest('.filter-chip');
        if (!btn) return;
        const filter = btn.dataset.filter;
        if (!filter) return;
        activeFilter = filter;
        usedFilters.add(filter);
        if (usedFilters.size >= FILTER_LABELS.length) {
          unlockFlag('filters');
        }
        renderProjects(true);
      });
    }
  })();

  /* =========================================================
     ACCESSIBLE PROJECT REPORT MODAL
     ========================================================= */
  (function initProjectModal() {
    const modal = document.getElementById('project-modal');
    const panel = modal ? modal.querySelector('.modal-panel') : null;
    const closeBtn = document.getElementById('modal-close-btn');
    const projectsGrid = document.getElementById('projects-grid');

    if (!modal || !panel || !closeBtn || !projectsGrid) return;

    function getFocusable(container) {
      return Array.from(
        container.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])')
      );
    }

    function openModal(projectId, triggerEl) {
      const proj = PROJECTS_DATA.find(function (p) { return p.id === projectId; });
      if (!proj) return;

      lastModalTrigger = triggerEl || document.activeElement;
      document.getElementById('modal-case-id').textContent = proj.categoryLabel;
      document.getElementById('modal-title').textContent = proj.title;
      document.getElementById('modal-problem').textContent = proj.problem;
      document.getElementById('modal-solution').textContent = proj.solution;
      document.getElementById('modal-outcome').textContent = proj.outcome;

      const stackWrap = document.getElementById('modal-stack');
      stackWrap.innerHTML = '';
      proj.stack.forEach(function (tech) {
        const c = document.createElement('span');
        c.className = 'chip';
        c.textContent = tech;
        stackWrap.appendChild(c);
      });

      document.getElementById('modal-github-link').setAttribute('href', proj.githubUrl);
      document.getElementById('modal-demo-link').setAttribute('href', proj.demoUrl);

      modal.hidden = false;
      closeBtn.focus();
    }

    function closeModal() {
      modal.hidden = true;
      if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
        lastModalTrigger.focus();
      }
      lastModalTrigger = null;
    }

    projectsGrid.addEventListener('click', function (e) {
      const btn = e.target.closest('.report-btn');
      if (!btn) return;
      openModal(btn.dataset.projectId, btn);
    });

    closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });

    modal.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
        return;
      }
      if (e.key === 'Tab') {
        const focusables = getFocusable(panel);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  })();

  /* =========================================================
     CONTACT TERMINAL TYPE-IN, COPY EMAIL & FORM
     ========================================================= */
  (function initContactSection() {
    const cmdEl = document.getElementById('contact-term-cmd');
    const copyBtn = document.getElementById('copy-email-btn');
    const form = document.getElementById('contact-form');
    const statusEl = document.getElementById('form-status');

    if (cmdEl && !prefersReducedMotion) {
      const fullCmd = 'tanuj@dev:~$ ./contact --list';
      cmdEl.textContent = '';
      let i = 0;
      const timer = window.setInterval(function () {
        i += 1;
        cmdEl.textContent = fullCmd.slice(0, i);
        if (i >= fullCmd.length) window.clearInterval(timer);
      }, 36);
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        const email = 'tanujdarokar777@gmail.com';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).catch(function () { /* fallback ignored */ });
        }
        showToast('Copied ' + email);
        unlockFlag('email');
      });
    }

    if (form && statusEl) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const message = document.getElementById('contact-message').value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!name || !emailPattern.test(email) || message.length < 4) {
          statusEl.className = 'form-status error';
          statusEl.textContent = 'Please enter a valid name, email address, and message.';
          return;
        }

        const subject = encodeURIComponent('Portfolio inquiry from ' + name);
        const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
        window.location.href = 'mailto:tanujdarokar777@gmail.com?subject=' + subject + '&body=' + body;

        statusEl.className = 'form-status';
        statusEl.textContent = 'Message prepared in your email client. Thank you for reaching out!';
        showToast('Opening mail client...');
        form.reset();
      });
    }
  })();

  /* =========================================================
     HIDDEN TERMINAL SHELL & KONAMI CODE
     ========================================================= */
  (function initShellAndKonami() {
    const shell = document.getElementById('shell-overlay');
    const output = document.getElementById('shell-output');
    const form = document.getElementById('shell-form');
    const input = document.getElementById('shell-input');
    const closeBtn = document.getElementById('shell-close-btn');
    const footerTrigger = document.getElementById('footer-shell-btn');

    if (!shell || !output || !form || !input || !closeBtn) return;

    function appendLine(text, isCmd) {
      const p = document.createElement('p');
      if (isCmd) p.className = 'shell-cmd-echo';
      p.textContent = text;
      output.appendChild(p);
      output.scrollTop = output.scrollHeight;
    }

    function openShell(trigger) {
      lastShellTrigger = trigger || document.activeElement;
      shell.hidden = false;
      if (output.children.length === 0) {
        appendLine('TD//DEV interactive shell. Type "help" for available commands.', false);
      }
      input.focus();
      unlockFlag('shell');
    }

    function closeShell() {
      shell.hidden = true;
      if (lastShellTrigger && typeof lastShellTrigger.focus === 'function') {
        lastShellTrigger.focus();
      }
      lastShellTrigger = null;
    }

    function runCommand(raw) {
      const cmd = raw.trim().toLowerCase();
      appendLine('tanuj@dev:~$ ' + raw, true);
      if (!cmd) return;

      switch (cmd) {
        case 'help':
          appendLine('Commands: help, whoami, skills, projects, experience, contact, resume, clear, exit', false);
          break;
        case 'whoami':
          appendLine('Tanuj Darokar — Flutter & Full-Stack Developer | B.Tech CSE (Parul University) | Web Developer Intern @ Zidio Development', false);
          break;
        case 'skills':
          SKILLS_DATA.forEach(function (g) {
            appendLine(g.header + ': ' + g.items.map(function (i) { return i.name; }).join(', '), false);
          });
          break;
        case 'projects':
          PROJECTS_DATA.forEach(function (p) {
            appendLine(p.id + ' — ' + p.title + ' [' + p.stack.join(', ') + ']', false);
          });
          break;
        case 'experience':
          appendLine('Web Developer Intern · Zidio Development · Oct 2026 – Present (Expected Jan 2027) · Node.js, Express.js, MongoDB, React.js', false);
          break;
        case 'contact':
          appendLine('Email: tanujdarokar777@gmail.com | Phone: +91-8602406106 | Base: Pandhurna, MP, India', false);
          break;
        case 'resume':
          appendLine('Active role (' + ROLES_DATA[activeRole].label + '): ' + ROLES_DATA[activeRole].resumeUrl, false);
          appendLine('All resumes: Tanuj_Darokar_Flutter.pdf, Tanuj_Darokar_Web.pdf, Tanuj_Darokar_SDE.pdf', false);
          break;
        case 'clear':
          output.innerHTML = '';
          break;
        case 'exit':
          closeShell();
          break;
        default:
          appendLine('Unknown command: ' + cmd + '. Type "help" to list commands.', false);
      }
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const val = input.value;
      input.value = '';
      runCommand(val);
    });

    closeBtn.addEventListener('click', closeShell);
    if (footerTrigger) {
      footerTrigger.addEventListener('click', function () {
        openShell(footerTrigger);
      });
    }

    shell.addEventListener('click', function (e) {
      if (e.target === shell) closeShell();
    });

    const konamiSeq = [
      'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
      'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
      'b', 'a'
    ];
    let konamiIdx = 0;

    document.addEventListener('keydown', function (e) {
      const tag = document.activeElement ? document.activeElement.tagName : '';
      const typing = tag === 'INPUT' || tag === 'TEXTAREA';

      if (e.key === 'Escape' && !shell.hidden) {
        e.preventDefault();
        closeShell();
        return;
      }

      if ((e.key === '~' || e.key === '`') && !typing) {
        e.preventDefault();
        if (shell.hidden) {
          openShell(document.activeElement);
        } else {
          closeShell();
        }
        return;
      }

      if (!typing) {
        const expected = konamiSeq[konamiIdx];
        const pressed = e.key.length === 1 ? e.key.toLowerCase() : e.key;
        if (pressed === expected) {
          konamiIdx += 1;
          if (konamiIdx === konamiSeq.length) {
            konamiIdx = 0;
            unlockFlag('konami');
          }
        } else {
          konamiIdx = pressed === konamiSeq[0] ? 1 : 0;
        }
      }
    });
  })();
})();
