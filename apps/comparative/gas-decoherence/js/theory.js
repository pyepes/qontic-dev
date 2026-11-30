// Theory page: the Q-Ontic header and KaTeX for every .tex element (display mode for .tex.d).
import { mountQonticShell } from '../../../../shared/qontic-shell.js?v=3.7';

mountQonticShell({
  compactHeader: true, navigation: 'breadcrumbs', title: 'Decoherence by Gas Collisions: physics and mathematics', eyebrow: 'Q-Ontic comparative simulation',
  purpose: 'The physics and mathematics behind the Decoherence by Gas Collisions simulation, from the 2003 experiment and its Hamiltonian to every equation the app computes.',
  badge: 'Theory', homeHref: '../../../index.html', labHref: 'https://qonticlab.rice.edu/',
});

function render() {
  for (const el of document.querySelectorAll('.tex')) {
    try { window.katex.render(el.textContent, el, { displayMode: el.classList.contains('d'), throwOnError: false }); } catch { /* leave the source text */ }
  }
  document.body.dataset.math = 'rendered';
}
if (window.katex) render(); else window.addEventListener('load', () => { if (window.katex) render(); else document.body.dataset.math = 'unavailable'; });
