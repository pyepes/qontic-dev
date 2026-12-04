// Quiz tab (shared qontic-quiz.js): the six predictions of the former walk-through, asked before the student watches.
// The numbers in the answers are the model's: visibility 57 % without gas, 30 % at 0.5 × 10⁻⁶ mbar methane, 5 % at 2.
// Each still picture is drawn from the model (gratings, gas density ∝ pressure, predicted screen curves) and does not show the answer;
// the Many Worlds picture would (separate branches), so it appears only after an answer.
import { mountQonticQuiz } from '../../../../shared/qontic-quiz.js?v=10';
import { typesetLeaves } from './ui/math.js?v=2.0.0';

const light = () => document.body.classList.contains('qontic-light');
const ink = () => light()
  ? { bg: '#f4f7f9', grating: '#51697a', gas: '#b4691f', text: '#1d2a33', dim: '#5d7180', wave: '#11808f', curve: '#11808f', path: '#1d2a33' }
  : { bg: '#07131d', grating: '#b8cbd6', gas: '#e3a35a', text: '#e9f4f8', dim: '#8aa3b1', wave: '#55d8e6', curve: '#7cecff', path: '#ffffff' };

/** The apparatus seen from above: source, G1, G2, G3 and the screen box; gas molecules scattered with a density ∝ pressure (seeded). */
function apparatus(c, { p = 0, label = '' } = {}) {
  const k = ink(), W = c.canvas.width, H = c.canvas.height, x = { src: 22, g1: 70, g2: 160, g3: 250, scr: 268 };
  c.fillStyle = k.bg; c.fillRect(0, 0, W, H);
  c.strokeStyle = k.grating; c.lineWidth = 2;
  for (const gx of [x.g1, x.g2, x.g3]) for (let y = 40; y < 300; y += 14) { c.beginPath(); c.moveTo(gx, y); c.lineTo(gx, y + 8); c.stroke(); }
  c.fillStyle = k.dim; c.font = '500 12px Inter, sans-serif'; c.textAlign = 'center';
  c.fillText('G1', x.g1, 28); c.fillText('G2', x.g2, 28); c.fillText('G3', x.g3, 28); c.fillText('C₇₀', x.src, 176);
  c.fillRect(x.src - 6, 182, 12, 18);
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  c.fillStyle = k.gas; for (let i = 0; i < Math.round(90 * p); i++) { c.beginPath(); c.arc(x.g1 + 6 + r() * (x.g3 - x.g1 - 12), 40 + r() * 260, 2, 0, 7); c.fill(); }
  c.fillStyle = k.text; c.textAlign = 'left'; c.font = '400 12.5px Inter, sans-serif';
  c.fillText(label || (p > 0 ? `methane, ${p} × 10⁻⁶ mbar` : 'no gas'), 12, 340);
  return { x, k };
}
/** The screen to the right of G3: a frame, and optional predicted curves (rows of the model's pattern, scaled to the box). */
function screen(c, { curves = [] } = {}) {
  const k = ink(), X0 = 272, X1 = 350, Y0 = 40, Y1 = 300;
  c.strokeStyle = k.dim; c.lineWidth = 1; c.strokeRect(X0, Y0, X1 - X0, Y1 - Y0);
  for (const { y, dash = [], color = k.curve } of curves) {
    const max = Math.max(...y); c.strokeStyle = color; c.lineWidth = 1.6; c.setLineDash(dash); c.beginPath();
    y.forEach((v, i) => { const yy = Y0 + (Y1 - Y0) * i / (y.length - 1), xx = X0 + 2 + (X1 - X0 - 4) * v / max; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); });
    c.stroke(); c.setLineDash([]);
  }
}
/** The central part of a predicted pattern (the counted window), resampled to n rows. */
const central = (arr, n = 90) => { const a = Array.from(arr), m = a.length, lo = Math.round(m * 0.3), hi = Math.round(m * 0.7); return Array.from({ length: n }, (_, i) => a[lo + Math.round((hi - lo - 1) * i / (n - 1))]); };

export function mountGasQuiz({ panel, tab, simulationTab, app }) {
  let watch = () => {};
  // Opening or answering a question changes nothing in the simulation; "Watch it in the simulation" sets the question's view,
  // gas and pressure, clears the screen and sends the molecules.
  const set = ({ view = 'orthodox', p, sorted = false }, then) => {
    watch = () => { app.setView(view); app.setGas('CH4'); app.setPressure(p); app.setSorted(sorted); app.clear(); then(); };
  };
  const questions = [
    {
      question: 'No gas in the chamber. C₇₀ molecules fly one at a time through G1, G2 and G3 to the screen. Will the clicks make fringes?',
      caption: 'The empty apparatus; the screen has no clicks yet.',
      answers: [{ id: 'yes', label: 'Yes, fringes' }, { id: 'no', label: 'No, an even spread' }],
      answer: 'yes',
      plain: 'Fringes: each molecule passes several G2 slits at once.',
      explain: "Each molecule's wave passes several G2 slits, and the parts interfere. The model's screen has 57 % visibility; the 2003 experiment measured 39 %, because it read the fringes through G3's mask (the row under the screen).",
      prepare: () => set({ p: 0 }, () => app.send(1000)),
      draw: cv => { const c = cv.getContext('2d'); apparatus(c, { p: 0 }); screen(c); },
    },
    {
      question: 'Now 0.5 × 10⁻⁶ mbar of methane: on average less than one collision per molecule. The fringes will…',
      caption: 'The same apparatus with the gas; the screen has no clicks yet.',
      answers: [{ id: 'same', label: 'stay as they were' }, { id: 'weaker', label: 'get weaker' }, { id: 'gone', label: 'vanish completely' }],
      answer: 'weaker',
      plain: 'Weaker, about 30 % visibility instead of 57 %.',
      explain: 'A collision writes a record of the molecule\'s path into the gas molecule and shifts the molecule\'s fringe pattern. Most collisions shift it by a large part of a period, and the shifted patterns wash out; the molecules that no collision shifted much still make fringes.',
      prepare: () => set({ p: 0.5 }, () => app.send(1000)),
      draw: cv => { const c = cv.getContext('2d'); apparatus(c, { p: 0.5 }); screen(c); },
    },
    {
      question: 'Four times the gas, 2 × 10⁻⁶ mbar: most molecules meet a gas molecule on the way. The fringe visibility V will be about…',
      caption: 'Dashed: the predicted screen without gas (57 %).',
      answers: [{ id: 'quarter', label: '15 % (a quarter of 57 %)' }, { id: 'five', label: '5 %' }],
      answer: 'five',
      plain: 'About 5 %: the visibility falls exponentially with the pressure, not in proportion to it.',
      explain: 'The visibility follows $V = V_0\\,e^{-p/p_0}$ with $p_0 = 0.81 \\times 10^{-6}$ mbar: a molecule keeps its fringes only if no collision shifted its fringe pattern by a large part of a period, and the chance of that, $e^{-p/p_0}$, falls exponentially with the pressure. At $p = 2 \\times 10^{-6}$ mbar it is $e^{-2/0.81} \\approx 0.085$, and $0.57 \\times 0.085 \\approx 0.05$: about 5 % visibility remains, not a quarter.',
      prepare: () => set({ p: 2 }, () => app.send(1000)),
      draw: cv => { const c = cv.getContext('2d'); apparatus(c, { p: 2 }); screen(c, { curves: [{ y: central(app.predict({ gas: 'none', p: 0 }).vac), dash: [4, 3] }] }); },
    },
    {
      question: 'Back to 0.5 × 10⁻⁶ mbar. Each collision shifted the molecule’s fringes by an amount the gas molecule recorded. Sorted by that record, the clicks show…',
      caption: 'The predicted screen at 0.5 × 10⁻⁶ mbar, all clicks together (weak fringes).',
      answers: [{ id: 'fringes', label: 'fringes again' }, { id: 'weak', label: 'still a weak pattern' }],
      answer: 'fringes',
      plain: 'Fringes again, in each group of clicks.',
      explain: "The record tells how far each molecule's fringes were shifted; grouping the clicks by it undoes the shift. Nothing was destroyed: the information went into the gas. (The 2003 experiment did not read the gas; here the model keeps each molecule's records.)",
      prepare: () => set({ p: 0.5 }, () => { app.send(2000); app.setSorted(true); }),
      draw: cv => { const c = cv.getContext('2d'); apparatus(c, { p: 0.5 }); screen(c, { curves: [{ y: central(app.predict({ gas: 'CH4', p: 0.5 }).gas) }] }); },
    },
    {
      question: 'Pilot Wave view. A gas molecule strikes the molecule between G2 and G3. The molecule lands…',
      caption: 'The path up to the collision.',
      answers: [{ id: 'same', label: 'where it would have landed anyway' }, { id: 'shifted', label: 'shifted by the kick' }],
      answer: 'shifted',
      plain: 'Shifted: the kick acts on the wave that guides the particle.',
      explain: 'The kick tilts the conditional wave that guides the particle, and the particle follows it. Each struck molecule is shifted by a different amount, so together they wash the fringes out.',
      prepare: () => set({ view: 'pilot', p: 0.5 }, () => app.send(1)),
      draw: cv => { const c = cv.getContext('2d'), { x, k } = apparatus(c, { p: 0.5, label: 'Pilot Wave · methane, 0.5 × 10⁻⁶ mbar' }); screen(c);
        c.strokeStyle = k.path; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x.src, 190); c.lineTo(x.g1, 186); c.lineTo(x.g2, 160); c.lineTo(205, 150); c.stroke();
        c.fillStyle = k.gas; c.beginPath(); c.arc(209, 146, 4, 0, 7); c.fill(); },
    },
    {
      question: 'Many Worlds view. Nobody ever reads the gas. Do the fringes come back?',
      caption: 'After one collision: the joint wave of molecule and gas, one branch per gas record.',
      answers: [{ id: 'yes', label: 'Yes, since nobody looked' }, { id: 'no', label: 'No' }],
      answer: 'no',
      plain: 'No: the records exist in the gas whether or not anyone reads them.',
      explain: 'The branches no longer overlap in the joint state of molecule and gas, so they cannot interfere. Their Born weights, not their number, give how often each click is seen.',
      drawAfterAnswer: true,
      prepare: () => set({ view: 'mw', p: 0.5 }, () => app.send(1)),
      draw: cv => { const c = cv.getContext('2d'), { x, k } = apparatus(c, { p: 0.5, label: 'Many Worlds · methane, 0.5 × 10⁻⁶ mbar' }); screen(c);
        c.strokeStyle = k.wave; for (const [dy, w] of [[-40, 0.5], [0, 1], [40, 0.5]]) { c.globalAlpha = w; c.lineWidth = 1 + 2 * w; c.beginPath(); c.moveTo(205, 150); c.lineTo(x.g3, 150 + dy * 1.1); c.stroke(); }
        c.globalAlpha = 1; c.strokeStyle = k.path; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x.src, 190); c.lineTo(x.g1, 186); c.lineTo(x.g2, 160); c.lineTo(205, 150); c.stroke(); },
    },
  ];
  new MutationObserver(() => typesetLeaves(panel)).observe(panel, { childList: true, subtree: true, characterData: true });
  const api = mountQonticQuiz({ panel, tab, simulationTab, questions, score: true, shareLink: true, title: 'Quiz · predict before you watch',
    intro: 'C₇₀ molecules at 117 m/s through three gratings; the gas is methane at room temperature.',
    onWatch: () => { app.showPage(0); watch(); } });
  // the picture follows the theme: redraw it (unless it is still hidden until an answer)
  api.redraw = () => { const k = api.index, qq = questions[k], cv = panel.querySelector('canvas');
    if (qq && cv && !(qq.drawAfterAnswer && !panel.querySelector('.qontic-quiz-correct'))) qq.draw(cv); };
  return api;
}
