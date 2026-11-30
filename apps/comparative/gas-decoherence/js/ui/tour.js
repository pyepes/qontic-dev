// Walk-through (Gas Decoherence): six steps. Each sets up the experiment, asks for a one-click prediction, sends molecules, then
// shows what happened and why. The steps use the app's own controls (the same functions the buttons call). No scores are kept.
// The numbers in the answers are the model's (the predicted screens in the side panel): 57 % without gas, 30 % at 0.5, 5 % at 2.
const STEPS = [
  { title: '1 · No gas', text: 'The chamber is empty. C₇₀ molecules fly one at a time through three gratings, G1, G2 and G3, to the screen.',
    q: 'Will the screen show stripes?', options: ['yes, stripes', 'no, an even spread'], correct: 0,
    answer: 'Stripes: each molecule\'s wave passes several G2 slits, and the parts interfere. The model\'s screen has 57 % contrast (the 2003 experiment measured 39 % through G3\'s mask; see the row under the screens).',
    enter: a => { a.setView('orthodox'); a.setGas('CH4'); a.setPressure(0); a.setSorted(false); a.clear(); }, after: a => a.send(1000) },
  { title: '2 · Let in some methane', text: 'Now 0.5 × 10⁻⁶ mbar of methane: on average less than one collision per molecule.',
    q: 'The stripes will…', options: ['stay as they were', 'get weaker', 'vanish completely'], correct: 1,
    answer: 'Weaker, about 30 %. A molecule that a gas atom struck leaves a record of its path in the atom, and adds no stripes; those no atom struck still do.',
    enter: a => { a.setPressure(0.5); a.clear(); }, after: a => a.send(1000) },
  { title: '3 · Four times the gas', text: 'At 2 × 10⁻⁶ mbar most molecules meet a gas atom on the way.',
    q: 'The contrast will be about…', options: ['15 % (a quarter of 57 %)', '5 %'], correct: 1,
    answer: 'About 5 %: it falls exponentially, V = V₀ e^(−p/p₀), because a molecule keeps its stripes only if no atom struck it at all.',
    enter: a => { a.setPressure(2); a.clear(); }, after: a => a.send(1000) },
  { title: '4 · Sort by the gas record', text: 'Back to 0.5 × 10⁻⁶ mbar. Each collision shifted the molecule\'s stripes by an amount the gas atom recorded. The button under the screens sorts the clicks by that record.',
    q: 'Sorted by the record, the clicks show…', options: ['stripes again', 'still a weak pattern'], correct: 0,
    answer: 'Stripes again: the record tells how far each molecule\'s stripes were shifted, and undoing the shift brings them back. Nothing was destroyed; the information went into the gas.',
    enter: a => { a.setPressure(0.5); a.setSorted(false); a.clear(); }, after: a => { a.send(2000); a.setSorted(true); } },
  { title: '5 · Pilot-Wave', text: 'The same run in Pilot-Wave: each molecule is a particle with a path, guided by its wave. The dashed path is the same molecule without gas.',
    q: 'A struck molecule lands…', options: ['where it would have landed anyway', 'shifted by the kick'], correct: 1,
    answer: 'Shifted: the kick tilts the wave and the particle follows it. Each struck molecule is shifted by a different amount, so together they wash the stripes out.',
    enter: a => { a.setSorted(false); a.setView('pilot'); a.setPressure(0.5); a.clear(); }, after: a => a.send(1) },
  { title: '6 · Many-Worlds', text: 'The same run in Many-Worlds: the wave never collapses. Every collision splits it into branches, one per record the gas atom can carry.',
    q: 'If nobody ever reads the gas, do the stripes come back?', options: ['yes, since nobody looked', 'no'], correct: 1,
    answer: 'No. The records exist in the gas whether or not anyone reads them; the branches no longer overlap, so they cannot interfere. Their Born weights, not their number, give how often each click is seen.',
    enter: a => { a.setView('mw'); a.setPressure(0.5); a.clear(); }, after: a => a.send(1) },
];

export function mountTour({ card, title, text, predict, answer, back, next, close, app }) {
  let i = -1;
  const show = k => {
    if (innerWidth <= 900) requestAnimationFrame(() => card.scrollIntoView({ block: 'nearest' }));   // a phone: the card in view
    i = k; const s = STEPS[k]; card.hidden = false; card.classList.remove('answered'); document.body.classList.add('predicting'); title.textContent = s.title; text.textContent = s.text; answer.hidden = true; answer.textContent = s.answer;
    predict.innerHTML = `<p>${s.q}</p>` + s.options.map((o, j) => `<button type="button" class="qontic-app-toggle" data-j="${j}" aria-pressed="false">${o}</button>`).join('');
    for (const b of predict.querySelectorAll('button')) b.onclick = () => { for (const o of predict.querySelectorAll('button')) o.setAttribute('aria-pressed', String(o === b)); answer.hidden = false; card.classList.add('answered'); document.body.classList.remove('predicting');
      answer.textContent = (Number(b.dataset.j) === s.correct ? 'Yes. ' : 'Not quite. ') + s.answer; s.after?.(app); };
    back.disabled = k === 0; next.textContent = k === STEPS.length - 1 ? 'Finish' : 'Next';
    s.enter(app);
  };
  back.onclick = () => { if (i > 0) show(i - 1); };
  next.onclick = () => { if (i < STEPS.length - 1) show(i + 1); else stop(); };
  const stop = () => { card.hidden = true; i = -1; document.body.classList.remove('predicting'); app.setSorted(false); };
  close.onclick = stop;
  return { start: () => show(0), stop, step: () => i, steps: STEPS.length, answerOf: k => STEPS[k].answer };
}
