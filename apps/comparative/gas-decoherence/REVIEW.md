# Gas Decoherence 1.3.0: review

## Round 1 (30 Nov 2026): written in this session, not independent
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
