---
name: "quantum-interpretation-views"
description: "Present Orthodox, Pilot-Wave and Many-Worlds (and optionally spontaneous collapse) accounts on one shared quantum model in Q-Ontic apps, with the wording and framing the project uses."
---

# Showing the interpretations

Q-Ontic is a physics project, not a philosophy project. The aim is to move teaching from "shut up and calculate" to "reflect, and calculate if needed". The site is open to every view of quantum mechanics, not only pilot-wave and many-worlds.

## 1. One model, several readings
- All views share the same wave, the same probabilities and the same recorded counts. Switching interpretation changes the display and the explanation, never the physics or the accumulated record.
- Follow the analytical double-slit app (`apps/comparative/double-slit-analytical/`, its `physics-content.js` Views text, and `mw-branching.js`).

## 2. What each view shows
**Orthodox**
- The wave and the sampled detections. No path between preparation and detection.
- A non-detection (e.g. not being ionised at an absorbing grating) is an outcome too; it updates the wave by the transmission t(x).
- The orthodox view does not give a picture of what happens. Do not present it as one of the "accounts" of what happens; present it as the standard formalism, which predicts outcomes.

**Pilot Wave**
- Particles with definite positions at all times, guided by dx/dt = (ħ/m)·Im(∂ψ/ψ). Initial positions are sampled from |ψ|². Trajectories are drawn, and detections are where they arrive.
- Absorption or removal is drawn with probability 1 − |t(x)|² at the particle's position, labelled as an effective rule, not a pilot-wave model of the absorber.
- In a mixture (incoherent source), each particle is guided by its own wave; say so when the displayed wave is a sum.
- Never say that data show particles "cannot be assigned a trajectory". That is a statement about the standard formalism, not something the data show.

**Many Worlds**
- The wave never collapses. Detection and ionisation entangle the system with its surroundings and the state branches. The record shown is one branch; |ψ|² gives the weights.
- Offer "Sample another branch" (redraw the whole record with the same weights) and, where useful, highlight the followed branch among all outcomes.

**Spontaneous collapse (optional fourth view, `sc`)**
- A distinct theory with different predictions (GRW, CSL; the macroscopicity measure of Nimmrichter and Hornberger). Experiments test and bound it. Never present it as just another interpretation.

## 3. Wording rules
- Use the labels Orthodox, Pilot Wave, Many Worlds.
- Each view gets a one-line caption on the canvas saying what the marks mean in that view, and one sentence in the verdict saying how that view reads the result.
- A Rationale section "What the experiment decides" says plainly that interpretations reproducing quantum predictions cannot be told apart by the experiment, and that collapse theories can.
- Draw on John Bell's writings where relevant (e.g. his complaint about not being taught pilot-wave theory, and his advice on teaching relativity Lorentz's way). Draw also on the physics-education consensus that teaching must give understanding, not only calculation.
- Avoid dated language such as "ether frame"; in relativity, "true rest frame" ("which Lorentz called the ether").
- Keep it neutral and short: what each view says happens, what it keeps, adds and owes. No ranking.

## 4. Checks
- Switching views mid-run must not reset counts, clocks or the record.
- Pilot-wave statistics must match the shared prediction (equivariance test; see `quantum-sim-physics`).
- Read every caption and verdict in each view against the screenshot of that view.
