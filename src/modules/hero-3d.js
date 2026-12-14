import {
  Scene,
  PerspectiveCamera,
  WebGLRenderer,
  Group,
  BufferGeometry,
  Float32BufferAttribute,
  Points,
  PointsMaterial,
  Line,
  LineBasicMaterial,
  CanvasTexture,
  Sprite,
  SpriteMaterial,
  AdditiveBlending,
  Color,
  Vector3
} from 'three';

function createOrangeBacklightTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (!ctx) return null;

  const g = ctx.createRadialGradient(128, 128, 4, 128, 128, 114);
  g.addColorStop(0, 'rgba(255, 118, 46, 0.92)');
  g.addColorStop(0.32, 'rgba(255, 90, 31, 0.44)');
  g.addColorStop(0.64, 'rgba(140, 42, 10, 0.12)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  return new CanvasTexture(c);
}

function createFibonacciSpherePositions(count, radius) {
  const positions = new Float32Array(count * 3);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    positions[i * 3] = Math.cos(theta) * r * radius;
    positions[i * 3 + 1] = y * radius;
    positions[i * 3 + 2] = Math.sin(theta) * r * radius;
  }
  return positions;
}

function createGreatCirclePoints(radius, segments, tiltX, tiltY, tiltZ) {
  const pts = [];
  const v = new Vector3();
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    v.set(Math.cos(a) * radius, Math.sin(a) * radius, 0);
    v.applyAxisAngle(new Vector3(1, 0, 0), tiltX);
    v.applyAxisAngle(new Vector3(0, 1, 0), tiltY);
    v.applyAxisAngle(new Vector3(0, 0, 1), tiltZ);
    pts.push(v.x, v.y, v.z);
  }
  return pts;
}

export function initHero3D() {
  const stage = document.querySelector('.hero-3d-stage');
  const canvas = document.getElementById('hero-3d-canvas');
  const hero = document.getElementById('hero');
  if (!stage || !canvas || !hero) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  if (reduced || saveData) {
    window.__vektorHero3D = { mode: 'fallback', reason: reduced ? 'reduced-motion' : 'save-data', pointCount: 0, active: false };
    return;
  }

  let renderer;
  try {
    renderer = new WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch {
    window.__vektorHero3D = { mode: 'fallback', reason: 'webgl-unavailable', pointCount: 0, active: false };
    return;
  }

  if (!renderer.getContext()) {
    renderer.dispose();
    window.__vektorHero3D = { mode: 'fallback', reason: 'webgl-context-null', pointCount: 0, active: false };
    return;
  }

  const isMobile = window.innerWidth < 768;
  const maxPoints = isMobile ? 2500 : 5000;
  let activePointCount = maxPoints;

  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0, 4.35);

  const rootGroup = new Group();
  scene.add(rootGroup);

  // Slight bright-orange backlight behind the right hemisphere of the globe
  let glowSprite = null;
  const glowTex = createOrangeBacklightTexture();
  if (glowTex) {
    const glowMat = new SpriteMaterial({
      map: glowTex,
      transparent: true,
      opacity: 0.36,
      blending: AdditiveBlending,
      depthWrite: false
    });
    glowSprite = new Sprite(glowMat);
    glowSprite.scale.set(5.1, 5.1, 1);
    scene.add(glowSprite);
  }

  const dprCap = isMobile ? 1.5 : 1.75;
  const resize = () => {
    const rect = stage.getBoundingClientRect();
    const w = Math.max(120, Math.floor(rect.width));
    const h = Math.max(120, Math.floor(rect.height));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Fit larger 1.67 radius sphere + scroll scale completely uncut across all viewports
    camera.position.z = Math.max(5.25, 5.45 / Math.max(0.58, camera.aspect));
    camera.updateProjectionMatrix();

    // Keep globe anchored visually behind/right of the floating panels even on wide 1920px+ screens
    const isDesktop = window.innerWidth >= 960;
    const extraRight = isDesktop ? Math.max(0, (window.innerWidth - 1440) * 0.5) : 0;
    const gx = isDesktop ? 0.62 - Math.min(0.68, extraRight / 360) : 0.42;
    rootGroup.position.x = gx;
    if (glowSprite) {
      glowSprite.position.set(gx + 0.58, 0.08, -1.45);
    }
  };
  resize();

  // Bone sphere point cloud with subtle warm orange shading on right hemisphere
  const sphereGeo = new BufferGeometry();
  const sphereRadius = 1.62;
  const positions = createFibonacciSpherePositions(maxPoints, sphereRadius);
  const colors = new Float32Array(maxPoints * 3);
  const boneCol = new Color('#E9E7E0');
  const warmCol = new Color('#FF8A47');
  const tmpCol = new Color();
  for (let i = 0; i < maxPoints; i++) {
    const nx = positions[i * 3] / sphereRadius;
    const warmMix = Math.max(0, Math.min(0.46, (nx + 0.15) * 0.42));
    tmpCol.copy(boneCol).lerp(warmCol, warmMix);
    colors[i * 3] = tmpCol.r;
    colors[i * 3 + 1] = tmpCol.g;
    colors[i * 3 + 2] = tmpCol.b;
  }
  sphereGeo.setAttribute('position', new Float32BufferAttribute(positions, 3));
  sphereGeo.setAttribute('color', new Float32BufferAttribute(colors, 3));
  sphereGeo.setDrawRange(0, activePointCount);

  const sphereMat = new PointsMaterial({
    vertexColors: true,
    size: isMobile ? 0.026 : 0.022,
    transparent: true,
    opacity: 0.82,
    sizeAttenuation: true
  });
  const spherePoints = new Points(sphereGeo, sphereMat);
  rootGroup.add(spherePoints);

  // 4 great-circle arcs + moving additive --signal pulses
  const arcConfigs = [
    { tiltX: 0.48, tiltY: 0.25, tiltZ: 0.1, speed: 0.34, offset: 0.0 },
    { tiltX: -0.72, tiltY: 0.62, tiltZ: 0.4, speed: 0.27, offset: 0.25 },
    { tiltX: 1.05, tiltY: -0.45, tiltZ: -0.2, speed: 0.41, offset: 0.55 },
    { tiltX: -0.22, tiltY: -0.95, tiltZ: 0.6, speed: 0.31, offset: 0.78 }
  ];

  const pulseLength = 18;
  const arcSegments = 128;
  const pulses = [];

  arcConfigs.forEach((cfg) => {
    const ringPts = createGreatCirclePoints(1.67, arcSegments, cfg.tiltX, cfg.tiltY, cfg.tiltZ);
    const arcGeo = new BufferGeometry();
    arcGeo.setAttribute('position', new Float32BufferAttribute(ringPts, 3));
    const arcMat = new LineBasicMaterial({
      color: new Color('#E9E7E0'),
      transparent: true,
      opacity: 0.18
    });
    rootGroup.add(new Line(arcGeo, arcMat));

    // Moving signal pulse segment (additive blending inside WebGL canvas)
    const pulseGeo = new BufferGeometry();
    const pulsePos = new Float32Array(pulseLength * 3);
    pulseGeo.setAttribute('position', new Float32BufferAttribute(pulsePos, 3));
    const pulseMat = new PointsMaterial({
      color: new Color('#FF5A1F'),
      size: isMobile ? 0.045 : 0.04,
      transparent: true,
      opacity: 0.95,
      blending: AdditiveBlending,
      depthWrite: false
    });
    const pulsePts = new Points(pulseGeo, pulseMat);
    rootGroup.add(pulsePts);
    pulses.push({ ringPts, pulseGeo, pulsePos, speed: cfg.speed, offset: cfg.offset });
  });

  stage.classList.add('is-webgl');

  // Pointer tilt (desktop <= 6deg)
  const maxTilt = (6 * Math.PI) / 180;
  let targetTiltX = 0;
  let targetTiltY = 0;
  let currentTiltX = 0;
  let currentTiltY = 0;

  if (!isMobile) {
    window.addEventListener(
      'pointermove',
      (e) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        targetTiltY = Math.max(-1, Math.min(1, nx)) * maxTilt;
        targetTiltX = Math.max(-1, Math.min(1, ny)) * maxTilt;
      },
      { passive: true }
    );
  }

  // Gentle scroll linkage through hero
  let scrollProgress = 0;
  const onScroll = () => {
    const rect = hero.getBoundingClientRect();
    const total = Math.max(1, rect.height);
    scrollProgress = Math.max(0, Math.min(1, -rect.top / total));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  let isVisible = true;
  let isTabActive = !document.hidden;
  let rafId = 0;
  let prevTime = performance.now();
  let slowAccumMs = 0;
  let reducedQuality = false;

  const stateObj = {
    mode: 'webgl',
    pointCount: activePointCount,
    active: true,
    reducedQuality: false
  };
  window.__vektorHero3D = stateObj;

  function renderFrame(now) {
    if (!isVisible || !isTabActive) {
      rafId = 0;
      stateObj.active = false;
      return;
    }

    const dt = now - prevTime;
    prevTime = now;

    // Adaptive quality guard: halve points if frame time > 24ms for 2s
    if (!reducedQuality && dt > 24 && dt < 250) {
      slowAccumMs += dt;
      if (slowAccumMs >= 2000) {
        reducedQuality = true;
        activePointCount = Math.floor(maxPoints / 2);
        sphereGeo.setDrawRange(0, activePointCount);
        stateObj.pointCount = activePointCount;
        stateObj.reducedQuality = true;
      }
    } else if (dt <= 24) {
      slowAccumMs = Math.max(0, slowAccumMs - dt * 0.5);
    }

    const t = now * 0.001;
    currentTiltX += (targetTiltX - currentTiltX) * 0.08;
    currentTiltY += (targetTiltY - currentTiltY) * 0.08;

    rootGroup.rotation.y = t * 0.14 + currentTiltY + scrollProgress * 0.42;
    rootGroup.rotation.x = currentTiltX + scrollProgress * 0.14;
    const scale = 1 + scrollProgress * 0.08;
    rootGroup.scale.set(scale, scale, scale);

    // Update pulse trails along great circles
    for (let p = 0; p < pulses.length; p++) {
      const item = pulses[p];
      const head = ((t * item.speed + item.offset) % 1) * arcSegments;
      for (let k = 0; k < pulseLength; k++) {
        let segIdx = Math.floor(head - k);
        while (segIdx < 0) segIdx += arcSegments;
        segIdx = segIdx % arcSegments;
        item.pulsePos[k * 3] = item.ringPts[segIdx * 3];
        item.pulsePos[k * 3 + 1] = item.ringPts[segIdx * 3 + 1];
        item.pulsePos[k * 3 + 2] = item.ringPts[segIdx * 3 + 2];
      }
      item.pulseGeo.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(renderFrame);
  }

  function syncLoop() {
    const shouldRun = isVisible && isTabActive;
    stateObj.active = shouldRun;
    if (shouldRun && !rafId) {
      prevTime = performance.now();
      rafId = requestAnimationFrame(renderFrame);
    } else if (!shouldRun && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        syncLoop();
      },
      { threshold: 0.05 }
    );
    io.observe(stage);
  }

  document.addEventListener('visibilitychange', () => {
    isTabActive = !document.hidden;
    syncLoop();
  });

  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(resize);
    ro.observe(stage);
  } else {
    window.addEventListener('resize', resize, { passive: true });
  }

  syncLoop();
}
