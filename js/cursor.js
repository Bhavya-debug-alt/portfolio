/**
 * BHAVYA BISHNOI PORTFOLIO — CUSTOM FLUID CURSOR
 * Magnetic Hover, Smooth Trailing Ring & Glow Follower
 */

class FluidCursor {
  constructor() {
    this.dot = null;
    this.ring = null;
    this.mouse = { x: -100, y: -100 };
    this.ringPos = { x: -100, y: -100 };
    this.isHovering = false;
    this.isClicking = false;
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

    if (!this.prefersReducedMotion && !this.isTouchDevice) {
      this.init();
    }
  }

  init() {
    this.createCursorElements();
    this.bindEvents();
    this.render();
  }

  createCursorElements() {
    this.dot = document.createElement('div');
    this.dot.className = 'custom-cursor-dot';

    this.ring = document.createElement('div');
    this.ring.className = 'custom-cursor-ring';

    document.body.appendChild(this.dot);
    document.body.appendChild(this.ring);
  }

  bindEvents() {
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;

      if (this.dot) {
        this.dot.style.transform = `translate3d(${this.mouse.x}px, ${this.mouse.y}px, 0) translate(-50%, -50%)`;
      }
    }, { passive: true });

    window.addEventListener('mousedown', () => {
      if (this.ring) this.ring.classList.add('cursor-click');
    });

    window.addEventListener('mouseup', () => {
      if (this.ring) this.ring.classList.remove('cursor-click');
    });

    this.bindHoverElements();
  }

  bindHoverElements() {
    const hoverTargets = document.querySelectorAll('a, button, input, textarea, .glass-card, .btn, .skill-card, .project-card, .filter-pill, .skill-tab-btn, .nav-link, .floating-badge');
    
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => {
        if (this.ring) this.ring.classList.add('cursor-hover');
      });
      el.addEventListener('mouseleave', () => {
        if (this.ring) this.ring.classList.remove('cursor-hover');
      });
    });
  }

  render() {
    // Smooth lerp for outer ring
    this.ringPos.x += (this.mouse.x - this.ringPos.x) * 0.18;
    this.ringPos.y += (this.mouse.y - this.ringPos.y) * 0.18;

    if (this.ring) {
      this.ring.style.transform = `translate3d(${this.ringPos.x}px, ${this.ringPos.y}px, 0) translate(-50%, -50%)`;
    }

    requestAnimationFrame(() => this.render());
  }

  refresh() {
    this.bindHoverElements();
  }
}
