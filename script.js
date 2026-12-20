/* ==========================================================================
   TD/OS v1.0.26 — DEVELOPER BUILD CONSOLE ENGINE (JS)
   ========================================================================== */

(function () {
  'use strict';

  /* ==========================================================================
     01. STRUCTURED DATA ARRAYS (EASY CONTENT UPDATES)
     ========================================================================== */

  // Capability Matrix Skills
  var SKILLS_DATA = [
    {
      code: "LNG / UI",
      title: "Languages & UI",
      skills: [
        { name: "Dart", projects: ["Women SOS", "Talent Match AI", "Skill Bridge AI", "AI Study Assistant"] },
        { name: "JavaScript", projects: ["Hospital Management System", "Hotel Booking System", "Talent Match AI"] },
        { name: "C++", projects: ["350+ DSA Solutions", "Algorithmic Logic"] },
        { name: "HTML5 & CSS3", projects: ["Portfolio Website", "Web Hubs"] },
        { name: "Flutter", projects: ["Women SOS", "Talent Match AI", "Skill Bridge AI", "AI Study Assistant"] },
        { name: "React.js", projects: ["Hospital Management System", "Hotel Booking System", "AI Study Assistant"] },
        { name: "Bootstrap", projects: ["Admin Dashboards"] }
      ]
    },
    {
      code: "STATE / ARCH",
      title: "State & Architecture",
      skills: [
        { name: "Provider", projects: ["Women SOS", "AI Study Assistant"] },
        { name: "Riverpod", projects: ["Skill Bridge AI", "Flutter Mobile"] },
        { name: "Context API / Redux", projects: ["Hospital Management System", "Hotel Booking System"] },
        { name: "MVC Architecture", projects: ["Node.js Backends", "Express REST APIs"] }
      ]
    },
    {
      code: "API / SERVER",
      title: "Backend & Server Logic",
      skills: [
        { name: "Node.js", projects: ["Women SOS", "Talent Match AI", "Hospital Management", "Hotel Booking"] },
        { name: "Express.js", projects: ["REST Endpoints", "Modular Backends"] },
        { name: "REST API Design", projects: ["Women SOS", "Skill Bridge AI"] },
        { name: "JWT Authentication", projects: ["Talent Match AI", "Hospital Management"] },
        { name: "Python", projects: ["Talent Match AI NLP Pipelines"] }
      ]
    },
    {
      code: "DATA / STORE",
      title: "Databases & Storage",
      skills: [
        { name: "MongoDB", projects: ["Women SOS", "Talent Match AI", "Hospital Management", "Hotel Booking"] },
        { name: "Firebase Firestore", projects: ["Realtime Auth & Sync"] },
        { name: "Schema & Query Optimization", projects: ["Hospital Management Indexing"] }
      ]
    },
    {
      code: "AI / NLP",
      title: "AI Integration & ML",
      skills: [
        { name: "Gemini API", projects: ["Skill Bridge AI"] },
        { name: "Groq API", projects: ["AI Study Assistant"] },
        { name: "Sentence Transformers", projects: ["Talent Match AI (Candidate Ranking)"] }
      ]
    },
    {
      code: "TOOLS / DEV",
      title: "Dev Tools & Workflow",
      skills: [
        { name: "Git & GitHub", projects: ["Version Control Across All Projects"] },
        { name: "VS Code & Android Studio", projects: ["Primary IDEs"] },
        { name: "Postman", projects: ["API Testing & Documentation"] },
        { name: "Agile / SDLC", projects: ["Product Iteration Cycles"] }
      ]
    }
  ];

  // Projects Case Files
  var PROJECTS_DATA = [
    {
      id: "CASE-001",
      cat: "mobile",
      catLabel: "MOBILE · SAFETY",
      title: "Women SOS",
      shortDesc: "Real-time emergency alert system dispatching SOS alerts to trusted contacts in under 10 seconds with continuous live location tracking.",
      problem: "Traditional safety apps often fail in critical moments due to slow alert dispatch latency, unreliable location updates, or complex multi-step UI activation.",
      solution: "Engineered a low-latency alert system with continuous GPS coordinate streaming over lightweight REST APIs, coupled with silent background push notifications for emergency contacts.",
      outcome: "Dispatches panic alerts in under 10 seconds. Integrated with OpenStreetMap API for accurate real-time location mapping.",
      stack: ["Flutter", "Node.js", "Express", "MongoDB", "OpenStreetMap API"],
      githubUrl: "https://github.com/tanujdarokar",
      demoUrl: null,
      iconSvg: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>'
    },
    {
      id: "CASE-002",
      cat: "ai",
      catLabel: "AI · RECRUITMENT",
      title: "Talent Match AI",
      shortDesc: "AI recruitment platform utilizing Sentence Transformers for candidate ranking, semantic resume screening, and automated job matching.",
      problem: "Keyword-based ATS filters miss qualified candidates whose resumes use alternative phrasing or non-standard technical terms.",
      solution: "Implemented semantic vector embedding search via Python Sentence Transformers to match candidate skills with job descriptions beyond exact string matches.",
      outcome: "Dramatically improved match accuracy. Includes a recruiter dashboard secured with JWT-based authentication.",
      stack: ["Flutter", "Node.js", "Python", "MongoDB", "JWT"],
      githubUrl: "https://github.com/tanujdarokar/talentmatchai",
      demoUrl: null,
      iconSvg: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg>'
    },
    {
      id: "CASE-003",
      cat: "ai",
      catLabel: "AI · CAREER",
      title: "Skill Bridge AI",
      shortDesc: "Career development platform providing AI resume analysis, automated interview prep, and personalized skill learning paths via Gemini API.",
      problem: "Students and freshers lack personalized feedback on resume gaps and technical interview preparedness.",
      solution: "Leveraged Google Gemini API to analyze resume text against industry roles, generating tailored interview practice questions and learning roadmaps.",
      outcome: "Delivered instantaneous multi-turn career coaching and actionable resume improvement feedback.",
      stack: ["Flutter", "Express", "MongoDB", "Gemini API"],
      githubUrl: "https://github.com/tanujdarokar",
      demoUrl: null,
      iconSvg: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'
    },
    {
      id: "CASE-004",
      cat: "fullstack",
      catLabel: "FULL-STACK · HEALTHCARE",
      title: "Hospital Management System",
      shortDesc: "Full-stack healthcare operations platform managing patient registration, doctor schedules, and appointment workflows with role-based access.",
      problem: "Manual hospital record-keeping leads to booking conflicts, delayed patient care, and unindexed database bottlenecks.",
      solution: "Designed a modular Node/Express backend with indexed MongoDB queries and role-based JWT access control for administrators, doctors, and patients.",
      outcome: "Cut patient registration lookup latency and eliminated schedule overlaps across departments.",
      stack: ["React.js", "Node.js", "Express", "MongoDB"],
      githubUrl: "https://github.com/tanujdarokar",
      demoUrl: null,
      iconSvg: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>'
    },
    {
      id: "CASE-005",
      cat: "fullstack",
      catLabel: "FULL-STACK · TRAVEL",
      title: "Hotel Booking System",
      shortDesc: "Comprehensive reservation portal featuring real-time room availability, granular search filters, payment gateway, and an admin management dashboard.",
      problem: "Booking platforms need real-time synchronization between room inventory updates and customer checkout flows.",
      solution: "Built a responsive React interface connected to an Express backend supporting transaction-safe booking operations and administrative analytics.",
      outcome: "Scalable reservation engine capable of handling concurrent room lookups and inventory lockouts.",
      stack: ["React.js", "Node.js", "Express", "MongoDB"],
      githubUrl: "https://github.com/tanujdarokar",
      demoUrl: null,
      iconSvg: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="9" y1="3" x2="9" y2="21"/></svg>'
    },
    {
      id: "CASE-006",
      cat: "ai",
      catLabel: "AI · EDUCATION",
      title: "AI Study Assistant",
      shortDesc: "Intelligent note summarization, automated quiz generation, and personalized study progress tracking powered by the ultra-fast Groq API.",
      problem: "Students struggle to digest long lecture transcripts and convert study notes into active recall quizzes.",
      solution: "Integrated Groq Llama-3 API for sub-second text summarization and automated multiple-choice quiz extraction.",
      outcome: "Provides instant study guide synthesis and active retention testing with minimal API latency.",
      stack: ["Flutter", "React.js", "Groq API", "Provider"],
      githubUrl: "https://github.com/tanujdarokar",
      demoUrl: null,
      iconSvg: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>'
    }
  ];

  // Github Repositories
  var GITHUB_REPOS = [
    { name: "modern_election_app", desc: "Digital voting application concept with modern UI.", lang: "Dart" },
    { name: "T-Note-App", desc: "Note app with theme toggle, tasks & settings.", lang: "Dart" },
    { name: "carbanFootPrint", desc: "Carbon footprint awareness & tracking app.", lang: "Dart" },
    { name: "ai_assiatant_app", desc: "AI assistant application built in Flutter.", lang: "Dart" },
    { name: "E-Commerce", desc: "Flutter e-commerce store frontend & catalog.", lang: "Dart" },
    { name: "tic_tac_toe_clone", desc: "Classic interactive tic-tac-toe browser game.", lang: "JavaScript" },
    { name: "music_player_clone", desc: "Custom audio player web interface.", lang: "HTML" },
    { name: "login_signup_clone", desc: "Authentication UI web components.", lang: "CSS" }
  ];

  // Timeline Events
  var TIMELINE_DATA = [
    {
      date: "[2023 - 2027]",
      badge: "ACADEMIC",
      title: "B.Tech in Computer Science & Engineering (Core)",
      desc: "Parul University, Vadodara, Gujarat. Currently in 7th semester (CGPA 6.69 / 10). Focused on Data Structures, OOP, DBMS, Mobile Development & Operating Systems.",
      logPath: "/var/log/parul_university_cse.log"
    },
    {
      date: "[2024]",
      badge: "ACHIEVEMENT",
      title: "Prompt Wars Hackathon Finalist — Google Office, Gurugram",
      desc: "Selected to compete on-site at the Google Office in Gurugram, building advanced prompt engineering and generative AI workflows under competitive constraints.",
      logPath: "/var/log/google_hackathon_finalist.log"
    },
    {
      date: "[2025]",
      badge: "CERTIFIED",
      title: "MongoDB Certified Developer",
      desc: "Validated expertise in MongoDB schema design, indexing strategies, aggregation pipelines, and data modeling for high-scale applications.",
      logPath: "/var/log/mongodb_certification_2025.log"
    },
    {
      date: "[2024]",
      badge: "CERTIFIED",
      title: "Google Flutter Development Certification",
      desc: "Earned official certification covering reactive state management (Provider/Riverpod), cross-platform mobile UI engineering, and native hardware interop.",
      logPath: "/var/log/google_flutter_cert.log"
    },
    {
      date: "[2024]",
      badge: "VIRTUAL ENGAGEMENT",
      title: "Software Engineering Virtual Experience (J.P. Morgan & Accenture)",
      desc: "Completed virtual engineering programs covering architecture analysis, data visualizations, and software engineering best practices.",
      logPath: "/var/log/jpmorgan_accenture_virtual.log"
    },
    {
      date: "[ONGOING]",
      badge: "PROBLEM SOLVING",
      title: "400+ Data Structures & Algorithms Problems Solved in C++",
      desc: "Rigorous practice across online judge platforms covering Dynamic Programming, Graphs, Trees, Arrays, and Binary Search algorithms.",
      logPath: "/usr/bin/cpp_dsa_practice.log"
    }
  ];

  // Scoreboard Entries
  var SCOREBOARD_DATA = [
    { pos: "FINALIST", result: "On-Site Finalist", event: "Prompt Wars Hackathon", venue: "Google Office, Gurugram", year: "2024" },
    { pos: "CERTIFIED", result: "Certified Dev", event: "MongoDB Developer Exam", venue: "MongoDB University", year: "2025" },
    { pos: "CERTIFIED", result: "Certified Dev", event: "Flutter Developer Certification", venue: "Google", year: "2024" },
    { pos: "SOLVED", result: "400+ Problems", event: "C++ DSA Problem Solving", venue: "LeetCode / GFG", year: "2023-26" }
  ];

  // Certifications
  var CERTS_DATA = [
    {
      code: "CRED-01",
      title: "Flutter Development Certification",
      issuer: "Google",
      verifyUrl: "https://github.com/tanujdarokar"
    },
    {
      code: "CRED-02",
      title: "MongoDB Certified Developer",
      issuer: "MongoDB Inc. (2025)",
      verifyUrl: "https://github.com/tanujdarokar"
    },
    {
      code: "CRED-03",
      title: "Software Engineering Virtual Experience",
      issuer: "J.P. Morgan & Accenture",
      verifyUrl: "https://github.com/tanujdarokar"
    }
  ];

  /* ==========================================================================
     02. EASTER EGG FLAGS ENGINE (FLAGS 0/6)
     ========================================================================== */

  var TOTAL_FLAGS = 6;
  var unlockedFlags = new Set();

  function loadFlags() {
    try {
      var saved = localStorage.getItem('tdos_flags');
      if (saved) {
        JSON.parse(saved).forEach(function (f) { unlockedFlags.add(f); });
      }
    } catch (e) {}
    updateFlagWidget();
  }

  function saveFlags() {
    try {
      localStorage.setItem('tdos_flags', JSON.stringify(Array.from(unlockedFlags)));
    } catch (e) {}
    updateFlagWidget();
  }

  function unlockFlag(id, title) {
    if (!unlockedFlags.has(id)) {
      unlockedFlags.add(id);
      saveFlags();
      showToast("🚩 EASTER EGG UNLOCKED [" + unlockedFlags.size + "/" + TOTAL_FLAGS + "]: " + title);
    }
  }

  function updateFlagWidget() {
    var el = document.getElementById('flag-count');
    if (el) el.textContent = unlockedFlags.size;
  }

  /* ==========================================================================
     03. TOAST NOTIFICATION SYSTEM
     ========================================================================== */

  function showToast(message, duration) {
    duration = duration || 4000;
    var container = document.getElementById('toast-container');
    if (!container) return;

    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = '<span class="toast-dot"></span><span>' + message + '</span>';
    container.appendChild(toast);

    setTimeout(function () {
      toast.classList.add('dismissing');
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 300);
    }, duration);
  }

  /* ==========================================================================
     04. PRELOADER & BOOT SEQUENCE
     ========================================================================== */

  function initPreloader() {
    var bootScreen = document.getElementById('boot-screen');
    var bootBar = document.getElementById('boot-bar');
    if (!bootScreen) return;

    // Check session storage so preloader shows only once per session
    if (sessionStorage.getItem('tdos_booted') === 'true') {
      bootScreen.classList.add('dismissed');
      return;
    }

    var progress = 0;
    var interval = setInterval(function () {
      progress += 5;
      if (bootBar) bootBar.style.width = progress + '%';
      if (progress >= 100) {
        clearInterval(interval);
        dismissPreloader();
      }
    }, 100);

    function dismissPreloader() {
      clearInterval(interval);
      bootScreen.classList.add('dismissed');
      sessionStorage.setItem('tdos_booted', 'true');
    }

    // Skip on click or any keypress
    document.addEventListener('keydown', function onKey() {
      dismissPreloader();
      document.removeEventListener('keydown', onKey);
    }, { once: true });

    bootScreen.addEventListener('click', dismissPreloader, { once: true });
  }

  /* ==========================================================================
     05. HERO TYPEWRITER, IST CLOCK & CANVAS
     ========================================================================== */

  function initTypewriter() {
    var el = document.getElementById('typewriter');
    if (!el) return;

    var phrases = [
      "Flutter & Full-Stack Developer",
      "Software Engineer",
      "AI Product Builder (Gemini / Groq)",
      "Problem Solver (350+ DSA in C++)"
    ];
    var phraseIdx = 0;
    var charIdx = 0;
    var isDeleting = false;

    function type() {
      var current = phrases[phraseIdx];
      if (isDeleting) {
        charIdx--;
        el.textContent = current.substring(0, charIdx);
      } else {
        charIdx++;
        el.textContent = current.substring(0, charIdx);
      }

      var speed = isDeleting ? 40 : 80;
      if (!isDeleting && charIdx === current.length) {
        speed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        speed = 400;
      }
      setTimeout(type, speed);
    }
    type();
  }

  function initLiveClock() {
    var clockEl = document.getElementById('hero-clock');
    if (!clockEl) return;

    function update() {
      try {
        var now = new Date();
        clockEl.textContent = now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour12: false
        }) + " IST";
      } catch (e) {
        clockEl.textContent = new Date().toLocaleTimeString() + " IST";
      }
    }
    update();
    setInterval(update, 1000);
  }

  function initHeroCanvas() {
    var canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    function resize() {
      canvas.width = canvas.parentElement.offsetWidth || 400;
      canvas.height = canvas.parentElement.offsetHeight || 280;
    }
    resize();
    window.addEventListener('resize', resize);

    var nodes = [];
    var numNodes = 28;
    for (var i = 0; i < numNodes; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 2 + 1.5
      });
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      for (var a = 0; a < nodes.length; a++) {
        for (var b = a + 1; b < nodes.length; b++) {
          var dx = nodes[a].x - nodes[b].x;
          var dy = nodes[a].y - nodes[b].y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = "rgba(34, 211, 238, " + (1 - dist / 100) * 0.35 + ")";
            ctx.lineWidth = 1;
            ctx.moveTo(nodes[a].x, nodes[a].y);
            ctx.lineTo(nodes[b].x, nodes[b].y);
            ctx.stroke();
          }
        }
      }

      // Draw and update nodes
      nodes.forEach(function (n) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#22D3EE";
        ctx.shadowColor = "#22D3EE";
        ctx.shadowBlur = 6;
        ctx.fill();

        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
      });

      requestAnimationFrame(animate);
    }
    animate();
  }

  /* ==========================================================================
     06. NAVBAR, SCROLL SPY & SCROLL PROGRESS
     ========================================================================== */

  function initNavigation() {
    var progressEl = document.getElementById('scroll-progress');
    var hamburger = document.getElementById('nav-hamburger');
    var navMenu = document.getElementById('nav-menu');
    var navLinks = document.querySelectorAll('.nav-link');
    var logo = document.getElementById('nav-logo');

    // Scroll Progress
    window.addEventListener('scroll', function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
      if (progressEl) progressEl.style.width = pct + '%';
    }, { passive: true });

    // Hamburger Mobile Toggle
    if (hamburger && navMenu) {
      hamburger.addEventListener('click', function () {
        var isOpen = navMenu.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });

      navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
          navMenu.classList.remove('open');
          if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // ScrollSpy for Active Section Nav Links
    var sections = document.querySelectorAll('section[id]');
    if ('IntersectionObserver' in window) {
      var spyObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.getAttribute('id');
            navLinks.forEach(function (link) {
              var href = link.getAttribute('href');
              if (href === '#' + id) {
                link.classList.add('active');
              } else {
                link.classList.remove('active');
              }
            });
          }
        });
      }, { threshold: 0.2 });

      sections.forEach(function (sec) { spyObserver.observe(sec); });
    }

    // Logo Clicker Easter Egg (5 clicks)
    var logoClicks = 0;
    if (logo) {
      logo.addEventListener('click', function () {
        logoClicks++;
        if (logoClicks >= 5) {
          unlockFlag('logo_clicker', 'System Architect: Clicked TD//DEV 5 times!');
        }
      });
    }
  }

  /* ==========================================================================
     07. REVEAL ANIMATIONS & STAT COUNTERS
     ========================================================================== */

  function initRevealObserver() {
    var reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });

      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('in'); });
    }

    // Section Explorer Easter Egg (Tracking visited sections)
    var visitedSections = new Set();
    var allSections = document.querySelectorAll('section[id]');
    if ('IntersectionObserver' in window) {
      var sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            visitedSections.add(e.target.id);
            if (visitedSections.size >= 7) {
              unlockFlag('section_explorer', 'Dossier Inspector: Visited all 7 sections!');
            }
          }
        });
      }, { threshold: 0.3 });
      allSections.forEach(function (s) { sectionObserver.observe(s); });
    }

    // Stat Counters
    var statsBand = document.getElementById('stats-band');
    var counters = document.querySelectorAll('.stat-counter');
    var animated = false;

    function animateCounters() {
      if (animated) return;
      animated = true;
      counters.forEach(function (c) {
        var target = parseInt(c.dataset.target, 10) || 0;
        var suffix = c.dataset.suffix || '';
        var current = 0;
        var step = Math.max(1, Math.ceil(target / 40));
        var timer = setInterval(function () {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          c.textContent = current + suffix;
        }, 30);
      });
    }

    if (statsBand && 'IntersectionObserver' in window) {
      var statsIo = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          animateCounters();
          statsIo.unobserve(statsBand);
        }
      }, { threshold: 0.2 });
      statsIo.observe(statsBand);
    } else {
      animateCounters();
    }
  }

  /* ==========================================================================
     08. RENDER CAPABILITY MATRIX (SKILLS)
     ========================================================================== */

  function renderSkills() {
    var grid = document.getElementById('matrix-grid');
    if (!grid) return;

    var html = '';
    SKILLS_DATA.forEach(function (cat) {
      html += '<div class="matrix-card">';
      html += '  <div class="matrix-card-head">';
      html += '    <span class="matrix-code">' + cat.code + '</span>';
      html += '    <h3 class="matrix-title">' + cat.title + '</h3>';
      html += '    <span class="matrix-count">' + cat.skills.length + ' ITEMS</span>';
      html += '  </div>';
      html += '  <div class="matrix-pills">';
      cat.skills.forEach(function (sk) {
        var tooltip = 'USED IN: ' + sk.projects.join(', ');
        html += '<span class="skill-pill" tabindex="0" data-tooltip="' + tooltip + '">' + sk.name + '</span>';
      });
      html += '  </div>';
      html += '</div>';
    });
    grid.innerHTML = html;
  }

  /* ==========================================================================
     09. RENDER PROJECTS (CASE FILES) & MODAL & REPOS
     ========================================================================== */

  function renderProjects() {
    var grid = document.getElementById('projects-grid');
    if (!grid) return;

    var html = '';
    PROJECTS_DATA.forEach(function (p) {
      html += '<article class="proj-card" data-cat="' + p.cat + '" data-id="' + p.id + '">';
      html += '  <div class="proj-header">';
      html += '    <span class="proj-case-num">' + p.id + '</span>';
      html += '    <span class="proj-chip">' + p.catLabel + '</span>';
      html += '  </div>';
      html += '  <div class="proj-banner">';
      html +=      p.iconSvg;
      html += '  </div>';
      html += '  <h3 class="proj-title">' + p.title + '</h3>';
      html += '  <p class="proj-desc">' + p.shortDesc + '</p>';
      html += '  <div class="proj-stack-chips">';
      p.stack.forEach(function (st) {
        html += '<span class="stack-chip">' + st + '</span>';
      });
      html += '  </div>';
      html += '  <div class="proj-actions">';
      html += '    <button class="proj-btn report" data-report="' + p.id + '">View Report →</button>';
      html += '    <a href="' + p.githubUrl + '" target="_blank" rel="noopener" class="proj-btn github">GitHub ↗</a>';
      if (p.demoUrl) {
        html += '    <a href="' + p.demoUrl + '" target="_blank" rel="noopener" class="proj-btn github">Live Demo ↗</a>';
      }
      html += '  </div>';
      html += '</article>';
    });
    grid.innerHTML = html;

    // Repos Chips render
    var reposGrid = document.getElementById('repo-chips-grid');
    if (reposGrid) {
      var rHtml = '';
      GITHUB_REPOS.forEach(function (r) {
        rHtml += '<a href="https://github.com/tanujdarokar/' + r.name + '" target="_blank" rel="noopener" class="repo-chip-card">';
        rHtml += '  <span class="repo-title">' + r.name + ' ↗</span>';
        rHtml += '  <span class="repo-desc">' + r.desc + '</span>';
        rHtml += '  <span class="repo-lang">// ' + r.lang + '</span>';
        rHtml += '</a>';
      });
      reposGrid.innerHTML = rHtml;
    }

    initProjectFilters();
    initProjectModal();
  }

  function initProjectFilters() {
    var buttons = document.querySelectorAll('.filter-btn');
    var cards = document.querySelectorAll('.proj-card');
    var clickedFilters = new Set();

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.dataset.filter;
        clickedFilters.add(cat);

        buttons.forEach(function (b) {
          var isSel = (b === btn);
          b.classList.toggle('active', isSel);
          b.setAttribute('aria-pressed', isSel ? 'true' : 'false');
        });

        cards.forEach(function (c) {
          if (cat === 'all' || c.dataset.cat === cat) {
            c.hidden = false;
          } else {
            c.hidden = true;
          }
        });

        // Filter Pro Easter Egg check
        if (clickedFilters.size >= 4) {
          unlockFlag('filter_pro', 'Filter Specialist: Tested all project filters!');
        }
      });
    });
  }

  function initProjectModal() {
    var modal = document.getElementById('project-modal');
    var modalCaseNum = document.getElementById('modal-case-num');
    var modalTitle = document.getElementById('modal-title');
    var modalBody = document.getElementById('modal-body');
    var modalFooter = document.getElementById('modal-footer');
    var closeBtn = document.getElementById('modal-close');

    if (!modal) return;

    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-report]');
      if (btn) {
        var id = btn.dataset.report;
        var proj = PROJECTS_DATA.find(function (p) { return p.id === id; });
        if (proj) openModal(proj);
      }
    });

    function openModal(p) {
      if (modalCaseNum) modalCaseNum.textContent = p.id;
      if (modalTitle) modalTitle.textContent = p.title;

      var bHtml = '';
      bHtml += '<div><h4 class="modal-section-h4">// PROBLEM STATEMENT</h4><p>' + p.problem + '</p></div>';
      bHtml += '<div><h4 class="modal-section-h4">// ARCHITECTURAL SOLUTION</h4><p>' + p.solution + '</p></div>';
      bHtml += '<div><h4 class="modal-section-h4">// KEY OUTCOMES & METRICS</h4><p>' + p.outcome + '</p></div>';
      bHtml += '<div><h4 class="modal-section-h4">// TECH STACK UTILIZED</h4><div class="proj-stack-chips">';
      p.stack.forEach(function (s) { bHtml += '<span class="stack-chip">' + s + '</span>'; });
      bHtml += '</div></div>';
      if (modalBody) modalBody.innerHTML = bHtml;

      var fHtml = '<a href="' + p.githubUrl + '" target="_blank" rel="noopener" class="btn btn-primary">Open GitHub Repository ↗</a>';
      if (modalFooter) modalFooter.innerHTML = fHtml;

      modal.hidden = false;
    }

    function closeModal() {
      modal.hidden = true;
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
  }

  /* ==========================================================================
     10. RENDER TIMELINE, SCOREBOARD & CERTS
     ========================================================================== */

  function renderTimeline() {
    var wrap = document.getElementById('timeline-wrap');
    if (!wrap) return;

    var html = '';
    TIMELINE_DATA.forEach(function (t) {
      html += '<div class="timeline-item">';
      html += '  <div class="timeline-node"></div>';
      html += '  <div class="timeline-header">';
      html += '    <span class="timeline-date">' + t.date + '</span>';
      html += '    <span class="timeline-badge">' + t.badge + '</span>';
      html += '  </div>';
      html += '  <h3 class="timeline-title">' + t.title + '</h3>';
      html += '  <p class="timeline-desc">' + t.desc + '</p>';
      html += '  <span class="timeline-logpath">' + t.logPath + '</span>';
      html += '</div>';
    });
    wrap.innerHTML = html;
  }

  function renderScoreboard() {
    var body = document.getElementById('scoreboard-body');
    if (!body) return;

    var html = '';
    SCOREBOARD_DATA.forEach(function (row) {
      html += '<tr>';
      html += '  <td class="pos-cell">' + row.pos + '</td>';
      html += '  <td>' + row.result + '</td>';
      html += '  <td><strong>' + row.event + '</strong></td>';
      html += '  <td>' + row.venue + '</td>';
      html += '  <td>' + row.year + '</td>';
      html += '</tr>';
    });
    body.innerHTML = html;
  }

  function renderCerts() {
    var grid = document.getElementById('certs-grid');
    if (!grid) return;

    var html = '';
    CERTS_DATA.forEach(function (c) {
      html += '<div class="cert-card">';
      html += '  <div class="cert-header">';
      html += '    <span class="cert-code">' + c.code + '</span>';
      html += '    <span class="chip green">VERIFIED</span>';
      html += '  </div>';
      html += '  <h3 class="cert-title">' + c.title + '</h3>';
      html += '  <span class="cert-issuer">ISSUED BY: ' + c.issuer + '</span>';
      html += '  <a href="' + c.verifyUrl + '" target="_blank" rel="noopener" class="cert-verify">Verify Credential ↗</a>';
      html += '</div>';
    });
    grid.innerHTML = html;
  }

  /* ==========================================================================
     11. CONTACT COPY EMAIL & FORM VALIDATION
     ========================================================================== */

  function initContactForm() {
    var copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var email = "tanujdarokar777@gmail.com";
        navigator.clipboard.writeText(email).then(function () {
          showToast("Copied tanujdarokar777@gmail.com to clipboard!");
          unlockFlag('contact_sync', 'Communication Link: Copied email address!');
        }).catch(function () {
          showToast("Email: tanujdarokar777@gmail.com");
        });
      });
    }

    var form = document.getElementById('contact-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        var name = document.getElementById('form-name').value;
        var email = document.getElementById('form-email').value;
        var msg = document.getElementById('form-message').value;

        if (!name || !email || !msg) {
          e.preventDefault();
          showToast("Please complete all required fields.");
          return;
        }
        showToast("Opening mail client to dispatch message...");
      });
    }
  }

  /* ==========================================================================
     12. INTERACTIVE TERMINAL SHELL OVERLAY (PRESS ~ KEY)
     ========================================================================== */

  function initTerminalShell() {
    var overlay = document.getElementById('terminal-overlay');
    var screen = document.getElementById('term-screen');
    var input = document.getElementById('term-input');
    var closeBtn = document.getElementById('term-close-btn');

    var triggers = [
      document.getElementById('nav-shell-btn'),
      document.getElementById('hero-shell-trigger'),
      document.getElementById('footer-shell-btn')
    ];

    function openShell() {
      if (!overlay) return;
      overlay.hidden = false;
      if (input) input.focus();
      unlockFlag('shell_master', 'CLI Master: Opened terminal shell!');
    }

    function closeShell() {
      if (!overlay) return;
      overlay.hidden = true;
    }

    triggers.forEach(function (btn) {
      if (btn) btn.addEventListener('click', openShell);
    });

    if (closeBtn) closeBtn.addEventListener('click', closeShell);

    // Global Key Listener for `~` (backtick or tilde)
    document.addEventListener('keydown', function (e) {
      if (e.key === '`' || e.key === '~') {
        e.preventDefault();
        if (overlay && overlay.hidden) {
          openShell();
        } else {
          closeShell();
        }
      }
    });

    if (!input || !screen) return;

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var cmd = input.value.trim().toLowerCase();
        input.value = '';
        executeCommand(cmd);
      }
    });

    function printLine(text, className) {
      var div = document.createElement('div');
      div.className = 'term-line ' + (className || '');
      div.textContent = text;
      screen.appendChild(div);
      screen.scrollTop = screen.scrollHeight;
    }

    function executeCommand(cmd) {
      printLine("td-os@guest:~$ " + cmd, "prompt-echo");
      if (!cmd) return;

      switch (cmd) {
        case 'help':
          printLine("AVAILABLE COMMANDS:");
          printLine("  whoami      — Display profile overview");
          printLine("  skills      — List core technical skills");
          printLine("  projects    — View featured case files");
          printLine("  timeline    — Display education & milestones");
          printLine("  certs       — View credentials");
          printLine("  contact     — Output direct contact info");
          printLine("  flags       — Check collected easter egg flags");
          printLine("  matrix      — Render system ASCII matrix animation");
          printLine("  clear       — Clear terminal screen");
          printLine("  exit / quit — Close CLI terminal shell");
          break;

        case 'whoami':
          printLine("Tanuj Darokar — Flutter & Full-Stack Developer | Software Engineer");
          printLine("B.Tech CSE at Parul University (2023 - 2027) · 350+ DSA problems solved in C++.");
          printLine("Base: Pandhurna, MP, India · Open to relocation.");
          break;

        case 'skills':
          printLine("CAPABILITIES:");
          printLine("• Languages & UI: Flutter, Dart, React.js, C++, JS, HTML/CSS");
          printLine("• Backend & DB: Node.js, Express, MongoDB, Firebase, REST APIs");
          printLine("• AI Platforms: Gemini API, Groq API, Sentence Transformers");
          break;

        case 'projects':
          printLine("CASE FILES:");
          PROJECTS_DATA.forEach(function (p) {
            printLine("  [" + p.id + "] " + p.title + " (" + p.catLabel + ") — " + p.stack.join(', '));
          });
          break;

        case 'timeline':
          printLine("INCIDENT TIMELINE LOG:");
          TIMELINE_DATA.forEach(function (t) {
            printLine("  " + t.date + " " + t.title);
          });
          break;

        case 'certs':
          printLine("CREDENTIALS:");
          CERTS_DATA.forEach(function (c) {
            printLine("  " + c.code + ": " + c.title + " (" + c.issuer + ")");
          });
          break;

        case 'contact':
          printLine("CONTACT DISPATCH:");
          printLine("• Email: tanujdarokar777@gmail.com");
          printLine("• Phone: +91 86024 06106");
          printLine("• GitHub: https://github.com/tanujdarokar");
          printLine("• LinkedIn: https://linkedin.com/in/tanuj-darokar-626292288");
          break;

        case 'flags':
          printLine("EASTER EGG FLAGS: " + unlockedFlags.size + " / " + TOTAL_FLAGS + " UNLOCKED.");
          if (unlockedFlags.size === TOTAL_FLAGS) {
            printLine("🏆 CONGRATULATIONS! You unlocked all 6 flags!", "green-text");
          }
          break;

        case 'matrix':
          printLine("INITIALIZING MATRIX VISUALIZATION SYSTEM...", "green-text");
          printLine("01001000 01000001 01000011 01001011 01000101 01000100", "cyan-text");
          printLine("SYSTEM NOMINAL // ALL SYSTEMS OPERATIONAL", "green-text");
          break;

        case 'sudo':
          printLine("Permission denied: tanuj is the system administrator.", "cyan-text");
          break;

        case 'clear':
          screen.innerHTML = '';
          break;

        case 'exit':
        case 'quit':
          closeShell();
          break;

        default:
          printLine("Command not recognized: '" + cmd + "'. Type 'help' for available commands.", "cyan-text");
          break;
      }
    }
  }

  /* ==========================================================================
     13. KONAMI CODE EASTER EGG (UP UP DOWN DOWN LEFT RIGHT LEFT RIGHT B A)
     ========================================================================== */

  function initKonamiCode() {
    var konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    var konamiIdx = 0;

    document.addEventListener('keydown', function (e) {
      var key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      var targetKey = konamiCode[konamiIdx].length === 1 ? konamiCode[konamiIdx].toLowerCase() : konamiCode[konamiIdx];

      if (key === targetKey) {
        konamiIdx++;
        if (konamiIdx === konamiCode.length) {
          unlockFlag('konami_hacker', 'Hacker Elite: Entered Konami Code!');
          konamiIdx = 0;
        }
      } else {
        konamiIdx = 0;
      }
    });
  }

  /* ==========================================================================
     14. INIT APPLICATION
     ========================================================================== */

  document.addEventListener('DOMContentLoaded', function () {
    loadFlags();
    initPreloader();
    initTypewriter();
    initLiveClock();
    initHeroCanvas();
    initNavigation();
    initRevealObserver();
    renderSkills();
    renderProjects();
    renderTimeline();
    renderScoreboard();
    renderCerts();
    initContactForm();
    initTerminalShell();
    initKonamiCode();
  });

})();
