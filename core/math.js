/**
 * Offline-ready HTML math formatting helpers.
 */
export const frac = (a, b) =>
  `<span class="frac"><span>${a}</span><span>${b}</span></span>`;

export const sq = (x) =>
  `<span class="sqrt">√<span class="sqrt-body">${x}</span></span>`;
