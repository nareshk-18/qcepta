import test from 'node:test';
import assert from 'node:assert/strict';
import { frac, sq, tex, renderMathIn } from '../core/math.js';

test('frac and sq produce expected HTML math wrappers', () => {
  assert.equal(frac(1, 2), '<span class="frac"><span>1</span><span>2</span></span>');
  assert.equal(sq(3), '<span class="sqrt">√<span class="sqrt-body">3</span></span>');
});

test('tex wraps inline and display LaTeX safely', () => {
  assert.equal(tex('a^2 + b^2'), '<span class="katex-inline">\\(a^2 + b^2\\)</span>');
  assert.equal(tex('\\vec{a} \\times \\vec{b}', true), '<div class="katex-display">\\[\\vec{a} \\times \\vec{b}\\]</div>');
});

test('renderMathIn invokes global renderMathInElement when available and is a safe no-op otherwise', () => {
  const el = {};
  delete globalThis.renderMathInElement;
  assert.doesNotThrow(() => renderMathIn(el));

  let calledWith = null;
  globalThis.renderMathInElement = (target, opts) => {
    calledWith = { target, opts };
  };
  renderMathIn(el);
  assert.equal(calledWith.target, el);
  assert.equal(Array.isArray(calledWith.opts.delimiters), true);
  delete globalThis.renderMathInElement;
});
