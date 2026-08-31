/**
 * BHAVYA BISHNOI PORTFOLIO — 3D ANTI-GRAVITY HERO CORE
 * Three.js Interactive WebGL Crystal Polyhedron with Orbital Energy Rings
 */

class AntiGravity3DScene {
  constructor(containerId = 'hero-canvas-container') {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.coreMesh = null;
    this.wireMesh = null;
    this.innerCrystal = null;
    this.orbitRings = [];
    this.orbitalNodes = null;
    
    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.isDragging = false;
    this.previousMousePosition = { x: 0, y: 0 };
    this.rotationVelocity = { x: 0, y: 0 };
    this.animationId = null;
    this.clock = null;

    this.init();
  }

  init() {
    // Check if Three.js is loaded
    if (typeof THREE === 'undefined') {
      console.warn('Three.js not loaded. Falling back to CSS visual.');
      return;
    }

    try {
      this.clock = new THREE.Clock();
      this.setupScene();
      this.createAntiGravityCore();
      this.createOrbitalRings();
      this.createFloatingDataNodes();
      this.bindEvents();
      this.animate();
    } catch (e) {
      console.error('WebGL init error:', e);
    }
  }

  setupScene() {
    const width = this.container.clientWidth || 500;
    const height = this.container.clientHeight || 500;

    this.scene = new THREE.Scene();
    
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    this.camera.position.z = 7.5;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    this.scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x38bdf8, 3, 50);
    pointLight1.position.set(5, 5, 5);
    this.scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xa855f7, 3, 50);
    pointLight2.position.set(-5, -5, 3);
    this.scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0x6366f1, 2, 40);
    pointLight3.position.set(0, 5, -3);
    this.scene.add(pointLight3);
  }

  createAntiGravityCore() {
    this.coreGroup = new THREE.Group();

    // 1. Outer Translucent Polyhedral Facet
    const icosaGeometry = new THREE.IcosahedronGeometry(1.6, 0);
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      metalness: 0.1,
      roughness: 0.15,
      transmission: 0.85,
      thickness: 0.8,
      transparent: true,
      opacity: 0.65,
      wireframe: false
    });
    this.coreMesh = new THREE.Mesh(icosaGeometry, glassMaterial);
    this.coreGroup.add(this.coreMesh);

    // 2. Glowing Wireframe Shell
    const wireframeGeometry = new THREE.IcosahedronGeometry(1.605, 0);
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.45
    });
    this.wireMesh = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
    this.coreGroup.add(this.wireMesh);

    // 3. Inner Glowing Energy Crystal (Octahedron)
    const innerGeometry = new THREE.OctahedronGeometry(0.85, 0);
    const innerMaterial = new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.8,
      roughness: 0.2,
      metalness: 0.8
    });
    this.innerCrystal = new THREE.Mesh(innerGeometry, innerMaterial);
    this.coreGroup.add(this.innerCrystal);

    this.scene.add(this.coreGroup);
  }

  createOrbitalRings() {
    const ringRadii = [2.4, 2.8, 3.2];
    const ringColors = [0x38bdf8, 0x6366f1, 0xa855f7];

    ringRadii.forEach((radius, i) => {
      const ringGeometry = new THREE.TorusGeometry(radius, 0.015, 16, 100);
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: ringColors[i],
        transparent: true,
        opacity: 0.35 + i * 0.1
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      
      // Give initial inclinations
      ring.rotation.x = Math.PI / (3 + i);
      ring.rotation.y = (Math.PI / 4) * i;
      
      this.orbitRings.push({
        mesh: ring,
        speedX: 0.003 * (i % 2 === 0 ? 1 : -1),
        speedY: 0.005 * (i % 2 === 0 ? -1 : 1),
        speedZ: 0.002 * (i + 1)
      });

      this.scene.add(ring);
    });
  }

  createFloatingDataNodes() {
    const nodeCount = 40;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(nodeCount * 3);
    const colors = new Float32Array(nodeCount * 3);

    const c1 = new THREE.Color(0x38bdf8);
    const c2 = new THREE.Color(0xa855f7);
    const c3 = new THREE.Color(0xffffff);

    for (let i = 0; i < nodeCount; i++) {
      const radius = 2.0 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const chosenColor = i % 3 === 0 ? c1 : (i % 3 === 1 ? c2 : c3);
      colors[i * 3] = chosenColor.r;
      colors[i * 3 + 1] = chosenColor.g;
      colors[i * 3 + 2] = chosenColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.85
    });

    this.orbitalNodes = new THREE.Points(geometry, material);
    this.scene.add(this.orbitalNodes);
  }

  bindEvents() {
    window.addEventListener('resize', () => this.onResize(), { passive: true });

    window.addEventListener('mousemove', (e) => {
      const rect = this.container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      
      this.mouse.targetX = x * 0.8;
      this.mouse.targetY = y * 0.8;
    }, { passive: true });

    // Interactive Core Click Pulse
    this.container.addEventListener('click', () => {
      this.pulseCore();
    });
  }

  pulseCore() {
    this.targetScale = 1.35;
    this.corePulseSpeed = 0.18;
  }

  onResize() {
    if (!this.container || !this.renderer || !this.camera) return;
    const width = this.container.clientWidth || 500;
    const height = this.container.clientHeight || 500;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  animate() {
    this.animationId = requestAnimationFrame(() => this.animate());

    const delta = this.clock ? this.clock.getDelta() : 0.016;
    const elapsedTime = this.clock ? this.clock.getElapsedTime() : 0;

    // Smooth Lerp for Mouse Reaction
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;

    // Pulse Scale Spring Dynamics
    if (this.currentScale === undefined) this.currentScale = 1.0;
    if (this.targetScale === undefined) this.targetScale = 1.0;
    if (this.corePulseSpeed === undefined) this.corePulseSpeed = 0.08;

    this.currentScale += (this.targetScale - this.currentScale) * this.corePulseSpeed;
    if (this.targetScale > 1.0 && Math.abs(this.targetScale - this.currentScale) < 0.05) {
      this.targetScale = 1.0;
      this.corePulseSpeed = 0.08;
    }

    // Anti-gravity Core Levitation & Rotation
    if (this.coreGroup) {
      this.coreGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.2;
      this.coreGroup.scale.set(this.currentScale, this.currentScale, this.currentScale);
      
      // Core Rotations
      this.coreGroup.rotation.x = this.mouse.y * 0.6 + elapsedTime * 0.15;
      this.coreGroup.rotation.y = this.mouse.x * 0.6 + elapsedTime * 0.2;

      // Inner Crystal Counter-Rotation
      if (this.innerCrystal) {
        this.innerCrystal.rotation.x = -elapsedTime * 0.4;
        this.innerCrystal.rotation.z = elapsedTime * 0.35;
      }
    }

    // Rotate Orbital Rings
    this.orbitRings.forEach(ringObj => {
      ringObj.mesh.rotation.x += ringObj.speedX;
      ringObj.mesh.rotation.y += ringObj.speedY;
      ringObj.mesh.rotation.z += ringObj.speedZ;
    });

    // Rotate Orbital Points Cloud
    if (this.orbitalNodes) {
      this.orbitalNodes.rotation.y = elapsedTime * 0.08;
      this.orbitalNodes.rotation.x = Math.sin(elapsedTime * 0.1) * 0.2;
    }

    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }
}

