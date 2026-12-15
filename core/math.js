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

// ---- Stacking long display formulas on narrow screens -------------------------------
// KaTeX never wraps display math, so a chain like "a = b = c = d" scrolls sideways on a
// phone. stackLongMath() rewrites such a formula into left-aligned lines, each continuing
// with its relation, before KaTeX sees it. Only top-level relations are split, never
// anything inside braces, \left…\right or an environment.

const RELATION_CMDS = new Set(['\\Rightarrow', '\\Leftrightarrow', '\\implies', '\\iff', '\\approx', '\\equiv']);
const SPACE_CMDS = new Set(['\\,', '\\;', '\\:', '\\!', '\\ ', '\\quad']);
const FUNCS = new Set(['\\sin', '\\cos', '\\tan', '\\cot', '\\sec', '\\csc', '\\log', '\\ln', '\\det', '\\text', '\\operatorname']);

/** Split a LaTeX string into tokens: commands, escaped symbols, single characters. */
function tokenize(s) {
  const out = [];
  for (let i = 0; i < s.length; ) {
    if (s[i] === '\\') {
      const m = /^\\([a-zA-Z]+)/.exec(s.slice(i));
      const t = m ? m[0] : s.slice(i, i + 2);
      out.push(t);
      i += t.length;
    } else {
      out.push(s[i]);
      i++;
    }
  }
  return out;
}

/**
 * Rough rendered width of a LaTeX fragment, in "characters". Fractions count as their wider
 * part, scripts as smaller, spacing and sizing commands as nothing. Good enough to decide
 * where to break, not a layout engine.
 */
export function estimateTexWidth(s) {
  const toks = tokenize(s);
  let i = 0;
  const group = () => {
    // Read one argument: {…} or a single token
    if (toks[i] === '{') {
      let depth = 0;
      const start = i;
      for (; i < toks.length; i++) {
        if (toks[i] === '{') depth++;
        else if (toks[i] === '}' && --depth === 0) { i++; break; }
      }
      return toks.slice(start + 1, i - 1).join('');
    }
    return toks[i++] ?? '';
  };
  let w = 0;
  while (i < toks.length) {
    const t = toks[i++];
    if (t === '\\frac' || t === '\\tfrac' || t === '\\dfrac') {
      w += Math.max(estimateTexWidth(group()), estimateTexWidth(group())) + 0.5;
    } else if (t === '\\sqrt') {
      w += estimateTexWidth(group()) + 1;
    } else if (t === '\\text') {
      w += group().length * 0.9;
    } else if (t === '^' || t === '_') {
      w += estimateTexWidth(group()) * 0.6;
    } else if (t === '\\begin' || t === '\\end') {
      group();
    } else if (FUNCS.has(t)) {
      w += t.length - 1;
    } else if (SPACE_CMDS.has(t) || t === '\\qquad') {
      w += t === '\\qquad' ? 2 : t === '\\quad' ? 1 : 0.3;
    } else if (/^\\(left|right|big|Big|bigg|Bigg)[lr]?$/.test(t) || t === '{' || t === '}' || t === ' ') {
      // sizing commands and grouping braces take no width themselves
    } else if (t === '=' || t === '+' || t === '-' || t === '<' || t === '>' || RELATION_CMDS.has(t)) {
      w += RELATION_CMDS.has(t) ? 3 : 2;
    } else if (t === '&' || t === '\\\\') {
      // alignment marks inside environments
    } else {
      w += 1;
    }
  }
  return w;
}

/**
 * Split at top level. Returns statements (separated by \qquad or ",\quad"), each a list of
 * parts { rel, chunks } split at relations; chunks are the part's body split again at binary
 * + and − signs (each chunk after the first starts with its operator). Returns null when the
 * formula already has its own top-level line breaks or alignment.
 */
function splitTopLevel(expr) {
  const toks = tokenize(expr);
  let brace = 0;
  let env = 0;
  let lr = 0;
  let paren = 0; // ( ) only: operators inside parentheses are never break points
  const newPart = (rel) => ({ rel, chunks: [''], last: '' });
  const statements = [[newPart('')]];
  const cur = () => statements[statements.length - 1];
  const part = () => cur()[cur().length - 1];
  const body = (p) => p.chunks.join('');
  // A + or − is binary only after an operand, not after an opening bracket or another operator.
  const OPERAND_END = /^([A-Za-z0-9)\]|}!]|\\[a-zA-Z]+)$/;
  const NOT_OPERAND = new Set(['\\cdot', '\\times', '\\pm', '\\mp', '\\big', '\\Big', '\\bigg', '\\Bigg', '\\left']);
  for (let i = 0; i < toks.length; i++) {
    const t = toks[i];
    if (t === '{') brace++;
    else if (t === '}') brace--;
    else if (t === '\\begin') env++;
    else if (t === '\\end') env--;
    else if (t === '\\left') lr++;
    else if (t === '\\right') lr--;
    const top = brace === 0 && env === 0 && lr === 0;
    if (top && t === '(') paren++;
    else if (top && t === ')') paren--;
    if (top && (t === '\\\\' || t === '&')) return null; // already laid out by hand
    // \qquad, or ",\quad", separates side-by-side statements
    if (top && (t === '\\qquad' || (t === '\\quad' && /,\s*$/.test(body(part()))))) {
      statements.push([newPart('')]);
      continue;
    }
    if (top && (t === '=' || RELATION_CMDS.has(t))) {
      // Pull trailing spacing off the previous part into the relation
      const prev = part();
      const k = prev.chunks.length - 1;
      prev.chunks[k] = prev.chunks[k].replace(/(\\[,;:!]|\\quad|\s)+$/, '');
      while (i + 1 < toks.length && (SPACE_CMDS.has(toks[i + 1]) || toks[i + 1] === ' ')) i++;
      cur().push(newPart(t === '=' ? '=' : `\\;${t}\\;`));
      continue;
    }
    const p = part();
    if (top && paren === 0 && (t === '+' || t === '-') && OPERAND_END.test(p.last) && !NOT_OPERAND.has(p.last)) {
      p.chunks.push(t);
    } else {
      p.chunks[p.chunks.length - 1] += t;
    }
    if (t !== ' ' && !SPACE_CMDS.has(t)) p.last = top ? t : '}';
  }
  return statements
    .map((st) => st.map((p) => ({ rel: p.rel, chunks: p.chunks.map((c) => c.trim()).filter(Boolean) })).filter((p, k) => k === 0 || p.chunks.length || p.rel))
    .filter((st) => st.some((p) => p.chunks.length));
}

/**
 * Rewrite a display formula so no line is much wider than `budget` characters.
 * Lines continue at a relation (indented by \quad) or, when one step is itself too wide, at a
 * binary + or − (indented by \qquad). Returns the expression unchanged when it already fits or
 * has nothing safe to split.
 */
export function stackLongMath(expr, budget) {
  if (!(budget > 0) || estimateTexWidth(expr) <= budget) return expr;
  const statements = splitTopLevel(expr);
  if (!statements) return expr;

  const layout = (parts) => {
    const units = parts.map((p, k) => ({ first: k === 0, rel: p.rel, chunks: p.chunks, text: `${p.rel} ${p.chunks.join(' ')}`.trim() }));
    const flat = units.map((u) => u.text).join(' ');
    if (estimateTexWidth(flat) <= budget) return { text: flat };
    // Level 1: fill lines with whole relation steps.
    const groups = [];
    let group = [units[0]];
    let width = estimateTexWidth(units[0].text);
    for (const u of units.slice(1)) {
      const w = estimateTexWidth(u.text);
      if (width + w <= budget) {
        group.push(u);
        width += w;
      } else {
        groups.push(group);
        group = [u];
        width = 1 + w;
      }
    }
    groups.push(group);
    // Level 2: a single step that is still too wide breaks at binary + and −.
    const lines = [];
    for (const [g, unitsInLine] of groups.entries()) {
      const lead = g === 0 ? '' : '\\quad ';
      const text = unitsInLine.map((u) => u.text).join(' ');
      const only = unitsInLine.length === 1 ? unitsInLine[0] : null;
      if (!only || only.chunks.length < 2 || estimateTexWidth(text) + (g ? 1 : 0) <= budget) {
        lines.push(lead + text);
        continue;
      }
      let line = `${only.rel} ${only.chunks[0]}`.trim();
      let w = (g ? 1 : 0) + estimateTexWidth(line);
      let firstLine = true;
      for (const c of only.chunks.slice(1)) {
        const cw = estimateTexWidth(c);
        if (w + cw <= budget) {
          line += ` ${c}`;
          w += cw;
        } else {
          lines.push((firstLine ? lead : '\\qquad ') + line);
          firstLine = false;
          line = c;
          w = 2 + cw;
        }
      }
      lines.push((firstLine ? lead : '\\qquad ') + line);
    }
    if (lines.length === 1) return { text: lines[0] };
    return { text: `\\begin{aligned} ${lines.map((l) => `& ${l}`).join(' \\\\ ')} \\end{aligned}` };
  };

  const rows = statements.map((st) => layout(st).text);
  if (rows.length === 1) return rows[0] === expr.trim() ? expr : rows[0];
  return `\\begin{gathered} ${rows.join(' \\\\[4pt] ')} \\end{gathered}`;
}

/** Character budget for one display line at the current width, or 0 to leave math alone. */
function narrowBudget(container) {
  const narrow = globalThis.matchMedia?.('(max-width: 640px)')?.matches;
  if (!narrow) return 0;
  const width = container?.clientWidth || globalThis.innerWidth || 0;
  // ~10.5px per estimated character for display math at phone sizes (measured; see styles.css)
  return Math.max(18, Math.floor((width - 40) / 10.5));
}

/** On narrow screens, stack long \[…\] formulas in place before KaTeX renders them. */
function stackDisplaysIn(container) {
  const budget = narrowBudget(container);
  if (!budget || typeof container.querySelectorAll !== 'function') return;
  for (const el of container.querySelectorAll('div.katex-display')) {
    const raw = el.textContent;
    if (el.childElementCount || !raw.startsWith('\\[') || !raw.endsWith('\\]')) continue;
    const stacked = stackLongMath(raw.slice(2, -2), budget);
    if (stacked !== raw.slice(2, -2)) el.textContent = `\\[${stacked}\\]`;
  }
}

/**
 * Render LaTeX delimiters inside a DOM container using self-hosted KaTeX auto-render.
 * Safely no-ops if KaTeX is not loaded (e.g., in Node tests).
 */
export function renderMathIn(container) {
  if (!container || typeof globalThis.renderMathInElement !== 'function') return;
  stackDisplaysIn(container);
  globalThis.renderMathInElement(container, {
    delimiters: [
      { left: '\\[', right: '\\]', display: true },
      { left: '\\(', right: '\\)', display: false },
      { left: '$$', right: '$$', display: true }
    ],
    throwOnError: false
  });
}
