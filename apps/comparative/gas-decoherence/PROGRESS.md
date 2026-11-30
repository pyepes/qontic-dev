# Gas Decoherence redesign: progress (resume here)

## Report (30 Nov 2026, 1.3.0, round 7 stage gas-refresh)
- **Added:**
  - a walk-through of six steps with one-click predictions, under Display and in About this app;
  - the shared opening caption, which fades at the first event and never on a timer;
  - "About this app" under Display;
  - "?" help on every control and beside the stage's Talbot ratio, γ strip and "gas atom with record";
  - the model-against-measurement row (57 % against 39 %);
  - the softened-kick sentence at the first collision;
  - "Clear the screen";
  - gold "now" marks.
- **Unchanged:** the stage, screens, Under the hood, plots and physics. Before and after: `media/gas-decoherence-refresh-{before,after}-*.png`.
- **Fixed:** P13-text, broken since the shared shell's update of 19 Nov (the title's line height).
- **Review:** round 1 and viewer round 4 were written in this session, not independent (REVIEW.md, AUDIENCE.md).
- **Tests:** `./init.sh test gas-decoherence` all pass. New checks: GR-tour, GR-opening, GR-help-text.
- **Decisions to review:** the seven below, unchanged.

## Round 3 (brief of 17 November 2026: text and layout, bugs, the picture shows the physics) — resume here
- [x] Stage 1, text and layout. `tests/browser-text.cjs` (P13-text): every visible DOM text element, 1920×1080, 1440×900, 1280×720, 390×844 × three views × 2D/3D × none, Under the hood, Plots, Branching (both modes), Collision lab, each control tab, plus a 28 s run at 2 × 10⁻⁶ mbar per size and view: no clipped/ellipsis/overflowing/covered/overlapping text, no select cut, no control off-screen, no sideways scroll, no stage sentence too long. Passes (200 combinations).
  - Stage sentences: no clamp; the box holds 3 (wide), 4 (narrow) or 5 (phone) lines (`statusBox` in story-stage.js, used in render mode too); a caption longer than its box is shown as whole sentences in turn (`packCaption`, `captionSeqAll`); long sentences rewritten one idea each; "the oven sent N more" said once, separately.
  - Hood takes the screens' column on desktop (stage keeps its width); on a phone it sits under the stage and scrolls into view. Stage ≥ 55 % of the workspace (layout clamp 0.45); Many-Worlds panel 0.42 H at most.
  - Many-Worlds panel: one bar (Growing branches | Record tree + tree tools), title dropped, one count with its resolution, the rest under "What the numbers mean"; tree labels in a key column / a top line, never on branches.
  - Plots: legends wrap (no "…"), y title on its own line above the plot, cards wrap into rows, short names in the picker.
  - 3D: caption one line (longest variant that fits), camera bar at the bottom (phone one row); screens heading in short variants.
- [x] Stage 2. KaTeX 0.16.9 kept in `js/vendor/katex/` (npm sha512 checked, MIT, README, woff2 fonts); the Physics tab always renders (TeX source and the reason if KaTeX fails); footer from `APP_VERSION` and `RELEASE_DATE`; every app URL carries `?v=APP_VERSION` (`tests/versions.mjs`, `--write` to set), add-ons mapped one by one in the importmap. Checks P13-versions, P13-physics-offline, P13-cache pass.
- [x] Stage 3 built: smoothed plane scale (`smoothPeak`), soft packet front/back, seamless wake fading under the packet, two faint past wakes; ψ drawn without dark columns at kick planes (`psiDraw`); Pilot-Wave sideways guidance arrows (minus the kinked straight ray from the G1 slit, ×gain stated), magnified window (`zoomImage`), haloed particle path; 3D bead on a pin with a short trail, sideways arrows, plate glow of the click density, γ value on its ribbon, G2 shot waits for the molecule, orbit limits; equal-thickness rings in Growing branches, H with its resolution; hood ρ just before/after the last collision with ridges, past-only gauge, plain axis words; "a mixture has no single phase" sentence; "N 841" → "841 clicks"; pace (`js/ui/pace.js`: first molecule 11.6 s, later 5.6 s; stopwatch: 7 landings in 60 s at 15.7, 21.9, 28.1, 36.1, 42.6, 48.8, 57.1 s).
- Replaced UI tests: `browser-ui.cjs` resolved-histories line (now reads "What the numbers mean" and the count's resolution); `story.mjs` P11-pace (now runs the app's own pace function for first and later molecules; same 2 px limit).
- [x] Stage 3 evidence: cropped screenshots in `~/qontic-dev/screens/r3/s3/` (wave desktop/phone, Pilot-Wave 2D arrows + magnifier, 3D bead, 3D plate stripes from Wide/Screen/Top, G2 shot with the molecule at G2, γ, growing branches, hood before/after, the grey-phase sentence); stopwatch 7 landings in 60 s.
- [x] Render mode repeatable again (P8-d-deterministic): the wake fade is written into the wake image's columns on the CPU (a GPU offscreen gradient gave different pixels on a redraw), and 3D labels are tested against this frame's camera.
- [x] Cold viewers 3.1 and 3.2 (`AUDIENCE.md`): both answered the four questions right (the particle, why its path bends, 3D stripes, how the branching grows). 3.1 found 3D/canvas labels cut; answered (γ into the caption, labels one size and only where they fit, magnifier placed away from the trail with its title, stale event sentences dropped). 3.2 found only lines at the edge of scrolled panels and one half-cut 3D label; answered (true label size in the safe area, event sentences preempt, arrows thicker, plain γ wording).
- [x] Chrome and WebKit: no console errors in any view, 2D and 3D, hood, panels, Physics tab. 2D and 3D at 120 fps at 1440 × 900 (P12-3d-fps), 60 fps with 2,000 gas atoms (P7-gas-fps).
- [x] Media (`QOntic_GitHub_Ready/media/`): `gas-decoherence-{orthodox,pilot,mw}{,-3d}-30s.mp4` (render mode, 1920 × 1080, 60 fps, seed 1, earlier molecules, speed 1; `~/qontic-dev/tools/r3/clips.cjs`) and `gas-decoherence-{view}{,-3d}-{desktop,phone}.png` (1440 × 900 and 390 × 844, @2×).
- [x] README, CHANGELOG 1.2.1, Physics page, Views page, HOW_TO_RUN's internet note.
- [x] Runnable copy refreshed (HOW_TO_RUN's rsync, gas-decoherence only; the Quantum Eraser not touched): identical to this folder without tests. Last full suite: 126 pass, 0 fail, 1 blocked (P1-listed). Nothing pushed.

## Round 2 (brief of 16 November 2026: 3D, the three views at their best, entanglement layer, plots) — resume here
- Why 3D failed: three.js comes from unpkg through the importmap (the site's convention: double-slit-analytical, the only three.js app; double-slit-webgl uses raw WebGL). With unpkg unreachable (offline, content blocker, network) the dynamic import failed silently: the box stayed ticked, 2D stayed, the only trace was "Failed to fetch dynamically imported module" in the console. With network, Chrome and WebKit both rendered (old pipeline). Fixed: WebGL probe, 15 s time limit, a message on the stage, the switch back to 2D (`setMode3d`, `fail3d` in main.js). Offline 3D needs a vendored three.js: a question for Ajit (against "no vendored libraries").
- [x] P1 3D rebuilt (`js/render/scene-3d.js`), fed by `storyState()` (`scene3dData` in main.js): packet surface from ψ (height |ψ|, crests in colour), wake on the floor, gratings, screen plate with clicks + count skyline, gas atoms, striking atom + record packets, the two paths, γ ribbon, Pilot-Wave particle/cloud/twin/batch, Many-Worlds branch layers (latest collision), Orthodox collapse, screen-branch bars. Shots: Auto (director), Wide, Side, Top, Follow, G2, Screen; drag → free. 2D/3D switch on the stage. No bloom pass (75 fps in Chrome).
- [x] P2 views: colour modes (crests, phase as hue, interference over G2 openings), Orthodox collapse contracting to the click, fading wakes of the last 4 molecules, story animates molecules entering the central 70 %; Pilot-Wave velocity arrows and whole paths (2D and 3D); Many-Worlds stopped branch at G2, branch layers in 3D, Branching panel (growing bands + entropy account) leading, broom tree behind "Record tree".
- [x] P3 under the hood (`js/render/hood.js`, `js/physics/fields.js`; ρ worker streams a 128-point window): joint state, ρ(x,x′), γ gauge + V₀γ, Wigner (option). Collision lab title names its 1-D model.
- [x] P4 plots: hover readouts, current value, grid, per-view defaults, new `decay` (γ after k collisions vs ⟨η⟩ᵏ) and `entropy`; 2003 data grey squares.
- [x] Checks: `tests/fields.mjs` P12-parts/-velocity/-qpot/-wigner; `tests/browser-round2.cjs` P12-3d-story/-3d-fallback/-3d-fps/-mw-panel/-hood/-plots/-3d-render. Replaced P8-d-sheets→P12-3d-story, P10-d-live→P12-mw-panel; adapted P11-stage (MW part) and browser-ui (opens Record tree). `./init.sh test gas-decoherence`: 122 pass, 0 fail, 1 blocked (P1-listed).
- [x] Independent NumPy check (subagent, from formulas, `~/qontic-dev/notes/r2check/check.py`): velocity, Q, opening parts, ρ evolution, Wigner all agree to machine/float32 precision.
- [x] Finding (engine, not changed): the 768-point grid carries much power near Nyquist after G2 and ~1 % of a late wave wraps the periodic box; a quantile then moves with the edge flux (~0.02 µm at the screen for a strongly kicked molecule). Written on the Physics page (limits) and README.
- [x] Render mode deterministic again: past wakes in Orthodox only up to the first collision (worker-timing independent); the 3D camera steps with the simulation in render mode.
- [x] README, CHANGELOG 1.2.0, Physics page sections (colour, 3D, cause, hood, growing branches, grid limits), Views page.
- [x] Cold-viewer rounds 2.1–2.4 (four, the brief's limit) in `AUDIENCE.md`, each followed by its answers; every round described all six runs correctly. Round 2.4's list was answered but not re-viewed; what stays open is listed at its end (undefined words for S, 13 s per molecule, 57 % vs measured 39 %, soft-vs-hard purity in the lab, straight-looking Pilot paths on the compressed stage, detector filters of this run only).
- [x] `./init.sh test gas-decoherence`: 122 pass, 0 fail, 1 blocked (P1-listed), after round 4's answers.
- [x] Media: `media/gas-decoherence-{orthodox,pilot,mw}{,-3d}-{desktop,phone}.png` (1440×900 and 390×844, @2×). Clips `media/gas-decoherence-{view}-30s.mp4` (2D, re-rendered) and `-3d-30s.mp4` (new): render mode, 1920×1080, 60 fps, seed 1, earlier molecules on. Older media from the 1.0 3D (`gas-decoherence-3d.*`, `-surface-counts.png`, `-flow-3d.png`) show the retired 3D; not deleted (outside the app folder: Ajit's call).
- [x] Runnable copy refreshed (rsync from HOW_TO_RUN), checked in Chrome and WebKit: 3D in every view, no console errors.
- [x] Ajit's answer ("keep what works best"): three.js 0.160.0 vendored in `js/vendor/three/` (npm tarball, registry sha512 checked; the min build byte-identical to unpkg's; OrbitControls and RoomEnvironment unchanged; MIT LICENSE and a README with the checksums); the importmap points there. With every external host blocked, 3D runs in all views at 75 fps without errors. The fallback message now covers missing vendored files; P12-3d-fallback blocks `vendor/three/` instead of unpkg. HOW_TO_RUN's internet note updated. Quantum Eraser still loads three.js from unpkg (not touched).


Task: make the app the clearest simulation of collisional decoherence (brief of 16 November 2026, Ajit). Working copy: `QOntic_GitHub_Ready/apps/comparative/gas-decoherence/` (git, tests, Python reference); the Interactive Lab copy is a packaged derivative.

## Done
- [x] Cold pass round 0 written in `AUDIENCE.md`.
- [x] `js/physics/story.js`: one molecule's complex wave at 160 planes, collision records (η, Δx, kick bin), exact Pilot-Wave track, 120 possible positions, vacuum twin, Many-Worlds siblings; `teachingScale` (scaled model, same Talbot ratio).
- [x] `js/physics/branching.js`: Many-Worlds records in quarter-flights, G2, screen; entropy by enumeration.
- [x] `js/render/story-stage.js`: packet with crests, wake, oven, gratings, striking atom, two paths, record packets, γ strip, Pilot-Wave cloud/twin/batch, Orthodox grey mixture + collapse, Many-Worlds siblings + screen flash.
- [x] `js/render/sunburst.js`, `js/render/ladder.js` (pressure ladder, real-size card); `renderScreens` in `js/render/detector.js` (earlier molecules, pair, sorted).
- [x] `main.js`: story flow (one molecule at a time, slow motion, skip-and-record), captions + status line, prefill workers, twin/dx per event, gas ∝ p/T with v_T/v, sort button, render-mode status text and `earlier` prefill.
- [x] Gold removed (palette, tree, kick record, histogram, cloud arrows, 3D bars).
- [x] Physics page section "What the stage draws"; Views page; README; CHANGELOG 1.1.0.
- [x] `tests/story.mjs` P11-* (10 checks) and `tests/browser-story.cjs` P11-stage, registered in `checks.json`.
- [x] Independent NumPy physics check (all formulas agree; kick ratio corrected to 30–50×; teaching scale exact only in the paraxial model).

## Done since (16 November)
- [x] Cold-viewer rounds 1–4 recorded in `AUDIENCE.md`, with the changes after each (trio of screens, legend, Reset, captions, counts, units).
- [x] Full `./init.sh test gas-decoherence`: 110 pass, 0 fail, 1 blocked (P1-listed, unchanged) after round 4.
- [x] Media in `QOntic_GitHub_Ready/media/`: `gas-decoherence-{orthodox,pilot,mw}-{desktop,phone}.png` (1440×900, 390×844) and `gas-decoherence-{orthodox,pilot,mw}-30s.mp4` (render mode, 1920×1080, 60 fps, 30 s, earlier molecules on the screen).
- [x] 60 fps at 1440×900 in each view (P11-stage, P7-gas-fps).
- [x] Runnable copy refreshed (gas-decoherence only).

## Done after round 4 (1.1.1)
- [x] The open first-minute questions answered on the screen (see the last section of `AUDIENCE.md`): units over the three screens, the off-view clicks explained, "height ÷c", plain gas readout, a compact Many-Worlds panel (stage +30 px), the sort result on the button (measured on the earlier molecules), Pilot-Wave screen contrasts.

## Open (only if Ajit asks)
- [x] Round 5 (asked for by Ajit) recorded in `AUDIENCE.md`, with the changes after it (held sentences, sorted-group curves P11-sorted-curve, soft batch packets, Many-Worlds note, Temperature and Reset sentences).
- Still open: the tree's count of record branches stays (P10-live); the Advanced tab and collision lab keep their jargon; the model's no-gas 57 % against the measured 39 % is explained only on the Physics page.

## Decisions to review (for Ajit)
- Screen prefilled with 20,000 earlier molecules (same seed and settings, molecule numbers from 10⁶), drawn dimmer and kept out of the record, so existing record-based checks stay valid.
- Teaching scale = scaled model with the real Talbot ratio (exact in the paraxial model only); Lab scale relabels it.
- Molecules stopped by G2 (no click) are recorded without animation; a molecule whose path leaves the window lands together with the next one shown, and the sentence says so; every click on the screen belongs to a molecule that was shown or announced.
- Slow motion slows the molecule and the gas, not the run clock (checks P3-ghost).
- Many-Worlds: quarter-flight records (≤ 1 collision per quarter per record), five equal-probability kick bins; entropy instead of a count, the old (4K)^N tree kept beside it (checked by P10-live).
- The line over the three screens is DOM text (it counts as page words, not as a stage label, keeping the label budget at 10 during a collision); render mode draws it on the detector canvas. The stage's top margin is 40 px.
- Temperature sits in an always-visible gas block under the tabs (the Core tab's seven controls are pinned by P3-shell).
- G2 stops 64 % in the engine (soft-edged mask, |T|²), not the geometric 61 %.
