/* WorldScape 3.0 — Interactive 3D White-Box Space Explorer.
   Self-contained Three.js ES module (no CDN). Plays a smooth auto-tour along
   each scene's real calibrated trajectory and seamlessly hands off to full
   free-camera exploration (drag to orbit/look, right-drag to pan, scroll to
   zoom, WASD/Arrows to walk inside the white-box space). */
import * as THREE from "./assets/vendor/three/three.module.min.js";
import { GLTFLoader } from "./assets/vendor/three/GLTFLoader.js";
import { OrbitControls } from "./assets/vendor/three/OrbitControls.js";

const stage = document.getElementById("wb3d-stage");
const canvasWrap = document.getElementById("wb3d-canvas-wrap");
const switcher = document.getElementById("wb3d-switcher");
const statusDot = document.getElementById("wb3d-dot");
const statusLabel = document.getElementById("wb3d-status");
const titleEl = document.getElementById("wb3d-title");
const loadingEl = document.getElementById("wb3d-loading");
const btnTour = document.getElementById("wb3d-tour");
const btnReset = document.getElementById("wb3d-reset");
const btnFs = document.getElementById("wb3d-fs");

if (stage && canvasWrap && switcher) {
  init().catch((err) => {
    console.error("White-box 3D viewer init failed:", err);
    if (loadingEl) {
      loadingEl.textContent = "WebGL 3D preview unavailable in this browser.";
      loadingEl.classList.add("show");
    }
  });
}

async function init() {
  const res = await fetch("assets/worlds/worlds.json");
  const worlds = await res.json();
  if (!Array.isArray(worlds) || !worlds.length) return;

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Three.js renderer & studio clay scene ---------------- */
  const BG = 0xeceff3;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG);
  scene.fog = new THREE.Fog(BG, 38, 170);

  const camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.05, 450);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  canvasWrap.appendChild(renderer.domElement);

  /* Crisp studio architectural matte-clay lighting */
  const hemi = new THREE.HemisphereLight(0xffffff, 0xb6beca, 1.32);
  hemi.position.set(0, 50, 0);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfffdf8, 1.38);
  keyLight.position.set(18, 32, 16);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1536, 1536);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 120;
  const sd = 28;
  keyLight.shadow.camera.left = -sd;
  keyLight.shadow.camera.right = sd;
  keyLight.shadow.camera.top = sd;
  keyLight.shadow.camera.bottom = -sd;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.02;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xdbe6f6, 0.52);
  fillLight.position.set(-22, 16, -18);
  scene.add(fillLight);

  const clayMaterial = new THREE.MeshStandardMaterial({
    color: 0xeaecef,
    roughness: 0.92,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });

  /* OrbitControls + seamless WASD walking */
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.075;
  controls.rotateSpeed = 0.68;
  controls.panSpeed = 0.78;
  controls.zoomSpeed = 0.9;
  controls.screenSpacePanning = true;
  controls.maxPolarAngle = Math.PI * 0.94;
  controls.minDistance = 0.25;
  controls.maxDistance = 80;

  /* ---------------- state ---------------- */
  const loader = new GLTFLoader();
  const cache = new Map();       // id -> { group, pCurve, tCurve, center, walkSpeed }
  let currentWorld = null;
  let currentEntry = null;
  let activeIdx = 0;
  let loadToken = 0;

  let autoTour = !reduced;
  let tourTime = 0;
  let blend = null;              // smooth transition back onto tour path
  let visible = true;
  const keys = new Set();

  function setModeUI() {
    if (statusDot) statusDot.classList.toggle("exploring", !autoTour);
    if (statusLabel) statusLabel.textContent = autoTour ? "Auto-tour" : "Exploring";
    if (btnTour) {
      btnTour.classList.toggle("active", autoTour);
      btnTour.setAttribute("aria-pressed", autoTour ? "true" : "false");
      btnTour.querySelector(".lbl").textContent = autoTour ? "Pause tour" : "Auto-tour";
    }
  }

  function enterExploreMode() {
    if (!autoTour && !blend) return;
    autoTour = false;
    blend = null;
    setModeUI();
  }

  /* Pause auto-tour the instant the user interacts */
  controls.addEventListener("start", enterExploreMode);
  renderer.domElement.addEventListener("wheel", enterExploreMode, { passive: true });
  renderer.domElement.addEventListener("pointerdown", () => {
    stage.focus({ preventScroll: true });
  });

  /* Keyboard walking (WASD / Arrow keys / Q-E) when stage is hovered or focused */
  let pointerInside = false;
  stage.addEventListener("pointerenter", () => (pointerInside = true));
  stage.addEventListener("pointerleave", () => (pointerInside = false));

  const WALK_KEYS = new Set([
    "KeyW", "KeyA", "KeyS", "KeyD", "KeyQ", "KeyE",
    "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
    "ShiftLeft", "ShiftRight",
  ]);
  window.addEventListener("keydown", (e) => {
    if (!WALK_KEYS.has(e.code)) return;
    const focused = stage.contains(document.activeElement);
    if (!focused && !pointerInside) return;
    if (document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;
    e.preventDefault();
    keys.add(e.code);
    enterExploreMode();
  });
  window.addEventListener("keyup", (e) => keys.delete(e.code));
  window.addEventListener("blur", () => keys.clear());

  /* ---------------- scene building & loading ---------------- */
  function sampleTour(entry, sec, outPos, outTgt) {
    /* Smooth ping-pong along the real trajectory with cosine ease at ends */
    const period = 18.0;
    const phase = (sec % period) / period;          // 0..1
    const tri = phase < 0.5 ? phase * 2 : (1 - phase) * 2;
    const u = 0.5 - 0.5 * Math.cos(Math.PI * tri);  // smooth 0 -> 1 -> 0
    entry.pCurve.getPoint(u, outPos);
    entry.tCurve.getPoint(u, outTgt);
  }

  function prepareEntry(world, gltf) {
    const root = new THREE.Group();
    const model = gltf.scene;

    /* Align world_up_for_shading -> canonical Three.js +Y */
    const R = world.alignR;
    const m = new THREE.Matrix4().set(
      R[0][0], R[0][1], R[0][2], 0,
      R[1][0], R[1][1], R[1][2], 0,
      R[2][0], R[2][1], R[2][2], 0,
      0,       0,       0,       1
    );
    model.applyMatrix4(m);

    model.traverse((obj) => {
      if (!obj.isMesh) return;
      const nm = (obj.name || "").toLowerCase();
      if (nm.includes("sky_dome") || nm.includes("skydome")) {
        obj.visible = false;
        return;
      }
      obj.material = clayMaterial;
      obj.castShadow = true;
      obj.receiveShadow = true;
    });

    root.add(model);

    const pPts = world.path.map((k) => new THREE.Vector3(k.p[0], k.p[1], k.p[2]));
    const tPts = world.path.map((k) => new THREE.Vector3(k.t[0], k.t[1], k.t[2]));
    const pCurve = new THREE.CatmullRomCurve3(pPts, false, "centripetal");
    const tCurve = new THREE.CatmullRomCurve3(tPts, false, "centripetal");

    const center = tPts[Math.floor(tPts.length / 2)].clone();
    const travel = pPts[0].distanceTo(pPts[pPts.length - 1]);
    const walkSpeed = THREE.MathUtils.clamp(Math.max(travel * 0.45, 1.8), 1.4, 4.5);

    return { group: root, pCurve, tCurve, center, walkSpeed };
  }

  async function selectWorld(idx, startTour = !reduced) {
    idx = (idx + worlds.length) % worlds.length;
    activeIdx = idx;
    const world = worlds[idx];
    const token = ++loadToken;

    switcherBtns.forEach((b, i) => {
      b.classList.toggle("active", i === idx);
      b.setAttribute("aria-selected", i === idx ? "true" : "false");
    });
    if (titleEl) titleEl.textContent = world.title;

    if (loadingEl) {
      loadingEl.textContent = `Loading ${world.title}…`;
      loadingEl.classList.toggle("show", !cache.has(world.id));
    }

    let entry = cache.get(world.id);
    if (!entry) {
      const gltf = await loader.loadAsync(`assets/worlds/${world.id}.glb`);
      if (token !== loadToken) return;
      entry = prepareEntry(world, gltf);
      cache.set(world.id, entry);
    }

    if (currentEntry) scene.remove(currentEntry.group);
    currentWorld = world;
    currentEntry = entry;
    scene.add(entry.group);

    /* Position key shadow camera around this scene's active center */
    keyLight.target.position.copy(entry.center);
    keyLight.position.copy(entry.center).add(new THREE.Vector3(18, 30, 16));
    scene.add(keyLight.target);

    camera.fov = Math.min(Math.max(world.fov || 48, 38), 58);
    camera.updateProjectionMatrix();

    tourTime = 0;
    blend = null;
    autoTour = startTour;
    sampleTour(entry, 0, camera.position, controls.target);
    controls.update();
    setModeUI();

    if (loadingEl) loadingEl.classList.remove("show");
  }

  /* ---------------- switcher strip ---------------- */
  const switcherBtns = worlds.map((w, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "wb3d-thumb";
    b.setAttribute("role", "tab");
    b.setAttribute("aria-label", `Explore ${w.title}`);
    b.innerHTML =
      `<img src="assets/worlds/${w.id}.webp" alt="${w.title}" loading="lazy" decoding="async">` +
      `<span class="wb3d-thumb-meta"><b>${w.title}</b><span>${w.subtitle}</span></span>`;
    b.addEventListener("click", () => selectWorld(i, true));
    switcher.appendChild(b);
    return b;
  });

  /* ---------------- toolbar buttons ---------------- */
  if (btnTour) {
    btnTour.addEventListener("click", () => {
      if (!currentEntry) return;
      if (autoTour) {
        autoTour = false;
        blend = null;
      } else {
        const dstPos = new THREE.Vector3();
        const dstTgt = new THREE.Vector3();
        sampleTour(currentEntry, tourTime, dstPos, dstTgt);
        blend = {
          t: 0,
          dur: 0.75,
          fromPos: camera.position.clone(),
          fromTgt: controls.target.clone(),
          toPos: dstPos,
          toTgt: dstTgt,
        };
        autoTour = true;
      }
      setModeUI();
    });
  }

  if (btnReset) {
    btnReset.addEventListener("click", () => {
      if (!currentEntry) return;
      tourTime = 0;
      const dstPos = new THREE.Vector3();
      const dstTgt = new THREE.Vector3();
      sampleTour(currentEntry, 0, dstPos, dstTgt);
      blend = {
        t: 0,
        dur: 0.65,
        fromPos: camera.position.clone(),
        fromTgt: controls.target.clone(),
        toPos: dstPos,
        toTgt: dstTgt,
      };
      autoTour = !reduced;
      setModeUI();
    });
  }

  if (btnFs) {
    btnFs.addEventListener("click", () => {
      if (document.fullscreenElement === stage) {
        document.exitFullscreen().catch(() => {});
      } else if (stage.requestFullscreen) {
        stage.requestFullscreen().catch(() => {});
      }
    });
    document.addEventListener("fullscreenchange", () => {
      const isFs = document.fullscreenElement === stage;
      btnFs.setAttribute("aria-pressed", isFs ? "true" : "false");
      btnFs.querySelector(".lbl").textContent = isFs ? "Exit" : "Fullscreen";
      resize();
    });
  }

  /* ---------------- resize & visibility ---------------- */
  function resize() {
    const w = canvasWrap.clientWidth || 960;
    const h = canvasWrap.clientHeight || 540;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvasWrap);
  resize();

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      ([e]) => { visible = e.isIntersecting; },
      { threshold: 0.05 }
    ).observe(stage);
  }

  /* ---------------- render loop ---------------- */
  const tmpPos = new THREE.Vector3();
  const tmpTgt = new THREE.Vector3();
  const fwd = new THREE.Vector3();
  const right = new THREE.Vector3();
  const move = new THREE.Vector3();
  const worldUp = new THREE.Vector3(0, 1, 0);

  let last = performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!visible || document.hidden || !currentEntry) return;

    if (blend) {
      blend.t = Math.min(1, blend.t + dt / blend.dur);
      const e = 1 - Math.pow(1 - blend.t, 3);
      camera.position.lerpVectors(blend.fromPos, blend.toPos, e);
      controls.target.lerpVectors(blend.fromTgt, blend.toTgt, e);
      if (blend.t >= 1) blend = null;
    } else if (autoTour) {
      tourTime += dt;
      sampleTour(currentEntry, tourTime, tmpPos, tmpTgt);
      camera.position.copy(tmpPos);
      controls.target.copy(tmpTgt);
    } else if (keys.size) {
      camera.getWorldDirection(fwd);
      fwd.y = 0;
      if (fwd.lengthSq() > 1e-6) fwd.normalize();
      right.crossVectors(fwd, worldUp).normalize();

      move.set(0, 0, 0);
      if (keys.has("KeyW") || keys.has("ArrowUp")) move.add(fwd);
      if (keys.has("KeyS") || keys.has("ArrowDown")) move.sub(fwd);
      if (keys.has("KeyD") || keys.has("ArrowRight")) move.add(right);
      if (keys.has("KeyA") || keys.has("ArrowLeft")) move.sub(right);
      if (keys.has("KeyE")) move.y += 0.7;
      if (keys.has("KeyQ")) move.y -= 0.7;

      if (move.lengthSq() > 0) {
        const mult = (keys.has("ShiftLeft") || keys.has("ShiftRight")) ? 2.1 : 1.0;
        move.normalize().multiplyScalar(currentEntry.walkSpeed * mult * dt);
        camera.position.add(move);
        controls.target.add(move);
      }
    }

    controls.update();
    renderer.render(scene, camera);
  }

  await selectWorld(0, !reduced);
  requestAnimationFrame(animate);
}
