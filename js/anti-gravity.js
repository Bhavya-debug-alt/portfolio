/**
 * BHAVYA BISHNOI PORTFOLIO — ANTI-GRAVITY PHYSICS & 3D TILT ENGINE
 * Card Tilts, Specular Glare Tracking, Parallax Depth Layers & Scroll Reveals
 */

class AntiGravityEngine {
  constructor() {
    this.tiltCards = [];
    this.parallaxElements = [];
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    this.targetMouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    this.init();
  }

  init() {
    this.initScrollReveal();
    
    if (!this.prefersReducedMotion) {
      this.initTiltCards();
      this.initParallax();
      this.bindMouseParallax();
    }
  }

  initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal-init');
    if (!revealElements.length) return;

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.12
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));
  }

  initTiltCards() {
    this.tiltCards = document.querySelectorAll('.glass-card, .skill-card, .project-card, .achievement-card, .about-pillar');

    this.tiltCards.forEach(card => {
      // Ensure glare element exists
      if (!card.querySelector('.card-glare')) {
        const glare = document.createElement('div');
        glare.className = 'card-glare';
        card.appendChild(glare);
      }

      card.addEventListener('mousemove', (e) => this.handleCardMove(e, card));
      card.addEventListener('mouseleave', () => this.handleCardLeave(card));
    });
  }

  handleCardMove(e, card) {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Max tilt angles in degrees
    const maxTilt = 8;
    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    // Glare position percentage
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    card.style.setProperty('--mouse-x', `${glareX}%`);
    card.style.setProperty('--mouse-y', `${glareY}%`);
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(12px)`;
  }

  handleCardLeave(card) {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
  }

  initParallax() {
    this.parallaxElements = document.querySelectorAll('[data-parallax-depth]');
  }

  bindMouseParallax() {
    window.addEventListener('mousemove', (e) => {
      this.targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.targetMouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });

    this.updateParallax();
  }

  updateParallax() {
    if (this.prefersReducedMotion) return;

    // Smooth Lerp
    this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.06;
    this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.06;

    this.parallaxElements.forEach(el => {
      const depth = parseFloat(el.getAttribute('data-parallax-depth')) || 0.05;
      const moveX = this.mouse.x * depth * 80;
      const moveY = this.mouse.y * depth * 80;

      el.style.transform = `translate3d(${moveX.toFixed(2)}px, ${moveY.toFixed(2)}px, 0)`;
    });

    requestAnimationFrame(() => this.updateParallax());
  }

  // Refresh bindings when dynamic cards are loaded
  refresh() {
    this.initScrollReveal();
    if (!this.prefersReducedMotion) {
      this.initTiltCards();
      this.initParallax();
    }
  }
}
