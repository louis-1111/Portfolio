/* ==========================================================================
   Louis Gaspal — Interactive Portfolio JavaScript
   Pure ES6, zero runtime dependencies.
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- 1. Preloader ---------- */
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloader-bar');

  requestAnimationFrame(() => {
    if (preloaderBar) preloaderBar.style.width = '100%';
  });

  const hidePreloader = () => {
    if (preloader && !preloader.classList.contains('loaded')) {
      preloader.classList.add('loaded');
    }
  };
  window.addEventListener('load', () => setTimeout(hidePreloader, 420));
  setTimeout(hidePreloader, 1200); // Safety fallback

  /* ---------- 2. Dynamic Footer Year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- 3. Theme Toggle (Dark / Light) ---------- */
  const themeToggle = document.getElementById('theme-toggle');
  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('lg-theme', isDark ? 'dark' : 'light');
    showToast(isDark ? 'Switched to Dark Mode' : 'Switched to Light Mode');
  };
  if (themeToggle) themeToggle.addEventListener('click', toggleTheme);

  /* ---------- 4. Mobile Navigation ---------- */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  const setMobileMenu = (open) => {
    if (!mobileMenu) return;
    mobileMenu.classList.toggle('hidden', !open);
    menuIconOpen?.classList.toggle('hidden', open);
    menuIconClose?.classList.toggle('hidden', !open);
    mobileMenuBtn?.setAttribute('aria-expanded', String(open));
  };

  mobileMenuBtn?.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.contains('hidden');
    setMobileMenu(isHidden);
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  /* ---------- 5. Scroll Progress, Timeline Line & Active Nav Spy ---------- */
  const scrollProgress = document.getElementById('scroll-progress');
  const terminalFab = document.getElementById('terminal-fab');
  const timelineContainer = document.getElementById('timeline-container');
  const timelineProgress = document.getElementById('timeline-progress');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;

    // Show floating terminal FAB only after scrolling past initial hero fold
    if (terminalFab) {
      const showFab = scrollTop > 320;
      terminalFab.classList.toggle('opacity-0', !showFab);
      terminalFab.classList.toggle('pointer-events-none', !showFab);
      terminalFab.classList.toggle('translate-y-3', !showFab);
      terminalFab.classList.toggle('opacity-100', showFab);
      terminalFab.classList.toggle('translate-y-0', showFab);
    }

    // Timeline vertical progress line
    if (timelineContainer && timelineProgress) {
      const rect = timelineContainer.getBoundingClientRect();
      const viewH = window.innerHeight;
      const start = viewH * 0.8;
      const total = rect.height;
      const progress = Math.max(0, Math.min(1, (start - rect.top) / Math.max(1, total)));
      timelineProgress.style.height = `${Math.round(progress * (total - 16))}px`;
    }

    // Active section highlight (force #contact when at bottom of page)
    let currentId = '';
    if (window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 40) {
      currentId = '#contact';
    } else {
      for (const sec of sections) {
        const top = sec.offsetTop - 160;
        if (scrollTop >= top) currentId = `#${sec.id}`;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === currentId);
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 6. Toast Helper & Copy to Clipboard ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy || '';
      const label = btn.dataset.copyLabel || 'Text';
      try {
        await navigator.clipboard.writeText(text);
        showToast(`${label} copied: ${text}`);
      } catch {
        // Fallback for restricted contexts
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(`${label} copied: ${text}`);
      }
    });
  });

  /* ---------- 7. Ambient Cursor Glow ---------- */
  const cursorGlow = document.getElementById('cursor-glow');
  if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
    let gx = window.innerWidth / 2;
    let gy = window.innerHeight / 2;
    let tx = gx;
    let ty = gy;

    window.addEventListener('mousemove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
    }, { passive: true });

    const animateGlow = () => {
      gx += (tx - gx) * 0.1;
      gy += (ty - gy) * 0.1;
      cursorGlow.style.transform = `translate3d(${gx}px, ${gy}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(animateGlow);
    };
    requestAnimationFrame(animateGlow);
  }

  /* ---------- 8. Interactive Spotlight Cards ---------- */
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });

  /* ---------- 9. 3D Hover Tilt Effect ---------- */
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateZ(0)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ---------- 10. Hero Typewriter Subtitle ---------- */
  const typewriterEl = document.getElementById('typewriter-text');
  const roles = [
    'Java Developer',
    'Core Java & OOP Enthusiast',
    'Front-End Builder',
    'Cybersecurity Project Contributor',
    'Quick Learner & Problem Solver',
  ];

  if (typewriterEl) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    const tick = () => {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        typewriterEl.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          return setTimeout(tick, 1800);
        }
        return setTimeout(tick, 68);
      } else {
        charIdx--;
        typewriterEl.textContent = current.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          return setTimeout(tick, 280);
        }
        return setTimeout(tick, 38);
      }
    };
    setTimeout(tick, 2000);
  }

  /* ---------- 11. Hero Network Mesh Canvas Animation ---------- */
  const canvas = document.getElementById('network-canvas');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let nodes = [];
    const mouse = { x: null, y: null, radius: 130 };

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      const count = Math.min(58, Math.max(24, Math.floor((width * height) / 18000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 1.1,
      }));
    };

    const heroSection = document.getElementById('home');
    heroSection?.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }, { passive: true });
    heroSection?.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains('dark');
      const dotColor = isDark ? 'rgba(52, 211, 153, 0.55)' : 'rgba(5, 150, 105, 0.42)';
      const lineRGB = isDark ? '34, 211, 238' : '5, 150, 105';

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 125) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${lineRGB}, ${(1 - dist / 125) * (isDark ? 0.22 : 0.16)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (md < mouse.radius) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - md / mouse.radius) * 0.45})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    requestAnimationFrame(draw);
  }

  /* ---------- 12. Scroll Reveal, Count-Up Stats & Skill Bars ---------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('is-visible');

        // Animate skill bars inside this revealed container
        el.querySelectorAll('.skill-bar-fill').forEach((bar) => {
          bar.style.width = bar.dataset.width || '0%';
        });

        // Animate stat counters inside this revealed container
        el.querySelectorAll('.counter').forEach((counter) => {
          if (counter.dataset.counted) return;
          counter.dataset.counted = 'true';
          const target = parseFloat(counter.dataset.target || '0');
          const decimals = parseInt(counter.dataset.decimals || '0', 10);
          const duration = 1200;
          const start = performance.now();

          const step = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            counter.textContent = (target * eased).toFixed(decimals);
            if (t < 1) requestAnimationFrame(step);
            else counter.textContent = target.toFixed(decimals);
          };
          requestAnimationFrame(step);
        });

        revealObserver.unobserve(el);
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  /* ---------- 13. Interactive Hero IDE Card ---------- */
  const ideTabs = document.querySelectorAll('.ide-tab');
  const idePanels = document.querySelectorAll('.ide-panel');
  const ideRunBtn = document.getElementById('ide-run-btn');
  const ideOutput = document.getElementById('ide-output');
  const ideStatus = document.getElementById('ide-status');
  let activeIdeTab = 'java';

  const ideOutputs = {
    java: 'Compiled LouisGaspal.java -> Ready for entry-level Java Developer interviews in Chennai!',
    sql: 'Query returned 5 core stack rows: Java (Core), SQL/MySQL, OOP, HTML5/CSS3, JavaScript.',
    sh: '[OK] Honeypot prototype: Capturing behavior, generating threat intel, blocking hostile IPs.',
  };

  ideTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeIdeTab = tab.dataset.ideTab;
      ideTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('bg-slate-800', active);
        t.classList.toggle('text-emerald-300', active);
        t.classList.toggle('text-slate-400', !active);
      });
      idePanels.forEach((p) => {
        p.classList.toggle('hidden', p.dataset.idePanel !== activeIdeTab);
      });
      if (ideStatus) ideStatus.textContent = '● ready';
    });
  });

  ideRunBtn?.addEventListener('click', () => {
    if (!ideOutput || !ideStatus) return;
    ideStatus.textContent = '● running...';
    ideStatus.className = 'text-amber-400';
    ideOutput.textContent = `> Executing ${activeIdeTab === 'java' ? 'Profile.java' : activeIdeTab === 'sql' ? 'skills.sql' : 'honeypot.sh'}...`;
    setTimeout(() => {
      ideStatus.textContent = '● exit 0';
      ideStatus.className = 'text-emerald-400';
      ideOutput.textContent = ideOutputs[activeIdeTab] || 'Execution complete.';
    }, 520);
  });

  /* ---------- 14. Skills Category Filter ---------- */
  const skillFilterBtns = document.querySelectorAll('.skill-filter-btn');
  const skillItems = document.querySelectorAll('.skill-item');

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.skillFilter;
      skillFilterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('bg-emerald-600', isActive);
        b.classList.toggle('text-white', isActive);
        b.classList.toggle('text-slate-600', !isActive);
        b.classList.toggle('dark:text-slate-300', !isActive);
      });

      skillItems.forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('is-hidden', !match);
        if (match) {
          item.classList.add('is-visible');
          item.querySelectorAll('.skill-bar-fill').forEach((bar) => {
            bar.style.width = '0%';
            requestAnimationFrame(() => {
              setTimeout(() => {
                bar.style.width = bar.dataset.width || '0%';
              }, 40);
            });
          });
        }
      });
    });
  });

  /* ---------- 15. Honeypot Interactive Concept Simulation ---------- */
  const simLog = document.getElementById('sim-log');
  const simProbesEl = document.getElementById('sim-probes');
  const simCapturedEl = document.getElementById('sim-captured');
  const simBlockedEl = document.getElementById('sim-blocked');
  const simShieldBadge = document.getElementById('sim-shield-badge');
  const nodeProbe = document.getElementById('node-probe');
  const nodeDecoy = document.getElementById('node-decoy');
  const nodeBlock = document.getElementById('node-block');

  let simProbes = 0;
  let simCaptured = 0;
  let simBlocked = 0;
  const fakeVectors = [
    { service: 'SSH-Decoy', ip: '203.0.113.42', label: 'Brute-force probe' },
    { service: 'HTTP-Decoy', ip: '198.51.100.19', label: 'Path scan attempt' },
    { service: 'SQL-Decoy', ip: '192.0.2.88', label: 'Injection signature' },
    { service: 'API-Decoy', ip: '203.0.113.77', label: 'Token replay test' },
  ];

  const appendSimLog = (html) => {
    if (!simLog) return;
    const row = document.createElement('div');
    row.innerHTML = html;
    simLog.appendChild(row);
    simLog.scrollTop = simLog.scrollHeight;
  };

  const highlightNode = (el, classes) => {
    if (!el) return;
    el.classList.add(...classes);
    setTimeout(() => el.classList.remove(...classes), 550);
  };

  const runSingleSimulation = () => {
    const v = fakeVectors[Math.floor(Math.random() * fakeVectors.length)];
    simProbes++;
    if (simProbesEl) simProbesEl.textContent = String(simProbes);
    if (simShieldBadge) simShieldBadge.textContent = 'ANALYZING';

    highlightNode(nodeProbe, ['border-rose-500', 'bg-rose-500/15']);
    appendSimLog(`<span class="text-rose-400">[probe]</span> ${v.ip} &rarr; ${v.label}`);

    setTimeout(() => {
      simCaptured++;
      if (simCapturedEl) simCapturedEl.textContent = String(simCaptured);
      highlightNode(nodeDecoy, ['border-cyan-400', 'bg-cyan-500/15']);
      appendSimLog(`<span class="text-cyan-400">[decoy]</span> Routed to emulated ${v.service}`);
    }, 340);

    setTimeout(() => {
      simBlocked++;
      if (simBlockedEl) simBlockedEl.textContent = String(simBlocked);
      highlightNode(nodeBlock, ['border-emerald-400', 'bg-emerald-500/15']);
      appendSimLog(`<span class="text-emerald-400">[block]</span> ${v.ip} blocked &amp; logged (demo)`);
      if (simShieldBadge) simShieldBadge.textContent = 'GUARDING';
    }, 700);
  };

  document.getElementById('sim-probe-btn')?.addEventListener('click', runSingleSimulation);
  document.getElementById('sim-burst-btn')?.addEventListener('click', () => {
    runSingleSimulation();
    setTimeout(runSingleSimulation, 380);
    setTimeout(runSingleSimulation, 760);
  });
  document.getElementById('sim-reset-btn')?.addEventListener('click', () => {
    simProbes = 0;
    simCaptured = 0;
    simBlocked = 0;
    if (simProbesEl) simProbesEl.textContent = '0';
    if (simCapturedEl) simCapturedEl.textContent = '0';
    if (simBlockedEl) simBlockedEl.textContent = '0';
    if (simLog) {
      simLog.innerHTML =
        '<div class="text-slate-500">[sys] Demo reset. Ready for simulated probes.</div>' +
        '<div class="text-emerald-400/90">[pqc] Conceptual secure logging layer active</div>';
    }
  });

  /* ---------- 16. Certification Card Highlight ---------- */
  const certDetailText = document.getElementById('cert-detail-text');
  document.querySelectorAll('.cert-card').forEach((card) => {
    card.addEventListener('click', () => {
      const title = card.querySelector('h3')?.textContent?.trim() || 'Certification';
      const focus = card.dataset.certFocus || '';
      if (certDetailText) {
        certDetailText.innerHTML = `<strong class="text-slate-900 dark:text-white">${title}:</strong> ${focus}`;
      }
      document.querySelectorAll('.cert-card').forEach((c) => c.classList.remove('ring-2', 'ring-emerald-500/60'));
      card.classList.add('ring-2', 'ring-emerald-500/60');
    });
  });

  /* ---------- 17. Print Resume Button ---------- */
  document.getElementById('print-resume-btn')?.addEventListener('click', () => {
    window.print();
  });

  /* ---------- 18. Contact Form (Mailto Composer) ---------- */
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sender-name').value.trim();
    const email = document.getElementById('sender-email').value.trim();
    const subject = document.getElementById('sender-subject').value.trim();
    const message = document.getElementById('sender-message').value.trim();

    if (!name || !email || !subject || !message) {
      if (formFeedback) {
        formFeedback.textContent = 'Please complete all fields before composing the email.';
        formFeedback.className = 'text-xs text-rose-500';
      }
      return;
    }

    const body = `${message}\n\n---\nFrom: ${name} (${email})`;
    const mailto = `mailto:louisgaspal@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;

    if (formFeedback) {
      formFeedback.textContent = 'Opening your email app with the pre-filled message!';
      formFeedback.className = 'text-xs text-emerald-600 dark:text-emerald-400';
    }
    showToast('Draft ready in your email app');
  });

  /* ---------- 19. Project Modal ---------- */
  const projectModal = document.getElementById('project-modal');
  const openProjectModal = () => projectModal?.classList.add('open');
  const closeProjectModal = () => projectModal?.classList.remove('open');

  document.getElementById('open-project-modal')?.addEventListener('click', openProjectModal);
  document.getElementById('close-project-modal')?.addEventListener('click', closeProjectModal);
  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  /* ---------- 20. Interactive CLI Terminal Modal ---------- */
  const terminalModal = document.getElementById('terminal-modal');
  const terminalHistory = document.getElementById('terminal-history');
  const terminalForm = document.getElementById('terminal-form');
  const terminalInput = document.getElementById('terminal-input');

  const openTerminal = () => {
    terminalModal?.classList.add('open');
    setTimeout(() => terminalInput?.focus(), 120);
  };
  const closeTerminal = () => terminalModal?.classList.remove('open');

  document.getElementById('open-terminal-btn')?.addEventListener('click', openTerminal);
  document.getElementById('hero-terminal-btn')?.addEventListener('click', openTerminal);
  document.getElementById('mobile-terminal-btn')?.addEventListener('click', () => {
    setMobileMenu(false);
    openTerminal();
  });
  document.getElementById('terminal-fab')?.addEventListener('click', openTerminal);
  document.getElementById('close-terminal-modal')?.addEventListener('click', closeTerminal);
  terminalModal?.addEventListener('click', (e) => {
    if (e.target === terminalModal) closeTerminal();
  });

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (terminalModal?.classList.contains('open')) closeTerminal();
      else openTerminal();
    } else if (e.key === 'Escape') {
      closeTerminal();
      closeProjectModal();
    }
  });

  const appendTerminalLine = (html) => {
    if (!terminalHistory) return;
    const div = document.createElement('div');
    div.className = 'block w-full text-slate-100';
    div.innerHTML = html;
    terminalHistory.appendChild(div);
    requestAnimationFrame(() => {
      terminalHistory.scrollTop = terminalHistory.scrollHeight;
    });
  };

  const escapeHtml = (str) =>
    str.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  const commands = {
    help: () =>
      [
        '<span class="text-cyan-300">Available commands:</span>',
        '  <span class="text-white">about</span>       - Short professional summary',
        '  <span class="text-white">skills</span>      - Technical skill stack',
        '  <span class="text-white">project</span>     - Final year cybersecurity project',
        '  <span class="text-white">experience</span>  - Internship experience',
        '  <span class="text-white">education</span>   - Academic credentials',
        '  <span class="text-white">certs</span>       - Certifications list',
        '  <span class="text-white">contact</span>     - Email, phone, GitHub & LinkedIn',
        '  <span class="text-white">simulate</span>    - Trigger a honeypot demo probe',
        '  <span class="text-white">theme</span>       - Toggle dark/light mode',
        '  <span class="text-white">clear</span>       - Clear terminal screen',
      ].join('<br/>'),
    about: () =>
      'Louis Gaspal — Java Developer | Full-Stack (Fresher) based in Chennai. B.E. CSE graduate with foundations in Java (Core), OOP, SQL, HTML5/CSS3/JS, and an AI-driven Linux honeypot project.',
    skills: () =>
      'Languages: Java (Core), SQL, JavaScript<br/>Core: OOP, Relational DB (MySQL)<br/>Web: HTML5, CSS3, Responsive Web Design<br/>Tools: Git, GitHub, Visual Studio, Supabase, Linux (Basics)<br/>Domain: Cybersecurity Fundamentals, Networking Basics',
    project: () =>
      '<span class="text-emerald-300">Quantum-Resistant Honeypot with AI-Generated Decoy Ecosystem</span> (Final Year Project · Team Member)<br/>Tech: Linux, AI-Based Decoy Generation, Network Monitoring, Cybersecurity Tools, Post-Quantum Cryptography (concepts).<br/>Result: Working prototype capturing attacker behavior, generating threat intel & auto-blocking hostile IPs.',
    experience: () =>
      '<span class="text-cyan-300">Web Development Intern — Oasis Infobyte</span> (Aug 2025 – Sept 2025)<br/>Built responsive web pages with HTML, CSS & JavaScript; collaborated on user-friendly front-end interfaces.',
    education: () =>
      '• B.E., Computer Science & Engineering — Anna University (DMI College of Engineering, Chennai), 2022–2026 | CGPA: 7.1 / 10<br/>• HSC & SSLC — Raja Matric Higher Secondary School, 2020–2022 | SSLC: 80 | HSC: 63',
    certs: () =>
      '• Foundations of Cloud, IoT, Edge, and Machine Learning — NPTEL<br/>• Web Development — Internshala<br/>• Cybersecurity Analyst Job Simulation — Forage<br/>• Cyber Security Job Simulation — Forage',
    contact: () =>
      'Email: louisgaspal@gmail.com<br/>Phone: +91 9787857940<br/>GitHub: github.com/louis-1111<br/>LinkedIn: linkedin.com/in/louis-gaspal-b22040383',
  };

  terminalForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = terminalInput.value.trim();
    if (!raw) return;
    const cmd = raw.toLowerCase();
    terminalInput.value = '';

    appendTerminalLine(`<span class="text-slate-500">guest@louis:~$</span> <span class="text-white">${escapeHtml(raw)}</span>`);

    if (cmd === 'clear') {
      if (terminalHistory) terminalHistory.innerHTML = '';
      return;
    }
    if (cmd === 'theme') {
      toggleTheme();
      appendTerminalLine('<span class="text-emerald-400">Theme toggled.</span>');
      return;
    }
    if (cmd === 'simulate') {
      runSingleSimulation();
      appendTerminalLine('<span class="text-cyan-300">Triggered honeypot concept demo probe! Scroll to Project section to watch logs.</span>');
      return;
    }
    if (commands[cmd]) {
      appendTerminalLine(`<div class="text-slate-200 pl-2">${commands[cmd]()}</div>`);
    } else {
      appendTerminalLine(`<span class="text-rose-400">Command not found: ${escapeHtml(raw)}.</span> Type <span class="text-white">help</span>.`);
    }
  });
})();
