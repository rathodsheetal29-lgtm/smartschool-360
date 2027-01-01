/* ============================================================================
   SMARTSCHOOL 360 — THREE.JS ARCHITECTURAL 3D ENGINE
   Modern architectural school model with animated stakeholder arcs,
   orbital rings, crystalline AI lattice, and smooth camera choreography.
   Gracefully degrades if WebGL or Three.js is unavailable.
   ============================================================================ */

(function () {
  'use strict';

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initScenes() {
    if (typeof THREE === 'undefined') return;
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch (e) {
      console.warn('WebGL unavailable; continuing with graceful 2D fallback.');
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x091a17, 0.032);

    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(6.4, 5.2, 12.2);

    // ---- Architectural Lighting ----
    const ambient = new THREE.AmbientLight(0xf4f0e7, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf4f0e7, 1.15);
    keyLight.position.set(10, 14, 9);
    scene.add(keyLight);

    const goldRim = new THREE.PointLight(0xc8a96a, 1.6, 36);
    goldRim.position.set(-7, 6, 4);
    scene.add(goldRim);

    const terracottaWarm = new THREE.PointLight(0xc87855, 0.9, 28);
    terracottaWarm.position.set(8, 3, -6);
    scene.add(terracottaWarm);

    // ---- Shared Materials ----
    const matIvory = new THREE.MeshStandardMaterial({
      color: 0xebe4d4,
      roughness: 0.58,
      metalness: 0.08,
    });
    const matForest = new THREE.MeshStandardMaterial({
      color: 0x163a33,
      roughness: 0.52,
      metalness: 0.2,
    });
    const matPlinth = new THREE.MeshStandardMaterial({
      color: 0x102b27,
      roughness: 0.72,
      metalness: 0.16,
    });
    const matGold = new THREE.MeshStandardMaterial({
      color: 0xc8a96a,
      roughness: 0.28,
      metalness: 0.78,
      emissive: 0x3f3014,
      emissiveIntensity: 0.35,
    });
    const matGlass = new THREE.MeshStandardMaterial({
      color: 0x89ad9a,
      roughness: 0.18,
      metalness: 0.5,
      emissive: 0x4b6a5a,
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.78,
    });
    const matEmerald = new THREE.MeshStandardMaterial({
      color: 0x668b78,
      roughness: 0.65,
      metalness: 0.08,
    });
    const matTerracotta = new THREE.MeshStandardMaterial({
      color: 0xc87855,
      roughness: 0.45,
      metalness: 0.2,
      emissive: 0x472315,
      emissiveIntensity: 0.35,
    });

    // ---- Root Group Positioned Right of Hero Headline ----
    const worldGroup = new THREE.Group();
    worldGroup.position.set(2.9, -0.4, 0);
    scene.add(worldGroup);

    // Architectural drafting grid base
    const grid = new THREE.GridHelper(28, 28, 0xc8a96a, 0x20473f);
    grid.position.y = -0.36;
    grid.material.opacity = 0.22;
    grid.material.transparent = true;
    worldGroup.add(grid);

    // Campus Plinth
    const campusGroup = new THREE.Group();
    worldGroup.add(campusGroup);

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.32, 5.4), matPlinth);
    plinth.position.y = -0.16;
    campusGroup.add(plinth);

    const plinthTrim = new THREE.Mesh(new THREE.BoxGeometry(6.95, 0.06, 5.55), matGold);
    plinthTrim.position.y = 0.01;
    campusGroup.add(plinthTrim);

    // Courtyard Lawn
    const lawn = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.06, 4.4), matEmerald);
    lawn.position.y = 0.04;
    campusGroup.add(lawn);

    // Main Academic Building (Center)
    const mainBlock = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.55, 1.45), matIvory);
    mainBlock.position.set(0, 0.82, -0.7);
    campusGroup.add(mainBlock);

    // Recessed Glass Facade
    const mainGlass = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.9, 1.5), matGlass);
    mainGlass.position.set(0, 0.88, -0.68);
    campusGroup.add(mainGlass);

    // Cantilevered Architectural Roof Canopy
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(3.25, 0.14, 1.95), matForest);
    canopy.position.set(0, 1.66, -0.58);
    campusGroup.add(canopy);

    const canopyEdge = new THREE.Mesh(new THREE.BoxGeometry(3.32, 0.05, 2.02), matGold);
    canopyEdge.position.set(0, 1.74, -0.58);
    campusGroup.add(canopyEdge);

    // Central Clock / Atrium Spire
    const atrium = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.72, 0.95), matForest);
    atrium.position.set(0, 2.1, -0.7);
    campusGroup.add(atrium);

    const atriumCap = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.07, 1.06), matGold);
    atriumCap.position.set(0, 2.49, -0.7);
    campusGroup.add(atriumCap);

    // West Wing (Science / Labs)
    const westWing = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.05, 2.55), matIvory);
    westWing.position.set(-1.95, 0.56, 0.35);
    campusGroup.add(westWing);

    const westRoof = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.1, 2.7), matForest);
    westRoof.position.set(-1.95, 1.12, 0.35);
    campusGroup.add(westRoof);

    // East Wing (Library / Arts)
    const eastWing = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.25, 2.45), matIvory);
    eastWing.position.set(1.95, 0.66, 0.3);
    campusGroup.add(eastWing);

    const eastRoof = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.1, 2.6), matGold);
    eastRoof.position.set(1.95, 1.32, 0.3);
    campusGroup.add(eastRoof);

    // Entrance Colonnade Pillars
    for (let i = -2; i <= 2; i++) {
      const pillar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, 0.72, 10),
        matGold
      );
      pillar.position.set(i * 0.42, 0.4, 0.25);
      campusGroup.add(pillar);
    }

    // Minimalist Sculpted Courtyard Trees
    const treeCoords = [
      [-1.05, 1.15],
      [1.05, 1.15],
      [-2.8, -1.6],
      [2.8, -1.6],
    ];
    treeCoords.forEach(([tx, tz]) => {
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.06, 0.35, 8),
        matForest
      );
      trunk.position.set(tx, 0.24, tz);
      campusGroup.add(trunk);

      const crown = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.28, 0),
        matEmerald
      );
      crown.position.set(tx, 0.56, tz);
      campusGroup.add(crown);
    });

    // ---- Floating Orbit Rings ----
    const ringGeo1 = new THREE.TorusGeometry(4.4, 0.018, 10, 96);
    const ring1 = new THREE.Mesh(
      ringGeo1,
      new THREE.MeshBasicMaterial({ color: 0xc8a96a, transparent: true, opacity: 0.34 })
    );
    ring1.rotation.x = Math.PI / 2 - 0.18;
    ring1.position.y = 1.4;
    worldGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(5.6, 0.012, 8, 96);
    const ring2 = new THREE.Mesh(
      ringGeo2,
      new THREE.MeshBasicMaterial({ color: 0x668b78, transparent: true, opacity: 0.25 })
    );
    ring2.rotation.x = Math.PI / 2 + 0.22;
    ring2.position.y = 1.6;
    worldGroup.add(ring2);

    // ---- 4 Stakeholder Nodes & Luminous Arcs ----
    const stakeholderSpecs = [
      { name: 'Admin', pos: new THREE.Vector3(-4.1, 3.0, -1.5), mat: matGold, color: 0xc8a96a },
      { name: 'Teachers', pos: new THREE.Vector3(4.2, 2.8, -1.2), mat: matEmerald, color: 0x89ad9a },
      { name: 'Parents', pos: new THREE.Vector3(-3.3, 2.1, 3.2), mat: matTerracotta, color: 0xc87855 },
      { name: 'Students', pos: new THREE.Vector3(3.4, 2.3, 3.0), mat: matIvory, color: 0xf4f0e7 },
    ];

    const originPt = new THREE.Vector3(0, 2.55, -0.7);
    const pulses = [];
    const stakeNodes = [];

    stakeholderSpecs.forEach((spec, idx) => {
      const nodeGeo = new THREE.OctahedronGeometry(0.32, 1);
      const node = new THREE.Mesh(nodeGeo, spec.mat);
      node.position.copy(spec.pos);
      worldGroup.add(node);
      stakeNodes.push({ mesh: node, basePos: spec.pos.clone(), phase: idx * 1.4 });

      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.48, 0.015, 8, 32),
        new THREE.MeshBasicMaterial({ color: spec.color, transparent: true, opacity: 0.55 })
      );
      halo.position.copy(spec.pos);
      halo.lookAt(camera.position);
      worldGroup.add(halo);

      const mid = originPt
        .clone()
        .lerp(spec.pos, 0.5)
        .add(new THREE.Vector3(0, 1.45, 0));
      const curve = new THREE.QuadraticBezierCurve3(originPt, mid, spec.pos);
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 36, 0.018, 6, false),
        new THREE.MeshBasicMaterial({ color: spec.color, transparent: true, opacity: 0.5 })
      );
      worldGroup.add(tube);

      const pulse = new THREE.Mesh(
        new THREE.SphereGeometry(0.085, 10, 10),
        new THREE.MeshBasicMaterial({ color: spec.color })
      );
      worldGroup.add(pulse);
      pulses.push({ curve, mesh: pulse, offset: idx * 0.27 });
    });

    // ---- Floating AI Geometric Lattice (emphasised in AI/Data scenes) ----
    const latticeGroup = new THREE.Group();
    const latticeWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(3.2, 1),
      new THREE.MeshBasicMaterial({
        color: 0xc8a96a,
        wireframe: true,
        transparent: true,
        opacity: 0.0,
      })
    );
    latticeGroup.add(latticeWire);
    latticeGroup.position.set(0, 2.1, 0);
    worldGroup.add(latticeGroup);

    // ---- Ambient Architectural Dust Particles ----
    const particleCount = 160;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 28;
      pPositions[i * 3 + 1] = Math.random() * 11 - 1;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 24;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xc8a96a,
      size: 0.075,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // ---- Camera Targets per Scene Index (0..16) ----
    const targets = [
      { cam: [6.4, 5.1, 12.2], pos: [3.1, -0.35, 0], lattice: 0.0 },
      { cam: [0.0, 6.2, 14.5], pos: [0.0, -0.9, -2.5], lattice: 0.08 },
      { cam: [-4.8, 5.2, 13.8], pos: [1.8, -0.6, -2.2], lattice: 0.1 },
      { cam: [-5.5, 4.8, 12.5], pos: [2.2, -0.4, -1.5], lattice: 0.14 },
      { cam: [4.2, 4.6, 11.4], pos: [-2.1, -0.5, -1.4], lattice: 0.24 },
      { cam: [0.0, 8.2, 11.2], pos: [0.0, -0.8, -1.5], lattice: 0.06 },
      { cam: [-6.0, 4.2, 11.8], pos: [-2.8, -0.6, -2.0], lattice: 0.08 },
      { cam: [5.4, 5.6, 13.4], pos: [2.5, -0.8, -2.0], lattice: 0.06 },
      { cam: [-3.8, 4.8, 13.0], pos: [1.8, -0.5, -2.2], lattice: 0.1 },
      { cam: [0.0, 7.2, 13.6], pos: [0.0, -0.8, -2.6], lattice: 0.06 },
      { cam: [4.8, 4.2, 11.8], pos: [0.8, -0.6, -1.5], lattice: 0.24 },
      { cam: [0.0, 3.8, 9.8], pos: [0.0, -0.7, -0.8], lattice: 0.36 },
      { cam: [-4.2, 5.0, 12.8], pos: [1.6, -0.7, -2.0], lattice: 0.12 },
      { cam: [5.1, 4.5, 11.6], pos: [2.2, -0.4, -1.2], lattice: 0.26 },
      { cam: [-4.5, 5.5, 13.2], pos: [2.0, -0.9, -2.0], lattice: 0.08 },
      { cam: [5.6, 4.8, 11.4], pos: [2.4, -0.4, -1.2], lattice: 0.22 },
      { cam: [0.0, 4.4, 10.6], pos: [0.0, -0.5, -1.4], lattice: 0.34 },
    ];

    let mouseX = 0;
    let mouseY = 0;
    window.addEventListener(
      'mousemove',
      (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      },
      { passive: true }
    );

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const t = prefersReduced ? 0.5 : clock.getElapsedTime();
      const idx = Math.min(Math.max(window.SMARTSCHOOL_SCENE_INDEX || 0, 0), targets.length - 1);
      const tgt = targets[idx];

      // Smoothly interpolate camera & world group
      const goalX = tgt.cam[0] + mouseX * 0.9;
      const goalY = tgt.cam[1] - mouseY * 0.45;
      const goalZ = tgt.cam[2];

      camera.position.x += (goalX - camera.position.x) * 0.035;
      camera.position.y += (goalY - camera.position.y) * 0.035;
      camera.position.z += (goalZ - camera.position.z) * 0.035;
      camera.lookAt(worldGroup.position.x * 0.55, 0.95, 0);

      worldGroup.position.x += (tgt.pos[0] - worldGroup.position.x) * 0.04;
      worldGroup.position.y += (tgt.pos[1] - worldGroup.position.y) * 0.04;
      worldGroup.position.z += (tgt.pos[2] - worldGroup.position.z) * 0.04;

      if (!prefersReduced) {
        campusGroup.rotation.y = Math.sin(t * 0.18) * 0.16;
        ring1.rotation.z = t * 0.08;
        ring2.rotation.z = -t * 0.06;
        latticeGroup.rotation.y = t * 0.12;
        latticeGroup.rotation.x = Math.sin(t * 0.1) * 0.15;
        particles.rotation.y = t * 0.015;
      }

      latticeWire.material.opacity += (tgt.lattice - latticeWire.material.opacity) * 0.04;

      stakeNodes.forEach((n) => {
        n.mesh.position.y = n.basePos.y + Math.sin(t * 1.15 + n.phase) * 0.18;
        n.mesh.rotation.y = t * 0.5 + n.phase;
      });

      pulses.forEach((p) => {
        const u = (t * 0.24 + p.offset) % 1;
        p.mesh.position.copy(p.curve.getPoint(u));
      });

      renderer.render(scene, camera);
    }

    animate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScenes);
  } else {
    initScenes();
  }
})();
