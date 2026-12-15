// Ported from the Unspoken Ektukra home showcase (same author).
import * as THREE from 'three';

/**
 * Helix scene for the "Words That Move us Forward" showcase.
 *
 * Phase 1: nine poem cards travel up a two-turn helix. Each card is a 117-column strip
 *          whose vertices are re-bent along the helix every frame; two thin grey edge
 *          lines travel along the same path as a moving draw window.
 * Phase 2: six flat cards fly into a 3×2 grid (2×3 on phones) with a soft wave and settle.
 *
 * Sizes are world units (see motion spec). Colours are the raw texture colour:
 * sRGB textures, sRGB output, no tone mapping, no lighting.
 */

// ---------- helix path ----------
const RADIUS = 12;
const TURNS_T = 4 * Math.PI; // two full turns
const RISE_PER_RAD = 28 / TURNS_T;
const DIP_AT = 2 * Math.PI; // Gaussian dip centred on the end of the first turn
const DIP_DEPTH = 2.5;
const UP_TILT = 0.6;
const ARC_PER_RAD = Math.sqrt(RADIUS * RADIUS + RISE_PER_RAD * RISE_PER_RAD);
const PATH_LEN = TURNS_T * ARC_PER_RAD;

// ---------- cards ----------
const HELIX_CARDS = 9;
const CARD_LEN = 5.8;
const CARD_ASPECT = 568 / 812; // height / width
const CARD_H = CARD_LEN * CARD_ASPECT;
const CARD_SPACING = 6.2;
const TRAIN = 8 * CARD_SPACING + CARD_LEN; // S
const COLUMNS = 116; // → 117 columns of vertices
const HOVER_SCALE = 1.12;
// Hotel photos are cropped to the card shape around their centre.
const CROP_AT = new THREE.Vector2(0.5, 0.5);

// ---------- lines ----------
const LINE_SAMPLES = 600;
const LINE_WINDOW = 86;
const LINE_LEAD = 20;

/** g at which the helix has fully played (P1 reaches 1) */
export const HELIX_END = 400 / 600;
/** g at which the grid phase starts (M) */
export const GRID_START = ((0.5 * PATH_LEN + TRAIN + 10) / (PATH_LEN + TRAIN)) * HELIX_END;

export const GRID_COUNT = 6;

function pathPoint(t, out) {
  const k = (t - DIP_AT) / 2;
  return out.set(RADIUS * Math.cos(t), -16 + t * RISE_PER_RAD - DIP_DEPTH * Math.exp(-k * k), RADIUS * Math.sin(t));
}

function pathTangent(t, out) {
  const k = (t - DIP_AT) / 2;
  return out.set(-RADIUS * Math.sin(t), RISE_PER_RAD + k * DIP_DEPTH * Math.exp(-k * k), RADIUS * Math.cos(t)).normalize();
}

const _radial = new THREE.Vector3();
function ribbonUp(t, tangent, out) {
  _radial.set(Math.cos(t), 0, Math.sin(t));
  out.crossVectors(tangent, _radial).normalize();
  out.y += UP_TILT;
  return out.normalize();
}

const clamp01 = (v) => Math.min(1, Math.max(0, v));

// ---------- shaders ----------
const helixVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const helixFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec2 uCrop; // share of the texture used on each axis (cover-crop)
  uniform vec2 uCropAt; // where the crop window sits (0 = left/bottom, 1 = right/top)
  varying vec2 vUv;
  void main() {
    vec2 uv = vUv;
    // where the band wraps round, we see the strip from the other side: mirror so the
    // image never reads reversed
    if (!gl_FrontFacing) uv.x = 1.0 - uv.x;
    uv = (1.0 - uCrop) * uCropAt + uv * uCrop;
    gl_FragColor = texture2D(uMap, uv);
    #include <colorspace_fragment>
  }
`;

const gridVertex = /* glsl */ `
  uniform float uWave;
  uniform float uTime;
  uniform float uWidth;
  uniform vec2 uOuter; // uv of the corner the card flies in from
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    float n = clamp(length(uv - uOuter) / 1.41421, 0.0, 1.0); // 0 at the outer corner
    p.z += uWave * n * sin(n * 3.14159 * 0.9 - 2.0 * uTime) * uWidth * 0.12;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const gridFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec2 uCrop;
  uniform vec2 uCropAt;
  uniform vec2 uSizePx;
  uniform float uRadiusPx;
  varying vec2 vUv;
  float roundedBox(vec2 p, vec2 halfSize, float r) {
    vec2 q = abs(p) - halfSize + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }
  void main() {
    float d = roundedBox((vUv - 0.5) * uSizePx, uSizePx * 0.5, uRadiusPx);
    float alpha = 1.0 - smoothstep(-0.5, 0.5, d);
    if (alpha <= 0.0) discard;
    vec4 color = texture2D(uMap, (1.0 - uCrop) * uCropAt + vUv * uCrop);
    gl_FragColor = vec4(color.rgb, color.a * alpha);
    #include <colorspace_fragment>
  }
`;

// Viewport presets from the spec
export function presetFor(width) {
  if (width >= 1200) return { fov: 52, distance: 22, n: 5, cols: 3, rows: 2 };
  if (width >= 768) return { fov: 54, distance: 24, n: 5, cols: 3, rows: 2 };
  return { fov: 58, distance: 28, n: 3, cols: 2, rows: 3 };
}

export function createHelixScene(canvas, { images, lineColor = '#8d8d8d' }) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 500);
  const loader = new THREE.TextureLoader();
  const raycaster = new THREE.Raycaster();

  let preset = presetFor(window.innerWidth);
  let viewW = 1;
  let viewH = 1;
  let halfW = 1;
  let halfH = 1;
  let disposed = false;

  // ----- textures (shared by helix and grid cards)
  const textures = images.slice(0, HELIX_CARDS).map(() => null);
  const crops = textures.map(() => new THREE.Vector2(1, 1));
  const cropFor = (tex, crop) => {
    const imgAspect = tex.image.width / tex.image.height;
    const cardAspect = 1 / CARD_ASPECT;
    if (imgAspect > cardAspect) crop.set(cardAspect / imgAspect, 1);
    else crop.set(1, imgAspect / cardAspect);
  };

  // ----- helix cards: PlaneGeometry(1, 1, 116, 1) whose vertices are rewritten every frame
  const helixCards = textures.map((_, k) => {
    const geometry = new THREE.PlaneGeometry(1, 1, COLUMNS, 1);
    const material = new THREE.ShaderMaterial({
      vertexShader: helixVertex,
      fragmentShader: helixFragment,
      side: THREE.DoubleSide,
      uniforms: { uMap: { value: null }, uCrop: { value: crops[k] }, uCropAt: { value: CROP_AT } },
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    mesh.visible = false;
    mesh.userData.index = k;
    scene.add(mesh);
    return { mesh, geometry, material, hover: 1 };
  });

  // ----- edge lines (rebuilt on resize: their offset depends on the pixel size)
  const lineMaterial = new THREE.LineBasicMaterial({ color: new THREE.Color(lineColor) });
  const upperLine = new THREE.Line(new THREE.BufferGeometry(), lineMaterial);
  const lowerLine = new THREE.Line(new THREE.BufferGeometry(), lineMaterial);
  upperLine.frustumCulled = false;
  lowerLine.frustumCulled = false;
  scene.add(upperLine, lowerLine);
  const lineHeads = { upper: 0, lower: 0 };
  let upperTotal = LINE_SAMPLES + 1;
  let lowerTotal = LINE_SAMPLES + 1 + LINE_LEAD;

  function buildLines() {
    const pxToWorld = (2 * halfH) / viewH;
    const h = 0.62 * CARD_H + 4 * pxToWorld;
    const P = new THREE.Vector3();
    const T = new THREE.Vector3();
    const U = new THREE.Vector3();
    const upper = [];
    const lower = [];
    for (let i = 0; i <= LINE_SAMPLES; i++) {
      const t = (i / LINE_SAMPLES) * TURNS_T;
      pathPoint(t, P);
      ribbonUp(t, pathTangent(t, T), U);
      upper.push(P.clone().addScaledVector(U, h));
      lower.push(P.clone().addScaledVector(U, -h));
    }
    upper.reverse();
    lower.reverse();
    // the lower line comes in from off-screen: continue its first segment straight up
    const climb = Math.max(lower[0].distanceTo(lower[1]), (2 * halfH + 6 - lower[0].y) / LINE_LEAD);
    const lead = [];
    for (let i = LINE_LEAD; i >= 1; i--) lead.push(new THREE.Vector3(lower[0].x, lower[0].y + i * climb, lower[0].z));
    const lowerAll = [...lead, ...lower];
    upperLine.geometry.dispose();
    lowerLine.geometry.dispose();
    upperLine.geometry = new THREE.BufferGeometry().setFromPoints(upper);
    lowerLine.geometry = new THREE.BufferGeometry().setFromPoints(lowerAll);
    upperTotal = upper.length;
    lowerTotal = lowerAll.length;
  }

  // ----- grid cards (separate flat meshes)
  let gridCards = [];
  let gridLayout = null;

  function buildGrid() {
    gridCards.forEach((c) => {
      scene.remove(c.mesh);
      c.geometry.dispose();
      c.material.dispose();
    });
    const { cols, rows } = preset;
    const wide = viewW >= 1440;
    const colGap = wide ? 0.5 : 0.38;
    const rowGap = wide ? 0.7 : 0.55;
    const w = Math.min(
      (2 * halfW * 0.8 - colGap * (cols - 1)) / cols,
      (2 * halfH * 0.8 - rowGap * (rows - 1)) / rows / CARD_ASPECT,
      9.2
    );
    const h = w * CARD_ASPECT;
    const worldToPx = viewH / (2 * halfH);
    gridLayout = { rects: [], dividerY: 0 };

    gridCards = Array.from({ length: GRID_COUNT }, (_, e) => {
      const col = e % cols;
      const row = Math.floor(e / cols);
      const target = new THREE.Vector3((col - (cols - 1) / 2) * (w + colGap), ((rows - 1) / 2 - row) * (h + rowGap), 0);
      const colSide = col === 0 ? -1 : col === cols - 1 ? 1 : 0;
      const rowSide = row < rows / 2 ? 1 : -1; // upper rows come from above, lower rows from below
      const start = new THREE.Vector3(colSide === 0 ? target.x : colSide * (halfW + w), rowSide * (halfH + h), 0);
      const geometry = new THREE.PlaneGeometry(w, h, 20, 12);
      const material = new THREE.ShaderMaterial({
        vertexShader: gridVertex,
        fragmentShader: gridFragment,
        transparent: true,
        uniforms: {
          uMap: { value: textures[e] },
          uCrop: { value: crops[e] },
          uCropAt: { value: CROP_AT },
          uWave: { value: 0 },
          uTime: { value: 0 },
          uWidth: { value: w },
          uOuter: { value: new THREE.Vector2(0.5 + 0.5 * colSide, 0.5 + 0.5 * rowSide) },
          uSizePx: { value: new THREE.Vector2(w * worldToPx, h * worldToPx) },
          uRadiusPx: { value: 8 },
        },
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.visible = false;
      scene.add(mesh);
      gridLayout.rects.push({
        x: (target.x - w / 2 + halfW) * worldToPx,
        y: (halfH - (target.y + h / 2)) * worldToPx,
        width: w * worldToPx,
        height: h * worldToPx,
      });
      return { mesh, geometry, material, start, target, wave: 0, hover: 1, hoverTarget: 1 };
    });
    const a = gridLayout.rects[0];
    const b = gridLayout.rects[Math.min(cols, GRID_COUNT - 1)];
    gridLayout.dividerY = (a.y + a.height + b.y) / 2; // between the first two rows
  }

  function resize(width, height) {
    viewW = width;
    viewH = height;
    preset = presetFor(window.innerWidth);
    renderer.setSize(width, height, false);
    camera.fov = preset.fov;
    camera.aspect = width / height;
    camera.position.set(0, 0, preset.distance);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    halfH = preset.distance * Math.tan(THREE.MathUtils.degToRad(preset.fov / 2));
    halfW = halfH * camera.aspect;
    buildLines();
    buildGrid();
    forceRender = true;
  }

  // ----- per-frame updates
  const P = new THREE.Vector3();
  const T = new THREE.Vector3();
  const U = new THREE.Vector3();
  let pointer = null;
  let hovered = -1;
  // Rendering is skipped when nothing moved since the last frame
  let forceRender = true;
  let lastP1 = -1;
  let lastH = -1;

  function updateHelix(P1, dt) {
    const visible = [];
    const ease = 1 - Math.pow(0.001, dt);
    helixCards.forEach((card, k) => {
      const s0 = P1 * (PATH_LEN + TRAIN) - TRAIN + 25 + CARD_SPACING * k;
      const show = P1 < 1 && s0 > 0 && s0 < PATH_LEN && !!card.material.uniforms.uMap.value;
      card.mesh.visible = show;
      card.hover += ((k === hovered ? HOVER_SCALE : 1) - card.hover) * ease;
      if (!show) return;
      visible.push(card.mesh);

      const pos = card.geometry.attributes.position;
      const half = (CARD_H * card.hover) / 2;
      const stride = COLUMNS + 1;
      for (let c = 0; c <= COLUMNS; c++) {
        const u = c / COLUMNS;
        const t = (s0 + 2.9 - 0.5 * CARD_LEN * card.hover + u * CARD_LEN * card.hover) / ARC_PER_RAD;
        pathPoint(t, P);
        ribbonUp(t, pathTangent(t, T), U);
        // PlaneGeometry: row 0 is the top edge (uv.y = 1), row 1 the bottom edge (uv.y = 0)
        pos.setXYZ(c, P.x + U.x * half, P.y + U.y * half, P.z + U.z * half);
        pos.setXYZ(stride + c, P.x - U.x * half, P.y - U.y * half, P.z - U.z * half);
      }
      pos.needsUpdate = true;
      card.geometry.computeBoundingSphere();
    });

    hovered = -1;
    if (pointer && visible.length) {
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(visible, false)[0];
      if (hit) hovered = hit.object.userData.index;
    }
  }

  function updateLines(P1, dt) {
    const f = 1 - Math.pow(0.01, dt);
    lineHeads.upper += (P1 * (upperTotal + LINE_WINDOW) - lineHeads.upper) * f;
    lineHeads.lower += (P1 * (lowerTotal + LINE_WINDOW) - lineHeads.lower) * f;
    const range = (line, head, total) => {
      const start = Math.max(0, Math.floor(head - LINE_WINDOW));
      const end = Math.min(Math.floor(head), total);
      line.geometry.setDrawRange(start, Math.max(0, end - start));
      line.visible = end - start > 1;
    };
    range(upperLine, lineHeads.upper, upperTotal);
    range(lowerLine, lineHeads.lower, lowerTotal);
  }

  function updateGrid(H, dt, time) {
    const ease = 1 - Math.pow(0.001, dt);
    gridCards.forEach((card, e) => {
      const r = clamp01((H - 0.08 * e) / 0.4);
      const eased = 1 - Math.pow(1 - r, 3);
      card.mesh.visible = r > 0 && !!card.material.uniforms.uMap.value;
      card.mesh.position.lerpVectors(card.start, card.target, eased);
      if (r > 0 && r < 1) card.wave = Math.min(1, card.wave + 1.8 * dt);
      else card.wave = Math.max(0, card.wave - 0.72 * dt);
      card.hover += (card.hoverTarget - card.hover) * ease;
      card.mesh.scale.setScalar(card.hover);
      card.material.uniforms.uWave.value = card.wave;
      card.material.uniforms.uTime.value = time;
    });
  }

  // Something still animating on its own (hover easing, line catch-up, grid wave)?
  function settling() {
    const helixEasing = helixCards.some((c, k) => Math.abs((k === hovered ? HOVER_SCALE : 1) - c.hover) > 1e-4);
    const gridEasing = gridCards.some((c) => c.wave > 0 || Math.abs(c.hoverTarget - c.hover) > 1e-4);
    const P1 = Math.max(0, lastP1);
    const linesEasing =
      Math.abs(P1 * (upperTotal + LINE_WINDOW) - lineHeads.upper) > 0.05 ||
      Math.abs(P1 * (lowerTotal + LINE_WINDOW) - lineHeads.lower) > 0.05;
    return helixEasing || gridEasing || linesEasing;
  }

  function frame({ g, H, dt, time }) {
    if (disposed) return;
    const P1 = Math.min(1, g / HELIX_END);
    const moved = Math.abs(P1 - lastP1) > 1e-6 || Math.abs(H - lastH) > 1e-6;
    if (!moved && !forceRender && !settling()) return; // idle: nothing to draw
    lastP1 = P1;
    lastH = H;
    forceRender = false;
    updateHelix(P1, dt);
    updateLines(P1, dt);
    updateGrid(H, dt, time);
    renderer.render(scene, camera);
  }

  // Preload every texture, then compile + render one hidden frame (no first-scroll hitch)
  const ready = Promise.all(
    textures.map(
      (_, k) =>
        new Promise((resolve) => {
          loader.load(
            images[k],
            (tex) => {
              if (disposed) return resolve(tex.dispose());
              tex.colorSpace = THREE.SRGBColorSpace;
              tex.minFilter = THREE.LinearFilter;
              tex.magFilter = THREE.LinearFilter;
              tex.generateMipmaps = false;
              textures[k] = tex;
              cropFor(tex, crops[k]);
              helixCards[k].material.uniforms.uMap.value = tex;
              if (gridCards[k]) gridCards[k].material.uniforms.uMap.value = tex;
              forceRender = true;
              resolve();
            },
            undefined,
            () => resolve() // a missing image must not block the others
          );
        })
    )
  ).then(() => {
    if (disposed) return;
    renderer.compile(scene, camera);
    renderer.render(scene, camera);
  });

  return {
    ready,
    resize,
    frame,
    setPointer(ndc) {
      pointer = ndc ? new THREE.Vector2(ndc.x, ndc.y) : null;
      forceRender = true; // re-check what is under the pointer
    },
    setGridHover(e, on) {
      if (gridCards[e]) gridCards[e].hoverTarget = on ? 1.03 : 1;
      forceRender = true;
    },
    getGridLayout: () => gridLayout,
    getPreset: () => preset,
    dispose() {
      disposed = true;
      [...helixCards, ...gridCards].forEach((c) => {
        c.geometry.dispose();
        c.material.dispose();
      });
      upperLine.geometry.dispose();
      lowerLine.geometry.dispose();
      lineMaterial.dispose();
      textures.forEach((t) => t && t.dispose());
      renderer.dispose();
    },
  };
}

export function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}
