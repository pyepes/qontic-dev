---
name: "quantum-sim-physics"
description: "Write and validate the physics engine of a quantum or physics teaching app: real models not cartoons, parameters from the source paper, independent cross-checks and statistical consistency."
---

# Physics engines for teaching apps

The app must compute the physics, not illustrate it. If something on screen moves, its motion comes from the model. If a number is shown, it was computed, and it can be traced to an equation in the Physics tab.

## 1. Source the model
- For an experiment, work from the primary paper (arXiv HTML version if the journal is paywalled) and its Methods. Extract every parameter with its context and units into a parameter list before coding.
- When the paper is ambiguous or omits a value, test the candidate interpretations against a measured number the paper does report, and use the one that reproduces it. Example: the laser waist w_y in the Vienna Talbot–Lau formulas; the 20 µm focus gave n₀ ≈ 75 (absurd), the vertical beam heights reproduced V ≈ 0.10. State the choice and the reason in the Physics tab and in the app's notes.
- Prefer closed forms in a stated approximation (paraxial, eikonal, Gaussian masks) over brute-force grids. Name the approximation and its regime of validity in the Physics tab.
- Verify every reference before it goes into the app: authors, title, journal, volume, pages, year, DOI. Search for each one; never cite from memory.

## 2. Build in this order
1. **Reference implementation** in Python (numpy/scipy), independent of the app, that reproduces the paper's key figure or number. Do not start the app until this works.
2. **Engine module** in JS with no DOM, importable from node.
3. **Tests** comparing the JS engine with Python reference values to ~1e-9, plus physics checks (below).
4. Only then the interface.

## 3. Checks that catch real errors
- **Against the paper**: reproduce the reported measured or predicted values at the paper's settings, with any global factors the paper applies (e.g. a contrast factor).
- **Two routes to the same quantity**: compute it from a closed formula and from explicit wave propagation, and require agreement (the Vienna app: explicit point-source wave summed over G1 vs the Talbot–Lau Fourier formula, to < 0.2%).
- **Closed form vs numerics**: special functions against direct numerical integrals.
- **Limits**: classical limit, ξ → 0, zero coupling, a single slit.
- **Pilot-wave velocity** equals (ħ/m)·Im(∂ψ/ψ) from a numerical phase gradient.
- **Equivariance**: trajectories started from |ψ|² stay distributed as |ψ|² downstream. Use stratified or weighted sampling and bin-integrated densities, so the test is not just noise.
- **Monte Carlo against prediction**: particle-by-particle simulations reproduce the predicted observables within statistical errors. Before calling a 2σ discrepancy a bug, rerun with five times the statistics.

## 4. Statistics and fits
- Simulated data come from simulated particles, with the same averages over speed, mass and source positions as the predictions, weighted correctly (e.g. by the probability of passing the first grating).
- Represent empirical contrast factors physically. A Gaussian jitter of σ multiplies harmonic ℓ by exp(−ℓ²k²σ²/2); applying one factor to every harmonic invents structure.
- Sample over whole periods for sinusoidal fits; partial periods bias the fit when the profile has harmonics. Use an unweighted fit with proper Poisson covariance.
- Judge a verdict the way the paper does (e.g. fitted visibility vs predicted visibilities, 3σ rule) and say so in the text.
- Choose defaults that give enough statistics to decide the question at the paper's settings, and print the expected counts.

## 5. Honesty in the text
- Say what is exact, what is approximate, and what is exaggerated for display (packet length, transit time, aspect ratio of a carpet).
- Effective rules (e.g. absorption drawn with probability 1 − |t|²) are named as effective rules, not as models of the process.
- Do not overclaim novelty or precision. If the app agrees with the paper only after an assumption, say which assumption.