# Gas Decoherence: notes (moved out of the Physics tab in 2.0.0)

These sections described the 1.3.0 interface for students (readouts, things to try, worked examples, glossary). Some refer to controls that 2.0.0 removed or moved behind a level; they are kept here for the next revision of the teaching text.

**The question.** One C₇₀ molecule at a time flies through three gratings and makes one click. After thousands of clicks the clicks form fringes, as if each molecule had gone through several slits at once and interfered with itself. Let a thin gas into the chamber, and the fringes fade. Why do single detections build fringes, and why does a gas remove them, even when almost every molecule still arrives?

This page explains what the simulation computes, in the order you meet it: **predict → run → observe → inspect → explain → change → compare**.

  
- **Predict.** Before you watch, guess: with no gas, will the clicks show fringes? With methane at 0.5 × 10⁻⁶ mbar (the default), how much contrast is left? (the experiment)
  
- **Run.** The experiment starts on opening: follow one molecule at a time (Start/Stop, Speed), then send 100, 1,000 or 10,000. (things to try)
  
- **Observe.** Watch the detector histogram fill and compare it with the theory curve; read the visibility of your clicks with its error bar in the plot “Fringe visibility vs gas pressure”. (visibility)
  
- **Inspect.** Follow one molecule in slow motion: its collisions, its kicked wave and path (Pilot Wave), its path coherence γ (Orthodox), its branches (Many Worlds). (collisions, records)
  
- **Explain.** Read why an unread record removes the fringes while every single molecule still lands somewhere. (the decoherence factor)
  
- **Change.** Gas, pressure, temperature, the rate model, speed, grating period, the kick length. (rate models)
  
- **Compare.** Put the molecules with no gas record next to those with one (Display: Detector, Three screens), and read the record tree. (records and branches)

**Contents**
The experiment2003 experimentthree gratingsG1G2G3 and the ion counterTalbot–Lau effectnumbers and scales
Hamiltonian and interactionthe whole Hamiltonianthe wave of one moleculehow many collisionsrate modelstemperaturelocalisation rate
Mathematics of decoherencekicks and recordsdecoherence factor of a fringevan der Waals ηrecords of one moleculecollision lab
Measurementmolecules and seedsvisibilitywhat each curve isreadouts
InterpretationsOrthodoxPilot WaveMany Worlds
Doing itthings to tryworked examplesquestionslimitsnumericsglossaryreferences

## The readouts

p₀ and p/p₀ (Advanced)the 1/e pressure in the chosen rate model, and complete collisions per flight; V/V₀ = e−p/p₀.
Kicks of the teaching modeln̄ = κ neff, where neff = p/p₀, reduced in the van der Waals model by its small overlap I₁ (see the decoherence factor).
Γtotthe total collision rate n σeff v with the Eq. 6 cross-section, per ms.
z ÷ N (under the stage)how much the beam axis is compressed on the stage relative to the transverse axis (about 30,000; the flight 2L/v = 3.76 ms at 117 m/s is shown in 14 s at speed 1×).
λth(gas)the thermal wavelength of the gas, where the localisation rate turns from Δx² to saturation.
γ (Orthodox, under the stage); γ and purity (Molecule panel)the two-path record model of the molecule in view.
Detector Nclicks in the counted screen, for all molecules or the chosen record class; after a parameter change the previous histogram stays as a labelled ghost until Reset.
Computed / illustrativecomputed: the carpet, the wave of the molecule in view, its reduced state, the Pilot Wave positions, γ and the record weights. Drawn for orientation and named in the captions (Display → Labels): the gas atoms crossing the beam, the scattered atom or wavelets at a collision, the source dot.

Count positions in a conditional 3D slice
Pause after G2. The mesh follows one incident packet and its sampled gas kicks. The positions beyond G2 use the transmitted state T₂ψ divided by its norm. The selected gold molecule can stop at the grating even when that transmitted component has nonzero weight. Each cyan bar counts equal probability ranks in a group of spatial cells. Its gold reference is N times their conditional probability. A window holding 46.6% of the probability should contain about 46,600 of 100,000 positions. The plotted total retains the probability outside the window. The counted screen samples a separate set of grating and collision histories.

Read the wavefront and one gas record
For a known kick q the molecular state becomes exp(iqx)ψ(x). Its density is continuous at impact. Its phase gradient changes by q and the dimensionless transverse velocity changes by 2Dq. In Pilot Wave the narrow colored edge shows that phase and arrows give the local direction. The conditional wave in the teaching model corresponds to the observed momentum-transfer record. The soft G2 mask transmits with probability |T₂(X)|².

For unobserved kicks average the outer products over q. The off-diagonal entry acquires E[exp(iq(x−x′))] = exp[−(x−x′)²/(8ℓ²)] for a Gaussian with standard deviation 1/(2ℓ). The same factor is the amplitude overlap of the two pointer densities shown in the Molecule panel, each with rms width ℓ. At a path separation 2ℓ the overlap is exp(−1/2) ≈ 0.607. After two independent such collisions it is exp(−1) ≈ 0.368. The pointer coordinate is an illustrative Gaussian realization of this kernel.

The in-flight kick tree groups q into its lower quarter, middle half and upper quarter. Given the recorded collision times, a central then an upper kick has probability 0.5 × 0.25 = 0.125. The separate landed-record tree groups detected molecules by collision count and screen bin. Its fork angle encodes fringe reduction. Different count records are orthogonal even at small pressure. The drawing of an incoming and outgoing atom marks the sampled interaction time and position. A real deflection estimated from ħ/bₐ can carry a molecule many detector windows away; the gentler teaching kick keeps conditional phase evolution visible.

## Things to try

- **No gas.** Set the gas to “No gas” and send 10,000 molecules. Fringes build up; the visibility of your clicks (plot “Fringe visibility vs gas pressure”) is about 0.57 on the screen.

- **Methane near p₀.** Methane at 0.80 × 10⁻⁶ mbar. Predict V/V₀ first (e−0.80/0.81 ≈ 0.37), then send 10,000 molecules. Set Display → Detector to “Three screens”: the molecules with no collision keep their fringes, those with at least one have lost them.

- **One molecule at a time.** Speed 0.5×. Watch a collision in each view: γ drops and the fringes downstream fade (Orthodox), the particle keeps its place while its guidance changes (Pilot Wave), the followed branch separates from the reduced state (Many Worlds).

- **Gentle collisions.** In Advanced → Apparatus and model set the kick length ℓ to 0.80 µm: the kicks cannot tell neighbouring slits apart, and the fringes survive at the same pressure.

- **A hot gas.** 600 K with the van der Waals model: fewer collisions at the same pressure, so more contrast is left.

- **Off resonance.** Grating period 1.10 µm, and add the plot “Talbot–Lau resonance” to see where you are on the curve.

- **The detector of 2003.** Add the plot “G3 mask scan”: the vacuum contrast is 39 %, and the gas lowers it by the same factor as the screen visibility.

- **The records.** In the Many Worlds view, switch the record tree to Global State and click a record class: the detector does not change.

- **The collision lab.** Compare “Hard” (γ falls to 0.004) with “One packet” (the same kick, no superposition, nothing to lose).

## Worked examples

**1. How many methane molecules does a C₇₀ meet?** At p = 0.81 × 10⁻⁶ mbar = 8.1 × 10⁻⁵ Pa and 300 K, n = p/kBT = 1.96 × 10¹⁶ m⁻³. With σeff = 98.3 nm² (Eq. 6), nσeff·2L = 1.96 × 10¹⁶ × 9.83 × 10⁻¹⁷ × 0.44 = 0.85 collisions per flight, so V/V₀ = e−0.85 = 0.43 by Eq. 6. The measured p₀ = 0.81 gives exactly one collision and e−1 = 0.37.

**2. Does one collision tell the paths apart?** The paths that make the fringe are up to ξ = λL/d = 4.06 pm × 0.22 m / 0.991 µm = 0.90 µm apart. The van der Waals momentum transfer resolves about bA ≈ 1.6 nm: three orders of magnitude finer. Only a collision within about a tenth of a per cent of the flight from G1 or from G3 (where the paths are less than a few nm apart) leaves coherence behind; averaged over the flight that is I ≈ 0.002.

**3. A hotter gas.** At 600 K and the same pressure n halves and σeff grows by 20.3 = 1.23: 2−0.7 = 0.62 times as many collisions. At the methane p₀: V/V₀ = e−0.62 = 0.54 instead of 0.37.

**4. Why κ = 1.16?** For Gaussian kicks with ℓ = 50 nm, I₁ = √(2π) × 0.05 × erf(0.90/0.141)/0.90 = 0.139. So R₁ = e−n̄(1−0.139), and e−1 needs n̄ = 1/0.861 = 1.162.

**5. How many clicks for a 5 % measurement?** σV ≈ √(2/N). With V ≈ 0.2 (methane near p₀), 5 % of V is 0.01, so N ≈ 2/0.01² = 20 000 clicks, about 56 000 molecules launched (36 % pass G2).

## Glossary

Coherencethe off-diagonal part of the density matrix, ρ(x, x′) with x ≠ x′: what makes interference possible.
Decoherenceloss of that coherence for a system because its environment holds a record that distinguishes the alternatives.
Decoherence function η(r)the factor by which one collision multiplies coherence between points a distance r apart.
Density matrix ρthe state of a system that may be entangled with something else or prepared at random; ρ = |ψ⟩⟨ψ| for a pure state.
Reduced density matrixρ of a part, obtained by summing (tracing) over the rest.
Purity Tr ρ²1 for a pure state, ½ for a two-level system with no coherence.
Entanglement entropy−Tr ρ log₂ ρ of the reduced state of one part of a pure joint state; 1 bit for a complete two-path record.
Fringe visibility V2|c₁|/c₀, the relative size of the first harmonic of the pattern.
p₀the pressure at which V/V₀ = 1/e: one complete collision per flight.
σeffeffective cross-section ⟨vrelσ⟩/v.
C₆strength of the van der Waals attraction −C₆/r⁶ between C₇₀ and a gas molecule.
Talbot length LTd²/λ, where a periodic wave re-images itself.
Thermal wavelength λthh/√(2π mg kBT): the scale below which one gas collision hardly tells two places apart.
Flight fraction sz/2L: 0 at G1, ½ at G2, 1 at G3.
Conditional wavethe wave of one particle with the other particles' positions put in: ψ(x) = Ψ(x, Y).
EquivariancePilot Wave positions distributed as |ψ|² stay so distributed.
Branch(Many Worlds) a term of the wave function that no longer interferes with the others because of a record.
Seedthe number that fixes all random numbers of a run.


---

# Audience notes (from AUDIENCE.md, 1.3.0)

## Gas Decoherence: what three viewers ask in the first minute

Three viewers: **S**, a first-year student with no quantum mechanics; **F**, a physicist who works on the foundations of quantum mechanics; **Y**, a viewer who arrived from a YouTube link and gives it 30 seconds. Each round lists the questions they asked and where they got lost, then what changed.

### Round 0 · 16 November 2026 · the build at revision 652abaf (my own cold pass)

Default load at 1440 × 900, each view watched for 30 s, then every control, tab and panel clicked (screenshots in `_scratch/cold0`, and `FINDINGS_2026-11-16.md` with `review_figures/fig5–14`).

**Y (30 s)**
- What am I looking at? A green cone and a blurred fan; nothing says "molecule", "wave", "grating" or "gas" in words a newcomer reads.
- Where is the thing that moves? The cone grows from the left like a spotlight; it does not look like something travelling.
- Why is the screen on the right empty? (N 0 after 15 s in Orthodox.)
- What were the yellow rings? (Orthodox collision marks.)
- Lost at: the yellow text "Conditional kick record · computing unread density".

**S (first minute)**
- What are we sending, and how big is it? What is G1, G2, G3?
- Is the wave the molecule, or is the molecule inside the wave?
- What are the tan dots? Are they moving? Why do they never hit anything?
- What does the pressure slider do? I moved it and the picture looked the same.
- Which dot belongs to which wave? (Pilot-Wave: four dots, one wave, a gold line.)
- Why does the gold line go through the middle of a grating bar and stop there?
- Where do the stripes come from? I never saw any.
- Lost at: Many-Worlds: "32 record branches", "57° = arccos R₁", "weight given times 0.500".

**F (first minute)**
- Which interaction is acting: the measured p₀, van der Waals, the Gaussian teaching kick, or the 1D potential of the collision lab? None is named on the stage.
- Why is the kick so soft (6.5 µrad) when a real collision gives ~300 µrad?
- What is the state of the molecule after a collision in Orthodox: the conditional wave or the reduced density? The stage says "conditional kick record".
- Pilot-Wave: how does a collision change a trajectory compared with what it would have done? (The vacuum path is off by default and only for one molecule.)
- Many-Worlds: what branches, with what weights? "2 × 10⁵²⁵ record branches" depends on the bin choice; there is no weight-respecting measure.
- What sets the time axis? z is compressed by 39,902 but the gas atoms move at a speed that is not stated.
- Temperature is on the Advanced tab and changes nothing visible.

**What the screen must answer by itself** (the plan for round 1)
1. A C₇₀ molecule leaves an oven, passes **one** G1 slit, and travels as a **packet with moving crests**, not a wall.
2. The screen shows **stripes from the first second** (computed clicks), and **denser gas gives fainter stripes** without touching a control.
3. Gas atoms are **visible particles** whose number follows n = p/k_BT and whose speed follows v_T, with the slow-down stated; one of them **strikes** the molecule at the computed collision time.
4. A strike **leaves a record**: the atom leaves as two packets, one per path, overlapping by γ.
5. Each view draws **what it takes to be real**: Orthodox the wave, greying to a mixture, collapsing at the screen; Pilot-Wave a particle inside the packet, its possible positions, and its vacuum twin; Many-Worlds kicked branches that fan out, and a branching structure with a weight-respecting count.
6. One plain sentence at each event, linked to the Physics page; the interaction level always named.
7. Gold removed; each colour means one thing.

### Round 1 · cold viewer (a fresh agent with only the running app), 60 s per view and about 40 clicks

**What it could say from the screen alone** (matches the physics): single C₇₀ molecules from an oven pass G1 and G2 and land on the G3 screen, one click each, and thousands of clicks make stripes; gas atoms (4.8× faster) hit a molecule about 0.72 times per flight; the atom flies off with a record of where the molecule was, and the kick shifts that molecule's stripe pattern; unread, the shifted patterns add up and wash out (57 % → 30 % → 1 %), and sorting clicks by record brings the stripes back. Orthodox: only the wave is real and it collapses only at the screen. Pilot-Wave: a wave plus a particle the wave guides; a kick bends the wave and the particle follows. Many-Worlds: only the wave, every collision splits it into Born-weighted branches.

**New first-minute questions and lost moments**
- S, Y: Why is the screen full before anything arrived? (7,000 earlier clicks appeared at t ≈ 4 s without a word; Reset refilled it.)
- S: What are the orange dots, the white vs orange clicks, the blue and pink lines, the grey bars at the screen? (No legend.)
- S: Why two paths if the molecule went through one slit?
- S: λ 46 nm on the stage, λ 4.1 pm on the left: which is it?
- S: What do "stripes 30 %", "overlap 0.05", the ladder's "0.5 / 1 / 2 / 3" mean? (No units, no scale.)
- S, Y: I pressed 1 or 10 in Orthodox and nothing happened.
- F: Many-Worlds says "Molecules 3" and "All 13 molecules" side by side; "1.0e+2 %" and "2^H" printed raw; the last line cut off.
- F: The sorted screen claims full stripes, but three of its four histograms are slivers.
- F: Display shows Pilot-Wave options in Orthodox.
- All: numbers on the left stayed stale after changing pressure or gas (0.72 collisions at 3 × 10⁻⁶ mbar).
- Physics page: "Before you press Run" (there is no Run button).

**What changed for round 2**: the earlier clicks are labelled on the screen and announced, and Reset empties the screen; a colour legend under the gas controls; the collision sentence names the two paths and says what the overlap means; the stage says "model λ" and the card says "real λ"; units on the ladder, "stripe contrast" for visibility; 1/10/100 in Orthodox and Many-Worlds draw each molecule's packet in flight and say so; the Many-Worlds note counts "since Reset"; each sorted histogram has its own scale; view-specific display options are hidden in other views; stale readouts fixed; Physics page wording.
Also: every molecule that reaches the screen is shown (one whose path leaves the window lands with the next one, and the sentence says "+1 molecule out of view"), so no click appears without its molecule; after a batch the run stops and says "Done. Press Start to follow one molecule at a time again."

### Round 2 · a new cold viewer, same brief

**What it could say from the screen alone**: the same correct account as round 1 (molecules one at a time through three gratings, gas atoms 4.8× faster striking 0.72 times per flight, the record of which of the two paths, the shifted patterns washing out, sorting by record or lowering the pressure bringing them back, what each view takes to be real), and now also the real sizes and speeds (44 cm, 10 µm window, 3.76 ms shown in 9 s, real λ 4.1 pm, the kick 30–50× softer than real).

**New first-minute questions and lost moments**
- Y, S: Where is the fade? Untouched, the contrast reads 30 % all minute; the only before/after cues are a small "no gas 57 %" and the ladder at the left.
- Y: What am I looking at? No sentence says it at the start.
- S: Reset stopped the run and emptied the screen; sorting after Reset showed four empty screens under "every group has full stripes".
- F: 0.139/ms × 3.76 ms = 0.52, but the readout says 0.72 kicks (κ not shown); p₀ without a unit; "λ_th".
- F: the Many-Worlds note is cut off; "Since Reset: 13 molecules" beside "0 molecules" in the tree.
- S: a dotted line runs from the atom across the whole stage into the screen; "gas atom with record" floats where no atom is; grey means both "mixture" and "stopped".
- S: "+1 molecule out of view" is not explained; 10,000 molecules gave 3,919 new clicks with no word why.
- F: the Physics page shows internal test names.

**What changed for round 3**: in Orthodox and Many-Worlds the screen column shows three computed screens side by side (no gas, the current pressure, a denser gas), each with its own clicks and contrast, the live clicks landing in the current one; an opening sentence saying what the stage shows; Reset keeps the run and the earlier molecules and clears this run's clicks; the readout shows κ and units; the Many-Worlds note is shorter and counts "molecules sent"; the striking atom's track is short and clipped to the stage; stopped molecules are drawn as a white cross, grey only for a mixture; the out-of-view and fast-forward sentences say why; no test names on the Physics page.

### Round 3 · a new cold viewer, same brief

**What it could say from the screen alone**: what is sent; that the gas makes the stripes fade (the three screens: no gas 57 %, 0.5 → 30 %, 2 → 5 %); the real sizes and speeds; what each view takes to be real (the line under the stage). The "record" and the "mixture" were understood by the physicist only; what brings the stripes back, only after pressing Sort.

**New first-minute questions and lost moments**
- S: "(+7 other molecules landed; their paths left the drawn window)": seven? (The rule for the molecule shown was strict: 30 % of the molecules that pass G2.)
- F: "This molecule: 6 of 6 records" next to "0.72 collisions per molecule".
- F: Many-Worlds panel: "45 molecules sent" beside "14 molecules" in the tree.
- S: sending 10 or 100: the story's sentences overwrote the batch's, and the thin teal lines were never explained; 1,000 floods the stage teal without a word.
- S: Xenon at pressure 0 does nothing.
- F: the plot says N = 0 while the screen shows 7,013 clicks.

**What changed for round 4**: a molecule is shown whenever its whole path stays in the window (62 % of those that pass G2), so few land out of view; the Many-Worlds note says "rings" and that a quiet quarter is a record too, and counts "molecules sent (… reached the screen)"; a batch's sentence stays while it flies and says what the teal lines and the teal cloud are; choosing a gas at pressure 0 says there are no atoms; the plot says "this run's clicks".

### Round 4 · a new cold viewer, same brief (the last round of four)

**What it could say from the screen alone** (its 60-second descriptions match the model in all three views): C₇₀ one at a time, oven → G1 → G2 → screen, 64 % stopped at G2; gas atoms 4.8× faster, 0.72 collisions per molecule, contrast 57 → 30 → 16 → 5 → 1 % as the pressure rises; a collision leaves a which-path record (overlap ≈ 0), unread a mixture (grey), in Pilot-Wave a kick that bends the trajectory; the stripes fade because each struck molecule's stripes are shifted by a random kick, and reading the records (Sort) or lowering the pressure brings them back; Orthodox the wave collapsing at the screen, Pilot-Wave the wave plus a guided particle, Many-Worlds the wave that never collapses; the real sizes, speeds and the slow-down factor.

**First-minute questions still open after round 4**
- S: what "0.5 · 30 %" over a screen means (the units are on the ladder at the left, not over the screens).
- S, Y: why the "new" count can rise by 2–3 during one followed molecule (molecules whose path leaves the drawn window land with it; one sentence says so) and why the screen starts full (one sentence says so at about 2 s).
- Y: the punchline "sorting by gas record restores the stripes" needs the Sort button; a sentence now suggests it at the second landing.
- F, S: "x÷2.2" on a short stage, and jargon in the gas readout (soft teaching kick, γ, κ).
- Many-Worlds: the record tree (kept: an existing check requires it to open there) shrinks the stage and its astronomically large count of record branches means little to S or Y.

**Fixed after round 4**: the screens never show earlier molecules of other settings while new ones are computed; bars, curves and the ghost stay inside their column; many new clicks are drawn smaller and fainter, so 10,000 no longer saturate the screen; a calmer ensemble cloud for batches; a sentence suggests sorting by gas record; the Physics page's Reset sentence corrected.

### After round 4 · answers to the open questions (no fifth cold round: the brief allows four)

- "0.5 · 30 %" over a screen: a line over the three screens now reads "gas pressure (10⁻⁶ mbar) · stripe contrast"; sorted, it says the groups are the shift each gas record wrote.
- The "new" count rising by 2–3 at one landing: the sentence now says the extra clicks are molecules sent just before the one shown, whose paths ran too near the edge of the drawn window to follow.
- "x÷2.2": now "height ÷2.2", and the Physics page says the drawing's height is compressed on a short stage.
- Jargon in the gas readout: "soft teaching kick" became "kicks 30–50× softer than real"; the tooltip names the interaction level (measured p₀ for the rate, the Gaussian teaching kick for each collision). γ and κ stay on the Advanced tab only.
- Many-Worlds: the tree's count and its note fit on one line ("8 screen bins × 4 record classes per click, N clicks · Born weights, not the count, give probabilities"), the panel opens lower (the stage gains 30 px at 1440 × 900, the tree canvas stays 261 px tall for P10-live), the sunburst note no longer runs out of the panel, and the tree's foot says what the tree shows.
- The sort punchline without a click: the button reads "Sort by gas record → stripes 54 %" (measured on the screen's clicks; 31 % all together) and pulses with the hint; the sorted sentence no longer claims "full stripes".
- Pilot-Wave: its two screens now carry their contrasts and a line saying they hold the same molecules without and with the kicks.
- Still open: the tree's count of record branches stays because P10-live requires it; these answers have not been seen by a fresh cold viewer.

### Round 5 · a new cold viewer, same brief (asked for by Ajit after the answers above)

**What it could say from the screen alone** (matches the model): C₇₀ one at a time, oven → G1 → G2 → screen, 64 % stopped at G2; gas atoms 4.8× faster, 0.72 collisions per molecule; a collision leaves a gas atom carrying a record of the path (two packets, overlap 0.05), unread a mixture whose phase greys out; the stripes fade with pressure (57 → 30 → 16 → 5 → 1 %) and come back by sorting by gas record or lowering the pressure; what each view takes to be real; the real sizes and speeds; that the kicks are a softened model and that the Born weights, not the count, give probabilities.

**New first-minute questions and lost moments**
- S, Y: why are there stripes before anything ran? (The sentence about the earlier molecules was overwritten within a second.) Reset seemed to do nothing.
- S: what is C₇₀? Why do stripes form at all? Why does a hotter gas give more contrast?
- F: the sorted screen claims 52 % but its four histograms do not look striped; 30 % over the column against 32 % in the sorted sentence.
- F: Many-Worlds gives two different branch numbers (the tree's count and 2ᴴ ≈ 10⁴⁹), "0 clicks" beside "9 sent", the foot cut off; the Views page says "five kicked branches", the tree "4 record classes".
- S: 10 and 100 draw vertical teal streaks that look like rendering errors.
- S: "+2 more clicks: molecules sent just before it" on the very first molecule.
- Phone: the line over the screens touches the screen titles.
- Not changed (the physics, or outside the first minute): the model's no-gas contrast (57 %) against the measured 39 % (Physics page); the jargon of the Advanced tab and the collision lab; the ⓘ leaving for the Physics page.

**What changed after round 5**: the opening sentence (now saying what C₇₀ is) and the earlier-molecules sentence stay up for 4 and 6 s, other sentences wait their turn; the G2 sentence says the wave passes several slits at once and the parts overlap into stripes; Reset says how many clicks it cleared and that the dim earlier molecules stay; a Temperature change says the same pressure holds fewer atoms when hotter (n = p/k_BT); the extra clicks are "from molecules not drawn"; each sorted group carries a dashed curve, the no-gas pattern shifted by k·d/4 (new check P11-sorted-curve: χ²/bin ≈ 1, twenty times worse with the opposite shift), and the sentence says the 31 % is the same clicks together; the sort button is disabled without gas; a batch draws soft packets; the Many-Worlds note drops 2ᴴ, says "10 sent, 1 on the screen", and sits beside the sunburst so the tree's foot fits; the Views page explains five kick bins against four record classes; the phone header has room.

## Round 2 of the redesign (brief of 16 November 2026: 3D, the views at their best, entanglement, plots)

Viewers as before (S, F, Y) and E, who knows quantum mechanics well and wants to be impressed. Each round: a fresh agent with only the running app, 60 s per view in 2D and in 3D, then a few minutes of clicking (brief in `~/qontic-dev/notes/r2check/cold-brief.md`).

### Round 2.1 · cold viewer, build 1.2.0 before its answers

**What it could say** (matches the model): in every view a striped wave leaves the oven, fans out from one G1 slit, breaks into crossing beams after G2 that make stripes; a gas atom strikes, the run slows, and the wave greys (Orthodox), bends with the particle inside it, with a hollow ring where it would have landed without gas (Pilot-Wave), or splits into kicked branches with bars of Born weight at the screen (Many-Worlds); the screen holds earlier clicks and flashes the new one. In 3D: a striped hill between upright gratings, a ball surfing it (Pilot-Wave), grey sheet funnelling into one spot (Orthodox), ghost layers of branches (Many-Worlds); the Auto camera swoops by itself.

**Enjoyed**: S the cone and the stripes; F the under-the-hood panel (tilted joint phase, ρ checkerboard, γ steps), the vacuum twin, the sort by gas record; Y the 3D auto camera; E the visibility plot with the 2003 data, the Wigner function, the collision lab, the Top camera on the Many-Worlds layers.

**Questions and lost moments** (and what changed):
- F: the G2 sentence in Pilot-Wave said the molecule "passes through several slits" → Pilot-Wave now says the wave passes several slits and the particle one.
- E: the plot's "now: 0.50 → 21 %" against 30 % elsewhere (the marker used the G3-scan contrast) → the marker now sits on the teaching screen's 30 %.
- E: "scaled model: λ 45 nm" became "λ 80 nm" when a panel opened (the scaled model's λ depended on the stage's aspect) → the label now names what is fixed, the Talbot ratio λL/d² = 0.91.
- E: the 3D skyline looked like noise (100 bins) → 50 bins; the stripes show.
- F: γ after k collisions: the run's mean at k = 2 two decades under ⟨η⟩² with n = 10 → every molecule is drawn faintly, the mean only where 30 or more.
- E: "13 molecules sent" against "1 drawn" and "new 0" → the account says how many reached the screen, were drawn, and were stopped or unseen.
- S: jargon at the strike ("overlap", "record", "mixture"); "+3 clicks from molecules not drawn…" → plainer sentences ("the atom recoils differently for each path, so it records the path"; "+3 clicks of molecules sent meanwhile but not drawn").
- S: 3D caption "Height: |ψ| (each plane scaled to its peak)", "click heights random (1-D model)" → "Height: the wave's strength |ψ|" and "only a click's sideways place is computed (its height is random)".
- Y: an empty screen for the first seconds → a quick first screenful of 2,400 earlier molecules, then the full 20,000.
- The Orthodox mixture at a collision a blown-out white → the grey is dimmed with the coherence.
- Clipped or small: third plot cut off (cards now share the width), the Branching text ran off (shorter), legend cut off (taller canvas), "Interference: more or les…" (shorter option), Pilot-Wave arrows and the twin ring (larger), 3D labels at the edge, the collision lab's two images without titles (a caption line).
- Not changed: "Why stripes already?" at 3 s (the held sentence answers it); the Display tab's old detector filters show only this run's clicks; temperature range 150–600 K; the "i" leads to the Physics page (its footer leads back); G3 drawn as a screen (the teaching screen; the Physics page explains the 2003 mask scan); Many-Worlds 3D busy at two collisions (only the latest collision's branches are lifted).

### Round 2.2 · a new cold viewer, after the answers to 2.1

**What it could say** (matches the model, every view in 2D and 3D): the wave squeezes out of one G1 slot, fans out, passes several G2 gaps and crosses into stripes; an atom bumps it at about 10 s, blue and pink paths appear and "the atom recorded the path"; Orthodox greys and the wave vanishes into one click; Pilot-Wave's ball goes through one gap, bends with the wave and lands beside the hollow ring of its no-gas twin; Many-Worlds stacks the kicked branches and lights one bar of Born weight among many at the screen while H climbs (67 → 231 bits in 60 s). 75 fps, 70–72 at collisions; nothing felt slow.

**Enjoyed**: S the fanning and crossing into stripes, short captions; F the path record made visible, ρ(x, x′), the same events in all views, sorting by gas record (52 % against 57 % without gas); Y the 3D auto camera and the skyline; E the visibility plot with the 2003 data and the "now → 30 %" marker, the fixed Talbot ratio, the collision lab, the entropy.

**Questions and lost moments** (and what changed):
- S, F: the legend listed "particle" in Orthodox and Many-Worlds, and Pilot-Wave's pale dots were explained only in 3D → the legend follows the view.
- Hover gave no readout away from points; the pattern plot's theory was flattened by a few clicks' error bars → the hover reads the nearest point in x; the theory sets the scale.
- 3D: "Under the hood" covered the camera bar; the γ label hid under the caption; the particle riding the |ψ| hills looked as if it had a height → the camera bar sits on a second row; the γ label at the ribbon's end; the particle and its possible positions on the floor, a faint stem up to the surface, and the caption says it has a place, no height.
- 3D shots: Side half empty, Screen cut off the skyline → reframed; the skyline lower.
- The Display tab's detector filters drop the earlier molecules → their head says "this run's clicks only, sorted by their gas records".
- S: "why stripes already?" came late after the quick first screenful → the sentence comes with it.
- S: "+3 clicks of molecules sent meanwhile" (sent by whom?) → "The oven sent 3 more molecules in between; their clicks land now, not drawn." Orthodox: the click glow at the collapse is larger.
- F: collision lab purity against γ → the lab says purity counts all of the molecule's coherence, γ only that between the two paths.
- Not changed (explained, or outside the first minute): soft teaching kicks still leave a full record (η depends on the path separation 0.9 µm against ℓ = 50 nm; the Physics page, "What one collision does"); "2^H equally weighted branches" (stated as an entropy measure, with the caveat beside it); colour modes grey in Orthodox after a collision (a mixture has no phase); Lab scale "z ÷36,694" (the real proportions); the record tree's crowded labels (behind "Record tree"); changing the gas clears the screens while the new earlier molecules are computed.

### Round 2.3 · a new cold viewer, after the answers to 2.2

**What it could say** (matches the model, all six runs): the same molecules and events in every view and in 2D and 3D (64 % stopped at G2, strikes at about 10 s and 50 s); the wave fans from the oven's slit, crosses into stripes after G2, greys at a strike in Orthodox and becomes one white dot; Pilot-Wave's particle threads one slit, bends at the strikes and lands beside its no-gas twin's ring; Many-Worlds stacks kicked branches, lights one screen bin, and the entropy climbs 67 → 231 bits; the trio of screens (57 % / 30 % / 5 %); sorting restores stripes in four shifted groups.

**Enjoyed**: S "Why stripes already?" answering their own question; F the trio of screens, sorting, the twin column, ρ(x, x′) and η, the collision lab, "Born weights, not their number"; Y the 3D auto camera; E the honesty notes (scaled model with the same Talbot ratio, kicks softer than real), the 2003 points, the Wigner option, the Physics page.

**Questions and lost moments** (and what changed):
- Y: "What am I looking at?" in the first seconds → a two-line hook on the stage for the first 6 s ("Big molecules, sent one at a time through three gratings, make stripes. A thin gas strikes them, and the stripes fade. Watch one.").
- S: "To bring the stripes back…" (back from where?) → "With gas the stripes are weaker than without (left screen); sorting the clicks by gas record restores them."
- E: sorting gives 52 %, not 57 % → the sorted sentence says each group still spans a quarter period of shifts.
- S, Y: Many-Worlds opens on a wall of numbers → the account shows H and one sentence; the rest folds under "What the rings and the numbers mean", which also says why the record tree uses coarser bins.
- S: "recoils alike: ≈ 0: a full record"; the blue and pink paths hair-thin → "≈ 0, a full record"; paths drawn twice as thick; the striking atom's track runs further back so it visibly leads to the strike.
- F: "the kick tilts the wave — which wave?" → "this molecule's wave (given the atom's record)".
- E: the visibility plot called the model curve "(measured)" beside the CH₄ data for xenon → it reads "model, …, p₀: the measured value"; the "now" label sits in the plot's corner, off the curves.
- 3D: the G2 shot showed the screen once the molecule passed G2 → it stays on G2; the skyline lower, the follow shot aims higher; the γ label inside the frame.
- Not changed: temperature limits 150–600 K; the "i" leaves for the Physics page; captions clipped while the under-the-hood panel narrows the stage (the panel is a deliberate opt-in); the Pilot-Wave particle colours apply to batches.

### Round 2.4 · a new cold viewer, after the answers to 2.3 (the last round the brief allows)

**What it could say** (matches the model, all six runs): the opening line ("Big molecules … make stripes … Watch one"); the ripple through one G1 slit fanning into a cone and ridges after G2; a gas atom striking at about 10 s with the two paths shown; Orthodox greying and vanishing into one white click; Pilot-Wave's ball with its path and pale possible positions, the twin's dashed path and ring, the twins' screen keeping its stripes while the gas screen loses them; Many-Worlds lifting kicked branches into layers, a column of Born-weight bars at the screen with one white, the ring structure gaining a band per molecule while H climbs 67 → 231 bits; the ladder of contrasts 57 → 30 → 16 → 5 → 1 %.

**Enjoyed**: S the ladder that makes "more gas, fewer stripes" obvious, the 3D hill; F the same molecule under three readings, the twin screen, "Born weights, not counting", the under-the-hood sequence Ψ(x, q) → ρ(x, x′) → γ, the collision lab; Y the opening line and the 3D hill; E the 2003 data with hover readouts, the Physics page, the eleven plots, sorting back to 52 %.

**Questions and lost moments**, with what changed after this round (no further cold round was run, so these answers are unseen by a cold viewer):
- S: Orthodox's G2 sentence spoke of stripes while the struck wave was grey → when the gas has already recorded the path before G2, it says the parts no longer make stripes.
- S: "gas atom with record" far from the strike → the label shows only while the atom is near the strike.
- S: the sort button's label changed three times while the earlier molecules arrived → it shows its result once, from the full screenful.
- F: the twin screens' counts differ → the line over them says G2 can stop one and pass the other.
- E: the sorted groups' unequal sizes → the sorted sentence says the first group holds the molecules no atom struck; "γ = 4.4e-10" → "4.4 × 10⁻¹⁰"; the Branching account begins "Many-Worlds:" so it is not read as another view's claim.
- Captions cut off with "…" hid the "i" → the "i" leads the line.
- 3D: the camera bar covered the screen's bars and labels → it sits at the bottom right of the 3D picture. Many-Worlds: the bottom panel opens at 40 % of the workspace instead of 46 %.
- The pattern plot drew a few clicks as full-height error bars → points from 50 clicks on. The collision lab's heading was clipped → shorter, with its model formula in the caption. The size card's text at 12 px.

**Still open (recorded, not changed)**:
- Words S meets without definition: |ψ|, γ, Born weights, records, bits, the Talbot ratio (the "i" links and the Physics page define them; the stage keeps one sentence at a time).
- A molecule takes about 13 s at 1×, so Y sees about two landings in 30 s (Speed or 10/100 send more).
- The teaching screen's 57 % against the measured 39 % without gas, and how far "30 % at 0.5" matches the experiment (Physics page; the visibility plot shows the model against the 2003 data).
- The collision lab's soft collision leaving lower purity than the hard one (purity counts all of the molecule's coherence; the lab's caption says so).
- Pilot-Wave paths look nearly straight on the compressed stage (the "whole paths" option shows the carpet's structure); in 3D the particle sits on the floor under its wave and is easy to lose.
- Display-tab detector filters show only this run's clicks; temperature limits 150–600 K; the "i" leaves for the Physics page; Lab scale shows the real proportions, no crests.

### Round 3.1 · cold viewer, build 1.2.1 (brief of 17 November 2026: 60 s per view at 1440 × 900 and 1280 × 720, 2D and 3D; Simulation tab only)
The four questions, answered without the Physics tab:
- **Which dot is the Pilot-Wave particle?** Right in both: "the bright white dot with a halo at the head of the white trail; the small pale dots are its possible positions, the hollow ring the vacuum twin"; in 3D "the white bead on a pin riding the wave hump, a thin line down to the floor".
- **Why its path bends.** Partly: the viewer tied the kinks to the gas strikes (amber ticks under the stage, the sentence "the kick tilts the wave, and the particle bends with it") and saw the guidance arrows "only beyond G2, in the stripe pattern", but did not say in words that the wave steers the paths into the bright stripes. Answer: the magnified window now carries the title "paths bend into bright stripes".
- **3D screen stripes.** Right: "a teal wall at the far end with about 12–13 vertical light/dark stripes across its full width", the skyline above it, faint bands on the floor.
- **How the branching grows.** Right: "a disc of rings, one ring per molecule, the newest outside, each cut into sectors"; H rising 67 → 287 bits at 5.1 bits per molecule.
- **Cut-off text.** No DOM text cut. Found on canvases and in 3D: the floating γ label ran off the 3D frame or sat under the camera bar or the caption; "G3 · screen" under the "Under the hood" button; the 3D labels 6–8 px at 1280 Wide; the "branch stopped by G2" label faint over the grating; the magnified window over the trail; scrolled panels whose edges cut a line (left panel, Branching account, the hood).
- **Confusing.** Sentences lagging the picture (one queued behind a held one); the Branching panel's H in the Orthodox and Pilot-Wave views; γ = 10⁻⁸ after a strike while the stripes stay at 30 %; the view button "Pilot Wave" against the header's "Pilot-Wave" (the site's shared control, not changed here); a different sequence of shown molecules at the two window sizes (the pace depends on the stage's px per µm; the clicks are the same).

Answers in 1.2.1: γ is named in the 3D caption with its value (the floating label is gone); the 3D labels keep one readable size and are drawn only where they fit in the picture clear of the buttons; the "branch stopped" label sits on a dark box; the magnified window takes the half of the G1–G2 region away from the trail, with the title "paths bend into bright stripes", and its switch says "last part of the flight"; a story event's sentence that waited more than 2.5 s is dropped, so the words do not lag; the hood hides its empty before/after pair until a collision; the Branching tab reads "Branching (Many-Worlds)" outside Many-Worlds; a full record's sentence adds "This molecule adds no stripes; those no atom struck still do." Left open: scrolled panels cut a line at their edge while scrolled (they are scroll containers, and P13-text passes); the shared control's "Pilot Wave" spelling.

### Round 3.2 · a second cold viewer, after the answers to 3.1 (the brief allows a second when the first finds cut-off text)
- **The particle**: right in 2D (the glowing white dot at the head of the white trail, as the legend says) and 3D (the white bead on a pin riding the |ψ| surface).
- **Why its path bends**: right. Straight from G1 to G2. It kinks where a gas atom strikes ("the kick tilts the wave"). After G2 it "wiggles sideways into the bright bands where the wave's parts overlap". The magnified window says "paths bend into bright stripes", and the arrows past G2 point toward the bright fringes.
- **3D stripes**: right: "vertical bright and dark bands across the whole face of the G3 screen", the skyline along its top, faint streaks on the floor.
- **Branching**: right: "each new molecule adds an outer ring that fills only the branch followed through the molecule before, scaled up to the whole circle; sector angles are Born weights"; H from 67 to 287 bits in 60 s.
- **Cut-off text**:
  - Most of it was text at the edge of a scrolled panel at 1280 × 720: the left panel's key, the Many-Worlds account's "What the rings and the numbers mean", the bottom of Under the hood, and the record tree's followed history. These panels scroll; P13-text passes on them.
  - On a canvas, the 3D "C₇₀" label was half cut by the stage edge under the Top camera.
  - "branch stopped by G2" was hard to read as it faded.
  - Plots at 1280 × 720 are small.
- **Confusing**:
  - The counts run ahead of the stage (molecules recorded unseen), and the account said "1 were drawn".
  - One landing sentence was still showing while the next particle reached G2.
  - The camera left Auto once with no input; the viewer's own pointer moves may be the cause. Not reproduced.
  - "near-edge ribbon" was jargon.
  - The "Labels on the stage" switch was off, yet "gas atom with record" still showed.
  - The 3D guidance arrows were hard to see.
  - A kick near G1 moved the particle far from its twin. The stage is a scaled model.
  - "followed: 0 records 49 %" sat beside "1 of 6 rings written".
- **No console errors.** Nothing was slow: every screenshot landed on its 5-second schedule.

Answers in 1.2.1:
- The 3D labels' safe area uses their true size on screen (no half-cut label).
- The stopped-branch label stays on an opaque box while it fades.
- The guidance arrows are thicker, with larger heads.
- The γ caption reads "white line along the near edge: path coherence γ = …".
- A new story event replaces an earlier event's sentences at once, and sentences are held 1.8–5 s. Hints still keep their place.
- "What the rings and the numbers mean" sits right under the H headline.
- "1 was drawn".
- The display switch is "More labels on the stage".

Left open: panels at 1280 × 720 scroll and cut a line at their edge while scrolled; the plots are small at 1280 × 720 because the stage keeps 55 % of the height.

### Round 4 · 30 Nov 2026 (1.3.0, round 7 stage gas-refresh) · written in this session, not independent
This round follows Ajit's choice for stage eraser-entangle: it is written by the session that built 1.3.0, not by a cold viewer. The same author read the first 20 s of a fresh profile (1440×900 and 390×844) without the source.

**What reads well.** The first look is the one the other apps copied. The run starts by itself, the two-line caption sits on the stage and fades at the first event, and the question sits in the caption. The predicted screens give the whole dependence on pressure before anything is sent. The new "?" marks are small and sit at the ends of their rows; the stage is the same picture as before.

| Finding | Change |
|---|---|
| On a phone the Talbot "?" sat beside "scaled model, height ÷1.4", which names no ratio | Shown only beside the Talbot label |
| The model row's reason, "G3's mask", is terse | Kept within the page's 80-word limit; its "?" explains that the 2003 scan saw the stripes through G3, which lowers every stripe by one factor, so V/V₀ agrees |
| The opening caption stayed up behind the walk-through | Fixed (REVIEW.md round 1) |


---

# Review notes (from REVIEW.md, 1.3.0)

## Gas Decoherence 1.3.0: review

### Round 1 (30 Nov 2026): written in this session, not independent
Ajit chose to have the eraser-entangle rounds written in session, because that session could not start helper agents. This stage follows the same choice. It is not a fresh-context review: the same author wrote the code and the checks. A later independent round can replace this one.

Scope: the 1.3.0 diff, which adds the walk-through, the opening, "?" help, About this app, "Clear the screen", the model row, the softened-kick sentence and the gold "now" marks. The stage, the screens, Under the hood, the plots' content and the physics are unchanged (before-and-after shots in `media/gas-decoherence-refresh-*`).

| Finding | Severity | Change |
|---|---|---|
| The opening caption stayed up behind the walk-through card and after sends of 1,000 or more. Those land without passing the first-event hook | must-fix | Any action of the visitor hides it: Send, Clear the screen, the walk-through, 3D. GR-tour checks it at every step |
| P13-text was failing in 80 + combinations on "h1 outside its box". The shared shell's update of 19 Nov sets the title's line height to 1.1 (29 px box), while Inter at 26 px is 31 px tall. The app passed on 17 Nov | pre-existing | The app's CSS gives the title line height 1.2, with the shell rule's specificity. The header stays at 66 px (layout audit) |
| The new "?" narrowed the Scale and Wave colour selects until their option was cut | must-fix | A select row with its "?" puts the label on its own line |
| Three help texts had no "?" (`born`, `contrast`, `softened`), and `record` none either | nit | `softened` now sits beside the collisions line; `record` is beside the stage's "gas atom with record"; the other two are removed |
| The Talbot "?" showed on a phone, where the label gives the height scale, not the ratio | nit | Shown only when the label names the Talbot ratio |
| P3-d-shell pins the Core tab to seven controls, so a "?" button would fail it | decision | Ajit chose to keep Core at seven: the "?" in Core is a mark inside the label (keyboard: Tab, Enter) |
| The default view is at the 80-word limit (P3-d-words) with the model row | note | The row says "No gas: model 57 %, measured 39 % (2003): G3's mask"; its "?" gives the source and the reason in full |
