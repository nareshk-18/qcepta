import { renderMathIn } from './math.js';

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (ch) => ESCAPES[ch]);

const TONES = new Set(['blue', 'green', 'amber', 'rose', 'purple', 'accent']);
const toneClass = (t) => (TONES.has(t) ? `tone-${t}` : 'tone-accent');

function renderDiagramBlock(spec) {
  const callouts = (spec.callouts || []).map((c) => `
    <div class="cv-callout ${toneClass(c.color || c.tone)}">
      <span class="cv-callout-label">${c.label}</span>
      <span class="cv-callout-detail">${c.detail}</span>
    </div>
  `).join('');

  return `
    <div class="cv-block cv-diagram">
      ${spec.title ? `<div class="cv-block-title">${esc(spec.title)}</div>` : ''}
      <div class="cv-svg-wrap">${spec.svg || ''}</div>
      ${callouts ? `<div class="cv-callouts">${callouts}</div>` : ''}
      ${spec.caption ? `<div class="cv-caption">${spec.caption}</div>` : ''}
    </div>
  `;
}

function renderFlowBlock(spec) {
  const nodes = spec.nodes || [];
  const items = nodes.map((n, i) => {
    const arrow = i < nodes.length - 1
      ? `<div class="cv-flow-arrow">
           <span class="cv-flow-line" aria-hidden="true">↓</span>
           ${n.via ? `<span class="cv-flow-via">${n.via}</span>` : ''}
         </div>`
      : '';
    return `
      <div class="cv-flow-node ${toneClass(n.tone)}">
        ${n.title ? `<div class="cv-flow-node-title">${n.title}</div>` : ''}
        ${n.expr ? `<div class="cv-flow-node-expr">${n.expr}</div>` : ''}
        ${n.note ? `<div class="cv-flow-node-note">${n.note}</div>` : ''}
      </div>
      ${arrow}
    `;
  }).join('');

  return `
    <div class="cv-block cv-flow">
      ${spec.title ? `<div class="cv-block-title">${esc(spec.title)}</div>` : ''}
      <div class="cv-flow-list">${items}</div>
    </div>
  `;
}

function renderMatrixGridBlock(spec) {
  const stages = spec.stages || [];
  const stageHtml = stages.map((st) => {
    const hiCols = new Set(st.highlightCols || []);
    const hiRows = new Set(st.highlightRows || []);
    const rows = (st.rows || []).map((row, rIdx) => {
      const cells = row.map((cell, cIdx) => {
        const active = hiRows.has(rIdx) || hiCols.has(cIdx);
        return `<td class="${active ? `cv-cell-hi ${toneClass(st.tone || 'blue')}` : ''}">${cell}</td>`;
      }).join('');
      return `<tr>${cells}</tr>`;
    }).join('');

    return `
      <div class="cv-matrix-stage">
        <div class="cv-matrix-head">
          <span class="cv-matrix-label">${st.label || ''}</span>
          ${st.badge ? `<span class="cv-matrix-badge ${toneClass(st.tone || 'accent')}">${st.badge}</span>` : ''}
        </div>
        <div class="cv-matrix-wrap">
          <table class="cv-matrix-table${st.determinant ? ' is-det' : ''}">
            <tbody>${rows}</tbody>
          </table>
        </div>
        ${st.note ? `<div class="cv-matrix-note">${st.note}</div>` : ''}
      </div>
    `;
  }).join('');

  return `
    <div class="cv-block cv-matrix-grid">
      ${spec.title ? `<div class="cv-block-title">${esc(spec.title)}</div>` : ''}
      <div class="cv-matrix-stages">${stageHtml}</div>
    </div>
  `;
}

function renderSplitBlock(spec) {
  const side = (s) => `
    <div class="cv-split-card ${toneClass(s?.tone)}">
      ${s?.badge ? `<span class="cv-split-badge">${esc(s.badge)}</span>` : ''}
      ${s?.title ? `<div class="cv-split-title">${s.title}</div>` : ''}
      <div class="cv-split-body">${s?.body || ''}</div>
    </div>
  `;
  return `
    <div class="cv-block cv-split">
      ${spec.title ? `<div class="cv-block-title">${esc(spec.title)}</div>` : ''}
      <div class="cv-split-grid">
        ${side(spec.left)}
        ${side(spec.right)}
      </div>
    </div>
  `;
}

export function conceptVisualMarkup(spec) {
  if (!spec) return '';
  if (spec.type === 'stack') {
    return (spec.blocks || []).map((b) => conceptVisualMarkup(b)).join('');
  }
  switch (spec.type) {
    case 'diagram': return renderDiagramBlock(spec);
    case 'flow': return renderFlowBlock(spec);
    case 'matrix-grid': return renderMatrixGridBlock(spec);
    case 'split': return renderSplitBlock(spec);
    default: return '';
  }
}

/**
 * Render a non-graph visual representation into `container`.
 * Supports `diagram` (SVG + callouts), `flow`, `matrix-grid`, `split`, and `stack`.
 */
export function renderConceptVisual(container, spec) {
  if (!container) return;
  if (!spec) {
    container.innerHTML = '';
    return;
  }
  container.innerHTML = conceptVisualMarkup(spec);
  renderMathIn(container);
}

/**
 * Render the pre-problem "Understand the Concept & Formula First" primer.
 */
export function renderConceptPrimer(container, concept) {
  if (!container) return;
  if (!concept) {
    container.innerHTML = '';
    container.hidden = true;
    return;
  }
  container.hidden = false;

  const derivSteps = (concept.derivationSteps || []).map((s, i) => `
    <li><span class="cp-deriv-num">${i + 1}</span><span>${s}</span></li>
  `).join('');

  container.innerHTML = `
    <div class="concept-primer">
      <div class="cp-head">
        <div class="cp-title-wrap">
          <span class="cp-pill">Concept First</span>
          <span class="cp-title">${esc(concept.title || 'Understand Why Before Solving')}</span>
        </div>
        <button type="button" class="btn btn-sm cp-toggle" aria-expanded="true">Hide</button>
      </div>
      <div class="cp-body">
        ${concept.why ? `
          <div class="cp-section">
            <div class="cp-label">Why solve it this way?</div>
            <div class="cp-text">${concept.why}</div>
          </div>
        ` : ''}
        ${concept.formulaWhy || derivSteps ? `
          <div class="cp-section cp-derivation">
            <div class="cp-label">Why this formula &amp; how it is derived</div>
            ${concept.formulaWhy ? `<div class="cp-text">${concept.formulaWhy}</div>` : ''}
            ${derivSteps ? `<ol class="cp-deriv-list">${derivSteps}</ol>` : ''}
          </div>
        ` : ''}
      </div>
    </div>
  `;

  const btn = container.querySelector('.cp-toggle');
  const body = container.querySelector('.cp-body');
  if (btn && body) {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      btn.textContent = open ? 'Show' : 'Hide';
      body.hidden = open;
    });
  }
  renderMathIn(container);
}
