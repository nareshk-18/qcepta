/**
 * Pure helpers for the question sidebar: section grouping and filtering.
 * Kept free of DOM access so tests can import them directly.
 */

/** Show the filter box once a module has more questions than this. */
export const FILTER_THRESHOLD = 8;

/**
 * Split questions into consecutive runs that share `q.section`.
 * Returns [{ key, title, items: [{ q, idx }] }]. A module without sections gives one
 * group whose title is null, which the viewer renders as a plain flat list.
 */
export function navGroups(questions) {
  const groups = [];
  questions.forEach((q, idx) => {
    const title = q.section ?? null;
    const last = groups[groups.length - 1];
    if (last && last.title === title) {
      last.items.push({ q, idx });
    } else {
      groups.push({ key: groups.length, title, items: [{ q, idx }] });
    }
  });
  return groups;
}

/** Index of the group containing question index `idx`, or -1. */
export function groupIndexOf(groups, idx) {
  return groups.findIndex((g) => g.items.some((it) => it.idx === idx));
}

/**
 * Case-insensitive match of a filter string against a question's number, ref, title, tag and
 * section. Every whitespace-separated word must match somewhere. An empty filter matches all.
 */
export function matchesFilter(q, filter) {
  const words = String(filter ?? '').toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const hay = [q.id, q.ref, q.shortTitle, q.tag, q.section].filter((x) => x !== undefined && x !== null).join(' ').toLowerCase();
  return words.every((w) => hay.includes(w));
}
