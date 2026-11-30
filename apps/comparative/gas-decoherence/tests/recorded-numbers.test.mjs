// The three numbers the 1.3.0 page showed before the port to qontic-dev (30 Nov 2026), at the precision the page displayed.
// The port must not change them.   node tests/recorded-numbers.test.mjs
//   no-gas contrast V₀ (Advanced readout, one decimal):           56.5 %
//   contrast at 0.5 × 10⁻⁶ mbar methane (walk-through, step 2):     30.5 %  (V/V₀ 0.539, three decimals)
//   p₀ for methane, measured-p₀ model (readout, two decimals):    0.81 × 10⁻⁶ mbar
// and, since review item 6, the collisions per molecule (0.72, gas line) and the fraction of them that wash the stripes out,
// −ln(V/V₀)/n̄ = 0.62/0.72 = 0.86 (Physics tab, 'Not every collision washes the stripes out').
import assert from 'node:assert/strict';
import { parseParams, setupFrom, predict } from '../js/physics/engine.js';

const run = q => { const p = parseParams(q); return predict(setupFrom(p), p); };
const vac = run({ gas: 'none', p: 0 }), ch4 = run({ gas: 'CH4', p: 0.5 });
assert.equal((100 * vac.V0).toFixed(1), '56.5');
assert.equal((100 * ch4.V).toFixed(1), '30.5');
assert.equal(ch4.ratio.toFixed(3), '0.539');
assert.equal(ch4.rate.p0.toFixed(2), '0.81');
assert.equal(ch4.nbar.toFixed(2), '0.72');
const washed = -Math.log(ch4.ratio);
assert.equal(washed.toFixed(2), '0.62');
assert.equal((washed / ch4.nbar).toFixed(2), '0.86');
console.log(`PASS  recorded numbers: V₀ ${(100 * vac.V0).toFixed(1)} %, V(0.5, CH₄) ${(100 * ch4.V).toFixed(1)} % (V/V₀ ${ch4.ratio.toFixed(3)}), p₀ ${ch4.rate.p0.toFixed(2)} × 10⁻⁶ mbar; ${ch4.nbar.toFixed(2)} collisions per molecule, of which a fraction ${(washed / ch4.nbar).toFixed(2)} wash the stripes out`);
