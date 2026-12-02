// Classical baseline for N-Slits: marbles (straight-line particles) and a water wave
// (Huygens wavelets from each open slit). Physics only, no DOM; importable from node.
//
// All lengths are canvas pixels (the canvas is shown at a fixed 4:3 aspect ratio, so a
// pixel is the same length in x and y). y grows downward, as on the canvas.
//
// Layout L = {
//   width, height,            canvas size
//   sourceX,                  x where marbles start (left edge)
//   wallX, screenX,           wall and screen positions
//   openings: [[top,bottom]]  open slits on the wall, any order, not overlapping
// }

// ---------------------------------------------------------------------------------------
// Random numbers: small seeded generator, so tests are reproducible.
export function makeRng(seed = 1) {
  let s = (seed >>> 0) || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

// ---------------------------------------------------------------------------------------
// Marbles. Each marble starts at x = sourceX at a uniform random height in [0, height]
// and flies in a straight line at a uniform random angle in [-spread, +spread] (radians).
// It stops at the wall unless it meets an opening; then it flies on to the screen.
// No bouncing off slit edges, no gravity: the simplest particle picture.

export const MARBLE_SPREAD = 10 * Math.PI / 180;

// Draw the random numbers of one marble (kept separate from the geometry, so the same
// marbles can be thrown at different slit configurations).
export function drawMarble(rng, L, spread = MARBLE_SPREAD) {
  return { y0: rng() * L.height, angle: (2 * rng() - 1) * spread };
}

// Where a marble goes for a given layout. A marble of radius r gets through only if it
// fits: its centre must pass at least r from both edges of the opening. A marble that
// touches an edge is stopped there (bouncing off the edge is not modelled).
export function flyMarble(m, L, r = 0) {
  const t = Math.tan(m.angle);
  const yWall = m.y0 + (L.wallX - L.sourceX) * t;
  let slit = -1;
  for (let i = 0; i < L.openings.length; i++) {
    const [a, b] = L.openings[i];
    if (yWall >= Math.min(a, b) + r && yWall <= Math.max(a, b) - r) { slit = i; break; }
  }
  if (slit < 0) return { yWall, slit: -1, yScreen: null };
  const yScreen = yWall + (L.screenX - L.wallX) * t;
  return { yWall, slit, yScreen };
}

// Bouncing marbles. A marble is a hard ball of radius r moving in a straight line at
// constant speed. The wall is a thin plane at x = wallX with openings; its face and the
// slit edges (the corners of the openings) are rigid. Collisions are elastic and
// frictionless, so the speed is unchanged:
//   face:   the x velocity reverses;
//   corner: the velocity is reflected about the line from the corner to the ball's
//           centre at contact, v' = v - 2 (v.n) n.
// Marbles do not collide with each other. After passing the wall plane a marble flies
// straight to the screen. Returns the path as a polyline of points (source to the end)
// and where it ended: 'screen' (with yScreen and the slit it went through), or 'out'
// (bounced back out of the picture, or left it at the top or bottom).
export function marblePath(m, L, r = 0) {
  let x = L.sourceX, y = m.y0, vx = Math.cos(m.angle), vy = Math.sin(m.angle);
  const pts = [{ x, y }];
  const corners = [];
  L.openings.forEach(([a, b], i) => { corners.push({ x: L.wallX, y: Math.min(a, b), slit: i }, { x: L.wallX, y: Math.max(a, b), slit: i }); });
  const inOpening = (yy) => L.openings.findIndex(([a, b]) => yy > Math.min(a, b) && yy < Math.max(a, b));
  for (let bounce = 0; bounce < 8; bounce++) {
    // time to leave the picture through the top or bottom edge
    const tEdge = vy < 0 ? (y > 0 ? -y / vy : 0) : vy > 0 ? (y < L.height ? (L.height - y) / vy : 0) : Infinity;
    if (vx <= 0) {
      // moving left: leaves the picture on the left (or through the top or bottom)
      const t = vx < 0 ? (x - L.sourceX) / -vx : Infinity;
      const tt = Math.min(t, tEdge, 4 * L.width);
      pts.push({ x: x + vx * tt, y: y + vy * tt });
      return { pts, end: 'out', slit: -1, yScreen: null, bounces: bounce };
    }
    // candidate events, earliest first
    let best = { t: Infinity, kind: null };
    // face: centre reaches wallX - r with y outside every opening
    if (x < L.wallX - r) {
      const t = (L.wallX - r - x) / vx, yy = y + vy * t;
      if (inOpening(yy) < 0) best = { t, kind: 'face' };
    }
    // corners: |p + v t - c| = r, approaching
    if (r > 0 && x < L.wallX) {
      for (const c of corners) {
        const dx = x - c.x, dy = y - c.y;
        const bq = dx * vx + dy * vy, cq = dx * dx + dy * dy - r * r;
        if (bq >= 0 || cq < 0) continue;
        const disc = bq * bq - cq;
        if (disc < 0) continue;
        const t = -bq - Math.sqrt(disc);
        if (t > 1e-9 && t < best.t) best = { t, kind: 'corner', c };
      }
    }
    // leaves the picture through the top or bottom before reaching the wall
    if (x < L.wallX && tEdge < Math.min(best.t, (L.wallX - x) / vx)) {
      pts.push({ x: x + vx * tEdge, y: y + vy * tEdge });
      return { pts, end: 'out', slit: -1, yScreen: null, bounces: bounce };
    }
    if (best.kind === null) {
      // clear path: through an opening (or already past the wall) to the screen
      const tw = Math.max(0, (L.wallX - x) / vx), yw = y + vy * tw;
      const slit = x >= L.wallX ? -2 : inOpening(yw);
      const ts = (L.screenX - x) / vx, ys = y + vy * ts;
      pts.push({ x: L.screenX, y: ys });
      return { pts, end: 'screen', slit, yScreen: ys, yWall: yw, bounces: bounce };
    }
    x += vx * best.t; y += vy * best.t;
    pts.push({ x, y });
    if (best.kind === 'face') vx = -vx;
    else {
      const nx = (x - best.c.x) / r, ny = (y - best.c.y) / r, dot = vx * nx + vy * ny;
      vx -= 2 * dot * nx; vy -= 2 * dot * ny;
    }
  }
  return { pts, end: 'out', slit: -1, yScreen: null, bounces: 8 };
}

// Geometric shadow on the screen of opening i: every marble through it lands inside.
export function marbleShadow(L, i, spread = MARBLE_SPREAD, r = 0) {
  const [a, b] = L.openings[i];
  const reach = (L.screenX - L.wallX) * Math.tan(spread);
  return [Math.min(a, b) + r - reach, Math.max(a, b) - r + reach];
}

// Real-world scale for the classical pictures: the canvas width stands for a 64 cm tank
// (a typical school ripple tank). Marbles are 1 cm across.
export const TANK_CM = 64;
export const MARBLE_CM = 1;
export const cmPerPx = (canvasWidth) => TANK_CM / canvasWidth;

// Counts per screen bin from a list of screen positions.
export function binHits(ys, height, bins) {
  const out = new Array(bins).fill(0);
  for (const y of ys) {
    if (y === null || y < 0 || y >= height) continue;
    out[Math.min(bins - 1, Math.floor(y / height * bins))]++;
  }
  return out;
}

// ---------------------------------------------------------------------------------------
// Water wave. A straight wave of wavelength lambda arrives at the wall, crest lines
// parallel to it, so it has the same phase at every point of the wall. Each open slit
// re-emits it as a row of circular wavelets (Huygens). In two dimensions a circular
// wavelet falls off as 1/sqrt(r):
//     psi(P) = sum over points j in the openings of  w_j * exp(i k r_j) / sqrt(k r_j)
// The surface height at time t is Re[psi exp(-i omega t)]; a float bobs with amplitude
// |psi|, and the time-averaged intensity is |psi|^2. Reflections from the wall and the
// tank edges are left out. This is the textbook Huygens-Fresnel picture (e.g. Hecht,
// Optics, ch. 10), adequate when the slits are a few wavelengths wide or narrower.

export function huygensPoints(L, lambda, perWavelength = 8) {
  const pts = [];
  L.openings.forEach(([a, b], slit) => {
    const lo = Math.min(a, b), hi = Math.max(a, b), w = hi - lo;
    const n = Math.max(3, Math.ceil(w / lambda * perWavelength));
    const dy = w / n;
    for (let j = 0; j < n; j++) pts.push({ y: lo + (j + 0.5) * dy, w: dy / lambda, slit });
  });
  return pts;
}

export function fieldAt(x, y, pts, L, lambda, slits = null) {
  const k = 2 * Math.PI / lambda;
  let re = 0, im = 0;
  const dx = x - L.wallX;
  if (dx <= 0) return [0, 0];
  for (const p of pts) {
    if (slits && !slits.includes(p.slit)) continue;
    const dy = y - p.y;
    const r = Math.sqrt(dx * dx + dy * dy);
    const kr = k * r;
    const a = p.w / Math.sqrt(kr);
    re += a * Math.cos(kr);
    im += a * Math.sin(kr);
  }
  return [re, im];
}

// Complex field on a grid covering the region behind the wall, cell size `step` px.
export function waveGrid(L, lambda, step = 4, pts = huygensPoints(L, lambda)) {
  const x0 = L.wallX + step / 2;
  const nx = Math.max(1, Math.ceil((L.width - x0) / step));
  const ny = Math.max(1, Math.ceil(L.height / step));
  const re = new Float32Array(nx * ny), im = new Float32Array(nx * ny);
  for (let iy = 0; iy < ny; iy++) {
    const y = (iy + 0.5) * step;
    for (let ix = 0; ix < nx; ix++) {
      const [a, b] = fieldAt(x0 + ix * step, y, pts, L, lambda);
      re[iy * nx + ix] = a; im[iy * nx + ix] = b;
    }
  }
  return { x0, y0: step / 2, step, nx, ny, re, im };
}

// Time-averaged intensity |psi|^2 at n points along the screen, y from 0 to height.
export function screenIntensity(L, lambda, n = 300, slits = null, pts = huygensPoints(L, lambda)) {
  const out = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const y = (i + 0.5) / n * L.height;
    const [a, b] = fieldAt(L.screenX, y, pts, L, lambda, slits);
    out[i] = a * a + b * b;
  }
  return out;
}

// ---------------------------------------------------------------------------------------
// Matching the water wavelength to the quantum picture. The quantum engine draws lengths
// with different scales in x and y (px per nm: sx along the beam, sy across it), so its
// fringe spacing on the canvas is  lambda_nm * D_nm / d_nm * sy. Water is drawn with equal
// scales; its far-field spacing is  lambda_px * D_px / d_px. With D_px = D_nm * sx and
// d_px = d_nm * sy, equal spacing needs  lambda_px = lambda_nm * sy^2 / sx.
// Switching between water and electrons then shows fringes at the same places.
export function waterLambdaPx(lambdaNm, sx, sy, min = 6, max = 160) {
  const v = lambdaNm * sy * sy / sx;
  return Math.min(max, Math.max(min, v));
}
