import * as THREE from "../assets/vendor/three.module.js";
import { GLTFLoader } from "../assets/vendor/GLTFLoader.js";
import { addBodyTexture } from "./camera-materials.js";

const smooth = (value) => {
  const t = THREE.MathUtils.clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
};

export async function createCameraScene(container, button, onFailure, signal) {
  // Indlæs før GPU-oprettelse, så skip/timeout kan afbryde uden en skjult renderer.
  const modelURL = new URL(
    "../assets/models/camera_obj_web.glb",
    import.meta.url,
  );
  const response = await fetch(modelURL, { signal });
  if (!response.ok) throw new Error("Kameramodellen kunne ikke hentes");
  const data = await response.arrayBuffer();
  const model = (
    await new GLTFLoader().parseAsync(data, new URL(".", modelURL).href)
  ).scene;
  if (signal?.aborted) throw new Error("Intro afbrudt");
  let disposed = false;
  let frameId;
  let animationStart;
  let resolveAnimation;
  let transition;
  let previewTexture;
  let observer;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#121c2c");
  scene.fog = new THREE.Fog("#121c2c", 12, 28);
  const camera = new THREE.PerspectiveCamera(36, 1, 0.008, 60);
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, innerWidth < 768 ? 1.5 : 1.75),
  );
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.append(renderer.domElement);
  renderer.domElement.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    onFailure();
  });
  scene.add(new THREE.HemisphereLight(0xc9dfff, 0x594437, 3.2));
  function light(color, intensity, position, size) {
    const source = new THREE.SpotLight(color, intensity, 25, 0.75, 0.7, 1.5);
    source.position.set(...position);
    source.target.position.set(0, 0, 0);
    source.castShadow = size === 1024;
    source.shadow.mapSize.set(size, size);
    source.shadow.bias = -0.001;
    scene.add(source, source.target);
  }
  light(0xe4eeff, 65, [3, 5, 4], 1024);
  light(0xffcba1, 55, [-4, 3, 2], 512);
  light(0x83aeff, 75, [-2, 4, -4], 512);
  // Brede lyse felter giver rolige refleksioner i objektiv og plastik.
  const environmentCanvas = document.createElement("canvas");
  environmentCanvas.width = 512;
  environmentCanvas.height = 256;
  const ctx = environmentCanvas.getContext("2d");
  ctx.fillStyle = "#172437";
  ctx.fillRect(0, 0, 512, 256);
  const gradient = ctx.createLinearGradient(0, 0, 512, 0);
  gradient.addColorStop(0, "#385078");
  gradient.addColorStop(0.3, "#d3e2f5");
  gradient.addColorStop(0.43, "#344c6d");
  gradient.addColorStop(0.67, "#16202d");
  gradient.addColorStop(0.8, "#bda68f");
  gradient.addColorStop(1, "#385078");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 20, 512, 115);
  const environment = new THREE.CanvasTexture(environmentCanvas);
  environment.mapping = THREE.EquirectangularReflectionMapping;
  environment.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environmentTarget = pmrem.fromEquirectangular(environment);
  scene.environment = environmentTarget.texture;
  pmrem.dispose();
  environment.dispose();

  model.updateMatrixWorld(true);
  const originalBox = new THREE.Box3().setFromObject(model);
  model.position.sub(originalBox.getCenter(new THREE.Vector3()));
  scene.add(model);
  model.updateMatrixWorld(true);
  model.traverse((object) => {
    if (object.isMesh) {
      object.castShadow = true;
      object.receiveShadow = true;
      object.material.envMapIntensity = 0.65;
    }
  });
  addBodyTexture(model);
  const bounds = new THREE.Box3().setFromObject(model);
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.MeshStandardMaterial({
      color: "#101821",
      roughness: 0.5,
      metalness: 0.3,
      envMapIntensity: 0.3,
    }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = bounds.min.y - 0.012;
  floor.receiveShadow = true;
  scene.add(floor);

  // Det oprindelige kameras LCD er målt på en sammenhængende flade: 195 trekanter.
  // X: 0.03968–0.96758, Y: -0.80355–0.00067, Z: -1.43043.
  const lcdCenter = new THREE.Vector3(0.50363, -0.40144, -1.434);
  const lcdWidth = 0.9;
  const lcdHeight = 0.78;
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(lcdWidth, lcdHeight),
    new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }),
  );
  screen.position.copy(lcdCenter);
  screen.rotation.y = Math.PI;
  scene.add(screen);
  const previewURL =
    innerWidth < 768
      ? "assets/images/lcd-mobile.webp"
      : "assets/images/lcd-desktop.webp";
  signal?.addEventListener("abort", dispose, { once: true });
  try {
    previewTexture = await new THREE.TextureLoader().loadAsync(previewURL);
    previewTexture.colorSpace = THREE.SRGBColorSpace;
    const imageAspect =
      previewTexture.image.width / previewTexture.image.height;
    const screenAspect = lcdWidth / lcdHeight;
    if (imageAspect > screenAspect) {
      previewTexture.repeat.x = screenAspect / imageAspect;
      previewTexture.offset.x = (1 - previewTexture.repeat.x) / 2;
    } else {
      previewTexture.repeat.y = imageAspect / screenAspect;
      previewTexture.offset.y = (1 - previewTexture.repeat.y) / 2;
    }
    screen.material.map = previewTexture;
    screen.material.needsUpdate = true;
  } catch (error) {
    screen.material.color.set("#101821");
  }
  if (disposed || signal?.aborted) {
    previewTexture?.dispose();
    throw new Error("Intro afbrudt");
  }

  const look = new THREE.Vector3();
  const startLook = new THREE.Vector3(0, -0.2, 0);
  const grip = new THREE.Vector3(-0.72, 0.57, 0.55);
  const startAngle = 0.45;
  let radius = 6;
  function resize() {
    const width = container.clientWidth,
      height = container.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    // Synsfeltets mindste led bestemmer afstanden, så mobilen også viser kameraet.
    const vertical = THREE.MathUtils.degToRad(camera.fov);
    const horizontal = 2 * Math.atan(Math.tan(vertical / 2) * camera.aspect);
    radius = Math.max(
      4.5,
      (width < 768 ? 1.36 : 1.65) /
        Math.tan(Math.min(vertical, horizontal) / 2),
    );
    if (!animationStart) {
      setOrbit(0);
      render();
    }
  }
  function setOrbit(progress) {
    const turn = smooth(progress);
    const angle = THREE.MathUtils.lerp(startAngle, Math.PI, turn);
    const distance = radius * (1 + Math.sin(turn * Math.PI) * 0.06);
    camera.position.set(
      Math.sin(angle) * distance,
      THREE.MathUtils.lerp(1.45, 0.55, turn) + Math.sin(turn * Math.PI) * 0.25,
      Math.cos(angle) * distance,
    );
    look.copy(startLook).lerp(lcdCenter, smooth((progress - 0.7) / 0.3) * 0.45);
    camera.lookAt(look);
  }
  function positionButton() {
    const point = grip.clone().project(camera);
    const width = container.clientWidth,
      height = container.clientHeight;
    const half = button.offsetWidth / 2 + 16;
    button.style.left = `${THREE.MathUtils.clamp(((point.x + 1) * width) / 2, half, width - half)}px`;
    button.style.top = `${THREE.MathUtils.clamp(((-point.y + 1) * height) / 2, 110, height - 140)}px`;
  }
  function render() {
    if (disposed) return;
    camera.updateMatrixWorld();
    renderer.render(scene, camera);
    if (!animationStart) positionButton();
  }
  function projectedScreen() {
    const points = [
      [-1, -1],
      [-1, 1],
      [1, -1],
      [1, 1],
    ].map(([x, y]) =>
      new THREE.Vector3(
        lcdCenter.x + (x * lcdWidth) / 2,
        lcdCenter.y + (y * lcdHeight) / 2,
        lcdCenter.z,
      ).project(camera),
    );
    const xs = points.map((p) => ((p.x + 1) * container.clientWidth) / 2),
      ys = points.map((p) => ((-p.y + 1) * container.clientHeight) / 2);
    return {
      left: Math.min(...xs),
      top: Math.min(...ys),
      right: Math.max(...xs),
      bottom: Math.max(...ys),
    };
  }
  function animate(now) {
    if (disposed) return;
    animationStart ??= now;
    const elapsed = (now - animationStart) / 1000;
    if (elapsed < 1.9) setOrbit((elapsed - 0.12) / 1.78);
    else {
      const progress = smooth((elapsed - 1.9) / 0.92);
      const backPosition = new THREE.Vector3(0, 0.55, -radius);
      // Land vinkelret på LCD'en. Dens bredde fylder ca. 80% før match-overgangen.
      const fov = THREE.MathUtils.degToRad(camera.fov);
      const endDistance =
        Math.max(
          lcdHeight / (2 * Math.tan(fov / 2)),
          lcdWidth / (2 * Math.tan(fov / 2) * camera.aspect),
        ) * 1.22;
      const endPosition = lcdCenter
        .clone()
        .add(new THREE.Vector3(0, 0, -endDistance));
      camera.position.copy(backPosition).lerp(endPosition, progress);
      look.copy(startLook).lerp(lcdCenter, 0.45).lerp(lcdCenter, progress);
      camera.lookAt(look);
    }
    render();
    if (elapsed >= 2.82) {
      if (!transition) {
        transition = document.createElement("div");
        transition.className = "lcd-transition";
        transition.style.backgroundImage = `url('${previewURL}')`;
        container.parentElement.append(transition);
      }
      const rect = projectedScreen(),
        t = smooth((elapsed - 2.82) / 0.32);
      transition.style.left = `${THREE.MathUtils.lerp(rect.left, 0, t)}px`;
      transition.style.top = `${THREE.MathUtils.lerp(rect.top, 0, t)}px`;
      transition.style.width = `${THREE.MathUtils.lerp(rect.right - rect.left, container.clientWidth, t)}px`;
      transition.style.height = `${THREE.MathUtils.lerp(rect.bottom - rect.top, container.clientHeight, t)}px`;
    }
    if (elapsed >= 3.16) {
      resolveAnimation?.();
      return;
    }
    frameId = requestAnimationFrame(animate);
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(frameId);
    observer?.disconnect();
    resolveAnimation?.();
    scene.traverse((object) => {
      if (object.isMesh) {
        object.geometry.dispose();
        const materials = Array.isArray(object.material)
          ? object.material
          : [object.material];
        materials.forEach((material) => material.dispose());
      }
    });
    previewTexture?.dispose();
    // Frigiv også materialernes teksturer, herunder kamerahusets bump-map.
    const materialTextures = new Set();
    model.traverse((object) => {
      if (!object.isMesh) return;
      const materials = Array.isArray(object.material)
        ? object.material
        : [object.material];
      for (const material of materials) {
        for (const value of Object.values(material)) {
          if (value?.isTexture) materialTextures.add(value);
        }
      }
    });
    materialTextures.forEach((texture) => {
      texture.dispose();
      texture.source.data?.close?.();
    });
    environmentTarget.dispose();
    renderer.dispose();
  }
  observer = new ResizeObserver(resize);
  observer.observe(container);
  resize();
  return {
    play: () =>
      new Promise((resolve) => {
        resolveAnimation = resolve;
        frameId = requestAnimationFrame(animate);
      }),
    dispose,
  };
}
