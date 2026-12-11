import {
  ACESFilmicToneMapping,
  AmbientLight,
  Box3,
  CanvasTexture,
  Color,
  DirectionalLight,
  DoubleSide,
  HemisphereLight,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PMREMGenerator,
  PerspectiveCamera,
  PlaneGeometry,
  RoomEnvironment,
  SRGBColorSpace,
  Scene,
  Vector3,
  WebGLRenderer,
  GLTFLoader,
  OrbitControls,
} from './vendor/three-hspa06.js';

const PRESET_VIEWS = {
  front: { azimuth: -0.36, elevation: 0.08, distance: 0.65 },
  tank: { azimuth: -1.14, elevation: 0.1, distance: 0.65 },
  back: { azimuth: 2.78, elevation: 0.08, distance: 0.65 },
  side: { azimuth: 1.36, elevation: 0.06, distance: 0.66 },
};

const COPY = {
  zh: {
    showPhoto: '查看实拍图',
    show3d: '返回 360° 3D',
    hint3d: '可拖拽 360° 旋转查看细节',
    hintPhoto: '官方高清外观实拍图',
    spinOn: '⟳ 自动旋转',
    spinOff: '▶ 继续旋转',
  },
  en: {
    showPhoto: 'Studio Photo',
    show3d: '360° 3D View',
    hint3d: 'Drag to orbit 360° · Inspect details',
    hintPhoto: 'Official studio product photo',
    spinOn: '⟳ Orbit',
    spinOff: '▶ Orbit',
  },
};

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

function createContactShadow() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.05,
    size / 2,
    size / 2,
    size * 0.48,
  );
  grad.addColorStop(0, 'rgba(7, 42, 62, 0.24)');
  grad.addColorStop(0.55, 'rgba(7, 42, 62, 0.09)');
  grad.addColorStop(1, 'rgba(7, 42, 62, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new CanvasTexture(canvas);
  const mat = new MeshBasicMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
  });
  const mesh = new Mesh(new PlaneGeometry(0.32, 0.22), mat);
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

function upgradeMaterials(root) {
  root.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    if (obj.geometry && !obj.geometry.attributes.normal) {
      obj.geometry.computeVertexNormals();
    }
    const matName = obj.material.name || obj.name || '';

    if (matName.includes('WaterTankLid')) {
      obj.material = new MeshPhysicalMaterial({
        name: matName,
        color: new Color('#79d9ee'),
        roughness: 0.1,
        metalness: 0.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        ior: 1.49,
        reflectivity: 0.78,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
        side: DoubleSide,
        envMapIntensity: 1.15,
      });
      obj.renderOrder = 12;
      return;
    }

    if (matName.includes('WaterTank')) {
      obj.material = new MeshPhysicalMaterial({
        name: matName,
        color: new Color('#96e6f6'),
        roughness: 0.07,
        metalness: 0.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        ior: 1.49,
        reflectivity: 0.82,
        transparent: true,
        opacity: 0.38,
        depthWrite: false,
        side: DoubleSide,
        envMapIntensity: 1.25,
      });
      obj.renderOrder = 10;
      return;
    }

    if (matName.includes('FrontHousing')) {
      obj.material = new MeshPhysicalMaterial({
        name: matName,
        color: new Color('#f8fafc'),
        roughness: 0.32,
        metalness: 0.0,
        clearcoat: 0.18,
        clearcoatRoughness: 0.34,
        envMapIntensity: 0.85,
      });
      obj.renderOrder = 1;
      return;
    }

    if (matName.includes('RearHousing')) {
      obj.material = new MeshPhysicalMaterial({
        name: matName,
        color: new Color('#eef3f7'),
        roughness: 0.38,
        metalness: 0.0,
        clearcoat: 0.12,
        clearcoatRoughness: 0.4,
        envMapIntensity: 0.8,
      });
      obj.renderOrder = 1;
      return;
    }

    if (matName.includes('BatteryCover')) {
      obj.material = new MeshPhysicalMaterial({
        name: matName,
        color: new Color('#f2f6f9'),
        roughness: 0.35,
        metalness: 0.0,
        clearcoat: 0.14,
        clearcoatRoughness: 0.38,
        envMapIntensity: 0.82,
      });
      obj.renderOrder = 2;
      return;
    }

    if (matName.includes('TankSeat')) {
      obj.material = new MeshPhysicalMaterial({
        name: matName,
        color: new Color('#e4edf2'),
        roughness: 0.42,
        metalness: 0.04,
        envMapIntensity: 0.75,
      });
      obj.renderOrder = 2;
      return;
    }

    if (matName.includes('PipeFittings')) {
      obj.material = new MeshPhysicalMaterial({
        name: matName,
        color: new Color('#d5dde4'),
        roughness: 0.24,
        metalness: 0.84,
        envMapIntensity: 1.15,
      });
      obj.renderOrder = 2;
      return;
    }

    if (matName.includes('LED_Display')) {
      obj.material.roughness = 0.08;
      obj.material.metalness = 0.05;
      if (obj.material.emissiveIntensity !== undefined) {
        obj.material.emissiveIntensity = 0.92;
      }
      obj.renderOrder = 3;
    }
  });
}

function sphericalToCartesian(azimuth, elevation, distance, target) {
  const cosEl = Math.cos(elevation);
  return new Vector3(
    target.x + distance * cosEl * Math.sin(azimuth),
    target.y + distance * Math.sin(elevation),
    target.z + distance * cosEl * Math.cos(azimuth),
  );
}

function initStage(stageEl) {
  if (!supportsWebGL()) return;

  const modelUrl = stageEl.dataset.model;
  const lang = stageEl.dataset.lang === 'en' ? 'en' : 'zh';
  const copy = COPY[lang];
  const hostEl = stageEl.querySelector('.stage-canvas-host');
  const loadingEl = stageEl.querySelector('.stage-loading-badge');
  const hudTop = stageEl.querySelector('.stage-hud-top');
  const hudBottom = stageEl.querySelector('.stage-hud-bottom');
  const modeBtn = stageEl.querySelector('[data-action="toggle-mode"]');
  const spinBtn = stageEl.querySelector('[data-action="toggle-spin"]');
  const hintEl = stageEl.querySelector('[data-stage-hint]');
  const viewButtons = Array.from(stageEl.querySelectorAll('[data-view]'));

  if (!modelUrl || !hostEl) return;

  const params = new URLSearchParams(window.location.search);
  const queryView = params.get('view');
  const initialView = PRESET_VIEWS[queryView] ? queryView : 'front';
  const spinParam = params.get('spin');
  const studioMode = params.get('studio') === '1';

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const defaultAutoRotate =
    spinParam === '0' || studioMode ? false : !prefersReducedMotion;

  if (studioMode) {
    document.body.classList.add('is-studio-shot');
  }

  if (loadingEl) loadingEl.hidden = false;

  const scene = new Scene();
  const camera = new PerspectiveCamera(34, 1.35, 0.02, 10);
  const renderer = new WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  hostEl.appendChild(renderer.domElement);

  const pmrem = new PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const hemiLight = new HemisphereLight(0xffffff, 0xcbe3ed, 0.95);
  scene.add(hemiLight);

  const ambientLight = new AmbientLight(0xffffff, 0.35);
  scene.add(ambientLight);

  const keyLight = new DirectionalLight(0xffffff, 1.35);
  keyLight.position.set(1.2, 1.8, 2.0);
  scene.add(keyLight);

  const fillLight = new DirectionalLight(0xd9f4fb, 0.85);
  fillLight.position.set(-1.8, 0.8, 1.2);
  scene.add(fillLight);

  const rimLight = new DirectionalLight(0xeef9fd, 0.75);
  rimLight.position.set(0.5, 1.1, -2.0);
  scene.add(rimLight);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.enablePan = false;
  controls.minDistance = 0.4;
  controls.maxDistance = 0.92;
  controls.minPolarAngle = MathUtils.degToRad(24);
  controls.maxPolarAngle = MathUtils.degToRad(152);
  controls.autoRotate = defaultAutoRotate;
  controls.autoRotateSpeed = 0.45;

  // Allow natural page scrolling over the hero stage; zoom only on Ctrl+wheel or pinch
  renderer.domElement.addEventListener(
    'wheel',
    (event) => {
      if (!event.ctrlKey) {
        event.stopImmediatePropagation();
      }
    },
    { capture: true, passive: true },
  );

  const target = new Vector3(0, 0, 0);
  let activeTween = null;
  let is3dVisible = true;
  let isInViewport = true;
  let rafId = 0;

  function syncSize() {
    const rect = hostEl.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }

  function updateSpinButton() {
    if (!spinBtn) return;
    spinBtn.setAttribute('aria-pressed', String(controls.autoRotate));
    spinBtn.textContent = controls.autoRotate ? copy.spinOn : copy.spinOff;
    spinBtn.classList.toggle('active', controls.autoRotate);
  }

  function setActivePresetButton(name) {
    viewButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === name);
    });
  }

  function animateToView(name, instant = false) {
    const preset = PRESET_VIEWS[name] || PRESET_VIEWS.front;
    const endPos = sphericalToCartesian(
      preset.azimuth,
      preset.elevation,
      preset.distance,
      target,
    );
    setActivePresetButton(name);
    if (instant) {
      activeTween = null;
      camera.position.copy(endPos);
      controls.target.copy(target);
      controls.update();
      renderer.render(scene, camera);
      return;
    }
    activeTween = {
      startPos: camera.position.clone(),
      endPos,
      startTime: performance.now(),
      duration: 520,
    };
  }

  controls.addEventListener('start', () => {
    activeTween = null;
    if (controls.autoRotate) {
      controls.autoRotate = false;
      updateSpinButton();
    }
  });

  function renderFrame(now) {
    if (!is3dVisible || !isInViewport) {
      rafId = 0;
      return;
    }
    rafId = window.requestAnimationFrame(renderFrame);
    if (activeTween) {
      const t = Math.min(1, (now - activeTween.startTime) / activeTween.duration);
      const ease = 1 - Math.pow(1 - t, 3);
      camera.position.lerpVectors(activeTween.startPos, activeTween.endPos, ease);
      if (t >= 1) activeTween = null;
    }
    controls.update();
    renderer.render(scene, camera);
  }

  function ensureLoop() {
    if (!rafId && is3dVisible && isInViewport) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  }

  function setMode(show3d) {
    is3dVisible = show3d;
    stageEl.classList.toggle('is-3d-active', show3d);
    stageEl.classList.toggle('is-photo-mode', !show3d);
    hostEl.hidden = !show3d;
    if (hudBottom) hudBottom.hidden = !show3d;
    if (modeBtn) {
      modeBtn.setAttribute('aria-pressed', String(show3d));
      modeBtn.textContent = show3d ? copy.showPhoto : copy.show3d;
    }
    if (hintEl) {
      hintEl.textContent = show3d ? copy.hint3d : copy.hintPhoto;
    }
    if (show3d) {
      syncSize();
      ensureLoop();
    } else if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  const loader = new GLTFLoader();
  loader.load(
    modelUrl,
    (gltf) => {
      const model = gltf.scene;
      upgradeMaterials(model);

      const box = new Box3().setFromObject(model);
      const center = box.getCenter(new Vector3());
      model.position.sub(center);
      scene.add(model);

      const size = box.getSize(new Vector3());
      const shadow = createContactShadow();
      shadow.position.set(0, -size.y * 0.525, 0);
      scene.add(shadow);

      if (loadingEl) loadingEl.hidden = true;
      hostEl.hidden = false;
      if (hudTop) hudTop.hidden = studioMode;
      if (hudBottom) hudBottom.hidden = studioMode;

      syncSize();
      animateToView(initialView, true);
      updateSpinButton();
      setMode(true);
      if (studioMode && hudBottom) hudBottom.hidden = true;

      if (window.ResizeObserver) {
        const ro = new ResizeObserver(() => {
          if (is3dVisible) {
            syncSize();
            renderer.render(scene, camera);
          }
        });
        ro.observe(hostEl);
      }

      if (window.IntersectionObserver) {
        const io = new IntersectionObserver(
          (entries) => {
            isInViewport = entries.some((entry) => entry.isIntersecting);
            if (isInViewport) {
              ensureLoop();
            } else if (rafId) {
              window.cancelAnimationFrame(rafId);
              rafId = 0;
            }
          },
          { threshold: 0.05 },
        );
        io.observe(stageEl);
      }

      viewButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          controls.autoRotate = false;
          updateSpinButton();
          animateToView(btn.dataset.view, false);
        });
      });

      if (spinBtn) {
        spinBtn.addEventListener('click', () => {
          controls.autoRotate = !controls.autoRotate;
          activeTween = null;
          updateSpinButton();
        });
      }

      if (modeBtn) {
        modeBtn.addEventListener('click', () => {
          setMode(!is3dVisible);
        });
      }

      window.__hspa06Stage = {
        setView(name) {
          controls.autoRotate = false;
          updateSpinButton();
          setMode(true);
          animateToView(name, true);
        },
        setOrbit(azimuthDeg, elevationDeg, distance = 0.6) {
          controls.autoRotate = false;
          updateSpinButton();
          setMode(true);
          activeTween = null;
          camera.position.copy(
            sphericalToCartesian(
              MathUtils.degToRad(azimuthDeg),
              MathUtils.degToRad(elevationDeg),
              distance,
              target,
            ),
          );
          controls.target.copy(target);
          controls.update();
          renderer.render(scene, camera);
        },
        setMode,
        snapshot(width = 1200, height = 900, bgColor = '#f2f9fc') {
          const prevW = renderer.domElement.width;
          const prevH = renderer.domElement.height;
          const prevPR = renderer.getPixelRatio();
          const prevBg = scene.background;
          scene.background = bgColor ? new Color(bgColor) : null;
          renderer.setPixelRatio(1);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height, false);
          controls.update();
          renderer.render(scene, camera);
          const url = renderer.domElement.toDataURL('image/png');
          scene.background = prevBg;
          renderer.setPixelRatio(prevPR);
          renderer.setSize(
            Math.max(1, Math.round(prevW / prevPR)),
            Math.max(1, Math.round(prevH / prevPR)),
            false,
          );
          syncSize();
          renderer.render(scene, camera);
          return url;
        },
      };
    },
    undefined,
    () => {
      // Graceful fallback: keep static HD WebP photo visible with zero broken UI
      if (loadingEl) loadingEl.hidden = true;
      hostEl.hidden = true;
      if (hudTop) hudTop.hidden = true;
      if (hudBottom) hudBottom.hidden = true;
      stageEl.classList.remove('is-3d-active');
      renderer.dispose();
      pmrem.dispose();
    },
  );
}

document.querySelectorAll('[data-hspa06-3d]').forEach((el) => {
  initStage(el);
});
