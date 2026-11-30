// The three numbers the 1.3.0 page showed before the port to qontic-dev (30 Nov 2026), at the precision the page displayed.
// The port must not change them.   node tests/recorded-numbers.test.mjs
//   no-gas contrast V₀ (Advanced readout, one decimal):           56.5 %
//   contrast at 0.5 × 10⁻⁶ mbar methane (walk-through, step 2):     30.5 %  (V/V₀ 0.539, three decimals)
//   p₀ for methane, measured-p₀ model (readout, two decimals):    0.81 × 10⁻⁶ mbar
import assert from 'node:assert/strict';
import { parseParams, setupFrom, predict } from '../js/physics/engine.js';

const run = q => { const p = parseParams(q); return predict(setupFrom(p), p); };
const vac = run({ gas: 'none', p: 0 }), ch4 = run({ gas: 'CH4', p: 0.5 });
assert.equal((100 * vac.V0).toFixed(1), '56.5');
assert.equal((100 * ch4.V).toFixed(1), '30.5');
assert.equal(ch4.ratio.toFixed(3), '0.539');
assert.equal(ch4.rate.p0.toFixed(2), '0.81');
console.log(`PASS  recorded numbers: V₀ ${(100 * vac.V0).toFixed(1)} %, V(0.5, CH₄) ${(100 * ch4.V).toFixed(1)} % (V/V₀ ${ch4.ratio.toFixed(3)}), p₀ ${ch4.rate.p0.toFixed(2)} × 10⁻⁶ mbar`);
