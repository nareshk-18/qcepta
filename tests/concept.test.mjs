import test from 'node:test';
import assert from 'node:assert/strict';
import { conceptVisualMarkup, renderConceptPrimer } from '../core/concept.js';
import { MODULE_DATA as DIFF_DATA } from '../maths/differentiation/data.js';
import { MODULE_DATA as MAT_DATA } from '../maths/matrices/data.js';
import { MODULE_DATA as TRIG_DATA } from '../maths/trigonometry-transformations/data.js';
import { MODULE_DATA as SL_DATA } from '../maths/straight-lines/data.js';
import { MODULE_DATA as DC_DATA } from '../maths/direction-cosines/data.js';
import { MODULE_DATA as VEC_DATA } from '../maths/vectors-3d/data.js';
import { MODULE_DATA as CONIC_DATA } from '../maths/conic-sections/data.js';

test('conceptVisualMarkup renders diagram, flow, matrix-grid, split, and stack', () => {
  const html = conceptVisualMarkup({
    type: 'stack',
    blocks: [
      { type: 'diagram', title: 'Tri', svg: '<svg></svg>', callouts: [{ label: 'Note', detail: 'Detail', color: 'green' }] },
      { type: 'flow', nodes: [{ title: 'A', expr: 'x', via: 'Rule' }, { title: 'B', expr: 'y' }] },
      { type: 'matrix-grid', stages: [{ label: 'M', rows: [['1', '0'], ['0', '1']], highlightRows: [0] }] },
      { type: 'split', left: { title: 'L', body: 'no' }, right: { title: 'R', body: 'yes' } }
    ]
  });
  assert.match(html, /cv-diagram/);
  assert.match(html, /cv-flow-via">Rule</);
  assert.match(html, /cv-cell-hi/);
  assert.match(html, /cv-split-grid/);
});

test('renderConceptPrimer hides when concept is null and renders derivation steps when provided', () => {
  const el = {
    hidden: false,
    innerHTML: '',
    querySelector: () => null,
    querySelectorAll: () => []
  };
  renderConceptPrimer(el, null);
  assert.equal(el.hidden, true);
  assert.equal(el.innerHTML, '');

  renderConceptPrimer(el, {
    title: 'Test Concept',
    why: 'Because symmetry.',
    formulaWhy: 'Derived from dot product.',
    derivationSteps: ['Step A', 'Step B']
  });
  assert.equal(el.hidden, false);
  assert.match(el.innerHTML, /Test Concept/);
  assert.match(el.innerHTML, /Because symmetry\./);
  assert.match(el.innerHTML, /cp-deriv-list/);
});

test('piloted questions across modules include concept and non-graph visuals', () => {
  const checks = [
    [DIFF_DATA, [1, 7, 8, 12], 'differentiation'],
    [MAT_DATA, [1, 6, 10], 'matrices'],
    [TRIG_DATA, [1, 17], 'trigonometry'],
    [SL_DATA, [1], 'straight-lines'],
    [DC_DATA, [1], 'direction-cosines'],
    [VEC_DATA, [1], 'vectors-3d'],
    [CONIC_DATA, [1], 'conic-sections']
  ];
  for (const [mod, ids, name] of checks) {
    for (const id of ids) {
      const q = mod.questions.find((item) => item.id === id);
      assert.ok(q?.concept?.why, `${name} Q${id} missing concept.why`);
      assert.ok(q?.conceptVisual, `${name} Q${id} missing conceptVisual`);
    }
  }
});
