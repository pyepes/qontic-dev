---
name: qontic-app-standard
description: Audit a Q-Ontic app (or a plan for one) against the Q-Ontic App Standard and report pass/fail per item before it goes to the dev site or to production.
---

# Auditing an app against the Q-Ontic App Standard

The standard is the checklist every Q-Ontic app must pass. The current text is `standard.html` at the root of the `qontic/qontic-dev` repo (dev site: https://qontic.github.io/qontic-dev/standard.html). Read it first; if it differs from the list below, the page wins.

Use this skill when someone asks whether an app is ready, wants an app reviewed, proposes a new app, or is about to push an app to dev or ask for publication. To build or change an app, use `qontic-app-builder`, `quantum-sim-physics` and `quantum-interpretation-views`; this skill only judges.

## Rules
- Audit, do not fix, unless asked. Report first.
- Check each item against evidence: a file, a test run, a screenshot, a line of text. No evidence means "not checked", never "pass".
- Do not soften. An item passes or it fails. Say which failures block the gate.
- The author cannot be the physics reviewer. An AI audit does not count as the human physics review or as Pablo's approval; say so in the report.
- A new app proposal is audited on Part 1 only. If Part 1 fails, stop and say the app should not be built.
- While the freeze is in force, say so when asked to start a new app.

## Gates
| Gate | Where | Required |
| --- | --- | --- |
| Draft | Author's own folder | Nothing |
| Dev | qontic-dev, status `draft` | Parts 1 and 2 |
| Published | Production site | All six parts |

## The checklist

### 1. Earns its slot
- One sentence states what a student understands after this app that no existing Q-Ontic app teaches.
- No overlap with an existing app or draft (check `apps/` and the catalog). If it overlaps, it should extend that app.
- It belongs to a named module, and the module's primary app is stated.
- It rests on a named paper, a named experiment or a standard textbook topic.

### 2. Template
Details: `templates/qontic-app/README.md`, `shared/QONTIC_TEMPLATE.md`.
- Standard folder: `index.html`, `app.json`, `CHANGELOG.md`, `js/release.js`, the engine in its own file, `tests/`.
- Header, breadcrumbs and footer come from the shared shell (`mountQonticShell`). No copied markup or CSS.
- Controls are the shared `<qontic-controls>`: Start/Stop, Reset, speed, Core / Advanced / Display tabs.
- Core holds only what is needed to run and understand the model; model parameters in Advanced, appearance in Display.
- "Restore default settings" button from `shared/qontic-defaults.js`.
- Shared media toolbar (`mountQonticMedia`) and shortcuts (`mountQonticShortcuts`).
- Dark and light themes both work, canvas included.
- Top tabs are Simulation / Physics / Rationale.
- Levels (Basic / Standard / Expert) are required where an app has more controls than a first-time visitor can take in; elsewhere optional (mark "not applicable" with the reason). Where present: `shared/qontic-levels.js`, and `level-titles` tooltips on the level buttons.
- A quiz is required where the app has a result worth predicting before watching; elsewhere optional. Prediction questions sit in a Quiz tab built on `shared/qontic-quiz.js`, never in Core.
- Required in every app, without exception: the Restore button, automated tests, a changelog.
- `app.json` complete: title, category, module, topics, level, description, interpretations, status.
- The title names the physics, not the technology.
- The share link carries the parameters and the view.
- Every change bumps the version and adds a changelog entry.

### 3. Physics
- The wave function is computed from the model; nothing is drawn by hand to look right.
- Parameters come from the source paper, cited in the Physics tab.
- Every assumption not in the source is listed in the Physics tab.
- Any exaggeration of length or time is stated, with the factor.
- The engine has no interface code and runs from the command line.
- At least one independent cross-check passes as an automated test (analytic limit, second method or published number). Run the tests; do not trust a claim that they pass.
- Simulated counts agree with |psi|^2 within expected statistical fluctuations.
- Every count or hit in a panel is a particle from the animation, not a separate random draw.
- Verdict or summary text matches what the run showed.

### 4. Interpretations
- The app states which views it offers and why; a view with nothing to say is left out.
- Switching view changes what is drawn as real, never the predictions.
- Wording follows the project's interpretation guide; the orthodox view is not presented as a picture of what happens.
- Objects are labelled as what they are.
- The `interpretations` field in `app.json` matches the views offered.

### 5. Design
- First screen: a large canvas and the minimum of controls.
- Setup details in the Physics tab, not on the main view.
- Result plots in a column to the right of the canvas, minimizable; nothing drawn over the canvas.
- The layout uses most of the screen width.
- No overflow, clipped text or overlapping labels at 1440x1000 and 390x844, in each view and both themes. Take screenshots and look at them.
- A full run gives no console errors and no panel goes blank at the end.
- All text proofread.

### 6. Review and sign-off
- Physics reviewed by a person other than the author; record has name, date, what was checked.
- Student-panel review run; blocking items fixed.
- Review fixes go in one step per release, each checked on dev before the next.
- Any AI-made change to teaching content read as a diff by a person before acceptance.
- The app's notes are current: model choices, validation numbers, what remains approximate.
- Pablo Yepes gives explicit approval before status becomes `published`.

## Notebooks
The same six parts apply. In Part 2 read "template" as the notebook template (`templates/qontic-notebook/README.md`): header, section bar, themes and questions come from `mountQonticNotebook`; `app.json` has `"type": "notebook"`; sections follow the section contract; Brief and Full depths exist and Brief stands alone; no private header, tab bar, theme or brand name. The app-only items (the `<qontic-controls>` tabs, levels, media toolbar, Simulation / Physics / Rationale tabs) are marked "not applicable", not "fail".
In Part 4, a notebook need not have a full Many-Worlds view, but it fails unless it counts the branches: the number each measurement produces and the weight of each, or a statement that there is one branch when nothing is measured.

## How to audit
1. Identify the app folder and the gate being asked for (dev or published).
2. Read `standard.html`, the app's `app.json`, `index.html`, `CHANGELOG.md`, engine and tests.
3. Part 2: check files and imports directly (grep for the shared modules; look for copied shell markup or private control panels).
4. Part 3: run `node tests/*.test.mjs`; read the Physics tab against the source paper.
5. Part 5: serve the repo, load the page headless, capture console errors, screenshot at both sizes in each view and theme, and look.
6. Part 6: ask for the review record; do not infer it.

## Report format
- First line: the gate asked for and the verdict (passes / does not pass), with the count of failed items.
- Then one table per part: item, Pass / Fail / Not checked, evidence in a few words.
- Then the blocking failures as a short numbered list, most serious first.
- Last: what a human must still do (physics review, approval). No praise, no summary of what passed.
