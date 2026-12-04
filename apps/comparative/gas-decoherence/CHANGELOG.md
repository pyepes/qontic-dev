# Changelog

## 2.0.0 — 2026-11-30

Port to qontic-dev and cut to Parts 1 and 2 of the Q-Ontic App Standard, after Pablo Yepes's review of 30 Nov 2026 and two further review rounds the same day. The physics engine is unchanged: the numbers the 1.3.0 page showed are pinned by `tests/recorded-numbers.test.mjs` (V₀ 56.5 %, V 30.5 % at 0.5 × 10⁻⁶ mbar methane, p₀ 0.81 × 10⁻⁶ mbar); the one addition is a readout (the branching entropy split, below).

**Template (Part 2).**
- Shared levels (Basic, Standard, Expert): Basic shows four controls, pressure, gas, Send and "Sort clicks by gas record"; model parameters are in Advanced (Standard, the apparatus at Expert), appearance in Display. Restore default settings (also forgets the level and the panel sizes), keyboard shortcuts, `js/release.js` with the version.
- Tabs Simulation / Physics / Rationale / Quiz. The Physics text moved from `theory.html` into the page: a Standard summary of about 1,700 words (the experiment, the gratings, every exaggeration with its factor, collisions and records, the fraction of collisions that wash the fringes out, the three views) and the full 1.3.0 derivations at Expert. Readouts, things to try, worked examples and the glossary moved to `NOTES.md`. The Rationale tab replaces Views ("What the experiment decides"). The Quiz tab (shared quiz module) replaces the walk-through on the stage: the same six predictions with pictures drawn from the model.
- The share link carries the model (pressure, gas, temperature, rate model, apparatus), the seed, the scale, the level and the view; a link opens at the level that shows its settings, and values out of range are clamped.
- Light and dark themes, canvas included: one palette (`js/render/palette.js`) maps every colour of the stage, the screen, the plots and Under the hood; wave crests stay deep teal in the light theme; every cached layer is redrawn on a theme switch. The 3D view has a light background, floor and grid in the light theme, with dark ink for the particle, trails and labels; the wave's colour map and the screen plate keep their colours.
- Tests are `tests/*.test.mjs` under plain `node`; the Python reference is in `tests/reference/`. New: `hornberger2003.test.mjs` (independent checks against PRL 90, 160401), `recorded-numbers.test.mjs`, `gas-noun.test.mjs`, the entropy split in `story.test.mjs`.

**Cut, because the standard forbids them or Pablo asked.** The 20,000 earlier molecules drawn on the screen and the three side-by-side screens (separate random draws, not molecules of the run); the pressure ladder (the visibility plot shows the same); Custom number, Next molecule, Clear the screen, More labels, the magnified window; the opening caption, the About card, the walk-through card, the "?" buttons, the 2D/3D and camera buttons on the stage. The sentence line, the gas line, the model row and the legend moved to the column right of the stage. `back-home.js` is no longer loaded (it sent a request to an analytics site).

**Physics and wording.**
- Orthodox is "the standard formalism" (no "only the wave is real", no collapse "nowhere else"); Pilot Wave names the conditional wave; Many Worlds the joint wave of molecule and gas. No hyphenated view names.
- "gas molecule" for CH₄, N₂, H₂, D₂ and "gas atom" for He, Ne, Ar, Kr, Xe (`js/gas-noun.js`); "gas particle" where the gas is not known.
- "fringes" and "fringe visibility V" everywhere a student reads ("fringes (stripes)" once, after the first click); Under the hood, the Branching panel and the bottom panel renamed with their academic names; "bright" and "white" replaced where the meaning flips in the light theme.
- One format for a visibility on the page (V₀ = 57 % everywhere).
- The Physics tab gives the fraction of collisions that wash the fringes out (0.86 at 0.5 × 10⁻⁶ mbar methane); quiz answers 2 and 3 no longer say a molecule keeps its fringes only if nothing struck it.
- Many Worlds: "branching entropy", split into the gas records (the decoherence) and G2 plus the screen (present without gas as well).
- Pilot Wave: the twin screen says the twin is the same molecule from the same start without collisions, and why there are fewer of them.
- All formulas a student reads are typeset by KaTeX, in the quiz and the Under the hood captions too.

**Fixed.** The level settings snapped the default mass 840.77 u to the slider's 840 u (V₀ showed 56 %); Under the hood threw an error at Expert; text overlaps in the right column and the Core panel; the quiz picture's background; Send is styled as the primary button.
- **3D is findable:** a "2D | 3D" switch is the first item of Display at every level and sits in Core from Standard (it replaces the "3D view" checkbox); while three.js loads it shows "3D loading…", pressed and disabled, instead of unticking itself.
- **Skipped animation:** the control and the text say "skip the animation" (no "fast-forward"); the first such Send says in the status line that these clicks are molecules of this run computed without drawing each flight, not a separate sample.
- Slider values and the Pilot Wave screen headings fit a narrow control panel or right column; `NOTES.md` and `README.md` no longer describe removed controls; the unused `js/theory.js` is deleted.

## 1.3.0 — 2026-11-30

Round 7 (stage gas-refresh): what the later apps have and this one lacked. The stage, the screens, Under the hood, the plots' content and the physics are unchanged.
- **Walk-through:** six steps (Display → Walk-through, or About this app), each with a one-click prediction: no gas, some gas, four times the gas, sorting by the gas record, Pilot-Wave, Many-Worlds.
- **Opening:** the two-line caption on the stage is now the shared opening pattern; it fades at the first event (the first collision or click), never on a timer. "About this app" under Display opens the overview card; nothing covers the stage on a first visit.
- **"?" help** on every control and on the stage's words a first-year student has not met (Talbot ratio, γ): one sentence, one formula and a link to the Physics page. In the Core tab the "?" sits inside the label, so Core keeps its seven controls.
- **Model against measurement**, under the screens: no gas, model 57 % against 39 % measured in 2003, because the experiment saw the stripes through G3's mask (its "?" explains).
- **Softened kicks:** at the first collision the status line says the kick is drawn 30–50 times softer than a real one, and why.
- **Cross-app rules:** "Clear the screen" (beside Temperature) as in the other apps; the "now" ring of the plots and the current pressure's contrast in the predicted screens are gold.
- **Fixed:** the title of the shared header no longer spills out of its box (the shell's update of 19 Nov; check P13-text passes again). Review round 1 (in this session): the opening caption gives way to any action; select rows keep their width beside their "?".

## 1.2.1 — 2026-11-17

The third round: no text is cut or hidden at any size, panels no longer squeeze the stage, three bugs fixed, and the picture shows the physics it claims. The engine is unchanged.

- **Text and layout.** The sentences under the stage are never clamped: the box holds three to five whole lines (by width), the long sentences are rewritten one idea each, and a caption that would not fit is shown as whole sentences in turn; "the oven sent N more" is said once, on its own. The screens heading, the 3D caption (one line) and the plot picker use short variants that fit. Under the hood takes the screens' column on a wide page (the stage keeps its width) and opens under the stage on a phone. The stage keeps at least 55 % of the workspace. The Many-Worlds panel has one bar of toggles, one count with its resolution and the rest under "What the numbers mean"; the record tree's labels sit in a key, not on the branches. Plot legends wrap instead of ending in "…", the y title has its own line, cards wrap into rows. On a phone the 3D camera bar sits under the picture. New check `tests/browser-text.cjs` (P13-text) over four sizes, three views, 2D and 3D and every panel and control tab.
- **Bugs.** The Physics tab rendered "could not be loaded: undefined" without jsDelivr: KaTeX 0.16.9 is now kept with the app (`js/vendor/katex/`, checksum-verified, MIT), the page always renders, and without KaTeX it shows the TeX source and the reason. The footer takes its version and date from `APP_VERSION` and `RELEASE_DATE`. Every app file is loaded with `?v=APP_VERSION` (the site's convention; `tests/versions.mjs --write` sets them), so a returning visitor never mixes cached old CSS or modules with new ones.
- **The 2D wave.** One smooth packet with a soft front and back; each plane's display scale is its peak smoothed along the flight (no vertical bands); this molecule's carpet fades in behind it without seams, and only the last two molecules' carpets stay, faint; a kick no longer leaves a dark column in the packet.
- **Pilot-Wave.** Guidance arrows show what the wave adds to free flight: the sideways velocity beyond the straight ray from the G1 slit (kinked by the kicks), exaggerated by the factor the stage states. A magnified window on the last part of the flight shows the whole paths bending into the bright fringes. The particle's path has a dark halo above the two coloured path lines. In 3D the particle is a bead on a pin, held just above the wave, with a short trail.
- **3D.** The screen plate glows with the clicks' smoothed density, so the stripes read from every shot. The G2 shot waits for the molecule at G2. The γ ribbon carries its value at its end. The camera stays above the floor and on the beam's side of the plate.
- **Many-Worlds.** Growing branches: each molecule a ring of the same thickness, the newest outside, each the followed branch of the one before scaled up to the whole circle. H is given with its resolution (16 screen bins, 5 kick bins).
- **Under the hood.** ρ(x, x′) at the latest collision's plane, just before and just after it, side by side with the path ridges marked; the live ρ below; the γ gauge shows only collisions that have happened; plain axis words.
- **Words.** "recoils alike: 0.05" is now "the two recoils overlap 5 %"; "N 841" is "841 clicks"; the tree's arccos R₁ moved under "What the numbers mean"; a struck molecule that greys in the phase or interference colouring is explained in one sentence.
- **Pace.** The first molecule of a run flies slowly (about 12 s from G1 to the screen); the ones after it about 2.4 times faster, slowed only at G2 and at their collisions (`js/ui/pace.js`): 7 landings in a 60 s run instead of 4.
- **After two cold viewers** (`AUDIENCE.md` 3.1, 3.2): γ is named in the 3D caption with its value; 3D labels keep one readable size and are drawn only where they fit; the magnified window sits away from the particle's trail, magnifies at least ×2.5 and says "paths bend into bright stripes"; a new story event replaces an earlier event's sentences at once; the hood hides its before/after pair until a collision; the Branching tab reads "Branching (Many-Worlds)" outside Many-Worlds; a full record's sentence says that molecule adds no stripes while those no atom struck still do.
- **Render mode** stays repeatable: the wake's fade is written into the image on the CPU.
- **Tests replaced.** `browser-ui.cjs`: the resolved-histories line is read under "What the numbers mean". `story.mjs` P11-pace: runs the app's own pace function for first and later molecules (same 2 px per frame limit). New: P13-text, P13-versions, P13-physics-offline, P13-cache.

## 1.2.0 — 2026-11-16

The second round: 3D that works and tells the same story, the three views at their best, decoherence shown as entanglement, and publication-quality plots. The engine is unchanged.

- **Why 3D failed, and the fix.** three.js comes from a public CDN through the importmap (the site's convention). Where the CDN cannot be reached (offline, a content blocker, a network that blocks it) the import failed silently: the box stayed ticked, the 2D stage stayed, and only the console said "Failed to fetch dynamically imported module". three.js 0.160.0 is now kept with the app (`js/vendor/three/`, byte-identical to the npm package and to what the CDN served), so 3D no longer needs the network; the page also checks WebGL, loads three.js with a time limit, says on the stage why 3D is unavailable, and returns to 2D.
- **3D from the story** (`js/render/scene-3d.js`): the same state as the 2D stage, so one seed gives the same molecule, collisions and clicks; the wave as a surface of height |ψ| with its crests or phase, the floor showing where it has been, gratings, the screen filling with clicks under a skyline of counts, gas atoms, the striking atom and its record packets, the γ ribbon; Pilot-Wave particle, cloud, path and twin; Many-Worlds branch layers; Orthodox collapse. Camera shots (Auto director, Wide, Side, Top, Follow, G2, Screen) and free orbit. A 2D/3D switch on the stage. No bloom pass; render mode deterministic in 3D (the camera steps with the simulation).
- **Orthodox**: colour modes for the wave (crests, phase as hue, interference over the G2 openings: white constructive, violet destructive); the collapse contracts the wave to the click while the rest vanishes.
- **Pilot-Wave**: velocity arrows of the guidance field and the whole paths of the possible positions (Display), bunching in the bright fringes after G2.
- **Many-Worlds**: at G2 the branch the bars stopped stays behind with its weight; the bottom panel leads with the growing branches (each molecule a band of records drawn inside the followed branch of the one before) and the entropy account (H, 2^H, the followed branch's weight, allowed branches, a count only with its resolution); the broom tree is one click away.
- **Under the hood** (stage button): the joint state Ψ(x, q) at the last collision, ρ(x, x′) after the trace over the gas losing its off-diagonal ridges at each collision, γ and the stripe contrast V₀γ, the Wigner function for experts (`js/physics/fields.js`, `js/render/hood.js`; the ρ worker streams a window of ρ).
- **The stage between molecules** keeps the last four molecules' wakes, fading; the story animates molecules entering the central 70 % of the window (the others are recorded and land with the next, as before).
- **Plots**: hover readouts, the current value ringed, a faint grid, one legend column on narrow cards, default sets per view; new plots of γ after k collisions (with ⟨η⟩ᵏ) and of the branching entropy written. The 2003 data are grey squares (pink means path B).
- **Text**: the legend at 12 px; the Physics page's new sections (colouring, the 3D stage, the cause in Pilot-Wave, under the hood, the growing branches, the grid's limits) and the Views page.
- **Tests**: `tests/fields.mjs` (P12-parts, -velocity, -qpot, -wigner) and `tests/browser-round2.cjs` (P12-3d-story, -3d-fallback, -3d-fps, -mw-panel, -hood, -plots, -3d-render). Replaced: P8-d-sheets → P12-3d-story, P10-d-live → P12-mw-panel; adapted: the Many-Worlds part of P11-stage, and browser-ui opens "Record tree" before the tree's modes. An independent NumPy check of the new fields agrees to machine precision.

## 1.1.1 — 2026-11-16

Answers to the first-minute questions left after the fourth cold-viewer round.

- A line over the three screens gives their units: "gas pressure (10⁻⁶ mbar) · stripe contrast" (and, sorted, what the four groups are). The stage's top margin grows by 12 px to hold it.
- The scale label says "height ÷2.1" instead of "x÷2.1"; the gas readout says "kicks 30–50× softer than real", with the interaction level in its tooltip.
- The landing sentence explains the extra clicks: molecules sent just before the one shown, whose paths ran too near the edge of the drawn window to follow.
- The sort button states the result before any click: "Sort by gas record → stripes 54 %", the stripe contrast of the four record groups measured on the screen's earlier molecules (first harmonic, click-weighted mean); it pulses once with the hint sentence. The sorted sentence gives both numbers ("54 % on average, against 31 % all together") instead of "full stripes".
- Pilot-Wave: the two screens carry their contrasts ("no gas (twins) · 57 %", "with gas · 30 %") under a line saying they are the same molecules without and with the kicks.
- After the fifth cold-viewer round: sentences that must be read (the opening, the earlier molecules on the screen) stay up for 4 and 6 s on the run clock, the others wait; the opening says what C₇₀ is and the G2 sentence why stripes form; Reset says how many clicks it cleared; a Temperature change says why the stripes change (n = p/k_BT); the sort button is disabled without gas; each sorted group shows, dashed, the no-gas pattern shifted by its quarter period (`tests/story.mjs` P11-sorted-curve); a batch draws each molecule as a soft packet instead of a thin line; the Many-Worlds note no longer gives a second, different count of branches (2ᴴ), and the sunburst sits beside its note so nothing is cut off; the Views page says why the stage's five kick bins and the tree's four record classes differ.
- Many-Worlds: the tree's count fits on one line, the panel opens at 0.46 of the workspace (the stage gains 30 px at 1440 × 900), the sunburst note is shorter and no longer cut off, and the tree's foot says what the tree on the left shows.

## 1.1.0 — 2026-11-16

The stage rebuilt around one molecule at a time, drawn from its computed wave, so that the experiment reads in 30 seconds. The engine is unchanged.

- **Story stage** (`js/physics/story.js`, `js/render/story-stage.js`): the molecule leaves an oven, enters one G1 slit as a narrow wave and travels as a packet with moving crests (a scaled model of period 300 nm with the real Talbot ratio, identical paraxial pattern); slow motion near G1, G2, the screen and its collisions; a stopped or out-of-window molecule is recorded at once and the next one shown.
- **Collisions you see**: the striking atom arrives at the computed time and place, crosses the two paths that make one stripe and leaves as two packets whose overlap is the computed η; a strip under the stage marks the collisions and γ.
- **Each view draws what it takes to be real**: Orthodox greys to the reduced density and collapses only at the screen; Pilot-Wave shows the particle, its possible positions inside the packet and its vacuum twin, with the twins' screen beside the real one; Many-Worlds fans into five kicked branches and grows a sunburst of this molecule's records with the entropy H and 2^H (`js/physics/branching.js`).
- **Screen**: 20,000 earlier molecules (same seed and settings, workers, apart from the record) so the stripes show at once; theory with and without gas; "Sort clicks by gas record" (the eraser for the gas).
- **Gas block**: Temperature as a main control, the pressure ladder, collisions per molecule, the real sizes and speeds. Gas atoms ∝ p/k_BT with speeds in the true ratio v_T/v.
- **One colour, one meaning**: gold removed everywhere (stage, screen, tree, plots, 3D); amber is the gas and its records.
- **Status line** under the stage: what the view takes to be real, and one sentence per event linked to the Physics page.
- **Physics page**: new section "What the stage draws"; Views page rewritten.
- **Tests**: `tests/story.mjs` (P11-track, -cloud, -records, -siblings, -teach, -branching, -pace, -gas, -sorted, -prefill) and `tests/browser-story.cjs` (P11-stage).

## 1.0.0 — 2026-11-10

First release as a static Q-Ontic app, ported from the earlier stand-alone Python simulation, with the layout of the quantum-eraser app.

- **Runtime.** The Python engine `qontic_gas` is ported to JavaScript (`js/physics/`); there is no server and no Python in the browser. Large runs go through a module Web Worker. The Python package stays as the reference in `reference/decoherence/` and writes the test fixtures.
- **Data.** `data/collisionlab.json` is 2.8 MB instead of 9.0 MB (every third frame, current-density fields dropped, 4 significant figures).
- **Libraries.** No vendored libraries. The app itself needs no external library; the theory page loads KaTeX 0.16.9 from jsDelivr, as double-slit-analytical does.
- **One history per molecule.** Entry place, Pilot-Wave quantile, collisions and kicks, G2 pass and click come from counter-based random numbers, so a fixed seed gives the same clicks in every view and in the worker. Pilot-Wave positions are quantiles of the band-limited |ψ|², the exact integral of the 1D guidance law; `Flight` advances a molecule frame by frame with the same clicks.
- **Three views** that differ in what is drawn: Orthodox (reduced state, path coherence γ, collapse at the G3 plane), Pilot-Wave (guiding wave with the actual kicks, trajectory, no-gas path, ensemble), Many-Worlds (kick branches with computed centre lines, and a record tree in which the gas records are the environment).
- **Detector.** Teaching screen in the G3 plane on the stage's x axis, histogram with theory N∫P dx (bins integrated in closed form), and subsets with no collision and with at least one.
- **Plots.** Plot manager with nine plots, including the localisation rate Γ(Δx) and the 2003 Fig. 2 data. Click visibility projected on the predicted fringe phase (unbiased).
- **Collision lab** card (2D |Ψ|² with phase hue, reduced density matrix, γ, purity, entropy). The guided tour of the earlier version is not included.
- **Pilot-Wave particles.** Glowing dots with fading trails, coloured by the G2 opening crossed (or by start position, or by gas records); click a particle to select it; the molecule in view is chosen inside the window.
- **3D view** (Display → 3D view): the stage as a height field with physical materials, image-based lighting, tone mapping, MSAA and bloom on particles and detector flashes only; camera presets; Many-Worlds sheets opened by arccos|γ|. three.js 0.160 from the importmap, loaded on demand.
- **Video render mode** (`?renderer=video`, `window.__qonticRender`): fixed time steps and seeded random numbers, so a seed gives the same pixels; supersampled frames at any size (4K tested through ffmpeg); physical parameters and a record filled before frame 0 can be set; labels are drawn at regular weight in this mode, so that two pages give the same pixels on a busy machine.
- **Theory page.** `theory.html`, rewritten from the earlier theory page for this version.
- **Physics modules for the coming views.** `master.js` (density matrix ρ(x, x′, s) with the localisation term), `record-tree.js` and `render/fork-layout.js` (Many-Worlds fork tree), `guidance.js` (RK guidance used as a check), `quantile.js`.
- **Recording and replay.** Picture, video recording and replay files.
- **Many-Worlds branching view.** Many-Worlds opens the record tree by default, at half the workspace (0.46 since 1.1.1). Followed draws the last molecules' history as a stem with side branches at their true angles, each with a bush of its own next splits, growing a generation with every detection (the drawing recipe is shared with the quantum-eraser app, `js/render/fork-stem.js`). Global draws up to six levels. Molecules 1–4 (default 3).
- **Branch count.** The number of record branches so far, (K screen bins × 4 gas-record classes)^N, at the tree's resolution and labelled as such, with the note that the Born weights, not the count, give the probabilities.
- **Detection flash.** In Many-Worlds every screen bin is marked as a branch of its own for 2.5 s after a detection.
- **Tests.** Node tests against the Python fixtures, the master equation (positivity, F(Δx), p₀, Poisson histories), the fork tree, the real-time particles, χ² of the clicks and cross-view consistency; Playwright checks at five viewports, the shell, the gas frame rate, render determinism, a 4K clip and the 3D frame rate. The Many-Worlds stem and branch count: `tests/fork-tree.mjs` P10-stem and P10-count, and `tests/browser-tree.cjs` P10-live.
