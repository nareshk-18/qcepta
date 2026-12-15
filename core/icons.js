/**
 * Uniform, zero-dependency inline SVG icons for qcepta navigation & UI.
 */

const SVG_ATTRS = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

export const ICONS = {
  logo: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
  panelLeft: `<svg width="16" height="16" ${SVG_ATTRS}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/></svg>`,
  sun: `<svg width="15" height="15" ${SVG_ATTRS}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg width="15" height="15" ${SVG_ATTRS}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  search: `<svg width="14" height="14" ${SVG_ATTRS}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  check: `<svg width="14" height="14" ${SVG_ATTRS}><path d="M20 6 9 17l-5-5"/></svg>`,
  flag: `<svg width="13" height="13" ${SVG_ATTRS}><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></svg>`,
  chevronDown: `<svg width="14" height="14" ${SVG_ATTRS}><path d="m6 9 6 6 6-6"/></svg>`,
  layers: `<svg width="15" height="15" ${SVG_ATTRS}><path d="m12 2 9 4.5-9 4.5-9-4.5Z"/><path d="m3 11.5 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/></svg>`,
  compass: `<svg width="15" height="15" ${SVG_ATTRS}><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  vector: `<svg width="15" height="15" ${SVG_ATTRS}><path d="M5 19 19 5"/><path d="M12 5h7v7"/><circle cx="5" cy="19" r="2"/></svg>`,
  grid: `<svg width="15" height="15" ${SVG_ATTRS}><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>`,
  activity: `<svg width="15" height="15" ${SVG_ATTRS}><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
  book: `<svg width="15" height="15" ${SVG_ATTRS}><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>`
};

export function categoryIcon(cat) {
  const c = String(cat || '').toLowerCase();
  if (c === 'all') return ICONS.layers;
  if (c === 'flagged') return ICONS.flag;
  if (c.includes('3d') || c.includes('conic') || c.includes('2d')) return ICONS.compass;
  if (c.includes('vector')) return ICONS.vector;
  if (c.includes('algebra') || c.includes('matric')) return ICONS.grid;
  if (c.includes('calculus') || c.includes('trig')) return ICONS.activity;
  return ICONS.book;
}
