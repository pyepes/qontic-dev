// The opening (a shared pattern, after Gas Decoherence's first seconds): no card or modal over the stage on a first visit; the question
// stays at the top of the page; a one- or two-line caption sits on the stage and fades after the first event (or after `hold` seconds;
// hold = 0 waits for the event).
// The app starts its run itself; the overview card stays available from Display → "About this app".
//
// mountOpening({ host, text, hold }) → { event() (the first event happened: fade), show(text), hide(), el }

export function mountOpening({ host, text, hold = 12 }) {
  const el = document.createElement('p'); el.className = 'opening-cap'; el.setAttribute('aria-live', 'polite'); el.textContent = text; host.append(el);
  let gone = false; const t0 = performance.now();
  const hide = () => { if (gone) return; gone = true; el.classList.add('fading'); setTimeout(() => { el.hidden = true; }, 900); };
  const timer = hold > 0 ? setTimeout(hide, hold * 1000) : 0;   // hold 0: no timer; only the first event fades it
  return {
    el,
    /** The first event of the story: the caption fades, but not before it has been up for 7 s (time to read two lines). */
    event() { if (gone) return; const up = (performance.now() - t0) / 1000; clearTimeout(timer); setTimeout(hide, Math.max(0, 7 - up) * 1000); },
    show(t) { el.textContent = t; },
    hide,
  };
}
