/**
 * Offline-ready HTML & KaTeX math formatting helpers.
 */
export const frac = (a, b) =>
  `<span class="frac"><span>${a}</span><span>${b}</span></span>`;

export const sq = (x) =>
  `<span class="sqrt">√<span class="sqrt-body">${x}</span></span>`;

/** Wrap a LaTeX expression for KaTeX auto-render. */
export const tex = (expr, displayMode = false) =>
  displayMode
    ? `<div class="katex-display">\\[${expr}\\]</div>`
    : `<span class="katex-inline">\\(${expr}\\)</span>`;

/**
 * Render LaTeX delimiters inside a DOM container using self-hosted KaTeX auto-render.
 * Safely no-ops if KaTeX is not loaded (e.g., in Node tests).
 */
export function renderMathIn(container) {
  if (!container || typeof globalThis.renderMathInElement !== 'function') return;
  globalThis.renderMathInElement(container, {
    delimiters: [
      { left: '\\[', right: '\\]', display: true },
      { left: '\\(', right: '\\)', display: false },
      { left: '$$', right: '$$', display: true }
    ],
    throwOnError: false
  });
}
