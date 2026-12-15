// Le tunnel de photos : 36 images du moodboard qui défilent vers la caméra.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { RATIOS } from './sticks.js';

const DEPTH = 64;
const COPIES = 2;
const PLANE_HEIGHT = 2.7;
const CRUISE_SPEED = 1.1;
const BOOST_SPEED = 26;

const vertexShader = `
  varying vec2 vUv;
  varying float vDepth;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`;

// Les photos gardent leurs couleurs pendant l'histoire, puis se teintent
// de la couleur choisie pendant le jeu (uTint).
const fragmentShader = `
  uniform sampler2D map;
  uniform vec3 uShadow;
  uniform vec3 uHighlight;
  uniform float uTint;
  uniform float uDim;
  uniform float uDepth;
  varying vec2 vUv;
  varying float vDepth;
  void main() {
    vec3 photo = texture2D(map, vUv).rgb;
    float grey = dot(photo, vec3(0.299, 0.587, 0.114));
    vec3 duo = mix(uShadow, uHighlight, smoothstep(0.05, 0.95, grey));
    vec3 col = mix(photo, duo, uTint) * uDim;
    float far = 1.0 - smoothstep(uDepth * 0.55, uDepth * 0.95, vDepth);
    float near = smoothstep(1.2, 5.0, vDepth);
    gl_FragColor = vec4(col, far * near);
  }`;

function hexToVec3(hex) {
  const n = parseInt(hex.slice(1), 16);
  return new THREE.Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
}

function placePlane(mesh, index, spread, tall) {
  const angle = index * 2.399963 + Math.random() * 0.6;
  const radius = 3.0 + Math.random() * 3.4;
  mesh.position.x = Math.cos(angle) * radius * spread;
  // En format téléphone, les photos passent surtout au-dessus et en dessous du texte.
  mesh.position.y = Math.sin(angle) * radius * (tall ? 1.3 : 0.8);
  mesh.rotation.y = -mesh.position.x * 0.07;
  mesh.rotation.z = (Math.random() - 0.5) * 0.16;
}

export function createScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  // Fond transparent : le dégradé ou le motif de l'ambiance est peint par la page, derrière les photos.
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 1, 0.1, DEPTH + 10);
  const uniforms = {
    uShadow: { value: new THREE.Vector3(0.06, 0.006, 0.01) },
    uHighlight: { value: new THREE.Vector3(1, 0.2, 0.25) },
    uTint: { value: 0 },
    uDim: { value: 0.34 },
    uDepth: { value: DEPTH },
  };
  const target = { tint: 0, dim: 0.34 };
  const pointer = { x: 0, y: 0 };
  let speed = CRUISE_SPEED;
  let spread = 1;
  let tall = false;
  let mode = 'story';

  const loader = new THREE.TextureLoader();
  const geometry = new THREE.PlaneGeometry(1, 1);
  const textures = RATIOS.map((_, i) => loader.load(`img/${String(i + 1).padStart(2, '0')}.jpg`));
  const total = RATIOS.length * COPIES;
  const planes = Array.from({ length: total }, (_, i) => {
    const photo = (i * 7) % RATIOS.length;
    const ratio = RATIOS[photo];
    const map = textures[photo];
    const material = new THREE.ShaderMaterial({
      uniforms: { ...uniforms, map: { value: map } },
      vertexShader, fragmentShader, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.scale.set(PLANE_HEIGHT * ratio, PLANE_HEIGHT, 1);
    mesh.position.z = -4 - (i / total) * DEPTH;
    placePlane(mesh, i, spread, tall);
    scene.add(mesh);
    return mesh;
  });

  // Luminosité des photos : plus forte sur téléphone, où elles occupent moins de place.
  function applyMode() {
    target.tint = mode === 'game' ? 0.92 : 0;
    target.dim = mode === 'game' ? (tall ? 0.72 : 0.5) : (tall ? 0.8 : 0.62);
  }

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    tall = h > w;
    spread = tall ? 0.62 : Math.min(1.25, (w / h) * 0.72);
    applyMode();
  }
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  });
  resize();
  planes.forEach((mesh, i) => placePlane(mesh, i, spread, tall));

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    speed += (CRUISE_SPEED - speed) * Math.min(1, dt * 2.2);
    const step = (reduced ? 0.35 : speed) * dt;
    planes.forEach((mesh, i) => {
      mesh.position.z += step;
      if (mesh.position.z > 2) {
        mesh.position.z -= DEPTH;
        placePlane(mesh, i + Math.floor(now), spread, tall);
      }
    });
    uniforms.uTint.value += (target.tint - uniforms.uTint.value) * Math.min(1, dt * 3);
    uniforms.uDim.value += (target.dim - uniforms.uDim.value) * Math.min(1, dt * 3);
    camera.position.x += (pointer.x * 0.7 - camera.position.x) * Math.min(1, dt * 2);
    camera.position.y += (-pointer.y * 0.45 - camera.position.y) * Math.min(1, dt * 2);
    camera.lookAt(0, 0, -12);
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  return {
    /** Coup d'accélérateur à chaque changement d'écran. */
    boost() { if (!reduced) speed = BOOST_SPEED; },
    /** mode : 'story' (photos en couleurs) ou 'game' (photos teintées, plus sombres). */
    setMode(next) {
      mode = next;
      applyMode();
    },
    /** Teinte des photos : les deux couleurs de l'ambiance, ou à défaut une gamme tirée de l'accent. */
    setTheme(theme) {
      const accent = hexToVec3(theme.acc);
      const [shadow, highlight] = theme.duo
        ? theme.duo.map(hexToVec3)
        : [accent.clone().multiplyScalar(0.08), accent.clone().multiplyScalar(1.25).addScalar(0.12)];
      uniforms.uShadow.value.copy(shadow);
      uniforms.uHighlight.value.copy(highlight);
    },
  };
}
