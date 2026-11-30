// Colours. Sequential map: perceptually uniform dark→teal→pale ("mako"-like, Kovesi-style linear lightness).
// Path and marker colours are shared by the stage, the screen, the record tree and the plots.
export const COLORS = Object.freeze({
  bg: '#07131d', grid: '#16303f', axis: '#3b5d70', label: '#a9c4d2', text: '#e3f2f8', dim: '#7f98a6',
  // one meaning each: pathA/pathB the two paths that make one stripe; gas the gas particles and the records they carry (and the
  // molecules that were struck); theory the computed predictions; white the particle and the clicks; grey no definite phase.
  pathA: '#8ea2ff', pathB: '#ff7ab6', plus: '#63d6b0', minus: '#f08fb0', unread: '#dbe8ef',
  gas: '#f0a24a', gasDeep: '#c8742a', gasPale: '#f7cf9a',
  theory: '#b8d8e2', guide: '#7fd9d0', select: '#ffffff', collapse: '#ffffff',
});

const SEQ = [[0.00, 11, 4, 5], [0.12, 40, 25, 52], [0.26, 64, 52, 112], [0.40, 56, 92, 158], [0.55, 52, 135, 168],
  [0.70, 64, 180, 173], [0.85, 128, 214, 178], [1.00, 222, 245, 229]];

/** 256×4 RGBA8 lookup table of the sequential map. */
export function sequentialLUT() {
  const out = new Uint8Array(256 * 4);
  for (let i = 0; i < 256; i++) {
    const t = i / 255; let k = 0;
    while (k < SEQ.length - 2 && t > SEQ[k + 1][0]) k++;
    const [t0, ...c0] = SEQ[k], [t1, ...c1] = SEQ[k + 1], w = (t - t0) / (t1 - t0);
    for (let c = 0; c < 3; c++) out[4 * i + c] = Math.round(c0[c] + (c1[c] - c0[c]) * w);
    out[4 * i + 3] = 255;
  }
  return out;
}

export function hexToRgb(hex) {
  const v = parseInt(hex.slice(1), 16);
  return [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255];
}

/** Isoluminant cyclic colour (OKLab hue circle, L = 0.76) for phase; sat ∈ [0, 1]. Returns sRGB in [0, 1]. */
export function cyclicColor(phase, sat = 1) {
  const a = 0.105 * sat * Math.cos(phase), b = 0.105 * sat * Math.sin(phase), L = 0.76;
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3;
  const lin = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s];
  return lin.map(v => { v = Math.min(1, Math.max(0, v)); return v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055; });
}
