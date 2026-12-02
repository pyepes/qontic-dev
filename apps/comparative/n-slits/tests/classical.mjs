// Checks for the classical baseline (marbles and water). Run: node tests/classical.mjs
import assert from 'node:assert/strict';
import {
  makeRng, drawMarble, flyMarble, marbleShadow, binHits,
  huygensPoints, fieldAt, waveGrid, screenIntensity, waterLambdaPx, MARBLE_SPREAD, TANK_CM, cmPerPx,
} from '../js/classical-engine.js';

let checks = 0;
const ok = (cond, msg) => { assert(cond, msg); checks++; console.log('PASS  ' + msg); };
const near = (a, b, tol) => Math.abs(a - b) <= tol;

// Far-field geometry in units of the wavelength (lambda = 1). The screen spans +-H/2
// around the axis; y is shifted so the axis sits at y = H/2, as on the canvas.
const lambda = 1;
const farLayout = (centers, width, D, H) => ({
  width: D + 10, height: H, sourceX: -100, wallX: 0, screenX: D,
  openings: centers.map((c) => [H / 2 + c - width / 2, H / 2 + c + width / 2]),
});
const I = (L, yRel, slits = null, pts = huygensPoints(L, lambda, 16)) => {
  const [a, b] = fieldAt(L.screenX, L.height / 2 + yRel, pts, L, lambda, slits);
  return a * a + b * b;
};
const localExtremum = (f, lo, hi, n, sign) => {
  let best = lo, bv = sign * f(lo);
  for (let i = 1; i <= n; i++) { const y = lo + (hi - lo) * i / n, v = sign * f(y); if (v > bv) { bv = v; best = y; } }
  return best;
};
const bisect = (g, lo, hi) => { for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (g(lo) * g(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };

// 1. Two narrow slits: bright fringes where the path difference is a whole number of
//    wavelengths, r2 - r1 = m lambda.
{
  const d = 10, D = 2000, L = farLayout([-d / 2, d / 2], 0.2, D, 4 * D);
  const pts = huygensPoints(L, lambda, 16);
  const spacing = lambda * D / d;
  for (const m of [1, 2, 3]) {
    const pathDiff = (y) => Math.hypot(D, y + d / 2) - Math.hypot(D, y - d / 2) - m * lambda;
    const yPred = bisect(pathDiff, 0, 2 * m * spacing);
    const yFound = localExtremum((y) => I(L, y, null, pts), yPred - 0.3 * spacing, yPred + 0.3 * spacing, 600, +1);
    ok(near(yFound, yPred, 0.01 * spacing), `two slits: bright fringe m=${m} at r2-r1=m*lambda (found ${yFound.toFixed(1)}, expected ${yPred.toFixed(1)})`);
  }
  // Textbook far-field spacing lambda D / d for the first fringe.
  const y1 = localExtremum((y) => I(L, y, null, pts), 0.7 * spacing, 1.3 * spacing, 600, +1);
  ok(near(y1, spacing, 0.01 * spacing), `two slits: first fringe at lambda*D/d = ${spacing} (found ${y1.toFixed(1)})`);
  // Interference: the centre is about 4 times one slit alone, and the dark fringe between is near zero.
  const both = I(L, 0, null, pts), one = I(L, 0, [0], pts);
  ok(near(both / one, 4, 0.08), `two narrow slits: centre intensity = 4 x one slit (ratio ${(both / one).toFixed(3)})`);
  const dark = I(L, localExtremum((y) => I(L, y, null, pts), 0.3 * spacing, 0.7 * spacing, 600, -1), null, pts);
  ok(dark / both < 0.01, `two narrow slits: dark fringe below 1% of the centre (${(dark / both).toExponential(2)})`);
}

// 2. One wide slit (width w = 5 lambda): first dark band where w sin(theta) = lambda.
{
  const w = 5, D = 2000, L = farLayout([0], w, D, 4 * D);
  const pts = huygensPoints(L, lambda, 16);
  const yPred = D * Math.tan(Math.asin(lambda / w));
  const yFound = localExtremum((y) => I(L, y, null, pts), 0.8 * yPred, 1.2 * yPred, 800, -1);
  ok(near(yFound, yPred, 0.03 * yPred), `one slit: first dark band at w sin(theta) = lambda (found ${yFound.toFixed(0)}, expected ${yPred.toFixed(0)})`);
}

// 3. Superposition redistributes the intensity: over a wide stretch of screen, the total
//    with both slits open equals the sum of the totals with each slit open alone.
{
  const d = 10, D = 2000, L = farLayout([-d / 2, d / 2], 0.2, D, 4 * D);
  const pts = huygensPoints(L, lambda, 16);
  let both = 0, sum = 0;
  for (let i = 0; i < 4000; i++) {
    const y = -D + (i + 0.5) * (2 * D / 4000);
    both += I(L, y, null, pts); sum += I(L, y, [0], pts) + I(L, y, [1], pts);
  }
  ok(near(both / sum, 1, 0.02), `two slits: total intensity on the screen = sum of the single-slit totals (ratio ${(both / sum).toFixed(4)})`);
}

// 4. The grid and the point evaluation agree, and the screen curve uses the same field.
{
  const L = { width: 800, height: 600, sourceX: 0, wallX: 300, screenX: 700, openings: [[230, 250], [350, 370]] };
  const lam = 30, pts = huygensPoints(L, lam);
  const g = waveGrid(L, lam, 4, pts);
  const ix = 37, iy = 91, [a, b] = fieldAt(g.x0 + ix * g.step, g.y0 + iy * g.step, pts, L, lam);
  ok(near(g.re[iy * g.nx + ix], a, 1e-5) && near(g.im[iy * g.nx + ix], b, 1e-5), 'water grid matches the point evaluation');
  const s = screenIntensity(L, lam, 300, null, pts);
  const [c, e] = fieldAt(L.screenX, (150 + 0.5) / 300 * L.height, pts, L, lam);
  ok(near(s[150], c * c + e * e, 1e-9), 'screen intensity is |psi|^2 of the same field');
  ok(fieldAt(L.wallX - 5, 300, pts, L, lam)[0] === 0, 'no wavelets in front of the wall');
}

// 5. Marbles: straight lines, so every marble through a slit lands inside that slit's
//    geometric shadow; and two slits give exactly the sum of the two single-slit piles.
{
  const L2 = { width: 800, height: 600, sourceX: 0, wallX: 300, screenX: 700, openings: [[200, 230], [370, 400]] };
  const La = { ...L2, openings: [L2.openings[0]] }, Lb = { ...L2, openings: [L2.openings[1]] };
  const rng = makeRng(7), marbles = Array.from({ length: 40000 }, () => drawMarble(rng, L2));
  let inside = true, through = 0;
  const ys2 = [], ysa = [], ysb = [];
  for (const m of marbles) {
    const f = flyMarble(m, L2);
    if (f.slit >= 0) {
      through++;
      const [lo, hi] = marbleShadow(L2, f.slit);
      if (f.yScreen < lo - 1e-9 || f.yScreen > hi + 1e-9) inside = false;
    }
    ys2.push(f.yScreen); ysa.push(flyMarble(m, La).yScreen); ysb.push(flyMarble(m, Lb).yScreen);
  }
  ok(inside && through > 1000, `marbles: all ${through} that pass land inside their slit's shadow`);
  const h2 = binHits(ys2, 600, 60), ha = binHits(ysa, 600, 60), hb = binHits(ysb, 600, 60);
  ok(h2.every((v, i) => v === ha[i] + hb[i]), 'marbles: two-slit pile = slit-1 pile + slit-2 pile, bin by bin (no interference)');
  const frac = through / marbles.length, expect = 60 / 600;
  ok(near(frac, expect, 0.01), `marbles: fraction through = open fraction of the wall (${frac.toFixed(3)} vs ${expect})`);
  ok(Math.abs(MARBLE_SPREAD - Math.PI / 18) < 1e-12, 'marbles: angular spread is +-10 degrees');
}

// 5b. Marbles with a size: only those that fit pass, and they land inside the shrunk shadow.
{
  const L = { width: 800, height: 600, sourceX: 0, wallX: 300, screenX: 700, openings: [[200, 230], [370, 400]] };
  const r = 8, rng = makeRng(11);
  let through = 0, inside = true, fits = true;
  for (let n = 0; n < 40000; n++) {
    const m = drawMarble(rng, L), f = flyMarble(m, L, r);
    if (f.slit < 0) continue;
    through++;
    const [a, b] = L.openings[f.slit];
    if (f.yWall < a + r - 1e-9 || f.yWall > b - r + 1e-9) fits = false;
    const [lo, hi] = marbleShadow(L, f.slit, MARBLE_SPREAD, r);
    if (f.yScreen < lo - 1e-9 || f.yScreen > hi + 1e-9) inside = false;
  }
  const frac = through / 40000, expect = 2 * (30 - 2 * r) / 600;
  ok(fits && inside, `marbles of radius ${r}px: every one that passes clears both edges and lands in its shadow`);
  ok(near(frac, expect, 0.006), `marbles of radius ${r}px: fraction through = (opening - diameter)/wall (${frac.toFixed(4)} vs ${expect.toFixed(4)})`);
  ok(TANK_CM === 64 && near(cmPerPx(1040) * 1040, 64, 1e-12), 'canvas width stands for a 64 cm tank');
}

// 6. Wavelength matching: water fringes at the same canvas spacing as the quantum engine.
{
  const sx = 0.31, sy = 0.47, lamNm = 50, dNm = 300, Dnm = 1000;
  const quantum = lamNm * Dnm / dNm * sy;
  const lamPx = waterLambdaPx(lamNm, sx, sy, 0, Infinity);
  const water = lamPx * (Dnm * sx) / (dNm * sy);
  ok(near(water, quantum, 1e-9), `water and quantum fringe spacing agree on the canvas (${water.toFixed(2)} px)`);
  ok(waterLambdaPx(1e-3, sx, sy) === 6 && waterLambdaPx(1e6, sx, sy) === 160, 'water wavelength is clamped to 6-160 px');
}

console.log(`\n${checks} checks passed`);
