/**
 * BHAVYA BISHNOI PORTFOLIO — ZERO-G PARTICLE SIMULATOR
 * High-Performance Cosmic Stardust & Interactive Drift Engine
 */

class CosmicParticleSystem {
  constructor(canvasId = 'particle-canvas') {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.particleCount = 120;
    this.mouse = { x: -1000, y: -1000, radius: 140 };
    this.mode = 'zero-g'; // 'zero-g', 'hyper', 'stabilized'
    this.animationFrameId = null;
    this.isPaused = false;
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.colors = [
      'rgba(56, 189, 248, 0.7)',   // Electric Cyan
      'rgba(99, 102, 241, 0.65)',  // Indigo Glow
      'rgba(168, 85, 247, 0.6)',   // Nebula Violet
      'rgba(248, 250, 252, 0.8)',  // Starlight White
      'rgba(147, 197, 253, 0.5)'   // Soft Blue
    ];

    this.init();
  }

  init() {
    this.resize();
    this.createParticles();
    this.bindEvents();

    if (!this.prefersReducedMotion) {
      this.animate();
    } else {
      this.renderStatic();
    }
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width * window.devicePixelRatio;
    this.canvas.height = this.height * window.devicePixelRatio;
    this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    
    // Adjust density based on screen size
    if (this.width < 768) {
      this.particleCount = 60;
    } else {
      this.particleCount = 130;
    }
  }

  createParticles() {
    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        size: Math.random() * 2.2 + 0.6,
        baseSize: Math.random() * 2.2 + 0.6,
        color: this.colors[Math.floor(Math.random() * this.colors.length)],
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        pulseSpeed: Math.random() * 0.02 + 0.008,
        pulsePhase: Math.random() * Math.PI * 2,
        depth: Math.random() * 0.8 + 0.2
      });
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resize();
      this.createParticles();
      if (this.prefersReducedMotion) this.renderStatic();
    }, { passive: true });

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      this.isPaused = document.hidden;
      if (!this.isPaused && !this.prefersReducedMotion && !this.animationFrameId) {
        this.animate();
      }
    });
  }

  setMode(newMode) {
    this.mode = newMode;
    if (newMode === 'hyper') {
      this.particles.forEach(p => {
        p.vx = (Math.random() - 0.5) * 2;
        p.vy = -(Math.random() * 3 + 2.5);
      });
      if (!this.animationFrameId && !this.isPaused) {
        this.animate();
      }
    } else if (newMode === 'zero-g') {
      this.particles.forEach(p => {
        p.vx = (Math.random() - 0.5) * 0.45;
        p.vy = (Math.random() - 0.5) * 0.45;
      });
      if (!this.animationFrameId && !this.isPaused) {
        this.animate();
      }
    } else if (newMode === 'stabilized') {
      if (this.animationFrameId) {
        cancelAnimationFrame(this.animationFrameId);
        this.animationFrameId = null;
      }
      this.renderStatic();
    }
  }

  animate() {
    if (this.isPaused || this.mode === 'stabilized') {
      this.animationFrameId = null;
      return;
    }

    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      // Update position
      p.x += p.vx;
      p.y += p.vy;

      // Wrap around bounds
      if (p.x < 0) p.x = this.width;
      if (p.x > this.width) p.x = 0;
      if (p.y < 0) p.y = this.height;
      if (p.y > this.height) p.y = 0;

      // Mouse repulsion interaction
      const dx = this.mouse.x - p.x;
      const dy = this.mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < this.mouse.radius && dist > 0) {
        const force = (this.mouse.radius - dist) / this.mouse.radius;
        const angle = Math.atan2(dy, dx);
        p.x -= Math.cos(angle) * force * 3.5;
        p.y -= Math.sin(angle) * force * 3.5;
      }

      // Shimmer effect
      p.pulsePhase += p.pulseSpeed;
      const currentSize = p.baseSize * (1 + Math.sin(p.pulsePhase) * 0.3);

      // Draw particle with soft glow
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, currentSize, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.fill();

      // In Hyper mode, draw warp tails
      if (this.mode === 'hyper') {
        this.ctx.beginPath();
        this.ctx.moveTo(p.x, p.y);
        this.ctx.lineTo(p.x - p.vx * 4, p.y - p.vy * 4);
        this.ctx.strokeStyle = p.color;
        this.ctx.lineWidth = currentSize * 0.8;
        this.ctx.stroke();
      }
    }

    // Connect very close particles with faint spatial energy web
    if (this.mode === 'zero-g') {
      this.drawConstellationLines();
    }

    this.animationFrameId = requestAnimationFrame(() => this.animate());
  }

  drawConstellationLines() {
    const maxDistance = 90;
    for (let a = 0; a < this.particles.length; a++) {
      for (let b = a + 1; b < this.particles.length; b++) {
        const dx = this.particles[a].x - this.particles[b].x;
        const dy = this.particles[a].y - this.particles[b].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const alpha = (1 - dist / maxDistance) * 0.12;
          this.ctx.beginPath();
          this.ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
          this.ctx.lineWidth = 0.75;
          this.ctx.moveTo(this.particles[a].x, this.particles[a].y);
          this.ctx.lineTo(this.particles[b].x, this.particles[b].y);
          this.ctx.stroke();
        }
      }
    }
  }

  renderStatic() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.baseSize, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.fill();
    }
  }
}
