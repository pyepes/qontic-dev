---
name: qontic-app-builder
description: Build, extend or port a Q-Ontic simulation app or guided notebook for the qontic-dev site so that it passes the Q-Ontic App Standard - slot, shared template, physics, interpretations, design, tests and review.
---

# Building a Q-Ontic app or notebook (contributors)

Repo: `qontic/qontic-dev`. Dev site: https://qontic.github.io/qontic-dev/. The production site is a separate repo and takes only apps Pablo Yepes has approved.

The target is the **Q-Ontic App Standard**: `standard.html` at the repo root (https://qontic.github.io/qontic-dev/standard.html). Read it before anything else. An app is done when every item passes, not when it runs.

Use together with `quantum-sim-physics` (engine and validation), `quantum-interpretation-views` (the views and their wording) and `qontic-app-standard` (the audit).

## 0. Before building anything
- **Check the freeze.** The standard may say no new apps start until the backlog passes. If so, tell the user and offer instead to bring one of their existing apps up to the standard, or to review someone else's app.
- **One app at a time.** If the user has another app in progress that does not yet pass, finish that one first.
- **Part 1 of the standard, in writing, first.** Draft the four answers (what a student learns that no existing app teaches; no overlap; module and its primary app; source paper or topic). Check `apps/` and the dev site for overlap yourself. If an existing app or draft covers the topic, propose extending it. The user sends the four answers to Pablo before code is written.
- Do not build several apps in one session. Quantity is not the goal; one app that passes is.

## 1. Before writing code
- Read the closest existing app. References:
  - `apps/comparative/double-slit-analytical/`: the model for interpretations, packets, Many-Worlds branching, Physics and Views text.
  - `apps/relativity/michelson-morley/`: a small, clean app on the shared template.
  - `apps/experiments/nanoparticle-interference/`: an experiment app with the exact wave, interpretations, and counts tied to simulated particles.
- Read `templates/qontic-app/README.md` and `shared/QONTIC_TEMPLATE.md`. Use the shared modules; never copy their markup or CSS, and never edit files in `shared/`. If the template lacks something, say so to the user; do not work around it with a private control panel.
- Settle the physics model, its parameters and its sources before any interface work (`quantum-sim-physics`). Build the independent reference calculation first.

## 2. Files
```
apps/<category>/<slug>/
  index.html        tabs: Simulation / Physics / Rationale
  app.json          id, title, type "app", category, module, topics, level, description, tags, interpretations, entry, status
  CHANGELOG.md      one entry per version, newest first: what changed and why
  css/<x>.css       scoped to a body class; copy from a sibling app, then trim
  js/release.js     export const APP_RELEASE = Object.freeze({ version, date })
  js/app.js         adapter: shell, controls, state, rendering
  js/<engine>.js    physics only, no DOM; importable from node
  tests/*.test.mjs  node tests, run with `node path/to/test.mjs`
```
- `"status": "draft"` always. Never set `published`; only Pablo does that.
- Bump `release.js` and the `?v=` query strings on every change.
- Do not commit build artifacts (`site-data.json`, `catalog.json`, `modules/*/`); CI writes them.
- The title names the physics, not the technology.

## 3. Shared template
- `mountQonticShell({ title, eyebrow, navigation: 'breadcrumbs', purpose, badge, version, homeHref })`.
- `<qontic-controls>`: Start/Stop, Reset, speed, Core / Advanced / Display tabs, appearance switch. Listen to `qontic:start|stop|reset|autorun|speed|tab|interpretation|level`.
- Interpretation ids are `cpn`, `pw`, `mw` (optional `sc`). Set the `interpretation` attribute to keep the label in sync.
- Core: only what is needed to run and understand the model. Advanced: model parameters. Display: appearance.
- Levels (Basic / Standard / Expert): `shared/qontic-levels.js`. Decide what each level shows; levels that differ only by a hidden tab are not levels.
- Restore default settings: `shared/qontic-defaults.js`.
- Quiz: `shared/qontic-quiz.js` in its own Quiz tab; never questions in Core; the still picture must not give the answer away.
- `mountQonticMedia` (screenshot, share link, expand, video) and `mountQonticShortcuts`.
- Theme the canvas too: read `document.body.classList.contains('qontic-light')`.

## 4. Design rules
- First screen: a large canvas and the minimum of controls. A student should see what the app is about at a glance.
- Setup details go in the Physics tab. Result plots go in a column to the right of the canvas, minimizable. Nothing is drawn over the canvas.
- Every count or hit in a panel is a particle simulated in the animation, not a separate random draw.
- Keep controls lean. A new control replaces an old one and goes in Advanced or Display.
- Visual effects come last and only if they show physics. Do not add a 3D view or effects to make an app look finished.
- One change per release, so each can be checked on the dev site.

## 5. Testing before every push
1. `node tests/*.test.mjs`: all physics checks pass, including at least one independent cross-check.
2. Serve the repo (`python3 -m http.server`), load the page in a headless browser, capture console and page errors, and take screenshots at 1440x1000 and 390x844, in each view and both themes, with a full run.
3. Look at the screenshots: overlapping labels, clipped text, empty panels.
4. Check that verdict text matches what the run showed. Proofread all text.
5. Run the `qontic-app-standard` audit and give the user the report. To go on the dev site the app must pass Parts 1 and 2. Do not hide failures.

## 6. Notebooks
A notebook is a guided, multi-section page: text, a demonstration per section, questions. Sections 0, 4, 5 and 7 of this skill apply unchanged. What differs:

- **Template.** Read `templates/qontic-notebook/README.md` and copy `templates/qontic-notebook/index.html` to start. References: `notebooks/double-slit` and `notebooks/bell-atom`. Load `shared/qontic-shell.css`, then `shared/qontic-notebook.css`, and call `mountQonticNotebook({ title, eyebrow, purpose, version })` from `shared/qontic-notebook.js`. It supplies the header, breadcrumbs, footer, sticky section bar, light/dark switch and the questions. Do not write your own header, tab bar, theme or brand name.
- **Files.** `notebooks/<slug>/` with `index.html`, `app.json` (`"type": "notebook"`, `"status": "draft"`), the engine in its own JS file with no DOM, and `tests/`. No external scripts or fonts.
- **Page structure.** `<main class="shell">`, a `header` with eyebrow and `h1`, `.qn-intro` with a lead and "You will need", then one `section.section[id][data-nav-label]` per idea.
- **Section contract.** Title and one-line purpose; plain explanation; "What to notice"; the demonstration (`.section-body` with `.canvas-card` and `.controls`); optional `.challenges`; math and caveats in a collapsed `details.derivation`; optional `.quiz` that needs the idea, not the wording.
- **Two reading depths.** Mark text `.qn-brief` or `.qn-full`. Brief is the default and must stand alone: section heads, a two-to-three-sentence summary, "What to notice", the demonstration, challenges and questions. Full adds the explanations and the math. If the Brief text of a section runs past a short paragraph, it is too long.
- **Use the template's components** (`.prose`, `.formula`, `.notice`, `.controls`, `.readout`, `.challenges`, `.quiz`, `.cards`, `.references`). If a design needs something they lack (guided experiments, a comparison hold, data export), build it once as a proposal for the shared template and tell the user; do not ship a private version inside one notebook.
- **One engine per notebook.** Every demonstration in the notebook calls the same engine module, and the tests cover that module.
- **Wording.** Orthodox, Pilot Wave, Many Worlds; not "Bohmian" or "Copenhagen" in headings and labels (`quantum-interpretation-views`). Where a view has nothing to say (a stationary state, no measurement), leave it out and say why.
- **Many Worlds minimum.** A full Many-Worlds view is hard in a notebook and is not required. The minimum is to count the branches: for each measurement shown, say how many branches it produces (one per distinguishable detector outcome, so the count depends on the detector resolution; say so) and give the weight |c|^2 of each. Do not present the count alone as a probability; the weights carry the probabilities. With no measurement (a stationary state, free evolution), say there is one branch.
- **Overlap.** A notebook that covers the topic of an existing app or notebook is not a new notebook. Fold its guided steps and questions into the existing one, and offer its engine as an independent cross-check test for the existing app.

### Porting an existing page to the template
1. Keep the engine and the teaching text; discard the page's own header, navigation, theme and layout code.
2. Move the engine to its own file and write the tests before touching the layout, so you can prove the physics did not change in the port. Record a few numbers from the original page and require the ported page to reproduce them.
3. Rebuild the page section by section on the template. Do not wrap the old page inside the new shell.
4. Split the text into Brief and Full.
5. Compare old and new side by side in screenshots at both sizes, then run the audit.

## 7. Hand-off
- Push to the dev site only as `draft`, and only after the audit report has been shown to the user.
- Tell the user plainly: what the model is, what it was checked against, what is approximate, every assumption not in the source paper, and which standard items still fail.
- Publication needs a physics review by a person other than the author, a student-panel review, and Pablo's approval. An AI check replaces none of these. Say so.
