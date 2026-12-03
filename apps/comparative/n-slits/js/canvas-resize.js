// Drag-to-resize for the simulation canvas on the page (outside the expanded view, which
// has its own shared handle). A grip at the bottom-right corner sets the canvas width and
// height; the engine follows the container's size. Double-click the grip to go back to
// the default (full column width, 4:3). The size is remembered in localStorage.
export function mountCanvasResize({ container, storageKey = 'qontic-n-slits-canvas-size', minWidth = 320, minHeight = 240 } = {}) {
  if (!container || container.querySelector(':scope > .te-canvas-resize')) return null;
  const handle = document.createElement('button');
  handle.type = 'button';
  handle.className = 'te-canvas-resize';
  handle.setAttribute('aria-label', 'Resize canvas');
  handle.title = 'Drag to resize the canvas · Shift: keep proportions · Double-click: default size · Arrow keys: resize';
  handle.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M11 19l8-8M17 19l2-2"/></svg>';
  container.append(handle);

  let preferred = null, drag = null;
  try {
    const s = JSON.parse(localStorage.getItem(storageKey));
    if (s && Number.isFinite(s.width) && Number.isFinite(s.height) && s.width >= 100 && s.height >= 100) preferred = s;
  } catch (_) { /* storage is optional */ }

  const maxWidth = () => Math.max(minWidth, (container.parentElement?.clientWidth || window.innerWidth));
  const maxHeight = () => Math.max(minHeight, Math.round(window.innerHeight * 0.92));
  const apply = (size) => {
    const width = Math.round(Math.min(maxWidth(), Math.max(minWidth, size.width)));
    const height = Math.round(Math.min(maxHeight(), Math.max(minHeight, size.height)));
    container.style.setProperty('--te-canvas-w', width + 'px');
    container.style.setProperty('--te-canvas-h', height + 'px');
    container.classList.add('te-custom-size');
    return { width, height };
  };
  const reset = () => {
    preferred = null;
    container.classList.remove('te-custom-size');
    container.style.removeProperty('--te-canvas-w');
    container.style.removeProperty('--te-canvas-h');
    save();
  };
  const save = () => {
    try { if (preferred) localStorage.setItem(storageKey, JSON.stringify(preferred)); else localStorage.removeItem(storageKey); } catch (_) {}
  };
  const inDialog = () => !!container.closest('.qontic-expanded-dialog');

  handle.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || inDialog()) return;
    e.preventDefault(); e.stopPropagation();
    const r = container.getBoundingClientRect();
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, width: r.width, height: r.height };
    handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    e.preventDefault();
    // The canvas is centred in its column, so the right edge moves by half the width change.
    let width = drag.width + 2 * (e.clientX - drag.x);
    let height = drag.height + (e.clientY - drag.y);
    if (e.shiftKey) { const ratio = drag.width / drag.height; height = width / ratio; }
    preferred = apply({ width, height });
  });
  const finish = (e) => { if (!drag || (e?.pointerId != null && e.pointerId !== drag.id)) return; drag = null; save(); };
  handle.addEventListener('pointerup', finish);
  handle.addEventListener('pointercancel', finish);
  handle.addEventListener('lostpointercapture', finish);
  handle.addEventListener('dblclick', (e) => { e.preventDefault(); e.stopPropagation(); reset(); });
  handle.addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault(); e.stopPropagation();
    const r = container.getBoundingClientRect(), step = e.shiftKey ? 40 : 10;
    preferred = apply({
      width: r.width + (e.key === 'ArrowRight' ? step : e.key === 'ArrowLeft' ? -step : 0),
      height: r.height + (e.key === 'ArrowDown' ? step : e.key === 'ArrowUp' ? -step : 0),
    });
    save();
  });
  // Clicks on the grip must not reach the canvas (geometry editing, 3D drag).
  for (const ev of ['click', 'mousedown', 'touchstart']) handle.addEventListener(ev, (e) => e.stopPropagation());

  if (preferred) apply(preferred);
  window.addEventListener('resize', () => { if (preferred) apply(preferred); });
  return { reset, get size() { return preferred; } };
}
