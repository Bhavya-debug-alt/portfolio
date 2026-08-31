/**
 * BHAVYA BISHNOI PORTFOLIO — MAIN APPLICATION CONTROLLER
 * Orchestrator, DOM Renderer, Interactive Filters, Modals & Form Feedback
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Background Particle System
  const particleSystem = new CosmicParticleSystem('particle-canvas');

  // 2. Initialize Three.js 3D Hero Scene
  const threeScene = new AntiGravity3DScene('hero-canvas-container');

  // 3. Initialize Dynamic Content Rendering
  renderSkills('all');
  renderProjects('all');
  renderTimeline();
  renderAchievements();

  // 4. Initialize Physics & Cursor Systems
  const antiGravityEngine = new AntiGravityEngine();
  const fluidCursor = new FluidCursor();

  // 5. Setup Navigation & Header Spy
  setupNavigation();

  // 6. Setup Interactive Gravity Mode Switcher
  setupGravityController(particleSystem);

  // 7. Setup Project Filtering & Modal Dialogs
  setupProjectInteractions(antiGravityEngine, fluidCursor);

  // 8. Setup Skills Filtering
  setupSkillFilterInteractions(antiGravityEngine, fluidCursor);

  // 9. Setup Contact Form & Clipboard Copy
  setupContactInteractions();

  // 10. Setup Back to Top Button
  setupBackToTop();
});

/* ==========================================================================
   DOM Render Functions
   ========================================================================== */

function renderSkills(selectedCategory = 'all') {
  const container = document.getElementById('skills-grid-container');
  if (!container || !PORTFOLIO_DATA || !PORTFOLIO_DATA.skills) return;

  const filteredSkills = selectedCategory === 'all' 
    ? PORTFOLIO_DATA.skills 
    : PORTFOLIO_DATA.skills.filter(s => s.category === selectedCategory);

  container.innerHTML = filteredSkills.map((skill, index) => `
    <div class="skill-card glass-card reveal-init reveal-delay-${(index % 4) + 1}" data-category="${skill.category}">
      <div>
        <div class="skill-card-top">
          <div class="skill-icon-box">${skill.icon}</div>
          <span class="skill-category-badge">${skill.category.toUpperCase()}</span>
        </div>
        <h3 class="skill-name">${skill.name}</h3>
        <p class="skill-desc">${skill.desc}</p>
      </div>
      <div class="skill-footer-tags">
        ${skill.tags.map(tag => `<span class="skill-mini-tag">${tag}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

function renderProjects(selectedCategory = 'all') {
  const container = document.getElementById('projects-grid-container');
  if (!container || !PORTFOLIO_DATA || !PORTFOLIO_DATA.projects) return;

  const filtered = selectedCategory === 'all'
    ? PORTFOLIO_DATA.projects
    : PORTFOLIO_DATA.projects.filter(p => p.category === selectedCategory);

  container.innerHTML = filtered.map((project, index) => `
    <div class="project-card glass-card reveal-init reveal-delay-${(index % 3) + 1}" data-id="${project.id}" data-category="${project.category}">
      <div class="project-media-wrap">
        <div class="project-svg-mockup">${project.svgGraphic}</div>
        <span class="project-type-badge">${project.type}</span>
      </div>
      <div class="project-content">
        <div>
          <div class="project-header-row">
            <h3 class="project-title">${project.title}</h3>
          </div>
          <p class="section-description" style="font-size: 0.95rem; margin-bottom: 12px;">${project.subtitle}</p>
          <div class="project-problem-box">
            <span class="project-problem-label">Problem & Solution</span>
            <p style="font-size: 0.85rem; color: #cbd5e1;">${project.problem}</p>
          </div>
          <div class="project-tech-stack">
            ${project.tech.map(t => `<span class="tech-pill">${t}</span>`).join('')}
          </div>
        </div>
        <div class="project-actions">
          <button class="btn btn-secondary btn-project-action btn-view-details" data-project-id="${project.id}">
            Project Architecture
          </button>
          <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding: 8px 16px; font-size: 0.85rem; display: inline-flex; align-items: center; gap: 6px;" aria-label="GitHub Repository">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
            GitHub
          </a>
        </div>
      </div>
    </div>
  `).join('');
}

function renderTimeline() {
  const container = document.getElementById('timeline-container');
  if (!container || !PORTFOLIO_DATA || !PORTFOLIO_DATA.trainingAndEducation) return;

  container.innerHTML = PORTFOLIO_DATA.trainingAndEducation.map((item, index) => `
    <div class="timeline-item reveal-init reveal-delay-${index + 1}">
      <div class="timeline-node"></div>
      <div class="timeline-card glass-panel-sm">
        <div class="timeline-header-row">
          <div>
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
              <span class="skill-mini-tag" style="background: rgba(99, 102, 241, 0.2); color: var(--accent-cyan);">${item.type}</span>
              ${item.score ? `<span class="skill-mini-tag" style="background: rgba(16, 185, 129, 0.15); color: #34d399; font-weight: 600;">${item.score}</span>` : ''}
            </div>
            <h3 class="timeline-role">${item.role}</h3>
            <div class="timeline-org">${item.organization} • <span style="color: var(--text-muted); font-size: 0.85rem;">${item.location}</span></div>
          </div>
          <span class="timeline-period">${item.period}</span>
        </div>
        <ul class="timeline-bullets">
          ${item.bullets.map(b => `<li>${b}</li>`).join('')}
        </ul>
      </div>
    </div>
  `).join('');
}

function renderAchievements() {
  const container = document.getElementById('achievements-container');
  if (!container || !PORTFOLIO_DATA) return;

  // Combine Certificates & Achievements from CV
  const allCards = [
    ...(PORTFOLIO_DATA.certificates || []).map(cert => ({ ...cert, badgeType: 'CERTIFICATION' })),
    ...(PORTFOLIO_DATA.achievements || []).map(ach => ({ ...ach, badgeType: 'ACHIEVEMENT' }))
  ];

  container.innerHTML = allCards.map((item, index) => `
    <div class="achievement-card glass-card reveal-init reveal-delay-${(index % 3) + 1}">
      <div>
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div class="achievement-icon-wrap">${item.icon}</div>
          <span class="skill-category-badge" style="color: var(--accent-cyan); border-color: rgba(56, 189, 248, 0.25);">${item.badgeType}</span>
        </div>
        <h3 class="achievement-title">${item.title}</h3>
        <div class="achievement-issuer">${item.issuer} ${item.date ? `• <span style="color: var(--text-muted); font-size: 0.75rem;">${item.date}</span>` : ''}</div>
        <p class="achievement-desc">${item.desc}</p>
      </div>
      <div style="margin-top: 14px;">
        <span class="status-badge" style="font-size: 0.75rem;">
          <span class="badge-icon" style="background: var(--accent-emerald);"></span> Verified CV Milestone
        </span>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   Navigation & Header Scroll
   ========================================================================== */

function setupNavigation() {
  const header = document.querySelector('.site-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const drawerOverlay = document.querySelector('.mobile-drawer-overlay');
  const drawerCloseBtn = document.querySelector('.drawer-close-btn');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  // Sticky Header on Scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll-Spy for Active Nav Link
    let currentSectionId = '';
    const scrollPos = window.scrollY + 180;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });

  // Mobile Drawer Toggle
  const openDrawer = () => {
    mobileDrawer.classList.add('open');
    drawerOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    mobileDrawer.classList.remove('open');
    drawerOverlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

/* ==========================================================================
   Gravity Mode Controller
   ========================================================================== */

function setupGravityController(particleSystem) {
  const buttons = document.querySelectorAll('.gravity-btn');
  if (!buttons.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const mode = btn.getAttribute('data-gravity-mode');
      document.body.classList.remove('mode-hyper');

      if (mode === 'hyper') {
        document.body.classList.add('mode-hyper');
      }

      if (particleSystem) {
        particleSystem.setMode(mode);
      }
    });
  });
}

/* ==========================================================================
   Project Filtering & Modal Trigger
   ========================================================================== */

function setupProjectInteractions(antiGravityEngine, fluidCursor) {
  const filterPills = document.querySelectorAll('.projects-filter-bar .filter-pill');
  const modalBackdrop = document.getElementById('project-modal');
  const modalContentContainer = document.getElementById('modal-details-content');
  const modalCloseBtn = document.querySelector('.modal-close-btn');

  // Filter Buttons
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const category = pill.getAttribute('data-filter');
      renderProjects(category);

      if (antiGravityEngine) antiGravityEngine.refresh();
      if (fluidCursor) fluidCursor.refresh();
      bindDetailButtons();
    });
  });

  // Modal Open Handler
  const openModal = (projectId) => {
    const project = PORTFOLIO_DATA.projects.find(p => p.id === projectId);
    if (!project || !modalContentContainer) return;

    modalContentContainer.innerHTML = `
      <h2 class="modal-title">${project.title}</h2>
      <div class="modal-subtitle">${project.subtitle} • <span style="color: var(--text-primary);">${project.type}</span></div>
      
      <div class="project-media-wrap" style="height: 220px; border-radius: var(--radius-sm); margin-bottom: 24px;">
        <div class="project-svg-mockup">${project.svgGraphic}</div>
      </div>

      <div class="project-problem-box" style="margin-bottom: 20px;">
        <span class="project-problem-label">Problem Architecture Solved</span>
        <p style="font-size: 0.95rem; color: #f1f5f9; margin-top: 4px;">${project.problem}</p>
        <p style="font-size: 0.9rem; color: #94a3b8; margin-top: 8px;"><strong>Engineering Solution:</strong> ${project.solution}</p>
      </div>

      <h3 class="modal-section-title">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
        </svg>
        Key Architectural Capabilities
      </h3>
      <ul class="modal-features-list">
        ${project.features.map(f => `
          <li>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            ${f}
          </li>
        `).join('')}
      </ul>

      <h3 class="modal-section-title" style="margin-top: 24px;">Technology Blueprint</h3>
      <div class="project-tech-stack">
        ${project.tech.map(t => `<span class="tech-pill" style="font-size: 0.85rem; padding: 6px 14px;">${t}</span>`).join('')}
      </div>

      <div class="hero-cta-group" style="margin-top: 32px; margin-bottom: 0;">
        <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          View Repository on GitHub
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
        </a>
      </div>
    `;

    modalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  const bindDetailButtons = () => {
    document.querySelectorAll('.btn-view-details').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-project-id');
        openModal(id);
      });
    });
  };

  bindDetailButtons();

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) {
      closeModal();
    }
  });
}

/* ==========================================================================
   Skill Filter Interactions
   ========================================================================== */

function setupSkillFilterInteractions(antiGravityEngine, fluidCursor) {
  const skillTabs = document.querySelectorAll('.skill-tab-btn');
  if (!skillTabs.length) return;

  skillTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      skillTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const category = tab.getAttribute('data-skill-category');
      renderSkills(category);

      if (antiGravityEngine) antiGravityEngine.refresh();
      if (fluidCursor) fluidCursor.refresh();
    });
  });
}

/* ==========================================================================
   Contact Form & Clipboard Actions
   ========================================================================== */

function setupContactInteractions() {
  // 1. Copy Email Button
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const email = PORTFOLIO_DATA.profile.email;
      navigator.clipboard.writeText(email).then(() => {
        const originalText = copyBtn.innerText;
        copyBtn.innerText = '✓ Copied!';
        copyBtn.style.color = 'var(--accent-emerald)';
        setTimeout(() => {
          copyBtn.innerText = originalText;
          copyBtn.style.color = '';
        }, 2500);
      });
    });
  }

  // 2. Copy Phone Button
  const copyPhoneBtn = document.getElementById('copy-phone-btn');
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', () => {
      const phone = PORTFOLIO_DATA.profile.phone;
      navigator.clipboard.writeText(phone).then(() => {
        const originalText = copyPhoneBtn.innerText;
        copyPhoneBtn.innerText = '✓ Copied!';
        copyPhoneBtn.style.color = 'var(--accent-emerald)';
        setTimeout(() => {
          copyPhoneBtn.innerText = originalText;
          copyPhoneBtn.style.color = '';
        }, 2500);
      });
    });
  }

  // 3. Interactive Contact Form Submission
  const contactForm = document.getElementById('contact-form');
  const feedbackBox = document.getElementById('form-feedback');

  if (contactForm && feedbackBox) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const messageInput = document.getElementById('contact-message');
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
        feedbackBox.className = 'form-feedback error';
        feedbackBox.innerText = 'Please complete all required fields.';
        return;
      }

      // Simulated sending state
      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="rotate-orbit" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
        </svg> Transmitting Signal...
      `;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
        contactForm.reset();

        feedbackBox.className = 'form-feedback success';
        feedbackBox.innerHTML = `<strong>Transmission Successful!</strong> Thank you for reaching out, Bhavya will respond within 24 hours.`;

        setTimeout(() => {
          feedbackBox.className = 'form-feedback';
          feedbackBox.innerText = '';
        }, 6000);
      }, 1200);
    });
  }
}

/* ==========================================================================
   Back to Top Action
   ========================================================================== */

function setupBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}
