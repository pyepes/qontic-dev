// 3D view for the classical baseline (Send: Marbles / Water wave). Drawing only: the
// physics and the state (marbles in flight, hits, the water field) come from
// classical-mode.js / classical-engine.js, which also run the 2D picture.
//
// World coordinates: the 2D canvas (x right, y down, in pixels) is laid on the floor,
// X = (x - W/2) u, Z = (y - H/2) u, with u = 4 / W; Y is up.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const WALL_H = 0.16, SCREEN_H = 0.16, WATER_AMP = 0.07, TRENCH_DEPTH = 0.14;

export function mountClassical3D({ host }) {
  const wrap = document.createElement('div');
  wrap.className = 'classical-3d';
  wrap.hidden = true;
  host.appendChild(wrap);
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  wrap.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 4 / 3, 0.05, 50);
  camera.position.set(-2.3, 2.5, 3.4);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0.15, 0, 0);
  controls.enableDamping = true;
  controls.maxPolarAngle = Math.PI / 2.05;
  scene.add(new THREE.HemisphereLight(0xdfefff, 0x203040, 1.1));
  const sun = new THREE.DirectionalLight(0xffffff, 1.4);
  sun.position.set(-2, 4, 3);
  scene.add(sun);
  const help = document.createElement('div');
  help.className = 'classical-3d-help';
  help.textContent = 'Drag: rotate · Wheel/pinch: zoom · Right-drag: pan';
  wrap.appendChild(help);

  let built = null;          // key of the static scene
  let stat = new THREE.Group(), dyn = new THREE.Group();
  scene.add(stat, dyn);
  let W = 800, H = 600, u = 4 / 800;
  const X = (x) => (x - W / 2) * u, Z = (y) => (y - H / 2) * u;

  const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0.05, ...extra });
  function box(x0, x1, z0, z1, y0, y1, material) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(Math.max(1e-4, x1 - x0), Math.max(1e-4, y1 - y0), Math.max(1e-4, z1 - z0)), material);
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    return m;
  }
  function clear(group) {
    for (const o of [...group.children]) { group.remove(o); o.geometry?.dispose?.(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose()); }
  }
  // Segments of [0, H] that are not inside the given (sorted) intervals.
  function outside(gaps) {
    const out = []; let y = 0;
    for (const [a, b] of gaps) { if (a > y) out.push([y, a]); y = Math.max(y, b); }
    if (y < H) out.push([y, H]);
    return out;
  }

  // ---- static scene: board or water floor, wall, screen, trench --------------------
  let water = null, marbles = null, bars = null, floats = null, curve = null;
  function build(s) {
    clear(stat); clear(dyn); water = marbles = bars = floats = curve = null;
    ({ width: W, height: H } = s.L);
    u = 4 / W;
    const L = s.L, wallMat = mat(0x8a9bab), screenMat = mat(0x8a9bab);
    // wall with openings
    for (const [a, b] of outside(L.openings)) stat.add(box(X(L.wallX) - 0.015, X(L.wallX) + 0.015, Z(a), Z(b), 0, WALL_H, wallMat));
    const tick = mat(0x81e7f5, { emissive: 0x1c4a52 });
    for (const [a, b] of L.openings) for (const y of [a, b]) stat.add(box(X(L.wallX) - 0.02, X(L.wallX) + 0.02, Z(y) - 0.004, Z(y) + 0.004, 0, WALL_H + 0.01, tick));
    // screen
    stat.add(box(X(L.screenX) - 0.01, X(L.screenX) + 0.01, Z(0), Z(H), 0, SCREEN_H, screenMat));
    if (s.mode === 'marbles') buildMarbles(s); else buildWater(s);
    built = s.key + '|' + s.mode;
  }

  function buildMarbles(s) {
    const L = s.L, board = mat(0x4a6578), tx = s.trenchX, tEnd = L.wallX - 3;
    // board: everything except the trench, which is open between its gaps
    stat.add(box(X(0), X(tx), Z(0), Z(H), -0.02, 0, board));
    stat.add(box(X(tEnd), X(W), Z(0), Z(H), -0.02, 0, board));
    const gaps = L.openings.map(([a, b]) => [a + L.r, b - L.r]).filter(([a, b]) => b > a).sort((p, q) => p[0] - q[0]);
    for (const [a, b] of gaps) stat.add(box(X(tx), X(tEnd), Z(a), Z(b), -0.02, 0, board));   // bridges at the slits
    const dark = mat(0x0b1218), side = mat(0x1a2631);
    for (const [a, b] of outside(gaps)) {
      stat.add(box(X(tx), X(tEnd), Z(a), Z(b), -TRENCH_DEPTH - 0.01, -TRENCH_DEPTH, dark));
      stat.add(box(X(tx) - 0.004, X(tx), Z(a), Z(b), -TRENCH_DEPTH, 0, side));
      stat.add(box(X(tEnd), X(tEnd) + 0.004, Z(a), Z(b), -TRENCH_DEPTH, 0, side));
    }
    const r = Math.max(0.004, L.r * u);
    marbles = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 14, 10), mat(0xffffff, { roughness: 0.25, metalness: 0.2 }), 1200);
    marbles.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    marbles.count = 0;
    dyn.add(marbles);
    bars = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat(0xffffff), 60 * 8);
    bars.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    bars.count = 0;
    dyn.add(bars);
  }

  function buildWater(s) {
    const L = s.L, g = s.water.grid;
    stat.add(box(X(0), X(W), Z(0), Z(H), -WATER_AMP - 0.05, -WATER_AMP - 0.03, mat(0x0d1a26)));
    // surface behind the wall: a mesh over the field grid (subsampled)
    const sx = Math.max(1, Math.ceil(g.nx / 170)), sy = Math.max(1, Math.ceil(g.ny / 130));
    const nx = Math.floor((g.nx - 1) / sx) + 1, ny = Math.floor((g.ny - 1) / sy) + 1;
    const xEnd = Math.min(g.nx - 1, Math.floor((L.screenX - g.x0) / g.step));
    const cols = Math.max(2, Math.floor(xEnd / sx) + 1);
    const geo = new THREE.PlaneGeometry(1, 1, cols - 1, ny - 1);
    const pos = geo.attributes.position, n = pos.count;
    const re = new Float32Array(n), im = new Float32Array(n);
    for (let j = 0; j < ny; j++) for (let i = 0; i < cols; i++) {
      const k = j * cols + i, gi = Math.min(g.nx - 1, i * sx), gj = Math.min(g.ny - 1, j * sy);
      pos.setXYZ(k, X(g.x0 + gi * g.step), 0, Z(g.y0 + gj * g.step));
      re[k] = g.re[gj * g.nx + gi]; im[k] = g.im[gj * g.nx + gi];
    }
    geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const surf = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0.05, side: THREE.DoubleSide }));
    dyn.add(surf);
    // incoming straight wave in front of the wall
    const fcols = 90, frows = 12;
    const fgeo = new THREE.PlaneGeometry(1, 1, fcols - 1, frows - 1);
    const fpos = fgeo.attributes.position;
    for (let j = 0; j < frows; j++) for (let i = 0; i < fcols; i++) fpos.setXYZ(j * fcols + i, X((L.wallX - 2) * i / (fcols - 1)), 0, Z(H * j / (frows - 1)));
    fgeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(fpos.count * 3), 3));
    const front = new THREE.Mesh(fgeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0.05, side: THREE.DoubleSide }));
    dyn.add(front);
    // floats on the screen line
    floats = new THREE.InstancedMesh(new THREE.SphereGeometry(0.018, 12, 8), mat(0xffe082, { roughness: 0.4 }), s.water.floats.length);
    floats.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    dyn.add(floats);
    // time-averaged intensity, laid flat on the floor past the screen
    const room = (W - L.screenX - 22) * u, pts = [];
    s.water.screen.forEach((v, i) => pts.push(new THREE.Vector3(X(L.screenX) + 0.04 + v / s.water.screenMax * room, 0.002, Z((i + 0.5) / s.water.screen.length * H))));
    curve = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xffe082 }));
    dyn.add(curve);
    water = { surf, re, im, front, fcols, frows };
  }

  // ---- per-frame update ----------------------------------------------------------
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v3 = new THREE.Vector3(), sc = new THREE.Vector3(), col = new THREE.Color();
  function waterColor(v, light, out) {
    const hi = light ? [210, 236, 250] : [170, 225, 245], lo = light ? [40, 90, 140] : [12, 40, 70];
    const a = (Math.tanh(1.6 * v) + 1) / 2;
    out.setRGB((lo[0] + (hi[0] - lo[0]) * a) / 255, (lo[1] + (hi[1] - lo[1]) * a) / 255, (lo[2] + (hi[2] - lo[2]) * a) / 255);
  }
  function update(s) {
    if (built !== s.key + '|' + s.mode) build(s);
    const L = s.L;
    if (s.mode === 'water' && water) {
      const c = Math.cos(s.phase), sn = Math.sin(s.phase), ref = s.water.ref;
      const pos = water.surf.geometry.attributes.position, colr = water.surf.geometry.attributes.color;
      for (let k = 0; k < pos.count; k++) {
        const v = (water.re[k] * c + water.im[k] * sn) / ref;
        pos.setY(k, WATER_AMP * Math.tanh(1.6 * v));
        waterColor(v, s.light, col); colr.setXYZ(k, col.r, col.g, col.b);
      }
      pos.needsUpdate = colr.needsUpdate = true;
      water.surf.geometry.computeVertexNormals();
      const fp = water.front.geometry.attributes.position, fc = water.front.geometry.attributes.color, k2 = 2 * Math.PI / L.lambda;
      for (let i = 0; i < water.fcols; i++) {
        const x = (L.wallX - 2) * i / (water.fcols - 1), v = Math.cos(k2 * (x - L.wallX) - s.phase);
        waterColor(v, s.light, col);
        for (let j = 0; j < water.frows; j++) { const k = j * water.fcols + i; fp.setY(k, WATER_AMP * Math.tanh(1.6 * v)); fc.setXYZ(k, col.r, col.g, col.b); }
      }
      fp.needsUpdate = fc.needsUpdate = true;
      water.front.geometry.computeVertexNormals();
      s.water.floats.forEach((f, i) => {
        const v = (f.re * c + f.im * sn) / ref;
        m4.compose(v3.set(X(L.screenX) - 0.03, WATER_AMP * Math.tanh(1.6 * v) + 0.01, Z(f.y)), q, sc.set(1, 1, 1));
        floats.setMatrixAt(i, m4);
      });
      floats.instanceMatrix.needsUpdate = true;
    } else if (s.mode === 'marbles' && marbles) {
      const r = Math.max(0.004, L.r * u);
      let n = 0;
      for (const m of s.flying) {
        if (n >= 1200) break;
        const k = m.fall === undefined ? 1 : Math.max(0, m.fall);
        const y = m.fall === undefined ? r : r - (1 - k) * (TRENCH_DEPTH + r);   // roll on the board, or drop into the trench
        m4.compose(v3.set(X(m.x), y, Z(m.y)), q, sc.set(1, 1, 1));
        marbles.setMatrixAt(n, m4);
        marbles.setColorAt(n, col.set(s.bySlit && m.slit >= 0 && m.x > L.wallX ? s.slitColor(m.slit) : '#d7e0e6'));   // coloured once through a slit
        n++;
      }
      marbles.count = n;
      marbles.instanceMatrix.needsUpdate = true;
      if (marbles.instanceColor) marbles.instanceColor.needsUpdate = true;
      // the pile: one bar per screen bin past the screen, stacked by slit, height = count
      const bins = s.counts[0]?.length || 0, binH = H / Math.max(1, bins);
      const total = bins ? s.counts[0].map((_, i) => s.counts.reduce((a, cnt) => a + cnt[i], 0)) : [];
      const maxCount = Math.max(8, ...total), hMax = 0.45;
      let b = 0;
      for (let i = 0; i < bins; i++) {
        let y0 = 0;
        for (let sl = 0; sl < s.counts.length; sl++) {
          const h = s.counts[sl][i] / maxCount * hMax;
          if (h <= 0) continue;
          m4.compose(v3.set(X(L.screenX) + 0.05, y0 + h / 2, Z((i + 0.5) * binH)), q, sc.set(0.05, h, binH * u * 0.9));
          bars.setMatrixAt(b, m4);
          bars.setColorAt(b, col.set(s.bySlit ? s.slitColor(sl) : '#dfe8ee'));
          y0 += h; b++;
        }
      }
      bars.count = b;
      bars.instanceMatrix.needsUpdate = true;
      if (bars.instanceColor) bars.instanceColor.needsUpdate = true;
    }
    scene.background = col.set(s.background);
    controls.update();
    renderer.render(scene, camera);
  }

  function resize() {
    const w = Math.max(1, wrap.clientWidth), h = Math.max(1, wrap.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(wrap);

  return {
    setVisible(on) { wrap.hidden = !on; if (on) { built = null; resize(); } },
    get visible() { return !wrap.hidden; },
    update,
    invalidate() { built = null; },
  };
}
