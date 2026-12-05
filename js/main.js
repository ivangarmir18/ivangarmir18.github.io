/* ==========================================================================
   Portfolio App Controller — Theme, ES/EN i18n, Navigation & Page Renderers
   Zero frameworks, zero emojis, fast render on both file:// and GitHub Pages.
   ========================================================================== */

(function () {
  const DATA = window.PORTFOLIO_DATA;

  const ICONS = {
    sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    menu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    arrowRight: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    arrowLeft: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>',
    arrowDown: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>',
    external: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    download: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    mapPin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    github: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
    linkedin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
    mail: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    lock: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    copy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    gradCap: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    cpu: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>'
  };

  let currentLang = getSavedLang();
  let currentTheme = getSavedTheme();
  let currentFilter = 'all';
  let mobileMenuOpen = false;
  let glitchTimer = null;

  function getSavedLang() {
    try {
      const saved = localStorage.getItem('portfolio_lang');
      if (saved === 'es' || saved === 'en') return saved;
    } catch (e) {}
    return 'es';
  }

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem('portfolio_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (e) {}
    return 'dark';
  }

  function applyTheme(theme) {
    currentTheme = theme;
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem('portfolio_theme', theme);
    } catch (e) {}
  }

  function setLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('portfolio_lang', lang);
    } catch (e) {}
    renderAll();
  }

  function toggleTheme() {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    renderNav();
  }

  function renderChrome() {
    const bgHost = document.getElementById('bg-host');
    if (bgHost && !bgHost.dataset.ready) {
      bgHost.dataset.ready = '1';
      bgHost.innerHTML = `
        <div class="bg-canvas" aria-hidden="true">
          <div class="bg-aurora"></div>
          <div class="bg-mesh"></div>
        </div>
        <div class="mouse-spotlight" id="mouse-spotlight" aria-hidden="true"></div>
      `;
    }
  }

  function renderNav() {
    const host = document.getElementById('nav-host');
    if (!host) return;

    const page = document.body.dataset.page || 'home';
    const labels = DATA.nav[currentLang];
    const items = [
      { key: 'home', href: 'index.html', label: labels.home },
      { key: 'about', href: 'about.html', label: labels.about },
      { key: 'projects', href: 'projects.html', label: labels.projects },
      { key: 'education', href: 'education.html', label: labels.education },
      { key: 'contact', href: 'contact.html', label: labels.contact }
    ];

    const isActive = (key) => (page === 'project' && key === 'projects') || page === key;

    host.innerHTML = `
      <nav class="site-nav" aria-label="Main navigation">
        <div class="container nav-inner">
          <a href="index.html" class="nav-brand">
            <span class="nav-brand-mark">${DATA.profile.initials}</span>
            <span>${DATA.profile.shortName}</span>
          </a>

          <ul class="nav-links">
            ${items
              .map(
                (item) =>
                  `<li><a href="${item.href}" class="${isActive(item.key) ? 'active' : ''}">${item.label}</a></li>`
              )
              .join('')}
          </ul>

          <div class="nav-controls">
            <div class="lang-switch" role="group" aria-label="Language">
              <button type="button" class="lang-btn ${currentLang === 'es' ? 'active' : ''}" data-set-lang="es">ES</button>
              <button type="button" class="lang-btn ${currentLang === 'en' ? 'active' : ''}" data-set-lang="en">EN</button>
            </div>
            <button type="button" class="icon-btn" id="theme-toggle" aria-label="Toggle theme" title="${currentTheme === 'dark' ? 'Light mode' : 'Dark mode'}">
              ${currentTheme === 'dark' ? ICONS.sun : ICONS.moon}
            </button>
            <button type="button" class="icon-btn nav-hamburger" id="mobile-toggle" aria-label="Menu">
              ${mobileMenuOpen ? ICONS.close : ICONS.menu}
            </button>
          </div>
        </div>
      </nav>
      <div class="mobile-drawer ${mobileMenuOpen ? 'open' : ''}" id="mobile-drawer">
        <ul>
          ${items
            .map(
              (item) =>
                `<li><a href="${item.href}" class="${isActive(item.key) ? 'active' : ''}">${item.label}</a></li>`
            )
            .join('')}
        </ul>
      </div>
    `;

    host.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.addEventListener('click', () => setLang(btn.dataset.setLang));
    });

    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    const mobileBtn = document.getElementById('mobile-toggle');
    if (mobileBtn) {
      mobileBtn.addEventListener('click', () => {
        mobileMenuOpen = !mobileMenuOpen;
        renderNav();
      });
    }
  }

  function renderFooter() {
    const host = document.getElementById('footer-host');
    if (!host) return;
    host.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-inner">
          <span>&copy; ${new Date().getFullYear()} ${DATA.profile.name} &middot; ${DATA.footer[currentLang]}</span>
          <div class="footer-links">
            <a href="${DATA.profile.github}" target="_blank" rel="noopener">GitHub</a>
            <a href="${DATA.profile.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
            <a href="mailto:${DATA.profile.email}">Email</a>
            <a href="${DATA.profile.cvPath}" target="_blank" rel="noopener">CV (PDF)</a>
          </div>
        </div>
      </footer>
    `;
  }

  function buildProjectCard(project) {
    const p = project[currentLang];
    const labels = DATA.projectsPage[currentLang];
    const tagsHtml = project.stack
      .slice(0, 4)
      .map((t) => `<span class="tag">${t}</span>`)
      .join('');

    const links = [];
    if (project.liveUrl) {
      links.push(
        `<a class="project-mini-link" href="${project.liveUrl}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${labels.live} ${ICONS.external}</a>`
      );
    }
    if (project.privateRepo) {
      links.push(`<span class="project-mini-link">${ICONS.lock} ${labels.privateLabel}</span>`);
    } else if (project.repoUrl) {
      links.push(
        `<a class="project-mini-link" href="${project.repoUrl}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${labels.code} ${ICONS.external}</a>`
      );
    }

    return `
      <article class="card card-interactive project-card" onclick="window.location.href='project.html?id=${project.id}'">
        <div class="project-card-top">
          <span class="cat-badge ${project.tone}">${p.badge}</span>
          <span class="project-year">${project.year}</span>
        </div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.summary}</p>
        <div class="project-metric-pill">${p.metric}</div>
        <div class="project-tags">${tagsHtml}</div>
        <div class="project-footer">
          <a href="project.html?id=${project.id}" class="section-link" onclick="event.stopPropagation()">
            ${labels.readCase} ${ICONS.arrowRight}
          </a>
          <div class="project-footer-links">${links.join('')}</div>
        </div>
      </article>
    `;
  }

  let glitchBusy = false;

  function startHeroGlitch(baseText, aliases) {
    if (glitchTimer) {
      clearInterval(glitchTimer);
      glitchTimer = null;
    }
    glitchBusy = false;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const scrambleChars = '/\\{}[]<>_-=+#*?01';
    let step = 0;

    function runCycle() {
      const el = document.getElementById('hero-name-word');
      if (!el) {
        clearInterval(glitchTimer);
        glitchTimer = null;
        return;
      }
      if (glitchBusy) return;
      glitchBusy = true;

      const alias = aliases[step % aliases.length];
      step++;

      el.classList.add('glitching');
      let ticks = 0;
      const scrambler = setInterval(() => {
        ticks++;
        if (ticks <= 4) {
          el.textContent = Array.from({ length: Math.max(4, alias.length - 1) }, () =>
            scrambleChars[Math.floor(Math.random() * scrambleChars.length)]
          ).join('');
        } else if (ticks === 5) {
          el.classList.remove('glitching');
          el.classList.add('alias');
          el.textContent = alias;
        } else if (ticks === 22) {
          el.classList.remove('alias');
          el.classList.add('glitching');
          el.textContent = Array.from({ length: 4 }, () =>
            scrambleChars[Math.floor(Math.random() * scrambleChars.length)]
          ).join('');
        } else if (ticks >= 25) {
          clearInterval(scrambler);
          el.classList.remove('glitching', 'alias');
          el.textContent = baseText;
          glitchBusy = false;
        }
      }, 65);
    }

    const trigger = document.getElementById('hero-name-trigger');
    if (trigger) {
      trigger.addEventListener('click', runCycle);
    }

    glitchTimer = setInterval(runCycle, 3600);
  }

  function renderHome() {
    const root = document.getElementById('page-root');
    const c = DATA.home[currentLang];
    const featured = DATA.projects.filter((p) => p.featured);

    root.innerHTML = `
      <section class="hero-stage">
        <div class="hero-orbit one" aria-hidden="true"></div>
        <div class="hero-orbit two" aria-hidden="true"></div>

        <div class="hero-content">
          <div class="hero-kicker">${c.kicker}</div>

          <h1 class="hero-display">
            <span class="hero-display-line">${c.titlePrefix}</span>
            <span class="hero-display-line hero-display-dynamic" id="hero-name-trigger" title="Click">
              <span class="hero-name-accent" id="hero-name-word">${c.titleName}</span><span class="hero-cursor" aria-hidden="true"></span>
            </span>
          </h1>

          <p class="hero-tagline">${c.subtitle}</p>

          <div class="btn-row center">
            <a href="projects.html" class="btn btn-primary btn-pill">${c.ctaProjects}</a>
            <a href="about.html" class="btn btn-secondary btn-pill">${c.ctaAbout}</a>
            <a href="education.html" class="btn btn-secondary btn-pill">${c.ctaEducation}</a>
            <a href="${DATA.profile.cvPath}" target="_blank" rel="noopener" class="btn btn-ghost btn-pill">${ICONS.download} ${c.ctaCv}</a>
          </div>
        </div>
      </section>

      <section class="section-block" style="margin-top:0.5rem;">
        <div class="section-head centered">
          <h2 class="section-title">${c.featuredTitle}</h2>
          <p class="section-sub">${c.featuredSub}</p>
        </div>
        <div class="projects-grid">
          ${featured.map(buildProjectCard).join('')}
        </div>
        <div class="section-cta-center">
          <a href="projects.html" class="btn btn-secondary btn-pill">${c.featuredLink} ${ICONS.arrowRight}</a>
        </div>
      </section>
    `;

    startHeroGlitch(c.titleName, c.aliases);
  }

  function renderAbout() {
    const root = document.getElementById('page-root');
    const c = DATA.about[currentLang];

    root.innerHTML = `
      <section class="about-hero-split">
        <header class="page-header" style="margin-bottom:0;">
          <div class="eyebrow">${c.eyebrow}</div>
          <h1 class="page-title">${c.title}</h1>
          <p class="page-lead">${c.lead}</p>
          <div class="btn-row" style="margin-top:1.35rem;">
            <a href="projects.html" class="btn btn-primary">${DATA.home[currentLang].ctaProjects}</a>
            <a href="${DATA.profile.cvPath}" target="_blank" rel="noopener" class="btn btn-secondary">${ICONS.download} ${DATA.home[currentLang].ctaCv}</a>
          </div>
        </header>

        <div class="photo-duo">
          <figure class="photo-frame tall">
            <img src="${DATA.profile.photoPath}" alt="${DATA.profile.name}" />
          </figure>
          <figure class="photo-frame tall">
            <img src="${DATA.profile.photoBwPath}" alt="${DATA.profile.name}" />
          </figure>
        </div>
      </section>

      <section class="grid-2">
        <article class="card">
          <h2 class="card-title">${c.whoTitle}</h2>
          <p class="card-body">${c.whoP1}</p>
          <p class="card-body">${c.whoP2}</p>
        </article>

        <article class="card">
          <h2 class="card-title">${c.futureTitle}</h2>
          <p class="card-body">${c.futureP1}</p>
          <p class="card-body">${c.futureP2}</p>
        </article>
      </section>

      <section class="grid-2 section-block">
        <article class="card">
          <h2 class="card-title">${c.aiTitle}</h2>
          <p class="card-body">${c.aiP1}</p>
          <p class="card-body">${c.aiP2}</p>
        </article>

        <article class="card">
          <h2 class="card-title">${c.personalTitle}</h2>
          <p class="card-body">${c.personalP1}</p>
          <p class="card-body">${c.personalP2}</p>
        </article>
      </section>

      <section class="section-block">
        <div class="card">
          <h2 class="card-title">${c.skillsTitle}</h2>
          <div class="skills-table">
            ${c.skillsRows
              .map(
                (row) => `
              <div class="skills-row">
                <div class="skills-label">${row.label}</div>
                <div class="skills-tags">
                  ${row.items.map((item) => `<span class="tag">${item}</span>`).join('')}
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderProjects() {
    const root = document.getElementById('page-root');
    const c = DATA.projectsPage[currentLang];

    const filtered =
      currentFilter === 'all'
        ? DATA.projects
        : DATA.projects.filter((p) => p.categories.includes(currentFilter));

    root.innerHTML = `
      <header class="page-header">
        <div class="eyebrow">${c.eyebrow}</div>
        <h1 class="page-title">${c.title}</h1>
        <p class="page-lead">${c.lead}</p>
      </header>

      <div class="filter-bar" role="tablist" aria-label="Filter projects">
        ${c.filters
          .map(
            (f) => `
          <button type="button" class="filter-btn ${currentFilter === f.key ? 'active' : ''}" data-filter="${f.key}">
            ${f.label}
          </button>`
          )
          .join('')}
      </div>

      <div class="projects-grid two-col">
        ${filtered.map(buildProjectCard).join('')}
      </div>
    `;

    root.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter;
        renderProjects();
      });
    });
  }

  function renderProjectDetail() {
    const root = document.getElementById('page-root');
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || DATA.projects[0].id;
    const idx = DATA.projects.findIndex((p) => p.id === id);
    const project = idx >= 0 ? DATA.projects[idx] : DATA.projects[0];
    const safeIdx = idx >= 0 ? idx : 0;

    const p = project[currentLang];
    const labels = DATA.caseLabels[currentLang];
    const prevProj = DATA.projects[(safeIdx - 1 + DATA.projects.length) % DATA.projects.length];
    const nextProj = DATA.projects[(safeIdx + 1) % DATA.projects.length];

    document.title = `${p.title} — ${DATA.profile.shortName}`;

    const actionButtons = [];
    if (project.liveUrl) {
      actionButtons.push(
        `<a href="${project.liveUrl}" target="_blank" rel="noopener" class="btn btn-primary">${labels.openLive} ${ICONS.external}</a>`
      );
    }
    if (project.privateRepo) {
      actionButtons.push(`<span class="btn btn-secondary" style="cursor:default;">${ICONS.lock} ${labels.privateBadge}</span>`);
      if (project.repoUrl) {
        actionButtons.push(
          `<a href="${project.repoUrl}" target="_blank" rel="noopener" class="btn btn-ghost">${ICONS.github} ${currentLang === 'es' ? 'Base pública (Biometría)' : 'Public groundwork (Biometrics)'} ${ICONS.external}</a>`
        );
      }
    } else if (project.repoUrl) {
      actionButtons.push(
        `<a href="${project.repoUrl}" target="_blank" rel="noopener" class="btn ${project.liveUrl ? 'btn-secondary' : 'btn-primary'}">${ICONS.github} ${labels.openRepo} ${ICONS.external}</a>`
      );
    }

    const screenshotHtml = project.image
      ? `
      <figure class="case-screenshot">
        <img src="${project.image}" alt="${p.title}" />
        <figcaption>${p.imageCaption || p.title}</figcaption>
      </figure>`
      : '';

    root.innerHTML = `
      <a href="projects.html" class="back-link">${ICONS.arrowLeft} ${labels.back}</a>

      <header class="case-hero">
        <div class="case-meta-row">
          <span class="cat-badge ${project.tone}">${p.badge}</span>
          <span class="project-year">${project.year}</span>
        </div>
        <h1 class="page-title">${p.title}</h1>
        <p class="page-lead" style="max-width:780px; margin-bottom:1.25rem;">${p.summary}</p>
        <div class="btn-row">${actionButtons.join('')}</div>
      </header>

      <section class="case-metrics-grid">
        ${p.metrics
          .map(
            (m) => `
          <div class="card stat-card">
            <div class="stat-value">${m.value}</div>
            <div class="stat-label">${m.label}</div>
          </div>`
          )
          .join('')}
      </section>

      ${screenshotHtml}

      <section class="case-sections">
        <article class="card">
          <h2 class="card-title">${labels.problem}</h2>
          <p class="card-body">${p.problem}</p>
        </article>

        <article class="card">
          <h2 class="card-title">${labels.aiNote}</h2>
          <div class="callout">${p.aiRole}</div>
          <div style="margin-top:1.1rem;">
            <div class="skills-label" style="margin-bottom:0.5rem;">${labels.stack}</div>
            <div class="skills-tags">
              ${project.stack.map((s) => `<span class="tag">${s}</span>`).join('')}
            </div>
          </div>
        </article>

        <article class="card span-2">
          <h2 class="card-title">${labels.solution}</h2>
          <ul class="clean-list">
            ${p.architecture.map((step) => `<li>${step}</li>`).join('')}
          </ul>
        </article>

        <article class="card span-2">
          <h2 class="card-title">${labels.lessons}</h2>
          <ul class="clean-list">
            ${p.lessons.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </article>
      </section>

      <nav class="case-nav" aria-label="Project pagination">
        <a href="project.html?id=${prevProj.id}" class="btn btn-secondary">
          ${ICONS.arrowLeft} ${labels.prev}: ${prevProj[currentLang].title}
        </a>
        <a href="project.html?id=${nextProj.id}" class="btn btn-secondary">
          ${labels.next}: ${nextProj[currentLang].title} ${ICONS.arrowRight}
        </a>
      </nav>
    `;
  }

  function renderEducation() {
    const root = document.getElementById('page-root');
    const c = DATA.education[currentLang];

    root.innerHTML = `
      <header class="page-header">
        <div class="eyebrow">${c.eyebrow}</div>
        <h1 class="page-title">${c.title}</h1>
        <p class="page-lead">${c.lead}</p>
      </header>

      <section>
        <div class="section-head">
          <h2 class="section-title">${c.academicTitle}</h2>
        </div>
        <div style="display:flex; flex-direction:column; gap:1rem;">
          ${c.academicItems
            .map(
              (item) => `
            <article class="card edu-card">
              <div class="edu-top">
                <div>
                  <span class="cat-badge ${item.tone}" style="margin-bottom:0.5rem;">${item.badge}</span>
                  <h3 class="project-title" style="margin-bottom:0.2rem;">${item.title}</h3>
                  <div class="edu-inst">${item.institution}</div>
                </div>
                <span class="edu-period">${item.period}</span>
              </div>
              <p class="card-body" style="margin-top:0.35rem;">${item.details}</p>
            </article>`
            )
            .join('')}
        </div>
      </section>

      <section class="section-block">
        <div class="section-head">
          <h2 class="section-title">${c.certsTitle}</h2>
        </div>
        <div class="cert-grid">
          ${c.certs
            .map(
              (cert) => `
            <article class="card">
              <div class="project-card-top">
                <span class="cat-badge cat-data">${cert.issuer}</span>
                <span class="project-year">${cert.year}</span>
              </div>
              <h3 class="project-title">${cert.title}</h3>
              <p class="card-body">${cert.desc}</p>
            </article>`
            )
            .join('')}
        </div>
      </section>

      <section class="section-block">
        <div class="section-head">
          <h2 class="section-title">${c.langCertsTitle}</h2>
        </div>
        <div class="cert-grid">
          ${c.langCerts
            .map(
              (cert) => `
            <article class="card">
              <div class="project-card-top">
                <span class="cat-badge cat-research">${cert.issuer}</span>
                <span class="project-year">${cert.year}</span>
              </div>
              <h3 class="project-title">${cert.title}</h3>
              <p class="card-body">${cert.desc}</p>
            </article>`
            )
            .join('')}
        </div>
      </section>
    `;
  }

  function renderContact() {
    const root = document.getElementById('page-root');
    const c = DATA.contact[currentLang];

    root.innerHTML = `
      <header class="page-header">
        <div class="eyebrow">${c.eyebrow}</div>
        <h1 class="page-title">${c.title}</h1>
        <p class="page-lead">${c.lead}</p>
      </header>

      <section class="grid-asymmetric">
        <div style="display:flex; flex-direction:column; gap:0.9rem;">
          <div class="card contact-item">
            <div class="contact-left">
              <span class="contact-icon">${ICONS.mail}</span>
              <div>
                <div class="contact-label">Email</div>
                <div class="contact-value">${DATA.profile.email}</div>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" class="btn btn-secondary btn-sm" id="copy-email-btn">${ICONS.copy} <span>${c.copyBtn}</span></button>
              <a href="mailto:${DATA.profile.email}" class="btn btn-secondary btn-sm">${c.openBtn} ${ICONS.external}</a>
            </div>
          </div>

          <div class="card contact-item">
            <div class="contact-left">
              <span class="contact-icon">${ICONS.linkedin}</span>
              <div>
                <div class="contact-label">LinkedIn</div>
                <div class="contact-value">Iván García Miranda</div>
              </div>
            </div>
            <a href="${DATA.profile.linkedin}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">${c.openBtn} ${ICONS.external}</a>
          </div>

          <div class="card contact-item">
            <div class="contact-left">
              <span class="contact-icon">${ICONS.github}</span>
              <div>
                <div class="contact-label">GitHub</div>
                <div class="contact-value">github.com/ivangarmir18</div>
              </div>
            </div>
            <a href="${DATA.profile.github}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">${c.openBtn} ${ICONS.external}</a>
          </div>

          <div class="card contact-item">
            <div class="contact-left">
              <span class="contact-icon">${ICONS.download}</span>
              <div>
                <div class="contact-label">${c.cvTitle}</div>
                <div class="contact-value">${c.cvSub}</div>
              </div>
            </div>
            <a href="${DATA.profile.cvPath}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">${c.cvBtn} ${ICONS.external}</a>
          </div>
        </div>

        <aside class="card" style="display:flex; flex-direction:column; justify-content:space-between; gap:1.25rem;">
          <div>
            <div class="status-pill">
              <span class="status-dot"></span>
              <span>${c.status}</span>
            </div>
            <h2 class="card-title">${c.availabilityTitle}</h2>
            <p class="card-body">${c.availabilityBody}</p>
          </div>
          <div class="callout">
            <strong>${DATA.profile.location[currentLang]}</strong><br />
            UPV &middot; MUIARFID Track &middot; Python / ML / Data
          </div>
        </aside>
      </section>
    `;

    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(DATA.profile.email).then(() => {
            const span = copyBtn.querySelector('span');
            if (span) {
              span.textContent = c.copied;
              setTimeout(() => {
                span.textContent = c.copyBtn;
              }, 1800);
            }
          });
        }
      });
    }
  }

  function renderPage() {
    const page = document.body.dataset.page || 'home';
    switch (page) {
      case 'home':
        renderHome();
        break;
      case 'about':
        renderAbout();
        break;
      case 'projects':
        renderProjects();
        break;
      case 'project':
        renderProjectDetail();
        break;
      case 'education':
        renderEducation();
        break;
      case 'contact':
        renderContact();
        break;
      default:
        renderHome();
    }
  }

  function renderAll() {
    renderChrome();
    renderNav();
    renderPage();
    renderFooter();
  }

  function initSpotlight() {
    document.addEventListener(
      'mousemove',
      (e) => {
        const el = document.getElementById('mouse-spotlight');
        if (!el) return;
        el.style.setProperty('--mx', e.clientX + 'px');
        el.style.setProperty('--my', e.clientY + 'px');
      },
      { passive: true }
    );
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(currentTheme);
    document.documentElement.lang = currentLang;
    renderAll();
    initSpotlight();
  });
})();
